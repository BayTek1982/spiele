# Spiel mit Geheimzahl sperren: verschlüsselt /<ordner>/index.html (Geheimzahl NICHT ins Repo schreiben!)
#   python3 pin.py sperren <ordner> <geheimzahl> "<Titel>" <emoji>      python3 pin.py quelle <datei…> <geheimzahl>  → quelle.enc   ·  python3 pin.py auspacken <geheimzahl>
import sys,os,base64,json
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
D=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.join(D,'..','..');IT=1200000
key=lambda pin,salt:PBKDF2HMAC(hashes.SHA256(),32,salt,IT).derive(pin.encode());b=lambda x:base64.b64encode(x).decode()
def enc(pin,data):s=os.urandom(16);n=os.urandom(12);return [b(s),b(n),b(AESGCM(key(pin,s)).encrypt(n,data,None))]
if sys.argv[1]=='sperren':
    o,pin,ti,em=sys.argv[2:6];p=os.path.join(ROOT,o,'index.html');h=open(p).read();assert 'id="pinf"' not in h
    x=enc(pin,h.encode());t=open(os.path.join(D,'pin.html')).read().replace('{T}',ti).replace('{E}',em).replace('{O}',o).replace('{IT}',str(IT)).replace('"{D}"',json.dumps(x));open(p,'w').write(t);print('gesperrt',p,len(t))
elif sys.argv[1]=='quelle':
    pin=sys.argv[-1];open(os.path.join(D,'quelle.enc'),'w').write(json.dumps(enc(pin,json.dumps({f:open(os.path.join(D,f)).read() for f in sys.argv[2:-1]}).encode())));print('ok')
else:
    s,n,c=[base64.b64decode(q) for q in json.load(open(os.path.join(D,'quelle.enc')))]
    for f,t in json.loads(AESGCM(key(sys.argv[2],s)).decrypt(n,c,None)).items():open(os.path.join(D,f),'w').write(t);print(f)
