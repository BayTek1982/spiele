/* =================== 3D-HELFER =================== */
let T=null,R=null,SC=null,CAM=null,SUN=null,HEMI=null,V=null;const MATC={},GEOC={};
function mat(c,o){const k=c+'|'+JSON.stringify(o||{});if(MATC[k])return MATC[k];const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.05,...(o||{})});m.keep=1;return MATC[k]=m;}
function glassMat(c,op){return mat(c,{transparent:true,opacity:op??.55,roughness:.08,metalness:.2,depthWrite:false});}
function glowMat(c,i){return mat(c,{emissive:c,emissiveIntensity:i??1.2,roughness:.4});}
const G=()=>GEOC.box||(GEOC.box=new T.BoxGeometry(1,1,1));
function box(w,h,d,c,x,y,z){const m=new T.Mesh(G(),typeof c==='string'?mat(c):c);m.scale.set(w,h,d);m.position.set(x,y+h/2,z);return m;}
function cyl(r1,r2,h,c,x,y,z,seg){const k='cy'+r1+'_'+r2+'_'+(seg||14);const g=GEOC[k]||(GEOC[k]=new T.CylinderGeometry(r1,r2,1,seg||14));const m=new T.Mesh(g,typeof c==='string'?mat(c):c);m.scale.y=h;m.position.set(x,y+h/2,z);return m;}
function sph(r,c,x,y,z){const g=GEOC.sp||(GEOC.sp=new T.SphereGeometry(1,16,12));const m=new T.Mesh(g,typeof c==='string'?mat(c):c);m.scale.setScalar(r);m.position.set(x,y,z);return m;}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.userData={c,x};return t;}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();}
function textSprite(lines,o){o=o||{};const w=o.w||512,h=o.h||(lines.length>2?256:160);const tex=canvasTex(w,h,(x)=>{rr(x,4,4,w-8,h-8,28);x.fillStyle=o.bg||'rgba(11,22,34,.86)';x.fill();if(o.border){x.lineWidth=8;x.strokeStyle=o.border;x.stroke();}
  x.textAlign='center';x.textBaseline='middle';const n=lines.length;lines.forEach((L,i)=>{let fs=L.fs||46;x.font=`900 ${fs}px Nunito, sans-serif`;while(x.measureText(L.t).width>w-30&&fs>18){fs-=2;x.font=`900 ${fs}px Nunito, sans-serif`;}x.fillStyle=L.c||'#fff';x.fillText(L.t,w/2,h*(i+.5)/n+2);});});
  const sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,fog:false}));sp.scale.set(o.sx||4,(o.sx||4)*h/w,1);return sp;}
function disposeTree(g){g.traverse(o=>{if(o.material&&!o.material.keep&&!o.material.shared){if(o.material.map)o.material.map.dispose();o.material.dispose();}if(o.geometry&&!o.geometry.keep&&!Object.values(GEOC).includes(o.geometry))o.geometry.dispose();});}
/* Zusammenfügen vieler Kästen zu einem Modell mit Vertex-Farben */
class MB{constructor(){this.p=[];this.n=[];this.c=[];this.i=[];this.v=0;}
 add(geo,mx,col){const g=geo.index?geo:geo;const P=g.attributes.position,N=g.attributes.normal;const c=new T.Color(col);const nm=new T.Matrix3().getNormalMatrix(mx);const v=new T.Vector3();
  for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k).applyMatrix4(mx);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,k).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.c.push(c.r,c.g,c.b);}
  if(g.index){for(let k=0;k<g.index.count;k++)this.i.push(g.index.getX(k)+this.v);}else for(let k=0;k<P.count;k++)this.i.push(k+this.v);this.v+=P.count;}
 box(w,h,d,col,x,y,z,ry,rx,rz){const m=new T.Matrix4().compose(new T.Vector3(x,y+h/2,z),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0)),new T.Vector3(w,h,d));this.add(G(),m,col);}
 cyl(r1,r2,h,col,x,y,z,seg){const k='cy'+r1+'_'+r2+'_'+(seg||10);const g=GEOC[k]||(GEOC[k]=new T.CylinderGeometry(r1,r2,1,seg||10));const m=new T.Matrix4().compose(new T.Vector3(x,y+h/2,z),new T.Quaternion(),new T.Vector3(1,h,1));this.add(g,m,col);}
 cone(r,h,col,x,y,z,seg){const k='co'+(seg||8);const g=GEOC[k]||(GEOC[k]=new T.ConeGeometry(1,1,seg||8));const m=new T.Matrix4().compose(new T.Vector3(x,y+h/2,z),new T.Quaternion(),new T.Vector3(r,h,r));this.add(g,m,col);}
 ball(r,col,x,y,z){const g=GEOC.sp8||(GEOC.sp8=new T.SphereGeometry(1,8,6));const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion(),new T.Vector3(r,r,r));this.add(g,m,col);}
 mesh(material){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.v>65000?new T.Uint32BufferAttribute(this.i,1):new T.Uint16BufferAttribute(this.i,1));g.computeBoundingSphere();g.keep=1;return new T.Mesh(g,material||VCM());}}
function VCM(){return MATC.__vc||(MATC.__vc=Object.assign(new T.MeshStandardMaterial({vertexColors:true,roughness:.75,metalness:.05}),{keep:1}));}
function WINM(){return MATC.__win||(MATC.__win=Object.assign(new T.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.1,emissive:'#ffd98a',emissiveIntensity:.05}),{keep:1}));}
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296;};}

/* =================== STADT „AURORA CITY“ =================== */
const BOXES=[];const HASH=new Map();const HC=40;
const BLD=[];const LAND={};let CITY=null;
const PARK={bx0:5,bx1:7,bz0:2,bz1:5};
const ISLE=HALF+14;
function blockX(bx){return -HALF+bx*PITCH+STREET/2;}
function inPark(x,z){return x>blockX(PARK.bx0)-2&&x<blockX(PARK.bx1)+BLK+2&&z>blockX(PARK.bz0)-2&&z<blockX(PARK.bz1)+BLK+2;}
function districtOf(bx,bz){if(bx>=PARK.bx0&&bx<=PARK.bx1&&bz>=PARK.bz0&&bz<=PARK.bz1)return 'park';if(bx===10&&bz===3)return 'bau';if(bz>=12||(bx>=12&&bz>=9))return 'hafen';const d=Math.hypot(bx-7,bz-8.5);if(d<3.4)return 'down';if(bx<=4&&bz<=6)return 'wohn';if(d<6.2)return 'mid';return 'wohn';}
function distAt(x,z){const bx=Math.floor((x+HALF)/PITCH),bz=Math.floor((z+HALF)/PITCH);if(bx<0||bz<0||bx>=NB||bz>=NB)return x>HALF||z>HALF?'hafen':'wohn';return districtOf(bx,bz);}
function addBox(x0,y0,z0,x1,y1,z1,o){const b=[Math.min(x0,x1),y0,Math.min(z0,z1),Math.max(x0,x1),y1,Math.max(z0,z1)];b.o=o||null;const id=BOXES.length;BOXES.push(b);
 for(let ix=Math.floor(b[0]/HC);ix<=Math.floor(b[3]/HC);ix++)for(let iz=Math.floor(b[2]/HC);iz<=Math.floor(b[5]/HC);iz++){const k=ix+','+iz;let a=HASH.get(k);if(!a)HASH.set(k,a=[]);a.push(id);}return b;}
