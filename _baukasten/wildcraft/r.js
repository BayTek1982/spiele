/* =================== DARSTELLUNG =================== */
const K=CORE(),{B,ID,H,SEA}=K,CSZ=16;const TOUCH=matchMedia('(pointer:coarse)').matches;
let WRK=null,GEN=0,MATS=null,WATM=null,SKYM=null,CLOUDM=null,QIDX=null,WORLD3=null,skyMesh=null,cloudG=null,skyTex=null;
const CH=new Map();/* Kartenstücke: {cx,cz,d,m:[4 Netze],v,req} */
const U={uTex:{value:null},uTime:{value:0},uTint:{value:[]},uTint2:{value:[]},uSnow:{value:60},uWind:{value:1},uTorch:{value:null},uSunC:{value:null},uWet:{value:0},uAut:{value:0},uMin:{value:.05},uFar:{value:1}};
const GFX=[{n:'Niedrig',rd:4,pr:.8,sh:0,fl:1.5},{n:'Mittel',rd:6,pr:1,sh:1024,fl:3},{n:'Hoch',rd:8,pr:1.35,sh:2048,fl:4.5},{n:'Ultra',rd:12,pr:1.75,sh:3072,fl:7}];
const gfx=()=>GFX[SET.gfx];
function blockMat(cut){const m=new T.MeshLambertMaterial({side:cut?T.DoubleSide:T.FrontSide});m.keep=1;m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aL;attribute vec4 aU;uniform float uTime,uWind;varying vec4 vL;varying vec2 vT;flat out float vLy;flat out float vTi;varying vec3 vWP;`).replace('#include <begin_vertex>',`#include <begin_vertex>
vL=aL/255.;vT=aU.xy/16.;vLy=aU.z;float tw=aU.w;float wv=floor(tw/16.+.01);vTi=tw-wv*16.;vec4 wp0=modelMatrix*vec4(transformed,1.);
if(wv>.5){float a=(wv<1.5?.035:wv<2.5?.085:.1)*uWind;if(wv>1.5&&vTi>1.5&&vTi<5.5)a=.06*uWind;transformed.x+=32.*a*sin(uTime*1.7+wp0.x*.55+wp0.z*.35+wp0.y*.3);transformed.z+=32.*a*.7*sin(uTime*1.3+wp0.x*.4-wp0.z*.5);}vWP=wp0.xyz;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uTex;uniform vec3 uTint[10];uniform vec3 uTint2[10];uniform float uSnow,uWet,uAut,uMin,uTime;uniform vec3 uTorch,uSunC;varying vec4 vL;varying vec2 vT;flat in float vLy;flat in float vTi;varying vec3 vWP;
float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}`).replace('#include <map_fragment>',`
vec4 tx=texture(uTex,vec3(vT,vLy));float dst=length(vWP-cameraPosition);
${cut?'tx.a*=1.+clamp(dst/50.,0.,1.2);if(tx.a<.5)discard;':''}
int ti=int(vTi+.5);bool gray=abs(tx.r-tx.b)<.035;if(ti>0&&gray){int q=ti==9?1:ti;float cl=vL.a;vec3 c=mix(uTint[q],uTint2[q],smoothstep(.55,.82,cl));if(uAut>0.&&(q==2||q==5)){float r=hh(floor(vWP/5.));vec3 au=q==5?mix(vec3(.95,.72,.12),vec3(.8,.6,.12),r):mix(vec3(.85,.34,.06),vec3(.72,.55,.12),r);c=mix(c,au,uAut*(1.-smoothstep(.55,.75,cl)));}
 if(q>1){float r=hh(floor(vWP/3.)+7.);c*=.88+.24*r;}else{float r=sin(vWP.x*.11)*sin(vWP.z*.13+1.);c*=1.+r*.1;}tx.rgb*=c;}
