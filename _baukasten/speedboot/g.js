/* =================== RENNEN =================== */
let RC=null,running=false,lastT=0;const KEYS={},TB={l:0,r:0,gas:0,brk:0,tur:0};
const DIFF=[{n:'Leicht',m:.88},{n:'Normal',m:.97},{n:'Schwer',m:1.04}];
function newBoat(o){const P=BT[o.type];return {...o,P,x:0,z:0,y:0,vy:0,h:0,v:0,vl:0,thr:0,steer:0,tb:false,tur:.25,s:0,i:null,lap:-1,prog:0,fin:false,finT:0,best:0,lapT0:0,air:false,bump:0,lane:0,laneT:0,wakeT:0,jumps:0,pick:0};}
function startRace(o){/* o:{track,laps,mode:'single'|'champ'|'time'|'online',diff} */if(RC)endRace();const t=TRACKS[o.track];const T0=buildTrackData(t);TR=T0;const w=buildWorld(T0);SC=w.sc;
 const boats=[];const me=newBoat({me:true,name:'Du',type:S.boat,c1:S.col,c2:S.col2});const nb=o.mode==='time'||o.mode==='online'?0:4;
 const r=rng(o.seed||Date.now());const riv=[...RIVAL].sort(()=>r()-.5).slice(0,nb);const types=BOATS.map(b=>b.id);
 riv.forEach((v,i)=>boats.push(newBoat({name:v.n,type:types[Math.min(types.length-1,Math.max(0,BOATS.findIndex(b=>b.id===S.boat)+Math.round(r()*2-1)))],c1:v.c,c2:v.c2,ai:true})));
 boats.splice(Math.min(boats.length,3),0,me);
 boats.forEach((b,k)=>{const row=Math.floor(k/2),col=k%2?1:-1;const p=ptAt(T0,-14-row*13,col*T0.W*.2*(boats.length>1?1:0));b.x=p.x;b.z=p.z;b.h=p.h;const n=nearest(T0,b.x,b.z,null);b.i=n.i;b.s=n.s;b.lap=b.s>T0.L/2?-1:0;b.prog=b.lap*T0.L+b.s;b.lane=(col*T0.W*.18);
  b.mesh=mkBoat(b.type,b.c1,b.c2,!b.me);SC.add(b.mesh);});
 RC={o,T0,t,boats,me,score:0,laps:o.laps||S.laps||3,t0:0,time:0,state:'count',cd:3.6,wake:mkWake(),ghosts:{},cam:S.cam||0,cp:null,shake:0,msgT:0,res:null};SC.add(RC.wake);
 document.body.classList.add('ingame','racing');$('#raceScr').classList.remove('hidden');$('#menuScr').classList.add('hidden');resize3d();ac();engOn(true);running=true;lastT=0;hud(true);}
function endRace(){running=false;engOn(false);if(SC)SC.traverse(o=>{if(o.geometry&&!Object.values(GEOC).includes(o.geometry))o.geometry.dispose();});SC=null;RC=null;document.body.classList.remove('ingame','racing');$('#raceScr').classList.add('hidden');}
/* --- Eingabe --- */
function inputOf(b){if(b.ai)return aiInput(b);const k=KEYS;let thr=0,st=0;if(k.w||k.arrowup||TB.gas||(S.auto&&!TB.brk&&!k.s&&!k.arrowdown))thr=1;if(k.s||k.arrowdown||TB.brk)thr=-1;if(k.a||k.arrowleft||TB.l)st-=1;if(k.d||k.arrowright||TB.r)st+=1;
 return {thr,st,tb:!!(k[' ']||k.shift||TB.tur)};}