function boxesNear(x,z,r){const out=new Set();for(let ix=Math.floor((x-r)/HC);ix<=Math.floor((x+r)/HC);ix++)for(let iz=Math.floor((z-r)/HC);iz<=Math.floor((z+r)/HC);iz++){const a=HASH.get(ix+','+iz);if(a)for(const i of a)out.add(i);}return out;}
/* höchste Fläche unter einem Punkt */
function floorAt(x,y,z){let f=0;for(const i of boxesNear(x,z,1)){const b=BOXES[i];if(x>=b[0]&&x<=b[3]&&z>=b[2]&&z<=b[5]&&b[4]<=y+.6&&b[4]>f)f=b[4];}if(f===0&&(Math.abs(x)>ISLE+12||Math.abs(z)>ISLE+12))return -2.2;return f;}
function overWater(x,z){return floorAt(x,500,z)<-1;}
/* Strahl gegen alle Kästen */
function rayCast(o,d,maxT){let best=null;const steps=Math.ceil(maxT/HC)+1;const seen=new Set();
 for(let s=0;s<=steps;s++){const t=Math.min(maxT,s*HC);const px=o.x+d.x*t,pz=o.z+d.z*t;for(const i of boxesNear(px,pz,HC*.75)){if(seen.has(i))continue;seen.add(i);const b=BOXES[i];
   let t0=0,t1=maxT,n=-1;const O=[o.x,o.y,o.z],D=[d.x,d.y,d.z];let ok=true;for(let a=0;a<3;a++){const lo=b[a],hi=b[a+3];if(Math.abs(D[a])<1e-9){if(O[a]<lo||O[a]>hi){ok=false;break;}}else{let ta=(lo-O[a])/D[a],tb=(hi-O[a])/D[a];let na=a*2;if(ta>tb){const q=ta;ta=tb;tb=q;na=a*2+1;}if(ta>t0){t0=ta;n=na;}if(tb<t1)t1=tb;if(t0>t1){ok=false;break;}}}
   if(ok&&n>=0&&t0>0&&(!best||t0<best.t)){const nv=[0,0,0];nv[Math.floor(n/2)]=n%2?1:-1;best={t:t0,b,n:new T.Vector3(...nv),p:new T.Vector3(o.x+d.x*t0,o.y+d.y*t0,o.z+d.z*t0)};}}
  if(best&&best.t<t-HC)break;}
 if(d.y<0){const tg=-o.y/d.y;if(tg>0&&tg<maxT&&(!best||tg<best.t))best={t:tg,b:null,n:new T.Vector3(0,1,0),p:new T.Vector3(o.x+d.x*tg,0,o.z+d.z*tg),ground:1};}
 return best;}
/* ---------- Fassaden-Texturen ---------- */
const FAC={};
function facadeTex(style){const lit=[];const r=rng(style.length*97+3);const N=4,C=128;
 const wall=style==='brick'?'#e2d6c8':style==='glas'?'#d8dde3':'#e9e4da';
 const map=canvasTex(512,512,(x,w,h)=>{x.fillStyle=wall;x.fillRect(0,0,512,512);
  if(style==='brick'){for(let y=0;y<512;y+=6){x.fillStyle=(y/6)%2?'#d8cbbb':'#e6dacb';x.fillRect(0,y,512,5);}x.fillStyle='rgba(0,0,0,.06)';for(let y=0;y<512;y+=6)for(let k=((y/6)%2)*9;k<512;k+=18)x.fillRect(k,y,1,6);}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=i*C,Y=j*C;const tint=r();const glass=(a)=>{const g=x.createLinearGradient(X,Y,X+C*.6,Y+C);g.addColorStop(0,`rgba(${90+tint*40},${120+tint*40},${150+tint*40},1)`);g.addColorStop(.55,`rgba(${150+tint*50},${175+tint*40},${200+tint*30},1)`);g.addColorStop(1,`rgba(${60+tint*30},${85+tint*30},${110+tint*30},1)`);return g;};
   if(style==='glas'){x.fillStyle=glass();x.fillRect(X+4,Y+4,C-8,C-14);x.fillStyle='#c9cfd6';x.fillRect(X+C/2-2,Y+4,4,C-14);x.fillStyle='#b5bcc4';x.fillRect(X,Y+C-10,C,10);x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(X+4,Y+4);x.lineTo(X+40,Y+4);x.lineTo(X+4,Y+60);x.fill();if(tint<.25){x.fillStyle='rgba(230,230,220,.55)';x.fillRect(X+4,Y+4,C-8,(C-14)*tint*2.5);}}
   else if(style==='buero'){x.fillStyle='#d4cdc0';x.fillRect(X,Y+C-22,C,22);x.fillStyle=glass();x.fillRect(X+8,Y+26,C-16,C-58);x.fillStyle='#8f969e';x.fillRect(X+C/3,Y+26,3,C-58);x.fillRect(X+2*C/3,Y+26,3,C-58);if(tint<.3){x.fillStyle='rgba(240,236,225,.6)';x.fillRect(X+8,Y+26,C-16,(C-58)*.5);}x.fillStyle='rgba(0,0,0,.12)';x.fillRect(X+8,Y+C-32,C-16,4);}
   else{x.fillStyle='#f1ebe1';x.fillRect(X+34,Y+18,60,78);x.fillStyle=glass();x.fillRect(X+38,Y+22,52,70);x.fillStyle='#f1ebe1';x.fillRect(X+62,Y+22,4,70);x.fillRect(X+38,Y+52,52,3);x.fillStyle='#bfb3a3';x.fillRect(X+28,Y+96,72,8);if(tint<.35){x.fillStyle=['#c94f4f','#3f7fbf','#d9b44a','#6b9b5a'][Math.floor(tint*11.4)%4];x.globalAlpha=.6;x.fillRect(X+38,Y+22,52,22);x.globalAlpha=1;}}
   lit.push(r()<.24);}
  x.fillStyle=wall;x.fillRect(0,0,6,6);});
 const em=canvasTex(256,256,(x)=>{x.fillStyle='#000';x.fillRect(0,0,256,256);let k=0;const c=64;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=i*c,Y=j*c;if(lit[k++]){x.fillStyle=['#ffd98a','#fff1c9','#ffe7a3','#bfe3ff','#ffcf7a'][Math.floor(r()*5)];if(style==='glas')x.fillRect(X+2,Y+2,c-4,c-7);else if(style==='buero')x.fillRect(X+4,Y+13,c-8,c-29);else x.fillRect(X+19,Y+11,26,35);}}});
 for(const t of [map,em]){t.wrapS=t.wrapT=T.RepeatWrapping;}em.colorSpace=T.SRGBColorSpace;
 const m=new T.MeshStandardMaterial({map,emissiveMap:em,emissive:'#ffffff',emissiveIntensity:0,vertexColors:true,roughness:style==='glas'?.12:style==='buero'?.45:.8,metalness:style==='glas'?.7:style==='buero'?.25:.02,envMapIntensity:style==='glas'?1.2:.6});m.keep=1;return FAC[style]=m;}
