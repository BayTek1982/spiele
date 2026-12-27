# scene.js auf acht Räume erweitern (aus der Sicherung v5/scene.js)
W='/tmp/claude-0/s/517991395765/scratchpad/work/';s=open(W+'v5/scene.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# Raumtabelle + Lichtkarten
R("const sc=new T.Scene();","const RB={4:[12.04,18.04,-11.2,-5.6],5:[18.28,24.28,-11.2,-5.6],6:[18.28,24.28,-17.04,-11.44],7:[12.04,18.04,-17.04,-11.44],8:[5.8,11.8,-17.04,-11.44]},LMX={},mixN={},ENV={};\nconst sc=new T.Scene();")
R("file('light_b.webp',0).then(t=>LMB=t),","file('light_b.webp',0).then(t=>LMB=t),...[[4,'e'],[5,'f'],[6,'g'],[7,'h'],[8,'i']].map(([n,c])=>file(`light_${c}.webp`,0).then(t=>LMX[n]=t)),")
R("mix3={value:new T.Vector2(1,0)};","mix3={value:new T.Vector2(1,0)};for(let n=4;n<9;n++)mixN[n]={value:new T.Vector2(PR.mix[n]??1,0)};\nconst RLP={4:[[-1.5,-.2],[1.5,-.2]],5:[[-1.2,.2],[1.4,.2]],6:[[-1.3,.9],[1.2,-1.3]],7:[[-1.3,.4],[1.4,.4]],8:[[-1.4,.9],[1.3,-.9]]},fx=v=>v.toFixed(3),rbx=n=>{const b=RB[n],x=(b[0]+b[1])/2,z=(b[2]+b[3])/2,l=RLP[n];return [`${fx(b[1])},3.2,${fx(b[3])}`,`${fx(b[0])},0.,${fx(b[2])}`,`${fx(x)},1.5,${fx(z)}`,`${fx(x+l[0][0])},${n===8?'1.4':'3.0'},${fx(z+l[0][1])}`,`${fx(x+l[1][0])},3.0,${fx(z+l[1][1])}`]};")
R("lm=[0,LMA,LMC,LMD][rn];","lm=rn>3?LMX[rn]:[0,LMA,LMC,LMD][rn];")
R("const bx=rn===3?","const bx=rn>3?rbx(rn):rn===3?")
R("q.uniforms.uMix=[0,uMix,mix2,mix3][rn];","q.uniforms.uMix=rn>3?mixN[rn]:[0,uMix,mix2,mix3][rn];")
R("PR.range[[0,0,2,3][rn]]","PR.range[rn<2?0:rn]")
R("a=vec3(.4,.31,.25)*mix(.35,2.6,smoothstep(11.68,12.05,wp.x));","a=vec3(.3,.3,.29)*mix(.45,1.,smoothstep(11.68,12.05,wp.x));")
R("const crys=(p,c,sc2=1)=>{","const crys=(p,c,sc2=1,rm=3)=>{");R("flatShading:true});m.userData.room=3;","flatShading:true});m.userData.room=rm;")
R("const free=0;","",0)
# Raum 3: kein Ausblick mehr hinter der Tresortür
a=s.index("mesh(new T.PlaneGeometry(2.2,2.2),mk.out=view.make('dawn'");b=s.index(",0,.02,-.3,g);",a)+len(",0,.02,-.3,g);");s=s[:a]+s[b:]
R("hit('tresor',g,3.6,2.3,.4,0,0,.1)}","hit('tresor',g,3.6,2.3,.4,0,0,.1);hits[hits.length-1].userData.open='frei'}")
R("mk.sun.position.set(14.2,2.6,-8.0);mk.sun.target.position.set(8.4,0,-8.6);","mk.sun.position.set(8.8,2.6,-19.8);mk.sun.target.position.set(8.8,0,-13.6);")
R("mk.sun.intensity=A.tres[0]*260}","mk.sun.intensity=A.ende[0]*260}")
# neue Räume einhängen
R("/* ---------- Teile zusammenfassen, Lichtkarten zuordnen ---------- */","const free=(o,room)=>{const m=new T.MeshPhysicalMaterial(o);m.userData={room,free:1};return m};\nconst more=window.moreRooms({T,PI,H,F,M,SE,w1,w2,w3,steel,dark,brass,copper,rubber,red,cream,glass,scr,paint,ct,blot,grain,box,cyl,sph,tube,grp,mesh,prop,hit,hits,numT,crys,view,PEN,RB,free});\n/* ---------- Teile zusammenfassen, Lichtkarten zuordnen ---------- */")
R("o.material.isMeshStandardMaterial&&!o.material.transparent)all.push(o)","o.material.isMeshStandardMaterial&&!o.material.transparent&&!o.material.userData.free)all.push(o)")
# Sichtbarkeit
R("const roomG=[2,3].map(","const roomG=[2,3,4,5,6,7,8].map(")
a=s.index("function cull(){");b=s.index("\n",a)
s=s[:a]+"""const DOORS=['door','haus','tres','t4','t5','t6','t7'];let lastV='';
function seen(n){const v=[0,0,0,0,0,0,0,0,0];v[n]=1;for(let i=n,h=0;i<8&&h<3&&A[DOORS[i-1]][0]>.004;i++,h++)v[i+1]=1;for(let i=n,h=0;i>1&&h<3&&A[DOORS[i-2]][0]>.004;i--,h++)v[i-1]=1;return v}
function cull(){const x=cam.position.x,z=cam.position.z,n=rmOf(cam.position),v=seen(n);for(const q of LM)q.me.visible=!!v[q.room];roomG.forEach((l,i)=>l.forEach(o=>o.visible=!!v[i+2]));furs.forEach((f,i)=>f.visible=v[f.material.userData.room||1]&&Math.hypot(x-(i<5?.1:2.4),z-(i<5?-.9:-6.1))<3.3);
 const k=v.join('');if(k!==lastV){lastV=k;for(let r=4;r<9;r++){if(v[r]&&!ENV[r]&&pg)capRoom(r);if(!v[r]&&Math.abs(r-n)>1)LMX[r]?.dispose()}}}
/* Spiegelungen der neuen Räume erst aufnehmen, wenn man sie zum ersten Mal sieht */
let pg=null;function capRoom(r){const b=RB[r],rt=new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cc=new T.CubeCamera(.05,60,rt),dv=dust.visible;cc.position.set((b[0]+b[1])/2,1.5,(b[2]+b[3])/2);dust.visible=false;sc.add(cc);cc.update(R,sc);sc.remove(cc);dust.visible=dv;ENV[r]=pg.fromCubemap(rt.texture).texture;rt.dispose();light(A.dark[0])}"""+s[b:]
R("const rmOf=p=>p.x>5.62?3:p.z<-3.12?2:1;","const rmOf=p=>p.z<-11.32?(p.x>18.16?6:p.x>11.92?7:8):p.x>18.16?5:p.x>11.9?4:p.x>5.62?3:p.z<-3.12?2:1;")
R("exit:[[1.98,1.25,-2.9],[-.1,.05,1],1.5,2.5]};","exit:[[1.98,1.25,-2.9],[-.1,.05,1],1.5,2.5],...more.FO};")
R("[5.74,6.08,-10.08,-9.42]],CIR=[","[5.74,6.08,-10.08,-9.42],...more.REC],CIR=[")
R("[9.85,-6.05,.2]],PRAD=.27;","[9.85,-6.05,.2],...more.CIR],PRAD=.27;")
R("const ZONES=[[-3.1,3.1,-2.6,3.6],[-1.1,5.1,-8.8,-3.6,1],[1.7,2.26,-3.8,-2.4,1],[6.14,11.34,-10.8,-6,2],[4.9,6.4,-8.5,-8.2,2]];","const ZONES=[[-3.1,3.1,-2.6,3.6],[-1.1,5.1,-8.8,-3.6,'door'],[1.7,2.26,-3.8,-2.4,'door'],[6.14,11.34,-10.8,-6,'haus'],[4.9,6.4,-8.5,-8.2,'haus'],[12.44,17.64,-10.8,-6,'frei'],[11.2,12.6,-8.55,-8.25,'frei'],[18.68,23.88,-10.8,-6,'t4'],[17.5,18.8,-7.05,-6.75,'t4'],[18.68,23.88,-16.64,-11.84,'t5'],[22.35,22.65,-11.95,-10.7,'t5'],[12.44,17.64,-16.64,-11.84,'t6'],[17.5,18.8,-15.75,-15.45,'t6'],[6.2,11.4,-16.64,-11.84,'t7'],[11.3,12.6,-13.15,-12.85,'t7']];")
R("if(c&&!(S&&(c===1?S.f.door:S.f.haus)))continue;","if(c&&!(S&&S.f[c]))continue;")
R("if(f[0][0]>5.6){tp.x=","if(f[0][0]>11.9||f[0][2]<-11.32){const b=RB[rmOf({x:f[0][0],z:f[0][2]})];tp.x=Math.max(b[0]+.26,Math.min(b[1]-.26,tp.x));tp.z=Math.max(b[2]+.26,Math.min(b[3]-.26,tp.z))}else if(f[0][0]>5.6){tp.x=")
R("'haus','tilt','strom','tres'])A[k]=[0,0];","'haus','tilt','strom','tres',...more.keys])A[k]=[0,0];")
R("const r=m.userData.room===2;const q3=m.userData.room===3;m.envMap=q3?envD:r?envC:e;m.envMapIntensity=(q3?.35+.65*A.strom[0]:r?1:k)*","const rm=m.userData.room||1,r=rm===2;const q3=rm===3;m.envMap=rm>3?ENV[rm]||envD:q3?envD:r?envC:e;m.envMapIntensity=(rm>3?(m.userData.free?1.5:1):q3?.35+.65*A.strom[0]:r?1:k)*")
R("ra=cubeRT(),rc=cubeRT(),rx=cubeRT(),pg=new T.PMREMGenerator(R);","ra=cubeRT(),rc=cubeRT(),rx=cubeRT();pg=new T.PMREMGenerator(R);")
# Bild je Runde
a=s.index(" {const r=rmOf(P),d=A.door[0]>.001");b=s.index("\n",a);s=s[:a]+" more.frame(t,A,calm||first?1:1-Math.exp(-dt*10));"+s[b:]
R("const e=[0,envA,envC,envD][rmOf(P)];","const rr=rmOf(P),e=rr>3?ENV[rr]||envD:[0,envA,envC,envD][rr];")
R("for(const [k,c] of [['blau','#2a7bff'],['rot','#ff3a2a']]){","""{const a=add('linse');mesh(new T.TorusGeometry(.024,.0045,14,44),gold,0,0,0,a);const o=mesh(new T.SphereGeometry(.0225,32,20),q({color:'#cfefff',roughness:.02,transparent:true,opacity:.5,clearcoat:1}),0,0,0,a);o.scale.z=.25}
 {const a=add('scheibe'),t=ct(512,512,(c,w)=>{c.fillStyle='#e9dcb4';c.beginPath();c.arc(256,256,256,0,7);c.fill();c.fillStyle='#b98f3c';c.beginPath();c.arc(256,256,170,0,7);c.fill();c.fillStyle='#2a2110';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<26;i++){c.save();c.translate(256,256);c.rotate(i*PI/13);c.font='800 46px Arial';c.fillText(String.fromCharCode(65+i),0,-214);c.font='800 36px Arial';c.fillText(String.fromCharCode(65+(i+7)%26),0,-138);c.restore()}c.beginPath();c.arc(256,256,16,0,7);c.fill()},0);cyl(a,gold,.03,.03,.003,0,0,0,48).rotation.x=PI/2;mesh(new T.CircleGeometry(.029,48),q({map:t,roughness:.6}),0,0,.002,a)}
 {const a=add('zelle');cyl(a,blk,.015,.015,.056,0,0,0,40);cyl(a,gold,.0153,.0153,.012,0,.024,0,40);cyl(a,q({color:'#51e08a',roughness:.2,emissive:'#2fd070',emissiveIntensity:1.4}),.0154,.0154,.022,0,-.004,0,40);cyl(a,st,.006,.006,.006,0,.033,0,24)}
 for(const [k,c] of [['blau','#2a7bff'],['rot','#ff3a2a']]){""")
R("S.f.haus&&h.userData.id==='haus'))),false)","S.f.haus&&h.userData.id==='haus'||h.userData.open&&S.f[h.userData.open]))),false)")
R("v('tres',f.frei);","v('tres',f.frei);for(const k of more.keys)v(k,f[k]);more.sync(f);")
R("get focused(){return foc},","get focused(){return foc},walkTo(x,z,yw,gx,gz){foc=null;P.set(x,1.6,z);yaw=yw;pit=-.04;vel[0]=vel[1]=0;goal=gx===undefined?null:[gx,gz];stuck=0;aim()},...more.api,")
open('/home/user/escape-room-hd/scene.js','w').write(s);print('ok',len(s))
