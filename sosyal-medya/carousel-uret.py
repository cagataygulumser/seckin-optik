import asyncio, os
from playwright.async_api import async_playwright
R='/home/claude/repo-seckin/img'
U=lambda n: f'file://{R}/urunler/{n}'
LOGO=f'file://{R}/logo/seckin-optik-logo.svg'; LOGOB=f'file://{R}/logo/seckin-optik-logo-beyaz.svg'
OK="<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12h14M13 6l6 6-6 6'/></svg>"
N=7
def alt(i,koyu=False):
    return f"<footer><img src='{LOGOB if koyu else LOGO}'/><span class='say'>{i}/{N}{'' if i==N else '<i>'+OK+'</i>'}</span></footer>"
def ipucu(i,no,baslik,metin,gorsel,etiket,ek=''):
    return f"""<section class='s acik' id='s{i}'><div class='ust'><span class='no'>{no}</span><span class='cizgi'></span><span class='kat'>GÜNEŞ GÖZLÜĞÜ REHBERİ</span></div>
<h2>{baslik}</h2><p class='metin'>{metin}</p>{ek}
<div class='kart'><img src='{U(gorsel)}'/><span class='etiket'>{etiket}</span></div>{alt(i)}</section>"""
renkler="""<ul class='renkler'><li><b style='background:#4A4F57'></b><div><strong>Füme</strong>Renkleri doğal gösterir, günlük kullanım</div></li>
<li><b style='background:#7A4E2D'></b><div><strong>Kahve</strong>Kontrastı artırır, sürüşte rahat</div></li>
<li><b style='background:#3E5B45'></b><div><strong>Yeşil</strong>Dengeli görüş, gözü yormaz</div></li></ul>"""
olcu="""<div class='olcu'><div><b>53</b><span>Cam genişliği</span></div><div><b>21</b><span>Köprü</span></div><div><b>145</b><span>Sap boyu</span></div></div>"""
html=f"""<!doctype html><html lang='tr'><meta charset='utf-8'><style>
@font-face{{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs.ttf');font-weight:200 800}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:PJS,sans-serif;background:#888}}
.s{{width:1080px;height:1350px;position:relative;padding:88px 84px 150px;overflow:hidden;display:flex;flex-direction:column}}
.acik{{background:#fff;color:#02122C}} .koyu{{background:#02122C;color:#fff}}
footer{{position:absolute;left:84px;right:84px;bottom:64px;display:flex;justify-content:space-between;align-items:center}}
footer img{{height:46px}}
.say{{display:flex;align-items:center;gap:14px;font-weight:700;font-size:26px;color:#5B6475}}
.koyu .say{{color:#AFC0D8}}
.say i{{width:52px;height:52px;border-radius:50%;background:#004EA9;color:#fff;display:flex;align-items:center;justify-content:center}}
.say i svg{{width:26px;height:26px}}
.ust{{display:flex;align-items:center;gap:20px;margin-bottom:44px}}
.no{{font-weight:800;font-size:150px;line-height:.82;letter-spacing:-.04em;color:#004EA9}}
.cizgi{{flex:0 0 64px;height:5px;border-radius:3px;background:#004EA9;opacity:.35;margin-left:8px}}
.kat{{font-weight:700;font-size:22px;letter-spacing:.14em;color:#5B6475}}
h2{{font-weight:800;font-size:74px;line-height:1.06;letter-spacing:-.03em;margin-bottom:26px}}
.metin{{font-weight:500;font-size:34px;line-height:1.42;color:#3A4354;max-width:860px}}
.metin b{{color:#02122C;font-weight:800}}
.kart{{margin-top:44px;flex:1;min-height:0;border-radius:44px;background:#F4F6FA;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden}}
.kart img{{width:86%;height:96%;mix-blend-mode:multiply;object-fit:contain}}
.etiket{{position:absolute;left:28px;top:28px;background:#004EA9;color:#fff;font-weight:800;font-size:24px;letter-spacing:.04em;padding:14px 24px;border-radius:999px}}
.renkler{{list-style:none;display:grid;gap:16px;margin-top:6px}}
.renkler li{{display:flex;gap:22px;align-items:center;font-size:27px;color:#3A4354;font-weight:500}}
.renkler b{{width:54px;height:54px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 5px rgba(255,255,255,.35),0 0 0 2px #E6E9EF}}
.renkler strong{{display:block;color:#02122C;font-weight:800;font-size:30px;line-height:1.2}}
.olcu{{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:30px}}
.olcu div{{background:#E8F0FB;border-radius:28px;padding:22px 10px;text-align:center}}
.olcu b{{display:block;font-weight:800;font-size:60px;line-height:1;color:#004EA9;letter-spacing:-.02em}}
.olcu span{{font-weight:700;font-size:22px;color:#3A4354}}
/* kapak */
.kapak .halka{{position:absolute;right:-220px;top:-220px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(0,78,169,.55),rgba(0,78,169,0) 68%)}}
.kapak .kat{{color:#8EC1FF;position:relative}}
.kapak h1{{font-weight:800;font-size:108px;line-height:1.0;letter-spacing:-.04em;margin-top:30px;position:relative}}
.kapak h1 em{{font-style:normal;color:#8EC1FF}}
.kapak .kart{{background:#fff;margin-top:64px}}
.kapak .etiket{{background:#02122C}}
/* son */
.son{{align-items:center;text-align:center;justify-content:center;padding-bottom:210px}}
.son .logo{{height:104px;margin-bottom:64px}}
.son h2{{font-size:84px;margin-bottom:28px}} .son h2 em{{font-style:normal;color:#8EC1FF}}
.son p{{font-size:34px;line-height:1.45;color:#C7D3E6;font-weight:500;max-width:800px}}
.sube{{display:flex;gap:16px;margin-top:54px}}
.sube span{{border:2px solid rgba(255,255,255,.22);border-radius:999px;padding:18px 34px;font-weight:700;font-size:30px}}
.kaydet{{margin-top:26px;background:#004EA9;border-radius:999px;padding:20px 40px;font-weight:800;font-size:30px}}
</style><body>
<section class='s koyu kapak' id='s1'><div class='halka'></div><span class='kat'>GÜNEŞ GÖZLÜĞÜ REHBERİ</span>
<h1>Güneş gözlüğü alırken bakmanız gereken <em>5 şey</em></h1>
<div class='kart'><img src='{U("ray-ban-rb0316s-6826j5-1.jpg")}'/><span class='etiket'>Kaydırın</span></div>{alt(1,True)}</section>
{ipucu(2,'01','Önce etikete bakın: UV400','<b>Koyu cam, koruma demek değildir.</b> UV filtresi olmayan koyu camın arkasında göz bebeği büyür ve göze daha fazla zararlı ışın girer.','prada-pr-a01s-15o10c-1.jpg','UV400 FİLTRE')}
{ipucu(3,'02','Parlama yoruyorsa: polarize','Polarize cam; yol, deniz ve kar yüzeyinden yansıyan parlamayı keser. <b>Araç kullananlar ve deniz kenarı için ideal.</b>','vogue-vj2015-w44-71-1.jpg','POLARİZE CAM')}
<section class='s acik kisa' id='s4'><div class='ust'><span class='no'>03</span><span class='cizgi'></span><span class='kat'>GÜNEŞ GÖZLÜĞÜ REHBERİ</span></div>
<h2>Cam rengi sadece zevk değil</h2><p class='metin' style='margin-bottom:26px'>Her rengin görüşe etkisi farklıdır.</p>{renkler}
<div class='kart'><img src='{U("vogue-0vo5553s-314800-1.jpg")}'/><span class='etiket'>CAM RENGİ</span></div>{alt(4)}</section>
<section class='s acik kisa' id='s5'><div class='ust'><span class='no'>04</span><span class='cizgi'></span><span class='kat'>GÜNEŞ GÖZLÜĞÜ REHBERİ</span></div>
<h2>Ölçü yüzünüze uymalı</h2><p class='metin'>Sapın iç kısmında yazan üç sayı çerçevenin ölçüsüdür. Gözlük şakağa baskı yapmamalı, burundan kaymamalı.</p>{olcu}
<div class='kart'><img src='{U("ray-ban-rb0316s-6826j5-2.jpg")}'/><span class='etiket'>53-21-145</span></div>{alt(5)}</section>
{ipucu(6,'05','Orijinal ürün, faturalı alışveriş','Taklit ürünlerde UV koruması garanti edilemez. <b>Faturalı, garantili ve yetkili satıcıdan</b> alın; gözünüz için en güvenli yol budur.','gigi-studios-ggs-6705-1-1.png','ORİJİNAL · GARANTİLİ')}
<section class='s koyu son' id='s7'><img class='logo' src='{LOGOB}'/>
<h2>Hangisi size uyar? <em>Birlikte seçelim.</em></h2>
<p>Yüzünüze ve kullanımınıza en uygun modeli optisyenimizle seçin. Sorularınız için mesaj atın.</p>
<div class='sube'><span>Çanakkale</span><span>Gelibolu</span></div><div class='kaydet'>Kaydedin, lazım olunca dönün</div>
<footer style='justify-content:flex-end'><span class='say'>7/7</span></footer></section>
</body></html>"""
open('carousel.html','w',encoding='utf-8').write(html)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1350})
        await pg.goto('file://'+os.path.abspath('carousel.html')); await pg.wait_for_timeout(800)
        os.makedirs('/mnt/user-data/outputs/seckin-carousel-01',exist_ok=True)
        for i in range(1,N+1):
            await pg.locator(f'#s{i}').screenshot(path=f'/mnt/user-data/outputs/seckin-carousel-01/seckin-optik-carousel-{i:02d}.jpg',type='jpeg',quality=93)
        await b.close()
asyncio.run(main())
from PIL import Image
c=Image.new('RGB',(4*550,2*685),(120,120,120))
for i in range(N):
    im=Image.open(f'/mnt/user-data/outputs/seckin-carousel-01/seckin-optik-carousel-{i+1:02d}.jpg').resize((540,675)); c.paste(im,(5+(i%4)*550,5+(i//4)*685))
c.save('onizleme.jpg',quality=85); print(im.size)
