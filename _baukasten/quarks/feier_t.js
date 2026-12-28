const {chromium}=require('playwright');const [w,h]=[+process.argv[2]||360,+process.argv[3]||780];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:w,height:h}});const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
await p.setContent('<body style="margin:0;background:linear-gradient(#1a2440,#39301f);height:100vh"><div id=r style="color:#fff">Spiel</div></body>');
await p.addScriptTag({path:'/home/user/escape-room-hd/feier.js'});
await p.evaluate(()=>{window.N=0;window.F=feier({sek:2537,tone(){window.N++},ende(){document.getElementById('r').textContent='ENDE'}})});
const T=[1.6,2.7,3.3,5,6.6,7.6,8.4,9.4,11.5,14];let t0=Date.now();
for(const t of T){await p.waitForTimeout(Math.max(0,t*1000-(Date.now()-t0)));const tt=await p.evaluate(()=>F.t);await p.screenshot({path:`fe_${w}_${T.indexOf(t)}.png`});console.log(t,'->',tt.toFixed(2))}
console.log('Töne',await p.evaluate(()=>N),'Canvas',await p.locator('#feier').count());
await p.mouse.click(w/2,h/2);await p.waitForTimeout(600);console.log(await p.textContent('#r'),'Canvas',await p.locator('#feier').count(),'Fehler',err);
await b.close()})();
