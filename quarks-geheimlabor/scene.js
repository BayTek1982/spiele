/* 3D-Labor in HD. Oberflächen sind Fotos (tex/), das Licht ist in Blender vorberechnet (light_*.webp, lab.bin).
   Stellt window.Lab bereit; die Rätsel stehen in index.html. */
window.makeLab=async(canvas,onPick,onSub,opt={})=>{
const T=THREE,QV=window.QV||'',PI=Math.PI,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if('legacyMode' in T.ColorManagement)T.ColorManagement.legacyMode=false;
const R=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});window.VRHOOK&&VRHOOK(R,T);
R.toneMapping=T.NoToneMapping;R.physicallyCorrectLights=true;
const RB={4:[12.04,18.04,-11.2,-5.6],5:[18.28,24.28,-11.2,-5.6],6:[18.28,24.28,-17.04,-11.44],7:[12.04,18.04,-17.04,-11.44],8:[5.8,11.8,-17.04,-11.44],9:[0,6,30,35.6],10:[6.24,12.24,30,35.6],11:[12.48,18.48,30,35.6],12:[12.48,18.48,24.16,29.76],13:[6.24,12.24,24.16,29.76]},LMX={},mixN={},ENV={};
const sc=new T.Scene();sc.background=new T.Color('#05080a');
const cam=new T.PerspectiveCamera(55,1,.05,40);cam.rotation.order='YXZ';sc.add(cam);

/* Zufall mit festem Startwert, damit das Zimmer immer gleich aussieht */
let sd=7;const rnd=(a=1,b=0)=>{sd=(sd*16807)%2147483647;return b+(a-b)*(sd/2147483647)};

