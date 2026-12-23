import * as T from 'three';
const W=1080,H=1920,BAR=3.6;
export const TOTAL=29.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,
 ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},
 out=x=>1-Math.pow(1-cl(x),4),back=x=>{x=cl(x);const c=1.25;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const hex=h=>new T.Color(h).convertLinearToSRGB();
// ---- sahneler: cam icindeki isik
const L=[
 {a:'#CFE2F5',b:'#E9F0F8',c:'#FFF3E0',sun:[.42,.42,.13],sc:'#FFFFFF',g:'#7E9A7C',g2:'#B9C9B6',kind:0,bg:'#EDF1F6',spot:'#A9C3E6'},   // acilis
 {a:'#A9CDEB',b:'#D5E8F2',c:'#FFF0D2',sun:[-.40,.46,.12],sc:'#FFFDF4',g:'#5E8468',g2:'#A8C4A6',kind:0,bg:'#EEF3EF',spot:'#86A98C'}, // sabah
 {a:'#7E5A8C',b:'#F0915F',c:'#FFD08A',sun:[.0,.60,.17],sc:'#FFF1C9',g:'#8A4B52',g2:'#F3A46E',kind:1,bg:'#FBF1E9',spot:'#F0A878'},   // gun batimi
 {a:'#F2C892',b:'#F9DFB6',c:'#FFF1D6',sun:[.44,.44,.14],sc:'#FFFFFF',g:'#C98F56',g2:'#EBC08A',kind:0,bg:'#FAF4EA',spot:'#D7A36C'},   // altin saat
 {a:'#8FD3DB',b:'#C2ECE8',c:'#F2FBF3',sun:[-.42,.48,.12],sc:'#FFFFFF',g:'#2F9C96',g2:'#8FDCCB',kind:1,bg:'#ECF6F3',spot:'#7CC9B4'},  // deniz
 {a:'#2B2550',b:'#6A4E8C',c:'#D79AB4',sun:[.42,.50,.11],sc:'#FFF3DC',g:'#221C40',g2:'#4A3A6C',kind:2,bg:'#F3EFF6',spot:'#A98BC4'},   // gece
 {a:'#CFE2F5',b:'#E9F0F8',c:'#FFF6EA',sun:[0,.1,.2],sc:'#FFFFFF',g:'#CBD8E6',g2:'#E3EAF2',kind:3,bg:'#EDF1F6',spot:'#A9C3E6'}];
const TXT=[['Işık değişir,','stil kalır.','Seçkin Optik · Çanakkale'],['Klasik,','hep güncel.','Ray-Ban · RB 2140 Wayfarer'],['Gün batımı','camınızda.','Ray-Ban · RB 3025 Aviator'],
 ['Keskin hatlar,','sıcak tonlar.','Prada · PR 16WS'],['Rengiyle','konuşur.','Miu Miu · MU 09WS'],['Şıklık','detayda.','Tom Ford · FT0937'],['Hangisi','sizin tarzınız?','Hepsi mağazamızda']];
const PR=[null,{k:'way',v:[1,2],w:900,call:['Cam genişliği','50 mm'],dim:1},{k:'avi',v:[1,2],w:880,call:['Cam','kahverengi degrade']},{k:'pra',v:[1,2],w:890,call:['Desen','kaplumbağa']},
 {k:'miu',v:[1,3],w:900,call:['Sap','metal Miu Miu logosu']},{k:'tom',v:[1,3],w:880,call:['Sap','metal T detayı']}];
let R,scene,cam,disc,face,rimM,sh,G={},tex={},meta,out2,cx,logoI,logoD,bgM,spotM,grp=[];
const loadT=u=>new Promise((r,j)=>new T.TextureLoader().load(u,t=>{t.colorSpace=T.NoColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;r(t)},0,j));
const img=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=u});
const V=`varying vec2 u;varying vec3 n;varying vec3 p;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}`;
function glasses(k,v){const[w,h]=meta[k+v];const g=new T.Group;
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:tex[k+v]},o:{value:1},sw:{value:-1},fl:{value:1}},vertexShader:V,
 fragmentShader:`uniform sampler2D t;uniform float o,sw,fl;varying vec2 u;varying vec3 n;void main(){vec2 q=u;if(fl<0.)q.x=1.-q.x;vec4 c=texture2D(t,q);float d=u.x+u.y*.35-sw;float b=exp(-d*d*160.)*.42+exp(-pow(d-.13,2.)*900.)*.25;c.rgb+=b*c.a*(.55+.45*(1.-c.rgb));c.rgb*=.86+.14*abs(n.z);gl_FragColor=vec4(c.rgb,c.a*o);}`});
 const me=new T.Mesh(new T.PlaneGeometry(1,h/w),m);me.renderOrder=20;
 const sm=new T.MeshBasicMaterial({map:tex[k+v+'s'],transparent:true,opacity:.35,depthWrite:false,depthTest:false,side:T.DoubleSide});
 const s=new T.Mesh(new T.PlaneGeometry((w+160)/w,(h+160)/w),sm);s.renderOrder=10;
 scene.add(s);g.add(me);scene.add(g);return{g,me,m,s,sm,r:h/w}}
