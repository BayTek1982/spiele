# Licht für die Arenen backen: python3 backen.py [Nr …] [--schnell]   (braucht gcc, node, Pillow, numpy)
import subprocess,sys,os,json,numpy as np
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));R=os.path.join(H,'..','..','..');O='/tmp/vsb';os.makedirs(O,exist_ok=True);Z=os.path.join(R,'voltsturm','licht');os.makedirs(Z,exist_ok=True)
X=O+'/backen';subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-o',X,H+'/backen.c','-lm','-lpthread'])
for k in 'stadt wueste insel bau winter weltraum'.split():
    a=np.asarray(Image.open(f'{R}/lib/himmel/{k}.webp').convert('RGB').resize((768,512),Image.BOX)).astype('f4')/255;L=np.clip(a,0,.985)**2.2;L=L/(1-L);L.astype('f4').tofile(f'{O}/sky_{k}.raw')
schnell='--schnell' in sys.argv;nr=[int(a) for a in sys.argv[1:] if a.isdigit()] or range(8)
LM=4.0
for n in nr:
    print(subprocess.check_output(['node',H+'/export.mjs',str(n),O,'81' if schnell else '225','.8' if schnell else '1.5']).decode().strip(),flush=True)
    subprocess.check_call([X,O+'/in.bin',O+'/out.bin']);m=json.load(open(O+'/meta.json'));W,h=m['W'],m['H'];gx,gy,gz=m['g'];b=open(O+'/out.bin','rb').read()
    lm=np.frombuffer(b,'f4',W*h*3).reshape(h,W,3);bad=np.frombuffer(b,'u1',W*h,W*h*12).reshape(h,W);pr=np.frombuffer(b,'f4',gx*gy*gz*18,W*h*13).reshape(gz,gy,gx,6,3)
    r=[];
    for q in m['r']:
        if q is None:r.append(0);continue
        x,y,w,k=q;r.append(q if (bad[y:y+k,x:x+w]!=1).any() else 1)
    enc=lambda a:(np.sqrt(np.clip(np.nan_to_num(a),0,LM)/LM)*255+.5).astype('u1')
    Image.fromarray(enc(lm)).save(f'{Z}/{m["id"]}.webp',quality=88,method=6)
    # Gitter: 6 Richtungen übereinander (z, 6*y, x) RGB
    g=enc(pr).transpose(0,3,1,2,4).reshape(gz*6*gy,gx,3);Image.fromarray(g).save(f'{Z}/{m["id"]}-g.png',optimize=True)
    json.dump({'W':W,'H':h,'g':m['g'],'g0':m['g0'],'gs':m['gs'],'r':[(q if q in(0,1) else q) for q in r]},open(f'{Z}/{m["id"]}.json','w'),separators=(',',':'))
    print(m['id'],'fertig, mittleres Licht',float(lm[bad==0].mean()),'weg:',sum(q==1 for q in r),os.path.getsize(f'{Z}/{m["id"]}.webp')//1024,'KB',flush=True)