/* Fassaden-Bauer mit UV */
class FB{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[];this.v=0;}
 quad(a,b,c,d,n,uv,col){const C=new T.Color(col);for(const [P,U] of [[a,uv[0]],[b,uv[1]],[c,uv[2]],[d,uv[3]]]){this.p.push(...P);this.n.push(...n);this.u.push(...U);this.c.push(C.r,C.g,C.b);}const v=this.v;this.i.push(v,v+1,v+2,v,v+2,v+3);this.v+=4;}
 box(x0,y0,z0,x1,y1,z1,col,roof,uo,vo){const U=12,V=16;uo=uo||0;vo=vo||0;const w=x1-x0,d=z1-z0;
  this.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],[[uo,y0/V+vo],[uo+w/U,y0/V+vo],[uo+w/U,y1/V+vo],[uo,y1/V+vo]],col);
  this.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],[[uo,y0/V+vo],[uo+w/U,y0/V+vo],[uo+w/U,y1/V+vo],[uo,y1/V+vo]],col);
  this.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],[[uo,y0/V+vo],[uo+d/U,y0/V+vo],[uo+d/U,y1/V+vo],[uo,y1/V+vo]],col);
  this.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],[[uo,y0/V+vo],[uo+d/U,y0/V+vo],[uo+d/U,y1/V+vo],[uo,y1/V+vo]],col);
  const e=[.004,.004];this.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],[e,e,e,e],roof||'#6b6f75');}
 mesh(m){if(!this.v)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.v>65000?new T.Uint32BufferAttribute(this.i,1):new T.Uint16BufferAttribute(this.i,1));g.computeBoundingSphere();return new T.Mesh(g,m);}}
/* ---------- Boden ---------- */
function groundTex(){const t=canvasTex(512,512,(x)=>{const s=512/PITCH;x.fillStyle='#3a3d42';x.fillRect(0,0,512,512);const r=rng(3);for(let i=0;i<3000;i++){x.fillStyle=r()<.5?'#36393e':'#3f4247';x.fillRect(r()*512,r()*512,2,2);}
 const a=STREET/2*s,b=(STREET/2+BLK)*s;x.fillStyle='#9a978f';x.fillRect(a,a,b-a,b-a);x.fillStyle='#aaa69d';for(let k=a;k<b;k+=3*s){x.fillRect(k,a,1,b-a);x.fillRect(a,k,b-a,1);}x.fillStyle='#7a7770';x.fillRect(a+5*s,a+5*s,b-a-10*s,b-a-10*s);
 x.strokeStyle='#d0ccc2';x.lineWidth=2;x.strokeRect(a,a,b-a,b-a);
 
 x.fillStyle='rgba(255,255,255,.85)';const zebra=(X0,X1,Y0,Y1,vert)=>{if(vert){for(let k=X0;k<X1;k+=6)x.fillRect(k,Y0,3,Y1-Y0);}else{for(let k=Y0;k<Y1;k+=6)x.fillRect(X0,k,X1-X0,3);}};
 for(const [Y0,Y1] of [[a+1*s,a+4*s],[b-4*s,b-1*s]]){zebra(0,a-2,Y0,Y1,true);zebra(b+2,512,Y0,Y1,true);zebra(Y0,Y1,0,a-2,false);zebra(Y0,Y1,b+2,512,false);}
 });t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(NB,NB);t.anisotropy=8;return t;}
function parkTex(){const t=canvasTex(512,512,(x)=>{x.fillStyle='#4f8a3c';x.fillRect(0,0,512,512);const r=rng(5);for(let i=0;i<4000;i++){x.fillStyle=r()<.5?'#5b9846':'#467d35';x.fillRect(r()*512,r()*512,2,2);}
 x.strokeStyle='#cbb994';x.lineWidth=10;x.beginPath();x.moveTo(0,140);x.bezierCurveTo(180,90,330,260,512,200);x.stroke();x.beginPath();x.moveTo(260,0);x.bezierCurveTo(200,200,330,360,240,512);x.stroke();x.beginPath();x.arc(256,256,70,0,7);x.stroke();});return t;}
