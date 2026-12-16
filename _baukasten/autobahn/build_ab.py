# Setzt die Teile in src/autobahn.html zusammen (danach: python3 _baukasten/build.py autobahn)
import os
D=os.path.dirname(os.path.abspath(__file__))
p=os.path.join(D,'..','src','autobahn.html');s=open(p).read()
a=s.index('<!--js-->')+9;b=s.index('<!--/js-->')
js='\n'+'\n'.join(open(os.path.join(D,f)).read() for f in ['w.js','x.js','a.js','b.js','c.js','d.js','e.js'])
if not js.endswith('\n'):js+='\n'
open(p,'w').write(s[:a]+js+s[b:])
