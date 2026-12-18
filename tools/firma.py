#!/usr/bin/env python3
"""Mette in ogni app il tasto per tornare a edu e, in fondo, la firma di Mario Mele con il link.

Uso: python3 tools/firma.py   (dalla cartella edu, dopo aver cambiato o rigenerato un'app)
Con --check dice che cosa manca e non cambia niente. Un'app nuova va aggiunta a LOGO (o a CANVAS se è a tutto schermo).
Si può rilanciare: toglie il proprio pezzo, segnato fra <!--edu--> e <!--/edu-->, e lo rimette.
"""
import pathlib, re, sys
from home import emme

ROOT = pathlib.Path(__file__).resolve().parent.parent
OGV = 8  # alzarlo quando cambiano le immagini social (tools/og.py): i social tengono in memoria la vecchia
HOME = 'https://mariomele.github.io/edu/'
# la M con gli occhiali, la stessa della home
EMME = f'<svg viewBox="0 0 1322 794" width="36" height="22" aria-hidden="true">{emme()}</svg>'
EMME_P = EMME.replace('width="36" height="22"', 'width="30" height="18"')  # nelle barre basse della sala giochi

CSS = '''.casa-edu{display:flex;align-items:center;gap:10px;min-width:0}
a.edu.edu.edu{display:inline-flex;align-items:center;justify-content:center;gap:6px;flex:none;box-sizing:border-box;min-width:44px;min-height:44px;padding:0 14px 0 10px;border:0;border-radius:99px;background:#f2a900;color:#17113f;font:700 16px/1 Geist,system-ui,sans-serif;text-decoration:none;box-shadow:0 0 0 2px #17113f}
a.edu.edu.edu svg{width:36px;height:22px;transform:none;overflow:visible}
a.edu.edu.edu span{color:inherit}
a.edu.edu.edu:hover{background:#ffc93c}
a.edu:focus-visible,.firma a:focus-visible{outline:3px solid currentColor;outline-offset:3px}
p.firma.firma{display:block;margin:0;padding:12px 16px;text-align:center;font-weight:700;font-size:16px;line-height:1.5;max-width:none}
p.firma.firma a{display:inline-block;padding:6px 0;color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px}
@media(max-width:720px){a.edu.edu.edu{padding:0 4px}a.edu.edu.edu span{display:none}.casa-edu{flex:1 1 calc(100% - 160px)}.casa-edu~nav{order:3}}'''

# ritocchi per fare posto al tasto sul telefono
EXTRA = {'troll': '@media(max-width:480px){.top nav a[href="#album"]{display:none}}',  # il nome porta già all'album
         'alphabet': '@media(max-width:480px){.casa-edu{flex:none}.mrow{gap:8px}}'}

# i giochi a tutto schermo (canvas): una striscia bianca sotto il gioco, mai sopra
STRISCIA = '''body{padding-bottom:36px;box-sizing:border-box}
.striscia{position:fixed;z-index:5;left:0;right:0;bottom:0;height:36px;box-sizing:border-box;display:flex;justify-content:space-between;background:#fff;border-top:2px solid #000;font:bold 14px/1 Geneva,Verdana,sans-serif}
.striscia a{display:flex;align-items:center;gap:6px;padding:0 14px;color:#000;text-decoration:none;touch-action:manipulation}
.striscia a:hover,.striscia a:focus-visible{background:#000;color:#fff;outline:none}'''

# app: davanti a cosa va il tasto
LOGO = {'alphabet': '<a class="brand"', 'ariely': '<a class="logo"', 'bias': '<a class="logo"',
        'cipolla': '<a class="logo"', 'elementi': '<a class="logo"', 'linguaggio': '<a class="logo"',
        'nash': '<a class="logo"', 'particelle': '<a class="logo"', 'babbo': '<a class="logo"', 'troll': '<a class="logo"',
        'candor': '<div class="brand"'}
CANVAS = ('scacchi', 'mac/disco', 'mac/rocca')


ALTRE = ('bit', 'bit/baby', 'mac', 'mathgames')  # hanno un caso loro in firma(), o il loro tasto nella pagina


def E(x):
    return f'<!--edu-->{x}<!--/edu-->'


