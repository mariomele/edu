#!/usr/bin/env python3
"""Immagini social di bias/ (it, en), fatte con lo stile, i disegni e i testi del gioco. Uso: python3 tools/bias_og.py, poi tools/og.py bias"""
import re

from og import ROOT, scatta

css = (ROOT / 'bias/gioco.css').read_text()
js = (ROOT / 'bias/gioco.js').read_text()
art = js[js.index('const svg='):js.index('/* ---------- suoni')]
CSS = '''body{display:block;position:relative;width:1200px;height:630px;min-height:0;overflow:hidden;background:linear-gradient(101deg,var(--rosso) 0 50%,var(--celeste) 50.1%)}
h1{position:absolute;left:56px;top:78px;width:520px;font-size:118px;line-height:.92}p{position:absolute;left:60px;top:338px;width:420px;font-size:37px;line-height:1.22;font-weight:700}
.casa{position:absolute;left:470px;top:-2px;width:700px;height:auto;max-width:none;min-height:0}*{animation:none!important}'''
for lang, sub in [('', 'Uno risponde subito, l’altra dorme. Chi decide?'), ('en/', 'One answers at once, the other sleeps. Who decides?')]:
    page = (ROOT / 'bias' / lang / 'index.html').read_text()
    T = re.search(r'const T=\{.*?\n\};', page, re.S)[0]
    scatta(f'''<!doctype html><html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Onest:wght@500;700&display=block" rel="stylesheet">
<style>{css}{CSS}</style><body><h1></h1><p>{sub}</p><div id="s"></div><script>{T}const U=T.ui,R=T.r;{art}
document.querySelector('h1').textContent=T.title;document.querySelector('#s').innerHTML=CASA(PIANTA.map(p=>({{k:p[0]}})),'',0)</script>''', ROOT / 'bias' / lang / 'og.png')
    print('ok', lang or 'it')
