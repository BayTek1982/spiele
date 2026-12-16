/* =================== TON & MUSIK =================== */
let AC=null,MG=null,SG=null,WIND=null,NOISE=null;
function ac(){if(AC)return AC;try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}MG=AC.createGain();MG.gain.value=.5;MG.connect(AC.destination);SG=AC.createGain();SG.gain.value=.8;SG.connect(AC.destination);
 const len=AC.sampleRate*2;NOISE=AC.createBuffer(1,len,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 const src=AC.createBufferSource();src.buffer=NOISE;src.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=500;f.Q.value=.6;const g=AC.createGain();g.gain.value=0;src.connect(f);f.connect(g);g.connect(SG);src.start();WIND={f,g};
 const amb=AC.createBufferSource();amb.buffer=NOISE;amb.loop=true;const af=AC.createBiquadFilter();af.type='lowpass';af.frequency.value=380;const ag=AC.createGain();ag.gain.value=.05;amb.connect(af);af.connect(ag);ag.connect(SG);amb.start();WIND.amb=ag;
 setInterval(musicTick,90);return AC;}
function nz(dur,type,freq,vol,q){const a=ac();if(!a)return;const s=a.createBufferSource();s.buffer=NOISE;const f=a.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q||1;const g=a.createGain();const t=a.currentTime;g.gain.setValueAtTime((vol||.5)*S.sfx,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(SG);s.start(t,Math.random());s.stop(t+dur);}
function osc(type,f0,f1,dur,vol,dest){const a=ac();if(!a)return;const o=a.createOscillator();o.type=type;const g=a.createGain();const t=a.currentTime;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime((vol||.3)*(dest?1:S.sfx),t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(dest||SG);o.start(t);o.stop(t+dur);}
const sThwip=()=>{nz(.12,'highpass',2600,.5);osc('sine',1400,500,.08,.12);};const sJump=()=>nz(.15,'bandpass',900,.25,.8);const sLand=(k)=>{osc('sine',120,40,.2,.35*k);nz(.15,'lowpass',600,.3*k);};
const sWhoosh=(k)=>nz(.35,'bandpass',700,.4*(k||1),.7);const sPunch=(big)=>{osc('sine',big?110:150,40,.15,.5);nz(.08,'lowpass',2000,.4);};const sSwing=()=>nz(.1,'bandpass',1500,.15,1.2);
const sHurt=()=>{osc('square',220,90,.2,.15);nz(.12,'lowpass',900,.3);};const sShot=()=>nz(.1,'highpass',1800,.18);const sBoom=()=>{nz(.9,'lowpass',300,.8);osc('sine',70,25,.7,.6);};
const sSplash=()=>nz(.6,'lowpass',1600,.6);const sCatch=()=>{osc('sine',523,523,.12,.2);setTimeout(()=>osc('sine',784,784,.18,.2),110);};const sRing=()=>{osc('triangle',880,1320,.18,.25);};
const sAlarm=()=>{for(let i=0;i<3;i++)setTimeout(()=>{osc('square',880,660,.18,.08);},i*220);};const sPower=()=>{osc('sawtooth',200,900,.4,.15);nz(.5,'bandpass',1200,.3);};const sCam=()=>nz(.08,'highpass',3000,.4);const sClick=()=>osc('sine',700,700,.05,.15);
function sWind(sp){if(!WIND)return;const k=Math.min(1,Math.max(0,(sp-8)/40));WIND.g.gain.setTargetAtTime(k*.45*S.sfx,AC.currentTime,.1);WIND.f.frequency.setTargetAtTime(400+k*1200,AC.currentTime,.1);WIND.amb.gain.setTargetAtTime(.05*S.sfx,AC.currentTime,.3);}
/* Musik: kleiner Sequenzer */
let MUS='frei',mStep=0,mNext=0;
function sMusic(m){MUS=m;}
const CHORDS=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];const mf=n=>440*Math.pow(2,(n-69)/12);
function musicTick(){if(!AC||!running||S.music<=0||document.hidden)return;const bpm=MUS==='boss'?138:MUS==='kampf'?128:96;const sp=60/bpm/4;if(mNext<AC.currentTime)mNext=AC.currentTime+.05;
 while(mNext<AC.currentTime+.25){const st=mStep%64,bar=Math.floor(st/16),ch=CHORDS[bar%4],t=mNext;const v=S.music*.5;const gm=MG;MG.gain.value=1;
  const note=(f,dur,type,vol,at)=>{const o=AC.createOscillator();o.type=type;o.frequency.value=f;const g=AC.createGain();g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol*v,at+.02);g.gain.exponentialRampToValueAtTime(.001,at+dur);o.connect(g);g.connect(MG);o.start(at);o.stop(at+dur+.05);};
  if(st%16===0)for(const n of ch)note(mf(n),sp*16,'triangle',.05,t);
  if(MUS!=='frei'||st%8<4){if(st%4===0){const o=AC.createOscillator();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);const g=AC.createGain();g.gain.setValueAtTime(.35*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(MG);o.start(t);o.stop(t+.2);}}
  if(st%2===1&&MUS!=='frei'){const s=AC.createBufferSource();s.buffer=NOISE;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=7000;const g=AC.createGain();g.gain.setValueAtTime(.05*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(f);f.connect(g);g.connect(MG);s.start(t,Math.random());s.stop(t+.06);}
  if(MUS!=='frei'&&st%16===8){const s=AC.createBufferSource();s.buffer=NOISE;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1800;const g=AC.createGain();g.gain.setValueAtTime(.12*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);s.connect(f);f.connect(g);g.connect(MG);s.start(t,Math.random());s.stop(t+.16);}
  if(st%2===0&&(MUS!=='frei'||st%4===0))note(mf(ch[0]-24+(st%8===6?7:0)),sp*1.6,'sawtooth',.06,t);
  if(MUS==='boss'||(MUS==='frei'&&st%4===2))note(mf(ch[(st/2|0)%3]+12+(MUS==='boss'?12:0)),sp*1.2,'square',MUS==='boss'?.025:.02,t);
  mNext+=sp;mStep++;}}
/* =================== HIMMEL, TAG, WETTER =================== */
let SKY=null,STARS=null,RAIN=null,DAYL=1,DAYT=.35,WEA='klar',forcedWea=null,weaT=200,thunderT=8;
let PMG=null,ENVRT=null,envT=0;
function updEnv(){if(!PMG)PMG=new T.PMREMGenerator(R);const es=new T.Scene();const sk=SKY.clone();sk.position.set(0,0,0);sk.scale.setScalar(.01);es.add(sk);const gr=new T.Mesh(new T.PlaneGeometry(100,100).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:SKY.material.uniforms.hor.value.clone().multiplyScalar(.35)}));gr.position.y=-2;es.add(gr);const rt=PMG.fromScene(es,0,.1,100);if(ENVRT)ENVRT.dispose();ENVRT=rt;SC.environment=rt.texture;}
function initSky(){CN={nT:new T.Color('#05081a'),nH:new T.Color('#141c38'),dT:new T.Color('#2f78cf'),dH:new T.Color('#b6d6f2'),sT:new T.Color('#2b3f74'),sH:new T.Color('#ff9a5a'),gT:new T.Color('#5b6673'),gH:new T.Color('#9aa5b0')};;const g=new T.SphereGeometry(4500,32,16);const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T.Color('#3d86d6')},hor:{value:new T.Color('#bcdcf5')},sun:{value:new T.Vector3(0,1,0)},sunC:{value:new T.Color('#fff3d0')}},
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top,hor,sun,sunC;varying vec3 vP;void main(){float h=max(vP.y,0.);vec3 c=mix(hor,top,pow(h,.55));float s=max(dot(vP,normalize(sun)),0.);c+=sunC*pow(s,350.)*1.5+sunC*pow(s,8.)*.25;if(vP.y<0.)c=mix(hor,hor*.6,min(-vP.y*3.,1.));gl_FragColor=vec4(c,1.);}'});
 SKY=new T.Mesh(g,m);SKY.renderOrder=-1;SC.add(SKY);const sp=[];const r=rng(7);for(let i=0;i<1500;i++){const a=r()*6.283,b=Math.acos(r()*.95);sp.push(Math.sin(b)*Math.cos(a)*4000,Math.cos(b)*4000,Math.sin(b)*Math.sin(a)*4000);}
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));STARS=new T.Points(sg,new T.PointsMaterial({color:'#ffffff',size:6,sizeAttenuation:true,transparent:true,fog:false}));SC.add(STARS);
 const rp=[];for(let i=0;i<2500;i++){const x=(Math.random()-.5)*120,y=Math.random()*70,z=(Math.random()-.5)*120;rp.push(x,y,z,x+.05,y-1.4,z);}const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(rp,3));RAIN=new T.LineSegments(rg,new T.LineBasicMaterial({color:'#b9cde0',transparent:true,opacity:.45}));RAIN.visible=false;RAIN.frustumCulled=false;SC.add(RAIN);}
