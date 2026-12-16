#!/usr/bin/env python3
"""Immagini social di troll/ (it, en), fatte con i colori e i disegni del gioco. Uso: python3 tools/troll_og.py"""
import pathlib, re, subprocess, tempfile

E = pathlib.Path(__file__).resolve().parent.parent / 'troll'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
CSS = '''
body{display:block;position:relative;width:1200px;height:630px;min-height:0;overflow:hidden}
.ray{position:absolute;left:400px;top:-215px;width:1060px;height:1060px;border-radius:50%;background:repeating-conic-gradient(from 5deg,var(--color-lv3-ray) 0 10deg,transparent 10deg 20deg)}
.st{position:absolute;filter:drop-shadow(3px 0px 0 var(--color-white)) drop-shadow(-3px 0px 0 var(--color-white)) drop-shadow(0px 3px 0 var(--color-white)) drop-shadow(0px -3px 0 var(--color-white)) drop-shadow(2px 2px 0 var(--color-white)) drop-shadow(-2px -2px 0 var(--color-white)) drop-shadow(2px -2px 0 var(--color-white)) drop-shadow(-2px 2px 0 var(--color-white)) drop-shadow(5px 6px 0 var(--color-shadow))}
h1{position:absolute;left:60px;top:92px;font-size:72px;line-height:1.04}
p{position:absolute;left:62px;top:280px;width:450px;max-width:none;font-size:36px;line-height:1.25;font-weight:600}
.levels{position:absolute;left:60px;top:452px;margin:0;display:flex;gap:14px}
.levels a{font-size:25px;min-height:72px;padding:6px 20px 6px 10px;gap:12px}.levels b{width:50px;height:50px;font-size:26px}
'''
for lang, title, sub in [
    ('', 'Acchiappa-<br>troll', 'Tre livelli, diciannove figurine e il duello finale.'),
    ('en/', 'Troll<br>Catcher', 'Three levels, nineteen stickers and a final duel.')]:
    page = (E / lang / 'index.html').read_text()
    head = page[page.index('<link href="https://fonts'):page.index('</style>')].replace('display=swap', 'display=block')
    art = page[page.index('const eye='):page.index('/* ---------- i troll. segs')]
    names = re.search(r"const LVN=\['','(.+?)','(.+?)','(.+?)'\]", page).groups()
    pills = ''.join(f'<a class="lv{i}"><b>{i}</b>{n}</a>' for i, n in enumerate(names, 1))
    html = f'''<!doctype html><html data-theme="light" data-lv="3"><meta charset="utf-8">{head}{CSS}</style>
<body><div class="ray"></div><h1>{title}</h1><p>{sub}</p><div id="s"></div><nav class="levels">{pills}</nav>
<script>{art}
const put=(svg,x,y,w,r)=>`<span class="st" style="left:${{x}}px;top:${{y}}px;width:${{w}}px;rotate:${{r}}deg">${{svg}}</span>`;
document.querySelector('#s').innerHTML=put(art('linguaccia'),594,44,172,-9)+put(art('dinosauro'),1004,48,172,8)+put(bossArt(),664,112,490,0);
</script>'''
    with tempfile.TemporaryDirectory() as d:
        f = pathlib.Path(d) / 'og.html'
        f.write_text(html)
        subprocess.run([CHROME, '--headless', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--window-size=1200,630',
                        f'--screenshot={E / lang / "og.png"}', f.as_uri()], check=True, capture_output=True)
