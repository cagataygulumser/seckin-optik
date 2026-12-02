import subprocess,os
F="node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-"
CSS=f"""@font-face{{font-family:PJS;src:url({F}latin-wght-normal.woff2) format('woff2');font-weight:200 800;unicode-range:U+0000-00FF,U+2000-206F,U+20AC,U+2190-2193}}
@font-face{{font-family:PJS;src:url({F}latin-ext-wght-normal.woff2) format('woff2');font-weight:200 800;unicode-range:U+0100-02AF,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0}}
*{{box-sizing:border-box;margin:0;padding:0}}html,body{{width:100%;height:100%;overflow:hidden}}
body{{font-family:PJS,sans-serif;color:#02122C;-webkit-font-smoothing:antialiased;position:relative}}
.lac{{background:radial-gradient(120% 140% at 85% 0%,#0E3A7A 0%,#0B2447 38%,#02122C 78%);color:#fff}}
.acik{{background:linear-gradient(120deg,#F4F6FA 0%,#E8F0FB 100%)}}
.ey{{font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#004EA9}}
.lac .ey{{color:#8DB8FF}}
h1{{font-weight:800;letter-spacing:-.03em;line-height:1.04}}
.alt{{font-size:14.5px;font-weight:500;line-height:1.45;color:#5B6475}}.lac .alt{{color:#C6D3E8}}
.hap{{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 18px;border-radius:99px;background:#004EA9;color:#fff;font-size:13.5px;font-weight:700}}
.lac .hap{{background:#fff;color:#02122C}}
.m{{position:absolute;left:38px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:12px;width:300px}}
.urun{{position:absolute;mix-blend-mode:multiply}}
.cip{{display:inline-flex;height:28px;align-items:center;padding:0 12px;border-radius:99px;border:1px solid rgba(255,255,255,.28);font-size:12.5px;font-weight:600;color:#fff}}
"""
def sayfa(ad,w,h,govde,sinif=""):
    open(ad+".html","w").write(f"<!doctype html><meta charset=utf-8><style>{CSS}</style><body class='{sinif}'>{govde}</body>")
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars",f"--window-size={w},{h}","--force-device-scale-factor=2","--virtual-time-budget=3000",f"--screenshot=cikti-{ad}.png","file://"+os.path.abspath(ad+".html")],capture_output=True)
isaret=open("seckin-optik-isaret.svg").read().replace("#02122C","#fff").replace("#004EA9","#8DB8FF")
def su(stil): return f"<div style='position:absolute;opacity:.07;{stil}'>{isaret.replace("width='296' height='144'","width='100%' height='100%'")}</div>"
B=(610,300)
# 1 vitrin
sayfa("banner-1-vitrin",*B,f"""{su('left:-90px;bottom:-96px;width:420px;height:204px')}
<div class=m style='width:310px'><span class=ey>Çanakkale · Gelibolu</span><h1 style='font-size:35px'>Gözlükte <span style='color:#8DB8FF'>orijinal</span> ve seçkin olanı.</h1><p class=alt>Optisyen güvencesiyle, faturalı güneş gözlükleri.</p></div>
<div style="position:absolute;right:26px;top:26px;bottom:26px;width:222px;border-radius:20px;background:url(magaza-ic-1.jpg) 62% 50%/cover;box-shadow:0 18px 40px rgba(0,0,0,.35);outline:1px solid rgba(255,255,255,.14)"></div>""","lac")
# 2 kadin
sayfa("banner-2-kadin",*B,"""<div style='position:absolute;right:-90px;top:-90px;width:380px;height:380px;border-radius:50%;background:#fff;opacity:.75'></div>
<div class=m style='width:250px'><span class=ey>Kadın</span><h1 style='font-size:38px'>Kadın güneş gözlükleri</h1><span><span class=hap>Modelleri gör <span>→</span></span></span></div>
<img class=urun src=prada-kahve.png style='right:-34px;top:58px;width:400px'>""","acik")
# 3 erkek
sayfa("banner-3-erkek",*B,"""<div style='position:absolute;right:-70px;bottom:-120px;width:400px;height:400px;border-radius:50%;background:#fff;opacity:.75'></div>
<div class=m style='width:250px'><span class=ey>Erkek</span><h1 style='font-size:38px'>Erkek güneş gözlükleri</h1><span><span class=hap>Modelleri gör <span>→</span></span></span></div>
<img class=urun src=ea-siyah.png style='right:6px;top:82px;width:318px'>""","acik")
# 4 markalar
sayfa("banner-4-markalar",*B,f"""{su('left:-80px;bottom:-90px;width:420px;height:204px')}
<div class=m style='width:290px'><span class=ey>Markalar</span><h1 style='font-size:35px'>Seçkin markalar tek mağazada</h1><div style='display:flex;flex-wrap:wrap;gap:6px'><span class=cip>Prada</span><span class=cip>Emporio Armani</span><span class=cip>Armani Exchange</span><span class=cip style='border-color:transparent;padding-left:4px;color:#8DB8FF'>ve daha fazlası</span></div></div>
<div style='position:absolute;right:26px;top:46px;bottom:46px;width:236px;border-radius:20px;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.35);overflow:hidden'><img src=prada-siyah.png style='position:absolute;left:-14px;top:42px;width:270px'></div>""","lac")
# 5 yeni
sayfa("banner-5-yeni",*B,f"""<div style='position:absolute;right:34px;top:50%;transform:translateY(-50%);width:214px;height:214px;border-radius:50%;background:radial-gradient(120% 120% at 80% 0%,#0E3A7A,#02122C 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;box-shadow:0 20px 44px rgba(2,18,44,.28)'><div style='width:120px;height:58px'>{isaret.replace("width='296' height='144'","width='100%' height='100%'")}</div><span style='font-size:13px;font-weight:700;letter-spacing:.22em;color:#8DB8FF'>YENİ SEZON</span></div>
<div class=m style='width:290px'><span class=ey>Yeni</span><h1 style='font-size:38px'>Yeni gelenler</h1><p class=alt>Koleksiyona son eklenen güneş gözlükleri.</p><span><span class=hap>Hemen incele <span>→</span></span></span></div>""","acik")
# 6 magaza
sayfa("banner-6-magaza",*B,"""<div style="position:absolute;inset:0;background:url(magaza-vitrin.jpg) 50% 12%/cover"></div>
<div style='position:absolute;inset:0;background:linear-gradient(180deg,rgba(2,18,44,0) 26%,rgba(2,18,44,.9) 46%,#02122C 62%)'></div>
<div style='position:absolute;left:38px;right:38px;bottom:28px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px;color:#fff'><div><span class=ey style='color:#8DB8FF'>Mağazalarımız</span><h1 style='font-size:30px;margin-top:8px'>Çanakkale ve Gelibolu'da yanınızdayız</h1></div></div>""","lac")
# kapaklar
sayfa("kapak-mobil",751,255,f"""{su('right:-70px;top:-30px;width:520px;height:253px;opacity:.09')}""","lac")
logo=open("seckin-optik-logo-beyaz.svg").read().replace("width='1076' height='176'","height='100%'")
sayfa("kapak-web",1201,99,f"""<div style='position:absolute;left:41%;top:0;bottom:0;display:flex;align-items:center;gap:18px'><span style='font-size:20px;font-weight:800;letter-spacing:-.02em'>Gözlükte <span style='color:#8DB8FF'>orijinal</span> ve seçkin olanı.</span><span style='width:1px;height:26px;background:rgba(255,255,255,.3)'></span><span style='font-size:11.5px;font-weight:600;letter-spacing:.14em;color:#C6D3E8'>ÇANAKKALE · GELİBOLU</span></div>""","lac")
