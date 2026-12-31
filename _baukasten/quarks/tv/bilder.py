import json,os,sys
from PIL import Image
Q,Z=sys.argv[1:3];os.makedirs(Z+'/tex',exist_ok=True)
P=json.load(open(Q+'/props.json'));use=set()
def sv(a,b,m,q):
    im=Image.open(a);im=im.convert('RGBA' if im.mode in('RGBA','LA','P') and 'A' in im.convert('RGBA').getbands() and im.convert('RGBA').getextrema()[3][0]<255 else 'RGB')
    k=min(1,m/max(im.size));im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS);im.save(b,'WEBP',quality=q,method=6)
for k in P['sets']: sv(f'{Q}/tex/{k}_c.webp',f'{Z}/tex/{k}_c.webp',512,82)
for m in P['models'].values():
    for q in m:
        if q.get('tmap'): use.add(q['tmap'])
P['tex']=[t for t in P['tex'] if t[0] in use]
for t in P['tex']: sv(f'{Q}/tex/{t[0]}.webp',f'{Z}/tex/{t[0]}.webp',256,82)
for i,c in enumerate('abcdefghijklmnopqrs'): sv(f'{Q}/light_{c}.webp',f'{Z}/light_{c}.webp',1024,84)
for k in('dusk','night','dawn'): sv(f'{Q}/out_{k}.webp',f'{Z}/out_{k}.webp',1024,80)
json.dump(P,open(Z+'/props.json','w'),separators=(',',':'))
print(len(P['tex']),'Farbbilder')
