src=open("/home/claude/repo-seckin/img/logo/logo-uret.py").read().split("LAC='#02122C'")[0]
ns={}; exec(src,ns)
metin,isaret,F8,F6=ns['metin'],ns['isaret'],ns['F8'],ns['F6']
W=1080
def yazi(f,t,ts,tr,y,renk):
    _,w=metin(f,t,0,0,ts,tr); p,_=metin(f,t,(W-w)/2,y,ts,tr); return f"<path d='{p}' fill='{renk}'/>"
def buyuk(zemin,lac,mav,y1,y2,ad):
    k=8.2; mw=70*k; mh=34*k
    ts1,ts2=200,150
    gH=mh+40+ts1*0.73+34+ts2*0.73
    oy=(W-gH)/2-10; ox=(W-mw)/2-1*k
    b1=oy+mh+40+ts1*0.73; b2=b1+34+ts2*0.73
    svg=f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {W} {W}' width='{W}' height='{W}'><rect width='{W}' height='{W}' fill='{zemin}'/>{isaret(lac,mav,ox=ox,oy=oy,k=k)}{yazi(F8,'Seçkin',ts1,-4,b1,y1)}{yazi(F6,'OPTİK',ts2,20,b2,y2)}</svg>"
    open(f'kare/{ad}.svg','w').write(svg)
def isaretli(zemin,lac,mav,ad):
    k=12.4; mw=70*k; mh=34*k
    ox=(W-mw)/2-1*k; oy=(W-mh)/2-4
    open(f'kare/{ad}.svg','w').write(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {W} {W}' width='{W}' height='{W}'><rect width='{W}' height='{W}' fill='{zemin}'/>{isaret(lac,mav,ox=ox,oy=oy,k=k)}</svg>")
buyuk('#02122C','#FFFFFF','#8EC1FF','#FFFFFF','#8EC1FF','seckin-optik-instagram-buyuk-lacivert')
buyuk('#FFFFFF','#02122C','#004EA9','#02122C','#004EA9','seckin-optik-instagram-buyuk-beyaz')
isaretli('#02122C','#FFFFFF','#8EC1FF','seckin-optik-instagram-isaret-lacivert')
isaretli('#FFFFFF','#02122C','#004EA9','seckin-optik-instagram-isaret-beyaz')
