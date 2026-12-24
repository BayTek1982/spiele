/* =================== GRUNDLAGEN =================== */
let T=null,R=null,SC=null,CAM=null,SUN=null,HEMI=null;const TOUCH=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},rnd=(a,b)=>a+Math.random()*(b-a),wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a)),fmt=n=>Math.round(n).toLocaleString('de-DE');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
/* kachelbares Rauschen */
function tileNoise(n,cells,seed,oct){const r=rng(seed),out=new Float32Array(n*n);let amp=1,tot=0;for(let o=0;o<oct;o++){const c=cells<<o,g=new Float32Array(c*c);for(let i=0;i<g.length;i++)g[i]=r();for(let y=0;y<n;y++){const fy=y/n*c,iy=fy|0,ty=fy-iy,sy=ty*ty*(3-2*ty),y1=(iy+1)%c;for(let x=0;x<n;x++){const fx=x/n*c,ix=fx|0,tx=fx-ix,sx=tx*tx*(3-2*tx),x1=(ix+1)%c;const a=g[iy*c+ix],b=g[iy*c+x1],d=g[y1*c+ix],e=g[y1*c+x1];out[y*n+x]+=amp*(a+(b-a)*sx+(d-a)*sy+(a-b-d+e)*sx*sy);}}tot+=amp;amp*=.5;}for(let i=0;i<out.length;i++)out[i]/=tot;return out;}
const GQ=[{n:'Niedrig',pr:.85,cube:384,rings:120,seg:90,sh:1024,msaa:0,refl:0,parts:420,bloom:1},{n:'Mittel',pr:1.15,cube:512,rings:170,seg:130,sh:2048,msaa:4,refl:.33,parts:750,bloom:1},{n:'Hoch',pr:1.6,cube:768,rings:230,seg:190,sh:2048,msaa:4,refl:.5,parts:1100,bloom:1},{n:'Ultra',pr:2,cube:1024,rings:280,seg:240,sh:4096,msaa:4,refl:.75,parts:1500,bloom:1}];
const SET=Object.assign({gfx:TOUCH?((navigator.hardwareConcurrency||4)>=8?1:0):2,aim:1,sens:1,mus:true,inv:false,fixG:0},KIT.get('kd-set',{}));const saveSet=()=>KIT.set('kd-set',SET),gq=()=>GQ[SET.gfx];
