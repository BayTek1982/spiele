# Blätter der Topfpflanzen wiegen sich nur noch ganz leicht im Wind (keine Wellen mehr): sc9.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# vorher: bis 3 cm Ausschlag und kleine Wellen, die durch jedes Blatt liefen. Bei Pflanzen weit weg von den drei
# Mittelpunkten (SWC), also in den Räumen 4 bis 13, wuchs der Ausschlag mit dem Abstand r sogar auf viele Zentimeter.
# r ist jetzt begrenzt.
# jetzt: höchstens etwa 6 mm, das ganze Blatt bewegt sich gemeinsam, und der Wind kommt und geht (g).
R("float r=distance(transformed.xz,c.xy),h=max(0.,transformed.y-c.z),a=smoothstep(.02,.6,h+r*.7),p=dot(transformed,vec3(3.1,2.3,3.7));transformed+=a*vec3(.024*sin(swT*.9+p*.4)+.009*sin(swT*2.3+p*2.),.02*r*sin(swT*1.5+p*1.7)+.006*sin(swT*2.9+p*3.),.021*sin(swT*.75+p*.5+1.)+.009*sin(swT*2.6+p*1.8));",
  "float r=min(distance(transformed.xz,c.xy),.45),h=max(0.,transformed.y-c.z),a=smoothstep(.02,.6,h+r*.7),p=dot(transformed,vec3(3.1,2.3,3.7)),g=.55+.45*sin(swT*.23+c.x);transformed+=a*g*vec3(.005*sin(swT*.8+p*.12)+.0015*sin(swT*1.7+p*.9),.002*r*sin(swT*1.05+p*.15),.004*sin(swT*.62+p*.1+1.)+.0015*sin(swT*1.5+p*.8));")
open(sys.argv[2],'w').write(s)
print('ok')
