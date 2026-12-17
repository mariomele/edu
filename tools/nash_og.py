#!/usr/bin/env python3
"""Copertina per la home (nash/copertina.svg) e immagini social di nash/ (it, en), con gli animali disegnati in nash/gioco.js.
Uso: python3 tools/nash_og.py, poi python3 tools/home.py, python3 tools/og.py nash, e alzare OGV in tools/firma.py."""
import json, re, subprocess
from og import ROOT, scatta

js = (ROOT / 'nash/gioco.js').read_text()
arte = js[js.index("const I='#10231f'"):js.index('const ped=')]
A = json.loads(subprocess.run(['node', '-e', arte + ';const o={};for(const k in A)o[k]=A[k](1);console.log(JSON.stringify(o))'], check=True, capture_output=True, text=True).stdout)
A = {k: re.sub(r' class="(e|pu)"', '', v) for k, v in A.items()}
m = lambda k, x, y, s: f'<g transform="translate({x} {y}) scale({s})">{A[k]}</g>'
sole = lambda x, r: f'<circle cx="{x}" cy="0" r="{r*1.7}" fill="#f9863b"/><circle cx="{x}" cy="0" r="{r}" fill="#ffb03a"/>'
(ROOT / 'nash/copertina.svg').write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#f2643d"/>' + sole(200, 130)
    + m('gazza', 62, 96, .85) + m('grillo', 154, 100, .85) + m('squalo', 246, 94, .85) + m('capra', 338, 102, .85)
    + m('leone', 72, 178, 1.05) + m('polpo', 200, 172, 1.2) + m('gufo', 328, 176, 1.05)
    + '<path d="M0 226h400v74H0z" fill="#0e7a5a"/><path d="M0 226h400v14H0z" fill="#a65424"/></svg>')
for lang, t1, t2, sub in (('', 'Il Tavolo', 'di Nash', 'Dodici partite contro|dodici furbacchioni'), ('en/', 'Nash’s', 'Table', 'Twelve games against|twelve sly players')):
    scatta(f'''<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@800&display=block" rel="stylesheet">
<style>body{{margin:0}}svg{{display:block}}</style><svg width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#f2643d"/>{sole(850, 330)}
<g font-family="Lilita One" fill="#10231f" font-size="104"><text x="60" y="138">{t1}</text><text x="60" y="236">{t2}</text></g><g font-family="Nunito" font-weight="800" font-size="31" fill="#10231f"><text x="62" y="290">{sub.split("|")[0]}</text><text x="62" y="327">{sub.split("|")[1]}</text></g>
{m('gazza', 700, 190, 1.6)}{m('grillo', 850, 180, 1.6)}{m('squalo', 1000, 176, 1.6)}{m('capra', 1140, 196, 1.5)}
{m('robot', 110, 430, 1.35)}{m('pinguino', 280, 428, 1.4)}{m('orso', 450, 428, 1.4)}{m('leone', 640, 396, 1.9)}{m('polpo', 850, 382, 2.1)}{m('gufo', 1070, 392, 1.9)}
<path d="M0 494h1200v136H0z" fill="#0e7a5a"/><path d="M0 494h1200v24H0z" fill="#a65424"/></svg>''', ROOT / 'nash' / lang / 'og.png')
