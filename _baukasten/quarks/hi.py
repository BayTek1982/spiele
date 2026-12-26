import json,numpy as np,sys
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
O='backup_v3/tex/';S=json.load(open('backup_v3/props.json'))['sets']
#  Set: Quelle, Kachel m, Farbmischung zum alten Ton, Farb-px, Normal-px, Relief
C={'floor':('dark_wooden_planks',1.8,.5,2048,1024,1),'ceil':('old_wood_floor',2.2,.6,1024,1024,1),'plaster':('painted_plaster_wall',2.0,.6,1024,1024,1),'brick':('red_brick_03',1.25,.45,2048,1024,1),'parquet':('herringbone_parquet',1.5,.8,2048,1024,1),'stone':('sandstone_blocks_05',2.3,.5,2048,1024,1),'concrete':('concrete_floor_worn_001',2.2,.35,1024,1024,1),'wood1':('walnut_veneer',1.0,.8,1024,512,1),'wood2':('walnut_veneer',1.0,.8,1024,512,1),'wood3':('oak_veneer_01',1.0,.4,1024,512,1)}
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
def f(k):
    s,size,mix,px,pn,nz=C[k];ld=lambda p,m:np.asarray(Image.open(p).convert('RGB').resize((m,m),Image.LANCZOS),'f4')/255
    a=lin(ld(f'ph/{s}_diff.jpg',px));o=lin(ld(O+k+'_c.webp',256)).mean((0,1));m=a.mean((0,1));Y=np.array([.2126,.7152,.0722]);
    g=(o@Y)/(m@Y);t=m*g*(1-mix)+o*mix;b=a*(t/m);b=np.where(b>.75,.75+(1-np.exp(-(b-.75)*4))*.25,b)
    Image.fromarray((np.clip(srgb(b),0,1)*255+.5).astype('u1')).save(f'hi/{k}_c.png')
    Image.fromarray((ld(f'ph/{s}_nor_gl.jpg',pn)*255+.5).astype('u1')).save(f'hi/{k}_n.png')
    r=ld(f'ph/{s}_rough.jpg',pn)[...,1];q=ld(O+k+'_r.webp',256)[...,1].mean();q={'stone':.8,'brick':.86}.get(k,q);r2=np.clip(r*q/r.mean(),0,1);r3=np.stack([r2*0+1,r2,r2*0],-1);Image.fromarray((r3*255+.5).astype('u1')).save(f'hi/{k}_r.png')
    print(k,'alt',o.round(3),'neu',b.mean((0,1)).round(3),'rauh',round(float(q),2),round(float(r.mean()),2),flush=True)
    return k,{'color':S[k][0],'size':size,'rot':S[k][2],'nz':nz,'c':f'hi/{k}_c.png','n':f'hi/{k}_n.png','r':f'hi/{k}_r.png','px':px,'pxn':pn}
with ThreadPoolExecutor(3) as p:json.dump(dict(p.map(f,C)),open('hi.json','w'))
