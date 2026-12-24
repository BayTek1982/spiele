# Baut ein Tischspiel: python3 _baukasten/tisch/build_tisch.py <spiel> → src/<spiel>.html (danach build.py <spiel>)
import os,sys
D=os.path.dirname(os.path.abspath(__file__));rd=lambda f:open(os.path.join(D,f)).read()
SUB={'poker':'Pokerrunde mit Freunden und Computern, nur mit Spielchips','batak':'das türkische Stichspiel für 4 Spieler','elli-bir':'türkisches Kartenspiel: mit 51 Punkten eröffnen','yuz-bir':'türkisches Spiel: mit 101 Punkten eröffnen','rommee':'der Klassiker mit Folgen und Sätzen','okey':'das türkische Spiel mit den Steinen'}
for n in sys.argv[1:]:
    ex=[f for f in ('melds.js',) if n in('elli-bir','yuz-bir','rommee','okey') and os.path.exists(os.path.join(D,f))]
    css=rd('tisch.css')+(rd('melds.css') if n in('elli-bir','yuz-bir','rommee','okey') else '')+(rd(n+'.css') if os.path.exists(os.path.join(D,n+'.css')) else '')
    js='\n'.join([rd('tisch.js')]+[rd(f) for f in ex]+[rd(n+'.js')])
    open(os.path.join(D,'..','src',n+'.html'),'w').write(rd(n+'.head')+'<!--css-->\n'+css+'<!--/css-->\n<!--body-->\n'+rd('body.html').replace('{U}',SUB[n])+'<!--/body-->\n<!--js-->\n'+js+'\n<!--/js-->\n');print('ok',n,len(js))