/* ---------- Stadt bauen ---------- */
function buildCity(){const g=new T.Group();g.name='city';const R=rng(20261216);CITY={g,chunks:[],trees:[],spots:[],caps:[],races:[],arenas:{},roofs:[],lights:[],swing:[]};
 const mats={glas:FAC.glas||facadeTex('glas'),buero:FAC.buero||facadeTex('buero'),brick:FAC.brick||facadeTex('brick')};
 // Boden + Wasser
 const gm=new T.Mesh(new T.PlaneGeometry(NB*PITCH,NB*PITCH).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:groundTex(),roughness:.92}));gm.receiveShadow=true;g.add(gm);
 const rim=new T.Mesh(new T.PlaneGeometry(2*ISLE+20,2*ISLE+20).rotateX(-Math.PI/2),mat('#7d7a72',{roughness:1}));rim.position.y=-.05;g.add(rim);
 const wat=new T.Mesh(new T.PlaneGeometry(9000,9000).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#1f4f6e',roughness:.12,metalness:.35}));wat.position.y=-2.2;g.add(wat);CITY.water=wat;
 const quay=new MB();for(const [w,d,x,z] of [[2*ISLE+20,4,0,ISLE+10],[2*ISLE+20,4,0,-ISLE-10],[4,2*ISLE+20,ISLE+10,0],[4,2*ISLE+20,-ISLE-10,0]])quay.box(w,2.6,d,'#5d5a54',x,-2.4,z);
 // Kaimauer-Geländer
 for(let k=-ISLE;k<ISLE;k+=6){quay.box(.2,1.1,.2,'#2f3338',k,0,ISLE+11.5);quay.box(.2,1.1,.2,'#2f3338',k,0,-ISLE-11.5);quay.box(.2,1.1,.2,'#2f3338',-ISLE-11.5,0,k);}g.add(quay.mesh());
 // Park
 const pk=new T.Mesh(new T.PlaneGeometry((PARK.bx1-PARK.bx0)*PITCH+BLK+6,(PARK.bz1-PARK.bz0)*PITCH+BLK+6).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:parkTex(),roughness:1}));
 const pcx=blockX(PARK.bx0)+((PARK.bx1-PARK.bx0)*PITCH+BLK)/2,pcz=blockX(PARK.bz0)+((PARK.bz1-PARK.bz0)*PITCH+BLK)/2;pk.position.set(pcx,.05,pcz);g.add(pk);CITY.park={x:pcx,z:pcz};
 const pond=new T.Mesh(new T.CircleGeometry(38,40).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#2d6f8f',roughness:.1,metalness:.3}));pond.position.set(pcx+60,.12,pcz-80);g.add(pond);
 // Chunks
 const M=new T.Matrix4();const CH=4,NC=Math.ceil(NB/CH);const ch=[];for(let i=0;i<NC*NC;i++)ch.push({glas:new FB(),buero:new FB(),brick:new FB(),mb:new MB()});
 const TINT={glas:['#9fc3e6','#b8d4ee','#8fb0d0','#c8e0f5','#7fa7cf','#a9c9d9'],buero:['#f0ece4','#d9d2c4','#c9c3b8','#e8dccb','#b8bec6','#d4c4a8'],brick:['#b5583c','#a0492f','#c07a52','#8f5a43','#d39a6a','#9b6b55','#c9b49a']};
 const addB=(c,style,x0,z0,x1,z1,h,o)=>{const col=TINT[style][Math.floor(R()*TINT[style].length)];const roof=style==='brick'?'#4b4f55':'#5f646b';const uo=Math.floor(R()*4)/4,vo=Math.floor(R()*4)/4;
  // Stufen
  let tiers=[[x0,z0,x1,z1,0,h]];if(h>70&&o!=='plain'){const n=h>180?3:2;tiers=[];let a=0,X0=x0,Z0=z0,X1=x1,Z1=z1;for(let k=0;k<n;k++){const y1=k===n-1?h:Math.round(h*(.45+k*.25));tiers.push([X0,Z0,X1,Z1,a,y1]);a=y1;const sh=Math.min((X1-X0),(Z1-Z0))*.12;X0+=sh;Z0+=sh;X1-=sh;Z1-=sh;}}
  for(const [a0,b0,a1,b1,y0,y1] of tiers){c[style].box(a0,y0,b0,a1,y1,b1,col,roof,uo,vo);addBox(a0,y0,b0,a1,y1,b1,'b');
   // Dachkante
   c.mb.box(a1-a0+.4,.9,.5,'#565b62',(a0+a1)/2,y1,b0+.25);c.mb.box(a1-a0+.4,.9,.5,'#565b62',(a0+a1)/2,y1,b1-.25);c.mb.box(.5,.9,b1-b0,'#565b62',a0+.25,y1,(b0+b1)/2);c.mb.box(.5,.9,b1-b0,'#565b62',a1-.25,y1,(b0+b1)/2);
   CITY.roofs.push({x:(a0+a1)/2,z:(b0+b1)/2,y:y1,w:a1-a0,d:b1-b0});}
  const [t0,u0,t1,u1,,top]=tiers[tiers.length-1];const cx2=(t0+t1)/2,cz2=(u0+u1)/2;
  // Dach-Ausstattung
  if(o!=='tower'&&(style==='brick'||R()<.5)){const k=R();if(k<.6){c.mb.cyl(2.2,2.2,4,'#7a5a3a',cx2+(R()-.5)*(t1-t0)*.5,top+2.2,cz2+(R()-.5)*(u1-u0)*.5,10);for(const [dx,dz] of [[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])c.mb.box(.25,2.2,.25,'#333',cx2+dx,top,cz2+dz);c.mb.cone(2.4,1.6,'#4a3a28',cx2,top+6.2,cz2);}}
  if(o!=='tower')for(let k=0;k<2+Math.floor(R()*3);k++)c.mb.box(2+R()*3,1.4,2+R()*2,'#9aa1a8',t0+3+R()*(t1-t0-6),top,u0+3+R()*(u1-u0-6));
  if(h>120&&o!=='tower'){c.mb.cyl(.35,.35,h*.12,'#c9ccd1',cx2,top,cz2,6);CITY.lights.push([cx2,top+h*.12,cz2]);}
  // Eingang
  const ez=z1+.3;c.mb.box(Math.min(8,x1-x0-2),4.5,.4,'#1d2733',(x0+x1)/2,0,ez);c.mb.box(Math.min(10,x1-x0),.4,2.2,'#2b3038',(x0+x1)/2,4.6,z1+1);
  BLD.push({x0,z0,x1,z1,h:top,style});};
 for(let bx=0;bx<NB;bx++)for(let bz=0;bz<NB;bz++){const dist=districtOf(bx,bz);LAND[bx+','+bz]=dist;if(dist==='park')continue;const c=ch[Math.floor(bx/CH)*NC+Math.floor(bz/CH)];
  const X0=blockX(bx)+5,Z0=blockX(bz)+5,W=BLK-10;
  if(bx===7&&bz===8){// APEX-Turm
   addB(c,'glas',X0+6,Z0+6,X0+W-6,Z0+W-6,380,'tower');const cx2=X0+W/2,cz2=Z0+W/2;c.mb.box(30,6,30,'#2a3a4a',cx2,380,cz2);c.mb.cyl(9,9,.1,'#d9d9d9',cx2,386,cz2,24);c.mb.cyl(7.8,7.8,.12,'#2a3a4a',cx2,386,cz2,24);for(const [dx,dz] of [[-14,-14],[14,-14],[-14,14],[14,14]])c.mb.box(.6,1.2,.6,'#ff3030',cx2+dx,386,cz2+dz);addBox(cx2-15,380,cz2-15,cx2+15,386,cz2+15,'b');c.mb.cyl(.9,.25,60,'#d5d9de',cx2+13,386,cz2+13,8);addBox(cx2+12,386,cz2+12,cx2+14,446,cz2+14,'b');CITY.tower={x:cx2,z:cz2,y:386};CITY.lights.push([cx2+13,446,cz2+13]);continue;}
  if(bx===2&&bz===2){// Glockenturm
   const cx2=X0+W/2,cz2=Z0+W/2;addB(c,'brick',X0,Z0,X0+W,Z0+W,24,'plain');c.mb.box(24,86,24,'#9c6a4c',cx2,24,cz2);addBox(cx2-12,24,cz2-12,cx2+12,110,cz2+12,'b');c.mb.box(42,3,42,'#6b4a35',cx2,110,cz2);addBox(cx2-21,110,cz2-21,cx2+21,113,cz2+21,'b');
   for(const [dx,dz] of [[-19,-19],[19,-19],[-19,19],[19,19]])c.mb.box(2,12,2,'#5a3e2c',cx2+dx,113,cz2+dz);c.mb.cone(14,30,'#3d5c4a',cx2,125,cz2,4);
   CITY.clock={x:cx2,z:cz2,y:113};continue;}
  if(dist==='bau'){// Baustelle
   const cx2=X0+W/2,cz2=Z0+W/2;for(let fy=0;fy<5;fy++){for(let i=0;i<=4;i++)for(let j=0;j<=4;j++)if(i%4===0||j%4===0)c.mb.box(.8,9,.8,'#c0392b',X0+8+i*13,fy*9,Z0+8+j*13);c.mb.box(54,.8,1,'#c0392b',cx2,fy*9+9,Z0+8);c.mb.box(54,.8,1,'#c0392b',cx2,fy*9+9,Z0+60);c.mb.box(1,.8,54,'#c0392b',X0+8,fy*9+9,cz2);c.mb.box(1,.8,54,'#c0392b',X0+60,fy*9+9,cz2);}
   addBox(X0+7,0,Z0+7,X0+9,45,Z0+61,'b');addBox(X0+59,0,Z0+7,X0+61,45,Z0+61,'b');c.mb.box(54,.8,54,'#8d8d8d',cx2,45,cz2);addBox(X0+7,45,Z0+7,X0+61,46,Z0+61,'b');
   c.mb.box(2.5,70,2.5,'#ffcc00',X0+W-4,0,Z0+4);c.mb.box(60,2,2.2,'#ffcc00',X0+W-24,70,Z0+4);c.mb.box(4,4,4,'#555',X0+W+2,66,Z0+4);addBox(X0+W-5.3,0,Z0+2.8,X0+W-2.7,72,Z0+5.2,'b');
   for(let k=0;k<8;k++)c.mb.box(4,2+R()*3,4,'#a9a39a',X0+6+R()*(W-12),0,Z0+64+R()*6);CITY.arenas.bau={x:-HALF+11*PITCH,z:cz2,y:0};continue;}
  if(dist==='hafen'){for(let i=0;i<2;i++)for(let j=0;j<2;j++){if(R()<.3)continue;const w=W/2-4;const x0=X0+i*(W/2+2),z0=Z0+j*(W/2+2);const h=8+R()*10;c.buero.box(x0,0,z0,x0+w,h,z0+w,['#8a8f95','#9a8f80','#7d8a91'][Math.floor(R()*3)],'#5a5f66',0,.75);addBox(x0,0,z0,x0+w,h,z0+w,'b');CITY.roofs.push({x:x0+w/2,z:z0+w/2,y:h,w,d:w});}
   for(let k=0;k<6;k++){const x=X0+R()*(W-14),z=Z0+R()*(W-6);const n=1+Math.floor(R()*3);for(let s=0;s<n;s++)c.mb.box(12,2.6,2.5,['#c0392b','#2980b9','#27ae60','#f39c12','#8e44ad'][Math.floor(R()*5)],x+6,s*2.6,z);addBox(x,0,z-1.25,x+12,n*2.6,z+1.25,'b');}continue;}
  // normale Blöcke
  let lots;if(dist==='down'){lots=R()<.5?[[0,0,1,1]]:[[0,0,.5,1],[.5,0,1,1]];}else if(dist==='mid'){lots=R()<.4?[[0,0,.5,.5],[.5,0,1,.5],[0,.5,.5,1],[.5,.5,1,1]]:[[0,0,.55,1],[.55,0,1,.5],[.55,.5,1,1]];}else{lots=[];const n=3;for(let i=0;i<n;i++){lots.push([i/n,0,(i+1)/n,.36]);lots.push([i/n,.64,(i+1)/n,1]);}lots.push([0,.36,.3,.64]);lots.push([.7,.36,1,.64]);}
  for(const [a,b,c2,d] of lots){const gp=dist==='wohn'?.6:2;const x0=X0+a*W+gp,z0=Z0+b*W+gp,x1=X0+c2*W-gp,z1=Z0+d*W-gp;let h,st;
   if(dist==='down'){h=90+R()*190;st=R()<.7?'glas':'buero';}else if(dist==='mid'){h=35+R()*85;st=R()<.5?'buero':R()<.5?'glas':'brick';}else{h=14+R()*26;st='brick';}
   addB(c,st,x0,z0,x1,z1,Math.round(h));}
  // Bäume an der Straße
  if(dist!=='down')for(let k=0;k<4;k++)CITY.trees.push([X0-2+R()*(W+4),Z0-3.2,.8+R()*.5]);}
 for(const c of ch){for(const st of ['glas','buero','brick']){const m=c[st].mesh(mats[st]);if(m){m.castShadow=m.receiveShadow=true;g.add(m);CITY.chunks.push(m);}}if(c.mb.v){const m=c.mb.mesh();m.castShadow=true;m.receiveShadow=true;g.add(m);}}
 // Mittellinien
 const ML=[];for(let i=0;i<=NB;i++){const c0=-HALF+i*PITCH;for(let s=-HALF;s<HALF;s+=6){const m=Math.floor((s+HALF)/PITCH)*PITCH-HALF;const off=s-m;if(off<14||off>PITCH-14)continue;if(!inPark(c0,s+1.5))ML.push([c0,s+1.5,0]);if(!inPark(s+1.5,c0))ML.push([s+1.5,c0,1]);}}
 const mli=new T.InstancedMesh(new T.PlaneGeometry(.18,3).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#e8c34a'}),ML.length);ML.forEach(([x,z,r],i)=>{M.makeRotationY(r?Math.PI/2:0).setPosition(x,.04,z);mli.setMatrixAt(i,M);});g.add(mli);
 // Park-Bäume
 for(let k=0;k<160;k++){const x=pcx+(R()-.5)*((PARK.bx1-PARK.bx0)*PITCH+BLK-20),z=pcz+(R()-.5)*((PARK.bz1-PARK.bz0)*PITCH+BLK-20);if(Math.hypot(x-pcx-60,z-pcz+80)<44)continue;CITY.trees.push([x,z,1+R()*.8]);}
 const tg=new MB();tg.cyl(.35,.5,3,'#6b4a2e',0,0,0,6);const ico=new T.IcosahedronGeometry(1,0);for(const [r,cl,x,y,z] of [[2.6,'#3f7d32',0,4.6,0],[2,'#4d9140',.9,5.8,.4],[1.8,'#356d2a',-.8,5.4,-.6]])tg.add(ico,new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion(),new T.Vector3(r,r*.9,r)),cl);const tm=tg.mesh();
 const ti=new T.InstancedMesh(tm.geometry,VCM(),CITY.trees.length);CITY.trees.forEach(([x,z,s],i)=>{M.compose(new T.Vector3(x,0,z),new T.Quaternion().setFromEuler(new T.Euler(0,R()*6,0)),new T.Vector3(s,s,s));ti.setMatrixAt(i,M);});ti.castShadow=true;g.add(ti);
 // Brücke nach Osten
 const br=new MB();const bz=-150,bx0=ISLE+10,bx1=ISLE+620,by=28;br.box(bx1-bx0,2,26,'#4a4f56',(bx0+bx1)/2,by-2,bz);addBox(bx0,by-2,bz-13,bx1,by,bz+13,'b');br.box(bx1-bx0,1.2,.4,'#c9ccd1',(bx0+bx1)/2,by,bz-12.8);br.box(bx1-bx0,1.2,.4,'#c9ccd1',(bx0+bx1)/2,by,bz+12.8);
 // Rampe
 br.box(80,1,26,'#4a4f56',bx0-20,0,bz,0,0,Math.atan2(by,80));
 for(const tx of [bx0+200,bx0+420]){for(const dz of [-13,13]){br.box(5,150,5,'#9aa3ad',tx,-2,bz+dz);addBox(tx-2.5,-2,bz+dz-2.5,tx+2.5,148,bz+dz+2.5,'b');}br.box(6,5,32,'#9aa3ad',tx,140,bz);br.box(6,4,32,'#9aa3ad',tx,90,bz);addBox(tx-3,140,bz-16,tx+3,145,bz+16,'b');CITY.swing.push([tx,145,bz]);}
 for(let i=0;i<=24;i++){const x=bx0+i*(600/24);const t=Math.abs(((x-bx0)%220)-110)/110;const cy=by+10+t*t*130;for(const dz of [-13,13])br.box(.25,Math.max(0,cy-by),.25,'#c9ccd1',x,by,bz+dz);}
 const bm=br.mesh();bm.castShadow=true;g.add(bm);CITY.bridge={x0:bx0,x1:bx1,z:bz,y:by};
 // Seile als Linien
 const cab=[];for(const dz of [-13,13]){for(let i=0;i<60;i++){const x=bx0+i*10,x2=x+10;const f=X=>{const t=Math.abs(((X-bx0)%220)-110)/110;return by+10+t*t*130;};cab.push(x,f(x),bz+dz,x2,f(x2),bz+dz);}}
 const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(cab,3));g.add(new T.LineSegments(cg,new T.LineBasicMaterial({color:'#dfe3e8'})));
 // Hafen: Kräne und Pier
 const hb=new MB();const pz=ISLE+12;hb.box(500,2,140,'#6d6a63',150,-2,pz+70);addBox(-100,-2,pz,400,.05,pz+140,'b');
 for(let k=0;k<3;k++){const x=20+k*130;hb.box(2,48,2,'#e67e22',x-10,0,pz+20);hb.box(2,48,2,'#e67e22',x+10,0,pz+20);hb.box(2,48,2,'#e67e22',x-10,0,pz+50);hb.box(2,48,2,'#e67e22',x+10,0,pz+50);hb.box(24,4,70,'#e67e22',x,48,pz+45);addBox(x-12,48,pz+10,x+12,52,pz+80,'b');CITY.swing.push([x,52,pz+60]);}
 for(let k=0;k<30;k++){const x=-80+R()*460,z=pz+90+R()*40;const n=1+Math.floor(R()*3);for(let s=0;s<n;s++)hb.box(12,2.6,2.5,['#c0392b','#2980b9','#27ae60','#f39c12','#8e44ad','#16a085'][Math.floor(R()*6)],x,s*2.6,z);addBox(x-6,0,z-1.25,x+6,n*2.6,z+1.25,'b');}
 const hm=hb.mesh();hm.castShadow=true;g.add(hm);CITY.arenas.hafen={x:150,z:pz+60,y:0};
 CITY.arenas.park={x:pcx-60,z:pcz+40,y:0};CITY.arenas.uhr={x:CITY.clock.x,z:CITY.clock.z,y:CITY.clock.y};CITY.arenas.turm={x:CITY.tower.x,z:CITY.tower.z,y:CITY.tower.y};
 // U-Bahn-Eingänge
 const ub=new MB();for(let k=0;k<10;k++){const bx=Math.floor(R()*NB),bz=Math.floor(R()*NB);if(LAND[bx+','+bz]==='park'||LAND[bx+','+bz]==='hafen')continue;const x=blockX(bx)+BLK/2,z=blockX(bz)-1.5;ub.box(6,1,3,'#2c3e50',x,0,z);ub.box(.3,3,.3,'#2c3e50',x-2.8,0,z);ub.box(.3,3,.3,'#2c3e50',x+2.8,0,z);const s=textSprite([{t:'Ⓤ U-Bahn',fs:60,c:'#fff'}],{bg:'rgba(20,80,180,.95)',sx:4});s.position.set(x,3.6,z);g.add(s);}g.add(ub.mesh());
 // Straßenlaternen (Lichtkugeln, nachts hell)
 const lp=new MB();const LP=[];for(let i=0;i<=NB;i++)for(let j=0;j<NB;j+=1){const x=-HALF+i*PITCH,z=blockX(j)+BLK/2;if(inPark(x+12,z)||inPark(x-12,z))continue;LP.push([x+STREET/2-.6,z]);}
 for(const [x,z] of LP){lp.box(.25,7,.25,'#2f3338',x,0,z);lp.box(1.6,.2,.3,'#2f3338',x-.8,7,z);}g.add(lp.mesh());
 const lb=new T.InstancedMesh(new T.SphereGeometry(.35,6,4),new T.MeshBasicMaterial({color:'#ffe6a8'}),LP.length);LP.forEach(([x,z],i)=>{M.makeTranslation(x-1.5,6.9,z);lb.setMatrixAt(i,M);});g.add(lb);CITY.lamps=lb;
 // Antennen-Lichter
 const al=new T.InstancedMesh(new T.SphereGeometry(.8,8,6),new T.MeshBasicMaterial({color:'#ff3030'}),CITY.lights.length);CITY.lights.forEach(([x,y,z],i)=>{M.makeTranslation(x,y,z);al.setMatrixAt(i,M);});g.add(al);CITY.alights=al;
 // Geheimnis-Kapseln, Foto-Spots, Rennen
 const RR=rng(4242);const roofs=CITY.roofs.filter(r=>r.y>12&&r.w>10);
 for(let k=0,tries=0;k<30&&tries<5000;tries++){const r=roofs[Math.floor(RR()*roofs.length)];const x=r.x+(RR()-.5)*r.w*.5,z=r.z+(RR()-.5)*r.d*.5;if(Math.abs(floorAt(x,9999,z)-r.y)>.01)continue;if(CITY.caps.some(q=>Math.hypot(q.x-x,q.z-z)<120))continue;CITY.caps.push({id:k,x,y:r.y+1.4,z});k++;}
 CITY.spots=[{n:'APEX-Turm',x:CITY.tower.x,y:250,z:CITY.tower.z,r:300},{n:'Glockenturm',x:CITY.clock.x,y:80,z:CITY.clock.z,r:200},{n:'Große Brücke',x:ISLE+320,y:80,z:-150,r:400},{n:'Zentralpark',x:pcx,y:5,z:pcz,r:220},{n:'Hafenkräne',x:150,y:40,z:ISLE+50,r:220},{n:'Baustellen-Kran',x:blockX(10)+BLK-8,y:60,z:blockX(3)+4,r:200},{n:'Ententeich',x:pcx+60,y:1,z:pcz-80,r:120},{n:'Altstadt-Dächer',x:blockX(1)+BLK/2,y:25,z:blockX(4)+BLK/2,r:150},{n:'Innenstadt bei Nacht',x:blockX(8)+BLK/2,y:120,z:blockX(9)+BLK/2,r:250,night:1},{n:'Sonnenuntergang am Wasser',x:-ISLE-10,y:5,z:0,r:300,sunset:1},{n:'Container-Turm',x:200,y:8,z:ISLE+105,r:150}];
 for(let k=0;k<RACES.length;k++){const RN=rng(900+k*31);const pts=[];let x=CITY.tower.x+(RN()-.5)*600,z=CITY.tower.z+(RN()-.5)*600,ang=RN()*6.28;const L=RACES[k].len;
  for(let i=0;i<L;i++){ang+=(RN()-.5)*1.3;x+=Math.sin(ang)*70;z+=Math.cos(ang)*70;x=Math.max(-HALF+40,Math.min(HALF-40,x));z=Math.max(-HALF+40,Math.min(HALF-40,z));if(Math.abs(x)>=HALF-41||Math.abs(z)>=HALF-41)ang+=2;let y=k===5?60+i*12:k===6?10+RN()*8:18+RN()*40;const fl=floorAt(x,999,z);if(fl>y-8)y=fl+12;pts.push([x,y,z]);}CITY.races.push(pts);}
 SC.add(g);return g;}
