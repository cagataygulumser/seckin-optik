# Seçkin Optik — yumuşak / sade Instagram şablonu (1080x1350, 3:4 profil ızgarasına güvenli)
import asyncio, os, json, re
from PIL import Image, ImageChops
from playwright.async_api import async_playwright
S=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(S)+'/img'
LOGO=f'file://{R}/logo/seckin-optik-logo.svg'
U={a['model']:a for a in json.load(open('/home/claude/w11/urunler.json'))}
def gorsel(m,klasor):
    fn=re.search(r'/img/urunler/([^/]+)$',U[m]['img']).group(1)
    im=Image.open(f'{R}/urunler/{fn}').convert('RGB');bg=Image.new('RGB',im.size,(255,255,255))
    b=ImageChops.difference(im,bg).point(lambda v:255 if v>12 else 0).getbbox();p=10
    b=(max(b[0]-p,0),max(b[1]-p,0),min(b[2]+p,im.size[0]),min(b[3]+p,im.size[1]))
    os.makedirs(klasor+'/img',exist_ok=True);out=klasor+'/img/k-'+fn;im.crop(b).save(out,quality=95);return 'file://'+out
CSS="""@font-face{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs500.ttf');font-weight:400 500}@font-face{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs700.ttf');font-weight:600 700}
*{box-sizing:border-box;margin:0;padding:0} body{font-family:PJS,sans-serif;background:#999}
.s{width:1080px;height:1350px;position:relative;background:#F6F3EE;color:#1F2A3A;display:flex;flex-direction:column;align-items:center;text-align:center;padding:120px 150px 0;overflow:hidden}
.s.k{background:#EDF1F6}
.logo{height:34px;opacity:.9}
.etk{margin-top:70px;font-weight:600;font-size:19px;letter-spacing:.28em;color:#8A7F72}
h1{font-weight:600;font-size:60px;line-height:1.14;letter-spacing:-.02em;margin-top:22px}
h1 em{font-style:normal;color:#4F6F9C}
p.m{font-weight:500;font-size:25px;line-height:1.6;color:#6B6F78;margin-top:22px;max-width:700px}
.foto{flex:1;width:100%;display:flex;align-items:center;justify-content:center;position:relative}
.foto img{max-width:600px;max-height:330px;mix-blend-mode:multiply;position:relative;z-index:1}
.foto:after{content:'';position:absolute;bottom:calc(50% - 175px);width:460px;height:26px;border-radius:50%;background:radial-gradient(rgba(60,50,40,.16),rgba(60,50,40,0) 70%)}
.ad{font-weight:600;font-size:17px;letter-spacing:.26em;color:#8A7F72}
.model{font-weight:600;font-size:38px;letter-spacing:-.01em;margin-top:10px}
.not{font-weight:500;font-size:23px;color:#6B6F78;margin-top:12px}
.rozet{display:inline-block;margin-top:22px;font-weight:600;font-size:17px;letter-spacing:.18em;color:#4F6F9C;border:1.5px solid #C9D4E3;border-radius:999px;padding:10px 20px}
.alt{height:150px;display:flex;align-items:center;justify-content:center;gap:10px}
.alt i{width:7px;height:7px;border-radius:50%;background:#D5CEC4} .alt i.a{background:#4F6F9C;width:22px;border-radius:4px}
.liste{margin-top:60px;width:100%;display:flex;flex-direction:column;gap:18px}
.liste div{display:flex;gap:26px;align-items:flex-start;text-align:left;background:#FFFFFF;border-radius:24px;padding:34px 38px}
.liste b{flex:none;font-weight:600;font-size:20px;color:#4F6F9C;letter-spacing:.06em;margin-top:4px}
.liste h3{font-weight:600;font-size:27px} .liste p{font-weight:500;font-size:22px;line-height:1.5;color:#6B6F78;margin-top:6px}
.ilet{margin-top:auto;margin-bottom:10px;width:100%;display:flex;flex-direction:column;gap:14px}
.ilet div{background:#fff;border-radius:20px;padding:24px;font-weight:600;font-size:25px}
.ilet span{display:block;font-weight:600;font-size:15px;letter-spacing:.24em;color:#8A7F72;margin-bottom:6px}
"""
def noktalar(i,n): return "<div class='alt'>"+''.join(f"<i class='{'a' if j==i else ''}'></i>" for j in range(1,n+1))+"</div>"
def kapak(i,n,etk,h1,m,urun,klasor):
    return f"<section class='s' id='s{i}'><img class='logo' src='{LOGO}'/><div class='etk'>{etk}</div><h1>{h1}</h1><p class='m'>{m}</p><div class='foto'><img src='{gorsel(urun,klasor)}'/></div>{noktalar(i,n)}</section>"
def bilgi(i,n,etk,h1,maddeler):
    l=''.join(f"<div><b>{k+1:02d}</b><span><h3>{a}</h3><p>{b}</p></span></div>" for k,(a,b) in enumerate(maddeler))
    return f"<section class='s k' id='s{i}'><img class='logo' src='{LOGO}'/><div class='etk'>{etk}</div><h1>{h1}</h1><div style='flex:1;display:flex;align-items:center;width:100%'><div class='liste' style='margin-top:0'>{l}</div></div>{noktalar(i,n)}</section>"
def urun(i,n,m,notu,rozet,klasor):
    a=U[m]
    return f"<section class='s' id='s{i}'><img class='logo' src='{LOGO}'/><div class='foto'><img src='{gorsel(m,klasor)}'/></div><div class='ad'>{a['marka'].upper()}</div><div class='model'>{m}</div><div class='not'>{notu}</div><div><span class='rozet'>{rozet}</span></div><div style='height:70px'></div>{noktalar(i,n)}</section>"
def son(i,n,h1,m):
    return f"""<section class='s k' id='s{i}'><img class='logo' src='{LOGO}'/><div class='etk'>SEÇKİN OPTİK · ÇANAKKALE</div><h1>{h1}</h1><p class='m'>{m}</p>
<div class='ilet'><div><span>WHATSAPP</span>0541 867 24 54</div><div><span>MAĞAZA</span>Demircioğlu Cad. No:37/A, Çanakkale</div></div>{noktalar(i,n)}</section>"""
async def yaz(html,klasor,ad,n):
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1080,'height':1350})
        f=klasor+'/_t.html';open(f,'w').write(f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{html}</body></html>");await pg.goto('file://'+f);await pg.wait_for_timeout(1000)
        for i in range(1,n+1):
            await pg.locator(f'#s{i}').screenshot(path=f'{klasor}/{ad}-{i:02d}.jpg',type='jpeg',quality=93)
        await b.close()