function aiInput(b){const T0=RC.T0,P=b.P;b.laneT-=1/60;if(b.laneT<=0){b.laneT=2+Math.random()*3;b.lane=clamp(b.lane+(Math.random()-.5)*T0.W*.3,-T0.W*.3,T0.W*.3);}
 for(const rk of W3.rocks){const n=nearest(T0,rk.x,rk.z,b.i);let ds=n.s-b.s;if(ds<0)ds+=T0.L;if(ds>2&&ds<55&&Math.abs(n.lat-b.lane)<8)b.lane=clamp(n.lat+(n.lat>0?-10:10),-T0.W*.36,T0.W*.36);}
 const la=12+b.v*.75;const p=ptAt(T0,b.s+la,b.lane);const want=Math.atan2(p.x-b.x,-(p.z-b.z));let d=want-b.h;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
 let cu=0;for(let k=0;k<45;k+=5){const q=ptAt(T0,b.s+k+b.v*.3,0);cu=Math.max(cu,T0.CU[q.i]);}const vc=Math.sqrt(9/(cu+.002));const thr=b.v>vc?(b.v>vc*1.15?-.3:.3):1;
 const tb=b.tur>.25&&cu<.01&&Math.abs(d)<.15&&(b.tb||Math.random()<.02);return {thr,st:clamp(d*3.2,-1,1),tb};}