diffuseColor.rgb=tx.rgb*(1.-uWet*.28*vL.x);
float sk=vL.x;`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
${cut?'normal=normalize(vNormal);':''}
vec3 wn=inverseTransformDirection(normal,viewMatrix);float sl=uSnow/255.;float sn=smoothstep(.02,-.02,vL.a-sl+(hh(floor(vWP*2.))-.5)*.06)*smoothstep(.72,.95,sk);${cut?'vec3 gn=normalize(cross(dFdx(vWP),dFdy(vWP)));sn*=ti>0?(abs(gn.y)>.75?.75:.16):.55*step(.5,wn.y);':'sn*=step(.5,wn.y);'}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,1.)*(.88+.12*hh(floor(vWP*16.))),sn);`)
  .replace('vec3 outgoingLight =',`float ao=vL.b;float skl=sk*sk*(.35+.65*sk);reflectedLight.indirectDiffuse*=(uMin+(1.-uMin)*skl)*(.25+.75*ao);reflectedLight.directDiffuse*=smoothstep(.25,.8,sk)*(.55+.45*ao);
${cut?'if(ti>1&&ti<6)reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*.1*sk*ao;':''}
float bl=vL.g;reflectedLight.indirectDiffuse+=diffuseColor.rgb*uTorch*bl*bl*(.4+.6*ao)*(1.+.05*sin(uTime*9.));
vec3 outgoingLight =`);};m.customProgramCacheKey=()=>'wc'+(cut?1:0);return m;}
function depthMat(){const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.uTex=U.uTex;s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aU;varying vec2 vT;flat out float vLy;`).replace('#include <begin_vertex>','#include <begin_vertex>\nvT=aU.xy/16.;vLy=aU.z;');s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;uniform sampler2DArray uTex;varying vec2 vT;flat in float vLy;`).replace('#include <map_fragment>','if(texture(uTex,vec3(vT,vLy)).a<.4)discard;');};return m;}
function makeMats(){paintTiles();U.uTex.value=TEX;U.uTorch.value=new T.Color(1.5,.82,.38);U.uSunC.value=new T.Color(1,1,1);U.uTint.value=[...Array(10)].map(()=>new T.Color(1,1,1));U.uTint2.value=[...Array(10)].map(()=>new T.Color(1,1,1));
  const o=blockMat(0),c=blockMat(1);MATS=[o,c,c];MATS.depth=depthMat();
  WATM=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:U.uTime,uSky:{value:new T.Color()},uTop:{value:new T.Color()},uSun:{value:new T.Vector3(0,1,0)},uSunC:U.uSunC,uDay:{value:1},uFog:{value:new T.Vector2(60,100)},uTorch:U.uTorch,uWind:U.uWind},
   vertexShader:`attribute vec4 aL;varying vec4 vL;varying vec3 vW,vN;uniform float uTime;void main(){vL=aL/255.;vec4 w=modelMatrix*vec4(position,1.);vN=normal;if(normal.y>.5)w.y+=.045*sin(uTime*1.4+w.x*.6+w.z*.4)+.03*sin(uTime*1.1-w.x*.35+w.z*.8);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`varying vec4 vL;varying vec3 vW,vN;uniform float uTime,uDay,uWind;uniform vec3 uSky,uTop,uSun,uSunC,uTorch;uniform vec2 uFog;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float wv(vec2 p){float t=uTime;return ns(p*.9+vec2(t*.35,t*.2))*.5+ns(p*2.1-vec2(t*.4,-t*.3))*.3+ns(p*5.-vec2(t*.7,t*.5))*.14;}
