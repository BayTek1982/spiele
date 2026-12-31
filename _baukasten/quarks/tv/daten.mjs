// TV-Daten: Formen je Raum (weniger Dreiecke, eigene Datei), kleine Farbbilder, kleine Lichtkarten
import fs from 'fs';import {MeshoptSimplifier as MS} from 'meshoptimizer';await MS.ready;
const Q=process.argv[2],Z=process.argv[3],rooms=JSON.parse(fs.readFileSync(process.argv[4]));fs.mkdirSync(Z,{recursive:true});
let teile=[];for(const f of ['lab','lab2','lab3']){const b=Buffer.from(JSON.parse(fs.readFileSync(`${Q}/${f}.json`)).data,'base64'),ab=b.buffer.slice(b.byteOffset,b.byteOffset+b.length);const n=new Uint32Array(ab,0,1)[0],h=new Uint32Array(ab,0,1+2*n);let o=4*(1+2*n);const take=(A,k)=>{const a=new A(ab,o,k);o+=Math.ceil(k*A.BYTES_PER_ELEMENT/4)*4;return a};
 for(let i=0;i<n;i++){const v=h[1+2*i],c=h[2+2*i];teile.push({v,c,q:take(Float32Array,10),pos:take(Uint16Array,v*3),nor:take(Int8Array,v*4),uv:take(Uint16Array,v*2),uv2:take(Uint16Array,v*2),idx:take(v<65536?Uint16Array:Uint32Array,c)})}}
if(teile.length!==rooms.length)throw Error(teile.length+' / '+rooms.length);
const G={};let v0=0,v1=0;teile.forEach((t,i)=>{const P=new Float32Array(t.v*3);for(let j=0;j<P.length;j++)P[j]=t.q[j%3]+t.q[3+j%3]*t.pos[j]/65535;const I=new Uint32Array(t.idx);const N=new Float32Array(t.v*5);for(let j=0;j<t.v;j++){for(let k=0;k<3;k++)N[j*5+k]=t.nor[j*4+k]/127;N[j*5+3]=t.uv2[j*2]/65535;N[j*5+4]=t.uv2[j*2+1]/65535}
 const tri=t.c/3,ext=Math.max(t.q[3],t.q[4],t.q[5])||1;let ziel=tri<400?tri:Math.max(400,tri*(tri>20000?.14:tri>5000?.25:.45));ziel=Math.floor(ziel)*3;
 let R=I;if(ziel<t.c){[R]=MS.simplifyWithAttributes(I,P,3,N,5,[.25,.25,.25,.6,.6],null,ziel,Math.min(.05,.012/ext),[])}
 const m=new Map(),L=[];const X=new Uint32Array(R.length);for(let j=0;j<R.length;j++){let k=m.get(R[j]);if(k===undefined){k=L.length;m.set(R[j],k);L.push(R[j])}X[j]=k}
 const pick=(A,a,s)=>{const o=new A(L.length*s);L.forEach((s0,j)=>{for(let k=0;k<s;k++)o[j*s+k]=a[s0*s+k]});return o};
 v0+=tri;v1+=X.length/3;(G[rooms[i]]=G[rooms[i]]||[]).push({v:L.length,c:X.length,q:t.q,pos:pick(Uint16Array,t.pos,3),nor:pick(Int8Array,t.nor,4),uv:pick(Uint16Array,t.uv,2),uv2:pick(Uint16Array,t.uv2,2),idx:L.length<65536?Uint16Array.from(X):X})});
for(const r in G){const l=G[r],h=new Uint32Array(1+2*l.length);h[0]=l.length;l.forEach((t,i)=>{h[1+2*i]=t.v;h[2+2*i]=t.c});const out=[Buffer.from(h.buffer)];for(const t of l)for(const a of [t.q,t.pos,t.nor,t.uv,t.uv2,t.idx]){const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);out.push(b);if(b.length%4)out.push(Buffer.alloc(4-b.length%4))}const B=Buffer.concat(out);fs.writeFileSync(`${Z}/raum_${r}.bin`,B);console.log('Raum',r,l.length,'Teile',l.reduce((a,t)=>a+t.c/3,0)|0,'Dreiecke',(B.length/1e6).toFixed(2),'MB')}
console.log(v0,'→',v1);