/* --- Physik --- */
function stepBoat(b,dt){const T0=RC.T0,P=b.P;const I=RC.state==='race'&&!b.fin?inputOf(b):{thr:b.fin?.3:0,st:b.fin&&b.ai?aiInput(b).st:0,tb:false};
 let mul=b.ai?DIFF[RC.o.diff??S.diff].m:1;if(b.ai&&RC.me&&!RC.me.fin){const gap=b.prog-RC.me.prog;if(gap>160)mul*=.94;else if(gap<-160)mul*=1.07;}
 b.tb=I.tb&&b.tur>0.02&&I.thr>=0;if(b.tb)b.tur=Math.max(0,b.tur-dt*.28/P.turbo*1.1);const vmax=P.vmax*mul*(b.tb?1.32:1)*(b.air?1:1);
 if(!b.air){let a=0;if(I.thr>0)a=P.acc*mul*I.thr*Math.max(0,1-b.v/vmax)*(b.tb?1.6:1);else if(I.thr<0)a=b.v>0?-P.acc*1.4:-P.acc*.4;if(b.v<-8&&a<0)a=0;b.v+=a*dt;b.v-=b.v*.22*dt*(I.thr===0?2:1);
  const hr=I.st*P.turn*clamp(Math.abs(b.v)/9,0,1)*(1.12-.32*Math.max(0,b.v)/P.vmax)*Math.sign(b.v||1);b.h+=hr*dt;b.vl+=-b.v*hr*.3*dt;b.vl*=Math.exp(-P.grip*dt);b.lean=lerp(b.lean||0,-I.st*Math.min(1,b.v/20)*.22,dt*4);}
 else{b.vy-=24*dt;b.y+=b.vy*dt;if(b.y<=0){b.y=0;b.air=false;b.v*=.9;splash(b.x,b.z,14);sfx('splash',b);if(b.me){RC.shake=.4;}}}
 const fx=Math.sin(b.h),fz=-Math.cos(b.h),rx=Math.cos(b.h),rz=Math.sin(b.h);b.x+=(fx*b.v+rx*b.vl)*dt;b.z+=(fz*b.v+rz*b.vl)*dt;
 /* Strecke */const n=nearest(T0,b.x,b.z,b.i);b.i=n.i;const W2=T0.W/2;const al=Math.abs(n.lat);
 if(al>W2+.5&&!b.air){b.v-=b.v*1.6*dt;if(b.me&&Math.random()<.05)sfx('buoy',b);}
 if(al>W2+7){const nx=-T0.TZ[n.i]*Math.sign(n.lat),nz=T0.TX[n.i]*Math.sign(n.lat);const pen=al-(W2+7);b.x-=nx*pen;b.z-=nz*pen;if(b.bump<=0){b.v*=.55;b.bump=.5;splash(b.x,b.z,10);sfx('bump',b);if(b.me)RC.shake=.5;}}
 b.bump-=dt;
 for(const rk of W3.rocks){const dx=b.x-rk.x,dz=b.z-rk.z,d=Math.hypot(dx,dz);if(d<rk.r+2.2&&!b.air){const k=(rk.r+2.2-d)/(d||1);b.x+=dx*k;b.z+=dz*k;if(b.bump<=0){b.v*=.45;b.bump=.6;splash(b.x,b.z,12);sfx('bump',b);if(b.me)RC.shake=.6;}}}
 for(const rp of W3.ramps){if(b.air)continue;const dx=b.x-rp.x,dz=b.z-rp.z;const rfx=Math.sin(rp.h),rfz=-Math.cos(rp.h);const along=-(dx*rfx+dz*rfz)*-1,side=dx*Math.cos(rp.h)+dz*Math.sin(rp.h);
  if(Math.abs(side)<4.6&&along>2&&along<5.5&&b.v>10&&(fx*rfx+fz*rfz)>.5){b.air=true;b.vy=5+b.v*.24;b.y=1.2;b.jumps++;if(b.me){RC.score+=200;msg('🦘 Sprung! +200');}sfx('jump',b);}}
 for(const tp of W3.turbo){if(tp.cd>0)continue;if(Math.hypot(b.x-tp.x,b.z-tp.z)<4.2){tp.cd=6;tp.sp.visible=false;b.tur=Math.min(1,b.tur+.4);b.pick++;if(b.me){RC.score+=100;msg('⚡ Turbo aufgeladen!');sfx('pick',b);}}}
 /* Runden */const ds=n.s-b.s;if(ds<-T0.L/2){b.lap++;if(b.lap>=1){const lt=RC.time-b.lapT0;if(!b.best||lt<b.best)b.best=lt;if(b.me&&b.lap<RC.laps){msg(b.lap===RC.laps-1?'🏁 Letzte Runde!':`Runde ${b.lap+1}`);sfx('lap',b);}}b.lapT0=RC.time;
  if(b.lap>=RC.laps&&!b.fin){b.fin=true;b.finT=RC.time;if(b.me)playerFinished();}}else if(ds>T0.L/2)b.lap--;b.s=n.s;b.prog=b.lap*T0.L+b.s;
 b.wakeT-=dt;if(b.wakeT<=0&&Math.abs(b.v)>3&&!b.air){b.wakeT=.035;for(const sd of [-1,1])wakeAdd(b.x-fx*3.4+rx*sd*1.1,b.z-fz*3.4+rz*sd*1.1,sd*rx*2+(-fx)*1,sd*rz*2+(-fz)*1,1.6+b.v*.05,.8);if(b.v>18)wakeAdd(b.x+fx*2.8+rx*(Math.random()-.5)*2,b.z+fz*2.8+rz*(Math.random()-.5)*2,rx*(Math.random()-.5)*6,rz*(Math.random()-.5)*6,1.2,.6);if(b.tb)wakeAdd(b.x-fx*4.2,b.z-fz*4.2,0,0,3.2,1);}}
function collideBoats(){const B=RC.boats;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.air||b.air)continue;const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d<3.4&&d>0){const k=(3.4-d)/2/d;a.x-=dx*k;a.z-=dz*k;b.x+=dx*k;b.z+=dz*k;const m=(a.v+b.v)/2;a.v=lerp(a.v,m,.3);b.v=lerp(b.v,m,.3);if((a.me||b.me)&&RC.time-(RC.lastHit||0)>.4){RC.lastHit=RC.time;sfx('bump',a.me?a:b);RC.shake=.3;}}}}
/* --- Kielwasser --- */
const WMAX=1800;function mkWake(){const g=new T.BufferGeometry();const p=new Float32Array(WMAX*3),a=new Float32Array(WMAX),s=new Float32Array(WMAX);for(let i=0;i<WMAX;i++)p[i*3+1]=-50;
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('al',new T.BufferAttribute(a,1));g.setAttribute('sz',new T.BufferAttribute(s,1));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},vertexShader:'attribute float al;attribute float sz;varying float va;void main(){va=al;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*320./-mv.z;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying float va;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);if(d>.5)discard;gl_FragColor=vec4(1.,1.,1.,va*(1.-d*2.)*(.6+.4*fract(sin(dot(gl_PointCoord,vec2(12.9,78.2)))*437.5)));}'});
 const pts=new T.Points(g,m);pts.frustumCulled=false;pts.userData={i:0,v:new Float32Array(WMAX*2),age:new Float32Array(WMAX).fill(99),life:new Float32Array(WMAX).fill(1),s0:new Float32Array(WMAX)};return pts;}
