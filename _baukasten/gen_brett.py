#!/usr/bin/env python3
"""Erzeugt src/leiter.html und src/gaense.html aus brett_common.js + spielspezifischem Teil."""
import os
B=os.path.dirname(os.path.abspath(__file__))
COMMON=open(os.path.join(B,'brett_common.js')).read()
CSS=r'''.idea{margin:-6px 2px 14px;font-size:14px;color:var(--mut)}.idea b{color:var(--acc)}
.pl{display:flex;gap:8px;align-items:center;margin-bottom:7px;flex-wrap:wrap}.pl input{flex:1;min-width:110px;font:inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--txt)}.dot{width:22px;height:22px;border-radius:50%;flex:0 0 auto;box-shadow:0 0 0 2px #fff4}
.pl .seg{display:flex;gap:3px;background:var(--bg2);border-radius:10px;padding:3px}.pl .seg button{padding:5px 8px;font-size:12.5px;border-radius:8px;background:transparent;border:0;color:var(--mut);font-weight:800}.pl .seg button.on{background:var(--acc);color:var(--acc-ink)}
.prev{border-radius:18px;overflow:hidden;margin-bottom:10px}.prev canvas{width:100%;display:block}
#boardWrap{width:100%;max-width:700px;margin:0 auto}#cv{display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 30px #0006;cursor:pointer;touch-action:manipulation}
.bar{display:flex;gap:6px;align-items:center;margin:8px 0;flex-wrap:wrap}.bar button{padding:7px 10px;font-size:13px;border-radius:10px}
#plist{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;margin:8px 0}
.pp{display:flex;gap:6px;align-items:center;padding:6px 9px;border-radius:12px;background:var(--card2);border:2px solid transparent;font-size:13.5px;margin-bottom:4px}.pp.on{border-color:var(--c);box-shadow:0 0 12px color-mix(in srgb,var(--c) 50%,transparent)}.pp b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pp .ps{font-size:12px;color:var(--mut);font-weight:800}
#roll{width:100%;max-width:700px;display:block;margin:8px auto;padding:15px;font-size:19px;font-weight:900;border-radius:16px;color:#fff;border:0;text-shadow:0 2px 4px #0006;box-shadow:0 6px 16px #0004}#roll:disabled{opacity:.75}
#log{text-align:center;font-weight:800;min-height:22px;margin:4px 0;font-size:14.5px}
.big3{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;color:#fff;font-weight:900;font-size:44px;text-shadow:0 5px 18px #000,0 0 30px #000;animation:gpop .5s;text-align:center;padding:0 10px}.big3 small{font-size:18px;margin-top:6px}@keyframes gpop{from{transform:scale(2.2);opacity:0}}
.rl h3{margin:12px 0 4px}.rl li{margin:3px 0}'''
BODY='''  <div class="idea">💡 Ausgesucht von <b>Tekin</b> · nach dem Brettspiel der Familie</div>
  <section id="setupScr">
    <div class="prev"><canvas id="pv"></canvas></div>
    <div class="card"><h2>👥 Wer spielt mit? (2–4)</h2><div id="setup"></div>
    <div class="row"><button id="rules">📜 Anleitung & Regeln</button><button class="primary" id="go">🎲 Los geht's!</button></div></div>
  </section>
  <section id="playScr" class="hidden">
    <div class="bar"><button id="back">‹ Menü</button><button id="rules2">📜 Regeln</button><button id="spd">Tempo</button></div>
    <div id="plist"></div>
    <div id="boardWrap"><canvas id="cv"></canvas></div>
    <div id="log"></div>
    <button id="roll">🎲 Würfeln</button>
  </section>
  <div class="big3 hidden" id="big3"></div>'''
GAMES={
'leiter':dict(title='Leiterspiel',folder='leiterspiel',acc='#ffb02e',ink='#2a1a00',emoji='🪜',h1='Leiter<b>spiel</b>',js=open(os.path.join(B,'brett_leiter.js')).read()),
'gaense':dict(title='Gänsespiel',folder='gaensespiel',acc='#ffd23f',ink='#2a2200',emoji='🦢',h1='Gänse<b>spiel</b>',js=open(os.path.join(B,'brett_gaense.js')).read()),
}
for k,g in GAMES.items():
    out=f"@title={g['title']}\n@folder={g['folder']}\n@acc={g['acc']}\n@ink={g['ink']}\n@emoji={g['emoji']}\n@h1={g['h1']}\n<!--css-->\n{CSS}\n<!--/css-->\n<!--body-->\n{BODY}\n<!--/body-->\n<!--js-->\n{g['js']}\n{COMMON}\n<!--/js-->\n"
    open(os.path.join(B,'src',k+'.html'),'w').write(out)
    print('src/'+k+'.html')
