/* =================== SPIELSTAND & WIRTSCHAFT =================== */
let S=null,MODE='karriere';
const DAYSEC=20;// 1 Spieltag = 20 Sekunden bei 1×
function newState(o){const d=new Date();d.setUTCHours(0,0,0,0);
 return {v:1,mode:MODE,name:o.name,code:o.code,c1:o.c1,c2:o.c2,logo:o.logo,home:o.home,hub:o.hub,money:MODE==='mgmt'?4e6:1.3e6,t:6,d0:+d,lv:MODE==='mgmt'?3:1,xp:0,
  fleet:[],routes:[],bases:[o.hub],staff:{pil:1,cop:1,fa:1,tec:1,gnd:3,mgr:0},sk:{pil:1,cop:1,fa:1,tec:1,gnd:1,mgr:1},
  liv:[o.liv],st:{pax:0,manual:0,liv:0,cab:0,butter:0,night:0,legs:0,rev:0,late:0,ontime:0,cargo:0},visited:{[o.hub]:1},sat:70,punct:90,
  fin:{cur:{inc:0,fuel:0,fee:0,staff:0,maint:0,other:0},days:[]},q:{},tempo:1,autoMaint:true,contracts:[],log:[],nid:1,gfx:1,ctrl:0,voice:false,last:Date.now()};}
