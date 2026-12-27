// Rätsel für die Räume 9-13 aussuchen und nachrechnen -> r9.json
const out={};let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
/* 1 Container schieben (6x6, Ausgang rechts in Zeile 2): schwerste Stellung suchen */
{const key=v=>v.map(c=>c[3]).join(''),occ=v=>{const g=Array(36).fill(-1);v.forEach((c,i)=>{for(let k=0;k<c[1];k++)g[c[0]?(c[3]+k)*6+c[2]:c[2]*6+c[3]+k]=i});return g};
 // Fahrzeug: [senkrecht?, Länge, feste Linie, Position]
 const moves=v=>{const g=occ(v),r=[];v.forEach((c,i)=>{for(const d of [-1,1]){let p=c[3];for(;;){const n=p+d,e=d<0?n:n+c[1]-1;if(e<0||e>5)break;const cell=c[0]?e*6+c[2]:c[2]*6+e;if(g[cell]>=0&&g[cell]!==i)break;p=n;const w=v.map(x=>x.slice());w[i][3]=p;r.push(w)}}});return r};
 let best=null;const t0=Date.now();
 while(Date.now()-t0<45000){const v=[[0,2,2,Math.floor(rnd()*3)]],g=Array(36).fill(0);for(let k=0;k<2;k++)g[12+v[0][3]+k]=1;const n=9+Math.floor(rnd()*4);let tr=0;
  while(v.length<n&&tr++<200){const s=rnd()<.5?1:0,l=rnd()<.3?3:2,line=Math.floor(rnd()*6),p=Math.floor(rnd()*(7-l));if(!s&&line===2)continue;let ok=1;const cs=[];for(let k=0;k<l;k++){const c=s?(p+k)*6+line:line*6+p+k;if(g[c])ok=0;cs.push(c)}if(!ok)continue;cs.forEach(c=>g[c]=1);v.push([s,l,line,p])}
  const seen=new Map([[key(v),v]]);let q=[v];while(q.length&&seen.size<60000){const nq=[];for(const s of q)for(const m of moves(s)){const k=key(m);if(!seen.has(k)){seen.set(k,m);nq.push(m)}}q=nq}
  if(seen.size>=60000)continue;const dist=new Map();q=[];for(const [k,s] of seen)if(s[0][3]===4){dist.set(k,0);q.push(s)}if(!q.length)continue;let last=null,d=0;
  while(q.length){const nq=[];d++;for(const s of q)for(const m of moves(s)){const k=key(m);if(!dist.has(k)){dist.set(k,d);nq.push(m);last=m}}q=nq}
  const D=last?dist.get(key(last)):0;if(!best||D>best.d){best={d:D,v:last};}}
 // Lösung (Züge = Fahrzeug, neue Position)
 const start=best.v,prev=new Map([[key(start),null]]);let q=[start],end=null;while(q.length&&!end){const nq=[];for(const s of q){if(s[0][3]===4){end=s;break}for(const m of moves(s)){const k=key(m);if(!prev.has(k)){prev.set(k,s);nq.push(m)}}}q=nq}
 const path=[];for(let s=end;s;s=prev.get(key(s)))path.unshift(s);const mv=[];for(let i=1;i<path.length;i++){const j=path[i].findIndex((c,k)=>c[3]!==path[i-1][k][3]);mv.push([j,path[i][j][3]])}
 out.rush={v:start,moves:mv};console.log('Container: ',start.length,'Stück,',mv.length,'Züge')}
/* 2 Kugel-Solitär (33 Löcher): eine Lösung suchen, bei der die letzte Kugel in der Mitte liegt */
{const ok=(x,y)=>x>=0&&y>=0&&x<7&&y<7&&((x>1&&x<5)||(y>1&&y<5)),b=[];for(let y=0;y<7;y++)for(let x=0;x<7;x++)b.push(ok(x,y)?1:-1);b[24]=0;const M=[];for(let y=0;y<7;y++)for(let x=0;x<7;x++)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(ok(x,y)&&ok(x+2*dx,y+2*dy))M.push([y*7+x,(y+dy)*7+x+dx,(y+2*dy)*7+x+2*dx]);
 const bad=new Set(),sol=[];let n=32,calls=0;const dfs=()=>{if(n===1)return b[24]===1;const k=b.join('');if(bad.has(k))return false;if(++calls>4e7)return false;for(const [a,m,c] of M)if(b[a]===1&&b[m]===1&&b[c]===0){b[a]=0;b[m]=0;b[c]=1;n--;sol.push([a,c]);if(dfs())return true;sol.pop();n++;b[a]=1;b[m]=1;b[c]=0}bad.add(k);return false};
 console.log('Solitär gelöst:',dfs(),sol.length,'Sprünge',calls);out.peg=sol}
/* 3 Springer-Rundgang 6x6 ab Ecke oben links */
{const N=6,J=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],v=Array(36).fill(0),p=[0];v[0]=1;const nb=c=>J.map(([a,b])=>[c%6+a,(c/6|0)+b]).filter(([x,y])=>x>=0&&y>=0&&x<N&&y<N).map(([x,y])=>y*6+x).filter(c=>!v[c]);
 const go=()=>{if(p.length===36)return true;const o=nb(p.at(-1)).map(c=>[nb(c).length,c]).sort((a,b)=>a[0]-b[0]);for(const [,c] of o){v[c]=1;p.push(c);if(go())return true;p.pop();v[c]=0}return false};console.log('Springer:',go());out.knight=p}
/* 4 Lichter aus 5x5: Start so, dass man mindestens 15 Mal drücken muss (Ziel: alle an) */
{const T=i=>{let m=0;const x=i%5,y=i/5|0;for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<5&&Y<5)m|=1<<(Y*5+X)}return m},tg=[...Array(25)].map((_,i)=>T(i)),pc=n=>{let c=0;while(n){c+=n&1;n>>>=1}return c};
 // Kern: Drück-Muster ohne Wirkung
 const ker=[];for(let top=1;top<32;top++){let pr=top,st=0;for(let i=0;i<5;i++)if(top>>i&1)st^=tg[i];for(let r=1;r<5;r++){let row=0;for(let c=0;c<5;c++)if(st>>((r-1)*5+c)&1){row|=1<<c;st^=tg[r*5+c]}pr|=row<<(r*5)}if(st===0)ker.push(pr)}
 let best=null;for(let t=0;t<200000;t++){let x=Math.floor(rnd()*33554432);const w=Math.min(pc(x),...ker.map(k=>pc(x^k)));if(!best||w>best.w){const all=[x,...ker.map(k=>x^k)].sort((a,b)=>pc(a)-pc(b));best={w,x:all[0]}}}
 let st=(1<<25)-1;const press=[];for(let i=0;i<25;i++)if(best.x>>i&1){st^=tg[i];press.push(i)}out.lights={start:[...Array(25)].map((_,i)=>st>>i&1),press};console.log('Lampen: Kern',ker.length,'mindestens',best.w,'Mal drücken')}
require('fs').writeFileSync('r9.json',JSON.stringify(out));console.log(JSON.stringify(out).length)
