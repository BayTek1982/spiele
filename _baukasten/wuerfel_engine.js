/* ===== Würfel-Sprung: Level & Physik ===== */
const SPEED=10.4,G=95,JV=20.2,PADV=30,ORBV=19,H=7;
// Bausteine: Spalten von unten nach oben. '.'=leer '#'=Block '^'=Stachel 'P'=Sprungfeder 'O'=Ring
function seg(...rows){return rows;}             // rows: oben → unten, gleiche Länge
const S={
  run:n=>[''.padEnd(n,'.')],
  sp1:[ '....^....' ],
  sp2:[ '....^^....' ],
  sp3:[ '.....^^^.....' ],
  step:[ '.....####.....' ],
  stepSp:[ '.....####^.....' ],
  stairs:[ '.........###....', '.....#######....' ],
  blockSp:[ '.....###......', '..^..###..^^..' ],
  highPad:[ '........#####.....', '........#####.....', '........#####.....', '....P...#####^^...' ],
  padSp:[ '....P^^^^........' ],
  orbGap:[ '.......O.......', '...............', '....^^^^^^^....' ],
  orb2:[ '......O....O........', '....................', '...^^^^^^^^^^.......' ],
  plat:[ '.......#######........', '.....##......^^^^.....' ],
  tower:[ '............####.....', '........########.....', '....############^^...' ],
  zig:[ '...........###.......', '.......###...........', '...###..^^^^^^^^.....' ],
};
function build(parts){
  // jede Part = Zeilen (oben→unten); unten ausrichten auf Höhe H
  const cols=[];
  for(const p of parts){const rows=p.map(r=>r);const w=Math.max(...rows.map(r=>r.length));
    const pad=Array(H-rows.length).fill(''.padEnd(w,'.')).concat(rows.map(r=>r.padEnd(w,'.')));
    for(let x=0;x<w;x++){const col=[];for(let y=0;y<H;y++)col.push(pad[H-1-y][x]);cols.push(col);}}
  return cols; // cols[x][y] y=0 unten
}
const LEVELS=[
  {n:'Erster Sprung',d:'Leicht',c:['#2b1055','#7597de'],parts:[S.run(10),S.sp1,S.run(4),S.sp1,S.sp1,S.run(3),S.sp2,S.run(4),S.step,S.sp1,S.stepSp,S.run(3),S.sp2,S.sp1,S.step,S.run(4),S.sp2,S.sp2,S.run(10)]},
  {n:'Treppenlauf',d:'Leicht',c:['#0b3d2e','#2fd06e'],parts:[S.run(10),S.sp2,S.stairs,S.sp1,S.blockSp,S.run(2),S.stairs,S.sp2,S.stepSp,S.run(2),S.sp3,S.stairs,S.blockSp,S.sp2,S.run(10)]},
  {n:'Sprungfeder',d:'Mittel',c:['#3a0f2a','#ff6ad5'],parts:[S.run(10),S.sp2,S.padSp,S.run(3),S.highPad,S.run(2),S.sp3,S.padSp,S.stairs,S.highPad,S.sp2,S.padSp,S.run(10)]},
  {n:'Ring-Tanz',d:'Mittel',c:['#08283f','#21c3e6'],parts:[S.run(10),S.sp2,S.orbGap,S.run(2),S.sp3,S.orbGap,S.stairs,S.orb2,S.padSp,S.orbGap,S.sp2,S.orb2,S.run(10)]},
  {n:'Neon-Meister',d:'Schwer',c:['#2a0a0a','#ff8a3d'],parts:[S.run(8),S.sp3,S.plat,S.tower,S.orb2,S.zig,S.highPad,S.sp3,S.orbGap,S.plat,S.padSp,S.zig,S.orb2,S.tower,S.sp3,S.run(10)]},
];
LEVELS.forEach(L=>{L.cols=build(L.parts);L.len=L.cols.length;});
const cell=(L,x,y)=>x<0||x>=L.len||y<0||y>=H?'.':L.cols[x][y];
// Spieler: x,y = untere linke Ecke, Größe 1
function newP(x=0){return {x,y:0,vy:0,ground:true,rot:0,dead:false,done:false,usedOrb:-1,padT:0};}
function stepP(p,L,dt,hold,press){
  p.x+=SPEED*dt;const wasGround=p.ground;
  // Ring (Orb): Druck in der Luft, wenn der Würfel einen Ring berührt
  if(press&&!p.ground){for(let x=Math.floor(p.x)-1;x<=Math.floor(p.x)+1;x++)for(let y=Math.floor(p.y)-1;y<=Math.floor(p.y)+2;y++)if(cell(L,x,y)==='O'){const cx=x+.5,cy=y+.5;if(Math.abs(p.x+.5-cx)<1.1&&Math.abs(p.y+.5-cy)<1.1&&p.usedOrb!==x*10+y){p.vy=ORBV;p.usedOrb=x*10+y;}}}
  if(p.ground&&(hold||press)){p.vy=JV;p.ground=false;}
  p.vy-=G*dt;let ny=p.y+p.vy*dt;p.ground=false;
  // Boden
  if(ny<=0){ny=0;p.vy=0;p.ground=true;}
  // Blöcke
  const x0=Math.floor(p.x+.05),x1=Math.floor(p.x+.95);
  for(let x=x0;x<=x1;x++){for(let y=0;y<H;y++){const c=cell(L,x,y);
    if(c==='#'){ // Landen von oben
      if(p.vy<=0&&p.y>=y+1-0.25&&ny<y+1){ny=y+1;p.vy=0;p.ground=true;}
      else if(ny<y+1-0.02&&ny+1>y+0.02){p.dead=true;}}
    if(c==='P'&&ny<y+.4&&p.vy<=0){p.vy=PADV;p.ground=false;ny=Math.max(ny,y);p.padT=.3;}
  }}
  // Stacheln (kleinere Trefferbox)
  for(let x=Math.floor(p.x)-1;x<=Math.floor(p.x)+1;x++)for(let y=Math.floor(ny)-1;y<=Math.floor(ny)+1;y++){if(cell(L,x,y)!=='^')continue;
    const sx0=x+.3,sx1=x+.7,sy0=y,sy1=y+.55;if(p.x+.85>sx0&&p.x+.15<sx1&&ny+.85>sy0&&ny+.1<sy1)p.dead=true;}
  p.y=ny;if(p.ground){if(!wasGround)p.rot=Math.round(p.rot/90)*90;}else p.rot+=dt*360*1.25;
  if(p.x>=L.len-2)p.done=true;
}
if(typeof module!=='undefined')module.exports={LEVELS,newP,stepP,cell,H};
