# Rebuilds ../index.html from the sources in this folder:  python3 source/build.py
import re,os,json
import pathlib
S=str(pathlib.Path(__file__).resolve().parent)+'/'
W=str(pathlib.Path(S).parent)+'/'
css=''.join(open(S+f,encoding='utf8').read()+'\n' for f in ['core.css','keep_au.css','keep_ui.css','pixel.css'])
css+=".au .sel .st{display:inline-block;width:12px;height:12px;margin-right:9px;vertical-align:-1px;background:#1a0020;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}\n"
sub={
 'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
 'latin-ext':'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
 'vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'}
ff=[]
def face(fam,w,subset,file,style='normal'):
    ff.append(f"@font-face{{font-family:'{fam}';font-style:{style};font-weight:{w};font-display:block;src:url(fonts/{file}) format('woff2');unicode-range:{sub[subset]}}}")
for w in (300,400,500,600,700,800):
    for s in sub: face('Be Vietnam Pro',w,s,f'be-vietnam-pro-{s}-{w}-normal.woff2')
for s in sub: face('League Gothic',400,s,f'league-gothic-{s}-400-normal.woff2')
for w in (400,500,700):
    for s in sub: face('JetBrains Mono',w,s,f'jetbrains-mono-{s}-{w}-normal.woff2')
ff.append("@font-face{font-family:'Merriweather';font-weight:400;font-display:block;src:url(fonts/merriweather-latin-400-normal.woff2) format('woff2')}")
ff.append("@font-face{font-family:'LG PDF';font-weight:400;font-display:block;src:url(fonts/league-gothic-pdf.woff2) format('woff2')}")
ex=set(os.listdir(W+'fonts'))
ff=[f for f in ff if re.search(r'url\(fonts/([^)]+)\)',f).group(1) in ex]
js=''.join(open(S+f,encoding='utf8').read()+'\n' for f in ['engine.js','lib.js','audio.js','pixel.js','special.js','content_a.js','content_b.js','deck.js','boot.js'])
VID={int(k):v for k,v in json.load(open(W+'vid/manifest.json')).items()}
if 29 in VID: VID[29][0]['vol']=0.38
if 34 in VID: VID[34][0]['vol']=0.25
A=json.load(open(S+'assets.json'))
pre='window.__VID='+json.dumps(VID)+';\nwindow.__A='+json.dumps(A,separators=(',',':'))+';\n'
html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Duo Sharing — Cinematic Deck</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="color-scheme" content="dark"><link rel="icon" href="data:,">
<style>{chr(10).join(ff)}
{css}</style></head><body>
<div id="stage">
 <div id="bg"><div class="blob" id="b1"></div><div class="blob" id="b2"></div><canvas id="embers"></canvas></div>
 <div id="slides"></div>
 <div id="fx"><div id="vig"></div><canvas id="grain"></canvas><div id="barT" class="bar"></div><div id="barB" class="bar"></div><div id="flash"></div><div id="ring"></div><div id="edge"></div><div id="slit"></div><div id="pix"></div></div>
 <div id="hud"><div class="hl"><span id="hLv">LV 00</span><span id="hName"></span></div><div id="hseg"></div><div class="hr"><span id="hP"></span><span id="hCnt"></span></div></div>
</div>
<div id="ui" style="display:none"><button data-a="pv" title="Back (←)">‹</button><button data-a="nx" title="Next (→)">›</button><button data-a="ov" title="Overview (G)">▦</button><button data-a="fs" title="Fullscreen (F)">⛶</button></div>
<div id="toast"></div><div id="black"></div>
<div id="ov"><div class="g"></div></div>
<div id="splash"><div><h1>DUO SHARING</h1><p>Ha Linh × June Nguyen · RMIT Vietnam</p><div class="go" id="go">Enter · Fullscreen</div>
<div class="keys">→ / PgDn / Space&nbsp; next &nbsp;·&nbsp; ← / PgUp&nbsp; back &nbsp;·&nbsp; G&nbsp; overview &nbsp;·&nbsp; F&nbsp; fullscreen &nbsp;·&nbsp; B&nbsp; blackout &nbsp;·&nbsp; S&nbsp; sound &nbsp;·&nbsp; 1-83 + Enter&nbsp; jump</div></div></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="rgbsplit" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
<feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feOffset in="r" dx="0" dy="0" id="rgbR" result="ro"/>
<feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>
<feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feOffset in="b" dx="0" dy="0" id="rgbB" result="bo"/>
<feBlend in="ro" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="bo" mode="screen"/></filter></defs></svg>
<script>{pre}{js}</script></body></html>'''
open(W+'index.html','w',encoding='utf8').write(html)
print(len(html)//1024,'KB html')
