import asyncio, os, json, re
from PIL import Image, ImageChops
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(D)+'/img'
LOGO=f'file://{R}/logo/seckin-optik-logo.svg'; LOGOB=f'file://{R}/logo/seckin-optik-logo-beyaz.svg'
U={a['model']:a for a in json.load(open('/home/claude/w11/urunler.json'))}
os.makedirs(D+'/img',exist_ok=True)
def gorsel(m):
    fn=re.search(r'/img/urunler/([^/]+)$',U[m]['img']).group(1)
    im=Image.open(f'{R}/urunler/{fn}').convert('RGB');bg=Image.new('RGB',im.size,(255,255,255))
    b=ImageChops.difference(im,bg).point(lambda v:255 if v>12 else 0).getbbox();p=24
    b=(max(b[0]-p,0),max(b[1]-p,0),min(b[2]+p,im.size[0]),min(b[3]+p,im.size[1]))
    out=D+'/img/k-'+fn;im.crop(b).save(out,quality=95);return 'file://'+out
OK="<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12h14M13 6l6 6-6 6'/></svg>"
MUHUR="<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2.8l2.1 1.6 2.6-.2.9 2.5 2.3 1.2-.4 2.6 1.4 2.2-1.9 1.8-.1 2.6-2.6.5-1.4 2.2-2.5-.8-2.4 1.1-1.8-1.9-2.6-.4-.5-2.6-2.1-1.6 1.1-2.4-.6-2.5 2.3-1.3.8-2.5 2.6.2z'/><path d='M8.6 12.2l2.3 2.3 4.5-4.7'/></svg>"
CSS="""@font-face{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs500.ttf');font-weight:400 500}@font-face{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs700.ttf');font-weight:600 700}@font-face{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs800.ttf');font-weight:800}
*{box-sizing:border-box;margin:0;padding:0} body{font-family:PJS,sans-serif;background:#888}
.s{width:1080px;height:1350px;position:relative;padding:84px 84px 150px;overflow:hidden;display:flex;flex-direction:column}
.acik{background:#fff;color:#02122C} .koyu{background:#02122C;color:#fff} .mavi{background:#E8F0FB;color:#02122C}
footer{position:absolute;left:84px;right:84px;bottom:64px;display:flex;justify-content:space-between;align-items:center}
footer img{height:46px}
.say{display:flex;align-items:center;gap:14px;font-weight:700;font-size:26px;color:#5B6475} .koyu .say{color:#AFC0D8}
.say i{width:52px;height:52px;border-radius:50%;background:#004EA9;color:#fff;display:flex;align-items:center;justify-content:center} .say i svg{width:26px;height:26px}
.ust{display:flex;align-items:center;gap:20px;margin-bottom:36px}
.no{font-weight:800;font-size:120px;line-height:.82;letter-spacing:-.04em;color:#004EA9}
.cizgi{flex:0 0 64px;height:5px;border-radius:3px;background:#004EA9;opacity:.35;margin-left:8px}
.kat{font-weight:700;font-size:22px;letter-spacing:.14em;color:#5B6475}
.kart{height:560px;border-radius:44px;background:#F4F6FA;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none}
.kart img{width:86%;height:72%;mix-blend-mode:multiply;object-fit:contain;margin-top:30px}
.etiket{position:absolute;left:28px;top:28px;background:#02122C;color:#fff;font-weight:800;font-size:24px;letter-spacing:.06em;padding:14px 24px;border-radius:999px}
.fiyat{position:absolute;right:28px;top:28px;background:#004EA9;color:#fff;font-weight:800;font-size:24px;padding:14px 24px;border-radius:999px}
h2{font-weight:800;font-size:84px;line-height:1;letter-spacing:-.035em;margin:44px 0 18px}
h2 small{display:block;font-weight:700;font-size:30px;letter-spacing:.06em;color:#004EA9;margin-bottom:12px}
.metin{font-weight:500;font-size:34px;line-height:1.4;color:#3A4354}
.kutu{margin-top:auto;background:#E8F0FB;border-radius:28px;padding:22px 30px;font-weight:800;font-size:32px;color:#02122C}
.kutu span{display:block;font-weight:700;font-size:20px;letter-spacing:.14em;color:#004EA9;margin-bottom:6px}
.halka{position:absolute;right:-220px;top:-220px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(0,78,169,.55),rgba(0,78,169,0) 68%)}
.koyu .kat{color:#8EC1FF;position:relative}
h1{font-weight:800;font-size:108px;line-height:1.02;letter-spacing:-.04em;margin-top:28px;position:relative} h1 em{font-style:normal;color:#8EC1FF}
.acik h1 em,.mavi h1 em{color:#004EA9}
.uclu{margin-top:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:20px}
.uclu div{background:#fff;border-radius:36px;height:400px;display:flex;align-items:center;justify-content:center}
.uclu img{width:88%;height:70%;object-fit:contain}
.altyazi{font-weight:600;font-size:30px;color:#C7D3E6;margin-top:22px;position:relative;line-height:1.4}
.liste{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:40px}
.liste div{background:#fff;border-radius:22px;padding:20px 24px;font-weight:800;font-size:28px;color:#02122C;display:flex;align-items:center;gap:14px}
.liste div b{width:14px;height:14px;border-radius:50%;background:#004EA9;flex:none}
.belge{margin-top:34px;border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 30px 60px -30px rgba(2,18,44,.45);flex:none}
.belge img{width:100%;display:block}
.adim{display:flex;gap:26px;align-items:flex-start;background:#F4F6FA;border-radius:30px;padding:30px;margin-top:22px}
.adim b{flex:none;width:64px;height:64px;border-radius:50%;background:#004EA9;color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center}
.adim h3{font-weight:800;font-size:36px;margin-bottom:8px} .adim p{font-weight:500;font-size:28px;line-height:1.4;color:#3A4354}
.cta{margin-top:auto;display:flex;flex-direction:column;gap:18px}
.btn{background:#004EA9;color:#fff;border-radius:999px;padding:30px 40px;font-weight:800;font-size:36px;display:flex;justify-content:space-between;align-items:center}
.btn.c{background:transparent;border:3px solid rgba(255,255,255,.35)} .btn svg{width:36px;height:36px}
.muhur{width:120px;height:120px;border-radius:50%;background:#004EA9;color:#fff;display:flex;align-items:center;justify-content:center;position:relative} .muhur svg{width:72px;height:72px}
"""
def alt(i,n,koyu=False): return f"<footer><img src='{LOGOB if koyu else LOGO}'/><span class='say'>{i}/{n}{'' if i==n else '<i>'+OK+'</i>'}</span></footer>"
SEK={'pilot':'Pilot','cat-eye':'Cat eye','kare':'Kare','koseli':'Köşeli','yuvarlak':'Yuvarlak','oval':'Oval','clubmaster':'Clubmaster'}
def urun(i,n,m,kat,etiket,metin,kutu_b,kutu):
    a=U[m]
    return f"""<section class='s acik' id='s{i}'><div class='ust'><span class='no'>{i-1:02d}</span><span class='cizgi'></span><span class='kat'>{kat}</span></div>
<div class='kart'><img src='{gorsel(m)}'/><span class='etiket'>{etiket}</span><span class='fiyat'>Fiyatı sitemizde</span></div>
<h2><small>{a['marka'].upper()}</small>{m}</h2><p class='metin'>{metin}</p><div class='kutu'><span>{kutu_b}</span>{kutu}</div>{alt(i,n)}</section>"""
def kapak(n,kat,h1,alt_y,modeller):
    g=''.join(f"<div><img src='{gorsel(m)}'/></div>" for m in modeller)
    return f"<section class='s koyu' id='s1'><div class='halka'></div><span class='kat'>{kat}</span><h1>{h1}</h1><p class='altyazi'>{alt_y}</p><div class='uclu'>{g}</div>{alt(1,n,True)}</section>"