function wakeAdd(x,z,vx,vz,s,life){const w=RC.wake,u=w.userData,i=u.i;u.i=(i+1)%WMAX;const P=w.geometry.attributes.position.array;P[i*3]=x;P[i*3+1]=.25;P[i*3+2]=z;u.v[i*2]=vx;u.v[i*2+1]=vz;u.age[i]=0;u.life[i]=(life||.8)*2.6;u.s0[i]=s;}
function splash(x,z,n){for(let k=0;k<n;k++){const a=Math.random()*6.28,sp=2+Math.random()*6;wakeAdd(x,z,Math.cos(a)*sp,Math.sin(a)*sp,2+Math.random()*2,.5);}}
function stepWake(dt){const w=RC.wake,u=w.userData,P=w.geometry.attributes.position.array,A=w.geometry.attributes.al.array,Sz=w.geometry.attributes.sz.array;
 for(let i=0;i<WMAX;i++){if(u.age[i]>u.life[i]){A[i]=0;continue;}u.age[i]+=dt;const k=u.age[i]/u.life[i];P[i*3]+=u.v[i*2]*dt;P[i*3+2]+=u.v[i*2+1]*dt;u.v[i*2]*=.96;u.v[i*2+1]*=.96;A[i]=Math.max(0,1-k)*.75;Sz[i]=u.s0[i]*(1+k*2.2);}
 w.geometry.attributes.position.needsUpdate=w.geometry.attributes.al.needsUpdate=w.geometry.attributes.sz.needsUpdate=true;}
/* --- Ablauf --- */
function raceStep(dt){const R0=RC;if(R0.state==='count'){R0.cd-=dt;const c=Math.ceil(R0.cd-.6);if(c!==R0.lastC){R0.lastC=c;if(c>0){big(String(c));sfx('beep');}else{big('LOS!');sfx('go');}}if(R0.cd<=.6){R0.state='race';}}
 else if(R0.state==='race'||R0.state==='done'){R0.time+=dt;}
 for(const b of R0.boats)stepBoat(b,dt);collideBoats();for(const tp of W3.turbo){if(tp.cd>0){tp.cd-=dt;if(tp.cd<=0)tp.sp.visible=true;}}
 if(R0.state==='done'){R0.after-=dt;if(R0.after<=0&&!R0.shown){R0.shown=true;showResults();}}}
function ranking(){const L=[...RC.boats.map(b=>({b,prog:b.fin?1e9-b.finT:b.prog,name:b.name,me:b.me}))];
 if(RC.o.mode==='online'&&window.NET)for(const g of NET.others()){if(g.p==null)continue;L.push({prog:g.f?1e9-g.f:g.p,name:g.name,ghost:true});}
 return L.sort((a,c)=>c.prog-a.prog);}
function playerFinished(){const R0=RC;const pos=ranking().findIndex(x=>x.me)+1;R0.state='done';R0.after=2.5;R0.pos=pos;big(pos===1?'🏆 SIEG!':`🏁 Platz ${pos}`);sfx(pos===1?'win':'lap');if(pos===1)confetti();
 if(R0.o.mode==='online'&&typeof raceFinish==='function')raceFinish(R0.time);}
