# Spielfigur, Kamera-Ansichten von außen und Maus-Blick ohne Klicken: sc6.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# --- Zustand
R("let goal=null,walked=0,stuck=0,","let vm=0,hov=0,hin=0,hx=0,hl=null;const VM=[0,[2.4,0,.38],[1.55,-.55,.16],[1.55,.55,.16]];let goal=null,walked=0,stuck=0,")
# --- Kamera hinter der Figur: am Arm entlang, bis eine Wand oder ein Möbel kommt
R("function walk(dt){","""const clear=(x,z)=>{let ok=0;for(const [x0,x1,z0,z1,c] of ZONES){if(c&&!(S&&S.f[c]))continue;if(x>x0-.15&&x<x1+.15&&z>z0-.15&&z<z1+.15){ok=1;break}}if(!ok)return 0;for(const [a,b,c,d] of REC)if(x>a-.06&&x<b+.06&&z>c-.06&&z<d+.06)return 0;for(const [a,b,r] of CIR)if(Math.hypot(x-a,z-b)<r+.06)return 0;return 1};
function boom(){const V=VM[vm],cp=Math.cos(pit),s=Math.sin(yaw),c=Math.cos(yaw),dx=s*cp*V[0]+c*V[1],dz=c*cp*V[0]-s*V[1],dy=V[2]-Math.sin(pit)*V[0];let k=0;for(let i=1;i<=18;i++){if(!clear(P.x+dx*i/18,P.z+dz*i/18))break;k=i/18}k=Math.max(0,k-.04);const up=(1-k)*(1-k);tp.set(P.x+dx*k,Math.max(.45,Math.min(2.75,P.y+dy*k+up*.75)),P.z+dz*k);if(up>.001){tmp.rotation.set(pit-up*.55,yaw,0);tq.copy(tmp.quaternion)}}
function walk(dt){""")
R(" if(v>.03||tu)aim()}"," if(hov&&hin&&Math.abs(hx)>.82){yaw-=Math.sign(hx)*(Math.abs(hx)-.82)/.18*1.7*dt;aim()}else if(v>.03||tu)aim()}")
R(" if(!f){tp.copy(P);tmp.rotation.set(pit,yaw,0);tq.copy(tmp.quaternion);return}"," if(!f){tmp.rotation.set(pit,yaw,0);tq.copy(tmp.quaternion);vm?boom():tp.copy(P);return}")
R("const kk=first?1:foc||away>.02?k:1-Math.exp(-dt*22);","const kk=first?1:foc?k:vm?1-Math.exp(-dt*9):away>.02?k:1-Math.exp(-dt*22);")
R("if(!foc&&!calm)cam.position.y+=Math.sin(walked/.68*PI*2)*.0035*Math.min(1,Math.hypot(...vel));","if(!foc&&!calm&&!vm)cam.position.y+=Math.sin(walked/.68*PI*2)*.0035*Math.min(1,Math.hypot(...vel));hero.tick(dt,t);")
# --- Die Figur
R("const mats=new Set();sc.traverse(","""/* ---------- Spielfigur: nur zu sehen, wenn die Kamera hinter dir steht ---------- */
const hero=(()=>{const g=grp(0,0,0,sc),all=[],F=o=>{const m=free({roughness:.7,...o},1);all.push(m);return m},skin=F({color:'#e3b18e',roughness:.55}),coat=F({color:'#eef1f2',roughness:.62}),trou=F({color:'#2c3e5a',roughness:.85}),shoe=F({color:'#8a3324',roughness:.5}),hair=F({color:'#4a2f1c',roughness:.92}),pack=F({color:'#e0a02a',roughness:.6}),dark=F({color:'#2a2d30',roughness:.6}),lens=F({color:'#63f0c4',roughness:.1,emissive:'#1c6b55',emissiveIntensity:.7});
 const b=grp(0,0,0,g),cap=(m,r,l,x,y,z,p)=>mesh(new T.CapsuleGeometry(r,l,6,14),m,x,y,z,p);
 const legs=[-1,1].map(q=>{const l=grp(q*.085,.86,0,b);cap(trou,.068,.62,0,-.4,0,l);const f=mesh(new T.CapsuleGeometry(.05,.13,5,12),shoe,0,-.81,-.045,l);f.rotation.x=PI/2;f.scale.set(1.15,1,1);return l});
 const tor=mesh(new T.CylinderGeometry(.165,.215,.76,22),coat,0,1.05,0,b);tor.scale.z=.7;const sh=mesh(new T.SphereGeometry(.165,22,12),coat,0,1.43,0,b);sh.scale.set(1.18,.42,.72);
 mesh(new T.CylinderGeometry(.006,.006,.5,6),dark,0,1.14,-.137,b);[1.0,1.14,1.28].forEach(y=>mesh(new T.SphereGeometry(.014,8,6),dark,.03,y,-.132-(1.28-y)*.05,b));
 const arms=[-1,1].map(q=>{const a=grp(q*.225,1.39,0,b);cap(coat,.05,.44,0,-.26,0,a);mesh(new T.SphereGeometry(.05,12,10),skin,0,-.56,0,a);a.rotation.z=q*.07;return a});
 mesh(new T.CylinderGeometry(.05,.055,.1,12),skin,0,1.49,0,b);const hd=grp(0,1.61,0,b);const he=mesh(new T.SphereGeometry(.115,24,18),skin,0,0,0,hd);he.scale.y=1.1;
 const ha=mesh(new T.SphereGeometry(.124,24,14,0,PI*2,0,PI*.56),hair,0,.012,.012,hd);ha.rotation.x=.42;ha.scale.y=1.1;[-1,1].forEach(q=>{mesh(new T.SphereGeometry(.013,8,8),dark,q*.042,.012,-.108,hd);mesh(new T.SphereGeometry(.024,10,8),skin,q*.118,-.005,0,hd)});mesh(new T.SphereGeometry(.018,8,8),skin,0,-.02,-.118,hd);
 const bd=mesh(new T.TorusGeometry(.117,.011,8,28),dark,0,.062,0,hd);bd.rotation.x=PI/2+.1;[-1,1].forEach(q=>{const l=mesh(new T.CylinderGeometry(.03,.03,.022,16),lens,q*.045,.074,-.108,hd);l.rotation.x=PI/2-.1});
 const pk=mesh(new T.BoxGeometry(.27,.34,.13),pack,0,1.17,.195,b);mesh(new T.BoxGeometry(.2,.13,.04),pack,0,1.09,.275,b);mesh(new T.BoxGeometry(.2,.012,.045),dark,0,1.165,.276,b);[-1,1].forEach(q=>{const st=mesh(new T.BoxGeometry(.036,.34,.012),dark,q*.1,1.27,-.128,b);st.rotation.x=-.046;mesh(new T.BoxGeometry(.036,.012,.26),dark,q*.1,1.452,.0,b)});
 const k=document.createElement('canvas');k.width=k.height=64;const q=k.getContext('2d'),gr=q.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'rgba(0,0,0,.62)');gr.addColorStop(.6,'rgba(0,0,0,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,64,64);
 const sd=mesh(new T.PlaneGeometry(.78,.78),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),0,.008,0,g);sd.rotation.x=-PI/2;g.visible=false;
 let hd0=0,amp=0,rm=0,ph=0,was=0,lx=0,lz=0;
 return {g,all,tick(dt,t){const on=vm>0&&!foc&&Math.hypot(cam.position.x-P.x,cam.position.z-P.z)>.5;g.visible=on;if(!on){was=0;return}const v=Math.hypot(vel[0],vel[1]),r=rmOf(P);if(!was||Math.hypot(P.x-lx,P.z-lz)>.6){was=1;hd0=g.rotation.y=yaw}lx=P.x;lz=P.z;if(r!==rm){rm=r;all.forEach(m=>m.userData.room=r);light(A.dark[0])}
  if(v>.12)hd0=Math.atan2(-vel[0],-vel[1]);let d=hd0-g.rotation.y;d-=Math.round(d/(PI*2))*PI*2;g.rotation.y+=d*(calm?1:1-Math.exp(-dt*11));g.position.set(P.x,0,P.z);
  amp+=(Math.min(1,v/1.5)-amp)*(1-Math.exp(-dt*9));ph=walked/1.36*PI*2;const w=Math.sin(ph)*amp,m=calm?0:1;legs[0].rotation.x=w*.62;legs[1].rotation.x=-w*.62;arms[0].rotation.x=-w*.5;arms[1].rotation.x=w*.5;b.position.y=Math.abs(Math.cos(ph))*.022*amp*m;b.rotation.x=-.05*amp;hd.rotation.x=.05*amp+Math.sin(t*.8)*.02*m*(1-amp);hd.rotation.y=Math.sin(t*.45)*.12*m*(1-amp);tor.scale.x=1+Math.sin(t*1.7)*.008*m;sd.scale.setScalar(1-b.position.y*3)}}})();
const mats=new Set();sc.traverse(""")
# --- beim Fotografieren der Räume für die Spiegelungen darf die Figur nicht im Bild sein
R("cc=new T.CubeCamera(.05,60,rt),dv=dust.visible;","cc=new T.CubeCamera(.05,60,rt),dv=dust.visible,hv=hero.g.visible;hero.g.visible=false;")
R("dust.visible=dv;ENV[r]=","dust.visible=dv;hero.g.visible=hv;ENV[r]=")
# --- Maus: schauen ohne Klicken
R("if(!p){if(e.pointerType==='mouse')canvas.style.cursor=at(e)?'pointer':'grab';return}","""if(!p){if(e.pointerType==='mouse'){canvas.style.cursor=at(e)?'pointer':hov?'default':'grab';const r=canvas.getBoundingClientRect();hin=1;hx=(e.clientX-r.left)/r.width*2-1;if(hov&&!foc&&hl){const s=fovV()/Hh*.85,c=v=>Math.max(-90,Math.min(90,v));yaw-=c(e.clientX-hl[0])*s;pit=Math.max(-.95,Math.min(.75,pit-c(e.clientY-hl[1])*s));aim();cq.slerp(tq,.6)}hl=[e.clientX,e.clientY]}return}""")
R(" if(foc||drag<7)return;const s=fovV()/Hh*1.25;yaw+=dx*s;pit=Math.max(-.95,Math.min(.75,pit+dy*s));aim();cq.slerp(tq,.6)});"," if(foc||drag<7)return;const s=fovV()/Hh*(hov&&e.pointerType==='mouse'?-.85:1.25);yaw+=dx*s;pit=Math.max(-.95,Math.min(.75,pit+dy*s));aim();cq.slerp(tq,.6)});\nfor(const n of ['pointerleave','pointerdown'])canvas.addEventListener(n,()=>{hin=0;hl=null});canvas.addEventListener('contextmenu',e=>e.preventDefault());")
R(" mode(m){mode=m},"," mode(m){mode=m},view(n){vm=n|0;aim()},hover(on){hov=on?1:0;hl=null},")
open(sys.argv[2],'w').write(s);print('ok')
