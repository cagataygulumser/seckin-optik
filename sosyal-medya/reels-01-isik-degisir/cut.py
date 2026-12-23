import cv2,numpy as np
S='/home/claude/seckin-optik/img/urunler/'
P={'way':'ray-ban-rb2140-901','avi':'ray-ban-rb3025-9001a5','pra':'prada-pr16ws-2au6s1','miu':'miu-miu-mu09ws-19l09t','tom':'tom-ford-ft0937-01b','dg':'dolce-gabbana-dg4438-501-87'}
import json;meta={}
for k,f in P.items():
  for v in (1,2,3,4):
    im=cv2.imread(f'{S}{f}-{v}.jpg').astype(np.float32)
    d=255-im.min(2)
    bg=(d<9).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(bg,connectivity=4)
    keep=np.zeros(n,bool)
    b=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1])
    for i in range(1,n): keep[i]=(i in b) or st[i,4]>(40 if k=='avi' else 250)
    keep[0]=False
    B=keep[lab].astype(np.uint8)
    if k=='tom':
      yy,xx=np.where(B==0);X0,X1,Y0,Y1=xx.min(),xx.max(),yy.min(),yy.max();gy,gx=np.mgrid[:d.shape[0],:d.shape[1]];fx=(gx-X0)/(X1-X0);fy=(gy-Y0)/(Y1-Y0)
      reg={1:((fy>.60)&(fx<.74))|((fx>.95)&(fy>.40)),3:((fy>.93))|((fx>.066)&(fx<.15)&(fy>.63))|((fx<.08)&(fy>.83))|((fx>.84)&(fx<.97)&(fy>.54)&(fy<.62))}.get(v,np.zeros_like(fx,bool))
      lo=(((d<120)&reg)|((d<48)&((v==1)&(fx>.25)&(fx<.55)&(fy<.36)))|(B>0)).astype(np.uint8)
      n2,l2=cv2.connectedComponents(lo,connectivity=4)
      ids=np.unique(l2[B>0]);B=(np.isin(l2,ids)&(lo>0)).astype(np.uint8)
    n3,l3,s3,_=cv2.connectedComponentsWithStats(1-B,connectivity=8)
    for i in range(1,n3):
      if s3[i,4]<400: B[l3==i]=1
    near=cv2.dilate(B,np.ones((5,5),np.uint8))
    a=np.ones(d.shape,np.float32)
    # kenar: beyazdan ayristirma
    loc=cv2.dilate(np.where(B>0,0,d).astype(np.float32),np.ones((7,7),np.uint8))
    e=(near>0); a[e]=np.clip(d[e]/np.maximum(loc[e]*.9,12),0,1); a[B>0]=0
    A=a[...,None]; rgb=np.where(A>.02,(im-255*(1-A))/np.maximum(A,.02),0).clip(0,255)
    ys,xs=np.where(a>.1);x0,x1,y0,y1=xs.min()-6,xs.max()+7,ys.min()-6,ys.max()+7
    x0=max(x0,0);y0=max(y0,0)
    out=np.dstack([rgb,a*255])[y0:y1,x0:x1].astype(np.uint8)
    # seffaf bolgeye renk tasir (kenar halesi olmasin)
    m=(out[...,3]<8).astype(np.uint8)
    out[...,:3]=cv2.inpaint(out[...,:3],cv2.dilate(m,np.ones((3,3),np.uint8))&cv2.dilate(1-m,np.ones((9,9),np.uint8))&m,3,cv2.INPAINT_TELEA)
    cv2.imwrite(f'p/{k}{v}.png',out);h,w=out.shape[:2]
    s=cv2.copyMakeBorder(out[...,3],80,80,80,80,cv2.BORDER_CONSTANT);s=cv2.GaussianBlur(cv2.resize(s,None,fx=.25,fy=.25),(0,0),7)
    cv2.imwrite(f'p/{k}{v}s.png',np.dstack([s*0,s*0,s*0,s]));meta[f'{k}{v}']=[w,h]
json.dump(meta,open('p/meta.json','w'));print(meta)
T=np.full((6*230,4*330,3),(200,190,150),np.float32)
for r,k in enumerate(P):
  for v in range(4):
    o=cv2.imread(f'p/{k}{v+1}.png',-1).astype(np.float32);f=310/o.shape[1];f=min(f,220/o.shape[0]);o=cv2.resize(o,None,fx=f,fy=f,interpolation=cv2.INTER_AREA)
    A=o[...,3:]/255;h,w=o.shape[:2];q=T[r*230:r*230+h,v*330:v*330+w];q[:]=q*(1-A)+o[...,:3]*A
cv2.imwrite('cut.jpg',T)
