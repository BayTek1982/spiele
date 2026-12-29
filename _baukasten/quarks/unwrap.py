# UV-Entfaltung der Lichtkarte je Raum -> uw_<raum>.npz
import bpy,json,numpy as np,base64,sys,time
room=int(sys.argv[1]);D=json.load(open('dump.json'));t0=time.time()
f=lambda s,t:np.frombuffer(base64.b64decode(s),t)
P=[];N=[];U=[];I=[];mid=[];b=0;ids=[]
for i,m in enumerate(D):
    if m.get('room',1)!=room:continue
    M=np.array(m['mw']).reshape(4,4).T;p=f(m['pos'],'f4').reshape(-1,3);n=f(m['nor'],'f4').reshape(-1,3);ix=f(m['idx'],'u4').reshape(-1,3)
    p=p@M[:3,:3].T+M[:3,3];n=n@np.linalg.inv(M[:3,:3]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    a=np.linalg.norm(np.cross(p[ix[:,1]]-p[ix[:,0]],p[ix[:,2]]-p[ix[:,0]]),axis=1);ix=ix[a>1e-10]
    P.append(p);N.append(n);U.append(f(m['uv'],'f4').reshape(-1,2));I.append(ix+b);mid.append(np.full(len(ix),i));b+=len(p)
P=np.concatenate(P);N=np.concatenate(N);U=np.concatenate(U);I=np.concatenate(I);mid=np.concatenate(mid)
B=lambda a:np.c_[a[:,0],-a[:,2],a[:,1]]
# Fuers Entfalten gleiche Punkte verschmelzen
q,inv=np.unique(np.round(P*20000).astype(np.int64),axis=0,return_inverse=True);inv=inv.ravel();Q=np.zeros((len(q),3));Q[inv]=B(P);F=inv[I]
ok=(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2]);I=I[ok];F=F[ok];mid=mid[ok]
bpy.ops.wm.read_factory_settings(use_empty=True);me=bpy.data.meshes.new('u')
me.vertices.add(len(Q));me.vertices.foreach_set('co',Q.ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.ravel().astype('i4'));me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,3,dtype='i4'));me.update(calc_edges=True)
at=me.attributes.new('mid','INT','FACE');at.data.foreach_set('value',mid.astype('i4'));
o=bpy.data.objects.new('u',me);bpy.context.scene.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True);me.uv_layers.new(name='lm')
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.22,island_margin=0,area_weight=.2,correct_aspect=False,scale_to_bounds=False);print('smart',time.time()-t0,flush=True)
bpy.ops.object.mode_set(mode='OBJECT');me=o.data;print(len(me.polygons),len(F))
uv=np.empty(F.size*2,'f4');me.uv_layers['lm'].data.foreach_get('uv',uv);uv=uv.reshape(-1,3,2)
# Gewichte: Decke gröber, Kleinteile feiner
Pc=Q[F];ar=np.linalg.norm(np.cross(Pc[:,1]-Pc[:,0],Pc[:,2]-Pc[:,0]),axis=1)/2;tot=np.bincount(mid,ar,len(D));w=np.ones(len(D));w[tot<.6]=1.35;w[tot<.1]=1.7
ce=(Pc[:,:,2].min(1)>3.19);W=w[mid]*np.where(ce,.45,1)
from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components as cc
from mathutils.bvhtree import BVHTree;from mathutils import Vector
k=np.c_[F.ravel(),np.round(uv.reshape(-1,2)*1e5).astype(np.int64)];_,vi=np.unique(k,axis=0,return_inverse=True);vi=vi.ravel().reshape(-1,3);nv=vi.max()+1
_,la=cc(coo_matrix((np.ones(len(vi)*2),(np.r_[vi[:,0],vi[:,1]],np.r_[vi[:,1],vi[:,2]])),(nv,nv)),False);isl=la[vi[:,0]];print('Inseln',isl.max()+1)
bv=BVHTree.FromPolygons(Q.tolist(),F.tolist());nn=np.cross(Pc[:,1]-Pc[:,0],Pc[:,2]-Pc[:,0]);nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-12
# Flaechen, die an etwas anliegen oder aus dem Raum zeigen, brauchen kaum Pixel
rs=np.random.default_rng(1);hid=np.zeros(len(F))
RB={4:(12.04,18.04,-11.2,-5.6),5:(18.28,24.28,-11.2,-5.6),6:(18.28,24.28,-17.04,-11.44),7:(12.04,18.04,-17.04,-11.44),8:(5.8,11.8,-17.04,-11.44),9:(0,6,30,35.6),10:(6.24,12.24,30,35.6),11:(12.48,18.48,30,35.6),12:(12.48,18.48,24.16,29.76),13:(6.24,12.24,24.16,29.76),14:(0,6,50,55.6),15:(6.24,12.24,50,55.6),16:(12.48,18.48,50,55.6),17:(12.48,18.48,44.16,49.76),18:(6.24,12.24,44.16,49.76)}
BX=(-3.49,3.49,-2.99,3.99) if room==1 else (-1.49,5.49,-9.19,-3.21) if room==2 else (5.75,11.73,-11.19,-5.61) if room==3 else (RB[room][0]+.01,RB[room][1]-.01,RB[room][2]+.01,RB[room][3]-.01)
for s_ in range(4):
    r=rs.dirichlet((1,1,1),len(F));c=(Pc*r[:,:,None]).sum(1)
    for i in np.nonzero(ar>2e-5)[0]:
        n=Vector(nn[i]);h=bv.ray_cast(Vector(c[i])+n*.0015,n,30)
        if (h[3]<.022 if h[0] is not None else not(BX[0]<c[i][0]<BX[1] and BX[2]<-c[i][1]<BX[3] and c[i][2]<3.19)):hid[i]+=.25
fr=np.bincount(isl,hid*ar)/np.maximum(np.bincount(isl,ar),1e-12);W=W*np.where(fr[isl]>.93,.12,1);print('versteckt',(ar*(fr[isl]>.93)).sum(),'von',ar.sum(),time.time()-t0)

uv*=W[:,None,None]
me.uv_layers['lm'].data.foreach_set('uv',uv.ravel().astype('f4'))
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.pack_islands(rotate=True,rotate_method='AXIS_ALIGNED',scale=True,margin_method='FRACTION',margin=.0006,shape_method=sys.argv[2] if len(sys.argv)>2 else 'CONCAVE');print('pack',time.time()-t0,flush=True)
bpy.ops.object.mode_set(mode='OBJECT');me=o.data;uv=np.empty(F.size*2,'f4');me.uv_layers['lm'].data.foreach_get('uv',uv);uv=uv.reshape(-1,3,2)
a=np.abs((uv[:,1,0]-uv[:,0,0])*(uv[:,2,1]-uv[:,0,1])-(uv[:,2,0]-uv[:,0,0])*(uv[:,1,1]-uv[:,0,1]))/2
print('Fuellung',a.sum(),'px/m bei 4096:',np.median(np.sqrt(a[ar>1e-3]/ar[ar>1e-3]))*4096,uv.min(),uv.max())
np.savez(f'uw_{room}.npz',P=P,N=N,U=U,I=I,mid=mid,uv=uv)
