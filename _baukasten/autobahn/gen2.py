import json,math,csv,re
C=json.load(open('/tmp/geo/ne_50m_admin_0_countries.geojson'))['features']
MERGE={'JEY':'GBR','GGY':'GBR','IMN':'GBR','VAT':'ITA','SMR':'ITA','MCO':'FRA','LIE':'CHE','ALD':'FIN','FRO':'DNK','CYN':'CYP','MAC':'CHN','HKG':'CHN','KAS':'IND','LUX':'BEL'}
KEY={'AUT':'AT','CHE':'CH','FRA':'FR','NLD':'NL','BEL':'BL','CZE':'CZ','POL':'PL'}
w=open('/tmp/ab2/w.js').read();regs=set(re.findall(r'(\w+):\{n:',w[:w.index('WORLD_RAW')]))
iso={}
for f in C:
  p=f['properties']
  if p['CONTINENT'] not in('Europe','Asia'):continue
  a3=MERGE.get(p['ADM0_A3'],p['ADM0_A3']);k=KEY.get(a3,a3)
  for c in (p['ISO_A2_EH'],p['ISO_A2']):
    if c and c!='-99' and k in regs:iso[c]=k
iso.pop('AU',None)
a=open('/tmp/ab2/a.js').read();raw=a[a.index('const CITY_RAW=`')+16:a.index('`;',a.index('const CITY_RAW=`'))]
ex=[l.split('|') for l in raw.split('\n')];names=set(e[0] for e in ex)
# Raster für Abstandsprüfung
G={}
def gk(la,lo):return (int(la*20),int(lo*20))
def near(la,lo,km):
  k=gk(la,lo)
  for dx in(-1,0,1):
    for dy in(-1,0,1):
      for (b,c) in G.get((k[0]+dx,k[1]+dy),[]):
        if abs(b-la)*111<km and abs(c-lo)*111*math.cos(la*math.pi/180)<km:return True
  return False
def add(la,lo):G.setdefault(gk(la,lo),[]).append((la,lo))
for e in ex:add(float(e[1]),float(e[2]))
RN={};
for m in re.finditer(r"(\w+):\{n:(\"[^\"]*\"|'[^']*')",a[:a.index('const CITY_RAW')]+w[:w.index('WORLD_RAW')]):RN[m.group(1)]=m.group(2).strip('\'"')
out=[]
def uniq(n,reg):
  n=n.replace('|','/').replace('`','').strip()
  if n not in names:names.add(n);return n
  short=RN.get(reg,reg).split(' ')[0].split('-')[0]
  m=f"{n} ({short})"
  i=2
  while m in names:m=f"{n} ({short} {i})";i+=1
  names.add(m);return m
# Deutschland aus OpenGeoDB
BL={'01':'SH','02':'HH','03':'NI','04':'HB','05':'NW','06':'HE','07':'RP','08':'BW','09':'BY','10':'SL','11':'BE','12':'BB','13':'MV','14':'SN','15':'ST','16':'TH'}
rows=[r for r in csv.DictReader((l for l in open('/tmp/geo/ogdb.tab',encoding='utf-8') if not l.startswith('#') or l.startswith('#loc_id')),delimiter='\t') if r['level']=='6' and r['invalid']!='1' and r['ags'] and r['lat'] and r['einwohner'] and r['typ'] not in('Amt','Verbandsgemeinde','Samtgemeinde','Verwaltungsgemeinschaft')]
st=[r for r in rows if 'stadt' in r['typ'].lower()]
gm=sorted([r for r in rows if 'stadt' not in r['typ'].lower()],key=lambda r:-int(r['einwohner']))[:3000]
nde=0
for r in sorted(st,key=lambda r:-int(r['einwohner']))+gm:
  la,lo=float(r['lat']),float(r['lon']);reg=BL.get(r['ags'][:2])
  if not reg or near(la,lo,2.5):continue
  add(la,lo);n=uniq(r['name'],reg);out.append(f"{n}|{la:.3f}|{lo:.3f}|{round(max(0.1,int(r['einwohner'])/1000),1)}|{reg}");nde+=1
# Ausland aus GeoNames (all-the-cities)
byc={}
for l in open('/tmp/geo/atc.tsv',encoding='utf-8'):
  c,n,alt,pop,la,lo,fc,ad=l.rstrip('\n').split('\t')
  if c not in iso or fc in ('PPLX','PPLH','PPLQ','PPLW','PPLF','PPLR','PPLCH'):continue
  byc.setdefault(c,[]).append((int(pop),n,float(la),float(lo)))
nab=0
for c,L in byc.items():
  L.sort(key=lambda x:-x[0]);reg=iso[c];k=0
  for pop,n,la,lo in L:
    if k>=5000:break
    if near(la,lo,3):continue
    add(la,lo);out.append(f"{uniq(n,reg)}|{la:.3f}|{lo:.3f}|{round(max(0.1,pop/1000),1)}|{reg}");k+=1;nab+=1
txt='\n'.join(out)
assert '`' not in txt and '${' not in txt
open('/tmp/ab2/x.js','w').write('/* Viele weitere Städte und Gemeinden (OpenGeoDB für Deutschland, GeoNames für das Ausland) */\nconst CITY_RAW2=`'+txt+'`;\n')
print('DE',nde,'Ausland',nab,'KB',len(txt)//1024)
