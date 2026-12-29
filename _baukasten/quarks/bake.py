# python bake.py <raum> <a|b|view> <pixel> <samples>
import bpy,json,numpy as np,sys,time,math,os
from mathutils import Vector
room=int(sys.argv[1]);what=sys.argv[2];px=int(sys.argv[3]);spp=int(sys.argv[4]);t0=time.time();HERE=os.path.dirname(os.path.abspath(__file__))
D=json.load(open('dump.json'));rooms=sorted({m.get('room',1) for m in D});geb=lambda r:0 if r<9 else 1 if r<14 else 2;rooms=[r for r in rooms if geb(r)==geb(room)]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=spp;S.cycles.use_adaptive_sampling=False;S.cycles.max_bounces=10;S.cycles.diffuse_bounces=8;S.cycles.sample_clamp_indirect=6;S.cycles.caustics_reflective=False;S.cycles.caustics_refractive=False;S.cycles.blur_glossy=1
B=lambda a:np.c_[a[:,0],-a[:,2],a[:,1]];V=lambda x,y,z:Vector((x,-z,y))
img=None if what=='view' else bpy.data.images.new('lm',px,px,alpha=False,float_buffer=True,is_data=True)
mats={}
def mat(i,em=True):
    m=D[i];n=bpy.data.materials.new(f'm{i}');n.use_nodes=True;t=n.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*[min(.85,max(0,c)) for c in m['c']],1);b.inputs['Metallic'].default_value=m['metal'] if what=='view' else 0;b.inputs['Roughness'].default_value=max(.25,m['rough'])
    if sum(m['em'])>.3 and what!='b':b.inputs['Emission Color'].default_value=(*m['em'],1);b.inputs['Emission Strength'].default_value=1.2
    if img:
        q=t.nodes.new('ShaderNodeTexImage');q.image=img;t.nodes.active=q
    return n
def build(z,sel,name,off=(0,0,0)):
    I=z['I'][sel];mid=z['mid'][sel];uv=z['uv'][sel]
    if not len(I):return None
    us,inv=np.unique(I,return_inverse=True);inv=inv.ravel();Q=B(z['P'][us]+np.array(off));N=B(z['N'][us]);me=bpy.data.meshes.new(name)
    me.vertices.add(len(Q));me.vertices.foreach_set('co',Q.ravel());me.loops.add(I.size);me.loops.foreach_set('vertex_index',inv.astype('i4'));me.polygons.add(len(I));me.polygons.foreach_set('loop_start',np.arange(0,I.size,3,dtype='i4'))
    ids,mi=np.unique(mid,return_inverse=True)
    for i in ids:me.materials.append(mats.setdefault(int(i),None) or mat(int(i)));mats[int(i)]=me.materials[-1]
    me.polygons.foreach_set('material_index',mi.ravel().astype('i4'));me.update(calc_edges=True);u=me.uv_layers.new(name='lm');u.data.foreach_set('uv',uv.ravel().astype('f4'));me.polygons.foreach_set('use_smooth',np.ones(len(I),bool));me.normals_split_custom_set_from_vertices(N.tolist())
    o=bpy.data.objects.new(name,me);S.collection.objects.link(o);return o
O={}
for r in rooms:
    z=dict(np.load(f'uw_{r}.npz'));ins=np.array([m['ins'] for m in D])[z['mid']]
    for g in np.unique(ins):O[(r,str(g))]=build(z,ins==g,f'{r}_{g}',(0,0,.34) if g=='drawer' and what!='view' else (0,0,0))
# Licht
def lamp(kind,loc,e,col,**k):
    l=bpy.data.lights.new('l',kind);l.energy=e;l.color=col
    for a,v in k.items():setattr(l,a,v)
    o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=V(*loc);return o
