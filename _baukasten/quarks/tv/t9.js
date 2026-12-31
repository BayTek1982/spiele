// Nachgestellte Controller: Switch (standard / eigene Reihenfolge), PlayStation (eigene), stiller Zweitcontroller
(async()=>{const T=await require('./hilf')({D:process.env.D,P:process.env.P});const {g,k,w,ja}=T;
await g.evaluate(()=>{window.L=[];navigator.getGamepads=()=>L;window.mk=(i,id,map,ax,n)=>({index:i,id,mapping:map,axes:ax,connected:true,buttons:Array.from({length:n},()=>({pressed:false,value:0}))});});
const B=async(p,b)=>{await g.evaluate(([p,b])=>L[p].buttons[b].pressed=true,[p,b]);await w(300);await g.evaluate(([p,b])=>L[p].buttons[b].pressed=false,[p,b]);await w(300)};
const pos=()=>g.evaluate(()=>Lab.where()),vis=q=>g.locator(q).isVisible();
await g.evaluate(()=>{L=[mk(0,'Pro Controller (STANDARD GAMEPAD Vendor: 057e Product: 2009)','standard',[0,0,0,0],17),mk(1,'Fernbedienung','',[-1,-1,-1],4)]});await w(300);
await B(0,1);ja(!(await vis('#menu')),'Switch: A startet das Spiel');
const stick=async(a,l)=>{const p=await pos();await g.evaluate(a=>{const o=L[0].axes;L[0].axes=o.map((v,i)=>a[i]!==undefined?a[i]:v)},a);await w(700);const q=await pos();await g.evaluate(a=>{L[0].axes=L[0].axes.map((v,i)=>a[i]!==undefined?0:v)},a);await w(200);return [Math.hypot(q[0]-p[0],q[1]-p[1]),q[2]-p[2]]};
let r=await stick({1:-1});ja(r[0]>.2&&Math.abs(r[1])<.05,'Switch: laufen',r);r=await stick({2:1});ja(Math.abs(r[1])>.2,'Switch: umschauen',r);
r=await stick({});ja(!r[0]&&Math.abs(r[1])<.01,'Zweites Gerät stört nicht',r);ja(/^A/.test(await g.textContent('#tvz')),'Schild zeigt A');
await B(0,9);ja(await vis('#tvm'),'+ öffnet Menü');await g.screenshot({path:'g1.png'});await B(0,0);ja(!(await vis('#tvm')),'B geht zurück');
// eigene Reihenfolge, 6 Achsen
await g.evaluate(()=>{L=[mk(0,'0e6f-PDP Afterglow Wave','',[0,0,0,0,0,0],14)]});await w(200);await B(0,1);await B(0,0);while(await vis('#tvm')||await g.evaluate(()=>TVX.isOpen()||!!Lab.focused))await B(0,0);
r=await stick({2:1});ja(Math.abs(r[1])>.2,'Switch roh: umschauen',r);r=await stick({5:-1});ja(r[0]>.2,'Switch roh: Steuerkreuz läuft',r);
// PlayStation eigene Reihenfolge, 8 Achsen mit L2/R2 auf -1
await g.evaluate(()=>{L=[mk(0,'054c-0ce6-Wireless Controller','',[0,0,-1,0,0,-1,0,0],13)]});await w(200);r=await stick({1:-1});ja(r[0]>.2&&Math.abs(r[1])<.05,'PS roh: läuft gerade, dreht nicht von allein',r);r=await stick({3:1});ja(Math.abs(r[1])>.2,'PS roh: umschauen',r);
// Testseite und Knöpfe festlegen
while(await g.evaluate(()=>!!Lab.focused))await k('Escape',1,300);await k('Escape',1,300);for(let i=0;i<5;i++)await k('ArrowDown');ja(await g.evaluate(()=>TVX.nav.cur.id)==='tvpad','Testseite erreichbar',await g.evaluate(()=>TVX.nav.cur.id));await k('Enter',1,300);ja(/Gefunden: 054c/.test(await g.textContent('#tvct')),'Testseite zeigt Controller');
await k('ArrowRight');await k('Enter',1,300);ja(/Drücke am Controller/.test(await g.textContent('#tvct')),'Festlegen beginnt');await g.screenshot({path:'g2.png'});for(const b of [5,6,7,4])await B(0,b);await k('Escape',1,400);await B(0,7);ja(await vis('#tvm'),'eigener Menüknopf');await B(0,6);ja(!(await vis('#tvm')),'eigener Zurückknopf');
await g.evaluate(()=>{L=[]});await k('Escape',1,300);for(let i=0;i<5;i++)await k('ArrowDown');await k('Enter',1,300);await g.screenshot({path:'g3.png'});ja(/Noch kein Controller/.test(await g.textContent('#tvct')),'Hinweis ohne Controller');
await T.ende()})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)})
