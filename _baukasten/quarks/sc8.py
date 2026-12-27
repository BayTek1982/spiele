# Räume 9-13 (Tiefenlabor) in scene.js einbauen: sc8.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R("8:[5.8,11.8,-17.04,-11.44]},LMX={}","8:[5.8,11.8,-17.04,-11.44],9:[0,6,30,35.6],10:[6.24,12.24,30,35.6],11:[12.48,18.48,30,35.6],12:[12.48,18.48,24.16,29.76],13:[6.24,12.24,24.16,29.76]},LMX={}")
# Lichtkarten der Tiefe erst laden, wenn man sie braucht
R("bin=u.buffer;ld++;tick()}))}","bin=u.buffer;ld++;tick()}));for(let n=9;n<14;n++){const c=document.createElement('canvas');c.width=c.height=2;const g=c.getContext('2d');g.fillStyle='#555';g.fillRect(0,0,2,2);const t=new T.Texture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;LMX[n]=t}}")
R("for(let n=4;n<9;n++)mixN[n]=","for(let n=4;n<14;n++)mixN[n]=")
R("8:[[-1.4,.9],[1.3,-.9]]},fx=","8:[[-1.4,.9],[1.3,-.9]],9:[[-1.4,.5],[1.4,-.9]],10:[[-1.3,-.5],[1.3,-.5]],11:[[-.55,-1.3],[1.2,1.5]],12:[[-1.6,1.2],[1.9,1.2]],13:[[-1.2,.8],[1.4,.8]]},fx=")
R("const rmOf=p=>p.z<-11.32?","const rmOf=p=>p.z>20?(p.z>29.88?(p.x>12.36?11:p.x>6.12?10:9):p.x>12.36?12:13):p.z<-11.32?")
R("const DOORS=['door','haus','tres','t4','t5','t6','t7'];","const DOORS=['door','haus','tres','t4','t5','t6','t7',null,'t9','t10','t11','t12'];")
R("function seen(n){const v=[0,0,0,0,0,0,0,0,0];v[n]=1;for(let i=n,h=0;i<8&&h<3&&A[DOORS[i-1]][0]>.004;i++,h++)v[i+1]=1;for(let i=n,h=0;i>1&&h<3&&A[DOORS[i-2]][0]>.004;i--,h++)v[i-1]=1;return v}",
  "function seen(n){const v=Array(14).fill(0);v[n]=1;for(let i=n,h=0;i<13&&h<3&&DOORS[i-1]&&A[DOORS[i-1]][0]>.004;i++,h++)v[i+1]=1;for(let i=n,h=0;i>1&&h<3&&DOORS[i-2]&&A[DOORS[i-2]][0]>.004;i--,h++)v[i-1]=1;return v}")
R("const roomG=[2,3,4,5,6,7,8].map(","const roomG=[2,3,4,5,6,7,8,9,10,11,12,13].map(")
R("for(let r=4;r<9;r++){if(v[r]&&!ENV[r]&&pg)capRoom(r);","if(n>7)deep();for(let r=4;r<14;r++){if(v[r]&&!ENV[r]&&pg&&(r<9||deepOk))capRoom(r);")
R("[6.2,11.4,-16.64,-11.84,'t7'],[11.3,12.6,-13.15,-12.85,'t7']];","[6.2,11.4,-16.64,-11.84,'t7'],[11.3,12.6,-13.15,-12.85,'t7'],[.4,5.6,30.4,35.2,'ende'],[5.5,6.75,34.05,34.35,'t9'],[6.64,11.84,30.4,35.2,'t9'],[11.7,13,34.15,34.45,'t10'],[12.88,18.08,30.4,35.2,'t10'],[17.53,17.83,29.25,30.5,'t11'],[12.88,18.08,24.56,29.36,'t11'],[11.7,13,25.51,25.81,'t12'],[6.64,11.84,24.56,29.36,'t12']];")
R("if(f[0][0]>11.9||f[0][2]<-11.32){","if(f[0][0]>11.9||f[0][2]<-11.32||f[0][2]>20){")
# lab.json in zwei Teilen: lab2.json (Räume 9-13) kommt erst, wenn man es braucht
R("if(!RAW){const h=new Uint32Array(bin,0,1+LM.length*2);if(h[0]!==LM.length)throw new Error('lab.json passt nicht: '","const fill=(bin,LM)=>{const h=new Uint32Array(bin,0,1+LM.length*2);if(h[0]!==LM.length)throw new Error('lab.json passt nicht: '")
R("furs.push(o)}});bin=null}","furs.push(o)}})};if(!RAW){fill(bin,LM.filter(q=>q.room<9));bin=null}\nlet deepOk=RAW?1:0,deepP=null;const deep=()=>deepP||(deepP=RAW?Promise.resolve():Promise.all([fetch('lab2.json'+QV).then(r=>{if(!r.ok)throw new Error('Fehlt: lab2.json');return r.json()}).then(j=>{const t=atob(j.data),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);fill(u.buffer,LM.filter(q=>q.room>8))}),...['j','k','l','m','n'].map((c,i)=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const t=LMX[9+i];t.image=im;t.anisotropy=Math.min(8,maxA);t.needsUpdate=true;ok()};im.onerror=()=>no(new Error('Fehlt: light_'+c));im.src='light_'+c+'.webp'+QV}))]).then(()=>{deepOk=1;lastV=''},e=>{deepP=null;throw e}));")
R("walkTo(x,z,yw,gx,gz){","deep(){return deep()},get deepOk(){return !!deepOk},walkTo(x,z,yw,gx,gz){")
open(sys.argv[2],'w').write(s);print('ok')