void main(){vec3 V=normalize(cameraPosition-vW);float d=length(cameraPosition-vW);vec3 N=vN;if(vN.y>.5){vec2 p=vW.xz;float e=.12,s=mix(.26,.03,clamp(d/60.,0.,1.))*uWind;float a=wv(p);N=normalize(vec3(-(wv(p+vec2(e,0.))-a)/e*s,1.,-(wv(p+vec2(0.,e))-a)/e*s));}
bool under=dot(V,vN)<0.;if(under)N=-N;float fr=.03+.97*pow(1.-max(dot(V,N),0.),4.);vec3 R=reflect(-V,N);float dep=vL.b;vec3 base=mix(vec3(.05,.165,.135),vec3(.014,.062,.056),smoothstep(0.,.8,dep));float sk=vL.x*vL.x;base*=(.15+.85*uDay)*(.1+.9*sk);base+=vec3(.05,.03,.012)*uTorch*vL.y*vL.y;
vec3 sky=mix(uSky,uTop,clamp(R.y*1.4,0.,1.));vec3 c=mix(base,sky*(.12+.88*sk),fr*.55);float sp=pow(max(dot(R,uSun),0.),220.)*2.6;c+=uSunC*sp*sk*.6;float al=mix(.5,.88,smoothstep(0.,.75,dep));al=mix(al,1.,fr*.6);if(under)al=.55;float f=smoothstep(uFog.x,uFog.y,d);c=mix(c,uSky,f);gl_FragColor=vec4(c,max(al,f));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  SKYM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uTop:{value:new T.Color()},uHor:{value:new T.Color()},uSun:{value:new T.Vector3()},uGlow:{value:new T.Color()},uStar:{value:0},uTime:U.uTime,uCov:{value:0}},vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
   fragmentShader:`varying vec3 vD;uniform vec3 uTop,uHor,uSun,uGlow;uniform float uStar,uTime,uCov;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void main(){vec3 d=normalize(vD);float h=max(d.y,0.);vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.62));float s=max(dot(d,uSun),0.);c+=uGlow*(pow(s,6.)*.32+pow(s,48.)*.5)*(1.-uCov);vec3 q=abs(d-uSun);if(s>.9){vec3 r=normalize(cross(uSun,vec3(0.,0.,1.)));vec3 u=cross(r,uSun);float a=max(abs(dot(d,r)),abs(dot(d,u)));c+=vec3(1.,.93,.75)*3.*smoothstep(.042,.036,a)*(1.-uCov);}
vec3 m=-uSun;float ms=dot(d,m);if(ms>.9){vec3 r=normalize(cross(m,vec3(0.,0.,1.)));vec3 u=cross(r,m);vec2 a=vec2(dot(d,r),dot(d,u));float e=max(abs(a.x),abs(a.y));vec2 k=floor(a*160.);c+=vec3(.8,.87,1.)*(.7+.3*h3(vec3(k,1.)))*smoothstep(.034,.03,e)*uStar*(1.-uCov);}
if(uStar>.01&&d.y>0.){vec3 g=floor(d*190.);float r=h3(g);c+=vec3(.9,.95,1.)*step(.9975,r)*uStar*(.6+.4*sin(uTime*2.+r*900.))*smoothstep(0.,.2,d.y)*(1.-uCov);}gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  CLOUDM=new T.ShaderMaterial({transparent:true,uniforms:{uL:{value:new T.Color()},uD:{value:new T.Color()},uSun:{value:new T.Vector3()},uA:{value:.95}},vertexShader:`varying vec3 vN,vW;void main(){vN=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vN,vW;uniform vec3 uL,uD,uSun;uniform float uA;void main(){float k=.5+.3*vN.y+.25*max(dot(vN,uSun),0.);vec3 c=mix(uD,uL,clamp(k,0.,1.));float d=length(vW.xz-cameraPosition.xz);float a=uA*(1.-smoothstep(380.,640.,d));if(a<.01)discard;gl_FragColor=vec4(c,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  const n=60000,ix=new Uint32Array(n*6);for(let i=0;i<n;i++){const v=i*4,k=i*6;ix[k]=v;ix[k+1]=v+1;ix[k+2]=v+2;ix[k+3]=v+2;ix[k+4]=v+1;ix[k+5]=v+3;}QIDX=new T.BufferAttribute(ix,1);}
/* Wolken: Voxel-Haufen, 1 Kachel 720 m, 2×2 Kopien */
const CLW=720;
function makeClouds(){if(cloudG){cloudG.children.forEach(m=>m.geometry.dispose());SC.remove(cloudG);}const N=48,c=CLW/N,g=new Int8Array(N*N);const tn=(x,y,p,s)=>vn(x/N*32,y/N*32,p,s);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=tn(x,y,5,0)*.62+tn(x,y,11,1)*.3+tn(x,y,24,2)*.14;g[y*N+x]=Math.max(0,Math.ceil((v-.6)*26));}
  const p=[],nm=[],q=(a,b,cc,d,n)=>{for(const v of [a,b,cc,cc,b,d]){p.push(...v);nm.push(...n);}};const at=(x,y)=>g[((y+N)%N)*N+(x+N)%N];const hh=c*.5;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const h=at(x,y);if(!h)continue;const X=x*c,Z=y*c,X1=X+c,Z1=Z+c,Y0=-Math.min(2,h*.4)*hh*.5,Y=h*hh;q([X,Y,Z1],[X1,Y,Z1],[X,Y,Z],[X1,Y,Z],[0,1,0]);q([X,Y0,Z],[X1,Y0,Z],[X,Y0,Z1],[X1,Y0,Z1],[0,-1,0]);
    for(const [dx,dz,a,b,n] of [[1,0,[X1,Z1],[X1,Z],[1,0,0]],[-1,0,[X,Z],[X,Z1],[-1,0,0]],[0,1,[X,Z1],[X1,Z1],[0,0,1]],[0,-1,[X1,Z],[X,Z],[0,0,-1]]]){const o=at(x+dx,y+dz);if(o>=h)continue;const lo=o?o*hh:Y0;q([a[0],lo,a[1]],[b[0],lo,b[1]],[a[0],Y,a[1]],[b[0],Y,b[1]],n);}}
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(p,3));ge.setAttribute('normal',new T.Float32BufferAttribute(nm,3));cloudG=new T.Group();for(let i=0;i<4;i++){const m=new T.Mesh(ge,CLOUDM);m.position.set((i&1)*CLW-CLW,0,(i>>1)*CLW-CLW);m.frustumCulled=false;m.renderOrder=1;cloudG.add(m);}cloudG.position.y=128;SC.add(cloudG);}
function newScene(){if(SC){for(const c of CH.values())dropMeshes(c);SC.traverse(o=>{if(o.geometry&&!o.geometry.keep&&o!==skyMesh)o.geometry.dispose();});}CH.clear();SC=new T.Scene();SC.fog=new T.Fog('#9ab8e8',60,110);HEMI=new T.HemisphereLight('#cfe0ff','#6a5a40',1);SC.add(HEMI);SUN=new T.DirectionalLight('#fff',3);SC.add(SUN,SUN.target);
  WORLD3=new T.Group();SC.add(WORLD3);skyMesh=new T.Mesh(new T.SphereGeometry(1,24,16),SKYM);skyMesh.frustumCulled=false;skyMesh.renderOrder=-10;SC.add(skyMesh);cloudG=null;makeClouds();applyShadow();}
