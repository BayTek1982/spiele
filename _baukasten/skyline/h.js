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

