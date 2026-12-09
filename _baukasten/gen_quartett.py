# Erzeugt den Datenblock (const TH=[...]) in src/quartett.html aus den Dateien in quartett/
import json,glob,os,re
H=os.path.dirname(os.path.abspath(__file__))
parts=[]
for f in sorted(glob.glob(os.path.join(H,'quartett','*.txt'))):
    L=open(f,encoding='utf-8').read().strip().split('\n');m=json.loads(L[0])
    body='\n'.join(l.strip() for l in L[1:] if l.strip()).replace('`','\'')
    parts.append('{id:%s,n:%s,e:%s,g:%s,info:%s,\n st:%s,\n c:`%s`}'%(json.dumps(m['id']),json.dumps(m['n'],ensure_ascii=False),json.dumps(m['e'],ensure_ascii=False),json.dumps(m['g']),json.dumps(m['info'],ensure_ascii=False),json.dumps(m['st'],ensure_ascii=False),body))
p=os.path.join(H,'src','quartett.html');s=open(p,encoding='utf-8').read()
a=s.index('const TH=[');b=s.index('TH.forEach(t=>{t.cards')
s=s[:a]+'const TH=[\n'+',\n'.join(parts)+'];\n'+s[b:]
open(p,'w',encoding='utf-8').write(s);print(len(parts),'Themen')
