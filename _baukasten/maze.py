M=[
"###################",
"#........#........#",
"#o##.###.#.###.##o#",
"#.................#",
"#.##.#.#####.#.##.#",
"#....#...#...#....#",
"####.###.#.###.####",
"   #.#.......#.#   ",
"####.#.##-##.#.####",
"    ...#GGG#...    ",
"####.#.#####.#.####",
"   #.#.......#.#   ",
"####.#.#####.#.####",
"#........#........#",
"#.##.###.#.###.##.#",
"#o.#.....P.....#.o#",
"##.#.#.#####.#.#.##",
"#....#...#...#....#",
"#.######.#.######.#",
"#.................#",
"###################"]
W=len(M[0]);H=len(M)
assert all(len(r)==W for r in M),[len(r) for r in M]
from collections import deque
def walk(x,y): return M[y][x] not in '#-' 
# BFS from P with wrap
for y,r in enumerate(M):
  if 'P' in r: s=(r.index('P'),y)
seen={s};q=deque([s])
while q:
  x,y=q.popleft()
  for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
    nx,ny=(x+dx)%W,y+dy
    if 0<=ny<H and walk(nx,ny) and (nx,ny) not in seen: seen.add((nx,ny));q.append((nx,ny))
dots=[(x,y) for y,r in enumerate(M) for x,c in enumerate(r) if c in '.o']
print('unreach',[d for d in dots if d not in seen], 'dots',len(dots))
# gate above row
print(M[7][9],M[8][9],M[9][9])
