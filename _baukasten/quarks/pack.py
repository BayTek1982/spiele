# Texturen + Modelldaten zusammenstellen. SRC: Set -> Ordner
import json,os,sys
import numpy as np
from PIL import Image
G='glb/';O='/home/user/escape-room-hd/';os.makedirs(O+'tex',exist_ok=True)
#  Set: Quelle, Farbton, Kachel m, gedreht, Relief
SETS={'floor':('floor.walnut','#d9c3a6',1.6,1,1.0),'ceil':('floor.walnut','#b8a58e',1.6,1,1),'plaster':('wall.plaster-white',[1.75,1.95,1.7],1.8,0,1.2),'wood1':('wall.walnut','#a87a55',1.0,0,1),'wood2':('wall.walnut','#5c4232',1.0,0,1),'wood3':('wall.oak','#e0b98c',1.0,0,1),'brick':('wall.brick-red','#c2c6be',1.5,0,1.2),'parquet':('floor.oak-herringbone','#c9a888',1.6,0,1),'stone':('wall.stone','#b9c4c8',1.7,0,1.2),'concrete':('floor.concrete','#a8aeb0',2.2,0,1),'tiles':('','#fff',2,0,1),'green':('','#fff',1,0,1),'wool':('floor.carpet-wool','#ffffff',1,0,1)}
R=json.load(open('hi.json')) if os.path.exists('hi.json') else {}
sets={}
for k,(src,col,size,rot,nz) in SETS.items():
    if k in R:
        r=R[k];sets[k]=[r['color'],r['size'],r['rot'],r['nz']]
        for q in 'cnr':
            im=Image.open(r[q]).convert('RGB');px=r.get('px',2048) if q=='c' else r.get('pxn',1024);im.resize((px,px),Image.LANCZOS).save(f'{O}tex/{k}_{q}.webp',quality=79 if q=="c" else 80,method=6)
        continue
    m=json.load(open(G+src+'/m.json'));mt=m['meshes'][0]['mat'];sets[k]=[col,size,rot,nz]
    for q,i in (('c','map'),('n','nor'),('r','rm')):Image.open(f"{G}{src}/{m['tex'][mt[i]][0]}").convert('RGB').save(f'{O}tex/{k}_{q}.webp',quality=90)
ids="light.pendant-industrial plant.floor-tall plant.table chair.arm-classic table.side-tall plant.floor-02 bench.painted shelf.steel-frame stool.bar-metal art.frame-landscape art.frame-portrait art.frame-small decor.vase-brass decor.vase-ceramic x.crate1 x.crate2 x.barrel1 x.micro x.carton x.commode x.chest x.suitcase x.candle x.drum1 x.drum2 x.desk x.exting x.ubox x.toolbox x.toolchest x.jerry x.tyre x.bucket x.jug x.table x.can x.horse x.books".split()
BIG="crate1 crate2 commode chest desk drum1 drum2 ubox table barrel1".split()
models={};tex={};blob=b''
for id in ids:
    m=json.load(open(G+id+'/m.json'));b=bytearray(open(G+id+'/m.bin','rb').read());base=len(blob);L=[];m['meshes']=[q for q in m['meshes'] if not(id[:2]=='x.' and q['mat']['alpha']=='BLEND')]
    for q in m['meshes']:
        M=np.array(q['m']).reshape(4,4).T;v=np.frombuffer(b,'f4',q['pos'][1],q['pos'][0]).reshape(-1,3).copy();n=np.frombuffer(b,'f4',q['nor'][1],q['nor'][0]).reshape(-1,3).copy();v=v@M[:3,:3].T+M[:3,3];n=n@np.linalg.inv(M[:3,:3]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
        b[q['pos'][0]:q['pos'][0]+v.size*4]=v.astype('f4').tobytes();b[q['nor'][0]:q['nor'][0]+n.size*4]=n.astype('f4').tobytes()
    blob+=bytes(b)
    skip=set()
    for n,q in enumerate(m['meshes']):
        a=q['mat'];o={'mk':id+a['name'],'color':a['color'],'rough':a['rough'],'metal':a['metal'],'alpha':a['alpha'],'ds':a['ds']}
        for c,i in (('tmap',a['map']),('tnor',a['nor']),('trm',a['rm'])):
            if i<0:o[c]=None;continue
            name='p_'+id.replace('.','_')+'_'+str(i);o[c]=name
            if n not in skip:tex[name]=(c=='tmap',G+id+'/'+m['tex'][i][0],a['alpha'])
        for c in('pos','nor','uv','idx'):o[c]=[q[c][0]+base,q[c][1]]
        L.append(o)
    models[id]=L
for n,(col,f,al) in tex.items():
    im=Image.open(f);im=im.convert('RGBA') if al!='OPAQUE' and col else im.convert('RGB');x=n.split('_')[2] if n.startswith('p_x_') else '';s=1024 if not x or x in BIG and (col or '_nor' in f or 1) else 768 if col else 512;im.resize((s,s),Image.LANCZOS).save(f'{O}tex/{n}.webp',quality=77,method=5)
# Meshes, deren Textur ausgelassen wurde, brauchen trotzdem gueltige Eintraege
for L in models.values():
    for o in L:
        for c in('tmap','tnor','trm'):
            if o[c] and o[c] not in tex:o[c]=None
old=json.load(open(O+'props.json')) if os.path.exists(O+'props.json') else {}
json.dump({'sets':sets,'models':models,'tex':[[k,bool(v[0])] for k,v in tex.items()],'range':old.get('range',[4,4]),'mix':old.get('mix',[1,1])},open(O+'props.json','w'))
open(O+'props.bin','wb').write(blob);print(len(tex),len(blob)//1024,'KB',sum(os.path.getsize(O+'tex/'+f) for f in os.listdir(O+'tex'))//1024,'KB tex')
