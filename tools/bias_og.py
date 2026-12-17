#!/usr/bin/env python3
"""Immagini social di bias/ (it, en), fatte con lo stile e i disegni del gioco. Uso: python3 tools/bias_og.py, poi tools/og.py bias"""
from og import ROOT, scatta

css = (ROOT / 'bias/gioco.css').read_text()
js = (ROOT / 'bias/gioco.js').read_text()
art = js[js.index('const lampo='):js.index('const PROFG=')]
head = js[js.index('const SCENE='):js.index('/* ---------- stato')]
CSS = '''body{display:block;position:relative;width:1200px;height:630px;min-height:0;overflow:hidden;background:linear-gradient(100deg,var(--color-fast) 0 59%,var(--color-mix) 0 62%,var(--color-slow) 0)}
h1{position:absolute;left:56px;top:84px;width:600px;font-size:76px;line-height:1}p{position:absolute;left:58px;top:430px;width:500px;font-size:38px;line-height:1.2;font-weight:600}
.scene{position:absolute;left:610px;top:34px;width:610px;max-width:none}.zip,.yawn{animation:none}'''
for lang, title, sub in [('', 'Il Luna Park della Mente', 'Nella tua testa siete in due. Chi risponde?'),
                         ('en/', 'The Mind’s Funfair', 'There are two of you in your head. Who answers?')]:
    scatta(f'''<!doctype html><html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@100..150,900&family=Archivo:wght@400;600&display=block" rel="stylesheet">
<style>{css}{CSS}</style><body><h1>{title}</h1><p>{sub}</p><div id="s"></div><script>const T={{home:{{alt:''}}}};{art}{head}document.querySelector('#s').innerHTML=SCENE</script>''', ROOT / 'bias' / lang / 'og.png')
    print('ok', lang or 'it')
