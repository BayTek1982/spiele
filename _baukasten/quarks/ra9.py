# Letztes Tor prüft die Haken: ra9.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R("function enter(n){shut();const g=GO[n],","function enter(n){if(q.finale())return;shut();const g=GO[n],")
R("ausgang(){const f=F();if(f.ziel)return q.win();if(!f.sp)return nope('Das allerletzte Tor! Das Tastenfeld daneben zeigt vier Zeichen: ♣ ★ ♠ ♥. Es ist noch dunkel. An der Wand hängt ein Schiebebild.');lock('Das allerletzte Tor','Vier Siegel, vier Zahlen. Jedes Siegel leuchtet über einem Tor im Tiefenlabor. Du kannst jederzeit zurücklaufen und nachsehen.',SG2,[8,7,5,3],q.win)}",
  "ausgang(){const f=F();if(f.ziel)return q.win();if(f.code)return q.ziel();if(!f.sp)return nope('Das allerletzte Tor! Das Tastenfeld daneben zeigt vier Zeichen: ♣ ★ ♠ ♥. Es ist noch dunkel. An der Wand hängt ein Schiebebild.'+q.warn());lock('Das allerletzte Tor','Vier Siegel, vier Zahlen. Jedes Siegel leuchtet über einem Tor im Tiefenlabor. Du kannst jederzeit zurücklaufen und nachsehen.'+q.warn(),SG2,[8,7,5,3],q.ziel)}")
open(sys.argv[2],'w').write(s)
print('ok')