def son(i,n,h1,metin,b1):
    return f"""<section class='s koyu' id='s{i}'><div class='halka'></div><span class='kat'>SEÇKİN OPTİK · ÇANAKKALE</span><h1>{h1}</h1><p class='altyazi'>{metin}</p>
<div class='cta'><div class='btn'>{b1}{OK}</div><div class='btn c'>Demircioğlu Cad. No:37/A, Çanakkale</div></div>{alt(i,n,True)}</section>"""
# 1) Captain Brooks
CB=[('CBS2138 C2 59','Çerçevesiz cat eye, altın saplarında örgü detayı. Kahverengi cam.','KİME YAKIŞIR','Oval ve kalp yüzler'),
    ('CBS2143 C3','İnce şampanya rengi metal, oval form. Mor degrade cam.','KİME YAKIŞIR','Kare ve köşeli yüz hatları'),
    ('CBS2107 C4','Altın çerçeve, siyah saplarda taç logosu. Gri cam.','KİME YAKIŞIR','Oval ve uzun yüzler'),
    ('CBS2080 C1 56','Çift köprülü kalın asetat, yeşil cam. Güçlü bir pilot yorumu.','KİME YAKIŞIR','Oval ve yuvarlak yüzler'),
    ('CBS2153 C1 56','Altıgen ince metal çerçeve, yeşil cam. Hafif ve modern.','KİME YAKIŞIR','Oval ve kalp yüzler')]
