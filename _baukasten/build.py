import sys,os,re
import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__)); ROOT=_os.path.dirname(HERE)
KCSS=open(_os.path.join(HERE,'kit.css')).read(); KJS=open(_os.path.join(HERE,'kit.js')).read()
TPL='''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<script src="/lib/vr.js?v=2"></script>
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700;800&family=Nunito:wght@400;700;800;900&display=swap" rel="stylesheet">
<script>try{{document.documentElement.dataset.theme=JSON.parse(localStorage.getItem('bs-theme'))||'dark';}}catch(e){{document.documentElement.dataset.theme='dark';}}</script>
<style>
:root{{--acc:{acc};--acc-ink:{ink}}}
{kcss}
{css}
</style>
</head>
<body>
<div id="app">
  <a class="back hidden" id="hubLink" href="{back}">‹ {backt}</a>
  <header><span class="logo">{emoji}</span><h1>{h1}</h1><div class="hbtns">{extra}<button class="ib" id="btnHelp" title="Anleitung">📖</button><button class="ib" id="btnSound" title="Ton">🔊</button><button class="ib" id="btnTheme" title="Hell / Dunkel">☀️</button></div></header>
{body}
  <div id="modal" class="modal hidden"><div class="box" id="modalBox"></div></div>
</div>
<script src="/online/config.js?v=3"></script><script src="/online/online.js?v=12"></script>
<script>
{kjs}
{js}
</script>
<script src="/season.js" defer></script>
</body>
</html>
'''
VRE=re.compile(r'(?<![\w$.#-])(\d+(?:\.\d+)?)(dvh|svh|lvh|vh|vw|vmin|vmax)\b')
def vfix(t):
    # PC-Zoom: vh/vw innerhalb von #app ausgleichen (sonst wird alles zu groß)
    return VRE.sub(lambda m:f'calc({m.group(1)}{m.group(2)} / var(--vz,1))',t)
def build(name):
    src=open(_os.path.join(HERE,'src',f'{name}.html')).read()
    meta=dict(re.findall(r'^@(\w+)=(.*)$',src,re.M))
    part=lambda tag: re.search(rf'<!--{tag}-->(.*?)<!--/{tag}-->',src,re.S).group(1)
    out=TPL.format(back=meta.get('back','../'),backt=meta.get('backt','Alle Spiele'),title=meta['title'],acc=meta['acc'],ink=meta.get('ink','#14181e'),kcss=vfix(KCSS),css=vfix(part('css')),emoji=meta['emoji'],h1=meta['h1'],
        extra=meta.get('extra',''),body=vfix(part('body')),kjs=vfix(KJS),js=vfix(part('js').replace('/*@arcade*/',open(_os.path.join(HERE,'arcade.js')).read()))+"\ninitHelp('"+meta['folder']+"');")
    d=_os.path.join(ROOT,meta['folder']);os.makedirs(d,exist_ok=True)
    open(d+'/index.html','w').write(out);print('built',d)
for n in sys.argv[1:]: build(n)
