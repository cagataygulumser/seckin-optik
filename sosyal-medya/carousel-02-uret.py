import asyncio, os, json
from PIL import Image, ImageChops
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__))
R='/home/claude/repo-seckin/img'
LOGO=f'file://{R}/logo/seckin-optik-logo.svg'; LOGOB=f'file://{R}/logo/seckin-optik-logo-beyaz.svg'
sec={p['model']:p for p in json.load(open(D+'/sec.json'))}
def kirp(fn):
    im=Image.open(D+'/'+fn).convert('RGB'); bg=Image.new('RGB',im.size,(255,255,255))
    b=ImageChops.difference(im,bg).point(lambda v:255 if v>12 else 0).getbbox(); p=30
    b=(max(b[0]-p,0),max(b[1]-p,0),min(b[2]+p,im.size[0]),min(b[3]+p,im.size[1]))
    out=D+'/img/k-'+os.path.basename(fn); im.crop(b).save(out,quality=95); return 'file://'+out
def tl(v):
    v=float(v); t=f"{v:,.2f}".replace(',','X').replace('.',',').replace('X','.')
    return '₺'+(t[:-3] if t.endswith(',00') else t)
M=[('RB 3025 9001A5 55','Aviator','RB3025','1937','Pilotlar için tasarlandı, 1937’den beri üretiliyor. İnce metal çerçeve, damla cam.','Oval, kare ve kalp yüzler'),
   ('RB 2140 901 50','Wayfarer','RB2140','1952','Kalın asetat çerçevesi 1952’den beri neredeyse hiç değişmedi. Her kombine uyar.','Oval ve yuvarlak yüzler'),
   ('RB 3016 1367/B1 55','Clubmaster','RB3016','RETRO','Üstü kalın, altı ince çerçeve. Retro çizgisiyle hem günlük hem şık kullanım.','Oval ve kalp yüzler'),
   ('RB 3447 001/3M 50','Round Metal','RB3447','60’LAR','Yuvarlak cam, ince metal çerçeve. 60’ların müzisyen havasını taşır.','Kare ve köşeli yüz hatları'),
   ('RB 3548 001/BH 51','Hexagonal','RB3548','MODERN','Altıgen cam, ince altın rengi çerçeve. Yuvarlak ile köşeli arasında modern bir çizgi.','Oval ve yuvarlak yüzler'),
   ('RB 4165 710/13 54','Justin','RB4165','GENÇ','Wayfarer’dan ilham alan genç yorum. Mat dokulu, hafif çerçeve.','Yuvarlak ve oval yüzler')]