function applyShadow(){const s=gfx().sh;R.shadowMap.enabled=!!s;R.shadowMap.type=T.PCFSoftShadowMap;if(!SUN)return;SUN.castShadow=!!s;if(s){if(SUN.shadow.map){SUN.shadow.map.dispose();SUN.shadow.map=null;}SUN.shadow.mapSize.set(s,s);const c=SUN.shadow.camera,q=s>1500?52:38;c.left=c.bottom=-q;c.right=c.top=q;c.near=1;c.far=220;c.updateProjectionMatrix();SUN.shadow.bias=-.0006;SUN.shadow.normalBias=.06;}if(MATS)for(const m of MATS)m.needsUpdate=true;R.shadowMap.needsUpdate=true;}
/* ---------- Kartenstücke verwalten ---------- */
const ckey=(x,z)=>x+','+z;
function startWorker(seed,edits){GEN++;if(!WRK){const src='const CORE='+CORE.toString()+';\nconst WORKER='+WORKER.toString()+';\nWORKER(CORE());';WRK=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));WRK.onmessage=onWork;}WRK.postMessage({t:'init',seed,edits});K.setSeed(seed);pend=0;}
let pend=0;
function onWork(e){const m=e.data;if(m.g!==GEN)return;const k=ckey(m.cx,m.cz),c=CH.get(k);if(m.t==='data'){if(c)c.d=m.d;return;}pend=Math.max(0,pend-1);if(!c)return;c.req=0;if(m.v<c.shown)return;c.shown=m.v;dropMeshes(c);const r=m.r;c.top=r[4];for(let i=0;i<4;i++){const q=r[i];if(!q)continue;const g=new T.BufferGeometry();const at=(a,n,N)=>new T.BufferAttribute(a,n,N);g.setAttribute('position',at(q.p,4,false));g.setAttribute('normal',at(q.nm,4,true));g.setAttribute('aL',at(q.l,4,false));g.setAttribute('aU',at(q.u,4,false));g.setIndex(QIDX);g.setDrawRange(0,q.n/4*6);const hh=c.top*16+16;g.boundingSphere=new T.Sphere(new T.Vector3(256,hh,256),Math.hypot(370,hh+30));
    const me=new T.Mesh(g,i===3?WATM:MATS[i]);me.scale.setScalar(1/32);me.position.set(c.cx*16,0,c.cz*16);me.matrixAutoUpdate=false;me.updateMatrix();me.updateMatrixWorld(true);if(i===3)me.renderOrder=2;else{me.receiveShadow=true;me.castShadow=i<2;if(i===1)me.customDepthMaterial=MATS.depth;}WORLD3.add(me);c.m[i]=me;}if(R)R.shadowMap.needsUpdate=true;}
