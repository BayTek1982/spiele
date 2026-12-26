# Winterfotos (HDRI, CC0 Poly Haven) -> Ausschnitt 170° breit, Höhe -45°..+62°, passend getönt
import cv2,numpy as np,os
O='/home/user/escape-room-hd/';W,H=3072,1934
def crop(a,az,de=0):
    h,w=a.shape[:2];x=((np.arange(W)+.5)/W-.5)*170/360*w+az*w;y=np.clip(90-(62+de-(np.arange(H)+.5)/H*107),0.5,150)/180*h
    X,Y=np.meshgrid(x.astype('f4'),y.astype('f4'));p=64;a=np.concatenate([a[:,-w//4:],a,a[:,:w//4]],1)
    return cv2.remap(a,X+w//4,Y,cv2.INTER_AREA if 0 else cv2.INTER_CUBIC)[...,::-1].clip(0)
L=lambda c:c@np.array([.2126,.7152,.0722],'f4')
def save(c,n,R):
    c=np.clip(c/R,0,1);c=np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055);b=(c*255+np.random.default_rng(0).random(c.shape)).clip(0,255).astype('u1')
    from PIL import Image;Image.fromarray(b).save(O+n,quality=80,method=5);print(n,os.path.getsize(O+n)//1024,'KB',c.mean((0,1)))
    cv2.imwrite('/tmp/claude-0/s/517991395765/scratchpad/work/pv_'+n[:-5]+'.jpg',cv2.resize(b[...,::-1],(1000,630),interpolation=3))
el=62-(np.arange(H)+.5)/H*107;el=el[:,None]
# Dämmerung: Waldweg
a=crop(np.load('hdr/snowy_forest_path_01.npy').astype('f4'),.42);sn=np.median(L(a)[-500:-100]);a/=sn;l=L(a)[...,None];a=l+(a-l)*.8
low=np.exp(-np.maximum(el[...,None],0)/16)*np.clip(l*1.1,0,1)
c=a**1.18*np.array([.27,.34,.47])*(1-low*.35)+low*np.array([.52,.30,.27])*np.clip((el[...,None]+8)/10,0,1)*np.clip((l-.45)*2,0,1)*.55
save(c,'out_dusk.webp',1.6)
# Nacht: Schneefeld + echter Sternenhimmel
f=crop(np.load('hdr/snowy_field.npy').astype('f4'),.2);s=crop(cv2.imread('hdr/rogland_clear_night.hdr',2|1),.80,24)
f/=np.median(L(f)[-500:-100]);b=f[...,2]/(f[...,0]+1e-4);m=np.clip((b-1.35)/.45,0,1)*np.clip((el+.4)/.8,0,1);m[:H//2]=np.maximum(m[:H//2],(el[:H//2]>22));m=cv2.GaussianBlur(m.astype('f4'),(0,0),.8)[...,None]
l=L(f)[...,None];g=(l*.75+f*.25)**1.25*np.array([.07,.105,.19])
s/=np.median(L(s)[:900]);sl=L(s)[...,None];s=np.maximum(s-.55*np.median(s[:900],(0,1)),0);s=s**1.25*np.array([.07,.09,.14])*1.5
hz=np.exp(-np.maximum(el,0)/9)[...,None]*np.array([.03,.055,.095]);sk=s*np.clip((el[...,None]+2)/14,.25,1)+hz+np.array([.006,.012,.03])
save(g*(1-m)+sk*m,'out_night.webp',.9)
# Morgen: Sonne zwischen den Bäumen
a=crop(np.load('hdr/snowy_forest_path_02.npy').astype('f4'),.585);a/=np.median(L(a)[-500:-100]);l=L(a)[...,None]
x=((np.arange(W)+.5)/W-.5)*170;d=np.hypot((x[None]-2),(el-9)*1.15)[...,None];wa=np.exp(-d/38);sky=np.clip((a[...,2:]/(a[...,:1]+1e-4)-1.25)*1.6,0,1)
hi=np.clip((l-.55)/.9,0,1);c=(l+(a-l)*.75)**1.1*np.array([.62,.66,.86]);c=c*(1-.75*np.maximum(hi*.8,wa*.85))+l**1.1*np.array([1.5,.98,.62])*np.maximum(hi*.8,wa*.85)*.85;c=c+np.array([1.5,.8,.38])*np.exp(-d/11)*np.clip(l*1.2,0,1.2)*.9+wa*np.array([.20,.10,.05])
save(c,'out_dawn.webp',3.2)
