from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
F=TTFont('/tmp/claude-0/font/pjs.ttf'); UPM=F['head'].unitsPerEm; CMAP=F.getBestCmap()
W=1080
def ciz(text,wght,size,track,x,base,pen):
    gs=F.getGlyphSet(location={"wght":wght}); s=size/UPM; cx=x
    for i,ch in enumerate(text):
        g=CMAP[ord(ch)]; gs[g].draw(TransformPen(pen,(s,0,0,-s,cx,base))); cx+=gs[g].width*s+(track if i<len(text)-1 else 0)
def sinir(text,wght,size,track):
    gs=F.getGlyphSet(location={"wght":wght}); bp=BoundsPen(gs); ciz(text,wght,size,track,0,0,bp); return bp.bounds  # xmin,ymin,xmax,ymax (y asagi +)
def yol(text,wght,size,track,x,base):
    gs=F.getGlyphSet(location={"wght":wght}); sp=SVGPathPen(gs); ciz(text,wght,size,track,x,base,sp); return sp.getCommands()
def gozluk(lac,mav,ox,oy,k):
    t=lambda v,a: v*k+(ox if a=='x' else oy); sw=5.2*k
    return (f"<rect x='{t(3,'x')}' y='{t(6,'y')}' width='{26*k}' height='{22*k}' rx='{11*k}' fill='none' stroke='{lac}' stroke-width='{sw}'/>"
      f"<rect x='{t(41,'x')}' y='{t(6,'y')}' width='{26*k}' height='{22*k}' rx='{11*k}' fill='none' stroke='{lac}' stroke-width='{sw}'/>"
      f"<path d='M{t(29,'x')} {t(14,'y')} Q{t(35,'x')} {t(8,'y')} {t(41,'x')} {t(14,'y')}' fill='none' stroke='{lac}' stroke-width='{sw}' stroke-linecap='round'/>"
      f"<path d='M{t(9.5,'x')} {t(17,'y')} Q{t(10,'x')} {t(12,'y')} {t(15,'x')} {t(11.5,'y')}' fill='none' stroke='{mav}' stroke-width='{3.2*k}' stroke-linecap='round'/>"
      f"<path d='M{t(47.5,'x')} {t(17,'y')} Q{t(48,'x')} {t(12,'y')} {t(53,'x')} {t(11.5,'y')}' fill='none' stroke='{mav}' stroke-width='{3.2*k}' stroke-linecap='round'/>")
def logo(zemin,lac,mav,ad):
    k=7.4; gw=(70-0)*k; gust=(6-2.6)*k; galt=(28+2.6)*k; gh=galt-gust         # gozluk gorunen yukseklik
    s1=sinir("Seçkin",800,196,-4); s2=sinir("OPTİK",700,80,30)
    h1u=-sinir("Sekin",800,196,-4)[1]                                            # baseline ustu (cedilla haric)
    ced=s1[3]; h2u=-s2[1]; h2cap=-sinir("OPTK",700,80,30)[1]
    b1=56; b2=34                                                                 # bosluklar: gozluk-yazi, cengel-İ noktasi
    toplam=gh+b1+h1u+ced+b2+h2u
    ust=(W-toplam)/2
    oy=ust-gust; ox=(W-gw)/2-0*k; ox=(W-70*k)/2
    base1=ust+gh+b1+h1u; x1=(W-(s1[2]-s1[0]))/2-s1[0]
    base2=base1+ced+b2+h2u; x2=(W-(s2[2]-s2[0]))/2-s2[0]
    sol=x1+s1[0]; sag=x1+s1[2]; ty=base2-h2cap/2; tsol=x2+s2[0]; tsag=x2+s2[2]
    assert base2-h2u-(base1+ced)>=b2-0.5
    cizgi=lambda a,b: f"<path d='M{a} {ty} H{b}' stroke='{mav}' stroke-width='6' stroke-linecap='round' opacity='.7'/>"
    svg=(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {W} {W}' width='{W}' height='{W}'><rect width='{W}' height='{W}' fill='{zemin}'/>"
         f"{gozluk(lac,mav,ox,oy,k)}<path d='{yol('Seçkin',800,196,-4,x1,base1)}' fill='{lac}'/>"
         f"{cizgi(sol+4,tsol-30)}{cizgi(tsag+30,sag-4)}<path d='{yol('OPTİK',700,80,30,x2,base2)}' fill='{mav}'/></svg>")
    open(f'kare/{ad}.svg','w').write(svg)
    r=max(((x-540)**2+(y-540)**2)**.5 for x in (sol,sag,ox,ox+70*k) for y in (ust,base2))
    print(ad,'en uzak nokta yaricapi',round(r),'/ 540')
logo('#02122C','#FFFFFF','#8EC1FF','seckin-optik-instagram-buyuk-lacivert')
logo('#FFFFFF','#02122C','#004EA9','seckin-optik-instagram-buyuk-beyaz')
