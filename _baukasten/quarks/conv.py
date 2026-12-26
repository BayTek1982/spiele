# glTF-Scan -> leichtes Modell im Format von pack.py: conv.py
import bpy,json,os,numpy as np,shutil,sys
S='../ph2/gl/'
#  Zielname: (Quelle, [(Teilname, Knotenfilter, Dreiecke)], mittig?)
J={'x.crate1':('wooden_crate_01',[('',None,3800)]),'x.crate2':('wooden_crate_02',[('',None,3600)]),
'x.barrel1':('wooden_barrels_01',[('','barrel01',3600)]),'x.barrel2':('wooden_barrels_01',[('','barrel02',3600)]),
'x.micro':('vintage_microscope',[('',None,7500)]),'x.carton':('cardboard_box_01',[('',None,2200)]),
'x.commode':('vintage_wooden_drawer_01',[('',None,5200)]),'x.chest':('treasure_chest',[('b','bottom|handle',8500),('l','lid',5200)]),
'x.suitcase':('vintage_suitcase',[('','_01_',4200)]),'x.candle':('brass_candleholders',[('','holder_01',3200)]),'x.candle3':('brass_candleholders',[('','holder_03',4200)]),
'x.bust':('marble_bust_01',[('',None,4200)]),'x.drum1':('Barrel_01',[('',None,2600)]),'x.drum2':('Barrel_02',[('',None,2600)]),
'x.desk':('metal_office_desk',[('',None,5200)]),'x.exting':('korean_fire_extinguisher_01',[('',None,3600)]),'x.ubox':('utility_box_02',[('',None,2600)]),
'x.pbox':('power_box_01',[('',None,3200)]),'x.toolbox':('metal_toolbox',[('',None,4200)]),'x.toolchest':('metal_tool_chest',[('',None,4000)]),
'x.jerry':('metal_jerrycan',[('',None,3000)]),'x.tyre':('old_tyre',[('',None,2000)]),'x.bucket':('wooden_bucket_01',[('',None,2200)]),
'x.jug':('jug_01',[('',None,2000)]),'x.table':('wooden_table_02',[('',None,196)]),'x.can':('watering_can_metal_01',[('',None,3000)]),
'x.horse':('horse_statue_01',[('',None,3000)]),'x.pot':('brass_pot_01',[('',None,2000)]),'x.wlamp':('industrial_wall_lamp',[('',None,2400)]),
'x.books':('book_encyclopedia_set_01',[('','__N5',7000)])}
import re
for name,(src,parts) in J.items():
    if len(sys.argv)>1 and name not in sys.argv[1:]:continue
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=f'{S}{src}/{src}.gltf');g=json.load(open(f'{S}{src}/{src}.gltf'))
    obs=[o for o in bpy.data.objects if o.type=='MESH'];d='glb/'+name;os.makedirs(d,exist_ok=True);blob=b'';out=[];tex=[];ti={}
    def T(path):
        if path is None:return -1
        if path not in ti:
            e=len(tex);fn=f'{e}.jpg';shutil.copy(f'{S}{src}/{path}',f'{d}/{fn}');ti[path]=e;tex.append([fn])
        return ti[path]
    def timg(ref):return None if not ref else g['images'][g['textures'][ref['index']]['source']]['uri']
    allp=[]
    for pn,flt,tri in parts:
        if flt=='__N5':sel=sorted(obs,key=lambda o:o.name)[:5]
        else:sel=[o for o in obs if not flt or re.search(flt,o.name)]
        tot=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in sel);r=min(1,tri/max(tot,1));by={}
        for o in sel:
            if r<1:
                m=o.modifiers.new('d','DECIMATE');m.ratio=r;m.use_collapse_triangulate=True
            else:o.modifiers.new('t','TRIANGULATE')
        dg=bpy.context.evaluated_depsgraph_get()
        for o in sel:
            e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();M=np.array(o.matrix_world);n=len(me.loops)
            co=np.empty(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',co);co=co.reshape(-1,3)@M[:3,:3].T+M[:3,3]
            vi=np.empty(n,'i4');me.loops.foreach_get('vertex_index',vi);no=np.array([c.vector[:] for c in me.corner_normals],'f4')@np.linalg.inv(M[:3,:3]);no/=np.linalg.norm(no,axis=1,keepdims=True)+1e-9
            uv=np.empty(n*2,'f4');me.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2).copy();uv[:,1]=1-uv[:,1]
            lt=np.empty(len(me.loop_triangles)*3,'i4');me.loop_triangles.foreach_get('loops',lt);mi=np.empty(len(me.loop_triangles),'i4');me.loop_triangles.foreach_get('material_index',mi);lt=lt.reshape(-1,3)
            f=lambda a:np.c_[a[:,0],a[:,2],-a[:,1]]
            P=f(co[vi]);N=f(no)
            for k in np.unique(mi):
                mn=o.material_slots[k].material.name.split('.0')[0];by.setdefault(mn,[]).append((P[lt[mi==k]].reshape(-1,3),N[lt[mi==k]].reshape(-1,3),uv[lt[mi==k]].reshape(-1,2)))
            e.to_mesh_clear()
        for mn,l in by.items():
            P,N,U=(np.concatenate([q[i] for q in l]) for i in range(3));allp.append(P);out.append([pn,mn,P,N,U])
    A=np.concatenate(allp);lo,hi=A.min(0),A.max(0);ce=np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]);ms=[];nt=0
    for pn,mn,P,N,U in out:
        P=P-ce;K=np.c_[np.round(P*2e4),np.round(N*60),np.round(U*8192)].astype('i8');_,ix,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
        gm=next(m for m in g['materials'] if m['name'].split('.0')[0]==mn);p=gm.get('pbrMetallicRoughness',{});e={}
        for c,a in(('pos',P[ix]),('nor',N[ix]),('uv',U[ix])):e[c]=[len(blob),a.size];blob+=a.astype('f4').tobytes()
        e['idx']=[len(blob),len(inv)];blob+=inv.astype('u4').tobytes();nt+=len(inv)//3
        e['m']=np.eye(4).ravel().tolist();e['mat']={'name':mn,'color':p.get('baseColorFactor',[1,1,1,1]),'map':T(timg(p.get('baseColorTexture'))),'nor':T(timg(gm.get('normalTexture'))),'rm':T(timg(p.get('metallicRoughnessTexture'))),'ao':-1,'alpha':gm.get('alphaMode','OPAQUE'),'ds':gm.get('doubleSided',False),'metal':p.get('metallicFactor',1),'rough':p.get('roughnessFactor',1),'part':pn}
        ms.append(e)
    json.dump({'meshes':ms,'tex':tex},open(d+'/m.json','w'));open(d+'/m.bin','wb').write(blob);print('OK',name,nt,'Dreiecke',[round(float(x),3) for x in hi-lo],[(q['mat']['name'],q['mat']['part'],q['mat']['alpha']) for q in ms],flush=True)