/* ---------- Verkehr ---------- */
const CARS=[];let CARIM=[];const CARTYPES=[{id:'auto',w:.55},{id:'taxi',w:.2},{id:'van',w:.12},{id:'bus',w:.06},{id:'polizei',w:.07}];
function carGeo(t){const b=new MB();const L=t==='bus'?11:t==='van'?5.6:4.6,W=t==='bus'?2.5:2,H=t==='bus'?3:t==='van'?2.2:1.4;
 b.box(W,H*.55,L,'#ffffff',0,.45,0);if(t==='bus'){b.box(W+.02,.9,L-1,'#1b2733',0,1.7,0);}else if(t==='van'){b.box(W-.1,1,L*.7,'#ffffff',0,.45+H*.55,-.3);b.box(W-.08,.7,.1,'#1b2733',0,1.6,L*.5-1.1);}else{b.box(W-.2,.62,L*.5,'#1b2733',0,1.2,-.2);b.box(W-.24,.08,L*.46,'#ffffff',0,1.82,-.2);}
 for(const [x,z] of [[-W/2,L*.32],[W/2,L*.32],[-W/2,-L*.32],[W/2,-L*.32]])b.box(.3,.7,.7,'#141414',x,.05,z);
 b.box(.5,.25,.08,'#fff6c8',-W*.32,.75,L/2);b.box(.5,.25,.08,'#fff6c8',W*.32,.75,L/2);b.box(.5,.2,.08,'#ff2020',-W*.32,.75,-L/2);b.box(.5,.2,.08,'#ff2020',W*.32,.75,-L/2);
 if(t==='taxi')b.box(.8,.3,.4,'#222',0,1.9,-.2);if(t==='polizei'){b.box(.9,.25,.35,'#1e6bff',-.25,1.9,-.2);b.box(.9,.25,.35,'#ff2a2a',.25,1.9,-.2);}return b.mesh().geometry;}
