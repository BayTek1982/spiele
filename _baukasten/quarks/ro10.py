# Räume 14-18 (Raumstation) an rooms.js anhängen: ro10.py <quelle> <ziel>
import sys,os,json
d=os.path.dirname(os.path.abspath(__file__))
s=open(sys.argv[1]).read();p=open(os.path.join(d,'rooms14.js')).read();Q=json.load(open(os.path.join(d,'qst.json')))
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# das Tor von Raum 13 ist nicht mehr das Ende: es führt zur Rakete
R("slab(W.N,'ziel',0,2.4,2.4);","slab(W.N,'t13',0,2.4,2.4);")
R("hitO('ziel','ausgang',","hitO('t13','ausgang',")
# Rätsel der Raumstation (Lösungen stehen nur in raetsel.js)
Q3={k:Q[k] for k in('sud','rohr','kette')};Q3['bild']={'R':Q['bild']['R'],'C':Q['bild']['C']};Q3['eis']={k:Q['eis'][k] for k in('rock','st','ex','cells')}
R("window.moreRooms=c=>{","/* Rätsel der Raumstation (Räume 14 bis 18): Zahlengitter, Bilderrätsel, Farbröhren, Eisbahn, Schalterkette */\nwindow.QST="+json.dumps(Q3,separators=(',',':'))+";\nwindow.moreRooms=c=>{")
R("'t9','t10','t11','t12','ziel']","'t9','t10','t11','t12','t13','t14','t15','t16','t17','ziel']")
R("\nreturn {FO,REC,CIR,api,keys,",p+"\nreturn {FO,REC,CIR,api,keys,")
R("Reaktor und das Tiefenlabor (Rangierhalle, Kugelkammer, Springersaal, Lichterraum, Tresorhalle).","Reaktor, das Tiefenlabor (Rangierhalle, Kugelkammer, Springersaal, Lichterraum, Tresorhalle) und die Raumstation (Rechenkern, Bildersaal, Farblabor, Eiskammer, Kommandobrücke).")
open(sys.argv[2],'w').write(s);print('ok')