function loadS(m){try{const s=JSON.parse(KIT.get(SAVEK[m||MODE],'null')||'null');return s&&s.v?s:null;}catch(e){return null;}}
function save(){if(!S||S.ro)return;S.last=Date.now();KIT.set(SAVEK[S.mode],JSON.stringify(S));}
const uid=()=>'x'+(S.nid++)+Math.random().toString(36).slice(2,5);
function regMark(){const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';let r='';for(let i=0;i<4;i++)r+=L[Math.floor(Math.random()*26)];return (S.home==='DE'?'D':S.home)+'-'+r;}
function addPlane(t,at,o){const P=PT[t];const lay=P.k==='cargo'?1:1;const p={id:uid(),t,reg:regMark(),nm:'',liv:0,cond:100,hrs:0,r:null,loc:at||S.hub,st:'idle',leg:null,val:P.cost,lend:false,
  cab:{lay,f:0,b:P.k==='long'?Math.round(P.seat*.12):P.k==='mid'?Math.round(P.seat*.06):0,sc:0,cp:0,li:0,x:{}}};if(o)Object.assign(p,o);S.fleet.push(p);return p;}
/* --- Spielzeit, Datum, Tag/Nacht, Jahreszeit --- */
function gDate(t){return S?new Date(S.d0+(t??S.t)*3600e3):new Date();}
function dateTxt(){const d=gDate();return d.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'UTC'})+' · '+String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0');}
function localHour(code,t){const d=gDate(t);return ((d.getUTCHours()+d.getUTCMinutes()/60+AP[code].lo/15)%24+24)%24;}
function seasonAt(code,t){let m=gDate(t).getUTCMonth();if(AP[code].la<0)m=(m+6)%12;const tr=Math.abs(AP[code].la)<23;return tr?(m>=5&&m<=9?'Regenzeit':'Trockenzeit'):SEASONS[m];}
function hsh(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function wxAt(code,t){const a=AP[code];const blk=Math.floor((t??S.t)/6);const r=(hsh(code+blk)%1000)/1000;const se=seasonAt(code,t);const des=['AE','QA','EG'].includes(a.cc);const tr=Math.abs(a.la)<23;
 let tb;if(des)tb=[['sonne',.82],['wolken',.14],['nebel',.04]];
 else if(se==='Winter'&&Math.abs(a.la)>38)tb=[['sonne',.28],['wolken',.32],['schnee',.2],['nebel',.12],['regen',.08]];
 else if(se==='Sommer'||se==='Regenzeit'||tr)tb=[['sonne',.48],['wolken',.24],['regen',.13],['gewitter',.12],['nebel',.03]];
 else tb=[['sonne',.36],['wolken',.32],['regen',.2],['nebel',.09],['gewitter',.03]];
 let c=0;for(const [k,p] of tb){c+=p;if(r<c)return k;}return tb[0][0];}
const isNight=(code,t)=>{const h=localHour(code,t);return h<6.2||h>=19.8;};
/* --- Nachfrage --- */
function mkt(a,b){const A=AP[a],B=AP[b];return 900*Math.pow(A.m*B.m,.55)/Math.pow(1+km(a,b)/1500,.6);}
const ticket=k=>60+.12*k,cargoP=k=>200+1.1*k;
function codeshareB(r){let b=0;for(const c of S.contracts)if(c.bases&&(c.bases.includes(r.a)||c.bases.includes(r.b)))b+=.1;return Math.min(.3,b);}
function attract(r){return Math.pow(1/r.pf,1.6)*(.55+S.sat/100*.75)*(1+codeshareB(r))*(1+Math.min(6,S.staff.mgr)*.02);}
function demand(r){const M=mkt(r.a,r.b),A=attract(r),k=km(r.a,r.b);const lf=clamp(k/5000,0,1);
 const sh=.12;return {e:M*sh*A,b:M*sh*A*(.05+.12*lf)*(AP[r.a].s+AP[r.b].s)/8,f:M*sh*A*.02*lf*(AP[r.a].s+AP[r.b].s)/10,v:M*.006*A,c:M*.006*A};}
function seatsOf(p){const P=PT[p.t];if(P.k==='cargo')return {e:0,b:0,f:0,v:0,c:P.t};if(P.k==='vip')return {e:0,b:0,f:0,v:P.seat,c:0};
 const L=LAYOUT[p.cab.lay];const space=Math.round(P.seat*L.f);const f=p.cab.f||0,b=p.cab.b||0;return {e:Math.max(0,space-f*3-b*2),b,f,v:0,c:0};}
const seatTot=p=>{const s=seatsOf(p);return s.e+s.b+s.f+s.v;};
function legHours(p,a,b){return km(a,b)/PT[p.t].v+.35;}
function turnH(p){const P=PT[p.t];return (P.k==='long'?1.6:P.k==='mid'?1:.6)*(1.15-.05*S.sk.gnd)*(groundOK()?1:1.5);}
function legsPerDay(p,r){return 20/(legHours(p,r.a,r.b)+turnH(p));}
function offered(r){const o={e:0,b:0,f:0,v:0,c:0};for(const p of S.fleet)if(p.r===r.id&&p.st!=='maint'){const s=seatsOf(p),n=legsPerDay(p,r);for(const k in o)o[k]+=s[k]*n;}return o;}
function loadF(r){const D=demand(r),O=offered(r),L={};for(const k in O)L[k]=O[k]>0?Math.min(1,D[k]/O[k]):0;return L;}
/* --- Komfort & Service --- */
function comfort(p){const P=PT[p.t];if(P.k==='cargo')return 70;const s=seatsOf(p),tot=Math.max(1,seatTot(p));let c=48+LAYOUT[p.cab.lay].c+(s.b*2+s.f*4)/tot*25;
 for(const k in p.cab.x)if(p.cab.x[k])c+=CAB_X[k].c;if(P.k==='vip')c+=25;if(p.cond<50)c-=10;return clamp(c,5,100);}
function service(){const n=need(),fa=S.staff.fa/Math.max(1,n.fa);return clamp(40+S.sk.fa*9+(fa>=1?10:-35*(1-fa)),0,100);}
/* --- Personalbedarf --- */
function need(){const n={pil:0,cop:0,fa:0,tec:0,gnd:0,mgr:0};let act=0;
 for(const p of S.fleet){if(p.st==='lease')continue;const P=PT[p.t];act++;const two=p.r&&(()=>{const r=S.routes.find(x=>x.id===p.r);return r&&legHours(p,r.a,r.b)>8;})();n.pil+=two?2:1;n.cop+=two?2:1;if(P.k!=='cargo')n.fa+=Math.max(1,Math.ceil(seatTot(p)/50));}
 n.tec=Math.ceil(act/2);n.gnd=S.bases.length*3+Math.ceil(act/3);n.mgr=Math.floor(act/8);return n;}
function groundOK(){return S.staff.gnd>=need().gnd;}
function crewFor(){/* welche Flugzeuge haben eine Besatzung */const ok=new Set();let pil=S.staff.pil,cop=S.staff.cop;
 for(const p of S.fleet){if(p.st==='lease')continue;const r=p.r&&S.routes.find(x=>x.id===p.r);const nn=r&&legHours(p,r.a,r.b)>8?2:1;if(pil>=nn&&cop>=nn){pil-=nn;cop-=nn;ok.add(p.id);}}return ok;}
/* --- Geld --- */
function earn(v,k){S.money+=v;S.fin.cur.inc+=v;S.st.rev+=v;}
function spend(v,k){S.money-=v;S.fin.cur[k||'other']=(S.fin.cur[k||'other']||0)+v;}
function addXP(n){S.xp+=n;let up=false;while(S.xp>=LVXP(S.lv)){S.xp-=LVXP(S.lv);S.lv++;up=true;}if(up){toast(`⭐ Level <b>${S.lv}</b> erreicht! ${PLANES.filter(p=>p.lv===S.lv).map(p=>'Neu: '+p.n).join(', ')}`,'good',4000);sWin();}}
function fleetVal(){return S.fleet.filter(p=>p.st!=='lease'||!p.lessor).reduce((a,p)=>a+(p.lessor?0:p.val*(.55+.4*p.cond/100)),0);}
function value(){return Math.round(S.money+fleetVal()+S.bases.slice(1).reduce((a,b)=>a+BASEC[AP[b].s]*.6,0));}
function logE(t){S.log.unshift({t:S.t,x:t});if(S.log.length>40)S.log.length=40;}
/* --- Simulation --- */
let CREW=new Set(),crewT=0;
function simStep(dtReal){if(!S||S.ro)return;const H=dtReal*S.tempo*24/DAYSEC;if(H<=0)return;const n=Math.ceil(H/.25);for(let i=0;i<n;i++)simH(H/n,dtReal/n);}
function simH(h,dtReal){const oldDay=Math.floor(S.t/24);S.t+=h;
 crewT-=dtReal;if(crewT<=0){crewT=1;CREW=crewFor();}
 for(const p of S.fleet)planeStep(p,h);
 const nd=Math.floor(S.t/24);if(nd>oldDay)for(let d=oldDay;d<nd;d++)dayEnd();}
function planeStep(p,h){if(p.st==='manual'||p.st==='lease')return;
 if(p.st==='maint'){p.mt-=h*(1+.15*S.sk.tec);if(p.mt<=0){p.st='idle';p.cond=100;}return;}
 if(p.st==='fly'){p.leg.left-=h;p.hrs+=h;if(p.leg.left<=0)arrive(p);return;}
 if(p.st==='turn'){p.tl-=h;if(p.tl<=0)p.st='idle';return;}
 if(p.st==='idle'){if(p.cond<25){if(S.autoMaint)startMaint(p);return;}if(S.autoMaint&&p.cond<45){startMaint(p);return;}
  const r=p.r&&S.routes.find(x=>x.id===p.r);if(!r||!CREW.has(p.id))return;
  const to=p.loc===r.a?r.b:p.loc===r.b?r.a:r.a;depart(p,p.loc,to,!(p.loc===r.a||p.loc===r.b));}}
function delayChance(p,a,b){return WX[wxAt(a)].d+WX[wxAt(b)].d*.6+(p.cond<50?.12:0)+(groundOK()?0:.15)-S.sk.pil*.015-S.sk.gnd*.015+.04;}
function depart(p,a,b,ferry){const late=Math.random()<clamp(delayChance(p,a,b),0,.8);const dl=late?rnd(.3,1.6):0;const dur=legHours(p,a,b);
 p.st='fly';p.leg={a,b,dur:dur+dl,left:dur+dl,late,ferry:!!ferry,t0:S.t};}
function startMaint(p){if(p.st==='fly'||p.st==='manual')return false;const c=Math.round(PT[p.t].cost*.006*(1+(100-p.cond)/50));spend(c,'maint');p.st='maint';p.mt=10;logE(`🔧 ${p.reg} in der Wartung (${fmtE(c)})`);return true;}
function legResult(p,a,b,mult){/* Passagiere und Geld für einen Flug */const r=S.routes.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));const k=km(a,b);const s=seatsOf(p);const P=PT[p.t];
 let L;if(r&&p.r===r.id)L=loadF(r);else{const fake={a,b,pf:1};const D=demand(fake);L={};for(const c in s)L[c]=s[c]?Math.min(1,D[c]*.4/(s[c]*6)):0;}
 const pr=ticket(k)*(r?r.pf:1);const pax={e:0,b:0,f:0,v:0,c:0};for(const c in s)pax[c]=Math.round(s[c]*clamp(L[c]*rnd(.9,1.06),0,1));
 let inc=(pax.e*pr+pax.b*pr*3+pax.f*pr*6+pax.v*pr*9+pax.c*cargoP(k)*(r?r.pf:1))*(mult||1);
 const fuel=P.fuel*k*(1-.03*(S.sk.pil-1));const fee=FEE[AP[b].s]*4*(P.k==='cargo'?P.t*3:seatTot(p));
 return {r,pax,np:pax.e+pax.b+pax.f+pax.v,inc,fuel,fee,k};}