# sul telefono in silenzioso il suono dei giochi (Web Audio) tace: lo si passa a «riproduzione» come una canzone,
# e ogni tocco risveglia i contesti audio sospesi. Va prima degli script dei giochi, per questo sta nella testa.
SUONO = ('<script>(function(){var A=window.AudioContext||window.webkitAudioContext;if(!A)return;var L=[];'
         'function P(o){var c=o===undefined?new A():new A(o);L.push(c);return c}P.prototype=A.prototype;'
         'window.AudioContext=P;if(window.webkitAudioContext)window.webkitAudioContext=P;'
         "function u(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}"
         "L.forEach(function(c){if(c.state!=='running'&&c.state!=='closed')c.resume()})}"
         "u();['pointerdown','touchend','click','keydown'].forEach(function(e){addEventListener(e,u,true)})})()</script>")


def testa(s, f):
    """Icona per la schermata iniziale del telefono, se l'app non la dichiara già, e versione delle immagini social."""
    app = f[:-len('/index.html')].removesuffix('/en')
    s = re.sub(r'(mariomele\.github\.io/edu/[\w/-]+\.png)(?:\?v=\d+)?(?=")', lambda m: m[1] + (f'?v={OGV}' if '/og' in m[1] else ''), s)
    h = SUONO
    if app == 'bit/baby':
        tit, des = re.search('<title>(.*?)</title>', s)[1], re.search('name="description" content="(.*?)"', s)[1]
        h += (f'<link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{HOME}bit/apple-touch-icon.png"><meta property="og:type" content="website">'
             f'<meta property="og:title" content="{tit}"><meta property="og:description" content="{des}"><meta property="og:url" content="{HOME}{app}/">'
             f'<meta property="og:image" content="{HOME}bit/og.png?v={OGV}"><meta name="twitter:card" content="summary_large_image">')
    elif 'rel="apple-touch-icon"' not in s:
        h += f'<link rel="apple-touch-icon" href="{HOME}{app}/apple-touch-icon.png">'
        assert (ROOT / app / 'apple-touch-icon.png').exists(), app
    return once(s, '</head>', E(h) + '</head>', f)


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
    lab = 'Back to Mario Mele Edu, all the games' if en else 'Torna a Mario Mele Edu, tutti i giochi'
    by = f'<p class="firma">{"A project by" if en else "Un progetto di"} <a href="https://mariomele.com/" rel="author">Mario Mele</a></p>'

    tasto = f'<a class="edu" href="{home}" aria-label="{lab}" title="{lab}">{EMME}<span>Edu</span></a>'
    s = re.sub(r'<link rel="icon"[^>]*>', f'<link rel="icon" href="{"../" if "/" in f[len(app) + 1:] or app == "bit/baby" else ""}favicon.svg" type="image/svg+xml">', s)

    if app == 'mac':  # ha già il tasto nella sua barra: qui si cambia solo il segno
        s = re.sub(r'(<nav class="bar".*?<a href="\.\./"[^>]*>)<svg.*?</svg>', lambda m: m[1] + EMME_P, s, count=1, flags=re.S)
    if app == 'mathgames':
        s = once(s, '<nav class="bar" aria-label="Percorso"><div class="wrap">', '<nav class="bar" aria-label="Percorso"><div class="wrap">' + E(tasto), f)
    if app == 'mac':  # ha già la sua firma
        return testa(s, f)
    css = CSS
    if app in CANVAS:
        css = STRISCIA
        # la lingua si sceglie dentro il gioco, quindi il link la legge al tocco
        s = once(s, '</body>', E(
            f'<footer class="striscia"><a href="{HOME}" aria-label="Mario Mele Edu, tutti i giochi / all games" '
            f'onclick="this.href=\'{HOME}\'+(lang===\'en\'?\'en/\':\'\')">{EMME_P}Edu</a>'
            '<a href="https://mariomele.com/" rel="author">Mario Mele</a></footer>') + '</body>', f)
    elif app in LOGO:
        mark = LOGO[app]
        i = s.index(mark, s.index('<body'))
        tag = '</div>' if mark.startswith('<div') else '</a>'
        j = s.index(tag, i) + len(tag)
        s = s[:i] + E('<span class="casa-edu">' + tasto) + s[i:j] + E('</span>') + s[j:]
    elif app == 'bit':
        s = once(s, '<div class="brand">', '<div class="brand">' + E(tasto), f)
        # la schermata iniziale copre la pagina: tasto e firma anche lì
        s = once(s, '<div class="sset">', '<div class="sset">' + E(tasto), f)
        s = once(s, '  </div></div></div></div>\n<div class="modal"', '  </div></div>' + E(by) + '</div></div>\n<div class="modal"', f)
    elif app == 'bit/baby':
        s = once(s, '<div class="top">', '<div class="top">' + E(f'<a class="ib" href="{home}" aria-label="{lab}">{EMME}</a>'), f)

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
