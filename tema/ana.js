/* Seçkin Optik — ana sayfa vitrini, seriler, bütçe girişleri, raflar ve ek filtreler */
(function () {
  "use strict";
  var B = document.body;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  var QS = new URLSearchParams(location.search);
  var TUM = "/search/label/" + encodeURIComponent("Güneş Gözlüğü");

  /* Seriler: ana sayfadaki kutular ve liste sayfasındaki ?aile= süzgeci */
  var AILELER = [
    { k: "wayfarer", g: "RB2140", ad: "Wayfarer", alt: "Klasik, Mega ve Reverse", t: function (u) { return u.aile === "wayfarer"; } },
    { k: "clubmaster", g: "RB3016", ad: "Clubmaster", alt: "Klasik ve Mega", t: function (u) { return u.aile === "clubmaster"; } },
    { k: "aviator", g: "RB3025", ad: "Aviator ve pilot", alt: "Damla camlı metal çerçeveler", t: function (u) { return u.marka === "Ray-Ban" && u.sekil === "pilot"; } },
    { k: "ferrari", g: "RB3794M", ad: "Scuderia Ferrari", alt: "Ray-Ban Ferrari koleksiyonu", t: function (u) { return u.aile === "ferrari"; } },
    { k: "cateye", g: "VO5623S", ad: "Vogue cat eye", alt: "Kedi gözü ve kelebek formlar", t: function (u) { return u.marka === "Vogue" && u.sekil === "cat-eye"; } },
    { k: "prada", g: "PR16WS", ad: "Prada", alt: "Geometrik asetat ve imza üçgen", t: function (u) { return u.marka === "Prada"; } },
    { k: "lacoste", g: "L6063S", ad: "Lacoste", alt: "Sportif kare ve yuvarlak formlar", t: function (u) { return u.marka === "Lacoste"; } },
    { k: "calvin-klein", g: "CK24535S", ad: "Calvin Klein", alt: "Calvin Klein ve CK Jeans", t: function (u) { return u.marka === "Calvin Klein"; } }
  ];
  var BUTCE = [
    { k: "0-5000", ad: "₺5.000 altı" },
    { k: "5000-10000", ad: "₺5.000 – ₺10.000" },
    { k: "10000-", ad: "₺10.000 üstü" }
  ];
  var OLCU = { k: "Küçük (51 ve altı)", o: "Orta (52–55)", b: "Büyük (56 ve üstü)" };

  var SUZ = { aile: (QS.get("aile") || "").toLowerCase(), fiyat: QS.get("fiyat") || "", pol: QS.get("polarize") === "1", olcu: QS.get("olcu") || "" };
  function aileBul(k) { return AILELER.filter(function (a) { return a.k === k; })[0]; }
  function fiyatta(u, f) { if (!f) return true; var p = f.split("-"), a = parseFloat(p[0]) || 0, b = parseFloat(p[1]) || Infinity; return u.fiyat >= a && u.fiyat < b; }
  function olcude(u, o) { if (!o) return true; var e = parseInt(u.olcu, 10); if (!e) return false; return o === "k" ? e <= 51 : o === "o" ? (e >= 52 && e <= 55) : e >= 56; }
  function polarize(u) { return /var|evet|polar/i.test(u.polarize || ""); }

  var onceki = window.SO_SUZ;
  window.SO_SUZ = function (u) {
    if (onceki && !onceki(u)) return false;
    if (SUZ.aile) { var a = aileBul(SUZ.aile); if (a && !a.t(u)) return false; }
    if (!fiyatta(u, SUZ.fiyat)) return false;
    if (SUZ.pol && !polarize(u)) return false;
    if (!olcude(u, SUZ.olcu)) return false;
    return true;
  };

  var kuruldu = false;
  function kur() {
    if (kuruldu) return;
    var S = window.SO, L = S && S.liste;
    if (!L) return;
    kuruldu = true;
    var esc = S.esc, tl = S.tl;
    var urunler = L.urunler.filter(function (u) { return u.resimler.length && u.stok !== "yok"; });

    listeSuzgec(L, S);
    if (B.classList.contains("v-ana")) anaSayfa(urunler, L, esc, tl);
    if (SUZ.aile || SUZ.fiyat || SUZ.pol || SUZ.olcu) L.ciz();
  }

  /* ---------- Liste sayfası: fiyat, ölçü, polarize ---------- */
  function listeSuzgec(L, S) {
    var sag = $(".filtre-sag"), sira = $("#sira-sec");
    if (!sag || !sira || $("#so-fiyat")) return;
    var fs = document.createElement("select"); fs.className = "secim"; fs.id = "so-fiyat"; fs.setAttribute("aria-label", "Fiyat aralığı");
    fs.innerHTML = "<option value=''>Tüm fiyatlar</option>" + BUTCE.map(function (b) { return "<option value='" + b.k + "'>" + b.ad + "</option>"; }).join("");
    var os = document.createElement("select"); os.className = "secim"; os.id = "so-olcu"; os.setAttribute("aria-label", "Ekartman");
    os.innerHTML = "<option value=''>Tüm ölçüler</option>" + Object.keys(OLCU).map(function (k) { return "<option value='" + k + "'>" + OLCU[k] + "</option>"; }).join("");
    var pb = document.createElement("button"); pb.type = "button"; pb.className = "cip so-pol"; pb.id = "so-pol"; pb.textContent = "Polarize";
    sag.insertBefore(fs, sira); sag.insertBefore(os, sira); sag.insertBefore(pb, sira);
    fs.value = SUZ.fiyat; os.value = SUZ.olcu; pb.classList.toggle("aktif", SUZ.pol);
    function yenile() { L.D.goster = S.AYAR.sayfaBasi; L.ciz(); }
    fs.addEventListener("change", function () { SUZ.fiyat = fs.value; yenile(); });
    os.addEventListener("change", function () { SUZ.olcu = os.value; yenile(); });
    pb.addEventListener("click", function () { SUZ.pol = !SUZ.pol; pb.classList.toggle("aktif", SUZ.pol); yenile(); });
    var a = aileBul(SUZ.aile);
    if (a && !B.classList.contains("v-ana")) {
      var lu = $("#liste-ust"), lb = $("#liste-baslik");
      if (lu) lu.textContent = "Seri"; if (lb) lb.textContent = a.ad;
      var bas = lb && lb.closest(".bolum-bas");
      if (bas && !$(".so-seri-kaldir", bas)) { var x = document.createElement("a"); x.className = "tumu so-seri-kaldir"; x.href = TUM; x.textContent = "Tüm gözlükler"; bas.appendChild(x); }
    }
  }

  /* ---------- Ana sayfa ---------- */
  function anaSayfa(urunler, L, esc, tl) {
    var kap = function (ic) { return "<div class='kap'>" + ic + "</div>"; };
    var bas = function (ust, h, link, linkYazi) { return "<div class='bolum-bas'><div><p class='eyebrow'>" + ust + "</p><h2>" + h + "</h2></div>" + (link ? "<a class='tumu' href='" + link + "'>" + linkYazi + " →</a>" : "") + "</div>"; };
    function bolum(sinif, ic) { var s = document.createElement("section"); s.className = "bolum sadece-ana " + sinif; s.innerHTML = kap(ic); return s; }
    function kodlu(k) { return urunler.filter(function (u) { return u.kod === k; })[0]; }

    /* 1) dönen vitrin */
    var secili = ["RB3025", "MU01YS", "PR16WS", "VE4480U", "L6063S", "RB2140", "CK24535S", "MU09WS", "VO5623S", "DG4438", "RB3016"].map(kodlu).filter(Boolean);
    var sol = $("#hero-sol"), et = $("#hero-etiket");
    if (sol && et && secili.length) {
      var i = 0, dur = false;
      var goster = function (n) {
        var u = secili[n];
        sol.classList.add("gecis");
        setTimeout(function () {
          sol.innerHTML = "<img alt='" + esc(u.baslik) + "' src='" + esc(u.resimler[0]) + "'/>";
          et.href = u.url; et.innerHTML = "<small>" + esc(u.marka) + "</small>" + esc(u.model || u.baslik) + "<span>" + tl(u.fiyat) + "</span>"; et.classList.remove("gizli");
          sol.classList.remove("gecis");
          $$(".hero-nokta button").forEach(function (b, j) { b.classList.toggle("aktif", j === n); });
        }, 220);
      };
      var gorsel = sol.parentNode;
      if (secili.length > 1) {
        var nk = document.createElement("div"); nk.className = "hero-nokta";
        nk.innerHTML = secili.map(function (u, j) { return "<button aria-label='" + esc(u.model) + "' type='button'" + (j ? "" : " class='aktif'") + "></button>"; }).join("");
        gorsel.appendChild(nk);
        nk.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; i = $$("button", nk).indexOf(b); goster(i); });
        gorsel.addEventListener("mouseenter", function () { dur = true; }); gorsel.addEventListener("mouseleave", function () { dur = false; });
        setInterval(function () { if (dur || document.hidden) return; i = (i + 1) % secili.length; goster(i); }, 5000);
      }
      goster(0);
    }
    $$(".hero-btn a[href='#koleksiyon']").forEach(function (a) { a.href = TUM; });

    /* 2) kategori kartlarının görselleri */
    var katG = { "Kad": kodlu("PR16WS") || kodlu("VO5623S"), "Erkek": kodlu("CK25501S") || kodlu("RB3016"), "Unisex": kodlu("L6036S") || kodlu("RB3025") };
    $$(".kat-kart").forEach(function (a) {
      var h = decodeURIComponent(a.getAttribute("href") || "");
      Object.keys(katG).forEach(function (k) { if (katG[k] && h.indexOf("/label/" + k) > -1) { var im = $("img", a); if (im) im.src = SO.kucult(katG[k].resimler[0], 600); } });
    });

    /* 3) markalar: model sayısıyla */
    var mk = $("#markalar");
    if (mk && !mk.hasAttribute("data-mk")) {
      var say = {}; L.urunler.forEach(function (u) { if (u.marka) say[u.marka] = (say[u.marka] || 0) + 1; });
      mk.innerHTML = Object.keys(say).sort(function (a, b) { return say[b] - say[a] || a.localeCompare(b, "tr"); }).map(function (x) { return "<a href='/search/label/" + encodeURIComponent(x) + "'>" + esc(x) + " <small>" + say[x] + "</small></a>"; }).join("");
    }

    var koleksiyon = $("#koleksiyon"), guven = $(".guven"), katBolum = $(".kategoriler") && $(".kategoriler").closest("section");
    if (!koleksiyon) return;

    /* 4) seriler */
    var seriHtml = AILELER.map(function (a) {
      var l = urunler.filter(a.t); if (!l.length) return "";
      var g = l.filter(function (u) { return u.kod === a.g; })[0] || l[0];
      return "<a class='seri-kart' href='" + TUM + "?aile=" + a.k + "'><span class='seri-gorsel'><img alt='' loading='lazy' src='" + esc(SO.kucult(g.resimler[0], 600)) + "'/></span><b>" + esc(a.ad) + "</b><small>" + esc(a.alt) + "</small><em>" + l.length + " model</em></a>";
    }).join("");
    if (seriHtml) {
      var s1 = bolum("so-seriler", bas("Seriler", "İkon modeller", TUM, "Tüm gözlükler") + "<div class='seriler'>" + seriHtml + "</div>");
      (guven && guven.parentNode ? guven.parentNode : koleksiyon.parentNode).insertBefore(s1, guven ? guven.nextSibling : koleksiyon);
    }

    /* 5) bütçe */
    var butceHtml = BUTCE.map(function (b) {
      var l = urunler.filter(function (u) { return fiyatta(u, b.k); }); if (!l.length) return "";
      var enAz = Math.min.apply(null, l.map(function (u) { return u.fiyat; }));
      return "<a class='butce-kart' href='" + TUM + "?fiyat=" + b.k + "'><b>" + b.ad + "</b><span>" + l.length + " model · en düşük " + tl(enAz) + "</span></a>";
    }).join("");
    var s2 = bolum("so-butce", bas("Bütçe", "Bütçenize göre seçin") + "<div class='butceler'>" + butceHtml + "</div>");
    s2.style.paddingTop = "0";
    koleksiyon.parentNode.insertBefore(s2, katBolum ? katBolum.nextSibling : koleksiyon);

    /* 6) raflar */
    function rafKart(u) {
      return "<a class='raf-kart' href='" + esc(u.url) + "'><span class='raf-gorsel'><img alt='" + esc(u.baslik) + "' loading='lazy' src='" + esc(SO.kucult(u.resimler[0], 600)) + "'/></span><small>" + esc(u.marka) + "</small><b>" + esc(u.model || u.baslik) + "</b><span class='raf-fiyat'>" + tl(u.fiyat) + (isFinite(u.eski) ? "<del>" + tl(u.eski) + "</del>" : "") + "</span></a>";
    }
    function raf(ust, h, liste, link, linkYazi) {
      if (liste.length < 3) return null;
      var s = bolum("so-raf", bas(ust, h, link, linkYazi) + "<div class='raf'>" + liste.slice(0, 10).map(rafKart).join("") + "</div>");
      s.style.paddingTop = "0"; return s;
    }
    var tarihli = urunler.slice().sort(function (a, b) { return new Date(b.tarih) - new Date(a.tarih); });
    /* markalar sırayla gelsin: tek markanın rafı doldurmasını önler */
    var gruplar = {}, sirali = []; tarihli.forEach(function (u) { (gruplar[u.marka] = gruplar[u.marka] || []).push(u); });
    var adlar = Object.keys(gruplar).sort(function (a, b) { return gruplar[b].length - gruplar[a].length; });
    for (var gi = 0; sirali.length < tarihli.length && gi < 200; gi++) adlar.forEach(function (m) { if (gruplar[m][gi]) sirali.push(gruplar[m][gi]); });
    /* yeni gelenler: son gelen partiden (en yeni ürünle aynı 36 saat) markalar sırayla */
    var sonT = tarihli.length ? new Date(tarihli[0].tarih).getTime() : 0;
    var parti = sirali.filter(function (u) { return sonT - new Date(u.tarih).getTime() < 1296e5; });
    var yeniler = parti.length >= 6 ? parti : sirali;
    var ucuz = urunler.slice().sort(function (a, b) { return a.fiyat - b.fiyat; });
    var raflar = [
      raf("Yeni", "Yeni gelenler", yeniler, TUM, "Tümünü gör"),
      raf("Polarize", "Polarize modeller", urunler.filter(polarize), TUM + "?polarize=1", "Tümünü gör"),
      raf("Fırsat", "En uygun fiyatlılar", ucuz, TUM + "?fiyat=0-5000", "₺5.000 altı")
    ].filter(Boolean);
    var onune = s2.nextSibling;
    raflar.forEach(function (r) { koleksiyon.parentNode.insertBefore(r, onune); });

    /* 7) tam liste ana sayfada gizli; süzgeçli gelişlerde açık kalır */
    if (!location.search) {
      B.classList.add("ana-raf");
      var s3 = bolum("so-tumu", "<div class='tumu-kutu'><div><h2>" + L.urunler.length + " modelin tamamı</h2><p>Marka, fiyat, çerçeve şekli ve ölçüye göre süzün.</p></div><a class='btn btn-ana' href='" + TUM + "'>Tüm koleksiyonu gör</a></div>");
      s3.style.paddingTop = "0";
      koleksiyon.parentNode.insertBefore(s3, onune);
    }
  }

  document.addEventListener("so:liste", kur);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur();
})();
