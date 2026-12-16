#!/usr/bin/env python3
"""Mette in ogni app il tasto per tornare a edu e, in fondo, la firma di Mario Mele con il link.

Uso: python3 tools/firma.py   (dalla cartella edu, dopo aver cambiato o rigenerato un'app)
Con --check dice che cosa manca e non cambia niente. Un'app nuova va aggiunta a LOGO (o a CANVAS se è a tutto schermo).
Si può rilanciare: toglie il proprio pezzo, segnato fra <!--edu--> e <!--/edu-->, e lo rimette.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OGV = 3  # alzarlo quando cambiano le immagini social (tools/og.py): i social tengono in memoria la vecchia
HOME = 'https://mariomele.github.io/edu/'
CASA = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M6 10v10h12V10M10 20v-6h4v6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

CSS = '''.casa-edu{display:flex;align-items:center;gap:10px;min-width:0}
a.edu.edu.edu{display:inline-flex;align-items:center;justify-content:center;gap:6px;flex:none;box-sizing:border-box;min-width:44px;min-height:44px;padding:0 12px;border:2px solid currentColor;border-radius:99px;color:var(--edu,inherit);font:700 16px/1 Fredoka,Nunito,sans-serif;text-decoration:none}
a.edu.edu.edu svg{width:20px;height:20px;transform:none}
a.edu.edu.edu:hover{background:color-mix(in srgb,currentColor 18%,transparent)}
a.edu:focus-visible,.firma a:focus-visible{outline:3px solid currentColor;outline-offset:3px}
p.firma.firma{display:block;margin:0;padding:12px 16px;text-align:center;font-weight:700;font-size:16px;line-height:1.5;max-width:none}
p.firma.firma a{display:inline-block;padding:6px 0;color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px}
@media(max-width:720px){a.edu.edu.edu{padding:0}a.edu.edu.edu span{display:none}.casa-edu{flex:1 1 calc(100% - 160px)}.casa-edu~nav{order:3}}'''

# ritocchi per fare posto al tasto sul telefono
EXTRA = {'troll': '@media(max-width:480px){.top nav a[href="#album"]{display:none}}',  # il nome porta già all'album
         'alphabet': '@media(max-width:480px){.casa-edu{flex:none}.mrow{gap:8px}}'}

# i giochi a tutto schermo (canvas): una striscia bianca sotto il gioco, mai sopra
STRISCIA = '''body{padding-bottom:36px;box-sizing:border-box}
.striscia{position:fixed;z-index:5;left:0;right:0;bottom:0;height:36px;box-sizing:border-box;display:flex;justify-content:space-between;background:#fff;border-top:2px solid #000;font:bold 14px/1 Geneva,Verdana,sans-serif}
.striscia a{display:flex;align-items:center;gap:6px;padding:0 14px;color:#000;text-decoration:none;touch-action:manipulation}
.striscia a:hover,.striscia a:focus-visible{background:#000;color:#fff;outline:none}'''

# app: (davanti a cosa va il tasto, colore del tasto se l'intestazione non ne ha uno)
LOGO = {'alphabet': ('<a class="brand"', ''), 'ariely': ('<a class="logo"', '#fff'), 'bias': ('<a class="logo"', '#fff'),
        'cipolla': ('<a class="logo"', '#fff'), 'elementi': ('<a class="logo"', ''), 'linguaggio': ('<a class="logo"', '#fff'),
        'nash': ('<a class="logo"', '#fff'), 'particelle': ('<a class="logo"', ''), 'troll': ('<a class="logo"', ''),
        'candor': ('<div class="brand"', '')}
CANVAS = ('scacchi', 'mac/disco', 'mac/rocca')


ALTRE = ('bit', 'bit/baby', 'mac', 'mathgames')  # hanno un caso loro in firma(), o il loro tasto nella pagina


def E(x):
    return f'<!--edu-->{x}<!--/edu-->'


def testa(s, f):
    """Icona per la schermata iniziale del telefono, se l'app non la dichiara già, e versione delle immagini social."""
    app = f[:-len('/index.html')].removesuffix('/en')
    s = re.sub(r'(mariomele\.github\.io/edu/[\w/-]+\.png)(?:\?v=\d+)?(?=")', lambda m: m[1] + (f'?v={OGV}' if '/og' in m[1] else ''), s)
    h = ''
    if app == 'bit/baby':
        ico = re.search(r'<link rel="icon"[^>]*>', (ROOT / 'bit/index.html').read_text())[0]
        tit, des = re.search('<title>(.*?)</title>', s)[1], re.search('name="description" content="(.*?)"', s)[1]
        h = (f'{ico}<link rel="apple-touch-icon" href="{HOME}bit/apple-touch-icon.png"><meta property="og:type" content="website">'
             f'<meta property="og:title" content="{tit}"><meta property="og:description" content="{des}"><meta property="og:url" content="{HOME}{app}/">'
             f'<meta property="og:image" content="{HOME}bit/og.png?v={OGV}"><meta name="twitter:card" content="summary_large_image">')
    elif 'rel="apple-touch-icon"' not in s:
        h = f'<link rel="apple-touch-icon" href="{HOME}{app}/apple-touch-icon.png">'
        assert (ROOT / app / 'apple-touch-icon.png').exists(), app
    return once(s, '</head>', (E(h) if h else '') + '</head>', f)


