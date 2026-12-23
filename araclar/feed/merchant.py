#!/usr/bin/env python3
"""Seçkin Optik — Google Merchant Center ürün feed'i üretir.
Blogger feed'inden tüm ürünleri okur, feed/google-merchant.xml dosyasını yazar.
Kullanım: python3 araclar/feed/merchant.py  (depo kökünden)"""
import json, re, html, urllib.request, os, sys
SITE = "https://www.seckinoptikcanakkale.com"
KOK = "https://cagataygulumser.github.io/seckin-optik/img/urunler/"
DEPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

def yazilar():
    out, st = [], 1
    while True:
        u = f"{SITE}/feeds/posts/default?alt=json&max-results=150&start-index={st}"
        d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})))
        e = d["feed"].get("entry", [])
        out += e
        if len(e) < 150: return out
        st += 150

def ek_acilar():
    s = open(os.path.join(DEPO, "tema/seckin.js"), encoding="utf8").read()
    m = re.search(r"var EK_ACI=\[(.*?)\];", s, re.S)
    d = {}
    for x in re.findall(r'"([^"]+)"', m.group(1)):
        b, _, n = x.partition(":"); d[b] = int(n) if n else 4
    return d

def tablo():
    js = open(os.path.join(DEPO, "tema/seckin.js"), encoding="utf8").read()
    m = re.search(r'fiyatTablosu:\s*"([^"]*)"', js)
    if not m or not m.group(1): return {}
    import csv, io
    u = f"https://docs.google.com/spreadsheets/d/{m.group(1)}/gviz/tq?tqx=out:csv"
    t = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})).read().decode("utf8")
    rows = list(csv.reader(io.StringIO(t))); h = [x.strip().lower() for x in rows[0]]; out = {}
    def say(v):
        v = re.sub(r"[₺TLtl\s]", "", v or "")
        if "," in v and "." in v: v = v.replace(".", "").replace(",", ".")
        elif "," in v: v = v.replace(",", ".")
        try: return float(v)
        except ValueError: return None
    for r in rows[1:]:
        k = r[h.index("model")].strip().upper()
        st = r[h.index("stok")].strip().lower() if "stok" in h else ""
        out[k] = (say(r[h.index("satış fiyatı")]), say(r[h.index("eski fiyat")]), ("yok" if re.search("yok|^0$|tükendi|hayır", st) else "var") if st else "")
    return out

def temiz(s): return html.unescape(re.sub(r"<[^>]+>", " ", s or "")).strip()

def main():
    EK = ek_acilar(); items = []; T = tablo()
    for e in yazilar():
        c = e["content"]["$t"]
        m = re.search(r'<div class="so-urun"([^>]*)>', c)
        if not m: continue
        a = {k: html.unescape(v) for k, v in re.findall(r'data-([a-z-]+)="([^"]*)"', m.group(1))}
        if a.get("tur") not in ("gunes", None): continue
        link = [l["href"] for l in e["link"] if l["rel"] == "alternate"][0]
        imgs = [re.sub(r"https://cdn\.jsdelivr\.net/gh/cagataygulumser/seckin-optik@[^/]+/img/urunler/", KOK, u) for u in re.findall(r'<img[^>]+src="([^"]+)"', c)]
        if not imgs: continue
        ana = imgs[0]; ek = []
        mm = re.search(r"/img/urunler/([a-z0-9-]+)-1\.jpg$", ana)
        if mm and mm.group(1) in EK: ek = [f"{KOK}{mm.group(1)}-{i}.jpg" for i in range(2, EK[mm.group(1)] + 1)]
        x = T.get(a.get("model", "").strip().upper())
        if x:
            if x[0]: a["fiyat"] = str(x[0])
            if x[1]: a["eski-fiyat"] = str(x[1])
            if x[2]: a["stok"] = x[2]
        try: fiyat = float(a.get("fiyat", "0"))
        except ValueError: continue
        try: eski = float(a.get("eski-fiyat") or 0)
        except ValueError: eski = 0
        baslik = temiz(e["title"]["$t"])
        acik = temiz(re.sub(r'<div class="so-urun"[^>]*></div>', "", c)) or baslik
        pid = re.search(r"post-(\d+)", e["id"]["$t"]).group(1)
        cins = {"Kadın": "female", "Erkek": "male"}.get(a.get("cinsiyet", ""), "unisex")
        yas = "kids" if a.get("cinsiyet") == "Çocuk" else "adult"
        it = {"g:id": pid, "title": baslik[:150], "description": acik[:4900], "link": link, "g:image_link": ana,
              "g:availability": "out_of_stock" if a.get("stok") == "yok" else "in_stock", "g:condition": "new",
              "g:brand": a.get("marka", ""), "g:mpn": a.get("model", ""), "g:google_product_category": "178",
              "g:product_type": "Güneş Gözlüğü > " + a.get("marka", ""), "g:gender": cins, "g:age_group": yas}
        if eski > fiyat: it["g:price"] = f"{eski:.2f} TRY"; it["g:sale_price"] = f"{fiyat:.2f} TRY"
        else: it["g:price"] = f"{fiyat:.2f} TRY"
        if a.get("barkod"): it["g:gtin"] = a["barkod"]
        else: it["g:identifier_exists"] = "no" if not a.get("model") else "yes"
        if a.get("cam-renk"): it["g:color"] = a["cam-renk"]
        it["_ek"] = ek[:10]
        items.append(it)
    x = ['<?xml version="1.0" encoding="UTF-8"?>', '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel>',
         "<title>Seçkin Optik</title>", f"<link>{SITE}</link>", "<description>Seçkin Optik orijinal güneş gözlükleri</description>"]
    for it in items:
        x.append("<item>")
        for k, v in it.items():
            if k == "_ek":
                for u in v: x.append(f"<g:additional_image_link>{html.escape(u)}</g:additional_image_link>")
                continue
            x.append(f"<{k}>{html.escape(str(v).replace('birlikte gönderilir', 'birlikte teslim edilir'))}</{k}>")
        # Online satış kapalıyken kargo bilgisi yazılmaz. Satış açılınca g:shipping satırını geri ekleyin.
        x.append("</item>")
    x.append("</channel></rss>")
    os.makedirs(os.path.join(DEPO, "feed"), exist_ok=True)
    open(os.path.join(DEPO, "feed/google-merchant.xml"), "w", encoding="utf8").write("\n".join(x))
    print(len(items), "ürün")

if __name__ == "__main__": main()