/* ---------- Laden ---------- */
const RAW=!!opt.raw,PR=await (await fetch('props.json'+QV)).json();let ld=0,lt=0;const tick=()=>opt.progress?.(ld/Math.max(lt,1));
const maxA=R.capabilities.getMaxAnisotropy();
const file=(u,col,flip=true)=>{lt++;return new Promise((ok,no)=>new T.TextureLoader().load(u+QV,t=>{if(col)t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,maxA);t.flipY=flip;t.needsUpdate=true;ld++;tick();ok(t)},undefined,()=>no(new Error('Fehlt: '+u))))};
const SETS=PR.sets,set={};const jobs=Object.keys(SETS).map(async k=>{const [c,n,r]=await Promise.all(['c','n','r'].map(q=>file(`tex/${k}_${q}.webp`,q==='c')));set[k]={c,n,r}});
const ptex={};for(const k of PR.tex)jobs.push(file(`tex/${k[0]}.webp`,k[1],false).then(t=>ptex[k[0]]=t));
let LMA=null,LMB=null,LMC=null,LMD=null,bin=null;if(!RAW){lt++;jobs.push(file('light_c.webp',0).then(t=>LMC=t),file('light_d.webp',0).then(t=>LMD=t),file('light_a.webp',0).then(t=>LMA=t),file('light_b.webp',0).then(t=>LMB=t),...[[4,'e'],[5,'f'],[6,'g'],[7,'h'],[8,'i']].map(([n,c])=>file(`light_${c}.webp`,0).then(t=>LMX[n]=t)),fetch('lab.json'+QV).then(r=>r.json()).then(j=>{const t=atob(j.data),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);bin=u.buffer;ld++;tick()}));for(let n=9;n<14;n++){const c=document.createElement('canvas');c.width=c.height=2;const g=c.getContext('2d');g.fillStyle='#555';g.fillRect(0,0,2,2);const t=new T.Texture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;LMX[n]=t}}
else jobs.push(fetch('props.bin').then(r=>r.arrayBuffer()).then(b=>bin=b));
await Promise.all(jobs);const jobs2=[];
const uMix={value:new T.Vector2(1,1)},uEnv={value:1},one={value:1},mix2={value:new T.Vector2(PR.mix[2]??1,0)},mix3={value:new T.Vector2(1,0)};for(let n=4;n<14;n++)mixN[n]={value:new T.Vector2(PR.mix[n]??1,0)};
const RLP={4:[[-1.5,-.2],[1.5,-.2]],5:[[-1.2,.2],[1.4,.2]],6:[[-1.3,.9],[1.2,-1.3]],7:[[-1.3,.4],[1.4,.4]],8:[[-1.4,.9],[1.3,-.9]],9:[[-1.4,.5],[1.4,-.9]],10:[[-1.3,-.5],[1.3,-.5]],11:[[-.55,-1.3],[1.2,1.5]],12:[[-1.6,1.2],[1.9,1.2]],13:[[-1.2,.8],[1.4,.8]]},fx=v=>v.toFixed(3),rbx=n=>{const b=RB[n],x=(b[0]+b[1])/2,z=(b[2]+b[3])/2,l=RLP[n];return [`${fx(b[1])},3.2,${fx(b[3])}`,`${fx(b[0])},0.,${fx(b[2])}`,`${fx(x)},1.5,${fx(z)}`,`${fx(x+l[0][0])},${n===8?'1.4':'3.0'},${fx(z+l[0][1])}`,`${fx(x+l[1][0])},3.0,${fx(z+l[1][1])}`]};
const swT={value:0},SWC='vec3(-1.1,-6.9,.36),vec3(.42,-8.72,.3),vec3(-3.,-.35,.27)';
const pOn={value:1},mir={t:{value:null},m:{value:new T.Matrix4()},on:{value:0}};
/* Vorberechnetes Licht + Spiegelung des echten Raums in jedes Material einbauen */
const patch=m=>{if(RAW||m.userData.p)return m;m.userData.p=1;const rn=m.userData.room||1,r2=rn>1,lm=rn>3?LMX[rn]:[0,LMA,LMC,LMD][rn];m.lightMap=lm;m.customProgramCacheKey=()=>'r'+rn+(m.userData.mir?'m':'')+(m.userData.sway||'')+'p'+(m.userData.pom||0)+'f'+(m.userData.fur??'')+(m.userData.fix?'x':'');const bx=rn>3?rbx(rn):rn===3?['11.74,3.2,-5.6','5.74,0.,-11.2','8.74,1.5,-8.4','8.8,2.23,-8.4','8.8,2.2,-8.4']:r2?['5.5,3.2,-3.2','-1.5,0.,-9.2','2.,1.5,-6.2','2.6,2.23,-5.6','2.,1.9,-9.4']:['3.5,3.2,4.','-3.5,0.,-3.','0.,1.5,.5','0.,2.23,.1','-3.6,1.9,1.1'];m.onBeforeCompile=q=>{if(m.userData.sway){q.uniforms.swT=swT;q.vertexShader='uniform float swT;\n'+q.vertexShader.replace('#include <begin_vertex>',m.userData.sway===2?`#include <begin_vertex>
 transformed.x+=max(0.,3.2-transformed.y)*.014*sin(swT*.85);transformed.z+=max(0.,3.2-transformed.y)*.009*sin(swT*.67+1.);`:`#include <begin_vertex>
 {vec3 C[3]=vec3[3](${SWC}),c=C[0];for(int i=1;i<3;i++)if(distance(transformed.xz,C[i].xy)<distance(transformed.xz,c.xy))c=C[i];float r=min(distance(transformed.xz,c.xy),.45),h=max(0.,transformed.y-c.z),a=smoothstep(.02,.6,h+r*.7),p=dot(transformed,vec3(3.1,2.3,3.7)),g=.55+.45*sin(swT*.23+c.x);transformed+=a*g*vec3(.005*sin(swT*.8+p*.12)+.0015*sin(swT*1.7+p*.9),.002*r*sin(swT*1.05+p*.15),.004*sin(swT*.62+p*.1+1.)+.0015*sin(swT*1.5+p*.8));}`)}q.uniforms.lmB={value:r2?lm:LMB};if(m.userData.mir){q.uniforms.mirT=mir.t;q.uniforms.mirM=mir.m;q.uniforms.mirOn=mir.on}q.uniforms.uMix=rn>3?mixN[rn]:[0,uMix,mix2,mix3][rn];q.uniforms.uEnv=r2?one:uEnv;
 q.fragmentShader=q.fragmentShader.replace('#include <envmap_physical_pars_fragment>',T.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );',`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
  { vec3 wp=cameraPosition-inverseTransformDirection(vViewPosition,viewMatrix),a=(vec3(${bx[0]})-wp)/reflectVec,b=(vec3(${bx[1]})-wp)/reflectVec,m=max(a,b);float d=max(min(min(m.x,m.y),m.z),.05);reflectVec=normalize(mix(wp+reflectVec*d-vec3(${bx[2]}),reflectVec,roughness*roughness*.6)); }`))
 .replace('#include <lights_fragment_maps>',`{
  vec3 a=texture2D(lightMap,vUv2).rgb,b=texture2D(lmB,vUv2).rgb;a=a*a*a*${PR.range[rn<2?0:rn].toFixed(3)}*uMix.x;b=b*b*b*${PR.range[1].toFixed(3)}*uMix.y;
  vec3 wp=cameraPosition-inverseTransformDirection(vViewPosition,viewMatrix);
  ${m.userData.fix?'a=vec3(.3,.3,.29)*mix(.45,1.,smoothstep(11.68,12.05,wp.x));b=vec3(0.);':''}
  vec3 La=normalize((viewMatrix*vec4(vec3(${bx[3]})-wp,0.)).xyz),Lb=normalize((viewMatrix*vec4(vec3(${bx[4]})-wp,0.)).xyz);
  float ra=(.45+max(dot(normal,La),0.))/(.45+max(dot(geometryNormal,La),0.)),rb=(.45+max(dot(normal,Lb),0.))/(.45+max(dot(geometryNormal,Lb),0.));
  vec3 E=a*ra+b*rb;irradiance+=E*PI;
  float so=clamp(dot(E,vec3(.3,.55,.15))*uEnv*3.2,0.,1.);so=mix(so,1.,.12);
  #ifdef USE_ENVMAP
  radiance+=getIBLRadiance(geometry.viewDir,geometry.normal,material.roughness)*so;
  #ifdef USE_CLEARCOAT
  clearcoatRadiance+=getIBLRadiance(geometry.viewDir,geometry.clearcoatNormal,material.clearcoatRoughness)*so;
  #endif
  #endif
  ${m.userData.mir?`if(mirOn>0.){vec4 q=mirM*vec4(wp,1.);vec3 wn=inverseTransformDirection(normal,viewMatrix);vec2 p=q.xy/q.w+wn.xz*.05*vec2(1.,1.);float r=material.roughness,l=r*4.6;vec2 o=vec2(.0022,.0034)*(1.+r*7.);vec3 z=textureLod(mirT,p,l).rgb*2.+textureLod(mirT,p+o,l).rgb+textureLod(mirT,p-o,l).rgb+textureLod(mirT,p+vec2(o.x,-o.y),l).rgb+textureLod(mirT,p+vec2(-o.x,o.y),l).rgb;radiance=mix(radiance,min(z/6.,vec3(20.))*2.9,mirOn);}`:''}
 }`).replace('void main() {',(m.userData.mir?'uniform sampler2D mirT;uniform mat4 mirM;uniform float mirOn;':'')+'uniform sampler2D lmB;uniform vec2 uMix;uniform float uEnv;\nvoid main() {');
 const D=m.userData.pom,fu=m.userData.fur;
 if(D)q.uniforms.pOn=pOn;if(D)q.fragmentShader=q.fragmentShader.replace('void main() {',`uniform float pOn;vec2 pUv,pg0,pg1;float pH=1.;
#define vUv pUv
void main() {`).replace('#include <map_fragment>',`{vec4 a=textureGrad(map,pUv,pg0,pg1);a.rgb*=mix(.62,1.08,pH);diffuseColor*=a;}`).replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
#undef vUv
 pUv=vUv;pg0=dFdx(vUv);pg1=dFdy(vUv);{vec3 P=-vViewPosition,q0=dFdx(P),q1=dFdy(P);float dt=pg0.x*pg1.y-pg1.x*pg0.y,ds=length(vViewPosition);
 if(pOn>.5&&abs(dt)>1e-16&&ds<6.5){vec3 a=(q0*pg1.y-q1*pg0.y)/dt,b=(q1*pg0.x-q0*pg1.x)/dt,V=normalize(vViewPosition),n=normalize(cross(q0,q1));float nv=max(abs(dot(V,n)),.2);vec2 st=-vec2(dot(V,a)/dot(a,a),dot(V,b)/dot(b,b))/nv*${D.toFixed(4)}*smoothstep(6.5,3.5,ds);
  float lo=log2(max(max(length(pg0),length(pg1))*700.,1.)),l=0.,pv=0.,hd=0.,N=floor(mix(12.,5.,nv)),S=1./N;for(int i=0;i<13;i++){hd=1.-textureLod(roughnessMap,vUv+st*l,lo).r;if(hd<=l)break;pv=hd-l;l+=S;}
  float k=pv/(pv+max(l-hd,0.)+1e-4);l=max(l-S+S*k,0.);pUv=vUv+st*l;pH=1.-l;}}
#define vUv pUv`);
 if(fu!==undefined)q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {vec2 c=vUv*760.;float fw=max(length(dFdx(c)),length(dFdy(c)));if(fw>1.1)discard;c+=vec2(sin(c.y*.21),cos(c.x*.19))*.5*${fu.toFixed(3)};vec2 i=floor(c);float r=fract(sin(dot(i,vec2(12.98,78.23)))*43758.5),l=length(fract(c)-.5);if(r<${fu.toFixed(3)}*.9||l>.66-.34*${fu.toFixed(3)}||fw>.5+r*.6)discard;diffuseColor.rgb*=${(.72+fu*.5).toFixed(3)}*(.82+.36*fract(r*7.3));}`)};return m};
/* ---------- Texturen ---------- */
const ct=(w,h,fn,rep=1,col=1)=>{const Q=w*h<7e5?2:1,c=document.createElement('canvas');c.width=w*Q;c.height=h*Q;const g=c.getContext('2d');g.scale(Q,Q);fn(g,w,h);const t=new T.CanvasTexture(c);if(col)t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.anisotropy=8;t.redraw=()=>{fn(g,w,h);t.needsUpdate=true};return t};
const grain=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=rnd()>.5?`rgba(255,255,255,${rnd(a)})`:`rgba(0,0,0,${rnd(a)})`;g.fillRect(rnd(w),rnd(h),rnd(2.5,1),rnd(2.5,1))}};
const blot=(g,w,h,n,c,a)=>{for(let i=0;i<n;i++){const x=rnd(w),y=rnd(h),r=rnd(w*.25,w*.04),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${rnd(a)})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;for(const ox of [-w,0,w])for(const oy of [-h,0,h]){if(x+ox+r<0||x+ox-r>w||y+oy+r<0||y+oy-r>h)continue;g.save();g.translate(ox,oy);g.fillRect(x-r,y-r,2*r,2*r);g.restore()}}};
const paint=c=>ct(512,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);blot(g,w,h,40,'0,0,0',.07);blot(g,w,h,24,'255,255,255',.05);for(let i=0;i<55;i++){g.strokeStyle=`rgba(${rnd()>.5?'20,16,14':'235,225,210'},${rnd(.3)})`;g.lineWidth=rnd(1.6,.4);const x=rnd(w),y=rnd(h);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(40,-40),y+rnd(40,-40));g.stroke()}grain(g,w,h,9000,.05)});
const scr=ct(512,512,(g,w,h)=>{g.fillStyle='#777';g.fillRect(0,0,w,h);blot(g,w,h,60,'255,255,255',.4);blot(g,w,h,60,'0,0,0',.35);grain(g,w,h,16000,.15)},1,0);
/* ---------- Materialien ---------- */
const M=o=>patch(new T.MeshStandardMaterial(o)),PM=o=>patch(new T.MeshPhysicalMaterial(o));
/* Foto-Material: Set, Farbton, Kachelgröße in m, gedreht?, Relief */
const F=(k,color,size,rot=0,nz=1,rough=1,ex={})=>{const a=set[k],f=t=>{t=t.clone();t.repeat.set(1/size,1/size);t.rotation=rot?PI/2:0;t.needsUpdate=true;return t};const m=M({map:f(a.c),normalMap:f(a.n),roughnessMap:f(a.r),color:Array.isArray(color)?new T.Color(...color):color,normalScale:new T.Vector2(nz,nz),roughness:rough,metalness:0,...ex});const d={stone:.05,brick:.02}[k];if(d)m.userData.pom=d;return m};
const SE=PR.sets,w1=F('wood1',SE.wood1[0],SE.wood1[1],SE.wood1[2]),w2=F('wood2',SE.wood2[0],SE.wood2[1],SE.wood2[2]),w3=F('wood3',SE.wood3[0],SE.wood3[1],SE.wood3[2]);
const steel=M({color:'#b3babd',metalness:1,roughness:.24,roughnessMap:scr}),dark=M({color:'#2a2e31',metalness:.85,roughness:.5,roughnessMap:scr}),brass=M({color:'#d3a34c',metalness:1,roughness:.22,roughnessMap:scr}),copper=M({color:'#c4704a',metalness:1,roughness:.26,roughnessMap:scr}),rubber=M({color:'#17191a',roughness:.85}),
 shell=PM({map:ct(1024,1024,(g,w,h)=>{g.fillStyle='#c8c4b4';g.fillRect(0,0,w,h);blot(g,w,h,60,'92,78,56',.17);blot(g,w,h,30,'245,242,232',.2);for(let i=0;i<150;i++){g.strokeStyle=`rgba(${rnd()>.35?'70,64,56':'240,238,228'},${rnd(.45,.08)})`;g.lineWidth=rnd(1.8,.4);const x=rnd(w),y=rnd(h),a=rnd(6.3),l=rnd(46,6);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}for(let i=0;i<60;i++){g.fillStyle=`rgba(66,60,54,${rnd(.7,.3)})`;g.beginPath();g.ellipse(rnd(w),rnd(h),rnd(6,1),rnd(4,1),rnd(3),0,7);g.fill()}grain(g,w,h,9000,.06)}),metalness:.05,roughness:.55,roughnessMap:scr,clearcoat:.45,clearcoatRoughness:.2}),red=PM({map:paint('#7f1d17'),metalness:.3,roughness:.5,roughnessMap:scr,clearcoat:.7,clearcoatRoughness:.12}),cream=M({color:'#e6dcc0',roughness:.45});
const glass=new T.MeshPhysicalMaterial({color:'#dff3f0',transparent:true,opacity:.24,roughness:.02,clearcoat:1,side:T.DoubleSide,depthWrite:false});
const fluid=c=>M({color:c,roughness:.12,emissive:c,emissiveIntensity:.12});

/* ---------- Bausteine ---------- */
const rbg=(w,h,d,r=.008,sw=0,s=r>.02?2:1)=>{r=Math.min(r,w/2.01,h/2.01,d/2.01);const n=2*s+1,g=new T.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,per=(n+1)**2,v=new T.Vector3(),f=(q,L)=>{const i=Math.round((q+.5)*n);return i<=s?[-(1-i/s),-(L/2-r)]:[(i-s-1)/s,L/2-r]};
 for(let i=0;i<p.count;i++){const a=f(p.getX(i),w),b=f(p.getY(i),h),c=f(p.getZ(i),d);v.set(a[0],b[0],c[0]).normalize();N.setXYZ(i,v.x,v.y,v.z);const x=a[1]+v.x*r,y=b[1]+v.y*r,z=c[1]+v.z*r;p.setXYZ(i,x,y,z);const k=i/per|0;let u=k<2?z:x,vv=k===2||k===3?z:y;if(sw)[u,vv]=[vv,u];U.setXY(i,u+w*3.1,vv+h*1.7)}return g};
const mesh=(g,m,x=0,y=0,z=0,p=sc)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const box=(p,m,w,h,d,x,y,z,r,sw,s)=>mesh(rbg(w,h,d,r,sw,s),m,x,y,z,p);
const cyl=(p,m,r1,r2,h,x,y,z,seg=28)=>mesh(new T.CylinderGeometry(r1,r2,h,seg),m,x,y,z,p);
const sph=(p,m,r,x,y,z)=>mesh(new T.SphereGeometry(r,28,20),m,x,y,z,p);
const lathe=(p,m,pts,x,y,z)=>mesh(new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),36),m,x,y,z,p);
const tube=(p,m,pts,r,seg=40)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),seg,r,10),m,0,0,0,p);
const grp=(x=0,y=0,z=0,p=sc,ry=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
const plane=(p,m,w,h,x,y,z)=>{const o=mesh(new T.PlaneGeometry(w,h),m,x,y,z,p);return o};
const blob=()=>{};
/* Modelle (CC0, Poly Haven) */
const prop=(id,x,y,z,ry=0,sc1=1,only)=>{const g=grp(x,y,z,sc,ry);g.scale.setScalar(sc1);PR.models[id].forEach((q,i)=>{if(only&&!only.includes(i))return;let ge;if(RAW){const f=(k,n)=>new T.BufferAttribute(new Float32Array(bin,q[k][0],q[k][1]),n);ge=new T.BufferGeometry();ge.setAttribute('position',f('pos',3));ge.setAttribute('normal',f('nor',3));ge.setAttribute('uv',f('uv',2));ge.setIndex(new T.BufferAttribute(new Uint32Array(bin,q.idx[0],q.idx[1]),1))}else{ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));ge.setAttribute('normal',new T.BufferAttribute(new Float32Array(9),3));ge.setAttribute('uv',new T.BufferAttribute(new Float32Array(6),2))}
 let m=pm[q.mk];if(!m){const o={color:new T.Color(...q.color.slice(0,3)),map:ptex[q.tmap]||null,normalMap:ptex[q.tnor]||null,roughnessMap:ptex[q.trm]||null,metalnessMap:ptex[q.trm]||null,roughness:q.rough,metalness:q.metal,side:q.ds||q.alpha!=='OPAQUE'?T.DoubleSide:T.FrontSide};if(q.normalScaleY)o.normalScale=new T.Vector2(1,-1);m=pm[q.mk]=q.alpha==='BLEND'||/lamp_glass/.test(q.mk)?glass:M(q.alpha==='MASK'?{...o,alphaTest:.45}:o);if(/_leaves$/.test(q.mk))m.userData.sway=1;else if(/industrial_lamp$/.test(q.mk))m.userData.sway=2}
 mesh(ge,m,0,0,0,g)});if(/pendant/.test(id))PEN.push([g,x,z]);return g},pm={},PEN=[];
const flames=[],flame=(p,x,y,z)=>{const m=new T.MeshBasicMaterial({color:new T.Color(9,4.6,1.4)}),o=mesh(new T.LatheGeometry([[0,0],[.0045,.004],[.0065,.012],[.005,.024],[.0022,.036],[0,.044]].map(a=>new T.Vector2(...a)),16),m,x,y,z,p);flames.push(o);return o};
const MORSE={A:'.-',D:'-..',E:'.',I:'..',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',R:'.-.',S:'...',T:'-',U:'..-'};
const crys=(p,c,sc2=1,rm=3)=>{const o=grp(0,0,0,p),m=new T.MeshPhysicalMaterial({color:c,roughness:.05,metalness:.1,clearcoat:1,emissive:c,emissiveIntensity:.55,transparent:true,opacity:.93,flatShading:true});m.userData.room=rm;const a=new T.Mesh(new T.CylinderGeometry(.045*sc2,.06*sc2,.1*sc2,6),m),b=new T.Mesh(new T.ConeGeometry(.045*sc2,.075*sc2,6),m),d=new T.Mesh(new T.ConeGeometry(.06*sc2,.06*sc2,6),m);b.position.y=.0875*sc2;d.position.y=-.08*sc2;d.rotation.x=PI;o.add(a,b,d);o.m=m;return o};
const numT=t=>new T.MeshBasicMaterial({map:ct(320,200,(g,w,h)=>{g.clearRect(0,0,w,h);g.shadowColor='#ffb52e';g.shadowBlur=22;g.fillStyle='#ffe9a8';g.font='800 130px Nunito,Arial,"Segoe UI Symbol"';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<2;i++)g.fillText(t,w/2,h/2+6)},0),transparent:true,depthWrite:false,color:new T.Color(1.8,1.8,1.8)});
/* ---------- Blick nach draußen: echte Rundum-Fotos (170° breit, -45° bis +62°), auf Boden und Ferne gelegt, damit sie sich beim Gehen richtig verschieben ---------- */
const OUT={};for(const k of ['dusk','night','dawn'])if(!RAW)jobs2.push(file(`out_${k}.webp`,1).then(t=>{t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.needsUpdate=true;OUT[k]=t}));await Promise.all(jobs2);
const view=(()=>{const sd0=sd;
 const smear=ct(512,512,(g,w,h)=>{g.fillStyle='#b9c2cf';g.fillRect(0,0,w,h);blot(g,w,h,70,'255,255,255',.3);blot(g,w,h,60,'90,105,130',.22);grain(g,w,h,20000,.12)});
 const drops=ct(1024,1024,(g,w,h)=>{g.fillStyle='rgb(128,128,0)';g.fillRect(0,0,w,h);const drop=(x,y,r,k)=>{const n=24;for(let i=n;i>0;i--){const q=r*i/n;for(let j=0;j<16;j++){const a=j*PI/8;g.fillStyle=`rgb(${128+Math.cos(a+PI/16)*120*i/n|0},${128-Math.sin(a+PI/16)*120*i/n|0},255)`;g.beginPath();g.moveTo(x,y);g.ellipse(x,y,q,q*k,0,a,a+PI/8+.05);g.fill()}}};for(let i=0;i<210;i++)drop(rnd(w),rnd(h),1.2+rnd()**4*5.5,rnd(1.35,1))},0,0);
 const all=[],blank=new T.CubeTexture();sd=sd0;
 const make=(kind,N,U,o)=>{const u={pa:{value:OUT[kind]||blank},sn:{value:smear},dr:{value:drops},cube:{value:blank},N:{value:new T.Vector3(...N)},U:{value:new T.Vector3(...U)},yg:{value:o.yg??-.7},fog:{value:new T.Color(...o.fog)},C:{value:new T.Vector3(...o.eye)},wn:{value:new T.Vector2(...o.win)},k:{value:1},rk:{value:0},gl:{value:o.glass??1},dp:{value:o.drops??0},sun:{value:o.sun||0},tm:{value:0},ex:{value:o.ex??1},b0:{value:new T.Vector3(...o.box[0])},b1:{value:new T.Vector3(...o.box[1])},cc:{value:new T.Vector3(...o.box[2])},ps:{value:o.shift||0}};
  const m=new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec3 w;varying vec2 v;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`varying vec3 w;varying vec2 v;uniform sampler2D pa,sn,dr;uniform samplerCube cube;uniform vec3 N,U,fog,C,b0,b1,cc;uniform vec2 wn;uniform float yg,k,rk,gl,dp,ex,ps,sun,tm;
  float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
  float flake(vec2 p,float s,float f){p*=s;p.y+=tm*s*f;p.x+=sin(tm*.6+floor(p.y)*1.7)*.18;vec2 i=floor(p),q=fract(p)-.5;float r=hs(i);if(r<.62)return 0.;q-=(vec2(hs(i+3.1),hs(i+7.7))-.5)*.7;return smoothstep(.05,.012,length(q))*(.5+r*.5);}
  vec3 warm=vec3(1.,.56,.22);
  void main(){vec3 d=normalize(w-cameraPosition),d0=d;vec3 dt=texture2D(dr,v).rgb;float dm=dt.b*dp;vec2 dn2=(dt.rg-.502)*2.;d=normalize(d-(U*dn2.x+vec3(0.,1.,0.)*dn2.y)*.55*dm);
   float dn=max(dot(d,N),.03);
   /* Kugel mit 26 m Radius um den Fotografen, darunter der Boden */
   vec3 o=w-C;float b=dot(o,d),t=-b+sqrt(max(b*b-dot(o,o)+676.,0.)),gd=0.;if(d.y<-.0005){float tg=(yg-w.y)/d.y;if(tg<t){t=tg;gd=1.;}}
   vec3 p=normalize(o+d*t);float az=atan(dot(p,U),max(dot(p,N),.0001))+ps,el=asin(clamp(p.y,-1.,1.));vec2 q=vec2(az/2.96706+.5,(el+.785398)/1.867502);
   vec3 c=texture2D(pa,q).rgb*ex;
   if(gd>0.){vec3 h=w+d*t;vec2 g=vec2(dot(h,U),dot(h-w,N));c*=1.+warm*2.6*exp(-g.y*.5)*exp(-pow(abs(g.x-wn.x)/(1.+g.y*.5),2.)*1.2)*k*gl;}
   {float f=0.;for(int i=0;i<3;i++){float D=i==0?1.6:i==1?3.4:7.;vec3 h=w+d*(D/dn);f+=flake(vec2(dot(h,U),h.y)+float(i)*3.7,i==0?2.6:i==1?2.2:1.7,.42);}c+=f*(fog*.9+warm*.1+sun*.35)*.8;}
   if(sun>0.){vec3 sd=normalize(N+U*tan(.035-ps)+vec3(0.,.15,0.));float a=max(dot(p,sd),0.);c+=vec3(1.,.72,.42)*(pow(a,1400.)*9.+pow(a,70.)*.55+pow(a,9.)*.16)*sun;}
   c*=k;
   if(gl>0.){vec3 n=-N,r=reflect(d0,n);r-=(U*dn2.x+vec3(0.,1.,0.)*dn2.y)*.5*dm;vec3 a=(b1-w)/r,b=(b0-w)/r,m=max(a,b);float f=max(min(min(m.x,m.y),m.z),.05);vec3 q=w+r*f-cc;float co=clamp(dot(-d0,n),0.,1.),F=.04+.96*pow(1.-co,5.);vec3 rf=min(textureLod(cube,q,0.).rgb,vec3(30.))+min(textureLod(cube,q+r*.05+U*.07+vec3(0.,.035,0.),1.).rgb,vec3(30.))*.7;c=c*(1.-F*1.6)+rf*F*1.35*rk;
    /* Schlieren und Rand */vec2 e=min(v,1.-v);float du2=texture2D(sn,v*1.7).r*.55+.2;c+=(fog*.35*k+vec3(.05,.035,.02)*rk)*du2*(.04+.3*exp(-min(e.x,e.y)*16.));c*=1.-.25*dm*(1.-dn2.y);}
   gl_FragColor=vec4(c,1.);}`});m.userData.w=o.r;all.push(m);return m};
 return {make,all}})();
const hits=[],subs=[];
const hit=(id,p,w,h,d,x,y,z,sub)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial());o.position.set(x,y,z);o.visible=false;o.userData={id,sub};p.add(o);(sub?subs:hits).push(o)};

/* ---------- Raum: x -3.5..3.5, z -3..4, Höhe 3.2 ---------- */
const X=3.5,H=3.2,Z0=-3,Z1=4,SH=[.06,.58,1.09,1.6];
{const wall=F('plaster',SE.plaster[0],SE.plaster[1],0,SE.plaster[3]),wp=(p,w,h,x,y)=>{const g=new T.PlaneGeometry(w,h),u=g.attributes.uv,q=g.attributes.position,o=rnd(3);for(let i=0;i<4;i++)u.setXY(i,q.getX(i)+x+o,q.getY(i)+y);return mesh(g,wall,x,y,0,p)};
 const flat=(m,y,r)=>{const g=new T.PlaneGeometry(7,7),u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<4;i++)u.setXY(i,q.getX(i)+3.5,q.getY(i)+3.5);const o=mesh(g,m,0,y,.5);o.rotation.x=r;return o};
 const fm=F('floor',SE.floor[0],SE.floor[1],SE.floor[2],SE.floor[3],.46);fm.userData.mir=1;flat(fm,0,-PI/2);flat(F('ceil',SE.ceil[0],SE.ceil[1],SE.ceil[2],1),H,PI/2);
 for(let i=0;i<4;i++)box(sc,w2,7,.2,.2,0,H-.1,-2.2+i*1.75,.015,1);
 const N=[[0,Z0,0,7],[0,Z1,PI,7],[-X,.5,PI/2,7],[X,.5,-PI/2,7]];
 for(const [x,z,r,w] of N){const g=grp(x,0,z,sc,r);if(z===Z0){wp(g,5,H,-1,H/2);wp(g,1.04,H,2.98,H/2);wp(g,.96,H-2.18,1.98,2.18+(H-2.18)/2)}else wp(g,w,H,0,H/2);
  const nd=z===Z0,seg=nd?[[-1.02,4.96],[3,1]]:[[0,w]];for(const [c,l] of seg){box(g,w2,l,.16,.04,c,.08,.02,.008,1);box(g,w2,l,.07,.06,c,1.0,.03,.012,1)}
  for(const [c,l] of seg)box(g,w2,l,1,.01,c,.5,.004,.002);for(let i=0;i<14;i++)if(!nd||i<10||i>11)box(g,w2,w/14-.012,.86,.024,-w/2+(i+.5)*w/14,.55,.01,.006);
  box(g,w2,w,.09,.07,0,H-.045,.035,.02,1)}
 for(const s of [-1,1])for(const z of [Z0+.05,Z1-.05])box(sc,w2,.14,H,.14,s*(X-.05),H/2,z,.02)}
/* Rohre an der Decke */
tube(sc,copper,[[-3.4,2.86,-2.85],[1.1,2.86,-2.85],[1.18,2.8,-2.85],[1.18,2.5,-2.85],[1.18,1.72,-2.9]],.028,90);
tube(sc,steel,[[3.38,2.75,-2.8],[3.38,2.75,3.8]],.05,20);for(let i=0;i<4;i++){const q=cyl(sc,dark,.068,.068,.06,3.38,2.75,-2+i*1.7);q.rotation.x=PI/2}

/* Teppich */
{const rugN=set.wool.n.clone();rugN.repeat.set(7,7);rugN.needsUpdate=true;const t=ct(1024,1024,(g,w)=>{const c0=g.getTransform().a;g.clearRect(0,0,w,w);g.translate(512,512);const ring=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()};ring(510,'#3b1210');ring(480,'#b58b4a');ring(468,'#5e1714');ring(360,'#a87e41');ring(350,'#1f3134');ring(230,'#a87e41');ring(222,'#6d1c17');for(let i=0;i<32;i++){g.save();g.rotate(i*PI/16);g.fillStyle='#c5a05c';g.beginPath();g.ellipse(0,-414,13,34,0,0,7);g.fill();g.fillStyle='#1f3134';g.beginPath();g.ellipse(0,-414,6,20,0,0,7);g.fill();if(i%2){g.fillStyle='#96382b';g.beginPath();g.ellipse(0,-290,20,44,0,0,7);g.fill()}if(i%4==0){g.fillStyle='#c5a05c';g.beginPath();g.ellipse(0,-120,16,80,0,0,7);g.fill()}g.restore()}g.setTransform(c0,0,0,c0,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(112,98,80,.3)';g.fillRect(0,0,w,w);blot(g,w,w,40,'30,22,16',.26);blot(g,w,w,30,'190,175,150',.12);for(let i=0;i<1024;i+=3){g.fillStyle=`rgba(0,0,0,${rnd(.2)})`;g.fillRect(0,i,w,1.4)}grain(g,w,w,40000,.16);g.globalCompositeOperation='source-over'},0);
 const o=mesh(new T.CircleGeometry(1.45,96),M({map:t,normalMap:rugN,normalScale:new T.Vector2(1.6,1.6),roughness:1}),.1,.013,-.9);o.material.userData.rug=1;o.rotation.set(-PI/2,0,.2);mesh(new T.CylinderGeometry(1.45,1.452,.013,96,1,true),M({color:'#3b1210',roughness:1}),.1,.0065,-.9)}

/* ---------- Tisch mit Schublade ---------- */
const drawer=grp(-2.15,.62,-2.19);
{const g=grp(-2.15,0,-2.55);box(g,w3,1.75,.05,.78,0,.8,0,.012,1,3);for(const x of [-.79,.79])for(const z of [-.31,.31])box(g,w1,.08,.78,.08,x,.39,z,.012);
 box(g,w1,1.6,.26,.68,0,.65,-.02,.006,1);blob(-2.15,-2.5,2.3,1.3);
 const fr=box(drawer,w3,.78,.2,.03,0,0,.02,.01,1,3);box(drawer,w2,.72,.14,.02,0,0,.033,.004,1);
 box(drawer,w2,.72,.015,.5,0,-.08,-.24,.003,1);for(const s of [-1,1])box(drawer,w2,.015,.14,.5,s*.36,-.02,-.24,.003,1);
 ['#c3261b','#1f5fc0','#e8b010'].forEach((c,i)=>{const r=cyl(drawer,brass,.036,.036,.02,(i-1)*.12,.035,.045);r.rotation.x=PI/2;const q=sph(drawer,PM({color:c,roughness:.12,clearcoat:1}),.027,(i-1)*.12,.035,.052);q.scale.z=.5});
 [0,1,2].forEach(i=>{const q=cyl(drawer,brass,.024,.024,.05,(i-1)*.056,-.045,.05,20);q.rotation.z=PI/2;});
 const bat=grp(.12,-.045,-.12,drawer);const a=cyl(bat,rubber,.035,.035,.13,0,0,0);a.rotation.z=PI/2;const b=cyl(bat,copper,.0352,.0352,.045,.045,0,0);b.rotation.z=PI/2;const c=cyl(bat,steel,.012,.012,.015,.075,0,0);c.rotation.z=PI/2;drawer.bat=bat;hit('drawer',drawer,.8,.24,.56,0,0,-.22);
 hit('drawer',sc,1.75,.85,.85,-2.15,.45,-2.5);
 /* Glasgeräte */
 const fl=(x,z,c,k=1)=>{const q=grp(x,.827,z);q.scale.setScalar(k);lathe(q,glass,[[0,0],[.075,0],[.08,.01],[.03,.13],[.026,.2],[.034,.21]],0,0,0);lathe(q,fluid(c),[[0,.004],[.072,.004],[.076,.012],[.052,.07],[0,.07]],0,0,0)};
 fl(-2.75,-2.45,'#d08a12');fl(-2.55,-2.62,'#1d8a63',1.2);
 const rk=grp(-1.62,.825,-2.5);box(rk,w1,.36,.02,.1,0,.01,0);box(rk,w1,.36,.02,.1,0,.13,0);for(const s of [-1,1])box(rk,w1,.02,.15,.1,s*.17,.075,0);['#8d2130','#2c6aa8','#6a3d8a','#4f9a34'].forEach((c,i)=>{const x=-.12+i*.08;lathe(rk,glass,[[0,0],[.012,.004],[.016,.02],[.016,.19],[.02,.195]],x,.02,0);cyl(rk,fluid(c),.013,.011,.09,x,.075,0,16)});
 /* Bankerlampe */
 const l=grp(-2.15,.825,-2.68);cyl(l,brass,.08,.095,.025,0,.012,0);cyl(l,brass,.01,.01,.34,0,.18,0);const sh=mesh(new T.CylinderGeometry(.075,.075,.3,28,1,true,PI/2,PI),PM({color:'#0f5a3a',emissive:'#0d6b42',emissiveIntensity:.5,roughness:.12,clearcoat:1,side:T.DoubleSide}),0,.35,.02,l);sh.rotation.z=PI/2;const bu=cyl(l,new T.MeshBasicMaterial({color:new T.Color('#ffd9a0').multiplyScalar(1.6)}),.016,.016,.2,0,.355,.03);bu.rotation.z=PI/2;l.bulb=bu;l.sh=sh;drawer.lamp=l;
 /* Mikroskop */
 prop('x.micro',-1.4,.825,-2.6,-.5,.95)}

/* ---------- Bücherregal ---------- */
{const g=grp(-2.15,1.82,-2.86);const w=1.12,h=1.0,d=.27;box(g,w2,w,h,.02,0,0,-.12);for(const s of [-1,1])box(g,w1,.035,h,d,s*w/2,0,0,.006);for(const y of [-.5,0,.5])box(g,w1,w+.07,.035,d+(y==.5?.05:0),0,y,0,.006,1);
 const bc={rot:'#8e1a16',blau:'#17408c',gelb:'#d19a12',grün:'#1f5c33',weiß:'#d8d0ba'};
 [['rot','blau','grün','gelb','rot','gelb','weiß'],['gelb','rot','gelb','blau','rot','grün','gelb']].forEach((row,r)=>{let x=-.5;row.forEach((c,i)=>{const bw=.125,bh=.34+((i*7+r*3)%4)*.022,y=(r?-.48:.02)+bh/2,s=ct(128,384,(g,w,h)=>{g.fillStyle=bc[c];g.fillRect(0,0,w,h);const l=g.createLinearGradient(0,0,w,0);l.addColorStop(0,'rgba(0,0,0,.5)');l.addColorStop(.35,'rgba(255,255,255,.12)');l.addColorStop(.7,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=l;g.fillRect(0,0,w,h);grain(g,w,h,5000,.12);g.fillStyle=c==='weiß'||c==='gelb'?'#4a2c08':'#f0d58c';for(const y of [26,34,92,h-40,h-32])g.fillRect(8,y,w-16,3);g.save();g.translate(w/2,h*.56);g.rotate(-PI/2);g.font='700 46px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(c,0,0);g.restore()},0);
   const cov=M({color:bc[c],roughness:.6}),b=grp(x+bw/2,y,.0,g);box(b,cov,bw-.006,bh,.2,0,0,0,.012);box(b,cream,bw-.03,bh-.02,.19,0,.004,-.004,.003);const sp=mesh(new T.CylinderGeometry(bw*.62,bw*.62,bh,20,1,true,-.92,1.84),M({map:s,bumpMap:s,bumpScale:.002,roughness:.5}),0,0,.1-bw*.3,b);b.rotation.z=(i==6?.03:0);x+=bw+.008})});
 /* Globus oben */
 const gl=grp(.3,.52,0,g);cyl(gl,w2,.07,.08,.02,0,.01,0);cyl(gl,brass,.008,.008,.06,0,.04,0);const e=ct(512,256,(g,w,h)=>{g.fillStyle='#3a6a7c';g.fillRect(0,0,w,h);g.fillStyle='#b99a5a';for(let i=0;i<26;i++){g.beginPath();g.ellipse(rnd(w),rnd(h*.85,h*.15),rnd(50,12),rnd(28,8),rnd(3),0,7);g.fill()}grain(g,w,h,6000,.1)});sph(gl,M({map:e,roughness:.4}),.1,0,.17,0);const q=mesh(new T.TorusGeometry(.115,.005,8,40),brass,0,.17,0,gl);q.rotation.y=.4;
 hit('shelf',sc,1.25,1.15,.4,-2.15,1.85,-2.8)}

/* ---------- Kuckucksuhr ---------- */
const clk={};
{const g=grp(0,2.02,-2.9);clk.g=g;box(g,w1,.5,.52,.2,0,0,0,.012,0,3);for(const s of [-1,1]){const r=box(g,w2,.44,.035,.3,s*.16,.335,.02,.008,1);r.rotation.z=-s*.72;for(let i=0;i<5;i++){const k=mesh(new T.ConeGeometry(.018,.05,8),w3,s*(.05+i*.055),.41-i*.048,.17,g);k.rotation.x=PI}}
 const tri=new T.Shape([[-.25,.25],[.25,.25],[0,.47]].map(a=>new T.Vector2(...a)));mesh(new T.ExtrudeGeometry(tri,{depth:.18,bevelEnabled:false}),w1,0,0,-.09,g);
 const f=ct(512,512,(g,w)=>{g.fillStyle='#e9dfc4';g.beginPath();g.arc(256,256,256,0,7);g.fill();blot(g,w,w,16,'120,85,40',.25);g.strokeStyle='#3a2413';g.lineWidth=6;g.beginPath();g.arc(256,256,240,0,7);g.stroke();for(let i=0;i<60;i++){g.save();g.translate(256,256);g.rotate(i*PI/30);g.fillStyle='#2b1a0d';g.fillRect(-2,-236,i%5?3:7,i%5?14:24);g.restore()}g.fillStyle='#2b1a0d';g.font='700 58px Georgia,serif';g.textAlign='center';g.textBaseline='middle';for(let i=1;i<13;i++){const a=i*PI/6;g.fillText(i,256+Math.sin(a)*178,260-Math.cos(a)*178)}},0);
 mesh(new T.CircleGeometry(.185,48),M({map:f,roughness:.5}),0,-.035,.103,g);const rim=mesh(new T.TorusGeometry(.19,.016,12,60),brass,0,-.035,.104,g);
 const hand=(l,w,z,m)=>{const p=grp(0,-.035,z,g);box(p,m,w,l,.006,0,l/2-.02,0,.002);return p};clk.h=hand(.115,.018,.116,rubber);clk.m=hand(.165,.011,.124,M({color:'#7d1a12',roughness:.4}));const k=cyl(g,brass,.013,.013,.02,0,-.035,.125);k.rotation.x=PI/2;
 clk.door=grp(-.05,.25,.105,g);box(clk.door,w3,.1,.1,.012,.05,0,0,.004);const ho=plane(g,new T.MeshBasicMaterial({color:'#050302'}),.09,.09,0,.25,.101);
 const b=clk.bird=grp(0,.24,0,g);const bl=M({color:'#2a62ad',roughness:.6});const bo=sph(b,bl,.03,0,0,0);bo.scale.set(1,1,1.35);sph(b,bl,.022,0,.03,.025);const be=mesh(new T.ConeGeometry(.007,.028,10),brass,0,.028,.056,b);be.rotation.x=PI/2;for(const s of [-1,1])sph(b,rubber,.004,s*.014,.037,.042);
 for(const [x,l] of [[-.09,.42],[.09,.33]]){cyl(g,brass,.003,.003,l,x,-.26-l/2,.02,6);const c=sph(g,w2,.028,x,-.28-l,.02);c.scale.y=1.8}
 clk.pen=grp(0,-.25,.0,g);cyl(clk.pen,brass,.004,.004,.24,0,-.12,0,8);const d=cyl(clk.pen,brass,.045,.045,.01,0,-.25,0);d.rotation.x=PI/2;
 hit('clock',sc,.7,1.35,.4,0,1.95,-2.82)}

/* ---------- Roboter ---------- */
const rob={btn:[]};
{const g=rob.g=grp(.02,0,-1.85);blob(.02,-1.85,1.15,.9);
 for(const s of [-1,1]){box(g,shell,.17,.09,.29,s*.13,.05,.03,.04,0,4);box(g,rubber,.18,.03,.3,s*.13,.016,.03,.012);cyl(g,dark,.045,.05,.17,s*.13,.17,0);for(let i=0;i<4;i++)mesh(new T.TorusGeometry(.049,.01,8,24),rubber,s*.13,.12+i*.032,0,g).rotation.x=PI/2;cyl(g,shell,.066,.058,.17,s*.13,.32,0);sph(g,steel,.06,s*.13,.42,0)}
 box(g,dark,.36,.09,.23,0,.46,0,.04,0,4);box(g,shell,.54,.46,.36,0,.73,0,.09,0,6);box(g,dark,.36,.3,.02,0,.745,.175,.03,0,4);
 for(const [x,y] of [[-.21,.92],[.21,.92],[-.21,.56],[.21,.56]]){const q=cyl(g,steel,.012,.012,.012,x,y,.18,12);q.rotation.x=PI/2}
 ['#e0281b','#1d74e8','#f2b705','#2fa83c'].forEach((c,i)=>{const x=-.075+i%2*.15,y=.815-(i>>1)*.14;const r=mesh(new T.TorusGeometry(.045,.008,10,32),steel,x,y,.188,g);const m=PM({color:c,emissive:c,emissiveIntensity:0,roughness:.2,clearcoat:1});const b=sph(g,m,.042,x,y,.184);b.scale.z=.42;rob.btn.push(m);hit(i,g,.14,.13,.1,x,y,.2,'pad')});
 cyl(g,rubber,.07,.08,.09,0,.99,0);
 const h=rob.head=grp(0,1.2,0,g);box(h,shell,.47,.34,.36,0,0,0,.12,0,8);box(h,PM({color:'#04090b',roughness:.06,clearcoat:1,metalness:.3}),.39,.22,.06,0,0,.165,.028,0,5);
 rob.eye=new T.MeshBasicMaterial({color:'#123'});rob.eyes=[-1,1].map(s=>{const e=mesh(new T.CircleGeometry(.036,32),rob.eye,s*.085,.012,.197,h);return e});rob.mouth=mesh(new T.TorusGeometry(.05,.006,8,24,PI),rob.eye,0,-.045,.197,h);rob.mouth.rotation.z=PI;
 for(const s of [-1,1]){const q=cyl(h,dark,.055,.055,.05,s*.245,0,0);q.rotation.z=PI/2;const e=cyl(h,copper,.03,.03,.02,s*.275,0,0);e.rotation.z=PI/2}
 cyl(h,steel,.007,.007,.14,0,.235,0,10);rob.ant=M({color:'#8a1a12',emissive:'#ff4020',emissiveIntensity:0,roughness:.3});sph(h,rob.ant,.024,0,.315,0);
 rob.arm=[-1,1].map(s=>{const a=grp(s*.32,.87,0,g);sph(a,steel,.075,0,0,0);mesh(new T.CapsuleGeometry(.045,.16,8,20),shell,s*.02,-.14,0,a);const e=grp(s*.025,-.26,0,a);sph(e,dark,.05,0,0,0);mesh(new T.CapsuleGeometry(.043,.14,8,20),shell,0,-.13,.02,e);cyl(e,dark,.05,.044,.04,0,-.25,.03);for(const f of [-1,0,1]){const q=mesh(new T.CapsuleGeometry(.013,.05,6,12),dark,f*.026,-.305,.035,e);q.rotation.z=f*.2}e.rotation.x=-.25;a.rotation.z=s*.12;return {a,e,s}});
 hit('robot',g,.95,1.55,.5,0,.76,0)}

/* ---------- Pflanze ---------- */
const plant={};
{const g=grp(-2.62,0,-1.3,sc,.62);plant.g=g;blob(-2.62,-1.3,1.1,1.1);
 prop('plant.floor-tall',-2.62-.04,0,-1.3-.04,0,.87,[1,2]);
 const leafT=ct(256,256,(g,w,h)=>{g.fillStyle='#3f6d2a';g.fillRect(0,0,w,h);blot(g,w,h,30,'20,50,12',.5);blot(g,w,h,20,'150,180,70',.35);g.strokeStyle='rgba(170,200,110,.35)';for(let i=0;i<14;i++){g.beginPath();g.moveTo(128,i*20);g.lineTo(0,i*20-40);g.moveTo(128,i*20);g.lineTo(256,i*20-40);g.stroke()}grain(g,w,h,5000,.1)});
 const gr=M({map:leafT,bumpMap:leafT,bumpScale:.006,roughness:.45,side:T.DoubleSide}),fl=ct(256,256,(g,w,h)=>{g.fillStyle='#9c1830';g.fillRect(0,0,w,h);blot(g,w,h,50,'50,0,12',.6);blot(g,w,h,30,'240,90,90',.4);grain(g,w,h,6000,.14)}),pk=PM({map:fl,bumpMap:scr,bumpScale:.01,roughness:.3,clearcoat:.6,side:T.DoubleSide}),tooth=M({color:'#e8e3b5',roughness:.35});
 tube(g,gr,[[0,.4,0],[-.08,.6,-.06],[-.05,.82,-.16],[0,.98,-.24]],.04);
 const trap=(p,r,op)=>{const t=grp(0,0,0,p);const jaw=s=>{const j=grp(0,0,-r*.9,t);const c=grp(0,0,r*.9,j);const o=mesh(new T.SphereGeometry(r,32,14,0,PI*2,0,PI/2),gr,0,0,0,c);o.scale.set(.92,.62*s,1);const i=mesh(new T.SphereGeometry(r*.965,32,14,0,PI*2,0,PI/2),pk,0,0,0,c);i.scale.set(.92,.6*s,1);const n=r>.15?15:9;for(let k=0;k<n;k++){const a=-1.85+3.7*k/(n-1)+(s>0?0:.1),q=mesh(new T.ConeGeometry(r*.052,r*.42,10),tooth,Math.sin(a)*r*.9,-s*r*.15,Math.cos(a)*r*.98,c);q.rotation.order='YXZ';q.rotation.y=a;q.rotation.x=s>0?PI-.25:.25}return j};const u=jaw(1),l=jaw(-1);t.jaws=[u,l];t.set=a=>{u.rotation.x=-a*.62;l.rotation.x=a*.38};t.set(op);return t};
 plant.big=grp(0,1.1,-.02,g);plant.trap=trap(plant.big,.27,1);
 for(const [x,z,y,r,ry] of [[.3,.1,.62,.09,.8],[-.3,.12,.7,.1,-.7],[.2,-.25,.86,.08,1.6]]){tube(g,gr,[[0,.4,0],[x*.5,y*.72,z*.4],[x*.95,y-.02,z*.8]],.014,20);const q=grp(x,y+.01,z,g,ry);trap(q,r,.75)}
 const lf=new T.PlaneGeometry(.17,.5,6,12);{const p=lf.attributes.position;for(let i=0;i<p.count;i++){const v=(p.getY(i)+.25)/.5,x=p.getX(i)*Math.sin(Math.min(1,v*1.02+.06)*PI)**.7;p.setXYZ(i,x,v*.42,v*v*.26-Math.abs(x)*.35)}lf.computeVertexNormals()}
 for(let i=0;i<9;i++){const q=mesh(lf,gr,0,.4,0,g);q.rotation.set(.35+rnd(.4),0,0,'YXZ');q.rotation.y=i*.7+rnd(.3);q.scale.setScalar(rnd(1.1,.75))}
 const to=plant.torch=grp(0,1.03,.12,g,1.2);const a=cyl(to,red,.026,.026,.17,0,0,0);a.rotation.z=PI/2;const b=cyl(to,steel,.04,.027,.05,-.1,0,0);b.rotation.z=PI/2;
 hit('plant',g,.8,1.45,.7,0,.74,0)}

/* ---------- Schrank ---------- */
const cab={};
{const g=cab.g=grp(X-.3,0,-1.7,sc,-PI/2);blob(X-.3,-1.7,.9,1.4);const w=1,h=1.95,d=.52;
 box(g,red,w,h,.02,0,h/2+.06,-.25);for(const s of [-1,1])box(g,red,.03,h,d,s*(w/2-.015),h/2+.06,0);for(const y of [.075,2.0])box(g,red,w,.03,d,0,y,0);for(const y of [.7,1.42])box(g,steel,w-.06,.02,d-.06,0,y,0);for(const x of [-.42,.42])for(const z of [-.2,.2])cyl(g,dark,.025,.02,.07,x,.035,z);
 cab.d=[-1,1].map(s=>{const p=grp(s*w/2,h/2+.06,.262,g);box(p,red,w/2-.006,h-.02,.024,-s*w/4,0,0,.006);box(p,red,w/2-.12,.7,.012,-s*w/4,.48,.014,.005);box(p,red,w/2-.12,.8,.012,-s*w/4,-.42,.014,.005);for(let i=0;i<5;i++)box(p,dark,.2,.012,.008,-s*w/4,.72-i*.035,.02,.003);for(const y of [-.75,0,.75])cyl(p,steel,.012,.012,.1,0,y,.012,14);if(s>0){box(p,brass,.1,.15,.02,-w/2+.06,0,.022,.01);const k=cyl(p,rubber,.012,.012,.004,-w/2+.06,.015,.034,16);k.rotation.x=PI/2;box(p,rubber,.009,.035,.004,-w/2+.06,-.01,.034,.001)}return {p,s}});
 [['rot','#c01e14'],['blau','#1b55c4'],['gelb','#e9b30c']].forEach(([n,c],i)=>{const x=-.27+i*.27,b=grp(x,1.43,.06,g);lathe(b,glass,[[0,0],[.075,0],[.08,.012],[.08,.2],[.03,.26],[.03,.32],[.036,.325]],0,0,0);lathe(b,fluid(c),[[0,.006],[.072,.006],[.075,.015],[.075,.17],[0,.17]],0,0,0);cyl(b,w3,.028,.024,.05,0,.33,0,18);const t=ct(256,128,(q,w,h)=>{q.fillStyle='#e8dcba';q.fillRect(0,0,w,h);blot(q,w,h,8,'120,80,30',.3);q.fillStyle='#2b1a0d';q.font='700 70px Georgia,serif';q.textAlign='center';q.textBaseline='middle';q.fillText(n,w/2,h/2)},0);mesh(new T.CylinderGeometry(.0815,.0815,.08,24,1,true,-.8,1.6),M({map:t,roughness:.8}),0,.09,0,b);hit(n,g,.24,.4,.2,x,1.62,.06,'bot')});
 const k=grp(0,.71,.03,g);const iron=M({color:'#23272a',metalness:.7,roughness:.55,roughnessMap:scr,bumpMap:scr,bumpScale:.006,side:T.DoubleSide});lathe(k,iron,[[0,.05],[.12,.06],[.22,.13],[.255,.23],[.235,.33],[.21,.37],[.235,.39],[.225,.4],[.195,.37],[.215,.32],[.23,.23],[0,.1]],0,0,0);for(let i=0;i<3;i++)cyl(k,iron,.02,.014,.08,Math.sin(i*2.1)*.14,.04,Math.cos(i*2.1)*.14,12);
 cab.liq=M({color:'#7aa5a2',emissive:'#7aa5a2',emissiveIntensity:.35,roughness:.1});cyl(k,cab.liq,.212,.212,.01,0,.335,0,40);cab.bub=[0,1,2,3,4].map(i=>sph(k,cab.liq,.018+i*.004,Math.sin(i*2.4)*.12,.34,Math.cos(i*2.4)*.12));
 for(let i=0;i<3;i++)box(g,w3,.24,.3-i*.05,.26,-.31+i*.31,.24-i*.025,0,.008);
 cab.light=new T.PointLight('#ffd9a8',0,3,2);cab.light.position.set(0,1.32,.4);g.add(cab.light);
 hit('cab',g,1.05,2.1,.65,0,1.03,.03)}

/* ---------- Tür, Tastenfeld, Schalter ---------- */
const door={};
{const g=grp(1.98,0,-2.96);box(g,w2,.1,2.2,.14,-.53,1.1,.02,.012);box(g,w2,.1,2.2,.14,.53,1.1,.02,.012);box(g,w2,1.16,.12,.16,0,2.24,.02,.012,1);
 const p=door.p=grp(.48,1.09,.05,g);box(p,w1,.955,2.15,.05,-.48,0,0,.008);for(const [y,h] of [[.55,.8],[-.5,1.0]]){box(p,w2,.7,h,.01,-.48,y,.026,.004);box(p,w3,.6,h-.1,.018,-.48,y,.03,.012)}
 for(const y of [-.88,.03,.97]){box(p,dark,.9,.07,.012,-.48,y,.032,.004);for(let i=0;i<6;i++)sph(p,steel,.012,-.88+i*.16,y,.04)}
 cyl(p,brass,.035,.035,.012,-.87,-.07,.04).rotation.x=PI/2;const n=cyl(p,brass,.012,.012,.06,-.87,-.07,.07);n.rotation.x=PI/2;sph(p,brass,.036,-.87,-.07,.11);
 const s=ct(512,160,(g,w,h)=>{g.fillStyle='#0a4a2a';g.fillRect(0,0,w,h);g.fillStyle='#d8ffe6';g.font='800 100px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('AUSGANG',w/2,h/2+6,w-50)},0);box(g,dark,.6,.2,.08,0,2.46,.02,.012);door.sign=new T.MeshBasicMaterial({map:s});plane(g,door.sign,.56,.175,0,2.46,.062);
 door.light=new T.PointLight('#fff0cc',0,7,2);door.light.position.set(0,1.6,-.6);g.add(door.light);
 const k=grp(1.2,1.42,-2.97);box(k,dark,.3,.42,.06,0,0,.02,.02,0,4);door.img=null;const draw=(g,w,h)=>{g.fillStyle='#071512';g.fillRect(0,0,w,h);if(door.img)g.drawImage(door.img,16,10,w-32,100);g.fillStyle='#4de8b8';g.font='700 78px monospace';g.textAlign='center';for(let i=0;i<4;i++)g.fillText((door.dig||'')[i]||'–',68+i*125,192)};door.scr=ct(512,220,draw,0);plane(k,new T.MeshBasicMaterial({map:door.scr}),.26,.112,0,.12,.052);
 for(let i=0;i<12;i++){const t=ct(64,64,(g)=>{g.fillStyle='#c8c4b8';g.fillRect(0,0,64,64);g.fillStyle='#1b1b1b';g.font='800 40px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('123456789✕0✓'[i],32,35)},0);const x=(i%3-1)*.075,y=.03-(i/3|0)*.056;box(k,cream,.06,.044,.02,x,y,.055,.008);plane(k,M({map:t,roughness:.6}),.046,.032,x,y,.0665);hit('123456789x0k'[i],k,.072,.054,.05,x,y,.07,'key')}
 hit('door',g,1.2,2.5,.3,0,1.25,.1);hit('door',k,.36,.5,.25,0,0,.08);
 const w=grp(1.2,.98+.0,-2.96);w.position.y=.86;box(w,brass,.13,.2,.02,0,0,.03,.008);door.sw=grp(0,0,.05,w);cyl(door.sw,rubber,.014,.018,.07,0,0,.03,14).rotation.x=PI/2;for(const y of [-.08,.08])sph(w,steel,.007,0,y,.042);hit('switch',w,.32,.34,.25,0,0,.08)}

/* ---------- Raum 2: Sternwarte, x -1.5..5.5, z -9.2..-3.2 ---------- */
const X2=[-1.5,5.5],Z2=[-9.2,-3.2],obs={};
{const G=grp(0,0,0);G.userData.room=2;const f0=sc;/* alles hier hängt an G */
 const brick=F('brick',SE.brick[0],SE.brick[1],0,SE.brick[3]),par=F('parquet',SE.parquet[0],SE.parquet[1],0,1,.5),pl=F('plaster',[1.75,1.62,1.38],SE.plaster[1],0,.7);
 const wall=(m,w,h,x,y,p)=>{const g=new T.PlaneGeometry(w,h),u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<4;i++)u.setXY(i,q.getX(i)+x+4,q.getY(i)+y);return mesh(g,m,x,y,0,p)};
 const fl=new T.PlaneGeometry(7,6);{const u=fl.attributes.uv,q=fl.attributes.position;for(let i=0;i<4;i++)u.setXY(i,q.getX(i)+4,q.getY(i)+4)}par.userData.mir=1;const a=mesh(fl,par,2,0,-6.2,G);a.rotation.x=-PI/2;const c=mesh(fl.clone(),pl,2,H,-6.2,G);c.rotation.x=PI/2;
 for(let i=0;i<4;i++)box(G,w1,.18,.2,6,-.6+i*1.75,H-.1,-6.2,.015);
 /* Wände: Nord (Fenster), Süd (Tür), Ost, West */
 const n=grp(2,0,Z2[0],G);wall(brick,2.2,H,-2.4,H/2,n);wall(brick,2.2,H,2.4,H/2,n);wall(brick,2.6,.75,0,.375,n);wall(brick,2.6,.25,0,H-.125,n);
 const so=grp(2,0,Z2[1],G,PI);wall(brick,3,H,-2,H/2,so);wall(brick,3.04,H,1.98,H/2,so);wall(brick,.96,H-2.18,-.02,2.18+(H-2.18)/2,so);
 {const e=grp(X2[1],0,-6.2,G,-PI/2);wall(brick,.37,H,-2.815,H/2,e);wall(brick,4.67,H,.665,H/2,e);wall(brick,.96,H-2.14,-2.15,2.14+(H-2.14)/2,e);for(const [c,l] of [[-2.83,.34],[.7,4.6]])box(e,w2,l,.15,.03,c,.075,.015,.008,1);box(e,w2,6,.08,.06,0,H-.04,.03,.02,1)}wall(brick,6,H,0,H/2,grp(X2[0],0,-6.2,G,PI/2));
 for(const [x,z,r,l] of [[2,Z2[0],0,7],[X2[0],-6.2,PI/2,6]]){const g=grp(x,0,z,G,r);box(g,w2,l,.15,.03,0,.075,.015,.008,1);box(g,w2,l,.08,.06,0,H-.04,.03,.02,1)}
 for(const [x,l] of [[0,2.96],[3.995,3]])box(G,w2,l,.15,.03,x,.075,Z2[1]-.015,.008,1);
 /* Türrahmen und Laibung zwischen den Räumen */
 for(const s of [-1,1])box(G,w2,.09,2.24,.26,1.98+s*.505,1.12,-3.13,.01);box(G,w2,1.1,.1,.26,1.98,2.2,-3.13,.01,1);box(G,w1,1,.02,.26,1.98,.006,-3.13,.004,1);for(const s of [-1,1])box(G,w2,.1,2.3,.05,1.98+s*.55,1.15,-3.24,.012);box(G,w2,1.3,.12,.05,1.98,2.28,-3.24,.012,1);
 /* großes Sternenfenster */
 obs.sky=view.make('night',[0,0,-1],[1,0,0],{fog:[.085,.14,.26],eye:[2,.75,-8.2],r:2,win:[2,0],yg:-.9,box:[[-1.5,0,-9.2],[5.5,3.2,-3.2],[2,1.5,-6.2]],ex:1.05,shift:.06});mesh(new T.PlaneGeometry(2.6,2.2),obs.sky,0,1.85,-.1,n);
 for(const s of [-1,1])box(n,w1,.12,2.3,.24,s*1.3,1.85,-.02,.014,0,3);for(const y of [.75,2.95])box(n,w1,2.72,.12,.24,0,y,-.02,.014,1,3);for(const x of [-.65,0,.65])box(n,dark,.035,2.2,.05,x,1.85,-.03,.008);for(const y of [1.3,1.85,2.4])box(n,dark,2.6,.035,.05,0,y,-.03,.008,1);box(n,w1,2.9,.05,.34,0,.68,.12,.014,1,3);
 /* Lichterkette */
 const fb=new T.MeshBasicMaterial({color:new T.Color(9,5.6,2.4)}),li=[];for(let k=0;k<4;k++){const x0=-1.4+k*1.75,p=[];for(let i=0;i<=10;i++){const u=i/10;p.push([x0+u*1.75*(k<4?1:0),2.93-Math.sin(u*PI)*.2,-9.05+k%2*.02])}tube(G,rubber,p,.004,30);for(let i=1;i<10;i+=2)li.push(p[i])}
 for(let k=0;k<3;k++){const p=[];for(let i=0;i<=12;i++){const u=i/12;p.push([-1.4,2.93-Math.sin(u*PI)*.18,-9+k*1.9+u*1.9])}tube(G,rubber,p,.004,30);for(let i=1;i<12;i+=2)li.push(p[i])}
 for(const [x,y,z] of li){sph(G,fb,.017,x,y-.03,z);cyl(G,dark,.007,.007,.018,x,y-.008,z,8)}
 const at2=(id,x,y,z,r,s,o)=>{const g=prop(id,x,y,z,r,s,o);G.add(g);return g};
 at2('light.pendant-industrial',2.6,2.1,-5.6,1.2,.808);PEN.push([sph(G,fb,.045,2.6,2.23,-5.6),2.6,-5.6]);
 at2('chair.arm-classic',-.75,0,-8.35,2.7-PI,1);at2('plant.floor-tall',-1.1,0,-6.9,1,1.05,[0,1,2,3]);at2('plant.floor-02',.42,0,-8.72,3,1.1);at2('table.side-tall',-1.05,0,-7.6,.4,.9);at2('decor.vase-ceramic',-1.05,.685,-7.6,1,.7);
 at2('art.frame-landscape',3.5,1.55,Z2[1]-.03,0,1.1);at2('art.frame-portrait',4.7,1.3,Z2[1]-.03,0,1);at2('bench.painted',4.1,0,-3.6,PI,1);at2('x.suitcase',3.1,0,-3.4,PI+.2,.95);at2('x.books',4.35,.652,-3.55,PI+.3,1);
 /* runder Teppich */
 {const t=ct(1024,1024,(g,w)=>{const c0=g.getTransform().a;g.translate(512,512);const ring=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()};ring(512,'#c79a3c');ring(490,'#16284a');ring(400,'#c79a3c');ring(393,'#1d3560');const st=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?r*.42:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};for(let i=0;i<18;i++)st(Math.cos(i*PI/9)*445,Math.sin(i*PI/9)*445,24,'#e8cf8e');st(0,0,170,'#d9ab4a');st(0,0,120,'#1d3560');st(0,0,84,'#e8cf8e');for(let i=0;i<30;i++){const a=rnd(6.3),r=rnd(360,190);st(Math.cos(a)*r,Math.sin(a)*r,rnd(17,7),'#e8cf8e')}g.setTransform(c0,0,0,c0,0,0);g.fillStyle='rgba(104,98,90,.26)';g.fillRect(0,0,w,w);blot(g,w,w,40,'16,16,22',.26);blot(g,w,w,30,'190,185,170',.1);for(let i=0;i<1024;i+=3){g.fillStyle=`rgba(0,0,0,${rnd(.16)})`;g.fillRect(0,i,w,1.4)}grain(g,w,w,30000,.12)},0);const nn=set.wool.n.clone();nn.repeat.set(7,7);nn.needsUpdate=true;const o=mesh(new T.CircleGeometry(1.4,96),M({map:t,normalMap:nn,normalScale:new T.Vector2(1.6,1.6),roughness:1}),2.4,.013,-6.1,G);o.material.userData.rug=1;o.rotation.set(-PI/2,0,.1);mesh(new T.CylinderGeometry(1.4,1.402,.013,96,1,true),M({color:'#c79a3c',roughness:1}),2.4,.0065,-6.1,G)}
 /* Teleskop */
 {const g=obs.tel=grp(1.55,0,-8.1,G);for(let i=0;i<3;i++){const a=i*PI*2/3+.5,x=Math.sin(a),z=Math.cos(a);tube(g,w1,[[x*.05,1.12,z*.05],[x*.24,.55,z*.24],[x*.44,.02,z*.44]],.022,8);sph(g,brass,.027,x*.44,.025,z*.44);const q=cyl(g,brass,.027,.027,.06,x*.245,.55,z*.245,18);q.rotation.set(z*.4,0,-x*.4)}cyl(g,brass,.075,.09,.07,0,1.14,0);cyl(g,brass,.03,.03,.16,0,1.24,0);
  const m=obs.tube=grp(0,1.36,0,g,PI-.2);const t=grp(0,0,0,m);t.rotation.x=PI/2-.42;const navy=M({color:'#17305c',metalness:.5,roughness:.28,roughnessMap:scr});lathe(t,navy,[[.078,-.42],[.078,.5]],0,0,0);for(const [y,r,h] of [[-.43,.084,.05],[.0,.083,.05],[.52,.095,.1],[-.2,.081,.02],[.3,.081,.02]])cyl(t,brass,r,r,h,0,y,0,48);lathe(t,brass,[[.05,-.45],[.05,-.6],[.034,-.61],[.034,-.74],[.044,-.75],[.044,-.79],[.02,-.79]],0,0,0);const le=mesh(new T.CircleGeometry(.082,40),PM({color:'#0a1830',roughness:.04,clearcoat:1,metalness:.4}),0,.572,0,t);le.rotation.x=-PI/2;const fi=cyl(t,brass,.018,.018,.3,.0,.1,.115,24);for(const y of [-.02,.2])cyl(t,brass,.006,.006,.05,0,y,.09,10).rotation.x=PI/2;for(const s of [-1,1]){const k=cyl(m,brass,.03,.03,.03,s*.1,0,0,24);k.rotation.z=PI/2}hit('tele',g,.9,1.9,1.1,0,.95,0)}
 /* Sternkarte an der Wand */
 {const t=ct(768,1024,(g,w,h)=>{g.fillStyle='#e8dcbd';g.fillRect(0,0,w,h);blot(g,w,h,20,'130,90,40',.18);g.fillStyle='#14284c';g.fillRect(50,150,w-100,560);g.fillStyle='#4a2c12';g.font='700 62px Georgia,serif';g.textAlign='center';g.fillText('Der Große Wagen',w/2,105);const p=[[150,330],[265,300],[350,350],[430,390],[450,520],[610,530],[620,390]];g.strokeStyle='rgba(255,230,160,.7)';g.lineWidth=4;g.beginPath();p.forEach(q=>g.lineTo(...q));g.lineTo(430,390);g.stroke();g.fillStyle='rgba(255,240,200,.45)';for(let i=0;i<70;i++)g.fillRect(rnd(w-70,70),rnd(690,170),2,2);g.fillStyle='#4a2c12';g.font='italic 44px Georgia,serif';g.fillText('Wie viele Sterne hat er?',w/2,800);g.fillText('Such ihn mit dem Teleskop!',w/2,870);grain(g,w,h,12000,.08)},0);const g=grp(X2[0]+.02,1.7,-5.1,G,PI/2);box(g,w2,.8,1.06,.03,0,0,.0,.01);mesh(new T.PlaneGeometry(.72,.96),M({map:t,roughness:.85}),0,0,.017,g);hit('karte',g,.9,1.2,.2,0,0,.05)}
 /* Klangspiel auf Tisch */
 const NC=['#d8281c','#f07a14','#f2c010','#2fa23a','#2268d8'];obs.bars=[];
 {const g=obs.xy=grp(X2[0]+.42,0,-4.1,G,PI/2);box(g,w3,1.2,.05,.62,0,.76,0,.012,1,3);for(const x of [-.53,.53])for(const z of [-.25,.25])box(g,w1,.07,.74,.07,x,.37,z,.012);box(g,w1,1.06,.12,.5,0,.68,0,.006,1);
  for(const s of [-1,1]){const r=box(g,w2,.86,.05,.035,0,.815,s*.1,.01,1);r.rotation.y=s*.1}NC.forEach((c,i)=>{const b=grp(-.32+i*.16,.852,0,g);b.userData.dyn=1;box(b,PM({color:c,roughness:.22,clearcoat:1,metalness:.2}),.13,.022,.4-i*.036,0,0,0,.009,0,3);for(const s of [-1,1])cyl(b,brass,.01,.01,.03,0,.006,s*(.145-i*.012),14);obs.bars.push(b);hit(i,g,.155,.12,.46,-.32+i*.16,.87,0,'bar')});
  const st=cyl(g,w1,.006,.006,.34,.2,.8,.25,10);st.rotation.set(PI/2,0,1.25);sph(g,red,.02,.36,.802,.3);
  const h=obs.hatch=grp(.47,.79,-.12,g);h.userData.dyn=1;box(h,w1,.15,.16,.15,0,.08,0,.01,0,3);obs.hl=grp(0,.16,-.075,h);obs.hl.userData.dyn=1;box(obs.hl,brass,.156,.014,.156,0,.007,.075,.004);
  obs.nt=numT('♪ 2');const q=mesh(new T.PlaneGeometry(.24,.15),obs.nt,.47,1.2,-.08,g);q.visible=false;obs.nq=q;hit('klang',g,1.25,1.15,.7,0,.6,0)}
 {const t=ct(1024,512,(g,w,h)=>{g.fillStyle='#efe6cf';g.fillRect(0,0,w,h);blot(g,w,h,14,'140,100,50',.16);g.strokeStyle='#3a2a1a';g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();g.moveTo(50,150+i*52);g.lineTo(w-50,150+i*52);g.stroke()}[2,2,4,0,3,1,4,2].forEach((n,i)=>{const x=195+i*105,y=150+(4-n)*52;g.fillStyle=NC[n];g.beginPath();g.ellipse(x,y,34,25,-.35,0,7);g.fill();g.strokeStyle='#2a1c10';g.lineWidth=5;g.stroke();g.beginPath();g.moveTo(x+31,y-8);g.lineTo(x+31,y-125);g.stroke()});g.fillStyle='#2a1c10';g.font='190px Georgia,serif';g.fillText('♪\uFE0E',52,330);grain(g,w,h,9000,.07)},0);const g=grp(X2[0]+.02,1.62,-4.1,G,PI/2);box(g,w2,.86,.47,.025,0,0,0,.008,1);mesh(new T.PlaneGeometry(.8,.4),M({map:t,roughness:.85}),0,0,.014,g)}
 /* Waage auf Kommode */
 {const g=obs.sc=grp(X2[1]-.38,0,-4.95,G,-PI/2);{const q=prop('x.commode',0,0,0);q.scale.set(.8,.7562,.6);g.add(q)}[-.6,.6].forEach(x=>{const q=prop('x.candle',x,.825,-.12,0,.8);g.add(q);flame(g,x,.825+.27,-.12)});
  const b=grp(0,.825,0,g);cyl(b,brass,.11,.13,.03,0,.015,0,48);lathe(b,brass,[[.05,.03],[.022,.07],[.016,.2],[.024,.23],[.015,.26],[.014,.46],[.022,.47],[.02,.5],[0,.51]],0,0,0);const bm=obs.beam=grp(0,.47,.0,b);bm.userData.dyn=1;box(bm,brass,.7,.018,.014,0,0,0,.006,1);sph(bm,brass,.02,0,0,0);const nd=box(bm,dark,.006,.16,.004,0,-.08,.018,.001);
  obs.pan=[-1,1].map(s=>{const p=grp(s*.34,.47,0,b);p.userData.dyn=1;for(let i=0;i<3;i++){const a=i*PI*2/3;tube(p,brass,[[0,0,0],[Math.sin(a)*.115,-.27,Math.cos(a)*.115]],.0022,3)}lathe(p,brass,[[0,-.3],[.07,-.296],[.115,-.275],[.122,-.268],[.116,-.266],[.07,-.288],[0,-.292]],0,0,0);return p});
  const pk=grp(0,-.29,0,obs.pan[0]);box(pk,M({map:paint('#a87b48'),roughness:.85}),.12,.12,.12,0,.062,0,.006,0,3);box(pk,red,.124,.124,.016,0,.062,0,.003);box(pk,red,.016,.124,.124,0,.062,0,.003);
  obs.w=[1,2,3,4].map((k,i)=>{const o=grp(-.36+i*.16+(i>1?.1:0),.0,.2,b);o.userData.dyn=1;o.userData.home=o.position.clone();const r=.026+k*.0055,h=.045+k*.013;cyl(o,k===3?brass:steel,r,r*1.06,h,0,h/2,0,36);cyl(o,k===3?brass:steel,r*.35,r*.35,.012,0,h+.006,0,20);sph(o,k===3?brass:steel,r*.42,0,h+.018,0);const t=ct(64,64,g=>{g.fillStyle='#fff';g.fillRect(0,0,64,64);g.fillStyle='#111';g.font='800 50px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText([2,3,6,7][k-1],32,35)},0);const q=mesh(new T.CylinderGeometry(r*1.045,r*1.06,h*.62,16,1,true,-.55,1.1),M({map:t,roughness:.6}),0,h/2,0,o);hit(k,b,.13,.16,.14,o.position.x,.06,.2,'gew');return o});
  obs.st=numT('⚖\uFE0E 5');const q=mesh(new T.PlaneGeometry(.17,.11),obs.st,0,.68,.02,b);q.visible=false;obs.sq=q;hit('waage',g,1.4,1.5,.7,0,.75,0)}
 /* Schatztruhe */
 {const g=obs.chest=grp(X2[1]-.55,0,-7,G,-PI/2-.12);const w=.9,h=.42,d=.5;g.add(prop('x.chest',0,0,0,0,1,[0]));
  const l=obs.lid=grp(0,.4,-.255,g);l.userData.dyn=1;l.userData.ins='lid';l.add(prop('x.chest',0,-.4,.255,0,1,[1]));
  const lo=grp(0,.4,d/2+.012,g);box(lo,brass,.3,.14,.03,0,0,0,.012,0,3);[-1,0,1].forEach(i=>{const c=cyl(lo,dark,.034,.034,.034,i*.085,-.012,.008,24);c.rotation.z=PI/2});const st=ct(256,64,(g,w,h)=>{g.fillStyle='#4a3208';g.font='700 50px Arial,"Segoe UI Symbol"';g.textAlign='center';g.textBaseline='middle';['★\uFE0E','♪\uFE0E','⚖\uFE0E'].forEach((c,i)=>g.fillText(c,42+i*86,34))},0),sm=new T.MeshBasicMaterial({map:st,transparent:true});mesh(new T.PlaneGeometry(.27,.045),sm,0,.043,.0165,lo);
  const gold=M({color:'#ffcf4a',metalness:1,roughness:.25,emissive:'#7a5208',emissiveIntensity:.35}),co=new T.CylinderGeometry(.03,.03,.007,20);box(g,M({color:'#b8872c',metalness:.9,roughness:.4}),w-.08,.2,d-.08,0,.17,0,.02);for(let i=0;i<110;i++){const q=mesh(co,gold,rnd(.37,-.37),.275+rnd(.05),rnd(.17,-.17),g);q.rotation.set(rnd(.9,-.9),0,rnd(.9,-.9))}
  const k=obs.key=grp(0,.37,.06,g);k.userData.dyn=1;const kr=mesh(new T.TorusGeometry(.05,.013,14,36),gold,0,.0,0,k);cyl(k,gold,.012,.012,.16,0,-.12,0,18);box(k,gold,.05,.018,.012,.028,-.17,0,.004);box(k,gold,.035,.018,.012,.02,-.14,0,.004);k.rotation.set(-1.15,0,.7);hit('truhe',g,1.05,.85,.75,0,.4,0)}
 /* Haustür nach draußen, Westwand */
 {const g=grp(X2[1]-.0,0,-8.35,G,-PI/2);for(const s of [-1,1])box(g,w2,.1,2.16,.12,s*.5,1.08,.03,.012);box(g,w2,1.12,.12,.14,0,2.2,.03,.012,1);const p=obs.door=grp(-.46,1.07,.05,g);p.userData.dyn=1;const gp=F('green',[1.5,2.1,2.3],1.1,0,1,.9);box(p,gp,.915,2.1,.05,.46,0,0,.008);for(const x of [.25,.67])for(const [y,h] of [[.62,.55],[-.1,.6],[-.72,.42]]){box(p,gp,.33,h,.014,x,y,.027,.006);box(p,gp,.25,h-.09,.02,x,y,.03,.012,0,3)}const pl=box(p,brass,.06,.2,.012,.84,-.05,.03,.005);sph(p,brass,.032,.84,0,.085);cyl(p,brass,.01,.01,.05,.84,0,.055).rotation.x=PI/2;const kh=cyl(p,rubber,.008,.008,.004,.84,-.09,.038,14);kh.rotation.x=PI/2;hit('haus',g,1.1,2.3,.3,0,1.1,.1)}
}

/* ---------- Raum 3: Maschinenkeller mit Tresortür, x 5.74..11.74, z -11.2..-5.6 ---------- */
const mk={};
{const G=grp(0,0,0);G.userData.room=3;const X=[5.74,11.74],Z=[-11.2,-5.6],cx=8.74,cz=-8.4;
 const st=F('stone',SE.stone[0],SE.stone[1],0,SE.stone[3]),co=F('tiles',[.5,.49,.47],2,0,1,.8),pl=F('concrete',[1,1,1],2.4,0,.6);
 co.userData.mir=1;const uvp=(g,ox,oy)=>{const u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,q.getX(i)+ox+4,q.getY(i)+oy+4);return g},wall=(w,h,x,y,p)=>mesh(uvp(new T.PlaneGeometry(w,h),x,y),st,x,y,0,p);
 const f=mesh(uvp(new T.PlaneGeometry(6,5.6),0,0),co,cx,0,cz,G);f.rotation.x=-PI/2;const c=mesh(uvp(new T.PlaneGeometry(6,5.6),1,1),pl,cx,H,cz,G);c.rotation.x=PI/2;
 const n=grp(cx,0,Z[0],G),so=grp(cx,0,Z[1],G,PI),we=grp(X[0],0,cz,G,PI/2),ea=grp(X[1],0,cz,G,-PI/2);wall(6,H,0,H/2,n);wall(6,H,0,H/2,so);
 /* Westwand: Türöffnung bei z -8.35, also lokal x -.05 */
 wall(2.27,H,-1.665,H/2,we);wall(2.37,H,1.615,H/2,we);wall(.96,H-2.14,-.05,2.14+(H-2.14)/2,we);
 for(const s of [-1,1]){box(we,dark,.09,2.2,.3,-.05+s*.505,1.1,-.12,.01);box(we,steel,.1,2.26,.04,-.05+s*.55,1.13,.02,.01)}box(we,dark,1.1,.1,.3,-.05,2.18,-.12,.01);box(we,steel,1.3,.12,.04,-.05,2.24,.02,.01);box(we,dark,.98,.02,.3,-.05,.006,-.12,.004);
 /* Ostwand mit runder Öffnung */
 {const sh=new T.Shape();sh.moveTo(-2.8,0);sh.lineTo(2.8,0);sh.lineTo(2.8,H);sh.lineTo(-2.8,H);sh.lineTo(-2.8,0);const ho=new T.Path();ho.absarc(0,1.3,1,0,PI*2,true);sh.holes.push(ho);mesh(uvp(new T.ShapeGeometry(sh,48),0,0),st,0,0,0,ea)}
 for(let i=0;i<3;i++)box(G,dark,.16,.2,5.6,X[0]+1+i*2,H-.1,cz,.012);for(const x of [-2.93,2.93])for(const z of [-2.73,2.73])box(G,dark,.14,H,.14,cx+x,H/2,cz+z,.012);
 for(const [g,l] of [[n,6],[so,6],[ea,5.6]])box(g,dark,l,.12,.03,0,.06,.015,.006);for(const [c,l] of [[-1.7,2.2],[1.65,2.3]])box(we,dark,l,.12,.03,c,.06,.015,.006);
 /* Rohre */
 for(const [m,r,y] of [[copper,.045,2.72],[steel,.06,2.52],[copper,.03,2.36]]){tube(G,m,[[X[0]+.12,y,Z[0]+.14],[cx-1,y,Z[0]+.14],[cx+1,y,Z[0]+.14],[X[1]-.12,y,Z[0]+.14]],r,24);for(let i=0;i<6;i++){const k=cyl(G,brass,r*1.35,r*1.35,.05,X[0]+.5+i*1.02,y,Z[0]+.14,24);k.rotation.z=PI/2}}
 tube(G,copper,[[8.1,3.1,Z[1]+-.12],[8.1,2.3,Z[1]-.12],[8.12,2.02,Z[1]-.12],[8.3,1.92,Z[1]-.2],[8.42,1.86,Z[1]-.34],[8.44,1.76,Z[1]-.36]],.03,40);tube(G,copper,[[9.3,3.1,Z[1]-.12],[9.3,2.3,Z[1]-.12],[9.28,2.02,Z[1]-.12],[9.1,1.92,Z[1]-.2],[8.98,1.86,Z[1]-.34],[8.96,1.76,Z[1]-.36]],.03,40);
 /* Manometer */
 const ga=(g,x,y,r,a)=>{const o=grp(x,y,0,g);cyl(o,brass,r*1.12,r*1.12,.05,0,0,.03,48).rotation.x=PI/2;const t=ct(256,256,(g,w)=>{g.fillStyle='#f1ead6';g.fillRect(0,0,w,w);g.translate(128,128);g.strokeStyle='#20242a';g.fillStyle='#20242a';for(let i=0;i<=20;i++){const q=(-225+i*13.5)*PI/180;g.lineWidth=i%5?3:7;g.beginPath();g.moveTo(Math.cos(q)*108,Math.sin(q)*108);g.lineTo(Math.cos(q)*(i%5?94:84),Math.sin(q)*(i%5?94:84));g.stroke()}g.strokeStyle='#c22a1a';g.lineWidth=9;g.beginPath();g.arc(0,0,112,0,PI/4);g.stroke();g.strokeStyle='#8e1b10';g.lineWidth=7;g.beginPath();g.moveTo(-Math.cos(a)*22,-Math.sin(a)*22);g.lineTo(Math.cos(a)*88,Math.sin(a)*88);g.stroke();g.beginPath();g.arc(0,0,12,0,7);g.fill()},0);mesh(new T.CircleGeometry(r,48),M({map:t,roughness:.35}),0,0,.057,o)};
 ga(n,.0,1.75,.15,-2.2);ga(n,.42,1.95,.1,-.6);ga(so,-1.75,1.7,.17,-1.2);ga(so,-2.25,1.45,.1,.4);
 /* Zahnräder */
 mk.ge=[];const gear=(g,x,y,r,t,m,z)=>{const o=grp(x,y,z,g);o.userData.dyn=1;const sh=new T.Shape(),N=t*4;for(let i=0;i<=N;i++){const a=i/N*PI*2,k=i%4<2?r:r*.86;sh[i?'lineTo':'moveTo'](Math.cos(a)*k,Math.sin(a)*k)}for(let i=0;i<5;i++){const a=i*PI*.4,h=new T.Path();h.absarc(Math.cos(a)*r*.5,Math.sin(a)*r*.5,r*.17,0,7,true);sh.holes.push(h)}mesh(new T.ExtrudeGeometry(sh,{depth:.035,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:14}),m,0,0,0,o);cyl(o,steel,r*.16,r*.16,.09,0,0,.02,32).rotation.x=PI/2;mk.ge.push([o,1/t*(mk.ge.length%2?-1:1)]);return o};
 gear(we,1.75,1.75,.46,22,brass,.05);gear(we,1.12,1.37,.27,13,copper,.05);gear(we,2.3,1.3,.24,12,steel,.05);gear(we,1.55,1.07,.23,11,brass,.09);
 const at3=(id,x,y,z,r,s,o)=>{const g=prop(id,x,y,z,r,s,o);G.add(g);return g};
 mk.bulb=new T.MeshBasicMaterial({color:new T.Color(26,17,8.5)});for(const x of [7.45,10.15]){at3('light.pendant-industrial',x,2.1,cz,x,.808);PEN.push([sph(G,mk.bulb,.045,x,2.23,cz),x,cz])}
 at3('stool.bar-metal',9.45,0,-10.2,.6,1);at3('shelf.steel-frame',6.35,0,-5.95,PI,1);
 /* Fässer */
 at3('x.drum1',11.35,0,-10.8,.4,1);at3('x.drum2',11.4,0,-10.18,2.1,1);at3('x.drum1',11.35,0,-6.05,2.6,1);at3('x.jerry',6.55,SH[0],-5.95,PI+.1,.95);at3('x.carton',6.2,SH[1],-5.95,PI/2,.7);at3('x.toolbox',6.4,SH[2],-5.95,PI,.95);at3('x.books',6.3,SH[3],-5.95,PI-.2,1);at3('x.exting',5.98,0,-7.35,PI/2,1);at3('x.toolchest',6.2,0,-10.75,.35,1);at3('x.ubox',8.75,0,-10.96,0,.95);at3('x.bucket',9.85,0,-6.05,.4,.95);{const t=at3('x.tyre',5.93,-.01,-9.75,PI/2,1);t.rotation.order='YXZ';t.rotation.x=-.18}
 /* Lichterkasten */
 {const g=grp(7.35,1.5,Z[0]+.02,G);box(g,M({map:paint('#3a4a4c'),metalness:.5,roughness:.45,roughnessMap:scr}),1,1.06,.12,0,0,.06,.016,0,3);box(g,dark,.86,.86,.02,0,-.04,.122,.006);mk.lp=[];for(let i=0;i<9;i++){const x=(i%3-1)*.27,y=.23-(i/3|0)*.27,m=PM({color:'#4a3010',roughness:.18,clearcoat:1,emissive:'#ffab2e',emissiveIntensity:0});const r=mesh(new T.TorusGeometry(.086,.013,14,44),steel,x,y,.135,g);const l=mesh(new T.SphereGeometry(.082,32,16,0,PI*2,0,PI/2),m,x,y,.13,g);l.rotation.x=PI/2;l.scale.y=.45;l.userData.dyn=1;mk.lp.push(m);hit(i,g,.25,.25,.12,x,y,.17,'lo')}
  const t=ct(640,96,(g,w,h)=>{g.fillStyle='#f2c21a';g.fillRect(0,0,w,h);g.fillStyle='#17191a';g.font='800 58px Nunito,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('STROM',w/2,52);for(const x of [70,w-70]){g.beginPath();g.moveTo(x+8,10);g.lineTo(x-22,54);g.lineTo(x-2,54);g.lineTo(x-10,88);g.lineTo(x+22,40);g.lineTo(x+2,40);g.fill()}},0);mesh(new T.PlaneGeometry(.5,.075),M({map:t,roughness:.5}),0,.465,.122,g);tube(g,rubber,[[.3,.52,.06],[.3,.75,.06],[.3,.86,.08],[.3,1,.12]],.018,20);hit('strom',g,1.05,1.15,.2,0,0,.05)}
 /* Wasser-Maschine: Gläser für 5 und 3 Liter */
 {const g=grp(8.7,0,Z[1]-.32,G,PI);{const q=prop('x.desk',0,0,-.0);q.scale.set(.78,1.066,.61);g.add(q);box(g,dark,.5,.1,.016,-.0,.782,.276,.004,1)}
  const li=c=>{const m=new T.MeshPhysicalMaterial({color:c,roughness:.06,transparent:true,opacity:.82,clearcoat:1,emissive:c,emissiveIntensity:.22});m.userData.room=3;return m};mk.li=[];
  for(const [x,L,k] of [[-.26,5,0],[.26,3,1]]){const h=L*.1+.03;cyl(g,brass,.15,.16,.035,x,.857,.03,48);const gl=mesh(new T.CylinderGeometry(.134,.134,h,48,1,true),glass,x,.875+h/2,.03,g);const lq=grp(x,.876,.03,g);const o=mesh(new T.CylinderGeometry(.13,.13,1,48),li('#1583ea'),0,.5,0,lq);lq.scale.y=.001;mk.li.push(lq);for(let i=1;i<=L;i++){const r=mesh(new T.TorusGeometry(.1355,i===L?.0032:.0018,6,48),i===L?brass:dark,x,.876+i*.1,.03,g);r.rotation.x=PI/2}
   const t=ct(256,96,(g,w,h)=>{g.fillStyle='#efe6cf';g.fillRect(0,0,w,h);g.fillStyle='#22282b';g.font='800 62px Nunito,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(L+' Liter',w/2,52)},0);mesh(new T.PlaneGeometry(.2,.075),M({map:t,roughness:.6}),x*.5,.782,.286,g);const v=mesh(new T.TorusGeometry(.05,.009,10,30),red,x,1.86,.02,g);cyl(g,brass,.012,.012,.08,x,1.86,-.02,16).rotation.x=PI/2}
  const t=ct(640,300,(g,w,h)=>{g.fillStyle='#123a4c';g.fillRect(0,0,w,h);g.strokeStyle='#e9d9a6';g.lineWidth=8;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#fff3cf';g.textAlign='center';g.font='800 66px Nunito,Arial';g.fillText('Miss genau',w/2,118);g.font='800 104px Nunito,Arial';g.fillText('4 Liter',w/2,228)},0);const p=grp(0,1.98,-.29,g);box(p,w2,.68,.34,.03,0,0,0,.008,1);mesh(new T.PlaneGeometry(.62,.29),M({map:t,roughness:.6}),0,0,.017,p);hit('krug',g,1.6,2.1,.65,0,1.05,0)}
 /* Funkgerät */
 {const g=grp(10.1,0,Z[0]+.36,G);{const q=prop('x.table',0,0,0);q.scale.set(1,1.005,.92);g.add(q)}const r=grp(-.12,.805,-.03,g);box(r,w1,.62,.36,.26,0,.18,0,.03,1,3);box(r,cream,.54,.28,.012,0,.18,.131,.01);const sp=ct(256,256,(g,w)=>{g.fillStyle='#2b2017';g.fillRect(0,0,w,w);g.fillStyle='#8a6a3c';for(let y=6;y<w;y+=12)for(let x=6+(y/12&1)*6;x<w;x+=12){g.beginPath();g.arc(x,y,3.4,0,7);g.fill()}});mesh(new T.CircleGeometry(.1,40),M({map:sp,roughness:.9}),-.14,.18,.139,r);mesh(new T.TorusGeometry(.102,.008,10,48),brass,-.14,.18,.139,r);
  const t=ct(256,110,(g,w,h)=>{g.fillStyle='#ffe3a0';g.fillRect(0,0,w,h);g.fillStyle='#3a2208';g.font='700 24px Arial';for(let i=0;i<6;i++){g.fillText(''+(88+i*4),8+i*41,34);g.fillRect(20+i*41,46,3,22)}for(let i=0;i<30;i++)g.fillRect(8+i*8.2,58,2,10);g.fillStyle='#c2201a';g.fillRect(150,40,5,56)},0);mesh(new T.PlaneGeometry(.2,.085),M({map:t,emissive:'#ffb648',emissiveIntensity:.12,roughness:.3}),.12,.24,.1385,r);for(const x of [.05,.19]){const k=cyl(r,brass,.03,.033,.03,x,.11,.15,32);k.rotation.x=PI/2}tube(r,steel,[[.26,.36,-.08],[.3,.6,-.09],[.36,.92,-.1]],.005,10);sph(r,steel,.012,.36,.92,-.1);
  cyl(r,brass,.045,.05,.025,0,.372,0,36);mk.ml=PM({color:'#5a0c08',roughness:.15,clearcoat:1,emissive:'#ff2a18',emissiveIntensity:0});const l=mesh(new T.SphereGeometry(.04,30,20),mk.ml,0,.402,0,r);l.userData.dyn=1;l.scale.y=1.2;
  const mo=ct(900,1000,(g,w,h)=>{g.fillStyle='#ece2c6';g.fillRect(0,0,w,h);blot(g,w,h,18,'130,90,40',.18);g.fillStyle='#3a2410';g.textAlign='center';g.font='800 92px Nunito,Arial';g.fillText('Morse-Zeichen',w/2,120);g.textAlign='left';Object.entries(MORSE).forEach(([k,v],i)=>{const x=70+(i%2)*420,y=230+(i/2|0)*108;g.font='800 78px Nunito,Arial';g.fillText(k,x,y);let q=x+100;for(const c of v){if(c==='.'){g.beginPath();g.arc(q+14,y-26,14,0,7);g.fill();q+=48}else{g.fillRect(q,y-38,62,24);q+=82}}});grain(g,w,h,14000,.07)},0);const p=grp(0,1.73,-.34,g);box(p,w2,.66,.73,.025,0,0,0,.008,1);mesh(new T.PlaneGeometry(.6,.667),M({map:mo,roughness:.85}),0,0,.014,p);hit('funk',g,1.3,2.1,.75,0,1.05,0)}
 /* Tresortür */
 {const g=grp(X[1],1.3,cz,G,-PI/2);
  const tu=mesh(new T.CylinderGeometry(1,1,.32,72,1,true),M({color:'#7d8588',metalness:.8,roughness:.45,roughnessMap:scr,side:T.DoubleSide}),0,0,-.14,g);tu.material.userData.fix=1;tu.rotation.x=PI/2;mesh(new T.TorusGeometry(1.07,.095,24,96),steel,0,0,.02,g).scale.z=.7;for(let i=0;i<24;i++){const a=i*PI/12;sph(g,brass,.022,Math.cos(a)*1.075,Math.sin(a)*1.075,.075)}
  const p=mk.vd=grp(-1.03,0,.09,g);p.userData.dyn=1;const D=grp(1.03,0,0,p),pro=(m,pts)=>{const o=lathe(D,m,pts,0,0,0);o.rotation.x=PI/2;return o};const vs=M({color:'#b4bec2',metalness:.62,roughness:.4,roughnessMap:scr});
  pro(vs,[[0,-.1],[.97,-.1],[.985,-.085],[.985,.02],[.965,.04],[.86,.04],[.845,.055],[.83,.055]]);pro(M({color:'#6f7c80',metalness:.6,roughness:.46,roughnessMap:scr}),[[.835,.05],[.82,.035],[.52,.035],[.505,.05]]);pro(brass,[[.51,.03],[.505,.065],[.47,.075],[.44,.065],[.435,.04]]);pro(vs,[[.44,.045],[.2,.06],[.16,.09],[0,.095]]);
  for(let i=0;i<16;i++){const a=i*PI/8+.196;const b=cyl(D,steel,.035,.035,.035,Math.cos(a)*.905,Math.sin(a)*.905,.05,6);b.rotation.x=PI/2}for(let i=0;i<8;i++){const a=i*PI/4+PI/8;const b=cyl(D,brass,.024,.024,.24,Math.cos(a)*.67,Math.sin(a)*.67,.055,24);b.rotation.z=a-PI/2}
  const wh=mk.wh=grp(0,0,.17,D);wh.userData.dyn=1;mesh(new T.TorusGeometry(.3,.021,18,72),brass,0,0,0,wh);for(let i=0;i<5;i++){const a=i*PI*.4+PI/2;const b=cyl(wh,brass,.013,.017,.34,Math.cos(a)*.17,Math.sin(a)*.17,0,20);b.rotation.z=a-PI/2;sph(wh,brass,.032,Math.cos(a)*.345,Math.sin(a)*.345,0)}cyl(wh,steel,.07,.08,.1,0,0,-.02,40).rotation.x=PI/2;sph(wh,brass,.05,0,0,.03).scale.z=.5;
  /* Kristallfassungen neben der Tür */
  mk.cr=[['#2a7bff',-1],['#ff3a2a',1]].map(([c,s])=>{const o=grp(s*1.52,.1,0,g);box(o,dark,.3,.46,.07,0,0,.035,.02);box(o,brass,.24,.4,.02,0,0,.075,.02);cyl(o,rubber,.075,.085,.03,0,.02,.085,6).rotation.x=PI/2;const k=crys(o,c);k.position.set(0,.02,.15);k.visible=false;return k});
  hit('tresor',g,3.6,2.3,.4,0,0,.1);hits[hits.length-1].userData.open='frei'}
}

/* ---------- Leuchtschrift ---------- */
const glow=(()=>{const t=ct(1024,300,(g,w,h)=>{g.clearRect(0,0,w,h);g.shadowColor='#1affd0';g.shadowBlur=26;g.fillStyle='#8dffe8';g.strokeStyle='#8dffe8';g.lineWidth=9;g.lineCap='round';g.font='italic 700 92px "Segoe Print","Comic Sans MS",cursive';g.textAlign='center';for(let i=0;i<2;i++){g.fillText('Schlafenszeit: halb 8',w/2,110,w-60);g.beginPath();g.moveTo(w-150,150);g.quadraticCurveTo(w-170,235,w-275,255);g.moveTo(w-240,228);g.lineTo(w-278,256);g.lineTo(w-236,280);g.stroke()}},0);const o=plane(sc,new T.MeshBasicMaterial({map:t,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),1.75,.51,-.1,2.66,-2.8);return o})();

/* ---------- Fenster ---------- */
{for(const [z,o] of [[.1,0],[2.35,.0]]){const g=grp(-X+.01,1.98,z,sc,PI/2),m=view.make('dusk',[-1,0,0],[0,0,-1],{fog:[.36,.42,.55],eye:[-2.2,.95,1.1],r:1,win:[-z,0],drops:1,box:[[-3.5,0,-3],[3.5,3.2,4],[0,1.5,.5]],ex:1.35,shift:.0});const W0=1.5,H0=1.6;
 mesh(new T.PlaneGeometry(W0,H0),m,0,0,.012,g);
 for(const x of [-1,1])box(g,w2,.1,H0+.2,.13,x*(W0/2+.03),0,.05,.012,0,3);for(const y of [-1,1])box(g,w2,W0+.16,.1,.13,0,y*(H0/2+.03),.05,.012,1,3);
 box(g,w2,.07,H0,.07,0,0,.045,.012,0,3);for(const x of [-W0/4,W0/4])box(g,w2,.028,H0,.04,x,0,.035,.006);for(const y of [-H0/4,0,H0/4])box(g,w2,W0,.028,.04,0,y,.035,.006,1);
 box(g,w1,W0+.34,.05,.26,0,-H0/2-.1,.12,.014,1,3);const k=cyl(g,brass,.012,.012,.03,.0,-.1,.09,16);k.rotation.x=PI/2;box(g,brass,.02,.13,.014,0,-.14,.108,.006)}}

/* ---------- Hinter dir: Tafel, Kisten, Plasmakugel ---------- */
let plasma;
{const g=grp(-.7,1.75,Z1-.03,sc,PI);const t=ct(1024,560,(g,w,h)=>{g.fillStyle='#20302b';g.fillRect(0,0,w,h);blot(g,w,h,50,'220,230,220',.1);g.fillStyle=g.strokeStyle='rgba(238,240,228,.85)';g.lineWidth=4;g.font='italic 54px "Segoe Print","Comic Sans MS",cursive';g.fillText('Super-Schleim',60,90);g.fillText('orange → lila → grün',60,170);g.font='italic 42px "Segoe Print","Comic Sans MS",cursive';g.fillText('E = m · c²',650,90);g.fillText('Pflanze füttern!!',60,490);g.beginPath();g.moveTo(700,190);g.lineTo(700,270);g.lineTo(610,460);g.lineTo(870,460);g.lineTo(780,270);g.lineTo(780,190);g.moveTo(655,370);g.lineTo(825,370);g.stroke();for(let i=0;i<7;i++){g.beginPath();g.arc(700+i*13,350-i*34,8+i*2,0,7);g.stroke()}grain(g,w,h,12000,.07)},0);plane(g,M({map:t,roughness:.95}),2,1.1,0,0,.03);for(const y of [-.58,.58])box(g,w1,2.12,.06,.06,0,y,.03,.008,1);for(const x of [-1.03,1.03])box(g,w1,.06,1.2,.06,x,0,.03);
 prop('x.crate2',2.0,0,3.62,PI/2+.03);prop('x.crate1',1.72,.464,3.6,.05);prop('x.crate2',2.88,0,3.46,-.06,.85);prop('x.carton',2.86,.395,3.52,.2);prop('x.carton',2.33,.464,3.66,PI/2-.15,.62);
 const b=grp(1.72,.814,3.6);cyl(b,dark,.11,.14,.09,0,.045,0);plasma={};sph(b,glass,.17,0,.25,0);const co=sph(b,new T.MeshBasicMaterial({color:new T.Color('#d9a0ff').multiplyScalar(5)}),.03,0,.25,0);plasma.arcs=[];for(let i=0;i<7;i++){const l=new T.Line(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(27),3)),new T.LineBasicMaterial({color:'#d58bff',transparent:true,blending:T.AdditiveBlending}));l.frustumCulled=false;l.position.y=.25;b.add(l);plasma.arcs.push(l)}
 prop('x.barrel1',-2.95,0,3.42,.6,.86);prop('x.jug',-2.93,.79,3.4,.8,1)}

/* ---------- Möbel und Kleinkram (gescannte Modelle) ---------- */
const LY=2.1;prop('light.pendant-industrial',0,LY,.1,.4,.808);
prop('chair.arm-classic',-2.5,0,2.55,PI/2+2.5,1);prop('table.side-tall',-3.05,0,1.42,0,.9);prop('plant.table',-3.05,.685,1.42,1,1.05);
prop('plant.floor-02',-3.0,0,-.35,2,1);prop('bench.painted',3.18,0,.55,-PI/2,1);prop('shelf.steel-frame',3.2,0,2.35,-PI/2,1);prop('stool.bar-metal',-.86,0,-2.5,.7,.8);
prop('art.frame-landscape',3.47,1.5,.2,PI/2,1);prop('art.frame-portrait',3.47,1.3,1.15,PI/2,1);prop('art.frame-small',1.0,1.6,Z1-.03,0,1);
prop('decor.vase-brass',3.2,SH[2],2.42,.5,.62);prop('decor.vase-ceramic',3.2,SH[3],2.25,0,.8);prop('x.books',3.2,SH[1],2.45,-PI/2,1);prop('x.toolbox',3.2,SH[0],2.32,-PI/2+.1,1);prop('x.horse',3.2,SH[2],2.12,-PI/2,1);prop('x.can',-3.2,0,-.86,2.2,1);
/* Papiere auf dem Tisch, Kabel, Steckdose */
{const pa=ct(512,724,(g,w,h)=>{g.fillStyle='#e9e2cf';g.fillRect(0,0,w,h);blot(g,w,h,14,'150,110,60',.16);g.strokeStyle='rgba(40,40,60,.75)';g.lineWidth=2;for(let y=70;y<h-60;y+=26){g.beginPath();let x=50;g.moveTo(x,y);const e=w-50-rnd(150);while(x<e){x+=rnd(9,3);g.lineTo(x,y+rnd(6,-6))}g.stroke()}},0);const pm1=M({map:pa,roughness:.9,side:T.DoubleSide});for(const [x,z,r] of [[-2.36,-2.33,.2],[-2.22,-2.36,-.35],[-1.75,-2.3,.08]]){const o=mesh(new T.PlaneGeometry(.15,.212,8,8),pm1,x,.8275+rnd(.002),z);const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/.15,b=p.getY(i)/.212;p.setZ(i,.006*Math.max(0,a*b*4)**2)}o.geometry.computeVertexNormals();o.rotation.set(-PI/2,0,r)}
 const pe=cyl(sc,M({color:'#c08a1e',roughness:.5}),.0038,.0038,.15,-2.16,.832,-2.27,6);pe.rotation.set(PI/2,0,1.1);
 tube(sc,rubber,[[-2.1,.83,-2.7],[-1.9,.83,-2.86],[-1.3,.8,-2.9],[-1.15,.4,-2.9],[-1.1,.3,-2.93]],.004,40);box(sc,cream,.08,.08,.02,-1.1,.29,-2.93,.006);
 const cu=grp(-1.93,.825,-2.38);lathe(cu,M({color:'#d9d5c8',roughness:.25}),[[0,.004],[.026,.004],[.03,.01],[.037,.08],[.039,.082],[.036,.08],[.029,.012],[0,.01]],0,0,0);cyl(cu,M({color:'#23130a',roughness:.1}),.034,.034,.002,0,.064,0);const h=mesh(new T.TorusGeometry(.02,.0045,8,20,PI*1.1),M({color:'#d9d5c8',roughness:.25}),.036,.043,0,cu);h.rotation.z=-PI/2}
/* ---------- Licht ---------- */
const bulb=new T.MeshBasicMaterial();PEN.push([sph(sc,bulb,.045,0,LY+.13,.1),0,.1]);cab.light.intensity=door.light.intensity=0;
mk.sun=new T.SpotLight('#ffd3a0',0,14,.42,.6,2);mk.sun.position.set(8.8,2.6,-19.8);mk.sun.target.position.set(8.8,0,-13.6);sc.add(mk.sun,mk.sun.target);
const uv=new T.SpotLight('#48e6d0',0,9,.42,.7,2);uv.position.set(.15,-.15,0);uv.target.position.set(0,0,-3);cam.add(uv,uv.target);
/* Staub in der Luft */
const dn=150,dp=new Float32Array(dn*3);for(let i=0;i<dn;i++){dp[i*3]=rnd(3,-3.2);dp[i*3+1]=rnd(2.9,.2);dp[i*3+2]=rnd(3.4,-2.6)}
const dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dp,3)),new T.PointsMaterial({color:'#ffe9cc',size:.009,map:ct(32,32,g=>{const q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,32,32)},0),transparent:true,opacity:.35,depthWrite:false}));sc.add(dust);

const free=(o,room)=>{const m=new T.MeshPhysicalMaterial(o);m.userData={room,free:1};return m};
const more=window.moreRooms({T,PI,H,F,M,SE,w1,w2,w3,steel,dark,brass,copper,rubber,red,cream,glass,scr,paint,ct,blot,grain,box,cyl,sph,tube,grp,mesh,prop,hit,hits,numT,crys,view,PEN,RB,free});
/* ---------- Teile zusammenfassen, Lichtkarten zuordnen ---------- */
for(const g of [drawer,clk.h,clk.m,clk.door,clk.bird,clk.pen,rob.g,rob.head,...rob.arm.flatMap(a=>[a.a,a.e]),plant.big,plant.torch,...cab.d.map(d=>d.p),door.p,door.sw,drawer.bat])g.userData.dyn=1;
plant.big.traverse(o=>{if(o.isGroup&&o.children.some(c=>c.isGroup))o.userData.dyn=1});plant.trap.jaws.forEach(j=>j.userData.dyn=1);
cab.bub.forEach(b=>b.userData.dyn=1);drawer.userData.ins='drawer';door.p.userData.ins=obs.door.userData.ins='tuer';cab.g.userData.ins='cab';cab.d.forEach(d=>d.p.userData.ins='doors');
const furs=[],LM=[],m2=new Map(),sw=new Map();{sc.updateMatrixWorld(true);const G=new Map(),all=[];sc.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&!o.material.transparent&&!o.material.userData.free)all.push(o)});
 for(const o of all){let a=o,ins='',room=1;for(let q=o;q;q=q.parent)if(q.userData.room)room=q.userData.room;while(a!==sc&&!a.userData.dyn)a=a.parent;for(let q=o;q;q=q.parent)if(q.userData.ins){ins=q.userData.ins;break}const k=a.uuid+o.material.uuid+room;if(!G.has(k)){let m=o.material;if(room>1){const c=m.uuid+room;m=m2.get(c)||(()=>{const n=m.clone();sw.set(m,n);n.userData={room,mir:m.userData.mir,sway:m.userData.sway,pom:m.userData.pom,rug:m.userData.rug,fix:m.userData.fix};if(room===2&&n.metalness>.8&&!n.metalnessMap)n.color.multiply(new T.Color(1,1.35,1.15));patch(n);m2.set(c,n);return n})()}G.set(k,{a,ins,m,room,l:[]})}G.get(k).l.push(o)}
 for(const q of G.values()){const self=q.a.isMesh,ge=new T.BufferGeometry();if(RAW){const po=[],no=[],uvs=[],ix=[],inv=q.a.matrixWorld.clone().invert(),v=new T.Vector3();for(const o of q.l){const m=self?new T.Matrix4():inv.clone().multiply(o.matrixWorld),nm=new T.Matrix3().getNormalMatrix(m),g=o.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,b=po.length/3,fl=m.determinant()<0;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);po.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();no.push(v.x,v.y,v.z);uvs.push(u.getX(i),u.getY(i))}const c=g.index?g.index.count:p.count;for(let i=0;i<c;i+=3){const t=[0,1,2].map(j=>(g.index?g.index.getX(i+j):i+j)+b);if(fl)t.reverse();ix.push(...t)}}
   ge.setAttribute('position',new T.Float32BufferAttribute(po,3));ge.setAttribute('normal',new T.Float32BufferAttribute(no,3));ge.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));ge.setIndex(ix)}
  let me;if(self){me=q.a;me.geometry=ge;me.material=q.m}else{for(const o of q.l)o.parent.remove(o);me=new T.Mesh(ge,q.m);q.a.add(me)}LM.push({me,...q})}}
/* lab.json: Formen aller Teile mit Lichtkarten-Koordinaten, 16 Bit je Wert (Aufbau: Anzahl, je Teil Punkte+Indizes, dann min/Spanne und Daten) */
const fill=(bin,LM)=>{const h=new Uint32Array(bin,0,1+LM.length*2);if(h[0]!==LM.length)throw new Error('lab.json passt nicht: '+h[0]+' / '+LM.length);let o=4*(1+LM.length*2);const take=(A,n)=>{const a=new A(bin,o,n);o+=Math.ceil(n*A.BYTES_PER_ELEMENT/4)*4;return a},un=(q,k,n,s)=>{const f=new Float32Array(n*s);for(let i=0;i<f.length;i++)f[i]=q[k+i%s]+q[k+s+i%s]*(a16[i]/65535);return f};let a16;
 LM.forEach(({me},i)=>{const n=h[1+i*2],c=h[2+i*2],g=me.geometry,q=take(Float32Array,10);a16=take(Uint16Array,n*3);g.setAttribute('position',new T.BufferAttribute(un(q,0,n,3),3));g.setAttribute('normal',new T.BufferAttribute(take(Int8Array,n*4),4,true));a16=take(Uint16Array,n*2);g.setAttribute('uv',new T.BufferAttribute(un(q,6,n,2),2));g.setAttribute('uv2',new T.BufferAttribute(take(Uint16Array,n*2),2,true));g.setIndex(new T.BufferAttribute(take(n<65536?Uint16Array:Uint32Array,c),1));g.computeBoundingSphere();if(me.material.userData.rug)for(let j=1;j<6;j++){const n=me.material.clone();n.userData={room:me.material.userData.room,fur:j/5};patch(n);const o=new T.Mesh(g,n);o.position.copy(me.position);o.position.y+=j*.0033;me.parent.add(o);furs.push(o)}})};if(!RAW){fill(bin,LM.filter(q=>q.room<9));bin=null}
let deepOk=RAW?1:0,deepP=null;const deep=()=>deepP||(deepP=RAW?Promise.resolve():Promise.all([fetch('lab2.json'+QV).then(r=>{if(!r.ok)throw new Error('Fehlt: lab2.json');return r.json()}).then(j=>{const t=atob(j.data),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);fill(u.buffer,LM.filter(q=>q.room>8))}),...['j','k','l','m','n'].map((c,i)=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const t=LMX[9+i];t.image=im;t.anisotropy=Math.min(8,maxA);t.needsUpdate=true;ok()};im.onerror=()=>no(new Error('Fehlt: light_'+c));im.src='light_'+c+'.webp'+QV}))]).then(()=>{deepOk=1;lastV=''},e=>{deepP=null;throw e}));

mk.lp=mk.lp.map(m=>sw.get(m)||m);mk.ml=sw.get(mk.ml)||mk.ml;
/* ---------- Film-Look: Überstrahlung, Tonwerte, Vignette, Korn ---------- */
let qual=1;
const post=(()=>{const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));tri.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2));const s2=new T.Scene(),c2=new T.Camera(),q=new T.Mesh(tri);q.frustumCulled=false;s2.add(q);
 const mk=(f,u)=>new T.ShaderMaterial({vertexShader:V,fragmentShader:'varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false});
 const down=mk('uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(t,v+o*p).rgb,vec3(24.));}c*=.25;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.6,l);}gl_FragColor=vec4(c,1.);}',{t:{value:null},p:{value:new T.Vector2()},k:{value:0}});
 const up=mk('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=texture2D(t,v+o*p).rgb*2.;}c+=texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v-vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v-vec2(0.,p.y*2.)).rgb;gl_FragColor=vec4(c/16.*.85,1.);}',{t:{value:null},p:{value:new T.Vector2()}});up.blending=T.AdditiveBlending;up.transparent=true;
 const fin=mk(`uniform sampler2D t,b;uniform vec2 p;uniform float s,ex;
 vec3 aces(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*(c/.6);c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(B*c,0.,1.);}
 float h(vec2 a){return fract(sin(dot(a,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec3 c=texture2D(t,v).rgb,n=(texture2D(t,v+vec2(p.x,0.)).rgb+texture2D(t,v-vec2(p.x,0.)).rgb+texture2D(t,v+vec2(0.,p.y)).rgb+texture2D(t,v-vec2(0.,p.y)).rgb)*.25;c=max(c+clamp(c-n,-.12*c,.12*c+.002)*.9,0.);
 c+=texture2D(b,v).rgb*.055;vec2 d=v-.5;c*=1.-dot(d,d)*.62;c=aces(c*ex);c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.86);c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
 c+=(h(v*917.+s)+h(v*613.-s)-1.)*.017*(1.-.6*c.g);gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},p:{value:new T.Vector2()},s:{value:0},ex:{value:1}});
 const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter},main=new T.WebGLRenderTarget(4,4,{...o,samples:4,stencilBuffer:true}),L=[0,1,2,3,4,5].map(()=>new T.WebGLRenderTarget(4,4,{...o,depthBuffer:false}));
 const pass=(m,rt)=>{q.material=m;R.setRenderTarget(rt);R.render(s2,c2)};
 return {fin,size(w,h){main.setSize(w,h);L.forEach((l,i)=>l.setSize(Math.max(2,w>>i+1),Math.max(2,h>>i+1)))},render(t){R.autoClear=true;R.setRenderTarget(main);R.render(sc,cam);let a=main;L.forEach((l,i)=>{down.uniforms.t.value=a.texture;down.uniforms.p.value.set(.5/a.width,.5/a.height).multiplyScalar(i?1:1.5);down.uniforms.k.value=i?0:1;pass(down,l);a=l});R.autoClear=false;for(let i=5;i>0;i--){up.uniforms.t.value=L[i].texture;up.uniforms.p.value.set(1/L[i].width,1/L[i].height);pass(up,L[i-1])}R.autoClear=true;fin.uniforms.t.value=main.texture;fin.uniforms.b.value=L[0].texture;fin.uniforms.p.value.set(1/main.width,1/main.height);fin.uniforms.s.value=calm?1:t%10;pass(fin,null)}}})();