n=len(CB)+2
c1=kapak(n,'YENİ GELENLER','Captain <em>Brooks</em> vitrinde.','İtalyan tasarımı, mineral camlı 50 yeni model şimdi Seçkin Optik\'te. Kaydırın, öne çıkanları görün.',[CB[0][0],CB[3][0],CB[4][0]])
c1+=''.join(urun(i+2,n,m,'CAPTAIN BROOKS','YENİ',t,kb,k) for i,(m,t,kb,k) in enumerate(CB))
c1+=son(n,n,'50 model, <em>tek adres.</em>','Tüm Captain Brooks koleksiyonunu sitemizde inceleyebilir, mağazamızda deneyebilirsiniz. Satın almak için mağazamızla iletişime geçin.','WhatsApp · 0541 867 24 54')
# 2) Orijinallik
BR=['Ray-Ban','Vogue','Prada','Miu Miu','Versace','Dolce&amp;Gabbana','Emporio Armani','Armani Exchange','Burberry','Persol','Oakley','Michael Kors','Jimmy Choo','Giorgio Armani','Prada Linea Rossa','Ferrari','Swarovski','Tiffany &amp; Co.']
n2=6
c2=f"""<section class='s koyu' id='s1'><div class='halka'></div><div class='muhur'>{MUHUR}</div><span class='kat' style='margin-top:40px'>ORİJİNALLİK</span><h1>Bu gözlük <em>orijinal mi?</em></h1><p class='altyazi'>Güneş gözlüğü alırken en çok sorulan soru. Cevabımız bir belgeyle geliyor.</p>{alt(1,n2,True)}</section>
<section class='s acik' id='s2'><div class='ust'><span class='no'>01</span><span class='cizgi'></span><span class='kat'>YETKİLİ SATICI</span></div><h1 style='font-size:84px'>Luxottica <em>yetkili satıcısıyız.</em></h1>
<p class='metin' style='margin-top:30px'>Luxottica; Ray-Ban, Vogue, Prada ve Miu Miu gibi dünyanın önde gelen gözlük markalarının üreticisi. Seçkin Optik, bu markaları satmaya yetkili olduğunu gösteren resmi belgeye sahip.</p>
<div class='kutu'><span>BELGE</span>04.12.2026 tarihli · 31 Aralık 2027'ye kadar geçerli</div>{alt(2,n2)}</section>
<section class='s mavi' id='s3'><div class='ust'><span class='no'>02</span><span class='cizgi'></span><span class='kat'>KAPSANAN 18 MARKA</span></div>
<div class='liste'>{''.join(f'<div><b></b>{b}</div>' for b in BR)}</div>{alt(3,n2)}</section>
<section class='s acik' id='s4'><div class='ust'><span class='no'>03</span><span class='cizgi'></span><span class='kat'>RESMİ BELGE</span></div>
<div class='belge'><img src='file://{R}/belge/luxottica-yetki-belgesi.jpg'/></div><p class='metin' style='margin-top:30px'>Belgenin tamamını sitemizdeki her ürün sayfasında "Bu gözlük orijinal mi?" kartından açabilirsiniz.</p>{alt(4,n2)}</section>
<section class='s acik' id='s5'><div class='ust'><span class='no'>04</span><span class='cizgi'></span><span class='kat'>ORİJİNAL NASIL ANLAŞILIR</span></div>
<div class='adim'><b>1</b><div><h3>Faturasını isteyin</h3><p>Orijinal ürün faturalı satılır. Fatura, iade ve garanti hakkınızın da güvencesidir.</p></div></div>
<div class='adim'><b>2</b><div><h3>Sap içindeki kodlara bakın</h3><p>Model, renk kodu ve ölçüler sapın iç yüzünde yazar; kutu ve etiketle aynı olmalıdır.</p></div></div>
<div class='adim'><b>3</b><div><h3>Satıcının yetkisini sorun</h3><p>Yetkili satıcı, markanın dağıtıcısından aldığı belgeyi gösterebilir.</p></div></div>{alt(5,n2)}</section>"""
c2+=son(6,n2,'Gönül rahatlığıyla <em>seçebilirsiniz.</em>','Tüm ürünlerimiz %100 orijinal, faturalı ve orijinal kılıfıyla satılır. Bilgi için mağazamızla iletişime geçebilirsiniz.','WhatsApp · 0541 867 24 54')
# 3) Prada & Miu Miu
PM=[('MU09WS 19L09T','Miu Miu','Yeşil asetat, köşeli form, sapta büyük Miu Miu yazısı. Koyu gri cam.','STİL','Zarif ve günlük'),
    ('MU11ZS 16K07O 51','Miu Miu','İnce siyah asetat, dikdörtgen form. Sarı cam, sapta altın logo.','STİL','90\'lar esintisi'),
    ('PRA09S 19N20D 53','Prada','Mermer desenli bej asetat, geometrik form. Turuncu cam.','STİL','Cesur ve modern'),
    ('PR19WS 1AB06Z 52','Prada','Kalın siyah asetat, düz üst hat. Mavi-sarı degrade cam.','STİL','Klasik Prada imzası')]
