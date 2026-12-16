import json,math,re
C=json.load(open('/tmp/geo/ne_50m_admin_0_countries.geojson'))['features']
PP=json.load(open('/tmp/geo/pp.geojson'))['features']
A2=open('/tmp/ab2/a.js').read()
raw=A2[A2.index('const CITY_RAW=`')+16:A2.index('`;',A2.index('const CITY_RAW=`'))]
exist=[l.split('|') for l in raw.split('\n')]
names=set(e[0] for e in exist)
MERGE={'JEY':'GBR','GGY':'GBR','IMN':'GBR','VAT':'ITA','SMR':'ITA','MCO':'FRA','LIE':'CHE','ALD':'FIN','FRO':'DNK','CYN':'CYP','MAC':'CHN','HKG':'CHN','KAS':'IND','LUX':'BEL'}
DROP={'IOA'}
KEY={'AUT':'AT','CHE':'CH','FRA':'FR','NLD':'NL','BEL':'BL','CZE':'CZ','POL':'PL','DEU':None}
NAMEFIX={'GBR':'Großbritannien','TWN':'Taiwan','CHN':'China','CYP':'Zypern','MDA':'Moldau','BEL':'Belgien & Luxemburg','PRK':'Nordkorea','KOR':'Südkorea','RUS':'Russland','ARE':'Emirate','BIH':'Bosnien-Herzegowina','PSX':'Palästina'}
def hav(a,b,c,d):
  r=math.pi/180;x=math.sin((c-a)*r/2)**2+math.cos(a*r)*math.cos(c*r)*math.sin((d-b)*r/2)**2;return 2*6371*math.asin(math.sqrt(x))
def flag(a2):
  if not a2 or len(a2)!=2 or not a2.isalpha():return '🏳️'
  return ''.join(chr(0x1F1E6+ord(ch)-65) for ch in a2.upper())
def dp(pts,tol):
  if len(pts)<4:return pts
  s,e=pts[0],pts[-1];dm,ix=0,0
  for i in range(1,len(pts)-1):
    p=pts[i];dx,dy=e[0]-s[0],e[1]-s[1];L=math.hypot(dx,dy)
    d=math.hypot(p[0]-s[0],p[1]-s[1]) if L==0 else abs(dy*(p[0]-s[0])-dx*(p[1]-s[1]))/L
    if d>dm:dm,ix=d,i
  if dm>tol:return dp(pts[:ix+1],tol)[:-1]+dp(pts[ix:],tol)
  return [s,e]