/* Spiegelbild: die Szene noch einmal von unter dem Boden gesehen */
const roomG=[2,3,4,5,6,7,8,9,10,11,12,13].map(n=>sc.children.filter(o=>o.isGroup&&o.userData.room===n));
/* Räume hinter geschlossenen Türen und weit entfernten Teppichflor weglassen */
const DOORS=['door','haus','tres','t4','t5','t6','t7',null,'t9','t10','t11','t12'];let lastV='';
function seen(n){const v=Array(14).fill(0);v[n]=1;for(let i=n,h=0;i<13&&h<3&&DOORS[i-1]&&A[DOORS[i-1]][0]>.004;i++,h++)v[i+1]=1;for(let i=n,h=0;i>1&&h<3&&DOORS[i-2]&&A[DOORS[i-2]][0]>.004;i--,h++)v[i-1]=1;return v}
function cull(){const x=cam.position.x,z=cam.position.z,n=rmOf(cam.position),v=seen(n);for(const q of LM)q.me.visible=!!v[q.room];roomG.forEach((l,i)=>l.forEach(o=>o.visible=!!v[i+2]));furs.forEach((f,i)=>f.visible=v[f.material.userData.room||1]&&Math.hypot(x-(i<5?.1:2.4),z-(i<5?-.9:-6.1))<3.3);
 const k=v.join('');if(k!==lastV){lastV=k;if(n>7)deep();for(let r=4;r<14;r++){if(v[r]&&!ENV[r]&&pg&&(r<9||deepOk))capRoom(r);if(!v[r]&&Math.abs(r-n)>1)LMX[r]?.dispose()}}}