function raceFinish(t){/* wird vom Online-Wettkampf überwacht */}
/* --- Kamera & Bild --- */
function updCam(dt){const b=RC.me,c=CAM;const fx=Math.sin(b.h),fz=-Math.cos(b.h);let tp,look;
 if(RC.cam===0){tp=new T.Vector3(b.x-fx*15,b.y+6.5,b.z-fz*15);look=new T.Vector3(b.x+fx*8,b.y+1,b.z+fz*8);}
 else if(RC.cam===1){tp=new T.Vector3(b.x-fx*26,b.y+24,b.z-fz*26);look=new T.Vector3(b.x+fx*12,0,b.z+fz*12);}
 else{tp=new T.Vector3(b.x,72,b.z+18);look=new T.Vector3(b.x,0,b.z-4);}
 if(!RC.cp)RC.cp=tp.clone();RC.cp.lerp(tp,1-Math.exp(-dt*(RC.cam===2?6:4.5)));c.position.copy(RC.cp);if(RC.shake>0){c.position.x+=(Math.random()-.5)*RC.shake;c.position.y+=(Math.random()-.5)*RC.shake;RC.shake=Math.max(0,RC.shake-dt*1.5);}
 if(!RC.cl)RC.cl=look.clone();RC.cl.lerp(look,1-Math.exp(-dt*8));c.lookAt(RC.cl);const f=60+Math.min(14,Math.max(0,b.v-25)*.8)+(b.tb?6:0);if(Math.abs(c.fov-f)>.2){c.fov=lerp(c.fov,f,dt*3);c.updateProjectionMatrix();}}
function syncMeshes(t){for(const b of RC.boats){const m=b.mesh;const bob=b.air?0:Math.sin(t*3+b.x*.1)*.08+Math.min(.5,Math.max(0,b.v)*.012);m.position.set(b.x,b.y+bob,b.z);
 const pitch=b.air?clamp(-b.vy*.03,-.35,.35):-Math.min(.12,Math.max(0,b.v)*.004)+Math.sin(t*2.3+b.z*.1)*.02;m.rotation.set(pitch,-b.h,b.lean||0,'YXZ');}
 /* Geister online */if(RC.o.mode==='online'&&window.NET){for(const g of NET.others()){if(g.x==null)continue;let o=RC.ghosts[g.uid];if(!o){o=RC.ghosts[g.uid]={m:mkBoat(g.ty||'flitzer',g.c1||'#fff',g.c2||'#e0453a',true)};const sp=textSprite([{t:(g.av||'')+' '+g.name,fs:44}],{sx:8});sp.position.y=5;o.m.add(sp);SC.add(o.m);}
  o.m.position.lerp(new T.Vector3(g.x,g.y||0,g.z),.3);o.m.rotation.set(0,-g.h,0);}}}
let netT=0;function netSend(dt){if(RC.o.mode!=='online'||!window.NET||!NET.roomId)return;netT-=dt;if(netT>0)return;netT=.08;const b=RC.me;NET.live({x:+b.x.toFixed(1),y:+b.y.toFixed(1),z:+b.z.toFixed(1),h:+b.h.toFixed(2),p:Math.round(b.prog),f:b.fin?+b.finT.toFixed(2):0,ty:S.boat,c1:S.col,c2:S.col2});}
function frame(dt,norender){if(!RC)return;raceStep(dt);if(norender)return;stepWake(dt);syncMeshes(RC.time+performance.now()/1000);W3.nt.offset.x+=dt*.012;W3.nt.offset.y+=dt*.02;W3.sky.position.copy(CAM.position);for(const tp of W3.turbo)tp.sp.material.rotation+=dt*2;
 updCam(dt);R.render(SC,CAM);netSend(dt);hudT-=dt;if(hudT<=0){hudT=.1;hud();}engSnd();}
let hudT=0;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-(lastT||t))/1000)||.016;lastT=t;if(running&&RC&&!PAUSED){frame(dt);}}
let PAUSED=false;