function dropMeshes(c){for(let i=0;i<4;i++)if(c.m[i]){WORLD3.remove(c.m[i]);c.m[i].geometry.setIndex(null);c.m[i].geometry.dispose();c.m[i]=null;}}
let chT=0,SPIR=null,SPR=0;
function chunkStep(px,pz,dt,all){const rd=Math.max(3,SET.rd||gfx().rd),cx=Math.floor(px/16),cz=Math.floor(pz/16);chT-=dt;const fl=gfx().fl*16;
  if(!SPIR||SPR!==rd){SPR=rd;SPIR=[];for(let x=-rd;x<=rd;x++)for(let z=-rd;z<=rd;z++){const d=Math.hypot(x,z);if(d<=rd+.5)SPIR.push([x,z,d]);}SPIR.sort((a,b)=>a[2]-b[2]);}
  const max=all?999:TOUCH?3:5;if(pend<max)for(const [x,z] of SPIR){const k=ckey(cx+x,cz+z);let c=CH.get(k);if(!c){c={cx:cx+x,cz:cz+z,d:null,m:[null,null,null,null],v:0,shown:-1,req:1,top:0};CH.set(k,c);WRK.postMessage({t:'data',g:GEN,cx:c.cx,cz:c.cz});WRK.postMessage({t:'mesh',g:GEN,cx:c.cx,cz:c.cz,v:0});pend++;if(pend>=max)break;}}
  if(chT<=0){chT=.4;const dr=[];for(const [k,c] of CH){const d=Math.hypot(c.cx-cx,c.cz-cz);if(d>rd+2.5){dropMeshes(c);CH.delete(k);dr.push(k);}else if(c.m[2]){const dd=Math.hypot(c.cx*16+8-px,c.cz*16+8-pz);c.m[2].visible=dd<fl;}}if(dr.length)WRK.postMessage({t:'drop',k:dr});}}
