/* Figur-Gerüst (aus Spinnen-Held übernommen) */
const CAPC={};
function capG(r,l){const k=r+'_'+l;return CAPC[k]||(CAPC[k]=new T.CapsuleGeometry(r,l,4,10));}
/* Figur mit Gelenken */
function mkRig(o){o=o||{};const g=new T.Group();const body=new T.Group();body.position.y=1.0;g.add(body);const M1=o.m1,M2=o.m2||o.m1,SK=o.skin||M1;const B=o.bulk||1;
 const P=(geo,m,x,y,z)=>{const k=new T.Mesh(geo,m);k.position.set(x,y,z);k.castShadow=true;return k;};
 const hips=P(capG(.15*B,.12),M2,0,.02,0);hips.rotation.z=Math.PI/2;body.add(hips);
 const spine=new T.Group();spine.position.y=.08;body.add(spine);
 const torso=P(capG(.17*B,.32),M1,0,.28,0);torso.scale.set(1.15,1,.72);spine.add(torso);
 const chest=new T.Group();chest.position.y=.48;spine.add(chest);
 const neck=new T.Group();neck.position.y=.14;chest.add(neck);const head=P(GEOC.hs||(GEOC.hs=new T.SphereGeometry(1,20,16)),o.headM||M1,0,.12,0);head.scale.set(.115,.14,.13);neck.add(head);
 if(o.eyes){const v=new T.Mesh(GEOC.vis||(GEOC.vis=new T.SphereGeometry(1,24,6,Math.PI/2-1.05,2.1,1.28,.32)),o.eyes);v.scale.set(.121,.147,.137);v.position.y=.12;neck.add(v);const cr=new T.Mesh(G(),M2);cr.scale.set(.03,.05,.2);cr.position.set(0,.26,-.01);neck.add(cr);const bk=new T.Mesh(GEOC.bk||(GEOC.bk=new T.ConeGeometry(.035,.07,4)),M2);bk.rotation.x=Math.PI/2+.4;bk.position.set(0,.07,.13);neck.add(bk);}
 if(o.emb){const em=new T.Mesh(new T.PlaneGeometry(.26,.26),o.emb);em.position.set(0,-.05,.13*B);chest.add(em);}
 const shoulders=P(capG(.07*B,.32),M2,0,0,0);shoulders.rotation.z=Math.PI/2;chest.add(shoulders);
 const arm=(sx)=>{const sh=new T.Group();sh.position.set(sx*.22*B,0,0);chest.add(sh);sh.add(P(capG(.058*B,.2),M2,0,-.14,0));const el=new T.Group();el.position.y=-.3;sh.add(el);el.add(P(capG(.05*B,.2),M1,0,-.13,0));const hd=P(GEOC.sp||(GEOC.sp=new T.SphereGeometry(1,16,12)),o.handM||M1,0,-.29,0);hd.scale.set(.055,.065,.045);el.add(hd);return {sh,el,hd};};
 const leg=(sx)=>{const hp=new T.Group();hp.position.set(sx*.1*B,0,0);body.add(hp);hp.add(P(capG(.075*B,.3),M1,0,-.22,0));const kn=new T.Group();kn.position.y=-.46;hp.add(kn);kn.add(P(capG(.062*B,.3),M2,0,-.2,0));const ft=P(G(),o.footM||M2,0,-.44,.05);ft.scale.set(.1,.07,.24);kn.add(ft);return {hp,kn};};
 const L=arm(-1),R=arm(1),LL=leg(-1),RL=leg(1);
 g.userData.J={body,spine,neck,shL:L.sh,elL:L.el,shR:R.sh,elR:R.el,hipL:LL.hp,knL:LL.kn,hipR:RL.hp,knR:RL.kn,handL:L.hd,handR:R.hd,chest,head};
 g.userData.cur={};return g;}