def area(r):return abs(sum(r[i][0]*r[i-1][1]-r[i-1][0]*r[i][1] for i in range(len(r))))/2
world=[];reg={}
cont_ok=('Europe','Asia','Africa')
for f in C:
  p=f['properties'];a3=p['ADM0_A3'];ct=p['CONTINENT']
  if ct not in cont_ok or a3 in DROP:continue
  g=f['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
  rings=[]
  for poly in polys:
    r=poly[0]
    # Bounding
    if all(pt[0]<-32 for pt in r):continue
    if all(pt[1]< -12 for pt in r):continue
    rings.append(r)
  if not rings:continue
  big=max(area(r) for r in rings)
  tol=0.03 if ct=='Europe' else 0.06
  out=[]
  for r in rings:
    if area(r)<0.02 and area(r)<big:continue
    s=dp(r,tol)
    if len(s)<4:continue
    out.append(','.join(f"{round(pt[1]*100)},{round(pt[0]*100)}" for pt in s))
  base=MERGE.get(a3,a3)
  if ct=='Africa':key=''
  elif base=='DEU':key='DE'
  else:key=KEY.get(base,base)
  world.append([key,round(p['LABEL_Y'],2),round(p['LABEL_X'],2),out])
  if ct!='Africa' and base==a3 and base!='DEU':
    lat,lon=p['LABEL_Y'],p['LABEL_X'];d=hav(51.2,10.4,lat,lon)
    asia=ct=='Asia'
    pop=p['POP_EST']/1e6
    reg[key]={'n':NAMEFIX.get(a3,p['NAME_DE']),'e':flag(p['ISO_A2_EH'] if p['ISO_A2_EH']!='-99' else p['ISO_A2']),'d':round(d),'asia':asia,'pop':pop,'a3':a3}
# Länder-Preise/Level
for k,r in reg.items():
  d=r['d'];lv=min(24,8+round(math.sqrt(d)/7))
  pr=round((14+d/90+math.sqrt(r['pop'])*1.5))*1e6
  r['lv']=lv;r['p']=pr
# Städte
byc={}
for f in PP:
  p=f['properties'];a3=MERGE.get(p['ADM0_A3'],p['ADM0_A3'])
  if a3=='DEU':continue
  key=KEY.get(a3,a3)
  if key not in reg:continue
  pop=p['POP_MIN'] if p['POP_MIN']>0 else p['POP_MAX']
  pop=max(pop,p['POP_MAX']*.5)
  byc.setdefault(key,[]).append((pop,p))
cities=[];cnt={}
exist_pts=[(float(e[1]),float(e[2])) for e in exist]
for key,L in byc.items():
  L.sort(key=lambda x:-x[0]);r=reg[key]
  cap=max(4,min(50,round(math.sqrt(r['pop'])*5)))
  if r['asia']:cap=max(3,min(60,round(math.sqrt(r['pop'])*2)))
  n=0
  for pop,p in L:
    if n>=cap:break
    if n>=3 and pop<(100000 if not r['asia'] else 400000):break
    lat,lon=p['LATITUDE'],p['LONGITUDE']
    if any(hav(lat,lon,a,b)<18 for a,b in exist_pts):continue
    if any(hav(lat,lon,c[1],c[2])<25 for c in cities):continue
    nm=(p['NAME_DE'] or p['NAME']).strip()
    nm=re.sub(r'\s+',' ',nm).replace('|','/').replace('`','')
    if nm in names:nm=f"{nm} ({r['n'].split(' ')[0]})"
    if nm in names:continue
    names.add(nm)
    cities.append([nm,round(lat,3),round(lon,3),min(9000,max(5,round(pop/1000))),key]);n+=1
  cnt[key]=n
# Deutsche Zusatzstädte
de=[l.split('|') for l in open('/tmp/abw/de_extra.txt').read().strip().split('\n')]
dd=[]
for l in de:
  if l[0] in names:print('DOPPELT',l[0]);continue
  names.add(l[0]);dd.append(l)
lines=['|'.join(l) for l in dd]+['|'.join(str(x) for x in c) for c in cities]
# Regionen ohne Städte weglassen
reg={k:v for k,v in reg.items() if cnt.get(k,0)>0 or k in ('AT','CH','FR','NL','BL','CZ','PL')}
regjs='const REG2={'+','.join(f"{k}:{{n:{json.dumps(v['n'],ensure_ascii=False)},e:'{v['e']}',p:{int(v['p'])},lv:{v['lv']},ab:1{',as:1' if v['asia'] else ''}}}" for k,v in sorted(reg.items(),key=lambda x:x[1]['d']))+'};'
wjs='const WORLD_RAW='+json.dumps([w for w in world if w[0]=='' or w[0]=='DE' or w[0] in reg],ensure_ascii=False,separators=(',',':'))+';'
open('/tmp/abw/w.js','w').write('/* Welt: Länder und Küsten (Natural Earth, vereinfacht) */\n'+regjs+'\n'+wjs+'\n')
open('/tmp/abw/cities_add.txt','w').write('\n'.join(lines))
print('Länder',len(reg),'Städte neu',len(cities),'DE neu',len(dd),'w.js KB',len(open('/tmp/abw/w.js').read())//1024)
print(sorted(cnt.items(),key=lambda x:-x[1])[:20])