function initTraffic(n){const R=rng(77);for(const im of CARIM)SC.remove(im);CARIM=[];CARS.length=0;const C2={auto:['#c0392b','#2c3e50','#ecf0f1','#7f8c8d','#2980b9','#16a085','#8e44ad','#1b1b1b','#d35400'],taxi:['#ffcc00'],van:['#ecf0f1','#95a5a6','#34495e'],bus:['#2a7de1','#e74c3c'],polizei:['#f4f6f8']};
 for(let i=0;i<n;i++){let r=R(),t='auto';for(const c of CARTYPES){r-=c.w;if(r<=0){t=c.id;break;}}const ax=R()<.5?0:1;const line=1+Math.floor(R()*(NB-1));const sgn=R()<.5?1:-1;const car={t,ax,line,sgn,s:-HALF+R()*NB*PITCH,v:9+R()*5,vd:10+R()*6,col:new T.Color(C2[t][Math.floor(R()*C2[t].length)]),h:0,x:0,z:0,hit:0};CARS.push(car);}
 for(const c of CARTYPES){const list=CARS.filter(k=>k.t===c.id);const im=new T.InstancedMesh(carGeo(c.id),new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.4}),Math.max(1,list.length));im.userData.list=list;list.forEach((k,i)=>im.setColorAt(i,k.col));im.castShadow=true;im.frustumCulled=false;SC.add(im);CARIM.push(im);}}
