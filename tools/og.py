#!/usr/bin/env python3
"""Rifà le immagini social della home e mette la firma «Mario Mele · mariomele.com» in fondo a tutte.

Uso: python3 tools/og.py [app ...]   (senza argomenti: tutte)
La fascia copre sempre gli ultimi 48 pixel: rilanciarlo non cambia niente. Un'immagine nuova (1200x630)
deve lasciare liberi quei 48 pixel. Dopo, alzare il ?v= di og:image nella pagina: i social tengono in memoria la vecchia.
"""
import pathlib, struct, subprocess, sys, tempfile, zlib
import home

ROOT = home.ROOT
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
# cartella: (sfondo, testo)
FASCIA = {'': ('#3b2716', '#fbecc6'), 'alphabet': ('#3b2716', '#fbecc6'), 'ariely': ('#12443a', '#fff'), 'bias': ('#6d120c', '#fff'),
          'bit': ('#1b2340', '#fff'), 'candor': ('#14161a', '#fff'), 'cipolla': ('#17174a', '#fff'), 'elementi': ('#0b0820', '#fff'),
          'linguaggio': ('#ffd93b', '#1c1b17'), 'mac': ('#fff', '#000'), 'scacchi': ('#fff', '#000'), 'mathgames': ('#24304d', '#fff'),
          'nash': ('#08352a', '#fff'), 'particelle': ('#2a0f45', '#fff'), 'troll': ('#1c1b17', '#fff')}


def scatta(html, out):
    with tempfile.TemporaryDirectory() as d:
        f, png = pathlib.Path(d) / 'og.html', pathlib.Path(d) / 'og.png'
        f.write_text(html)
        subprocess.run([CHROME, '--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=5000',
                        '--window-size=1200,630', f'--screenshot={png}', f.as_uri()], check=True, capture_output=True)
        data = png.read_bytes()
    assert struct.unpack('>II', data[16:24]) == (1200, 630), out
    out.write_bytes(data)


def fascia(p):
    f = str(p.relative_to(ROOT))
    bg, ink = FASCIA[f.split('/')[0] if '/' in f else '']
    by = 'A project by' if 'en' in p.stem or '/en/' in f else 'Un progetto di'
    scatta(f'''<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;900&display=block" rel="stylesheet">
<style>body{{margin:0;width:1200px;height:630px;background:url("{p.as_uri()}") 0 0/1200px 630px}}
div{{position:absolute;left:0;right:0;top:582px;height:48px;box-sizing:border-box;padding:0 48px;display:flex;align-items:center;justify-content:space-between;background:{bg};color:{ink};font:700 25px/1 Nunito}}b{{font-weight:900}}</style>
<div><span>{by} <b>Mario Mele</b></span><b>mariomele.com</b></div>''', p)
    # un'etichetta dentro il PNG: tools/firma.py --check riconosce così le immagini già firmate
    png, tag = p.read_bytes(), b'tEXtSoftware\0firma-edu'
    p.write_bytes(png[:-12] + struct.pack('>I', len(tag) - 4) + tag + struct.pack('>I', zlib.crc32(tag)) + png[-12:])


if __name__ == '__main__':
    scelte = sys.argv[1:]
    if not scelte:
        scatta(home.og(home.T['it']), ROOT / 'og.png')
        scatta(home.og(home.T['en']), ROOT / 'og-en.png')
    for p in sorted(ROOT.glob('**/og*.png')):
        f = str(p.relative_to(ROOT))
        if not f.startswith('.') and (not scelte or f.split('/')[0] in scelte):
            fascia(p)
            print('ok', f)