N=len(M)+2
OK="<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12h14M13 6l6 6-6 6'/></svg>"
def alt(i,koyu=False): return f"<footer><img src='{LOGOB if koyu else LOGO}'/><span class='say'>{i}/{N}{'' if i==N else '<i>'+OK+'</i>'}</span></footer>"
def model(i,m):
    p=sec[m[0]]
    return f"""<section class='s acik' id='s{i}'><div class='ust'><span class='no'>{i-1:02d}</span><span class='cizgi'></span><span class='kat'>RAY-BAN İKONLARI</span></div>
<div class='kart'><img src='{kirp(p['img'])}'/><span class='etiket'>{m[3]}</span><span class='fiyat'>{tl(p['fiyat'])}</span></div>
<h2>{m[1]} <small>{m[2]}</small></h2><p class='metin'>{m[4]}</p>
<div class='yakisir'><span>KİME YAKIŞIR</span>{m[5]}</div>{alt(i)}</section>"""
kapak=[kirp(sec[k]['img']) for k in ('RB 3025 9001A5 55','RB 2140 901 50','RB 3447 001/3M 50')]
html=f"""<!doctype html><html lang='tr'><meta charset='utf-8'><style>
@font-face{{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs.ttf');font-weight:200 800}}
*{{box-sizing:border-box;margin:0;padding:0}} body{{font-family:PJS,sans-serif;background:#888}}
.s{{width:1080px;height:1350px;position:relative;padding:84px 84px 150px;overflow:hidden;display:flex;flex-direction:column}}
.acik{{background:#fff;color:#02122C}} .koyu{{background:#02122C;color:#fff}}
footer{{position:absolute;left:84px;right:84px;bottom:64px;display:flex;justify-content:space-between;align-items:center}}
footer img{{height:46px}}
.say{{display:flex;align-items:center;gap:14px;font-weight:700;font-size:26px;color:#5B6475}} .koyu .say{{color:#AFC0D8}}
.say i{{width:52px;height:52px;border-radius:50%;background:#004EA9;color:#fff;display:flex;align-items:center;justify-content:center}} .say i svg{{width:26px;height:26px}}
.ust{{display:flex;align-items:center;gap:20px;margin-bottom:36px}}
.no{{font-weight:800;font-size:120px;line-height:.82;letter-spacing:-.04em;color:#004EA9}}
.cizgi{{flex:0 0 64px;height:5px;border-radius:3px;background:#004EA9;opacity:.35;margin-left:8px}}
.kat{{font-weight:700;font-size:22px;letter-spacing:.14em;color:#5B6475}}
.kart{{height:540px;border-radius:44px;background:#F4F6FA;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none}}
.kart img{{width:84%;height:74%;mix-blend-mode:multiply;object-fit:contain;margin-top:30px}}
.etiket{{position:absolute;left:28px;top:28px;background:#02122C;color:#fff;font-weight:800;font-size:24px;letter-spacing:.06em;padding:14px 24px;border-radius:999px}}
.fiyat{{position:absolute;right:28px;top:28px;background:#004EA9;color:#fff;font-weight:800;font-size:34px;padding:12px 26px;border-radius:999px;letter-spacing:-.01em}}
h2{{font-weight:800;font-size:92px;line-height:1;letter-spacing:-.035em;margin:44px 0 20px;display:flex;align-items:baseline;gap:22px}}
h2 small{{font-weight:700;font-size:30px;letter-spacing:.06em;color:#004EA9}}
.metin{{font-weight:500;font-size:34px;line-height:1.4;color:#3A4354}}
.yakisir{{margin-top:auto;background:#E8F0FB;border-radius:28px;padding:22px 30px;font-weight:800;font-size:32px;color:#02122C}}
.yakisir span{{display:block;font-weight:700;font-size:20px;letter-spacing:.14em;color:#004EA9;margin-bottom:6px}}
.kapak .halka{{position:absolute;right:-220px;top:-220px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(0,78,169,.55),rgba(0,78,169,0) 68%)}}
.kapak .kat{{color:#8EC1FF;position:relative}}
.kapak h1{{font-weight:800;font-size:112px;line-height:1;letter-spacing:-.04em;margin-top:28px;position:relative}} .kapak h1 em{{font-style:normal;color:#8EC1FF}}
.uclu{{margin-top:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:20px}}
.uclu div{{background:#fff;border-radius:36px;height:420px;display:flex;align-items:center;justify-content:center}}
.uclu img{{width:86%;height:70%;object-fit:contain}}
.altyazi{{font-weight:600;font-size:30px;color:#C7D3E6;margin-bottom:10px}}
.son{{align-items:center;text-align:center;justify-content:center;padding-bottom:200px}}
.son .logo{{height:96px;margin-bottom:56px}}
.son h3{{font-weight:800;font-size:84px;line-height:1.05;letter-spacing:-.03em;margin-bottom:26px}} .son h3 em{{font-style:normal;color:#8EC1FF}}
.son p{{font-size:34px;line-height:1.45;color:#C7D3E6;font-weight:500;max-width:820px}}
.site{{margin-top:44px;background:#004EA9;border-radius:999px;padding:22px 44px;font-weight:800;font-size:34px}}
.sube{{display:flex;gap:16px;margin-top:22px}} .sube span{{border:2px solid rgba(255,255,255,.22);border-radius:999px;padding:16px 32px;font-weight:700;font-size:28px}}
</style><body>
<section class='s koyu kapak' id='s1'><div class='halka'></div><span class='kat'>RAY-BAN İKONLARI</span>
<h1>6 klasik Ray-Ban. <em>Hangisi sizin tarzınız?</em></h1>
<div class='uclu'>{''.join(f"<div><img src='{k}'/></div>" for k in kapak)}</div><p class='altyazi'>Hikâyeleri ve kime yakıştıklarıyla</p>{alt(1,True)}</section>
{''.join(model(i+2,m) for i,m in enumerate(M))}
<section class='s koyu son' id='s{N}'><img class='logo' src='{LOGOB}'/>
<h3>Sizin favoriniz hangisi? <em>Yoruma yazın.</em></h3>
<p>50’den fazla orijinal Ray-Ban modeli mağazalarımızda ve sitemizde. Hangisi yüzünüze uyar, birlikte seçelim.</p>
<div class='site'>seckinoptikcanakkale.com</div><div class='sube'><span>Çanakkale</span><span>Gelibolu</span></div>
<footer style='justify-content:flex-end'><span class='say'>{N}/{N}</span></footer></section></body></html>"""
open(D+'/carousel.html','w',encoding='utf-8').write(html)
OUT='/mnt/user-data/outputs/seckin-carousel-02-rayban'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1350})
        await pg.goto('file://'+D+'/carousel.html'); await pg.wait_for_timeout(800); os.makedirs(OUT,exist_ok=True)
        for i in range(1,N+1): await pg.locator(f'#s{i}').screenshot(path=f'{OUT}/seckin-optik-rayban-{i:02d}.jpg',type='jpeg',quality=93)
        await b.close()
asyncio.run(main())
c=Image.new('RGB',(4*550,2*685),(120,120,120))
for i in range(N):
    im=Image.open(f'{OUT}/seckin-optik-rayban-{i+1:02d}.jpg').resize((540,675)); c.paste(im,(5+(i%4)*550,5+(i//4)*685))
c.save(D+'/onizleme.jpg',quality=85)
for m in M: print(m[1],tl(sec[m[0]]['fiyat']),sec[m[0]]['url'])