function put(o,x,y,z,sc,yaw,pit,rol,op,sw,shOp,shZ){o.g.visible=op>.003;o.s.visible=op>.003&&shOp>.003;o.g.position.set(x,y,z);o.g.scale.setScalar(sc);o.g.rotation.set(pit,yaw,rol,'YXZ');o.m.uniforms.o.value=op;o.m.uniforms.sw.value=sw;
 o.s.position.set(x+z*.10,y-34-z*.22,shZ);o.s.scale.set(sc*Math.max(.05,Math.abs(Math.cos(yaw))),sc,1);o.s.rotation.set(0,0,rol);o.sm.opacity=op*shOp}
export async function init(){
 meta=await (await fetch('p/meta.json')).json();
 for(const k in meta){tex[k]=await loadT(`p/${k}.png`);tex[k+'s']=await loadT(`p/${k}s.png`)}
 logoI=await img('p/logob.svg');logoD=await img('p/logo.svg');
 for(const[w,f]of[[500,'pjs500'],[700,'pjs700'],[800,'pjs800']]){const F=new FontFace('PJS',`url(p/${f}.ttf)`,{weight:w});await F.load();document.fonts.add(F)}
 R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.outputColorSpace=T.LinearSRGBColorSpace;R.setSize(W,H);
 scene=new T.Scene;cam=new T.PerspectiveCamera(28,W/H,100,9000);cam.position.z=960/Math.tan(14*Math.PI/180);
 // zemin
 bgM=new T.ShaderMaterial({depthWrite:false,uniforms:{c:{value:new T.Color},t:{value:0},s:{value:new T.Color}},vertexShader:V,fragmentShader:`uniform vec3 c,s;uniform float t;varying vec2 u;
  void main(){vec2 q=u-vec2(.5,.56);q.y*=1.78;float r=length(q);vec3 k=mix(vec3(1.),c,smoothstep(.05,1.05,r));
  float ray=0.;for(int i=0;i<4;i++){float f=float(i);float x=u.x+u.y*.55-.25-f*.33+sin(t*.25+f*2.)*.05;ray+=exp(-x*x*(140.+f*60.))*.5;}
  k=mix(k,vec3(1.),clamp(ray,0.,1.)*.55);k=mix(k,s,.07*smoothstep(.2,1.,r)*(1.-u.y));gl_FragColor=vec4(k,1.);}`});
 const bg=new T.Mesh(new T.PlaneGeometry(1700,3000),bgM);bg.position.z=-900;bg.renderOrder=0;scene.add(bg);
 // camin renkli isik lekesi (kostik)
 spotM=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{s:{value:new T.Color},t:{value:0},w:{value:1},o:{value:1}},vertexShader:V,fragmentShader:`uniform vec3 s;uniform float t,w,o;varying vec2 u;
  void main(){vec2 q=(u-.5)*2.;float r=length(q);float a=smoothstep(1.,.25,r);float an=atan(q.y,q.x);float ring=exp(-pow((r-.60-.03*sin(an*3.+t))*13.,2.));
  float k=a*.42+ring*.0;vec3 c=mix(s,vec3(1.),exp(-pow((r-.40-.05*sin(an*2.-t*.7))*7.,2.))*.35);gl_FragColor=vec4(c,k*o);}`});
 sh=new T.Mesh(new T.PlaneGeometry(1,1),spotM);sh.renderOrder=1;sh.position.z=-420;scene.add(sh);
 // CAM
 disc=new T.Group;scene.add(disc);const RR=400,D=30;
 const pts=[];for(let i=0;i<=24;i++){const a=-Math.PI/2+Math.PI*i/24;pts.push(new T.Vector2(RR-14+Math.cos(a)*22,Math.sin(a)*D))}
 rimM=new T.ShaderMaterial({uniforms:{s:{value:new T.Color}},vertexShader:V,fragmentShader:`uniform vec3 s;varying vec3 n;varying vec2 u;varying vec3 p;void main(){vec3 k=normalize(n);float f=1.-abs(k.z);vec3 c=mix(vec3(.008,.07,.17),vec3(.0,.31,.66),.45+.45*k.y);
  c=mix(c,s,.18);float h=smoothstep(.55,.95,dot(k,normalize(vec3(-.45,.75,.5))));c+=h*.75;c+=smoothstep(.6,1.,dot(k,normalize(vec3(.8,-.3,.45))))*.25;gl_FragColor=vec4(c,1.);}`});
 const rim=new T.Mesh(new T.LatheGeometry(pts,160),rimM);rim.rotation.x=Math.PI/2;disc.add(rim);
 face=new T.ShaderMaterial({uniforms:{a:{value:new T.Color},b:{value:new T.Color},c:{value:new T.Color},g:{value:new T.Color},g2:{value:new T.Color},sc:{value:new T.Color},sun:{value:new T.Vector3},kind:{value:0},t:{value:0},yaw:{value:0}},vertexShader:V,
 fragmentShader:`uniform vec3 a,b,c,g,g2,sc,sun;uniform float kind,t,yaw;varying vec2 u;
 float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 float hill(float x,float s,float f,float o){return s*(sin(x*f+o)+.5*sin(x*f*2.1+o*1.7));}
 void main(){vec2 q=(u-.5)*2.;float r=length(q);vec2 w=q*(1.-.10*(1.-r*r));w.x+=yaw*.35;
  float hz=kind>2.5?-2.:-.12;float y=(w.y-hz)/(1.-hz);
  vec3 k=mix(c,b,smoothstep(0.,.45,y));k=mix(k,a,smoothstep(.35,1.05,y));
  float d=length(w-sun.xy);
  if(kind>1.5&&kind<2.5){vec2 z=w*13.+vec2(t*.05,0.);vec2 id=floor(z),f=fract(z)-.5;float s=h1(id);f-=vec2(h1(id+5.)-.5,h1(id+9.)-.5)*.75;if(s>.55&&y>.18)k+=exp(-dot(f,f)*(120.+300.*h1(id+2.)))*(.55+.4*sin(t*3.+s*90.));
   float m=smoothstep(sun.z,sun.z-.012,d)*smoothstep(sun.z-.012,sun.z+.0,length(w-sun.xy-vec2(-.05,.03)));k=mix(k,sc,m);k+=sc*exp(-d*d*14.)*.16;}
  else{k+=sc*exp(-d*d*9.)*.30;k=mix(k,sc,smoothstep(sun.z+.008,sun.z-.008,d)*.96);}
  if(kind<.5||(kind>1.5&&kind<2.5)){
   for(int i=0;i<3;i++){float f=float(i);float hh=hz+.10-f*.20+hill(w.x+t*.02*(f+1.),.055+.02*f,2.2+f*.7,f*2.4+1.);vec3 gg=mix(mix(g2,c,.45),g,f*.5);float e=smoothstep(hh+.006,hh-.006,w.y);gg*=1.+.10*smoothstep(-.35,0.,w.y-hh);k=mix(k,gg,e);}
   if(kind>1.5){vec2 z=vec2(w.x*8.+sin(floor(w.y*9.)*7.)*3.,w.y*9.);vec2 id=floor(z),f=fract(z)-.5;float s=h1(id+7.);if(s>.55&&w.y<-.12){vec3 lc=mix(vec3(1.,.78,.45),vec3(1.,.55,.7),h1(id+3.));k+=lc*smoothstep(.20+.18*s,.12,length(f-vec2((s-.77)*1.2,(h1(id+4.)-.5)*.5)))*.30*(.7+.3*sin(t*2.+s*40.));}}}
  else if(kind<1.5){float e=smoothstep(hz+.004,hz-.004,w.y);float dd=hz-w.y;vec3 se=mix(g2,g,smoothstep(0.,.75,dd));
   float wv=sin(w.x*14.+sin(dd*30.)*2.+t*1.6)*sin(dd*(70.-50.*dd)-t*2.2);float gl=smoothstep(.35,.9,wv)*exp(-pow((w.x-sun.x)/(.10+dd*.55),2.));se+=sc*gl*.55+smoothstep(.7,1.,wv)*.07;k=mix(k,se,e);}
  // cam yuzeyi parlamalari
  float bnd=w.x*.8+q.y-.95-yaw*1.6;k+=exp(-bnd*bnd*26.)*.16;bnd+=.34;k+=exp(-bnd*bnd*420.)*.12;
  k=mix(k,vec3(1.),smoothstep(.86,1.,r)*.32);k*=1.-.12*smoothstep(.97,1.,r);gl_FragColor=vec4(k,1.);}`});
 const f=new T.Mesh(new T.CircleGeometry(RR-10,128),face);f.position.z=D-1;disc.add(f);
 const bc=document.createElement('canvas');bc.width=bc.height=1200;const b=bc.getContext('2d');const gr=b.createLinearGradient(200,0,900,1200);gr.addColorStop(0,'#0C5CC0');gr.addColorStop(.5,'#063A84');gr.addColorStop(1,'#02122C');b.fillStyle=gr;b.fillRect(0,0,1200,1200);
 b.strokeStyle='rgba(255,255,255,.13)';b.lineWidth=3;b.beginPath();b.arc(600,600,540,0,7);b.stroke();b.drawImage(logoI,600-400,600-65,800,131);
 const bt=new T.CanvasTexture(bc);bt.colorSpace=T.NoColorSpace;bt.anisotropy=8;
 const bm=new T.ShaderMaterial({uniforms:{t:{value:bt}},vertexShader:V,fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 n;void main(){vec3 c=texture2D(t,u).rgb;float x=u.x*.9+u.y-.95-n.x*1.4;c+=exp(-x*x*30.)*.20;gl_FragColor=vec4(c,1.);}`});
 const bk=new T.Mesh(new T.CircleGeometry(RR-10,128),bm);bk.position.z=-D+1;bk.rotation.y=Math.PI;disc.add(bk);
 for(let i=1;i<6;i++){const p=PR[i];G[i]=p.v.map(v=>glasses(p.k,v))}
 grp=[['way',1],['avi',2],['pra',1],['miu',1],['tom',1],['dg',1]].map(a=>glasses(...a));
 out2=document.createElement('canvas');out2.width=W;out2.height=H;cx=out2.getContext('2d');document.body.appendChild(out2)}
const flipAt=[1,2,3,4,5,6,7].map(i=>i*BAR);const FD=.95;
function setL(i,j,m){const A=L[i],B=L[j],u=face.uniforms;for(const k of['a','b','c','g','g2','sc'])u[k].value.copy(hex(A[k]));u.sun.value.set(...A.sun);u.kind.value=A.kind;
 bgM.uniforms.c.value.copy(hex(A.bg)).lerp(hex(B.bg),m);const s=hex(A.spot).lerp(hex(B.spot),m);spotM.uniforms.s.value.copy(s);bgM.uniforms.s.value.copy(s);rimM.uniforms.s.value.copy(s)}
function pose(t){
 let yaw=0,idx=Math.min(6,Math.floor((t+.001)/BAR)),near=null;
 for(const f of flipAt){if(f>7*BAR-.01)continue;const x=(t-(f-FD/2))/FD;yaw+=2*Math.PI*io(x);if(x>0&&x<1)near=f}
 const oT=t-7*BAR;yaw+=Math.PI*3*io((oT+.3)/1.25);
 const li=idx;let m=0,j=li;if(near!==null){if(t<near){j=Math.min(6,li+1);m=.5*ss(near-FD/2,near,t)}else{j=Math.max(0,li-1);m=.5*(1-ss(near,near+FD/2,t))}}
 setL(li,j,m);const st=t-li*BAR;
 if(li==2)face.uniforms.sun.value.y=mix(.66,.02,ss(.2,3.,st)); else face.uniforms.sun.value.y+=.04*Math.sin(st*.9);
 const sway=.16*Math.sin(t*1.15+.6);const inn=out(t/1.1);
 let dy=mix(-1500,36,inn),ds=1,dp=.05*Math.sin(t*.9)+mix(-.9,0,inn);
 const fin=ss(6*BAR-.1,6*BAR+.7,t);ds=mix(ds,.92,fin);
 const o=ss(0,1.1,oT+.2);ds=mix(ds,.98,o);dy=mix(dy,250,o);
 disc.position.set(0,dy,0);disc.scale.setScalar(ds);disc.rotation.set(dp,yaw+sway*(1-.75*o)+mix(-.8,0,inn),.03*Math.sin(t*.7),'YXZ');
 face.uniforms.yaw.value=Math.sin(disc.rotation.y);face.uniforms.t.value=t;bgM.uniforms.t.value=t;spotM.uniforms.t.value=t;
 const wd=Math.max(.16,Math.abs(Math.cos(disc.rotation.y)));sh.position.set(90*1,dy-250,-420);sh.scale.set(1150*wd*ds,1000*ds,1);spotM.uniforms.o.value=inn;
 for(const k in G)for(const g of G[k]){g.g.visible=g.s.visible=false}for(const g of grp)g.g.visible=g.s.visible=false;
 // acilis: uc gozluk suzulur
 if(t<BAR){const A=[[0,-230,-150,420,330,.15,-.12],[3,215,20,520,210,.42,.10],[4,-150,250,360,260,.62,.08]];
  for(const[q,x,y,sc,z,dl,rl]of A){const g=grp[q],a=back((t-dl)/.95),b=io((t-(BAR-.85))/.45);const y0=y+60;
   put(g,mix(x,0,b),mix(mix(1500,y0,a),60,b)+14*Math.sin(t*1.8+q),mix(z,-20,b),sc*mix(1,.05,b),mix(2.2*(q%2?1:-1),.22*Math.sin(t*1.1+q),out((t-dl)/1.1)),mix(-.7,.05,a),rl+.03*Math.sin(t+q),1-ss(.75,1,b),-.3+1.7*ss(1.1,2.1,t-dl*.5),.30*ss(.5,1,a),40)}}
 // urun sahneleri
 if(li>=1&&li<=5){const p=PR[li],s=st;const e=back((s-.42)/.62),b=io((s-(BAR-.86))/.42),sp=io((s-1.3)/.46);
  const w=p.w*mix(.06,1,e)*mix(1,.05,b),z=mix(20,250,e)*(1-b)+10;const y=mix(36,-34,e)+9*Math.sin(s*2);const ph=sp*Math.PI;
  const id=.20*Math.sin(s*1.5-.7);const first=sp<.5;const op=ss(.40,.52,s)*(1-ss(.8,1,b));
  put(G[li][first?0:1],0,y,z,w,(first?ph:ph-Math.PI)+id*(1-.8*ss(.4,.6,sp))+mix(-1.1,0,out((s-.42)/.8)),.04*Math.sin(s*1.3),-.02+.02*Math.sin(s*1.7),op,s<1.45?-.35+2.1*ss(.65,1.35,s):-.35+2.1*ss(1.95,2.7,s),.36,44)}
 // hepsi birlikte
 if(li==6&&t<7*BAR+.3){const P=[[-235,322],[235,322],[-235,16],[235,16],[-235,-290],[235,-290]];const s=t-6*BAR;
  grp.forEach((g,i)=>{const[x,y]=P[i],a=back((s-.40-i*.09)/.65),b=io((s-(BAR-.62)-i*.03)/.42);put(g,x*mix(.05,1,a)*(1+1.9*b),mix(60,y,a)+8*Math.sin(s*2+i),mix(20,230,a)+b*300,430*mix(.05,1,a),mix(-1.4,.14*Math.sin(s*1.4+i*.8),out((s-.4-i*.09)/.8)),.03*Math.sin(s+i),.02*Math.sin(s*1.3+i),ss(.38+i*.09,.5+i*.09,s)*(1-ss(.35,1,b)),-.35+1.9*ss(1.2,2.1,s-i*.1),.28,44)})}
}
function txt(s,x,y,size,w,col,al,ls=0){if(al<=0)return;cx.globalAlpha=al;cx.font=`${w} ${size}px PJS`;cx.letterSpacing=ls+'px';cx.fillStyle=col;cx.textAlign='center';cx.textBaseline='alphabetic';cx.fillText(s,x+ls/2,y);cx.globalAlpha=1;cx.letterSpacing='0px'}
function overlay(t){const i=Math.min(6,Math.floor((t+.001)/BAR)),s=t-i*BAR;
 if(t<7*BAR-.0){const o=1-ss(BAR-.52,BAR-.28,s),d0=i==0?.55:.28;const A=k=>out((s-d0-k*.11)/.5);const[a,b,c]=TXT[i];
  txt(a,540,300+(1-A(0))*34,80,800,'#02122C',ss(0,.6,A(0))*o,-2.2);txt(b,540,390+(1-A(1))*34,80,800,'#1A63BE',ss(0,.6,A(1))*o,-2.2);txt(c,540,448+(1-A(2))*22,30,500,'#5B6475',ss(0,.6,A(2))*o,0);
  if(PR[i]){const p=PR[i],al=ss(1.68,1.82,s)*(1-ss(BAR-.86,BAR-.7,s));if(al>0){const n=Math.floor(p.call[1].length*cl((s-1.75)/.3));cx.font='500 30px PJS';const w1=cx.measureText(p.call[0]+'  ').width;cx.font='700 32px PJS';const wF=cx.measureText(p.call[1]).width;const x0=540-(w1+wF)/2;
   cx.globalAlpha=al;cx.textAlign='left';cx.font='500 30px PJS';cx.fillStyle='#5B6475';cx.fillText(p.call[0],x0,1392);cx.font='700 32px PJS';cx.fillStyle='#004EA9';cx.fillText(p.call[1].slice(0,n),x0+w1,1392);
   if(p.dim){const g=out((s-1.68)/.35),l=190,r=478,m=(l+r)/2,h=(r-l)/2*g,y=1232;cx.strokeStyle='#FFFFFF';cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(m-h,y);cx.lineTo(m+h,y);cx.moveTo(m-h,y-14);cx.lineTo(m-h,y+14);cx.moveTo(m+h,y-14);cx.lineTo(m+h,y+14);cx.stroke()}
   cx.globalAlpha=1}}
  if(i==6){const N=['Ray-Ban','Ray-Ban','Prada','Miu Miu','Tom Ford','Dolce & Gabbana']}}
 const q=t-7*BAR;if(q>0){const A=k=>out((q-.65-k*.13)/.55);const al=k=>ss(0,.6,A(k)),y=k=>(1-A(k))*30;
  txt('Mağazamızda',540,1236+y(0),70,800,'#02122C',al(0),-1.8);txt('deneyebilirsiniz.',540,1316+y(1),70,800,'#1A63BE',al(1),-1.8);
  txt('Demircioğlu Cad. No:37/A, Çanakkale',540,1392+y(2),32,500,'#3A4354',al(2));txt('WhatsApp 0541 867 24 54',540,1444+y(3),32,700,'#02122C',al(3))}}
export function draw(t){
 const fast=[...flipAt].some(f=>Math.abs(t-f)<FD/2-.12)||(t>7*BAR-.2&&t<7*BAR+.9)||t<1||(t%BAR>1.36&&t%BAR<1.72&&t>BAR&&t<6*BAR);
 const n=fast?11:1;for(let k=0;k<n;k++){pose(Math.max(0,t+(k-(n-1)/2)*.7/30/n));R.render(scene,cam);cx.globalAlpha=1/(k+1);cx.drawImage(R.domElement,0,0)}cx.globalAlpha=1;overlay(t);return out2}
window.F={init,draw,TOTAL};
