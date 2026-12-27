// Schiebebild 4x4: schwere Startstellung mit kürzester Lösung suchen -> p15.json
let seed=99;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const goal=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0],md=b=>{let s=0;for(let i=0;i<16;i++){const v=b[i];if(v){const g=v-1;s+=Math.abs((g&3)-(i&3))+Math.abs((g>>2)-(i>>2))}}return s};
const D=[-4,4,-1,1];let nodes,limit,path;
const dfs=(b,z,g,h,prev)=>{if(g+h>limit)return g+h;if(h===0)return -1;if(++nodes>6e7)return 1e9;let min=1e9;for(let k=0;k<4;k++){if(prev>=0&&(k^1)===prev)continue;const d=D[k],n=z+d;if(n<0||n>15||(k>1&&(n>>2)!==(z>>2)))continue;const v=b[n],g0=v-1,h2=h-(Math.abs((g0&3)-(n&3))+Math.abs((g0>>2)-(n>>2)))+(Math.abs((g0&3)-(z&3))+Math.abs((g0>>2)-(z>>2)));b[z]=v;b[n]=0;path.push(v);const t=dfs(b,n,g+1,h2,k);if(t===-1)return -1;path.pop();b[n]=v;b[z]=0;if(t<min)min=t}return min};
const solve=b=>{b=b.slice();limit=md(b);nodes=0;path=[];for(;;){const t=dfs(b,b.indexOf(0),0,md(b),-1);if(t===-1)return path.slice();if(t>=1e9)return null;limit=t}};
let best=null;const t0=Date.now();while(Date.now()-t0<150000){const b=goal.slice();let z=15,p=-1;for(let i=0;i<300;i++){const o=[0,1,2,3].filter(k=>{const n=z+D[k];return n>=0&&n<16&&(k<2||(n>>2)===(z>>2))&&(k^1)!==p}),k=o[Math.floor(rnd()*o.length)];b[z]=b[z+D[k]];z+=D[k];b[z]=0;p=k}
 if(z!==15||md(b)<34)continue;const s=solve(b);if(!s)continue;if(s.length<=52&&(!best||s.length>best.s.length)){best={b,s};console.log(s.length,nodes,JSON.stringify(b))}}
require('fs').writeFileSync('p15.json',JSON.stringify(best));console.log('fertig',best.s.length,best.s.join(' '))