/* Spiegelungen der neuen Räume erst aufnehmen, wenn man sie zum ersten Mal sieht */
let pg=null;function capRoom(r){const b=RB[r],rt=new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),cc=new T.CubeCamera(.05,60,rt),dv=dust.visible,hv=hero.g.visible;hero.g.visible=false;cc.position.set((b[0]+b[1])/2,1.5,(b[2]+b[3])/2);dust.visible=false;sc.add(cc);cc.update(R,sc);sc.remove(cc);dust.visible=dv;hero.g.visible=hv;ENV[r]=pg.fromCubemap(rt.texture).texture;rt.dispose();light(A.dark[0])}
const mirror=(()=>{const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true}),vc=new T.PerspectiveCamera(),f=new T.Vector3(),p=new T.Vector3(),fl=LM.filter(q=>q.m.userData.mir);mir.t.value=rt.texture;let on=1;
 return {size(w,h){rt.setSize(Math.max(8,w>>1),Math.max(8,h>>1))},off(){on=0;mir.on.value=0},get on(){return on},render(){if(!on)return;cam.updateMatrixWorld();cam.getWorldPosition(p);cam.getWorldDirection(f);vc.position.set(p.x,-p.y,p.z);vc.up.set(0,1,0).applyQuaternion(cam.quaternion);vc.up.y*=-1;vc.lookAt(p.x+f.x,-p.y-f.y,p.z+f.z);vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrix.elements[8]*=-1;vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
  mir.m.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);const v=fl.map(q=>q.me.visible),d=dust.visible,mv=vc.matrixAutoUpdate;fl.forEach(q=>q.me.visible=false);dust.visible=false;pOn.value=0;const fv=furs.map(f=>f.visible);furs.forEach(f=>f.visible=false);const a=R.autoClear;R.autoClear=true;R.setRenderTarget(rt);R.render(sc,vc);R.autoClear=a;pOn.value=1;furs.forEach((f,i)=>f.visible=fv[i]);fl.forEach((q,i)=>q.me.visible=v[i]);dust.visible=d;mir.on.value=1}}})();
