import sys,re
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
def cut(a,b,neu):
    global s
    assert s.count(a)==1,a[:80];i=s.index(a);j=s.index(b,i);s=s[:i]+neu+s[j:]
# --- Grundeinstellung: TV-Stufen 0 = 1080p, 1 = 720p, 2 = 540p
R("TL=[[0,0,0,0],[512,512,1024,1536],[512,256,768,1024]][QG],AN=[8,4,2][QG]","TL=[0,0,0,0],AN=[4,2,1][QG]")
R("antialias:false,powerPreference:'high-performance'}","antialias:QG<2,alpha:false,stencil:false,powerPreference:'high-performance'}")
R("window.VRHOOK&&VRHOOK(R,T);\nR.toneMapping=T.NoToneMapping;","window.TVGL=R;\nR.toneMapping=T.ACESFilmicToneMapping;R.outputEncoding=T.sRGBEncoding;")
cut("const SETS=PR.sets,set={}","const ptex={}","const SETS=PR.sets,set={};const jobs=Object.keys(SETS).map(async k=>{set[k]={c:await file(`tex/${k}_c.webp`,1)}});")
cut("let LMA=null,LMB=null","else jobs.push(fetch('props.bin')","""let bin=null;const leer=()=>{const c=document.createElement('canvas');c.width=c.height=2;const g=c.getContext('2d');g.fillStyle='#555';g.fillRect(0,0,2,2);return c},LMB=new T.Texture(leer());for(let n=0;n<19;n++){const t=n?LMX[n]=new T.Texture(leer()):LMB;t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.needsUpdate=true}
if(!RAW);
""")
# --- Einfache Lichtberechnung statt der großen
cut("const patch=m=>{","/* ---------- Texturen ---------- */",r"""const tvC={value:new T.CubeTexture()},tvA={value:1};
const patch=m=>{if(m.userData.p)return m;m.userData.p=1;m.lightMap=LMX[m.userData.room||1];return m};
const tvArt=m=>{const lm=!!m.lightMap,rn=m.userData.room||1;return {lm,rn,e:m.metalness>.2||m.roughness<.62||!!m.clearcoat}},SMP=T.MeshStandardMaterial.prototype;
SMP.customProgramCacheKey=function(){const a=tvArt(this);return 'tv'+(a.lm?a.rn<2?1:PR.range[a.rn]:'f')+(a.e?'e':'')+(this.userData.fix?'x':'')};
SMP.onBeforeCompile=function(q){const m=this,a=tvArt(m),rn=a.rn;q.uniforms.lmB={value:LMB};q.uniforms.uMix=rn>3?mixN[rn]:[0,uMix,mix2,mix3][rn];q.uniforms.tvC=tvC;q.uniforms.tvA=tvA;
 q.vertexShader=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
varying vec3 vN,vW;
void main(){
#include <uv_vertex>
#include <uv2_vertex>
vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`;
 q.fragmentShader=`#include <common>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphatest_pars_fragment>
#include <emissivemap_pars_fragment>
uniform vec3 diffuse,emissive;uniform float opacity,roughness,metalness,tvA;uniform sampler2D lightMap,lmB;uniform vec2 uMix;uniform samplerCube tvC;varying vec3 vN,vW;
void main(){vec4 diffuseColor=vec4(diffuse,opacity);
#include <map_fragment>
#include <alphatest_fragment>
vec3 totalEmissiveRadiance=emissive;
#include <emissivemap_fragment>
vec3 n=normalize(vN),V=normalize(cameraPosition-vW),c=diffuseColor.rgb,E;if(dot(n,V)<0.)n=-n;
`+(a.lm?(m.userData.fix?'E=vec3(.3,.3,.29)*mix(.45,1.,smoothstep(11.68,12.05,vW.x));':`E=texture2D(lightMap,vUv2).rgb;E=E*E*E*${PR.range[rn<2?0:rn].toFixed(3)}*uMix.x;`+(rn<2?`{vec3 b=texture2D(lmB,vUv2).rgb;E+=b*b*b*${PR.range[1].toFixed(3)}*uMix.y;}`:'')):'E=vec3(.42+.3*n.y+.38*max(dot(n,V),0.))*tvA;')+`
vec3 o=c*(1.-metalness*.92)*E+totalEmissiveRadiance;
`+(a.e?`{float f=1.-max(dot(n,V),0.);f*=f;f*=f;vec3 F=mix(vec3(.04),c,metalness);F+=(1.-F)*f*(1.-roughness)*.55;float so=clamp(dot(E,vec3(1.07)),.14,1.);o+=textureCube(tvC,reflect(-V,n),roughness*6.5).rgb*1.5*so*F;}`:'')+`
gl_FragColor=vec4(o,diffuseColor.a);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`};
""")
R("w*h>2.4e5?.5:1","w*h>2.4e5?.5:1")
R("map:f(a.c),normalMap:f(a.n),roughnessMap:f(a.r),","map:f(a.c),")
R(",normalScale:new T.Vector2(nz,nz),roughness:rough",",roughness:Math.min(1,rough*.85)")
R("const d={stone:.05,brick:.02}[k];if(d)m.userData.pom=d;return m","return m")
R("normalMap:ptex[q.tnor]||null,roughnessMap:ptex[q.trm]||null,metalnessMap:ptex[q.trm]||null,roughness:q.rough,metalness:q.metal,","roughness:q.trm?.6:q.rough,metalness:q.trm?q.metal*.3:q.metal,")
R("if(q.normalScaleY)o.normalScale=new T.Vector2(1,-1);","")
s=re.sub(r"roughnessMap:scr","roughness_:0",s) if False else s.replace(",roughnessMap:scr","")
# --- Fenster: Außenbild ohne Glasspiegelung
i=s.index("   if(gl>0.){vec3 n=-N");j=s.index("   gl_FragColor=vec4(c,1.);}`",i);s=s[:i]+"   gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}`"+s[j+len("   gl_FragColor=vec4(c,1.);}`"):]
R("uniform sampler2D pa,sn,dr;uniform samplerCube cube;","uniform sampler2D pa,dr;")
# --- Räume einzeln laden und wieder wegräumen
R("if(me.material.userData.rug)for(","if(0)for(")
R("if(!RAW){fill(bin,LM.filter(q=>q.room<9));bin=null}\nlet deepOk=RAW?1:0,deepP=null,deep3Ok=RAW?1:0,deep3P=null;","")
cut("const nach=(datei","\nmk.lp=mk.lp.map",r"""/* Fernseher haben wenig Speicher: Es sind immer nur der Raum, in dem man steht, und seine Nachbarn geladen. */
const da={},lauft={},teil=n=>LM.filter(q=>q.room===n);
const bild=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('Fehlt: '+u));i.src=u+QV}),nimm=(t,i)=>{t.dispose();t.image=i;t.anisotropy=Math.min(AN,maxA);t.needsUpdate=true},mal=(fn,n)=>fn().catch(e=>{if(n<1)throw e;return new Promise(r=>setTimeout(r,900)).then(()=>mal(fn,n-1))});
const hol=n=>{if(n<1||n>18)return Promise.resolve();if(da[n])return Promise.resolve();return lauft[n]||(lauft[n]=mal(()=>Promise.all([fetch('raum_'+n+'.bin'+QV).then(r=>{if(!r.ok)throw new Error('Fehlt: Raum '+n);return r.arrayBuffer()}),bild('light_'+(n<2?'a':'abcdefghijklmnopqrs'[n])+'.webp'),n<2?bild('light_b.webp'):0]),2).then(([b,i,j])=>{fill(b,teil(n));nimm(LMX[n],i);if(j)nimm(LMB,j);da[n]=1;delete lauft[n];lastV='';neuC=1},e=>{delete lauft[n];throw e}))};
const weg=n=>{if(!da[n])return;da[n]=0;for(const q of teil(n)){q.me.visible=false;q.me.geometry.dispose();q.me.geometry=new T.BufferGeometry()}nimm(LMX[n],leer());if(n<2)nimm(LMB,leer())};
let neuC=1,naechst=0;
""")
# --- kein Film-Look, keine Zwischenbilder
cut("const post=(()=>{","/* Spiegelbild:","const post={size(){},render(){R.setRenderTarget(null);R.render(sc,cam)}};\n")
R("for(const q of LM)q.me.visible=!!v[q.room];","for(const q of LM)q.me.visible=!!(v[q.room]&&da[q.room]);")
cut(" const k=v.join('');if(k!==lastV)","/* Spiegelungen der neuen Räume",""" const k=v.join('');if(k!==lastV||n!==rAlt){lastV=k;rAlt=n;neuC=1;for(let r=1;r<19;r++)if(Math.abs(r-n)>1&&!v[r])weg(r);naechst=performance.now()+(da[n]?400:0)}
 if(naechst&&performance.now()>naechst){naechst=0;hol(n).then(()=>hol(n+1)).then(()=>hol(n-1)).catch(()=>{naechst=performance.now()+5000})}
 if(neuC&&da[n]){neuC=0;capRoom(n)}}
""")
cut("let pg=null;const ENVR={};","const mirror=(()=>{","""let rAlt=0;const cRT=[0,1].map(()=>new T.WebGLCubeRenderTarget([128,96,64][QG]>64&&!R.capabilities.isWebGL2?64:[128,64,64][QG],{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})),cCam=cRT.map(r=>new T.CubeCamera(.05,60,r));let cI=0;
function capRoom(r){cI^=1;const b=RB[r],c=cCam[cI],dv=dust.visible,hv=hero.g.visible,gv=glow.visible;hero.g.visible=dust.visible=glow.visible=false;b?c.position.set((b[0]+b[1])/2,1.5,(b[2]+b[3])/2):c.position.set(...[0,[0,1.5,.5],[2,1.5,-6.2],[8.74,1.5,-8.4]][r]);sc.add(c);c.update(R,sc);sc.remove(c);dust.visible=dv;hero.g.visible=hv;glow.visible=gv;tvC.value=cRT[cI].texture}
""")
cut("const mirror=(()=>{","if(QG>1){mirror.off()","const mirror={size(){},off(){},on:0,render(){}};\n")
R("if(QG>1){mirror.off();pOn.value=0;furs.forEach(f=>f.visible=false);furs.length=0}","pOn.value=0;sc.traverse(o=>{if(o.isLight)o.visible=false});")
R("Math.min(devicePixelRatio||1,[2,1.5,1.25][QG],Math.sqrt([4.6e6,2.4e6,1.3e6][QG]/(W*Hh)))","Math.min(2,Math.sqrt([2.08e6,9.3e5,5.2e5][QG]/(W*Hh)))")
R("const ro=new ResizeObserver(size);ro.observe(canvas);","addEventListener('resize',()=>size());")
cut("function capture(){","function frame(now)","")
R("const licht=(all,r)=>{const e=r>3?ENV[r]||envD:r===3?envD:r===2?envC:A.dark[0]<.5?envA:envB;all.forEach(m=>{if(m.envMap!==e){m.envMap=e;m.needsUpdate=true}m.envMapIntensity=r>3?1.5:1.1})};","const licht=()=>{};")
R(",e=rr>3?ENV[rr]||envD:[0,envA,envC,envD][rr];all.forEach(m=>{if(m.envMap!==e){m.envMap=e;m.needsUpdate=true}});g.visible=true",";g.visible=true")
R("*(m.uniforms.cube.value.isRenderTargetTexture?1:0)","*0")
R("uEnv.value=1+d*3;","uEnv.value=1+d*3;tvA.value=1-.72*d*(rmOf(P)===1?1:0);")
R("slow+=((ms>27?1:0)-slow)*.02;if(slow>.6&&qual>.55&&fr>90)","slow+=((ms>46?1:0)-slow)*.03;if(slow>.6&&qual>.5&&fr>60)")
R("if(mirror.on)mirror.off();else if(pOn.value){pOn.value=0;furs.forEach(f=>f.visible=false);furs.length=0}else{qual*=.85;size()}","{qual*=.82;size()}")
R("requestAnimationFrame(frame);const dt=Math.min(.05,","requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(.1,")
R("size();if(!RAW){capture();await","size();light(0);opt.schritt?.('Räume laden');await hol(opt.raum||1);if(!RAW){opt.schritt?.('Erstes Bild');await")
# --- Schnittstelle: Laden, Ziel für die OK-Taste, Drehen mit dem Gamepad
R("deep(){return deep()},get deepOk(){return !!deepOk},need(n){return n>13?deep3():n>8?deep():Promise.resolve()},has(n){return n>13?!!deep3Ok:n>8?!!deepOk:true},","""need(n){return hol(n)},has(n){return !!da[n]},
 dreh(x,y){yaw-=x;pit=Math.max(-.95,Math.min(.75,pit-y));aim()},gerade(){pit*=.9},
 ziel(){if(foc)return null;const v=new T.Vector3(),rm=rmOf(P);let b=null,bw=9;for(const h of hits){const u=h.userData;if(u.room!==rm||S&&(u.open&&S.f[u.open]))continue;h.getWorldPosition(v);const dx=v.x-P.x,dz=v.z-P.z,d=Math.hypot(dx,dz);let a=Math.atan2(-dx,-dz)-yaw;a=Math.abs(a-Math.round(a/(2*PI))*2*PI);const g=h.geometry.parameters,br=Math.atan2(Math.max(g.width,g.depth)/2,Math.max(d,.3));const w=Math.max(0,a-br*.6)+a*.35+d*.03;if(a<.34+br&&d<6.5&&w<bw){bw=w;v.project(cam);b={id:u.id,x:v.x,y:v.y,d}}}return b},""")
R("size(){W=canvas.clientWidth","size(){W=canvas.clientWidth") if s.count("size(){W=canvas.clientWidth") else None
R('set.wool.n.clone()','set.wool.c.clone()',2);s=re.sub(r'normalMap:(rugN|nn)\b,?','',s);s=re.sub(r'normalScale:new T\.Vector2\([^)]*\),?','',s)
open(sys.argv[2],'w').write(s)
import subprocess;print(subprocess.run(['node','--check',sys.argv[2]],capture_output=True,text=True).stderr[:600] or 'ok')
for k in ['deep(','deep3','ENV[','LMA','LMC','LMD','mir.','pg&&','PMREM','textureLod','HalfFloat','envMap']:
    for m in re.finditer(re.escape(k),s): print(k,'|',s[max(0,m.start()-60):m.start()+70].replace('\n',' '))
