# Räume 9-13 an rooms.js anhängen: ro8.py <quelle> <ziel>
import sys,os
s=open(sys.argv[1]).read();p=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rooms9.js')).read().replace('__RANG__','window.QRANG')
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R("window.moreRooms=c=>{","/* Rangier-Rätsel in Raum 9: je Container [senkrecht?, Länge, feste Reihe oder Spalte, Startfeld]. Der erste ist der goldene. */\nwindow.QRANG=[[0,2,2,0],[1,2,3,0],[1,2,3,4],[0,3,5,0],[0,2,3,0],[1,3,5,3],[1,2,0,0],[1,2,4,1],[0,2,0,4],[1,2,2,2],[0,2,1,1],[0,3,4,0],[0,2,3,3]];\nwindow.moreRooms=c=>{")
R("keys=['t4','t5','t6','t7','ende','q4','hn','lg']","keys=['t4','t5','t6','t7','ende','q4','hn','lg','t9','t10','t11','t12','ziel']")
R("\nreturn {FO,REC,CIR,api,keys,",p+"\nreturn {FO,REC,CIR,api,keys,")
R("/* Räume 4 bis 8: Laser-Labor, Archiv, Lager, Schaltzentrale und Reaktor.","/* Räume 4 bis 13: Laser-Labor, Archiv, Lager, Schaltzentrale, Reaktor und das Tiefenlabor (Rangierhalle, Kugelkammer, Springersaal, Lichterraum, Tresorhalle).")
open(sys.argv[2],'w').write(s);print('ok')