/* ---------- Kamera ---------- */
const FO={shelf:[[-2.15,1.85,-2.72],[0,0,1],1.35,1.2],drawer:[[-2.15,.68,-2.1],[0,.42,1],1.15,.62],robot:[[.02,.92,-1.65],[0,.06,1],.95,1.3],cab:[[3.0,1.28,-1.7],[-1,.16,0],1.15,1.35],plant:[[-2.6,.98,-1.25],[.62,.16,.8],1,1.15],clock:[[0,2.03,-2.8],[0,-.05,1],.75,.95],door:[[1.2,1.42,-2.9],[0,0,1],.42,.52],glow:[[-.05,2.35,-2.8],[0,-.12,1],2,1.3],inside:[[-2.13,.58,-1.97],[.05,1,.62],.8,.5],tele:[[1.5,1.25,-8.1],[.5,.12,1],1.5,1.9],karte:[[-1.45,1.7,-5.1],[1,0,0],1,1.3],klang:[[-1.15,1.2,-4.1],[1,.32,0],1.35,1.45],waage:[[5.1,1.12,-4.95],[-1,.16,0],1.15,1],truhe:[[4.95,.5,-7],[-1,.6,.1],1.5,1.2],haus:[[5.45,1.1,-8.35],[-1,.05,.5],1.3,2.4],strom:[[7.35,1.5,-11.1],[0,.02,1],1.12,1.18],krug:[[8.7,1.32,-5.9],[0,.1,-1],1.45,1.35],funk:[[10.05,1.42,-10.95],[0,.06,1],1.15,1.45],tresor:[[11.6,1.3,-8.4],[-1,.03,0],3.1,2.3],exit:[[1.98,1.25,-2.9],[-.1,.05,1],1.5,2.5],...more.FO};
let yaw=0,pit=-.04,zoom=1,foc=null,ins={r:0,b:0},W=1,Hh=1,moving=1;const P=new T.Vector3(0,1.6,2.75),tp=P.clone(),keys={},stick=[0,0],vel=[0,0];const rmOf=p=>p.z>20?(p.z>29.88?(p.x>12.36?11:p.x>6.12?10:9):p.x>12.36?12:13):p.z<-11.32?(p.x>18.16?6:p.x>11.92?7:8):p.x>18.16?5:p.x>11.9?4:p.x>5.62?3:p.z<-3.12?2:1;let vm=0,hov=0,hin=0,hx=0,hl=null;const VM=[0,[2.4,0,.38],[1.55,-.55,.16],[1.55,.55,.16]];let goal=null,walked=0,stuck=0,tq=new T.Quaternion(),cq=new T.Quaternion(),tmp=new T.Object3D();tmp.rotation.order='YXZ';
let moved=0,offx=0,offy=0,vrOn=0;
const size=()=>{W=canvas.clientWidth||1;Hh=canvas.clientHeight||1;const r=Math.min(devicePixelRatio||1,2,Math.sqrt(4.6e6/(W*Hh)))*qual;R.setPixelRatio(r);R.setSize(W,Hh,false);post.size(Math.round(W*r),Math.round(Hh*r));mirror.size(Math.round(W*r),Math.round(Hh*r));aim()};
const fovV=()=>{const a=W/Hh,base=a<1.35?2*Math.atan(Math.tan(.6)/Math.max(a,.42)):.96;return Math.min(base,1.5)*(foc?1:zoom)};
const REC=[[-3.1,-1.2,-3,-2.12],[2.86,3.5,-2.3,-1.1],[1.25,3.5,2.95,4],[2.88,3.5,-.08,1.18],[2.9,3.5,2,2.7],[4.62,5.5,-7.5,-6.5],[4.8,5.5,-5.65,-4.25],[-1.5,-.72,-4.75,-3.45],[3.5,4.7,-3.9,-3.2],[7.9,9.5,-6.25,-5.6],[9.5,10.7,-11.2,-10.5],[10.9,11.74,-11.2,-9.8],[10.9,11.74,-6.4,-5.6],[5.8,6.9,-6.25,-5.6],[2.75,3.5,-3.7,-3.2],[5.74,6.62,-11.2,-10.45],[8.25,9.25,-11.2,-10.68],[5.74,6.08,-10.08,-9.42],...more.REC],CIR=[[.02,-1.85,.42],[-2.62,-1.3,.42],[-2.9,3.35,.34],[-2.5,2.5,.42],[-3.05,1.42,.2],[-3,-.35,.25],[-.86,-2.5,.22],[1.55,-8.1,.36],[-.75,-8.35,.42],[-1.1,-6.9,.25],[.42,-8.76,.22],[-1.05,-7.6,.2],[9.45,-10.2,.2],[5.98,-7.35,.17],[9.85,-6.05,.2],...more.CIR],PRAD=.27;
const ZONES=[[-3.1,3.1,-2.6,3.6],[-1.1,5.1,-8.8,-3.6,'door'],[1.7,2.26,-3.8,-2.4,'door'],[6.14,11.34,-10.8,-6,'haus'],[4.9,6.4,-8.5,-8.2,'haus'],[12.44,17.64,-10.8,-6,'frei'],[11.2,12.6,-8.55,-8.25,'frei'],[18.68,23.88,-10.8,-6,'t4'],[17.5,18.8,-7.05,-6.75,'t4'],[18.68,23.88,-16.64,-11.84,'t5'],[22.35,22.65,-11.95,-10.7,'t5'],[12.44,17.64,-16.64,-11.84,'t6'],[17.5,18.8,-15.75,-15.45,'t6'],[6.2,11.4,-16.64,-11.84,'t7'],[11.3,12.6,-13.15,-12.85,'t7'],[.4,5.6,30.4,35.2,'ende'],[5.5,6.75,34.05,34.35,'t9'],[6.64,11.84,30.4,35.2,'t9'],[11.7,13,34.15,34.45,'t10'],[12.88,18.08,30.4,35.2,'t10'],[17.53,17.83,29.25,30.5,'t11'],[12.88,18.08,24.56,29.36,'t11'],[11.7,13,25.51,25.81,'t12'],[6.64,11.84,24.56,29.36,'t12']];
/* hält dich im Raum und schiebt dich an Möbeln vorbei */
function solid(p){for(let n=0;n<3;n++){for(const [x,z,r] of CIR){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz)||1e-3,m=r+PRAD;if(d<m){p.x=x+dx/d*m;p.z=z+dz/d*m}}
 for(const [a,b,c,d] of REC){const l=p.x-(a-PRAD),r=b+PRAD-p.x,u=p.z-(c-PRAD),o=d+PRAD-p.z;if(l>0&&r>0&&u>0&&o>0){const m=Math.min(l,r,u,o);if(m===l)p.x=a-PRAD;else if(m===r)p.x=b+PRAD;else if(m===u)p.z=c-PRAD;else p.z=d+PRAD}}
 let b=null;for(const [x0,x1,z0,z1,c] of ZONES){if(c&&!(S&&S.f[c]))continue;const x=Math.max(x0,Math.min(x1,p.x)),z=Math.max(z0,Math.min(z1,p.z)),d=(x-p.x)**2+(z-p.z)**2;if(!b||d<b[2])b=[x,z,d]}p.x=b[0];p.z=b[1]}}
