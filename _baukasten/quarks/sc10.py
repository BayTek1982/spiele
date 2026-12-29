# Raumstation (Räume 14-18) und Grafik-Stufen (Fein, Mittel, Sparsam) in scene.js einbauen: sc10.py <quelle> <ziel>
import sys,re
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# ---- Grafik-Stufe: opt.g = 0 Fein, 1 Mittel, 2 Sparsam. TL = größte Kantenlänge für [Farbbilder, andere Bilder, Lichtkarten, Ausblick] ----
R("const maxA=R.capabilities.getMaxAnisotropy();","const maxA=R.capabilities.getMaxAnisotropy();canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();opt.lost?.()});")
R("matchMedia('(prefers-reduced-motion:reduce)').matches;","matchMedia('(prefers-reduced-motion:reduce)').matches;\n/* Grafik-Stufe: 0 Fein, 1 Mittel, 2 Sparsam. Kleinere Bilder und weniger Bildpunkte sparen Speicher, damit schwächere Handys nicht abstürzen. */\nconst QG=Math.min(2,Math.max(0,opt.g|0)),TL=[[0,0,0,0],[512,512,1024,1536],[512,256,768,1024]][QG],AN=[8,4,2][QG],klein=(im,lim)=>{const w=im.width,h=im.height,m=Math.max(w,h);if(!lim||m<=lim)return im;const c=document.createElement('canvas'),k=lim/m;c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};",1)
R("const file=(u,col,flip=true)=>{lt++;return new Promise((ok,no)=>new T.TextureLoader().load(u+QV,t=>{if(col)t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,maxA);",
  "const file=(u,col,flip=true,lim=TL[col?0:1])=>{lt++;return new Promise((ok,no)=>new T.TextureLoader().load(u+QV,t=>{t.image=klein(t.image,lim);if(col)t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(AN,maxA);")
for c in 'cdab':R("file('light_%s.webp',0)"%c,"file('light_%s.webp',0,true,TL[2])"%c)
R("file(`light_${c}.webp`,0)","file(`light_${c}.webp`,0,true,TL[2])")
R("file(`out_${k}.webp`,1)","file(`out_${k}.webp`,1,true,TL[3])")
R("const Q=w*h<7e5?2:1,c=document.createElement('canvas');c.width=w*Q;c.height=h*Q;","const Q=QG?(QG>1&&w*h>2.4e5?.5:1):(w*h<7e5?2:1),c=document.createElement('canvas');c.width=Math.round(w*Q);c.height=Math.round(h*Q);")
R("t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.anisotropy=8;t.redraw=","t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.anisotropy=AN;t.redraw=")
R("new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cc=new T.CubeCamera(.05,60,rt)","new T.WebGLCubeRenderTarget([512,256,128][QG],{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cc=new T.CubeCamera(.05,60,rt)")
R("ENV[r]=pg.fromCubemap(rt.texture).texture;rt.dispose();","ENVR[r]=pg.fromCubemap(rt.texture);ENV[r]=ENVR[r].texture;rt.dispose();")
R("let pg=null;function capRoom(r){","let pg=null;const ENVR={};function capRoom(r){")
R("const r=Math.min(devicePixelRatio||1,2,Math.sqrt(4.6e6/(W*Hh)))*qual;","const r=Math.min(devicePixelRatio||1,[2,1.5,1.25][QG],Math.sqrt([4.6e6,2.4e6,1.3e6][QG]/(W*Hh)))*qual;")
R("{...o,samples:4,stencilBuffer:true}","{...o,samples:[4,4,2][QG],stencilBuffer:true}")
R("\n/* ---------- Kamera ---------- */","\nif(QG>1){mirror.off();pOn.value=0;furs.forEach(f=>f.visible=false);furs.length=0}\n/* ---------- Kamera ---------- */")
# ---- Raumstation ----
R("13:[6.24,12.24,24.16,29.76]},LMX={}","13:[6.24,12.24,24.16,29.76],14:[0,6,50,55.6],15:[6.24,12.24,50,55.6],16:[12.48,18.48,50,55.6],17:[12.48,18.48,44.16,49.76],18:[6.24,12.24,44.16,49.76]},LMX={}")
R("for(let n=9;n<14;n++){const c=document.createElement('canvas');","for(let n=9;n<19;n++){const c=document.createElement('canvas');")
R("for(let n=4;n<14;n++)mixN[n]=","for(let n=4;n<19;n++)mixN[n]=")
R("13:[[-1.2,.8],[1.4,.8]]},fx=","13:[[-1.2,.8],[1.4,.8]],14:[[-1.3,-.4],[1.3,.9]],15:[[-1.3,-.5],[1.3,-.5]],16:[[-.6,-.6],[1.2,1.5]],17:[[-1.3,.9],[1.5,-.9]],18:[[-1.2,.8],[1.4,.8]]},fx=")
R("const rmOf=p=>p.z>20?","const rmOf=p=>p.z>40?(p.z>49.88?(p.x>12.36?16:p.x>6.12?15:14):p.x>12.36?17:18):p.z>20?")
R("'t7',null,'t9','t10','t11','t12'];","'t7',null,'t9','t10','t11','t12',null,'t14','t15','t16','t17'];")
R("function seen(n){const v=Array(14).fill(0);v[n]=1;for(let i=n,h=0;i<13&&h<3","function seen(n){const v=Array(19).fill(0);v[n]=1;for(let i=n,h=0;i<18&&h<3")
R("const roomG=[2,3,4,5,6,7,8,9,10,11,12,13].map(","const roomG=[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(")
R("if(n>7)deep();for(let r=4;r<14;r++){if(v[r]&&!ENV[r]&&pg&&(r<9||deepOk))capRoom(r);if(!v[r]&&Math.abs(r-n)>1)LMX[r]?.dispose()}",
  "if(n>7&&n<14)deep();if(n>12)deep3();for(let r=4;r<19;r++){if(v[r]&&!ENV[r]&&pg&&(r<9||(r<14?deepOk:deep3Ok)))capRoom(r);if(!v[r]&&Math.abs(r-n)>1){LMX[r]?.dispose();if(QG&&ENV[r]&&Math.abs(r-n)>2){ENVR[r].dispose();ENV[r]=ENVR[r]=null}}}")
