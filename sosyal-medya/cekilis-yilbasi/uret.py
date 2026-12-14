import asyncio,os
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__)); S=os.path.dirname(D); L='file://'+os.path.dirname(S)+'/img/logo/seckin-optik-logo-beyaz.svg'
import random; random.seed(7)
kar=''.join(f"<i style='left:{random.randint(0,1080)}px;top:{random.randint(0,1350)}px;width:{s}px;height:{s}px;opacity:{random.uniform(.10,.35):.2f}'></i>" for s in [random.choice([3,4,5,6,8]) for _ in range(70)])
H=f"""<html><head><style>
@font-face{{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs500.ttf');font-weight:400 500}}@font-face{{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs700.ttf');font-weight:600 700}}@font-face{{font-family:PJS;src:url('file:///tmp/claude-0/font/pjs800.ttf');font-weight:800}}
*{{box-sizing:border-box;margin:0;padding:0}}body{{font-family:PJS,sans-serif}}
.s{{width:1080px;height:1350px;position:relative;overflow:hidden;background:#02122C;color:#fff;padding:76px 76px 70px;display:flex;flex-direction:column}}
.kar i{{position:absolute;border-radius:50%;background:#fff}}
.isik{{position:absolute;right:-260px;top:-260px;width:820px;height:820px;border-radius:50%;background:radial-gradient(circle,rgba(0,78,169,.65),rgba(0,78,169,0) 68%)}}
.isik2{{position:absolute;left:-300px;bottom:-200px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(214,176,98,.22),rgba(214,176,98,0) 65%)}}
.ust{{display:flex;justify-content:space-between;align-items:center;position:relative}}
.ust img{{height:50px}}
.rozet{{border:2px solid rgba(232,200,130,.6);color:#E8C882;font-weight:800;font-size:22px;letter-spacing:.16em;padding:12px 22px;border-radius:999px}}
h1{{font-weight:800;font-size:104px;line-height:1;letter-spacing:-.04em;margin-top:58px;position:relative}}
h1 em{{font-style:normal;color:#8EC1FF}}
.alt{{font-weight:500;font-size:34px;line-height:1.4;color:#C7D3E6;margin-top:22px;position:relative}}
.alt b{{color:#fff;font-weight:800}}
.ikili{{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:46px;position:relative}}
.k{{background:#fff;border-radius:36px;height:390px;position:relative;display:flex;align-items:center;justify-content:center}}
.k img{{width:84%;height:64%;object-fit:contain;mix-blend-mode:multiply;margin-top:34px}}
.k span{{position:absolute;left:22px;top:22px;background:#02122C;color:#fff;font-weight:800;font-size:22px;letter-spacing:.05em;padding:11px 18px;border-radius:999px}}
.kosul{{margin-top:40px;position:relative}}
.kosul h3{{font-weight:700;font-size:22px;letter-spacing:.16em;color:#8EC1FF;margin-bottom:18px}}
.adimlar{{display:grid;grid-template-columns:1fr 1fr;gap:18px}}
.adim{{background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.14);border-radius:28px;padding:24px 26px;display:flex;gap:18px;align-items:center}}
.adim b{{flex:none;width:58px;height:58px;border-radius:50%;background:#004EA9;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800}}
.adim p{{font-weight:800;font-size:31px;line-height:1.15}}
.adim p small{{display:block;font-weight:500;font-size:23px;color:#C7D3E6;margin-top:4px}}
.son{{margin-top:auto;position:relative;display:flex;justify-content:space-between;align-items:center;background:#E8C882;color:#02122C;border-radius:999px;padding:24px 36px}}
.son b{{font-weight:800;font-size:34px}} .son span{{font-weight:700;font-size:24px}}
</style></head><body><div class='s'><div class='kar'>{kar}</div><div class='isik'></div><div class='isik2'></div>
<div class='ust'><img src='{L}'/><span class='rozet'>YILBAŞI ÇEKİLİŞİ</span></div>
<h1>Yeni yıla <em>Vogue</em><br>ile girin.</h1>
<p class='alt'><b>2 takipçimize</b> birer orijinal Vogue güneş gözlüğü hediye ediyoruz.</p>
<div class='ikili'>
<div class='k'><span>VO5547-SI</span><img src='k-vogue-vo5547si-30568g-1.jpg'/></div>
<div class='k'><span>VO5607-S</span><img src='k-vogue-vo5607s-317511-1.jpg'/></div>
</div>
<div class='kosul'><h3>NASIL KATILIRSINIZ?</h3><div class='adimlar'>
<div class='adim'><b>1</b><p>Bu gönderiyi beğenin<small>Kalbe dokunmanız yeterli</small></p></div>
<div class='adim'><b>2</b><p>Yorum yazın<small>Sizi yorumlarda görelim</small></p></div>
</div></div>
<div class='son'><b>Son gün: 31 Aralık</b><span>@seckinoptik17</span></div>
</div></body></html>"""
open(D+'/g.html','w').write(H)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1080,'height':1350})
        await pg.goto('file://'+D+'/g.html');await pg.wait_for_timeout(600)
        await pg.screenshot(path=D+'/seckin-optik-yilbasi-cekilisi.jpg',type='jpeg',quality=92,clip={'x':0,'y':0,'width':1080,'height':1350})
        await b.close()
asyncio.run(main())
