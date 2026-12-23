import numpy as np,wave
SR=48000;D=29.4;N=int(SR*D);BAR=3.6;rng=np.random.default_rng(4)
L=np.zeros(N+SR*4);R=np.zeros(N+SR*4);wetL=np.zeros_like(L);wetR=np.zeros_like(L)
hz=lambda m:440*2**((m-69)/12)
def add(x,t,g=1,pan=0,w=.3):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:len(L)-i];l=g*np.cos((pan+1)*np.pi/4);r=g*np.sin((pan+1)*np.pi/4);s=slice(i,i+len(x))
    L[s]+=x*l;R[s]+=x*r;wetL[s]+=x*l*w;wetR[s]+=x*r*w
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4)**.5,len(x))
def hp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*(q/f)**2/(1+(q/f)**4)**.5,len(x))
CH=[[50,57,62,66,69,73],[47,54,62,66,69,74],[43,55,62,66,71,74],[45,57,61,64,69,76],[50,57,62,66,69,73],[47,54,62,66,71,74],[43,55,59,66,69,74],[50,57,62,66,69,74]]
tt=lambda d:np.arange(int(SR*d))/SR
for b,c in enumerate(CH):
    t0=b*BAR;d=BAR+1.2 if b<7 else 4.2;t=tt(d)
    env=np.minimum(1,t/.5)*np.minimum(1,(d-t)/1.1)
    for k,m in enumerate(c[1:]):
        x=sum(np.sin(2*np.pi*hz(m)*(1+dt)*t+rng.random()*6)+.35*np.sin(4*np.pi*hz(m)*(1+dt)*t)+.12*np.sin(6*np.pi*hz(m)*(1+dt)*t) for dt in(-.0022,.0022))
        add(x*env,t0-.1,.026,(-.6,.6,-.3,.3,0)[k],.5)
    # bas
    for q in ([0,1.35,1.8,3.15] if 0<b<7 else [0]):
        e=tt(.9 if b<7 else 3);add(np.tanh(1.4*np.sin(2*np.pi*hz(c[0]-12)*e))*np.exp(-e*(3.2 if b<7 else 1.1))*np.minimum(1,e/.008),t0+q,.20,0,.05)
    # yumusak tiz piyano/marimba
    if b<7:
        pat=[0,2,4,3,5,4,2,3]
        for i,q in enumerate(pat):
            if b==0 and i<2: continue
            m=c[1:][q%5]+12;e=tt(1.3);f=hz(m)
            x=(np.sin(2*np.pi*f*e)*np.exp(-e*4.5)+.35*np.sin(2*np.pi*f*3.98*e)*np.exp(-e*16)+.5*np.sin(np.pi*f*2*e*1.001)*np.exp(-e*6))*np.minimum(1,e/.003)
            add(x,t0+i*.45,.060*(1.2 if i%4==0 else .85),(-.45,.4)[i%2],.55)
    else:
        for i,m in enumerate(c[1:]):
            e=tt(3.6);f=hz(m+12);add((np.sin(2*np.pi*f*e)+.3*np.sin(2*np.pi*f*3.98*e)*np.exp(-e*9))*np.exp(-e*1.5)*np.minimum(1,e/.004),t0+.05+i*.06,.075,(i-2)*.25,.6)
    # ritim
    if 0<b<7:
        for q in(0,.9,1.8,2.7):
            e=tt(.35);ph=2*np.pi*(48*e+62*(1-np.exp(-e*32))/32);add(np.sin(ph)*np.exp(-e*11),t0+q,.34,0,.03)
        for i in range(8):
            e=tt(.07);add(hp(rng.standard_normal(len(e)),7000)*np.exp(-e*(70 if i%2 else 110)),t0+i*.45,.035 if i%2 else .018,.25,.15)
        for q in(.9,2.7):
            e=tt(.2);add(hp(lp(rng.standard_normal(len(e)),6500),900)*np.exp(-e*24),t0+q,.05,-.1,.5)
# donus hissi: hafif ruzgar
def whoosh(tc,d,g):
    e=tt(d);n=rng.standard_normal(len(e));x=np.exp(-((e-d*.5)/(d*.19))**2);lo=lp(n,900)*2.2;hi=hp(lp(n,5200),900);m=np.exp(-((e-d*.52)/(d*.13))**2)
    y=lo*x*.5+hi*m*.7;p=np.linspace(-.7,.7,len(e));i=int((tc-d/2)*SR);i=max(i,0);s=slice(i,i+len(e));L[s]+=g*y*np.cos((p+1)*np.pi/4);R[s]+=g*y*np.sin((p+1)*np.pi/4)
for k in range(1,7): whoosh(k*BAR,1.0,.085)
whoosh(.45,1.2,.07);whoosh(7*BAR+.3,1.4,.09)
# gozluk cikarken kucuk cam tinisi, donusunde tik
def ting(t0,g,f=2349):
    e=tt(1.4);add(sum(a*np.sin(2*np.pi*f*k*e)*np.exp(-e*q) for k,a,q in((1,1,4.5),(2.76,.4,9),(5.4,.18,16)))*np.minimum(1,e/.002),t0,g,.2,.8)
def tick(t0,g):
    e=tt(.05);add(np.sin(2*np.pi*1900*e)*np.exp(-e*120)+.5*hp(rng.standard_normal(len(e)),3000)*np.exp(-e*160),t0,g,0,.3)
for k in range(1,6): ting(k*BAR+.9,.030,[2349,1975,2217,2637,1760][k-1]);tick(k*BAR+1.68,.07)
for i in range(6): tick(6*BAR+.62+i*.09,.05)
ting(7*BAR+.9,.045,2349)
n=int(SR*2.2);e=np.arange(n)/SR
def rev(x,s):
    h=lp(np.random.default_rng(s).standard_normal(n),5000)*np.exp(-e*2.6);h/=np.sqrt((h**2).sum());m=len(x)+n;return np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(h,m),m)[:len(x)]
A=np.stack([L+.7*rev(wetL,1),R+.7*rev(wetR,2)],1)[:N];A=np.tanh(A*1.5/np.abs(A).max()*.9)
A*=np.minimum(1,(D-np.arange(N)/SR)/1.2)[:,None];A*=.84/np.abs(A).max()
w=wave.open('muzik.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((A*32767).astype('<i2').tobytes())