R("[11.7,13,25.51,25.81,'t12'],[6.64,11.84,24.56,29.36,'t12']];","[11.7,13,25.51,25.81,'t12'],[6.64,11.84,24.56,29.36,'t12'],[.4,5.6,50.4,55.2,'t13'],[5.5,6.75,54.05,54.35,'t14'],[6.64,11.84,50.4,55.2,'t14'],[11.7,13,54.15,54.45,'t15'],[12.88,18.08,50.4,55.2,'t15'],[17.53,17.83,49.25,50.5,'t16'],[12.88,18.08,44.56,49.36,'t16'],[11.7,13,45.51,45.81,'t17'],[6.64,11.84,44.56,49.36,'t17']];")
# Nachladen: lab2.json (Räume 9-13) und lab3.json (Räume 14-18) kommen erst, wenn man sie braucht
a=s.index("let deepOk=RAW?1:0,deepP=null;const deep=()=>");b=s.index("\n",a)
s=s[:a]+"""let deepOk=RAW?1:0,deepP=null,deep3Ok=RAW?1:0,deep3P=null;
const nach=(datei,lo,bst)=>Promise.all([fetch(datei+QV).then(r=>{if(!r.ok)throw new Error('Fehlt: '+datei);return r.json()}).then(j=>{const t=atob(j.data),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);fill(u.buffer,LM.filter(q=>q.room>=lo&&q.room<lo+5))}),...bst.map((c,i)=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const t=LMX[lo+i];t.image=klein(im,TL[2]);t.anisotropy=Math.min(AN,maxA);t.needsUpdate=true;ok()};im.onerror=()=>no(new Error('Fehlt: light_'+c));im.src='light_'+c+'.webp'+QV}))]);
const deep=()=>deepP||(deepP=RAW?Promise.resolve():nach('lab2.json',9,['j','k','l','m','n']).then(()=>{deepOk=1;lastV=''},e=>{deepP=null;throw e}));
const deep3=()=>deep3P||(deep3P=RAW?Promise.resolve():nach('lab3.json',14,['o','p','q','r','s']).then(()=>{deep3Ok=1;lastV=''},e=>{deep3P=null;throw e}));"""+s[b:]
R("deep(){return deep()},get deepOk(){return !!deepOk},","deep(){return deep()},get deepOk(){return !!deepOk},need(n){return n>13?deep3():n>8?deep():Promise.resolve()},has(n){return n>13?!!deep3Ok:n>8?!!deepOk:true},get grafik(){return QG},")
open(sys.argv[2],'w').write(s);print('ok')
