/* Zusammen mit Freunden im Geheimlabor (bis 4 Spieler, NET.coop aus /online/online.js).
   Jeder läuft selbst; gelöste Rätsel, Tasche, Notizen, Licht und Haken gehören allen gemeinsam.
   Jede Änderung wird als Ereignis {k:'f'} geschickt, eine Raumwahl des Gastgebers als {k:'s'}. */
window.quarksFreunde=q=>{
const $=q.$,esc=t=>String(t).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'})[c]);
const FARBE=['#4aa8ff','#ff7a4a','#6fd05a','#c77aff'];
let on=0,last=null,gen=0,iv=0,applying=0;
const copy=o=>JSON.parse(JSON.stringify(o)),snap=()=>({f:{...q.S.f},n:{...q.S.n},d:q.S.dark||0});
const paket=()=>{const S=q.S;return JSON.stringify({f:S.f,n:S.n,ok:S.ok,sk:S.sk,t:S.t,dark:S.dark,lvl:S.lvl,ab:S.ab||0,tief:S.tief||0});};
const name=u=>{const p=NET.players().find(p=>p.uid===u);return p?p.name:'Jemand';};
function changed(){/* wird bei jedem Speichern aufgerufen */if(!on||applying||!last)return;const S=q.S,f={},n={};let c=0;for(const k in S.f)if(S.f[k]!==last.f[k]){f[k]=S.f[k];c=1;}for(const k in S.n)if(S.n[k]!==last.n[k]){n[k]=S.n[k];c=1;}const d=S.dark||0;if(d!==last.d)c=1;if(!c)return;last=snap();NET.emit({k:'f',g:gen,f,n,d,id:q.cur||''});if(NET.isHost())NET.put('qs',{g:gen,s:paket(),r:0});}
function ev(e){if(e.k==='s'){if(e.g>gen)holen();return;}if(e.k==='f'&&e.g===gen){applying=1;const S=q.S;let neu=0;for(const k in e.f||{}){if(S.f[k]!==e.f[k]){S.f[k]=e.f[k];if(e.f[k])neu=k;}}Object.assign(S.n,e.n||{});S.dark=e.d||0;const wer=name(e.by),was=q.names[e.id];const same=q.isOpen()&&q.cur===e.id;if(neu&&same)q.back();q.draw();last=snap();applying=0;if(neu==='ziel'){q.win();return;}if(neu)q.say(`${wer} hat etwas geschafft${was?': '+was:''}!`);if(NET.isHost())NET.put('qs',{g:gen,s:paket(),r:0});}}
/* Gemeinsamen Stand vom Gastgeber holen (Start, Raumwahl, Beitritt) */
function holen(){const d=NET.room&&NET.room.data&&NET.room.data.qs;if(!d||d.g<=gen&&last)return false;let s;try{s=JSON.parse(d.s);}catch(e){return false;}gen=d.g;applying=1;q.setze(s,d.raum||0);last=snap();applying=0;return true;}
function start(){on=1;last=null;gen=0;NET.evReset();q.online(1);q.menu(0);
 if(NET.isHost()){const n=+$('mRaum').value||1;NET.put('qs',null);applying=1;q.frisch();q.springe(n);applying=0;gen=1;last=snap();NET.put('qs',{g:gen,s:paket(),raum:n});q.say('Ihr seid zusammen im Labor! Teilt euch auf: Was einer löst oder findet, gilt für alle.');}
 else q.say('Warte auf den Gastgeber …');
 clearInterval(iv);iv=setInterval(takt,120);}
let zt=0;function takt(){if(!on)return;if(!NET.roomId){stop();return;}if(!last){if(!NET.isHost()){if(holen())q.say('Du bist dabei! Was einer löst oder findet, gilt für alle.');}}else NET.evPump(ev);
 const w=q.Lab.where(),v=q.Lab.speed?q.Lab.speed():0,o={p:[w[0],w[1],w[2],v].map(x=>x.toFixed(2)).join(' ')};if(NET.isHost())o.z=q.S.t;NET.live(o);
 const P=NET.players(),L=[];for(const p of NET.others()){const l=(NET.liveOf&&NET.liveOf(p.uid))||p;if(!l||!l.p)continue;const a=l.p.split(' ').map(Number);const i=P.findIndex(x=>x.uid===p.uid);L.push({id:p.uid,x:a[0],z:a[1],yaw:a[2],v:a[3],name:(P[i]&&P[i].name)||'Freund',c:FARBE[(P[i]&&P[i].seat||0)%4]});if(p.uid===NET.hostUid()&&l.z&&Math.abs(l.z-q.S.t)>2)q.S.t=l.z;}
 q.Lab.mates(L);if(++zt%8===0){abgleich();const h=P.map(p=>`<span style="color:${FARBE[(p.seat||0)%4]}">● ${esc(p.name)}${p.uid===NET.myUid()?' (du)':''}</span>`).join('');if($('leute').innerHTML!==h)$('leute').innerHTML=h;$('leute').hidden=false;}}
/* Sicherheitsnetz: Geht ein Ereignis im Netz verloren, gleicht der gemeinsame Stand es wieder aus */
let qt=0;function abgleich(){if(!last||applying)return;const d=NET.room&&NET.room.data&&NET.room.data.qs;if(!d||!d.s)return;if(d.g>gen){holen();return;}if(d.g!==gen)return;let s;try{s=JSON.parse(d.s);}catch(e){return;}const f={},m={};let c=0,w=0;for(const k in s.f)if(k!=='shut'&&s.f[k]&&!q.S.f[k]){f[k]=s.f[k];c=1;}for(const k in q.S.f)if(k!=='shut'&&q.S.f[k]&&!s.f[k]){m[k]=q.S.f[k];w=1;}
 if(NET.isHost()){if(w)NET.put('qs',{g:gen,s:paket(),r:0});return;}if(c)ev({k:'f',g:gen,f,n:s.n||{},d:s.dark||0,id:'',by:NET.hostUid()});if(w){if(++qt>4){qt=0;NET.emit({k:'f',g:gen,f:m,n:{...q.S.n},d:q.S.dark||0,id:''});}}else qt=0;}
/* Der Gastgeber hat einen Raum gewählt */
function sprung(n){if(!on||applying)return;gen++;last=snap();NET.put('qs',{g:gen,s:paket(),raum:n});NET.emit({k:'s',g:gen});}
function stop(){if(!on)return;on=0;clearInterval(iv);$('leute').hidden=true;q.Lab.mates([]);q.online(0);}
if(window.NET&&NET.coop)NET.coop({title:'Quarks Geheimlabor',label:'Mit Freunden spielen',note:'Bis 4 Spieler: zusammen durch das Labor. Was einer löst oder findet, gilt für alle.',min:1,max:4,mount:'#mOnline',start,stop});
return {changed,sprung,get on(){return on},leave(){if(on){try{NET.leave()}catch(e){}stop();}},host:()=>!on||NET.isHost()};
};