def once(s, old, new, f):
    assert s.count(old) == 1, f'{f}: «{old}» trovato {s.count(old)} volte'
    return s.replace(old, new)


def firma(f):
    app = f[:-len('/index.html')]
    en = app.endswith('/en')
    if en:
        app = app[:-3]
    assert app in LOGO or app in CANVAS or app in ALTRE, f'{f}: app nuova, aggiungerla a LOGO o CANVAS in tools/firma.py'
    s = re.sub(r'<!--edu-->.*?<!--/edu-->', '', (ROOT / f).read_text(), flags=re.S)
    home = HOME + ('en/' if en else '')
    lab = 'Back to edu, all the games' if en else 'Torna a edu, tutti i giochi'
    by = f'<p class="firma">{"A project by" if en else "Un progetto di"} <a href="https://mariomele.com/" rel="author">Mario Mele</a></p>'

    def tasto(c=''):
        col = f' style="--edu:{c}"' if c else ''
        return f'<a class="edu" href="{home}" aria-label="{lab}" title="{lab}"{col}>{CASA}<span>edu</span></a>'

    if app == 'mac':  # la sala giochi ha già la sua barra e la sua firma
        return testa(s, f)
    css = CSS
    if app in CANVAS:
        css = STRISCIA
        # la lingua si sceglie dentro il gioco, quindi il link la legge al tocco
        s = once(s, '</body>', E(
            f'<footer class="striscia"><a href="{HOME}" aria-label="edu, tutti i giochi / all games" '
            f'onclick="this.href=\'{HOME}\'+(lang===\'en\'?\'en/\':\'\')">{CASA}edu</a>'
            '<a href="https://mariomele.com/" rel="author">Mario Mele</a></footer>') + '</body>', f)
    elif app in LOGO:
        mark, col = LOGO[app]
        i = s.index(mark, s.index('<body'))
        tag = '</div>' if mark.startswith('<div') else '</a>'
        j = s.index(tag, i) + len(tag)
        s = s[:i] + E('<span class="casa-edu">' + tasto(col)) + s[i:j] + E('</span>') + s[j:]
    elif app == 'bit':
        s = once(s, '<div class="brand">', '<div class="brand">' + E(tasto('#fff')), f)
        # la schermata iniziale copre la pagina: tasto e firma anche lì
        s = once(s, '<div class="sset">', '<div class="sset">' + E(tasto()), f)
        s = once(s, '  </div></div></div></div>\n<div class="modal"', '  </div></div>' + E(by) + '</div></div>\n<div class="modal"', f)
    elif app == 'bit/baby':
        s = once(s, '<div class="top">', '<div class="top">' + E(f'<a class="ib" style="color:inherit" href="{home}" aria-label="{lab}">{CASA}</a>'), f)

    if app in ('bit', 'bit/baby'):
        s = once(s, '</main>', '</main>' + E(f'<footer>{by}</footer>'), f)
    elif app == 'candor':
        s = once(s, '</section>\n</div>\n', '</section>\n' + E(f'<footer>{by}</footer>') + '</div>\n', f)
    elif app not in CANVAS:
        s = once(s, '</footer>', E(by) + '</footer>', f)
    s = testa(s, f)
    return once(s, '</head>', E(f'<meta name="author" content="Mario Mele"><style>{css}{EXTRA.get(app, "")}</style>') + '</head>', f)


def controlla():
    """Che cosa manca, senza cambiare niente: lo usa il pre-commit (tools/hooks/pre-commit)."""
    no = []
    home = (ROOT / 'index.html').read_text()
    for f in ('index.html', 'en/index.html'):
        if 'href="https://mariomele.com/"' not in (ROOT / f).read_text():
            no.append(f'{f}: manca la firma, rifarla con tools/home.py')
    for p in pagine():
        f = str(p.relative_to(ROOT))
        try:
            if firma(f) != p.read_text():
                no.append(f'{f}: tasto edu, firma o icone mancanti o vecchi, lanciare python3 tools/firma.py')
        except AssertionError as e:
            no.append(str(e))
        d = f.split('/')[0]
        if d != 'scacchi' and f == f'{d}/index.html' and f'href="{d}/"' not in home:  # gli scacchi stanno nella sala giochi
            no.append(f'{f}: non è sulla home, metterlo in tools/home.py (P e S, it + en)')
    no += [f'{p.relative_to(ROOT)}: immagine social senza firma, lanciare python3 tools/og.py {p.relative_to(ROOT).parts[0]}'
           for p in sorted(ROOT.glob('**/og*.png')) if b'firma-edu' not in p.read_bytes()]
    return no


def pagine():
    # la home la fa tools/home.py
    return [p for p in sorted(ROOT.glob('**/index.html')) if str(p.relative_to(ROOT)) not in ('index.html', 'en/index.html')]


if __name__ == '__main__':
    if '--check' in sys.argv:
        no = controlla()
        print('\n'.join(no) or 'firma, tasto edu, home e immagini social a posto')
        sys.exit(bool(no))
    for p in pagine():
        f = str(p.relative_to(ROOT))
        p.write_text(firma(f))
        print('ok', f)
