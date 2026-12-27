# Lichtkarten entrauschen/kodieren und lab.bin schreiben: emit.py [raum,satz,px ...]
import numpy as np,json,struct,os,sys,ctypes,glob
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
O='/home/user/escape-room-hd/';D=json.load(open('dump.json'));pr=json.load(open(O+'props.json'))
def denoise(a):
    try:
        ctypes.CDLL(glob.glob('bl/lib/libtbb.so.12*')[0],mode=ctypes.RTLD_GLOBAL);import oidn
        d=oidn.NewDevice();oidn.CommitDevice(d);f=oidn.NewFilter(d,'RT');r=np.zeros_like(a);a=np.ascontiguousarray(a)
        oidn.SetSharedFilterImage(f,'color',a,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.SetSharedFilterImage(f,'output',r,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0])
        L=oidn.capi if hasattr(oidn.capi,'oidnSetFilter1b') else ctypes.CDLL(glob.glob('bl/lib/python3.13/site-packages/oidn/lib.linux.x64/libOpenImageDenoise.so*')[0])
        L.oidnSetFilter1b.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_bool];L.oidnSetFilter1b.restype=None;L.oidnSetFilter1b(f,b'hdr',True);oidn.CommitFilter(f);oidn.ExecuteFilter(f);e=oidn.GetDeviceError(d) if hasattr(oidn,'GetDeviceError') else None;print('oidn',e,abs(r-a).mean(),r.mean(),a.mean());oidn.ReleaseFilter(f);oidn.ReleaseDevice(d);return r if r.mean()>0 else a
    except Exception as e:print('ohne Entrauschen',repr(e));return a
rng=[];out={'a':('1a','light_a',None),'b':('1b','light_b',2048),'c':('2r','light_c',None),'d':('3r','light_d',None),'e':('4r','light_e',None),'f':('5r','light_f',None),'g':('6r','light_g',None),'h':('7r','light_h',None),'i':('8r','light_i',None)}
for k,(src,name,mx) in out.items():
    a=np.load(f'lm_{src}.npy').astype('f4');a=np.nan_to_num(a,posinf=0);hole=a.sum(2)<=0
    if hole.any():
        i=edt(hole,return_distances=False,return_indices=True);a=a[tuple(i)]
    a=denoise(a.copy());a=np.maximum(a,0);R=float(np.percentile(a,99.7))*1.15;R=min(max(R,1),12);rng.append(R)
    if mx and a.shape[0]>mx:
        f=a.shape[0]//mx;a=a.reshape(mx,f,mx,f,3).mean((1,3))
    e=np.cbrt(np.minimum(a/R,1))*255;e+=np.random.default_rng(0).random(e.shape)-.5
    Image.fromarray(np.clip(np.round(e),0,255).astype('u1')[::-1]).save(O+name+'.webp',quality=90,method=5);print(name,a.shape,R,os.path.getsize(O+name+'.webp')//1024,'KB')
pr['range']=rng;pr['mix']=json.load(open('mix.json'))
json.dump(pr,open(O+'props.json','w'))
Z={r:np.load(f'uw_{r}.npz') for r in range(1,9)};Z={r:{k:z[k] for k in z.files} for r,z in Z.items()};hd=[len(D)];body=[];nv=nt=0
for i,m in enumerate(D):
    z=Z[m['room']];s=z['mid']==i;I=z['I'][s].ravel();uv=z['uv'][s].reshape(-1,2);q=np.round(uv*65535).astype('u2')
    key=np.c_[I,q.astype('i8')];u,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();v=I[ix];q=q[ix]
    M=np.linalg.inv(np.array(m['mw']).reshape(4,4).T);W=np.array(m['mw']).reshape(4,4).T
    p=z['P'][v]@M[:3,:3].T+M[:3,3];n=z['N'][v]@W[:3,:3];n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;n=np.c_[np.round(n*127),np.zeros(len(n))].astype('i1')
    hd+=[len(v),len(inv)];nv+=len(v);nt+=len(inv)//3
    U=z['U'][v];pad=lambda b:b+b'\0'*(-len(b)%4)
    def qu(a):
        lo=a.min(0);sp=np.maximum(a.max(0)-lo,1e-6);return lo,sp,pad(np.round((a-lo)/sp*65535).astype('u2').tobytes())
    pl,ps,pb=qu(p);ul,us_,ub=qu(U)
    body+=[np.r_[pl,ps,ul,us_].astype('f4').tobytes(),pb,n.tobytes(),ub,q.tobytes(),pad(inv.astype('u2' if len(v)<65536 else 'u4').tobytes())]
import base64
raw=np.array(hd,'u4').tobytes()+b''.join(body)
if os.path.exists(O+'lab.bin'):os.remove(O+'lab.bin')
json.dump({'data':base64.b64encode(raw).decode()},open(O+'lab.json','w'));print('lab.json',os.path.getsize(O+'lab.json')//1024,'KB',nv,nt)