function laneBlocked(ax,line,s){const c=-HALF+line*PITCH;return ax===0?inPark(s,c):inPark(c,s);}
function stepTraffic(dt){const B={};for(const k of CARS){const key=k.ax+'|'+k.line+'|'+k.sgn;(B[key]=B[key]||[]).push(k);}
 for(const key in B){const L=B[key];L.sort((a,b)=>(a.s-b.s)*a.sgn);for(let i=0;i<L.length;i++){const k=L[i];let tgt=k.vd;if(k.hit>0){k.hit-=dt;tgt=0;}
   const lead=L[i+1]||(L.length>1?null:null);if(lead){const gap=(lead.s-k.s)*k.sgn;if(gap>0&&gap<14)tgt=Math.min(tgt,Math.max(0,(gap-7)*1.2));}
   if(STOPZ&&Math.hypot(k.x-STOPZ.x,k.z-STOPZ.z)<STOPZ.r)tgt=0;
   k.v+=Math.max(-12*dt,Math.min(5*dt,tgt-k.v));const os=k.s;k.s+=k.v*k.sgn*dt;
   // Kreuzung
   const g0=Math.floor((os+HALF)/PITCH),g1=Math.floor((k.s+HALF)/PITCH);if(g0!==g1){const node=k.sgn>0?g1:g0;const at=-HALF+node*PITCH;
    if(node<=0||node>=NB){k.sgn*=-1;k.s=at-k.sgn*.1;}else if(Math.random()<.35){const nl=node,ns=-HALF+k.line*PITCH;const sg=Math.random()<.5?1:-1;const nax=1-k.ax;if(!laneBlocked(nax,nl,ns+sg*20)){k.ax=nax;k.line=nl;k.sgn=sg;k.s=ns+sg*.5;}}
    if(laneBlocked(k.ax,k.line,k.s+k.sgn*15)){k.sgn*=-1;}}
   const c=-HALF+k.line*PITCH+(k.sgn>0?-3.4:3.4)*(k.ax===0?-1:1);if(k.ax===0){k.x=k.s;k.z=c;k.th=k.sgn>0?Math.PI/2:-Math.PI/2;}else{k.x=c;k.z=k.s;k.th=k.sgn>0?0:Math.PI;}
   k.h=k.h==null?k.th:k.h+Math.atan2(Math.sin(k.th-k.h),Math.cos(k.th-k.h))*Math.min(1,dt*8);}}}
