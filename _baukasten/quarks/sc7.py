# Maus im Spiel festhalten (Pointer Lock) mit Zielkreuz: sc7.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R("const at=e=>{const r=canvas.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);","""let lk=0,lkWant=0,lkHold=0,lkAim=null;
/* Maus festhalten: Sie bleibt im Spiel und dreht die Kamera, gezielt wird mit dem Kreuz in der Bildmitte */
const lock=()=>{if(lk||!hov||lkHold||foc||!canvas.requestPointerLock)return;try{const p=canvas.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(x){}};
document.addEventListener('pointerlockchange',()=>{const on=document.pointerLockElement===canvas;if(on===!!lk)return;lk=on?1:0;hin=0;hl=null;ptr.clear();grab=null;const user=!on&&!lkHold&&!!hov;if(on)lkWant=1;else if(!lkHold)lkWant=0;lkAim=null;opt.locked?.(on,user)});
const at=e=>{if(lk||!e)pt.set(0,0);else{const r=canvas.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2)}""")
R("canvas.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);","canvas.addEventListener('pointermove',e=>{if(lk){if(!foc){const s=fovV()/Hh*.85,c=v=>Math.max(-140,Math.min(140,v||0));yaw-=c(e.movementX)*s;pit=Math.max(-.95,Math.min(.75,pit-c(e.movementY)*s));aim();cq.slerp(tq,.6)}return}const p=ptr.get(e.pointerId);")
R("canvas.addEventListener('pointerup',up);","canvas.addEventListener('pointerup',e=>{up(e);if(e.pointerType==='mouse')lock()});")
R("for(const n of ['pointerleave','pointerdown'])canvas.addEventListener(n,()=>{hin=0;hl=null});","for(const n of ['pointerleave','pointerdown'])canvas.addEventListener(n,()=>{hin=0;hl=null});addEventListener('blur',()=>{hin=0;hl=null});")
R("more.frame(t,A,calm||first?1:1-Math.exp(-dt*10));","more.frame(t,A,calm||first?1:1-Math.exp(-dt*10));if(lk&&fr%5===0){const a=!foc&&!!at();if(a!==lkAim){lkAim=a;opt.aim?.(a)}}")
R("hover(on){hov=on?1:0;hl=null},","hover(on){hov=on?1:0;hl=null;if(!hov&&lk){lkWant=0;document.exitPointerLock()}},hold(b){lkHold=b?1:0;if(b){if(lk){lkWant=1;document.exitPointerLock()}}else if(lkWant&&hov&&!foc)lock()},get locked(){return !!lk},")
open(sys.argv[2],'w').write(s);print('ok')