/* Posen: Zielwinkel je Gelenk [x,y,z] */
const JK=['spine','neck','shL','elL','shR','elR','hipL','knL','hipR','knR'];
function pose(name,t,o){o=o||{};const P={};const s=Math.sin(t),c=Math.cos(t);
 switch(name){
  case 'idle':P.spine=[.02*Math.sin(t*.3),0,0];P.shL=[.05,0,-.12];P.shR=[.05,0,.12];P.elL=[-.15,0,0];P.elR=[-.15,0,0];P.hipL=[0,0,-.03];P.hipR=[0,0,.03];P.knL=[.04,0,0];P.knR=[.04,0,0];break;
  case 'run':{const a=o.sp||1;P.spine=[.25*a,s*.08,0];P.neck=[-.2*a,0,0];P.hipL=[-s*.9*a,0,0];P.hipR=[s*.9*a,0,0];P.knL=[(.4+Math.max(0,s)*1.3)*a,0,0];P.knR=[(.4+Math.max(0,-s)*1.3)*a,0,0];P.shL=[s*.9*a,0,-.15];P.shR=[-s*.9*a,0,.15];P.elL=[-1.2*a,0,0];P.elR=[-1.2*a,0,0];break;}
  case 'sprint':P.spine=[.5,s*.1,0];P.neck=[-.45,0,0];P.hipL=[-s*1.1,0,0];P.hipR=[s*1.1,0,0];P.knL=[.5+Math.max(0,s)*1.6,0,0];P.knR=[.5+Math.max(0,-s)*1.6,0,0];P.shL=[1.1,0,-.5];P.shR=[1.1,0,.5];P.elL=[-.2,0,0];P.elR=[-.2,0,0];break;
  case 'jump':P.spine=[.15,0,0];P.hipL=[-1.2,0,-.1];P.hipR=[-.4,0,.1];P.knL=[1.8,0,0];P.knR=[.7,0,0];P.shL=[-2.6,0,-.3];P.shR=[-.4,0,.5];P.elL=[-.3,0,0];P.elR=[-1,0,0];break;
  case 'fall':P.spine=[-.1,0,0];P.hipL=[-.3,0,-.3];P.hipR=[.2,0,.3];P.knL=[.6,0,0];P.knR=[.9,0,0];P.shL=[-.4,0,-1.3+s*.1];P.shR=[-.4,0,1.3-s*.1];P.elL=[-.4,0,0];P.elR=[-.4,0,0];break;
  case 'swing':{const L=o.left;P.spine=[-.05,0,L?.15:-.15];P.neck=[-.3,0,0];P.hipL=[-.9,0,-.15];P.hipR=[-.35,0,.15];P.knL=[1.7,0,0];P.knR=[1.2,0,0];
   if(L){P.shL=[-3,0,-.25];P.elL=[0,0,0];P.shR=[.3,0,.6];P.elR=[-.9,0,0];}else{P.shR=[-3,0,.25];P.elR=[0,0,0];P.shL=[.3,0,-.6];P.elL=[-.9,0,0];}break;}
  case 'zip':P.spine=[-.2,0,0];P.shL=[-2.4,0,-.15];P.shR=[-2.4,0,.15];P.elL=[0,0,0];P.elR=[0,0,0];P.hipL=[-.2,0,0];P.hipR=[.1,0,0];P.knL=[.5,0,0];P.knR=[.3,0,0];break;
  case 'glide':P.spine=[-.1,0,0];P.neck=[-.6,0,0];P.shL=[-.1,0,-1.45];P.shR=[-.1,0,1.45];P.elL=[0,0,0];P.elR=[0,0,0];P.hipL=[.05,0,-.12];P.hipR=[.05,0,.12];P.knL=[.1,0,0];P.knR=[.1,0,0];break;
  case 'dive':P.neck=[-.9,0,0];P.shL=[.9,0,-.25];P.shR=[.9,0,.25];P.elL=[-.1,0,0];P.elR=[-.1,0,0];P.hipL=[.1,0,0];P.hipR=[.1,0,0];P.knL=[.2,0,0];P.knR=[.2,0,0];break;
  case 'wall':{P.spine=[.2,0,0];P.neck=[-.5,0,0];P.shL=[-2.2-s*.7,0,-.35];P.shR=[-2.2+s*.7,0,.35];P.elL=[-.8-c*.5,0,0];P.elR=[-.8+c*.5,0,0];P.hipL=[-1-s*.6,0,-.45];P.hipR=[-1+s*.6,0,.45];P.knL=[1.6+s*.3,0,0];P.knR=[1.6-s*.3,0,0];break;}
  case 'perch':P.spine=[.55,0,0];P.neck=[-.5,0,0];P.hipL=[-1.9,0,-.45];P.hipR=[-1.9,0,.45];P.knL=[2.4,0,0];P.knR=[2.4,0,0];P.shL=[-.6,0,-.3];P.shR=[-.6,0,.3];P.elL=[-.6,0,0];P.elR=[-.6,0,0];break;
  case 'land':P.spine=[.7,0,0];P.neck=[-.6,0,0];P.hipL=[-1.8,0,-.3];P.hipR=[-.2,0,.4];P.knL=[2.2,0,0];P.knR=[2.3,0,0];P.shR=[.8,0,.3];P.elR=[0,0,0];P.shL=[-.3,0,-1.3];P.elL=[-.3,0,0];break;
  case 'punchL':P.spine=[.1,-.6,0];P.shL=[-1.5,0,-.1];P.elL=[0,0,0];P.shR=[-.4,0,.3];P.elR=[-1.8,0,0];P.hipL=[-.5,0,0];P.knL=[.4,0,0];P.hipR=[.3,0,0];P.knR=[.3,0,0];break;
  case 'punchR':P.spine=[.1,.6,0];P.shR=[-1.5,0,.1];P.elR=[0,0,0];P.shL=[-.4,0,-.3];P.elL=[-1.8,0,0];P.hipL=[.3,0,0];P.knL=[.3,0,0];P.hipR=[-.5,0,0];P.knR=[.4,0,0];break;
  case 'kick':P.spine=[-.3,.4,0];P.hipR=[-1.7,0,.2];P.knR=[0,0,0];P.hipL=[.2,0,0];P.knL=[.3,0,0];P.shL=[-.4,0,-1];P.shR=[.3,0,1];P.elL=[-.5,0,0];P.elR=[-.5,0,0];break;
  case 'upper':P.spine=[-.3,.3,0];P.shR=[-3,0,.2];P.elR=[-.2,0,0];P.shL=[.3,0,-.5];P.elL=[-1,0,0];P.hipL=[-.6,0,0];P.knL=[1,0,0];P.hipR=[.3,0,0];P.knR=[.2,0,0];break;
  case 'shoot':P.spine=[0,.3,0];P.shR=[-1.6,0,.05];P.elR=[0,0,0];P.shL=[-.2,0,-.3];P.elL=[-.8,0,0];break;
  case 'shoot2':P.spine=[0,-.3,0];P.shL=[-1.6,0,-.05];P.elL=[0,0,0];P.shR=[-.2,0,.3];P.elR=[-.8,0,0];break;
  case 'pull':P.spine=[-.3,0,0];P.shL=[-.9,0,-.3];P.shR=[-.9,0,.3];P.elL=[-1.6,0,0];P.elR=[-1.6,0,0];P.hipL=[-.5,0,0];P.knL=[.6,0,0];P.hipR=[.3,0,0];break;
  case 'dodge':P.spine=[.8,0,0];P.neck=[-.4,0,0];P.hipL=[-1.8,0,0];P.hipR=[-1.8,0,0];P.knL=[2.3,0,0];P.knR=[2.3,0,0];P.shL=[-.8,0,-.4];P.shR=[-.8,0,.4];P.elL=[-1.5,0,0];P.elR=[-1.5,0,0];break;
  case 'hit':P.spine=[-.4,0,s*.2];P.neck=[-.3,0,0];P.shL=[-.6,0,-.8];P.shR=[-.6,0,.8];P.elL=[-1,0,0];P.elR=[-1,0,0];P.hipL=[.2,0,0];P.hipR=[-.2,0,0];P.knL=[.4,0,0];P.knR=[.4,0,0];break;
  case 'down':P.spine=[0,0,0];P.shL=[0,0,-1.4];P.shR=[0,0,1.4];P.hipL=[0,0,-.2];P.hipR=[0,0,.2];break;
  case 'webbed':P.shL=[0,0,-.05];P.shR=[0,0,.05];P.elL=[0,0,0];P.elR=[0,0,0];P.hipL=[0,0,0];P.hipR=[0,0,0];P.knL=[0,0,0];P.knR=[0,0,0];P.spine=[0,0,s*.08];break;
  case 'cheer':P.shL=[-3,0,-.3+s*.2];P.shR=[-3,0,.3-s*.2];P.elL=[-.2,0,0];P.elR=[-.2,0,0];break;
  case 'aim':P.spine=[0,0,0];P.shR=[-1.5,0,.05];P.elR=[0,0,0];P.shL=[-1.3,0,-.35];P.elL=[-.4,0,0];P.hipL=[-.2,0,0];P.hipR=[.2,0,0];P.knL=[.2,0,0];break;
 }
 return P;}
function applyPose(g,P,k){const J=g.userData.J,C=g.userData.cur;for(const n of JK){const t=P[n]||[0,0,0];const c=C[n]||(C[n]=[0,0,0]);for(let i=0;i<3;i++)c[i]+=(t[i]-c[i])*k;J[n].rotation.set(c[0],c[1],c[2]);}}