const readyAt=(x,z)=>{const c=CH.get(ckey(Math.floor(x/16),Math.floor(z/16)));return !!(c&&c.d&&c.shown>=0);};
function gb(x,y,z){if(y<0)return ID.fels;if(y>=H)return 0;const c=CH.get(ckey(x>>4,z>>4));return c&&c.d?c.d[y*256+(z&15)*16+(x&15)]:(y<30?ID.fels:0);}
const EDITS=new Map();/* k → Map(idx→Block) */
function rawSet(x,y,z,id){if(y<1||y>=H)return false;const k=ckey(x>>4,z>>4),q=y*256+(z&15)*16+(x&15);let M=EDITS.get(k);if(!M)EDITS.set(k,M=new Map());M.set(q,id);const c=CH.get(k);if(c&&c.d)c.d[q]=id;return true;}
/* mehrere Blöcke auf einmal: [x,y,z,id,…] */
function setMany(l,silent){const dirty=new Set();for(let i=0;i<l.length;i+=4){const [x,y,z,id]=[l[i],l[i+1],l[i+2],l[i+3]];const o=gb(x,y,z);if(!rawSet(x,y,z,id))continue;const big=B[o].att!==B[id].att||B[o].light||B[id].light;const r=big?8:1;for(const a of [-r,0,r])for(const b of [-r,0,r])dirty.add(ckey((x+a)>>4,(z+b)>>4));}
  WRK.postMessage({t:'set',l});for(const k of dirty){const c=CH.get(k);if(!c)continue;c.v++;WRK.postMessage({t:'mesh',g:GEN,cx:c.cx,cz:c.cz,v:c.v});pend++;}if(!silent&&typeof netEdit==='function')netEdit(l);}