def aim(o,to):o.rotation_euler=(V(*to)-o.location).to_track_quat('-Z','Y').to_euler();return o
L=json.load(open('lights.json'))
want={'a':['a'],'b':['b'],'view':['a','b']}.get(what,[])
if room!=1 and what!='view':want=[f'r{room}'] if room<4 else ['r4','r5','r6','r7','r8'] if room<9 else ['r9','r10','r11','r12','r13'] if room<14 else ['r14','r15','r16','r17','r18']
if what=='view':want+=[f'r{room}'] if room!=1 else []
for l in L:
    if l['set'] not in want:continue
    k={}
    if l['type']=='AREA':k=dict(shape='RECTANGLE',size=l['size'][0],size_y=l['size'][1])
    if l['type'] in('POINT','SPOT'):k=dict(shadow_soft_size=l['r'])
    if l['type']=='SPOT':k|=dict(spot_size=l['angle'],spot_blend=l.get('blend',.3))
    if l['type']=='SUN':k=dict(angle=l['r'])
    o=lamp(l['type'],l['at'],l['e'],l['col'],**k)
    if 'to' in l:aim(o,l['to'])
    if l.get('through'):  # Licht von draussen: die Aussenwand laesst es durch
        c=bpy.data.collections.new('blk')
        for q in O.values():
            if q:c.objects.link(q)
        o.light_linking.blocker_collection=c
        w=l['through'];wall=None
if what=='view':
    c=bpy.data.cameras.new('c');v=json.loads(sys.argv[5]);c.angle=v.get('fov',1.45);o=bpy.data.objects.new('c',c);S.collection.objects.link(o);o.location=V(*v['at']);aim(o,v['to']);S.camera=o
    S.render.resolution_x=px;S.render.resolution_y=int(px*.62);S.cycles.use_denoising=True;S.view_settings.view_transform='Filmic';S.view_settings.exposure=v.get('ex',0);S.render.filepath=os.path.join(HERE,sys.argv[6]);bpy.ops.render.render(write_still=True);print('fertig',time.time()-t0);sys.exit()
bk=S.render.bake;bk.margin=6;bk.margin_type='EXTEND';bk.use_pass_direct=bk.use_pass_indirect=True;bk.use_pass_color=False
def run(objs,hide=()):
    for q in O.values():
        if q:q.hide_render=False;q.select_set(False)
    for h in hide:
        if O.get(h):O[h].hide_render=True
    first=True
    for k in objs:
        q=O.get(k)
        if not q:continue
        for p in O.values():p and p.select_set(False)
        q.select_set(True);bpy.context.view_layer.objects.active=q;bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},use_clear=run.clear,margin=6);run.clear=False;print(k,time.time()-t0,flush=True)
run.clear=True
if room==1:
    if O.get((1,'drawer')):O[(1,'drawer')].location.y=.34   # geschlossen waehrend Durchgang 1
    run([(1,''),(1,'doors')]);O[(1,'drawer')].location.y=0
    x=lamp('POINT',(3.2-.35,1.55,-1.7),3 if what=='a' else .3,(1,.82,.6),shadow_soft_size=.08)
    lamp('POINT',(-2.1,1.0,-1.6),2.2 if what=='a' else .12,(1,.8,.55),shadow_soft_size=.1)
    run([(1,'cab'),(1,'drawer')],hide=[(1,'doors')])
    if what=='a':lamp('POINT',(1.98,1.5,-4.1),45,(1,.82,.6),shadow_soft_size=.3)
    run([(1,'tuer')],hide=[(2,'')])
elif room==2:run([(2,'')],hide=[(2,'lid')]);run([(2,'lid')],hide=[(2,'')]);lamp('POINT',(6.7,1.5,-8.35),45,(1,.85,.65),shadow_soft_size=.3);run([(2,'tuer')],hide=[(3,'')])
else:run([k for k in O if k[0]==room])
a=np.empty(px*px*4,'f4');img.pixels.foreach_get(a);a=a.reshape(px,px,4)[:,:,:3];np.save(f'lm_{room}{what if room==1 else "r"}.npy',a.astype('f2'));print('max',a.max(),'p50',np.median(a[a.sum(2)>0]),'p99',np.percentile(a[a.sum(2)>0],99),time.time()-t0)