const clear=(x,z)=>{let ok=0;for(const [x0,x1,z0,z1,c] of ZONES){if(c&&!(S&&S.f[c]))continue;if(x>x0-.15&&x<x1+.15&&z>z0-.15&&z<z1+.15){ok=1;break}}if(!ok)return 0;for(const [a,b,c,d] of REC)if(x>a-.06&&x<b+.06&&z>c-.06&&z<d+.06)return 0;for(const [a,b,r] of CIR)if(Math.hypot(x-a,z-b)<r+.06)return 0;return 1};
function boom(){const V=VM[vm],cp=Math.cos(pit),s=Math.sin(yaw),c=Math.cos(yaw),dx=s*cp*V[0]+c*V[1],dz=c*cp*V[0]-s*V[1],dy=V[2]-Math.sin(pit)*V[0];let k=0;for(let i=1;i<=18;i++){if(!clear(P.x+dx*i/18,P.z+dz*i/18))break;k=i/18}k=Math.max(0,k-.04);const up=(1-k)*(1-k);tp.set(P.x+dx*k,Math.max(.45,Math.min(2.75,P.y+dy*k+up*.75)),P.z+dz*k);if(up>.001){tmp.rotation.set(pit-up*.55,yaw,0);tq.copy(tmp.quaternion)}}
function walk(dt){
 let f=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-stick[1],r=(keys.d?1:0)-(keys.a?1:0)+stick[0];const tu=(keys.arrowleft||keys.q?1:0)-(keys.arrowright||keys.e?1:0);
 if(tu){yaw+=tu*dt*1.9}
 let wx=0,wz=0;if(f||r){goal=null;const l=Math.max(1,Math.hypot(f,r)),s=Math.sin(yaw),c=Math.cos(yaw);wx=(-s*f+c*r)/l;wz=(-c*f-s*r)/l}
 else if(goal){const dx=goal[0]-P.x,dz=goal[1]-P.z,d=Math.hypot(dx,dz);if(d<.08||stuck>.5)goal=null;else{const q=Math.min(1,d/.35);wx=dx/d*q;wz=dz/d*q}}
 const a=1-Math.exp(-dt*9);vel[0]+=(wx*1.9-vel[0])*a;vel[1]+=(wz*1.9-vel[1])*a;const v=Math.hypot(...vel);
 if(v>.03){const ox=P.x,oz=P.z;P.x+=vel[0]*dt;P.z+=vel[1]*dt;solid(P);const m=Math.hypot(P.x-ox,P.z-oz);stuck=m<v*dt*.3?stuck+dt:0;const b=walked;walked+=m;if((b/.68|0)!==(walked/.68|0))opt.step?.()}else stuck=0;
 if(hov&&hin&&Math.abs(hx)>.82){yaw-=Math.sign(hx)*(Math.abs(hx)-.82)/.18*1.7*dt;aim()}else if(v>.03||tu)aim()}