let CN=null;
function stepDay(dt){if((S.dayMode||'auto')==='auto')S.day=(S.day+dt/960)%1;DAYT=S.day;const el=Math.sin((S.day-.25)*Math.PI*2);DAYL=Math.max(0,Math.min(1,el*1.7+.25));
 const sunset=Math.max(0,1-Math.abs(el)*4)*(el>-.25?1:0);const top=CN.nT.clone().lerp(CN.dT,DAYL).lerp(CN.sT,sunset*.6),hor=CN.nH.clone().lerp(CN.dH,DAYL).lerp(CN.sH,sunset*.75);
 const w=forcedWea||WEA;const grey=w==='regen'||w==='gewitter'?.7:w==='nebel'?.85:0;top.lerp(CN.gT.clone().multiplyScalar(.3+DAYL*.7),grey);hor.lerp(CN.gH.clone().multiplyScalar(.3+DAYL*.7),grey);
 const ang=(S.day-.25)*Math.PI*2;const sd=new T.Vector3(Math.cos(ang)*.6,Math.sin(ang),Math.cos(ang)*.45+.3).normalize();SKY.material.uniforms.top.value.copy(top);SKY.material.uniforms.hor.value.copy(hor);SKY.material.uniforms.sun.value.copy(sd);SKY.material.uniforms.sunC.value.set(sunset>.3?'#ffb37a':'#fff3d0').multiplyScalar(grey?.2:1);
 SKY.position.copy(CAM.position);STARS.position.copy(CAM.position);STARS.material.opacity=Math.max(0,1-DAYL*2)*(grey?.2:1);
 const sunUp=el>-.05;SUN.position.copy(PL?PL.p:new T.Vector3()).addScaledVector(sunUp?sd:new T.Vector3(-sd.x,-sd.y,-sd.z),300);SUN.target.position.copy(PL?PL.p:new T.Vector3());SUN.intensity=(sunUp?2.4*Math.min(1,el*3+.1):.35)*(1-grey*.6);SUN.color.set(sunUp?(sunset>.3?'#ffc48a':'#fff4e0'):'#9fb4ff');
 HEMI.intensity=.35+DAYL*.85;HEMI.color.copy(hor).lerp(new T.Color('#ffffff'),.5);
 const fd=w==='nebel'?[20,260]:w==='regen'?[60,900]:w==='gewitter'?[50,700]:[250,2600];SC.fog.near+=(fd[0]-SC.fog.near)*Math.min(1,dt);SC.fog.far+=(fd[1]-SC.fog.far)*Math.min(1,dt);SC.fog.color.copy(hor);
 const em=Math.max(0,1-DAYL*1.6)*.95;for(const k in FAC)FAC[k].emissiveIntensity=em;if(CITY){CITY.lamps.visible=DAYL<.55;CITY.alights.visible=Math.sin(performance.now()/400)>0;}
 R.toneMappingExposure=.85+DAYL*.25;envT-=dt;if(envT<=0||!ENVRT){envT=25;try{updEnv();}catch(e){}}
 // Wetter
 if((S.weaMode||'auto')==='auto'&&!forcedWea){weaT-=dt;if(weaT<=0){weaT=180+Math.random()*240;const r=Math.random();setWeather(r<.55?'klar':r<.75?'regen':r<.88?'nebel':'gewitter');}}
 const rainOn=(w==='regen'||w==='gewitter')&&S.gfx>0;RAIN.visible=rainOn;if(rainOn){RAIN.position.set(CAM.position.x,CAM.position.y-35,CAM.position.z);const p=RAIN.geometry.attributes.position;for(let i=0;i<p.count;i+=2){let y=p.getY(i)-dt*55;if(y<0)y+=70;p.setY(i,y);p.setY(i+1,y-1.4);}p.needsUpdate=true;}
 if(w==='gewitter'){thunderT-=dt;if(thunderT<=0){thunderT=6+Math.random()*12;flash();setTimeout(()=>sBoom(),400+Math.random()*900);const x=CAM.position.x+(Math.random()-.5)*800,z=CAM.position.z+(Math.random()-.5)*800;bolt(new T.Vector3(x,600,z),new T.Vector3(x+(Math.random()-.5)*60,floorAt(x,999,z),z),'#ffffff');}}
 if(WIND)WIND.amb.gain.value=.05*S.sfx;}
function setWeather(w){WEA=w;weaT=200+Math.random()*200;}
function flash(){$('#flash').classList.remove('on');void $('#flash').offsetWidth;$('#flash').classList.add('on');}