/* ---------- Himmel, Licht, Jahreszeit ---------- */
const COL=(a)=>new T.Color(a);const lc=(a,b,t)=>a.clone().lerp(b,Math.max(0,Math.min(1,t)));
let SKC=null;const sunDir=new Float32Array(3);
function skyStep(dt){if(!SKC)SKC={dT:COL('#3f62d6'),dH:COL('#b4c6f0'),nT:COL('#050a1c'),nH:COL('#101a34'),sH:COL('#ff9a5a'),sT:COL('#4a5ea8'),gT:COL('#5a6572'),gH:COL('#8d98a4')};
  const h=W.time*24;const a=(h-6)/12*Math.PI;const el=Math.sin(a);const S=SKYM.uniforms;const v=new T.Vector3(Math.cos(a)*.86,el,.42).normalize();S.uSun.value.copy(v);const day=ss1(-.12,.28,el),dusk=Math.max(0,1-Math.abs(el-.04)/.3)*(1-0);const cov=W.cov||0;
  let top=lc(SKC.nT,SKC.dT,day),hor=lc(SKC.nH,SKC.dH,day);top=lc(top,SKC.sT,dusk*.5);hor=lc(hor,SKC.sH,dusk*.62);const g=day*.92+.08;top=lc(top,SKC.gT.clone().multiplyScalar(g),cov*.85);hor=lc(hor,SKC.gH.clone().multiplyScalar(g),cov*.85);
  if(W.flash>0){hor.addScalar(W.flash*.8);top.addScalar(W.flash*.8);}
  const un=PL&&PL.headIn;let fN=0,fF=1;const far=(SET.rd||gfx().rd)*16;if(un){SC.fog.color.set('#0c3a40').multiplyScalar(.25+.75*day);fN=1;fF=24;}else{SC.fog.color.copy(hor);const f=W.fog||0;fN=far*((far<100?.4:far<130?.28:.16)*(1-.85*f));fF=far*(1.06-.7*f);}SC.fog.near=fN;SC.fog.far=fF;S.uTop.value.copy(un?SC.fog.color:top);S.uHor.value.copy(un?SC.fog.color:hor);S.uGlow.value.set(dusk>.2?'#ff9a50':'#ffe2b0').multiplyScalar((day*.7+dusk*.7));S.uStar.value=(1-day);S.uCov.value=cov;
  const night=el<-.02;const ld=night?v.clone().negate():v;const I=night?.55*(1-cov*.7)*ss1(.02,.2,-el):3.5*ss1(-.02,.25,el)*(1-cov*.78);SUN.intensity=I*(1-cov*0);SUN.color.set(night?'#9ab8ff':dusk>.3?'#ffb070':'#fff0d8');U.uSunC.value.copy(SUN.color).multiplyScalar(I);HEMI.intensity=1.5+1.45*day*(1-cov*.3)+W.flash*2;HEMI.color.set(night?'#5a78c0':'#c6d9ff');HEMI.groundColor.set(night?'#1c2030':'#8a7a5a');U.uMin.value=.11;
  /* Schattenkamera auf Raster einrasten */
  const cp=CAM.position,tx=gfx().sh>1500?104/gfx().sh*4:76/1024*4;const sx=Math.round(cp.x/tx)*tx,sy=Math.round(cp.y/tx)*tx,sz=Math.round(cp.z/tx)*tx;SUN.target.position.set(sx,sy,sz);SUN.position.set(sx+ld.x*110,sy+Math.max(.12,ld.y)*110,sz+ld.z*110);SUN.target.updateMatrixWorld();
  shT-=dt;if(shT<=0){shT=TOUCH?.12:.05;R.shadowMap.needsUpdate=true;}
  const wu=WATM.uniforms;wu.uSky.value.copy(SC.fog.color);wu.uTop.value.copy(top);wu.uSun.value.copy(v);wu.uDay.value=day;wu.uFog.value.set(fN,fF);
  const cl=CLOUDM.uniforms;cl.uL.value.set('#ffffff').multiplyScalar(.12+1.25*day).lerp(COL('#ffb488').multiplyScalar(1.1),dusk*.45);cl.uD.value.copy(hor).lerp(COL('#c8d4ea').multiplyScalar(day*.9+.1),.55);if(cov>.3){cl.uL.value.lerp(COL('#8d959f').multiplyScalar(g),cov*.8);}cl.uSun.value.copy(v);cl.uA.value=un?0:.94;
  if(cloudG){const o=W.t*1.4;const wr=(p,d)=>{const q=(d-p)%CLW;return p+((q+CLW)%CLW);};cloudG.position.x=wr(cp.x,o)-0;cloudG.position.z=wr(cp.z,0);cloudG.position.y=128;}
  /* Farben der Pflanzen */
  const y=W.yearPos();/* 0..4 */const T1=U.uTint.value,T2=U.uTint2.value;const sp=wrapD(y,.5),su=wrapD(y,1.5),au=wrapD(y,2.5),wi=wrapD(y,3.5);const mx=(i,cs)=>{const c=T1[i].setRGB(0,0,0);[sp,su,au,wi].forEach((w,j)=>{const k=COL(cs[j]);c.r+=k.r*w;c.g+=k.g*w;c.b+=k.b*w;});};
  mx(1,['#86c23a','#7cb034','#a8a040','#8f9258']);mx(2,['#a4d844','#8cc838','#a89030','#8a6e3e']);mx(3,['#7d9a56','#728f50','#748c50','#66804e']);mx(4,['#6cb83a','#62ae32','#62ae32','#5aa030']);mx(5,['#a8dc50','#96cc3e','#c8b040','#94804a']);T1[9].copy(T1[1]);for(let i=1;i<10;i++)T2[i].copy(T1[i]);T2[1].set('#b8b04a');T2[2].set('#7fae34');T2[4].set('#5cae2c');U.uAut.value=ss1(1.95,2.45,y)*(1-ss1(3.3,3.8,y))*.95;
  U.uSnow.value=72+(W.snowCov||0)*88;U.uWet.value+=((W.rain>0?1:0)-U.uWet.value)*Math.min(1,dt*.3);U.uWind.value=.8+cov*.9+(W.storm?1:0);}
let shT=0;const ss1=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x);};const wrapD=(y,c)=>{let d=Math.abs(y-c);d=Math.min(d,4-d);return Math.max(0,1-d);};
