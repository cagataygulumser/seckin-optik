import asyncio, os
from PIL import Image
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__))
src=open(D+'/carousel-345-uret.py').read().split('# 1) Captain Brooks')[0]
exec(src)
H=[('PR16WS 2AU6S1 53','ANNEYE','Kaplumbağa desenli geometrik çerçeve, kahverengi degrade cam. Sapta Prada logosu.','NEDEN BU?','Zamansız ve zarif'),
   ('RB 3025 9001A5 55','BABAYA','Efsane Aviator: ince bronz metal çerçeve, kahverengi degrade cam.','NEDEN BU?','Her yaşa ve her yüze uyan klasik'),
   ('MU09WS 19L09T','SEVGİLİNE','Yeşil asetat, köşeli form, sapta altın Miu Miu yazısı. Koyu gri cam.','NEDEN BU?','Göz alıcı ama abartısız'),
   ('PS54ZS 1BO02G','SEVGİLİNE','Prada Linea Rossa: mat siyah metal, çift köprü, saplarda kırmızı şerit. Polarize gri cam.','NEDEN BU?','Sportif ve şık, sürüşte rahat'),
   ('RB 2140 901 50','KARDEŞİNE','Ray-Ban Wayfarer: parlak siyah asetat, klasik yeşil cam.','NEDEN BU?','Her kombinle giyilen ikon'),
   ('FT0937 01B 57','KENDİNE','Siyah cat eye, saplarda metal T logosu. Mor-gri degrade cam.','NEDEN BU?','Bu yıl kendinizi de unutmayın')]
n=len(H)+2
h=kapak(n,'YILBAŞI','Yılbaşı <em>hediye rehberi.</em>','Kime ne alacağınızı düşünmeyin; her sevdiğinize uygun bir orijinal gözlük seçtik. Kaydırın.',[H[0][0],H[2][0],H[5][0]])
h+=''.join(urun(i+2,n,m,kat,'HEDİYE',t,kb,k) for i,(m,kat,t,kb,k) in enumerate(H))
h+=son(n,n,'Hediyeniz <em>hazır.</em>','Tüm modeller orijinal, faturalı ve orijinal kılıfıyla. Mağazamızda deneyebilir, sitemizden aynı gün kargoyla sipariş verebilirsiniz.','seckinoptikcanakkale.com')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1350})
        f=D+'/_hr.html';open(f,'w').write("<!doctype html><html lang='tr'><meta charset='utf-8'><style>"+CSS+"</style><body>"+h+"</body></html>")
        await pg.goto('file://'+f);await pg.wait_for_timeout(800)
        for i in range(1,n+1):
            el=await pg.query_selector(f'#s{i}');await el.screenshot(path='/tmp/_s.png')
            Image.open('/tmp/_s.png').convert('RGB').save(f'{D}/carousel-06-yilbasi-hediye-rehberi/seckin-optik-hediye-rehberi-{i:02d}.jpg',quality=90,optimize=True)
        os.remove(f); await b.close()
asyncio.run(main())