function aim(){
 const f=foc&&FO[foc];
 if(!f){tmp.rotation.set(pit,yaw,0);tq.copy(tmp.quaternion);vm?boom():tp.copy(P);return}
 const v=fovV(),aw=(W-ins.r)/W,ah=(Hh-ins.b-ins.t)/Hh,th=Math.tan(v/2),ds=Math.min(4.6,Math.max(f[3]/2/(th*ah),f[2]/2/(th*W/Hh*aw)));
 const t=new T.Vector3(...f[0]),n=new T.Vector3(...f[1]).normalize();tp.copy(t).addScaledVector(n,ds);if(f[0][0]>11.9||f[0][2]<-11.32||f[0][2]>20){const b=RB[rmOf({x:f[0][0],z:f[0][2]})];tp.x=Math.max(b[0]+.26,Math.min(b[1]-.26,tp.x));tp.z=Math.max(b[2]+.26,Math.min(b[3]-.26,tp.z))}else if(f[0][0]>5.6){tp.x=Math.max(6,Math.min(11.4,tp.x));tp.z=Math.max(-10.9,Math.min(-5.9,tp.z))}else if(f[0][2]>-3.1)tp.x=Math.max(-3.3,Math.min(3.3,tp.x));else{tp.x=Math.max(-1.3,Math.min(5.3,tp.x));tp.z=Math.min(-3.35,Math.max(-9,tp.z))}tp.y=Math.min(2.9,tp.y);
 const m=new T.Matrix4().lookAt(tp,t,cam.up);tq.setFromRotationMatrix(m)}
ins.t=60;

/* ---------- Bewegte Teile ---------- */
const A={};for(const k of ['drawer','cab','jaw','bird','door','eye','dark','uv','bat','hatch','lid','haus','tilt','strom','tres',...more.keys])A[k]=[0,0];
let lf=0,slow=0,away=1,mins=720,mCur=720,S=null,first=1;
const ro=new ResizeObserver(size);ro.observe(canvas);
/* ---------- Spielfigur: nur zu sehen, wenn die Kamera hinter dir steht ---------- */
const mkHero=(jacke,who)=>{const g=grp(0,0,0,sc),all=[],F=o=>{const m=free({roughness:.7,...o},1);all.push(m);return m},skin=F({color:'#e3b18e',roughness:.55}),coat=F({color:jacke||'#eef1f2',roughness:.62}),trou=F({color:'#2c3e5a',roughness:.85}),shoe=F({color:'#8a3324',roughness:.5}),hair=F({color:'#4a2f1c',roughness:.92}),pack=F({color:'#e0a02a',roughness:.6}),dark=F({color:'#2a2d30',roughness:.6}),lens=F({color:'#63f0c4',roughness:.1,emissive:'#1c6b55',emissiveIntensity:.7});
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
 return {g,all,tick(dt,t){const Q=who||P,on=who?1:vm>0&&!foc&&Math.hypot(cam.position.x-P.x,cam.position.z-P.z)>.5;g.visible=on;if(!on){was=0;return}const v=who?who.v:Math.hypot(vel[0],vel[1]),r=rmOf(Q);if(!was||Math.hypot(Q.x-lx,Q.z-lz)>.6){was=1;hd0=g.rotation.y=who?who.yaw:yaw}lx=Q.x;lz=Q.z;if(r!==rm){rm=r;all.forEach(m=>m.userData.room=r);who?licht(all,r):light(A.dark[0])}
  if(who)hd0=who.yaw;else if(v>.12)hd0=Math.atan2(-vel[0],-vel[1]);let d=hd0-g.rotation.y;d-=Math.round(d/(PI*2))*PI*2;g.rotation.y+=d*(calm?1:1-Math.exp(-dt*11));g.position.set(Q.x,0,Q.z);
  amp+=(Math.min(1,v/1.5)-amp)*(1-Math.exp(-dt*9));ph=(who?who.w:walked)/1.36*PI*2;const w=Math.sin(ph)*amp,m=calm?0:1;legs[0].rotation.x=w*.62;legs[1].rotation.x=-w*.62;arms[0].rotation.x=-w*.5;arms[1].rotation.x=w*.5;b.position.y=Math.abs(Math.cos(ph))*.022*amp*m;b.rotation.x=-.05*amp;hd.rotation.x=.05*amp+Math.sin(t*.8)*.02*m*(1-amp);hd.rotation.y=Math.sin(t*.45)*.12*m*(1-amp);tor.scale.x=1+Math.sin(t*1.7)*.008*m;sd.scale.setScalar(1-b.position.y*3)}}};
const hero=mkHero();
/* ---------- Freunde: eigene Figuren mit Namensschild ---------- */
const licht=(all,r)=>{const e=r>3?ENV[r]||envD:r===3?envD:r===2?envC:A.dark[0]<.5?envA:envB;all.forEach(m=>{if(m.envMap!==e){m.envMap=e;m.needsUpdate=true}m.envMapIntensity=r>3?1.5:1.1})};
const MATE=new Map(),mateSet=L=>{for(const [id,m] of MATE)if(!L.some(l=>l.id===id)){sc.remove(m.h.g);MATE.delete(id)}for(const l of L){let m=MATE.get(l.id);if(!m){const w={x:l.x,z:l.z,yaw:l.yaw,v:0,w:0};m={w,h:mkHero(l.c,w),l};const t=ct(512,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.font='800 62px Nunito,Arial';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='#000b';g.strokeText(l.name,W/2,H/2,W-20);g.fillStyle='#fff';g.fillText(l.name,W/2,H/2,W-20)},0);const sp=new T.Sprite(new T.SpriteMaterial({map:t,depthWrite:false}));sp.scale.set(.9,.225,1);sp.position.y=1.98;m.h.g.add(sp);MATE.set(l.id,m)}m.l=l}},mateTick=(dt,t)=>{for(const m of MATE.values()){const w=m.w,l=m.l,k=1-Math.exp(-dt*9),ox=w.x,oz=w.z;if(Math.hypot(l.x-w.x,l.z-w.z)>3){w.x=l.x;w.z=l.z}else{w.x+=(l.x-w.x)*k;w.z+=(l.z-w.z)*k}const d=Math.hypot(w.x-ox,w.z-oz);w.w+=d<1?d:0;w.v+=(Math.min(2,d/Math.max(dt,.001))-w.v)*k;w.yaw=l.yaw;m.h.tick(dt,t)}};
const mats=new Set();sc.traverse(o=>{if(o.material?.isMeshStandardMaterial)mats.add(o.material)});
const lit=[0,0,0,0],barT=[0,0,0,0,0],tv=new T.Vector3();let wOn=[],lq3=[0,0],lo3=[],ml3=0;let last=performance.now(),fr=0;
door.sign.color.setScalar(1.5);const DIM=.22;let envA=null,envB=null,envC=null,envD=null;
function light(d){const L=1-d,w=1-(1-DIM)*d;uMix.value.set(L*PR.mix[0],w*PR.mix[1]);uEnv.value=1+d*3;bulb.color.setRGB(26*L+.02,17*L+.02,8.5*L+.02);view.all.forEach(m=>{const r=m.userData.w;m.uniforms.k.value=r===1?w:1;m.uniforms.rk.value=(r===1?Math.max(.05,L):1)*(m.uniforms.cube.value.isRenderTargetTexture?1:0)});drawer.lamp.bulb.material.color.setRGB(9*L+.02,6.4*L+.02,3.4*L+.02);drawer.lamp.sh.material.emissiveIntensity=1.1*L;glow.material.color.setScalar(2.2);
 if(envA){const k=d<.5?1-1.5*d:1,e=d<.5?envA:envB;mats.forEach(m=>{const rm=m.userData.room||1,r=rm===2;const q3=rm===3;m.envMap=rm>3?ENV[rm]||envD:q3?envD:r?envC:e;m.envMapIntensity=(rm>3?(m.userData.free?1.5:1):q3?.35+.65*A.strom[0]:r?1:k)*(m===glass?2.6:m.metalness>.8&&!m.metalnessMap?1.9:1)})}}
/* Spiegelungen: der Raum fotografiert sich selbst */
function capture(){const cubeRT=()=>new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),ra=cubeRT(),rc=cubeRT(),rx=cubeRT();pg=new T.PMREMGenerator(R);dust.visible=glow.visible=false;const s=(d,p,rt)=>{light(d);const cc=new T.CubeCamera(.05,60,rt);cc.position.set(...p);sc.add(cc);cc.update(R,sc);sc.remove(cc);return pg.fromCubemap(rt.texture).texture};const p=[0,1.5,.5];envB=s(1,p,rx);const c=s(0,[2,1.5,-6.2],rc);mix3.value.x=1;const d=s(0,[8.74,1.5,-8.4],rx),a=s(0,p,ra);envA=a;envC=c;envD=d;view.all.forEach(m=>{if(m.userData.w<3)m.uniforms.cube.value=m.userData.w===2?rc.texture:ra.texture});dust.visible=glow.visible=true;rx.dispose();light(0)}
function frame(now){
 requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000,k=calm?1:1-Math.exp(-dt*4.5);let ch=0;
 for(const q in A){const a=A[q],d=a[1]-a[0];if(Math.abs(d)>.0005){a[0]+=d*(calm||first?1:1-Math.exp(-dt*3.2));ch=1}else a[0]=a[1]}
 if(!foc)walk(dt);const kk=first||vrOn&&!foc?1:foc?k:vm?1-Math.exp(-dt*9):away>.02?k:1-Math.exp(-dt*22);away=foc?1:cam.position.distanceTo(tp);cam.position.lerp(tp,kk);if(!foc&&!calm&&!vm)cam.position.y+=Math.sin(walked/.68*PI*2)*.0035*Math.min(1,Math.hypot(...vel));hero.tick(dt,t);mateTick(dt,t);cq.slerp(tq,kk);cam.quaternion.copy(cq);if(!calm){const q=foc?.35:1;tmp.rotation.set((Math.sin(t*.9)+Math.sin(t*2.3)*.4)*.0014*q,(Math.sin(t*.7+1)+Math.sin(t*1.9)*.4)*.0017*q,Math.sin(t*.5)*.0012*q);cam.quaternion.multiply(tmp.quaternion)}
 const fv=fovV()*180/PI;cam.fov+=(fv-cam.fov)*(first?1:k);cam.aspect=W/Hh;
 const ox=vrOn?0:ins.r/2,oy=vrOn?0:(ins.b-(foc?ins.t:0))/2;if(vrOn)offx=offy=0;offx+=(ox-offx)*(first?1:k);offy+=(oy-offy)*(first?1:k);cam.setViewOffset(W,Hh,offx,offy,W,Hh);
 if(ch||first){
  drawer.position.z=-2.19+A.drawer[0]*.34;drawer.bat.visible=!(S&&S.f.bat);
  cab.d.forEach(d=>d.p.rotation.y=d.s*A.cab[0]*1.95);cab.light.intensity=A.cab[0]*.5;
  obs.hl.rotation.x=-A.hatch[0]*1.9;obs.lid.rotation.x=-A.lid[0]*1.25;obs.door.rotation.y=-A.haus[0]*1.35;{const q=A.strom[0];mix3.value.x=(.3+.7*q)*(PR.mix[3]??1);mk.bulb.color.setRGB(2+24*q,1.2+16*q,.5+8*q);mk.vd.rotation.y=-A.tres[0]*1.75;mk.wh.rotation.z=-A.tres[0]*5;mk.sun.intensity=A.ende[0]*260}door.p.rotation.y=A.door[0]*1.45;door.light.intensity=A.door[0]*2.5;
  clk.door.rotation.y=-A.bird[0]*1.9;clk.bird.position.z=A.bird[0]*.17;
  plant.torch.visible=!(S&&S.f.plant);
  light(A.dark[0]);uv.intensity=A.uv[0]*26;glow.material.opacity=A.uv[0];dust.material.opacity=.35*(1-A.dark[0]);door.sw.rotation.x=.45-A.dark[0]*.9}
 /* Leben im Raum */
 const mv=calm?0:1,e=A.eye[0];
 plant.big.position.y=1.1+Math.sin(t*1.3)*.012*mv;plant.trap.set((.45+.55*A.jaw[0])*(1+Math.sin(t*(A.jaw[0]>.5?2.1:1))*.12*mv)*(A.jaw[0]>.5?1:.25));plant.big.rotation.y=Math.sin(t*.6)*.1*mv;
 rob.eye.color.setRGB(.02+.35*e,.05+1.1*e,.07+1.05*e);rob.ant.emissiveIntensity=e*(1.2+Math.sin(t*3)*.8*mv);const bl=(t%4.2)<.12&&mv?.1:1;rob.eyes.forEach(q=>q.scale.y=(e<.5?.12:1)*bl);rob.mouth.visible=e>.5;rob.head.rotation.y=e*Math.sin(t*.7)*.14*mv;rob.head.rotation.x=.2*(1-e);
 rob.arm[1].a.rotation.z=.12+e*2.2+(e>.5?Math.sin(t*4)*.14*mv:0);
 rob.btn.forEach((m,i)=>{m.emissiveIntensity=lit[i]?2.6:e*.22});
 let dm=mins-mCur;if(dm>360)dm-=720;if(dm<-360)dm+=720;mCur+=dm*(calm||first?1:1-Math.exp(-dt*9));clk.m.rotation.z=-(mCur%60)*PI/30;clk.h.rotation.z=-mCur*PI/360;clk.pen.rotation.z=A.bird[0]*Math.sin(t*3.6)*.22*mv;
 obs.bars.forEach((b,i)=>{barT[i]*=.88;b.position.y=.852-barT[i]*.014});{const w=A.tilt[0]+(calm?0:Math.sin(t*2.1)*.05*Math.min(1,Math.abs(A.tilt[0]-A.tilt[1])*3));obs.beam.rotation.z=w*.2;obs.pan.forEach((p,i)=>{const s=i?1:-1;p.position.set(Math.cos(w*.2)*.34*s,.47+Math.sin(w*.2)*.34*s,0)})}
 obs.w.forEach((o,i)=>{const n=wOn.indexOf(i+1);if(n<0)tv.copy(o.userData.home);else tv.set(obs.pan[1].position.x+[-.045,.045,-.045,.045][n],obs.pan[1].position.y-.289,[-.045,-.045,.045,.045][n]);o.position.lerp(tv,first||calm?1:1-Math.exp(-dt*9))});
 if(!calm){swT.value=t%3600;const a=Math.sin(swT.value*.85)*.014,b=Math.sin(swT.value*.67+1)*.009;PEN.forEach(([o,x,z])=>{o.position.x=x+a;o.position.z=z+b})}
 mk.ge.forEach(([o,v])=>o.rotation.z=t*v*3*A.strom[0]*mv);mk.li.forEach((o,i)=>{const w=Math.max(.0005,lq3[i]*.1);o.scale.y+=(w-o.scale.y)*(first||calm?1:1-Math.exp(-dt*6));o.visible=o.scale.y>.003});mk.lp.forEach((m,i)=>m.emissiveIntensity+=((lo3[i]?2.4:0)-m.emissiveIntensity)*(calm?1:1-Math.exp(-dt*16)));mk.ml.emissiveIntensity=ml3?5:0;mk.cr.forEach((k,i)=>{k.m.emissiveIntensity=.7+Math.sin(t*2+i)*.2*mv});
 cab.bub.forEach((b,i)=>{const q=(t*(.5+i*.13)+i*.3)%1;b.scale.setScalar(mv?Math.sin(q*PI):.6)});
 if(Math.abs(yaw)>1.2&&fr%3==0||first)plasma.arcs.forEach((l,i)=>{const p=l.geometry.attributes.position,a=t*.5+i*2.4,b=Math.sin(t*.7+i)*1.2;for(let j=0;j<9;j++){const r=.03+j/8*.135,n=j&&j<8?.014:0;p.setXYZ(j,Math.cos(a)*Math.cos(b)*r+(Math.random()-.5)*n,Math.sin(b)*r+(Math.random()-.5)*n,Math.sin(a)*Math.cos(b)*r+(Math.random()-.5)*n)}p.needsUpdate=true});
 dust.rotation.y=Math.sin(t*.05)*.08*mv;dust.position.y=Math.sin(t*.2)*.05*mv;
 more.frame(t,A,calm||first?1:1-Math.exp(-dt*10));if(lk&&fr%5===0){const a=!foc&&!!at();if(a!==lkAim){lkAim=a;opt.aim?.(a)}}
 if(!calm)flames.forEach((f,i)=>{f.scale.set(1,1+.16*Math.sin(t*9+i*2)+.1*Math.sin(t*23+i),1);f.rotation.z=.07*Math.sin(t*3.1+i*4)});cull();got.tick(now);first=0;fr++;if(!calm)view.all.forEach(m=>m.uniforms.tm.value=t%600);if(!vrOn)mirror.render();post.render(t);
 const ms=now-lf;lf=now;if(ms<200){slow+=((ms>27?1:0)-slow)*.02;if(slow>.6&&qual>.55&&fr>90){if(mirror.on)mirror.off();else if(pOn.value){pOn.value=0;furs.forEach(f=>f.visible=false);furs.length=0}else{qual*=.85;size()}slow=0}}}