function arrive(p){const {a,b,late,ferry}=p.leg;const R=legResult(p,a,b);p.st='turn';p.tl=turnH(p);p.loc=b;p.cond=Math.max(0,p.cond-p.leg.dur*(.4-.04*S.sk.tec)*(PT[p.t].k==='long'?.6:1));
 spend(R.fuel,'fuel');spend(R.fee,'fee');if(!ferry){earn(R.inc);S.st.pax+=R.np;S.st.cargo+=R.pax.c;S.st.legs++;if(R.r){R.r.pax=(R.r.pax||0)+R.np;R.r.rev=(R.r.rev||0)+R.inc;R.r.legs=(R.r.legs||0)+1;}
  late?S.st.late++:S.st.ontime++;S.punct=S.punct*.97+(late?0:100)*.03;const fair=clamp(100-((R.r?R.r.pf:1)-1)*60,30,100);
  const ls=(late?45:100)*.3+comfort(p)*.35+service()*.25+fair*.1;if(R.np>0||R.pax.c>0)S.sat=S.sat*.97+ls*.03;addXP(Math.max(1,Math.round((R.np+R.pax.c*3)/40)));}
 S.visited[b]=1;p.leg=null;}
function dayEnd(){const n=need();let pay=0;for(const k in STAFF)pay+=S.staff[k]*STAFF[k].pay*(1+.12*(S.sk[k]-1));spend(pay,'staff');
 let mt=0;for(const p of S.fleet)if(!p.lessor)mt+=PT[p.t].mt;spend(mt,'maint');let bf=0;S.bases.forEach((b,i)=>{if(i>0)bf+=BASEC[AP[b].s]*.002;});if(bf)spend(bf,'other');
 S.fin.days.push({d:Math.floor(S.t/24),...S.fin.cur});if(S.fin.days.length>30)S.fin.days.shift();S.fin.cur={inc:0,fuel:0,fee:0,staff:0,maint:0,other:0};
 if(typeof onDayEnd==='function')onDayEnd();}
/* Offline-Fortschritt: höchstens 2 Spieltage, nur Hälfte */
function offline(){const ms=Date.now()-(S.last||Date.now());if(ms<60e3)return 0;const sec=Math.min(ms/1000,DAYSEC*2*2);const m0=S.money;const tp=S.tempo;S.tempo=.5;for(let i=0;i<sec;i+=1)simStep(1);S.tempo=tp;return S.money-m0;}
function checkQuests(){for(const q of QL){if(S.q[q.id])continue;if(q.c(S)){S.q[q.id]=1;earn(q.r);addXP(q.xp);toast(`🎯 Aufgabe geschafft: <b>${q.n}</b> · +${fmtE(q.r)}`,'good',4500);logE('🎯 '+q.n);sWin();}}}