n3=len(PM)+2
c3=kapak(n3,'YENİ SEZON','Prada ve <em>Miu Miu.</em>','İtalyan modasının iki imzası, yeni modelleriyle Seçkin Optik\'te.',[PM[0][0],PM[2][0],PM[1][0]])
c3+=''.join(urun(i+2,n3,m,b.upper(),'YENİ SEZON',t,kb,k) for i,(m,b,t,kb,k) in enumerate(PM))
c3+=son(n3,n3,'Luxottica yetkili <em>satıcısıyız.</em>','Prada ve Miu Miu dahil tüm modellerimiz orijinal ve faturalıdır. Koleksiyonun tamamı sitemizde; satın almak için mağazamızla iletişime geçebilirsiniz.','WhatsApp · 0541 867 24 54')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for ad,html,klasor,on in [('cb',c1,'carousel-03-captain-brooks','seckin-optik-captain-brooks'),('or',c2,'carousel-04-orijinallik','seckin-optik-orijinallik'),('pm',c3,'carousel-05-prada-miu-miu','seckin-optik-prada-miu-miu')]:
            pg=await b.new_page(viewport={'width':1080,'height':1350},device_scale_factor=1)
            f=D+f'/_{ad}.html';open(f,'w').write("<!doctype html><html lang='tr'><meta charset='utf-8'><style>"+CSS+"</style><body>"+html+"</body></html>")
            await pg.goto('file://'+f);await pg.wait_for_timeout(800)
            n=await pg.evaluate("document.querySelectorAll('.s').length")
            for i in range(1,n+1):
                el=await pg.query_selector(f'#s{i}');tmp='/tmp/_s.png';await el.screenshot(path=tmp)
                Image.open(tmp).convert('RGB').save(f'{D}/{klasor}/{on}-{i:02d}.jpg',quality=90,optimize=True)
            os.remove(f)
        await b.close()
asyncio.run(main())
print('ok')