/* ---------- Fundstücke: schweben kurz vor dem Gesicht ---------- */
const got=(()=>{const g=grp(0,0,-.3,cam),it={},N=(o)=>{const m=new T.MeshPhysicalMaterial({envMapIntensity:1.5,roughness:.35,...o});return m},gold=N({color:'#ffc93c',metalness:1,roughness:.2,emissive:'#5a3c04',emissiveIntensity:.4}),blk=N({color:'#1c2324',roughness:.3,clearcoat:1}),st=N({color:'#d9dde0',metalness:1,roughness:.2}),all=[gold,blk,st];g.visible=false;
 const add=k=>it[k]=grp(0,0,0,g),q=o=>{const m=N(o);all.push(m);return m};
 {const a=add('batterie');cyl(a,blk,.017,.017,.05,0,-.009,0,48);cyl(a,gold,.0172,.0172,.02,0,.026,0,48);cyl(a,st,.0165,.0165,.002,0,.037,0,48);cyl(a,st,.0065,.0065,.006,0,.041,0,32);cyl(a,st,.0165,.0165,.002,0,-.035,0,48);const t=ct(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.moveTo(145,20);c.lineTo(65,140);c.lineTo(120,140);c.lineTo(105,236);c.lineTo(192,108);c.lineTo(134,108);c.fill()},0);for(const r of [0,PI]){const o=mesh(new T.CylinderGeometry(.0174,.0174,.03,24,1,true,-.85,1.7),q({map:t,transparent:true,roughness:.4}),0,-.01,0,a);o.rotation.y=r}}
 for(const k of ['key','hkey']){const a=add(k),h=k==='hkey';if(h)for(let i=0;i<5;i++){const c=mesh(new T.TorusGeometry(.0095,.0032,12,28),gold,Math.sin(i*PI*.4)*.011,.024+Math.cos(i*PI*.4)*.011,0,a)}else mesh(new T.TorusGeometry(.014,.0042,16,44),gold,0,.024,0,a);cyl(a,gold,.0036,.0036,.05,0,-.014,0,24);cyl(a,gold,.0055,.0055,.004,0,.007,0,24);box(a,gold,.013,.006,.004,.007,-.034,0,.001);box(a,gold,.0095,.005,.004,.0055,-.024,0,.001)}
 {const a=add('schleim'),gl=q({color:'#eafff6',roughness:.03,transparent:true,opacity:.28,clearcoat:1,side:T.DoubleSide,depthWrite:false}),sl=q({color:'#4fd02a',roughness:.15,clearcoat:1,emissive:'#2c8a10',emissiveIntensity:.7});lathe(a,sl,[[0,-.034],[.022,-.034],[.0245,-.03],[.0165,-.008],[0,-.008]],0,0,0);lathe(a,gl,[[0,-.0365],[.024,-.0365],[.0275,-.032],[.009,.012],[.008,.03],[.0105,.032]],0,0,0);cyl(a,q({color:'#a8743c',roughness:.9}),.0085,.007,.012,0,.034,0,28);for(let i=0;i<6;i++)sph(a,q({color:'#c4f59a',roughness:.1,emissive:'#5fae30',emissiveIntensity:.5}),.0022+i%3*.0008,Math.sin(i*2.1)*.012,-.03+i*.0035,Math.cos(i*2.1)*.012)}
 {const a=grp(0,0,0,add('lampe'));a.rotation.z=.9;const rd=q({color:'#d3271c',roughness:.3,clearcoat:1});cyl(a,rd,.0095,.0095,.05,0,-.016,0,40);cyl(a,st,.0098,.0098,.003,0,-.041,0,40);cyl(a,rd,.0165,.0098,.018,0,.018,0,40);cyl(a,st,.0168,.0168,.006,0,.03,0,40);cyl(a,new T.MeshBasicMaterial({color:new T.Color(.7,2.6,2.2)}),.015,.015,.002,0,.0335,0,40);box(a,blk,.005,.01,.004,0,-.005,.0095,.001)}
 {const a=add('zettel');const t=ct(256,340,(c,w,h)=>{c.fillStyle='#f3ead0';c.fillRect(0,0,w,h);blot(c,w,h,12,'140,100,50',.2);c.strokeStyle='#2f6fc0';c.lineWidth=9;c.lineCap='round';for(let i=0;i<5;i++){c.beginPath();c.moveTo(80,60+i*55);c.lineTo(215-(i%2)*40,60+i*55);c.stroke()}c.fillStyle='#e5a91c';c.font='54px Arial';for(let i=0;i<5;i++)c.fillText(['★\uFE0E','●','▲','◆','★\uFE0E'][i],18,78+i*55)});const o=new T.PlaneGeometry(.052,.07,12,12),p=o.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getY(i)*70)*.0025+p.getX(i)**2*2);o.computeVertexNormals();mesh(o,q({map:t,roughness:.85,side:T.DoubleSide,envMapIntensity:1.8}),0,0,0,a)}
 {const a=add('linse');mesh(new T.TorusGeometry(.024,.0045,14,44),gold,0,0,0,a);const o=mesh(new T.SphereGeometry(.0225,32,20),q({color:'#cfefff',roughness:.02,transparent:true,opacity:.5,clearcoat:1}),0,0,0,a);o.scale.z=.25}
 {const a=add('scheibe'),t=ct(512,512,(c,w)=>{c.fillStyle='#e9dcb4';c.beginPath();c.arc(256,256,256,0,7);c.fill();c.fillStyle='#b98f3c';c.beginPath();c.arc(256,256,170,0,7);c.fill();c.fillStyle='#2a2110';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<26;i++){c.save();c.translate(256,256);c.rotate(i*PI/13);c.font='800 46px Arial';c.fillText(String.fromCharCode(65+i),0,-214);c.font='800 36px Arial';c.fillText(String.fromCharCode(65+(i+7)%26),0,-138);c.restore()}c.beginPath();c.arc(256,256,16,0,7);c.fill()},0);cyl(a,gold,.03,.03,.003,0,0,0,48).rotation.x=PI/2;mesh(new T.CircleGeometry(.029,48),q({map:t,roughness:.6}),0,0,.002,a)}
 {const a=add('zelle');cyl(a,blk,.015,.015,.056,0,0,0,40);cyl(a,gold,.0153,.0153,.012,0,.024,0,40);cyl(a,q({color:'#51e08a',roughness:.2,emissive:'#2fd070',emissiveIntensity:1.4}),.0154,.0154,.022,0,-.004,0,40);cyl(a,st,.006,.006,.006,0,.033,0,24)}
 for(const [k,c] of [['blau','#2a7bff'],['rot','#ff3a2a']]){const c2=crys(add(k),c,.36);c2.rotation.z=.18;all.push(c2.m)}
 let t0=-1,cur=null;
 return {show(k){if(!it[k])return;for(const n in it)it[n].visible=n===k;cur=it[k];t0=performance.now();const rr=rmOf(P),e=rr>3?ENV[rr]||envD:[0,envA,envC,envD][rr];all.forEach(m=>{if(m.envMap!==e){m.envMap=e;m.needsUpdate=true}});g.visible=true},stop(){g.visible=false;t0=-1},
 tick(now){if(t0<0)return;const u=(now-t0)/1000,a=Math.min(1,u/.45),f=Math.max(0,Math.min(1,(u-2.5)/.55));if(u>3.05){g.visible=false;t0=-1;return}const th=Math.tan(cam.fov*PI/360)*.3,w=th*W/Hh,big=Math.min(1.25,w/.062)*th/.156,pop=calm?1:1+2.2*(a-1)**3+1.2*(a-1)**2,e=calm?0:f*f;g.scale.setScalar(Math.max(.001,big*pop*(1-e*.9)));g.position.set(-w*.8*e,(.12*th)*(1-e)-th*.95*e,-.3);cur.rotation.set(.12,calm?.4:.4+Math.sin(u*1.7)*.75,0)}}})();

/* ---------- Bedienung ---------- */
const ray=new T.Raycaster(),pt=new T.Vector2(),ptr=new Map();let grab=null,mode='',drag=0,pinch=0,downId=null;
let lk=0,lkWant=0,lkHold=0,lkAim=null;
/* Maus festhalten: Sie bleibt im Spiel und dreht die Kamera, gezielt wird mit dem Kreuz in der Bildmitte */
const lock=()=>{if(lk||!hov||lkHold||foc||!canvas.requestPointerLock)return;try{const p=canvas.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(x){}};
document.addEventListener('pointerlockchange',()=>{const on=document.pointerLockElement===canvas;if(on===!!lk)return;lk=on?1:0;hin=0;hl=null;ptr.clear();grab=null;const user=!on&&!lkHold&&!!hov;if(on)lkWant=1;else if(!lkHold)lkWant=0;lkAim=null;opt.locked?.(on,user)});
const at=e=>{if(lk||!e)pt.set(0,0);else{const r=canvas.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2)}cam.updateMatrixWorld();ray.setFromCamera(pt,cam);const rm=rmOf(P),s=subs.filter(o=>o.userData.sub===mode),a=s.length&&ray.intersectObjects(s,false)[0];return a?a.object.userData:ray.intersectObjects(hits.filter(h=>h.userData.room===rm&&!(S&&(S.f.door&&h.userData.id==='door'||S.f.haus&&h.userData.id==='haus'||h.userData.open&&S.f[h.userData.open]))),false)[0]?.object.userData};
canvas.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1){drag=0;const h=foc&&at(e);grab=h&&opt.canPull?.(h.id)?[h.id,e.clientX,e.clientY]:null}pinch=0;try{canvas.setPointerCapture(e.pointerId)}catch(x){}});
canvas.addEventListener('pointermove',e=>{if(lk){if(!foc){const s=fovV()/Hh*.85,c=v=>Math.max(-140,Math.min(140,v||0));yaw-=c(e.movementX)*s;pit=Math.max(-.95,Math.min(.75,pit-c(e.movementY)*s));aim();cq.slerp(tq,.6)}return}const p=ptr.get(e.pointerId);if(!p){if(e.pointerType==='mouse'){canvas.style.cursor=at(e)?'pointer':hov?'default':'grab';const r=canvas.getBoundingClientRect();hin=1;hx=(e.clientX-r.left)/r.width*2-1;if(hov&&!foc&&hl){const s=fovV()/Hh*.85,c=v=>Math.max(-90,Math.min(90,v));yaw-=c(e.clientX-hl[0])*s;pit=Math.max(-.95,Math.min(.75,pit-c(e.clientY-hl[1])*s));aim();cq.slerp(tq,.6)}hl=[e.clientX,e.clientY]}return}
 const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;drag+=Math.abs(dx)+Math.abs(dy);
 if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomBy(pinch/d);pinch=d;return}
 if(grab){A.drawer[1]=Math.max(0,Math.min(1,(e.clientY-grab[2])/Math.min(170,Hh*.22)));return}
 if(foc||drag<7)return;const s=fovV()/Hh*(hov&&e.pointerType==='mouse'?-.85:1.25);yaw+=dx*s;pit=Math.max(-.95,Math.min(.75,pit+dy*s));aim();cq.slerp(tq,.6)});
for(const n of ['pointerleave','pointerdown'])canvas.addEventListener(n,()=>{hin=0;hl=null});addEventListener('blur',()=>{hin=0;hl=null});canvas.addEventListener('contextmenu',e=>e.preventDefault());
const up=e=>{const had=ptr.delete(e.pointerId);if(grab&&drag>=9){const g=grab,o=A.drawer[1]>.35;grab=null;o?onPick(g[0]):A.drawer[1]=0;return}grab=null;if(had&&e.type==='pointerup'&&drag<9&&!ptr.size&&!pinch){const h=at(e);if(h)h.sub?onSub(h.sub,h.id):onPick(h.id);else if(!foc){const o=ray.ray.origin,d=ray.ray.direction;if(d.y<-.05){const t=-o.y/d.y,g={x:o.x+d.x*t,z:o.z+d.z*t};solid(g);goal=[g.x,g.z];stuck=0}}}};
canvas.addEventListener('pointerup',e=>{up(e);if(e.pointerType==='mouse')lock()});canvas.addEventListener('pointercancel',up);
const zoomBy=f=>{zoom=Math.max(.45,Math.min(1.12,zoom*f))};
canvas.addEventListener('wheel',e=>{e.preventDefault();if(!foc)zoomBy(Math.exp(e.deltaY*.001))},{passive:false});

{const v=new T.Vector3();sc.updateMatrixWorld(true);for(const h of [...hits,...subs])h.userData.room=rmOf(h.getWorldPosition(v))}
size();if(!RAW){capture();await new Promise(r=>setTimeout(r,0));requestAnimationFrame(frame)}
return {
 sync(s){S=s;const f=s.f,v=(k,x)=>A[k][1]=x?1:0;v('drawer',f.drawer&&!f.shut);first=first||0;drawer.bat.visible=!f.bat;v('cab',f.cab);v('jaw',!f.plant);v('bird',f.clock);v('door',f.door);v('eye',f.robot);v('dark',s.dark);v('uv',s.dark&&f.plant);v('hatch',f.klang);v('lid',f.truhe);v('haus',f.haus);v('strom',f.strom);v('tres',f.frei);for(const k of more.keys)v(k,f[k]);more.sync(f);mk.cr[0].visible=!!f.v1;mk.cr[1].visible=!!f.v2;obs.nq.visible=!!f.klang;obs.sq.visible=!!f.waage;obs.key.visible=!f.key;v('bat',f.robot);mins=f.clock?450:720;if(f.mix)this.liquid('#4fbf2c')},
 focus(id){if(!FO[id])return;foc=id;goal=null;vel[0]=vel[1]=0;aim();P.x=tp.x;P.z=tp.z;solid(P);const t=FO[id][0];yaw=Math.atan2(P.x-t[0],P.z-t[2]);pit=Math.max(-.6,Math.min(.45,Math.atan2(t[1]-1.6,Math.hypot(P.x-t[0],P.z-t[2]))));moved=0},
 key(k,on){keys[k]=on},keysOff(){for(const k in keys)keys[k]=0},stick(x,y){stick[0]=x;stick[1]=y},where:()=>[P.x,P.z,yaw],digits(d){door.dig=d;door.scr.redraw()},
 bar(i){barT[i]=1},weights(l){wOn=l.slice();const d=l.reduce((a,b)=>a+[2,3,6,7][b-1],0)-11;A.tilt[1]=-Math.max(-1,Math.min(1,d/5))},room:()=>rmOf(P),
 reset(){got.stop();goal=null;wOn=[];A.tilt[1]=1;P.set(0,1.6,2.75);yaw=0;pit=-.04;aim()},
 got:k=>got.show(k),jugs(a,b){lq3=[a,b]},lamps(l){lo3=l},morse(o){ml3=o},enter3(){foc=null;P.set(4.35,1.6,-8.35);yaw=-PI/2;pit=-.04;vel[0]=vel[1]=0;goal=[7.1,-8.35];stuck=0;aim()},home(){foc=null;aim()},enter(){foc=null;P.set(1.98,1.6,-1.7);yaw=0;pit=-.05;vel[0]=vel[1]=0;goal=[1.98,-4.5];stuck=0;aim()},get focused(){return foc},deep(){return deep()},get deepOk(){return !!deepOk},walkTo(x,z,yw,gx,gz){foc=null;P.set(x,1.6,z);yaw=yw;pit=-.04;vel[0]=vel[1]=0;goal=gx===undefined?null:[gx,gz];stuck=0;aim()},...more.api,
 inset(r,b,t){ins.r=r;ins.b=b;ins.t=t;aim()},
 mates(L){mateSet(L)},speed:()=>Math.hypot(vel[0],vel[1]),vr(on){vrOn=on;window.VRLOOK=on?(y,p,q)=>{if(foc)return false;if(q)return;yaw=y;pit=Math.max(-.95,Math.min(.75,p));aim()}:null;if(on)mir.on.value=0;first=1;size()},mode(m){mode=m},view(n){vm=n|0;aim()},hover(on){hov=on?1:0;hl=null;if(!hov&&lk){lkWant=0;document.exitPointerLock()}},hold(b){lkHold=b?1:0;if(b){if(lk){lkWant=1;document.exitPointerLock()}}else if(lkWant&&hov&&!foc)lock()},get locked(){return !!lk},clock(m){mins=m},flash(i,on){lit[i]=on},liquid(c){cab.liq.color.set(c);cab.liq.emissive.set(c)},
 symbols(url){const i=new Image();i.onload=()=>{door.img=i;door.scr.redraw()};i.src=url},
 debug:()=>({calls:R.info.render,qual,w:R.domElement.width}),pose(x,y,z,yw,pt){P.set(x,y,z);yaw=yw;pit=pt;foc=null;aim();first=1},
 dump(){const avg=m=>{const c=m.color.clone(),i=m.map?.image;if(i){const k=document.createElement('canvas');k.width=k.height=16;const g=k.getContext('2d');g.drawImage(i,0,0,16,16);const d=g.getImageData(0,0,16,16).data,a=[0,0,0];for(let j=0;j<1024;j++)if(j%4<3)a[j%4]+=d[j]/65280;c.multiply(new T.Color().setRGB(...a).convertSRGBToLinear())}return c.toArray()};
  const b64=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
  sc.updateMatrixWorld(true);return LM.map(({me,ins,m,room})=>({ins,room,mw:me.matrixWorld.toArray(),pos:b64(me.geometry.attributes.position.array),nor:b64(me.geometry.attributes.normal.array),uv:b64(me.geometry.attributes.uv.array),idx:b64(new Uint32Array(me.geometry.index.array)),c:avg(m),metal:m.metalness*(m.metalnessMap?.35:1),rough:m.roughness,em:m.emissive.clone().multiplyScalar(m.emissiveIntensity*(m.emissiveIntensity>.1&&m.emissiveIntensity<.2?1:1)).toArray(),flat:m.map?.repeat?.x||0}))}}
};
