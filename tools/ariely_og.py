#!/usr/bin/env python3
"""Copertina per la home (ariely/copertina.svg) e immagini social di ariely/ (it, en), con i disegni di ariely/arte.js.
Uso: python3 tools/ariely_og.py, poi python3 tools/home.py, python3 tools/og.py ariely, e alzare OGV in tools/firma.py."""
import json, re, subprocess
from og import ROOT, scatta

A = json.loads(subprocess.run(['node', '-e', 'const a=require("./ariely/arte.js");console.log(JSON.stringify({...a.BESTIE,razio:a.razio("2+2",0)}))'], cwd=ROOT, check=True, capture_output=True, text=True).stdout)
A = {k: re.sub(r' class="(e|p)"', '', v) for k, v in A.items()}
m = lambda k, x, y, s: f'<g transform="translate({x} {y}) scale({s})">{A[k]}</g>'
isola = ('<circle cx="1010" cy="300" r="330" fill="#ffc21c"/><circle cx="1010" cy="300" r="220" fill="#ffac1c"/><path d="M0 520h1400v300H0z" fill="#1a73e8"/>'
         '<path d="M560 560L860 170q60-70 120 0l300 390z" fill="#0f8f62"/><path d="M800 250l60-80q60-70 120 0l62 82-44 26-38-30-46 40-40-42-34 26z" fill="#ff4f2e"/>'
         '<path d="M380 620Q560 400 760 470t260-10 380 120v60z" fill="#19a974"/><path d="M60 820Q120 590 420 590t460-20 520 70v180z" fill="#ffe9b8"/>')
(ROOT / 'ariely/copertina.svg').write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#ffd23f"/><g transform="translate(-190 -58) scale(.46)">{isola}</g>'
    + m('gratis', 74, 62, .72) + m('porte', 78, 222, .95) + m('razio', 200, 172, 1.5) + m('esca', 322, 214, .95) + m('attesa', 330, 74, .72) + '</svg>')
for lang, t1, t2, sub in (('', 'L’Isola dei', 'Prevedibili', 'Batti il robot che ragiona'), ('en/', 'Predictable', 'Island', 'Beat the robot that reasons')):
    scatta(f'''<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Titan+One&family=Lexend:wght@700&display=block" rel="stylesheet">
<style>body{{margin:0}}svg{{display:block}}</style><svg width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#ffd23f"/><g transform="translate(-60 -60) scale(.9)">{isola}</g>
<g font-family="Titan One" fill="#1c1146" font-size="92"><text x="56" y="126">{t1}</text><text x="56" y="222">{t2}</text></g><text x="60" y="276" font-family="Lexend" font-weight="700" font-size="32" fill="#1c1146">{sub}</text>
{m('gratis', 700, 200, 1.1)}{m('attesa', 1090, 190, 1.3)}{m('ritocco', 900, 250, 1.2)}{m('premio', 130, 450, 1.4)}{m('ancora', 320, 480, 1.4)}{m('razio', 560, 430, 2.3)}{m('esca', 770, 470, 1.5)}{m('porte', 950, 470, 1.5)}{m('officina', 1110, 440, 1.3)}</svg>''', ROOT / 'ariely' / lang / 'og.png')