let STOPZ=null;
function drawTraffic(){const M=new T.Matrix4(),Q=new T.Quaternion(),P=new T.Vector3(),SCV=new T.Vector3(1,1,1),E=new T.Euler();for(const im of CARIM){const L=im.userData.list;L.forEach((k,i)=>{E.set(0,k.h,0);Q.setFromEuler(E);P.set(k.x,0,k.z);M.compose(P,Q,SCV);im.setMatrixAt(i,M);});im.count=L.length;im.instanceMatrix.needsUpdate=true;}}
/* ---------- Fußgänger ---------- */
const PEDS=[];let PEDIM=null;
function pedGeo(){const b=new MB();b.box(.22,.85,.24,'#2c3e50',-.13,0,0);b.box(.22,.85,.24,'#2c3e50',.13,0,0);b.box(.55,.75,.3,'#ffffff',0,.85,0);b.box(.14,.7,.16,'#ffffff',-.36,.9,0);b.box(.14,.7,.16,'#ffffff',.36,.9,0);b.box(.32,.34,.32,'#e0ac69',0,1.62,0);b.box(.34,.12,.34,'#3b2410',0,1.94,0);return b.mesh().geometry;}
function initPeds(n){const R=rng(99);PEDS.length=0;if(PEDIM)SC.remove(PEDIM);const cols=['#c0392b','#2980b9','#27ae60','#f39c12','#8e44ad','#ecf0f1','#34495e','#e67e22','#1abc9c','#d35400','#ff8fb1','#6c5ce7'];
 for(let i=0;i<n;i++){let bx,bz;do{bx=Math.floor(R()*NB);bz=Math.floor(R()*NB);}while(LAND[bx+','+bz]==='park'&&R()<.7);const x0=blockX(bx)+1.8,z0=blockX(bz)+1.8,W=BLK-3.6;PEDS.push({x0,z0,W,t:R()*4*W,sp:(1+R()*.6)*(R()<.5?1:-1),col:new T.Color(cols[Math.floor(R()*cols.length)]),x:0,z:0,h:0,st:0,react:0,y:0,flee:0,fx:0,fz:0,ph:R()*6});}
 PEDIM=new T.InstancedMesh(pedGeo(),new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),n);PEDS.forEach((p,i)=>PEDIM.setColorAt(i,p.col));PEDIM.frustumCulled=false;PEDIM.castShadow=true;SC.add(PEDIM);}
function stepPeds(dt,hero,danger){const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),P=new T.Vector3(),SV=new T.Vector3(1,1,1);let cheer=0;
 PEDS.forEach((p,i)=>{const dh=hero?Math.hypot(hero.x-p.x,hero.z-p.z):999;let moving=true;
  if(danger&&Math.hypot(danger.x-p.x,danger.z-p.z)<danger.r){p.flee=3;}
  if(p.flee>0){p.flee-=dt;const a=danger?Math.atan2(p.x-danger.x,p.z-danger.z):p.h;p.t+=Math.sign(p.sp)*dt*5.5;}
  else if(dh<14&&hero.y<4){p.react=Math.min(4,p.react+dt);moving=false;p.h=Math.atan2(hero.x-p.x,hero.z-p.z);if(p.react>.5&&Math.random()<dt*.6)cheer++;}
  else{p.react=Math.max(0,p.react-dt);p.t+=p.sp*dt;}
  const W=p.W,L=4*W;p.t=((p.t%L)+L)%L;const t=p.t;let x,z,h;if(t<W){x=p.x0+t;z=p.z0;h=Math.PI/2;}else if(t<2*W){x=p.x0+W;z=p.z0+t-W;h=0;}else if(t<3*W){x=p.x0+W-(t-2*W);z=p.z0+W;h=-Math.PI/2;}else{x=p.x0;z=p.z0+W-(t-3*W);h=Math.PI;}if(p.sp<0)h+=Math.PI;
  p.x=x;p.z=z;if(moving)p.h=h;p.ph+=dt*(p.flee>0?14:7);const jump=p.react>.5&&!moving?Math.max(0,Math.sin(p.ph*1.3))*.35:0;
  E.set(0,p.h,moving?Math.sin(p.ph)*.06:0);Q.setFromEuler(E);P.set(x,jump+(moving?Math.abs(Math.sin(p.ph))*.06:0),z);M.compose(P,Q,SV);PEDIM.setMatrixAt(i,M);});
 PEDIM.instanceMatrix.needsUpdate=true;return cheer;}

