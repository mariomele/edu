# Builds edu/index.html (it) and edu/en/index.html (en) from one template.
# Run: python3 tools/home.py   (from the edu folder)
import base64, html, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

# the M of mariomele.com wearing Mario's own glasses: the hero, the favicon and the social image
EMME = 'M 222 792 C186,790 157,782 130,769 C112,760 100,751 85,736 C71,722 65,714 55,698 C27,651 9,575 2,473 C-0,445 0,370 2,340 C11,219 29,150 67,99 C75,88 97,66 109,58 C121,49 141,39 155,35 C181,26 215,22 248,22 C278,23 299,27 323,36 C340,42 363,55 373,64 L 377 67 L 382 62 C392,51 409,40 427,32 C464,17 509,7 560,2 C580,-0 631,0 652,2 C708,8 755,21 783,40 C793,47 809,62 817,72 C841,104 854,147 859,208 C860,215 860,225 861,229 L 861 236 L 864 224 C883,117 938,49 1022,29 C1039,24 1051,23 1073,22 C1109,21 1146,26 1173,37 C1243,63 1289,128 1307,230 C1330,361 1326,523 1297,626 C1278,690 1253,730 1212,757 C1177,781 1135,792 1082,792 C1072,792 1058,792 1052,791 C980,783 926,747 896,686 C872,639 857,574 850,496 C848,470 847,418 848,400 C848,392 848,386 848,386 C847,386 846,391 844,396 C834,435 814,469 793,487 C785,493 772,500 762,503 C710,519 639,497 558,439 C531,421 504,398 485,379 L 474 368 L 474 414 C474,495 467,559 452,616 C434,687 406,731 362,760 C325,784 275,795 222,792 Z'

def occhiali(c=('#178a7a', '#e5532d', '#c9202f', '#17113f'), stanghe=196):
    # rim, lower rim, arms, pupils; centred on 661 300
    lente = lambda x: (f'<circle cx="{x}" cy="300" r="178" fill="#fff" stroke="{c[0]}" stroke-width="62"/>'
                       f'<path d="M{x-144} 404A178 178 0 0 0 {x+144} 404" fill="none" stroke="{c[1]}" stroke-width="62"/><circle class="pup" cx="{x+34}" cy="300" r="80" fill="{c[3]}"/>')
    return (f'<path d="M226 262l{-stanghe} {-stanghe/4.9:.0f}M1096 262l{stanghe} {-stanghe/4.9:.0f}" stroke="{c[2]}" stroke-width="62" stroke-linecap="round"/>'
            f'<path d="M604 270q57-46 114 0" fill="none" stroke="{c[0]}" stroke-width="62"/>' + lente(426) + lente(896))

def emme(fill='#4a3fe0', *occhi):
    return f'<path fill="{fill}" d="{EMME}"/>' + occhiali(*occhi)

def icona(r, m=0):  # m: extra margin, for the icons Android cuts to a circle
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-m} {-m} {1460+2*m} {1460+2*m}"><rect x="{-m}" y="{-m}" width="{1460+2*m}" height="{1460+2*m}" rx="{r}" fill="#f2a900"/><g transform="translate(69 334)">{emme()}</g></svg>'

def cover_lettere(t):
    # ox head -> aleph -> A, the journey in three tiles
    tile = lambda x, c, body: f'<g transform="translate({x} 112)"><rect width="96" height="96" rx="22" fill="#fff7e8" stroke="{c}" stroke-width="5"/>{body}</g>'
    ox = '<path d="M28 38q-14-18 2-26M68 38q14-18-2-26" fill="none" stroke="#7a4a1c" stroke-width="5" stroke-linecap="round"/><path d="M30 34h36l-6 34q-12 10-24 0z" fill="none" stroke="#7a4a1c" stroke-width="5" stroke-linejoin="round"/><circle cx="40" cy="48" r="3" fill="#7a4a1c"/><circle cx="56" cy="48" r="3" fill="#7a4a1c"/>'
    aleph = '<path d="M30 26l40 22M30 70l40-22M58 20v56" fill="none" stroke="#7d3cff" stroke-width="7" stroke-linecap="round"/>'
    a = '<path d="M28 74l20-52 20 52M36 56h24" fill="none" stroke="#2f6fe0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
    arrow = lambda x: f'<path d="M{x} 160h18m-7-7 7 7-7 7" fill="none" stroke="#ffb547" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><defs><radialGradient id="cl" cx=".75" cy=".1" r="1"><stop offset="0" stop-color="#5a3415"/><stop offset=".65" stop-color="#2a170b"/><stop offset="1" stop-color="#140b05"/></radialGradient></defs>'
            '<rect width="400" height="300" fill="url(#cl)"/>'
            f'<text x="32" y="64" font-family="Fredoka" font-weight="700" font-size="20" fill="#ffd36a" letter-spacing="2">{t["lt_kick"]}</text>'
            + tile(24, '#e7a24b', ox) + arrow(128) + tile(152, '#9b6bff', aleph) + arrow(256) + tile(280, '#5b9bff', a)
            + f'<text x="72" y="244" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="15" fill="#f3dcc0">{t["lt_a"]}</text>'
            f'<text x="200" y="244" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="15" fill="#f3dcc0">{t["lt_b"]}</text>'
            f'<text x="328" y="244" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="15" fill="#f3dcc0">{t["lt_c"]}</text></svg>')

def cover_quaderno(t):
    dots = ''.join(f'<circle cx="{60+c*56}" cy="{70+r*56}" r="6" fill="#262838"/>' for r in range(4) for c in range(6))
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><defs><pattern id="cq" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#d6e2f0" stroke-width="1.5"/></pattern></defs>'
            '<rect width="400" height="300" fill="#fbfaf4"/><rect width="400" height="300" fill="url(#cq)"/>'
            '<rect x="116" y="126" width="56" height="56" fill="#dbe5fb"/><rect x="228" y="126" width="56" height="56" fill="#fbe0db"/>'
            '<g fill="none" stroke-linecap="round" stroke-width="8"><path stroke="#2f55b5" d="M116 126h56v56h-56zM116 126V70M172 182h56M60 238h56"/><path stroke="#c23b2a" d="M228 126h56v56h-56zM284 126h56M284 182v56M172 70h56"/></g>'
            + dots + '</svg>')

def cover_bit(t):
    socks = ''.join(f'<path transform="translate({x} {y}) rotate({r})" d="M0 0h14v20l8 6q4 6-2 9l-10-3q-10-4-10-12z" fill="{c}"/>'
                    for x, y, r, c in [(40, 46, 6, '#ffd23f'), (96, 52, -8, '#ff5fa2'), (152, 56, 4, '#7ee0ff'), (208, 54, -6, '#9bff7a'), (262, 48, 8, '#ff8a3d')])
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f8cf0"/><stop offset="1" stop-color="#5b3cc4"/></linearGradient></defs>'
            '<rect width="400" height="300" fill="url(#cb)"/>'
            '<path d="M10 40q150 24 300 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>' + socks +
            '<g transform="translate(258 118)"><path d="M60 0v-22" stroke="#1d1b3a" stroke-width="6"/><circle cx="60" cy="-26" r="9" fill="#ffd23f" stroke="#1d1b3a" stroke-width="4"/>'
            '<rect x="0" y="0" width="120" height="96" rx="26" fill="#eef1ff" stroke="#1d1b3a" stroke-width="6"/><rect x="16" y="16" width="88" height="60" rx="16" fill="#1d1b3a"/>'
            '<circle cx="42" cy="40" r="9" fill="#5ff0ff"/><circle cx="78" cy="40" r="9" fill="#5ff0ff"/><path d="M44 60q16 10 32 0" fill="none" stroke="#5ff0ff" stroke-width="5" stroke-linecap="round"/>'
            '<rect x="8" y="104" width="104" height="70" rx="20" fill="#ff5a4e" stroke="#1d1b3a" stroke-width="6"/></g>'
            f'<text x="32" y="192" font-family="Fredoka" font-weight="700" font-size="58" fill="#fff">Bit</text><text x="32" y="246" font-family="Fredoka" font-weight="700" font-size="40" fill="#ffd23f">Do Things</text></svg>')

def cover_cipolla(t):
    q = [('#3aa0ff', 70, 40, t['cp'][1]), ('#2fbf71', 200, 40, t['cp'][0]), ('#ff5a6e', 70, 150, t['cp'][3]), ('#ffae1f', 200, 150, t['cp'][2])]
    cells = ''.join(f'<rect x="{x}" y="{y}" width="130" height="110" fill="{c}"/><text x="{x+65}" y="{y+62}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="#fff">{html.escape(n)}</text>' for c, x, y, n in q)
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><defs><pattern id="cc" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#3d379a"/></pattern><clipPath id="ck"><rect x="70" y="40" width="260" height="220" rx="26"/></clipPath></defs>'
            '<rect width="400" height="300" fill="#2a2470"/><rect width="400" height="300" fill="url(#cc)"/>'
            '<g transform="rotate(-3 200 150)"><rect x="62" y="32" width="276" height="236" rx="32" fill="#fff"/><g clip-path="url(#ck)">' + cells + '</g>'
            '<path d="M84 150h232M200 252V48" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></svg>')

def cover_nash(t):
    return (ROOT / 'nash/copertina.svg').read_text()  # la scrive tools/nash_og.py

def cover_ariely(t):
    return (ROOT / 'ariely/copertina.svg').read_text()  # la scrive tools/ariely_og.py

def cover_bias(t):
    # the head as a house, all ten rooms lit, with Zip and Ponder outside (drawn by CASA in bias/gioco.js)
    return '<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#1fb2cc"/><path d="M0 0H168L110 300H0Z" fill="#ff7a2b"/><g transform="translate(62 36) scale(.455)"><defs><clipPath id="bias-cr"><path d="M330 20C150 10 70 120 74 250C76 290 56 312 22 366C8 390 20 402 66 410C60 440 64 452 74 460C64 472 68 484 80 492C68 548 96 566 200 556L212 720H500C484 640 516 590 556 520C640 330 560 36 330 20Z" transform="translate(19 14) scale(.94)"/></clipPath></defs><g transform="translate(400 -84) scale(.92) rotate(12 100 100)"><g><path fill="#fff4e0" stroke="#fff4e0" stroke-width="20" stroke-linejoin="round" stroke-linecap="round" d="M26 198Q18 118 50 78 64 22 102 22t52 56q32 40 24 120ZM44 118q-24 26 10 48M160 118q24 26-10 48"/><path fill="#1fb2cc" d="M26 198Q18 118 50 78 64 22 102 22t52 56q32 40 24 120Z"/><path fill="none" stroke="#0f8ca6" stroke-width="20" stroke-linecap="round" d="M44 118q-24 26 10 48M160 118q24 26-10 48"/><path fill="#fffdf8" d="M102 44q-44 0-46 40 2 42 46 42t46-42q-2-40-46-40Z"/><path fill="#34102c" d="M60 82q4-20 30-10 4 18-12 26-16 0-18-16ZM144 82q-4-20-30-10-4 18 12 26 16 0 18-16Z"/><circle fill="#fffdf8" cx="78" cy="83" r="9"/><circle fill="#fffdf8" cx="126" cy="83" r="9"/><g><circle fill="#34102c" cx="80" cy="84" r="5"/><circle fill="#34102c" cx="128" cy="84" r="5"/></g><ellipse fill="#34102c" cx="102" cy="99" rx="10" ry="7"/><path fill="none" stroke="#34102c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M86 110q16 12 32 0"/><circle fill="#ff9db5" cx="64" cy="106" r="7"/><circle fill="#ff9db5" cx="140" cy="106" r="7"/><path fill="none" stroke="#34102c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M56 158l14 2M56 168l14 4M148 158l-14 2M148 168l-14 4"/></g></g><path fill="#34102c" d="M330 20C150 10 70 120 74 250C76 290 56 312 22 366C8 390 20 402 66 410C60 440 64 452 74 460C64 472 68 484 80 492C68 548 96 566 200 556L212 720H500C484 640 516 590 556 520C640 330 560 36 330 20Z"/><g clip-path="url(#bias-cr)"><g><rect fill="#ffd766" x="160" y="44" width="116" height="126" rx="6"/><rect fill="#f0a93a" x="160" y="136" width="116" height="34"/><g transform="translate(197 58) scale(0.7)"><ellipse fill="#8c6be0" cx="50" cy="49" rx="40" ry="46"/><ellipse fill="#a9e0ff" cx="50" cy="49" rx="31" ry="37"/><path fill="#fffdf8" d="M22 49q28-30 56 0-28 30-56 0Z"/><circle fill="#1fb2cc" cx="50" cy="49" r="14"/><circle fill="#34102c" cx="50" cy="49" r="8"/><circle fill="#fffdf8" cx="54" cy="45" r="3"/></g></g><g><rect fill="#8fd9c6" x="282" y="44" width="116" height="126" rx="6"/><rect fill="#4fae9b" x="282" y="136" width="116" height="34"/><g transform="translate(305 58) scale(0.7)"><path fill="none" stroke="#34102c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M36 24q0-18 14-18t14 18"/><rect fill="#ff7a2b" x="16" y="18" width="68" height="78" rx="24"/><path fill="#d98a1c" d="M16 44q34 16 68 0v10q-34 16-68 0z"/><rect fill="#ffcb3d" x="28" y="60" width="44" height="28" rx="8"/><path fill="none" stroke="#34102c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M28 70h44M50 70v8"/></g></g><g><rect fill="#ffb3c1" x="404" y="44" width="116" height="126" rx="6"/><rect fill="#ec7f96" x="404" y="136" width="116" height="34"/><g transform="translate(403 58) scale(0.7)"><rect fill="#fffdf8" x="8" y="6" width="84" height="82" rx="8"/><rect fill="#a9e0ff" x="17" y="15" width="66" height="64"/><g transform="translate(22 20) scale(.56)"><path fill="#4fae62" d="M4 62l26-14-4 24z"/><path fill="#ff9db5" d="M22 60q2 28 34 28 30 0 32-34 0-26-20-26-16 0-18 18-16 2-28 14Z"/><path fill="#ffcb3d" d="M86 44l14 8-16 6z"/><circle fill="#fffdf8" cx="74" cy="46" r="7"/><circle fill="#34102c" cx="76" cy="46" r="3.5"/><path fill="#4fae62" d="M36 60q18-8 26 6-14 14-26-6ZM62 30l-6-18 12 10 2-18 8 18 10-8-6 20z"/></g><path fill="none" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M50 15v64M17 47h66" opacity=".55"/><rect fill="#ffcb3d" x="3" y="86" width="94" height="10" rx="5"/></g></g><g><rect fill="#c5b2ff" x="94" y="176" width="118" height="124" rx="6"/><rect fill="#9478e6" x="94" y="266" width="118" height="34"/><g transform="translate(122 190) scale(0.7)"><path fill="#fffdf8" d="M14 98V42q0-38 36-38t36 38v56z"/><path fill="#4fae62" d="M22 98V44q0-32 28-32t28 32v54z"/><circle fill="#ffcb3d" cx="68" cy="60" r="5"/><circle fill="#fffdf8" cx="50" cy="38" r="9"/><circle fill="#34102c" cx="50" cy="38" r="4"/></g></g><g><rect fill="#b5e58c" x="218" y="176" width="118" height="124" rx="6"/><rect fill="#76bb55" x="218" y="266" width="118" height="34"/><g transform="translate(242 190) scale(0.7)"><ellipse fill="#a9e0ff" cx="50" cy="82" rx="48" ry="15"/><ellipse fill="#fffdf8" cx="50" cy="82" rx="30" ry="9"/><ellipse fill="#ff7a2b" cx="50" cy="82" rx="16" ry="5"/><g transform="translate(14 4) scale(.74)"><path fill="#ffcb3d" d="M10 58q4 32 42 32 40 0 42-38 2-26-18-26-18 0-18 20-28 4-48 12Z"/><path fill="#ff7a2b" d="M88 36l12 6-14 7z"/><circle fill="#34102c" cx="78" cy="38" r="4"/><path fill="#d98a1c" d="M30 62q14-12 28 2-10 16-28-2Z"/></g></g></g><g><rect fill="#ffb071" x="342" y="176" width="118" height="124" rx="6"/><rect fill="#ee7f37" x="342" y="266" width="118" height="34"/><g transform="translate(366 190) scale(0.7)"><path fill="none" stroke="#34102c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M50 60L32 96M50 60l18 36"/><circle fill="#fffdf8" cx="50" cy="48" r="44"/><g><path fill="#ff7a2b" d="M50 48V10a38 38 0 0 1 33 19z"/><path fill="#1fb2cc" d="M50 48l33 19a38 38 0 0 1-33 19z"/><path fill="#ff9db5" d="M50 48L17 67a38 38 0 0 1 0-38z"/></g><circle fill="#34102c" cx="50" cy="48" r="6"/><path fill="#ffcb3d" d="M50 14L42 0h16z"/></g></g><g><rect fill="#8ccbff" x="466" y="176" width="118" height="124" rx="6"/><rect fill="#4f9fe0" x="466" y="266" width="118" height="34"/><g transform="translate(484 190) scale(0.7)"><circle fill="#d98a1c" cx="54" cy="53" r="43"/><circle fill="#ffcb3d" cx="48" cy="49" r="43"/><circle fill="none" stroke="#d98a1c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" cx="48" cy="49" r="32"/><path fill="#34102c" d="M48 25l7 16 17 2-13 12 4 17-15-9-15 9 4-17-13-12 17-2Z"/></g></g><g><rect fill="#ffe39a" x="100" y="306" width="155" height="124" rx="6"/><rect fill="#e8b04e" x="100" y="396" width="155" height="34"/><g transform="translate(142.5 320) scale(0.7)"><path fill="none" stroke="#ff9db5" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M70 42q26 0 22 22t-26 18"/><path fill="#ff9db5" d="M14 32h58v46q0 16-16 16H30q-16 0-16-16Z"/><path fill="#fffdf8" d="M26 52q8-10 17 2 9-12 17-2 4 12-17 26-21-14-17-26Z"/><path fill="none" stroke="#34102c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M30 24q-6-8 0-16M46 24q-6-8 0-16M62 24q-6-8 0-16"/></g></g><g><rect fill="#f5a1c9" x="261" y="306" width="155" height="124" rx="6"/><rect fill="#d56ba2" x="261" y="396" width="155" height="34"/><g transform="translate(303.5 320) scale(0.7)"><path fill="none" stroke="#34102c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M50 22L32 4M50 22L70 2"/><rect fill="#8c6be0" x="4" y="20" width="92" height="66" rx="14"/><rect fill="#a9e0ff" x="13" y="29" width="58" height="48" rx="8"/><path fill="#fffdf8" d="M20 66h44v6H20zM22 36h20v20H22zM48 38h16v5H48zM48 49h12v5H48z"/><circle fill="#ffcb3d" cx="84" cy="40" r="6"/><circle fill="#ff7a2b" cx="84" cy="58" r="6"/><path fill="none" stroke="#34102c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M26 86l-6 10M74 86l6 10"/></g></g><g><rect fill="#a5ecee" x="422" y="306" width="155" height="124" rx="6"/><rect fill="#4fc3cf" x="422" y="396" width="155" height="34"/><g transform="translate(460.5 320) scale(0.7)"><path fill="none" stroke="#34102c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M84 46V20q0-12-12-12T60 18"/><path fill="#a9e0ff" d="M10 48q10-14 22-4 10-12 22-2 12-10 34 6z"/><path fill="#fffdf8" d="M4 46h92v8q0 32-30 32H34Q4 86 4 54Z"/><path fill="#ffcb3d" d="M24 84h12l-4 12h-8zM64 84h12v12h-8z"/><path fill="none" stroke="#1fb2cc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M36 14v20M27 19l18 10M45 19L27 29"/></g></g><g><rect fill="#3b2a80" x="214" y="436" width="334" height="106" rx="6"/><rect fill="#241757" x="214" y="508" width="334" height="34"/><g transform="translate(234 444) scale(0.86)"><path fill="#ffcb3d" d="M62 6a40 40 0 1 0 30 60A34 34 0 0 1 62 6Z"/><path fill="#fffdf8" d="M78 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g></g></g><g transform="translate(-66 92) scale(.8) rotate(-8 100 100)"><g><path fill="#fff4e0" stroke="#fff4e0" stroke-width="20" stroke-linejoin="round" stroke-linecap="round" d="M104 6l18 34 36-22-6 42 42 4-30 30 34 24-42 8 12 42-40-18-18 36-20-34-38 22 6-42L14 124l34-24L20 70l42-4-8-40 36 18Z"/><path fill="none" stroke="#34102c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M78 160l-14 26h-18M122 160l10 24h18M166 112l26-18M34 114L8 100"/><path fill="#ff7a2b" d="M104 6l18 34 36-22-6 42 42 4-30 30 34 24-42 8 12 42-40-18-18 36-20-34-38 22 6-42L14 124l34-24L20 70l42-4-8-40 36 18Z"/><circle fill="#ff9db5" cx="58" cy="112" r="10"/><circle fill="#ff9db5" cx="148" cy="108" r="10"/><circle fill="#fffdf8" cx="80" cy="84" r="20"/><circle fill="#fffdf8" cx="124" cy="82" r="23"/><g><circle fill="#34102c" cx="86" cy="84" r="9"/><circle fill="#34102c" cx="132" cy="82" r="10"/><circle fill="#fffdf8" cx="89" cy="80" r="3"/><circle fill="#fffdf8" cx="136" cy="78" r="3.5"/></g><path fill="#34102c" d="M72 114q32 12 64-4-4 34-32 34-26 0-32-30Z"/><path fill="#ff9db5" d="M88 138q14-12 34-4-8 10-18 10-10 0-16-6Z"/></g></g></g></svg>'

def cover_parole(t):
    # the town of crooked letter-houses, with Cocorito the parrot on the hill
    casa = lambda x, y, c, l, i: (f'<g transform="translate({x} {y}) rotate({(-9, 7, -5, 9, -8, 6, 8)[i % 7]})"><path d="{("M-26-26L0-52 26-26z", "M-26-26Q0-56 26-26z", "M-26-26v-18l13 9v-9l13 9v-9l13 9v-9l13 18z")[i % 3]}" fill="#1f1a5e"/>'
                                  f'<rect x="-21" y="-27" width="42" height="58" rx="4" fill="{c}"/><text y="10" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="#1f1a5e">{l}</text><path d="M-6 31V22q6-9 12 0v9z" fill="#1f1a5e"/></g>')
    riga = lambda w, y, n: ''.join(casa(200 + (i - (len(w) - 1) / 2) * 52, y, ('#ff7a59', '#6ec6ff', '#ff9ecb', '#3ddc97')[(i + n) // 3], l, i + n) for i, l in enumerate(w))
    a, b = t['pw']
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#ffd23f"/><path d="M0 170Q200 100 400 170V300H0z" fill="#c4e86b"/><path d="M0 285Q200 205 400 285V300H0z" fill="#86c93f"/>'
            '<g transform="translate(292 2) scale(.68)"><path d="M38 96q-14 18-10 32l16-12 8 14 8-28z" fill="#ff7a59"/><path d="M26 62q0-46 38-46t38 44q0 46-40 48Q26 108 26 62z" fill="#17a566"/><path d="M34 74q-20 4-22 28 22 8 38-14z" fill="#0f7a4f"/>'
            '<path d="M52 46q-4-18 18-22 24 0 28 24 0 22-22 26-20-2-24-28z" fill="#fff8e6"/><circle cx="68" cy="46" r="6" fill="#1f1a5e"/><circle cx="88" cy="46" r="6" fill="#1f1a5e"/><path d="M72 58q10-8 20 0l-9 14z" fill="#ff8a00"/></g>'
            + riga(a, 146, 0) + riga(b, 244, len(a)) + '</svg>')

def cover_troll(t):
    # three sticker trolls above the Scarecrow's comment
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#cde564"/><g transform="translate(14 58) scale(0.85) rotate(-8 100 100)"><g stroke="#fffefb" stroke-width="19" stroke-linejoin="round" stroke-linecap="round" fill="#fffefb"><path fill="#fffefb" d="M48 56L34 16l38 18ZM152 52l16-38-38 18Z"/><path fill="#fffefb" d="M28 110C22 52 62 24 102 25c46 2 74 36 70 88-3 42-32 62-72 62s-68-22-72-65Z"/><circle fill="#fffefb" cx="70" cy="78" r="15"/><circle fill="#fffefb"  cx="73" cy="81" r="7.199999999999999"/><path d="M116 82q16-18 32 0"/><path fill="#fffefb" d="M54 108q48 20 94 0-2 38-46 38t-48-38Z"/><path fill="#fffefb" d="M82 120q20 8 42 0v48q-2 22-21 22t-21-22Z"/><path d="M103 132v32"/></g><g stroke="#1f1d18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="#a01f55" d="M48 56L34 16l38 18ZM152 52l16-38-38 18Z"/><path fill="#c8296a" d="M28 110C22 52 62 24 102 25c46 2 74 36 70 88-3 42-32 62-72 62s-68-22-72-65Z"/><circle fill="#fffefb" cx="70" cy="78" r="15"/><circle fill="#1f1d18" stroke="none" cx="73" cy="81" r="7.199999999999999"/><path d="M116 82q16-18 32 0"/><path fill="#1f1d18" d="M54 108q48 20 94 0-2 38-46 38t-48-38Z"/><path fill="#cde564" d="M82 120q20 8 42 0v48q-2 22-21 22t-21-22Z"/><path d="M103 132v32"/></g></g><g transform="translate(218 64) scale(0.85) rotate(6 100 100)"><g stroke="#fffefb" stroke-width="19" stroke-linejoin="round" stroke-linecap="round" fill="#fffefb"><path fill="#fffefb" d="M144 54l18 4-4 16 18 8-8 16 18 12-10 14"/><path fill="#fffefb" d="M16 128c0-22 20-28 42-30l22-2c0-40 14-58 38-58 18 0 24 10 26 22 26 8 38 32 38 62 0 36-20 54-56 54H48c-20 0-32-14-32-26Z"/><path fill="#fffefb" d="M34 134l9 18 9-17ZM60 138l9 18 9-18ZM86 136l9 16 9-20Z"/><path d="M18 130q54 18 104-8"/><circle fill="#fffefb"  cx="32" cy="114" r="5"/><circle fill="#fffefb" cx="114" cy="70" r="16"/><circle fill="#fffefb"  cx="111" cy="73" r="7.68"/><path fill="#fffefb" d="M106 94q-18 26 0 32 18-6 0-32Z"/><path fill="#fffefb" d="M134 100q-12 18 0 22 12-4 0-22Z"/></g><g stroke="#1f1d18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="#a9c94a" d="M144 54l18 4-4 16 18 8-8 16 18 12-10 14"/><path fill="#cde564" d="M16 128c0-22 20-28 42-30l22-2c0-40 14-58 38-58 18 0 24 10 26 22 26 8 38 32 38 62 0 36-20 54-56 54H48c-20 0-32-14-32-26Z"/><path fill="#fffefb" d="M34 134l9 18 9-17ZM60 138l9 18 9-18ZM86 136l9 16 9-20Z"/><path d="M18 130q54 18 104-8"/><circle fill="#1f1d18" stroke="none" cx="32" cy="114" r="5"/><circle fill="#fffefb" cx="114" cy="70" r="16"/><circle fill="#1f1d18" stroke="none" cx="111" cy="73" r="7.68"/><path fill="#fffefb" d="M106 94q-18 26 0 32 18-6 0-32Z"/><path fill="#fffefb" d="M134 100q-12 18 0 22 12-4 0-22Z"/></g></g><g transform="translate(92 2) scale(1.08) rotate(0 100 100)"><g stroke="#fffefb" stroke-width="19" stroke-linejoin="round" stroke-linecap="round" fill="#fffefb"><path fill="#fffefb" d="M92 150h16v42H92Z"/><path d="M20 118L6 108M18 130H2M20 142L6 152M180 118l14-10M182 130h16M180 142l14 10"/><path fill="#fffefb" d="M20 112h160v36h-38v36H58v-36H20Z"/><path fill="#fffefb" d="M110 150h22v22h-22Z"/><path fill="#fffefb" d="M62 72l-18 28 18-4-4 22 22-16M138 72l18 28-18-4 4 22-22-16"/><circle fill="#fffefb" cx="100" cy="82" r="42"/><path fill="#fffefb" d="M22 60q78-30 156 0-78 26-156 0Z"/><path fill="#fffefb" d="M62 52L80 14q22-12 40 0l18 38q-38 14-76 0Z"/><path fill="#fffefb" d="M62 50l6-14q32 12 64 0l6 14q-38 14-76 0Z"/><circle fill="#fffefb" cx="83" cy="86" r="9"/><circle fill="#fffefb"  cx="84" cy="87" r="4.32"/><circle fill="#fffefb" cx="117" cy="86" r="9"/><circle fill="#fffefb"  cx="118" cy="87" r="4.32"/><path fill="#fffefb" d="M100 92l7 11H93Z"/><path d="M76 106q24 16 48 0M88 106v11M112 106v11"/><path fill="#fffefb"  d="M66 98h10v7H66ZM124 98h10v7h-10Z"/></g><g stroke="#1f1d18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="#1f1d18" d="M92 150h16v42H92Z"/><path d="M20 118L6 108M18 130H2M20 142L6 152M180 118l14-10M182 130h16M180 142l14 10"/><path fill="#c8296a" d="M20 112h160v36h-38v36H58v-36H20Z"/><path fill="#cde564" d="M110 150h22v22h-22Z"/><path fill="#a9c94a" d="M62 72l-18 28 18-4-4 22 22-16M138 72l18 28-18-4 4 22-22-16"/><circle fill="#eacb9a" cx="100" cy="82" r="42"/><path fill="#cde564" d="M22 60q78-30 156 0-78 26-156 0Z"/><path fill="#cde564" d="M62 52L80 14q22-12 40 0l18 38q-38 14-76 0Z"/><path fill="#c8296a" d="M62 50l6-14q32 12 64 0l6 14q-38 14-76 0Z"/><circle fill="#fffefb" cx="83" cy="86" r="9"/><circle fill="#1f1d18" stroke="none" cx="84" cy="87" r="4.32"/><circle fill="#fffefb" cx="117" cy="86" r="9"/><circle fill="#1f1d18" stroke="none" cx="118" cy="87" r="4.32"/><path fill="#c8296a" d="M100 92l7 11H93Z"/><path d="M76 106q24 16 48 0M88 106v11M112 106v11"/><path fill="#c8296a" stroke="none" d="M66 98h10v7H66ZM124 98h10v7h-10Z"/></g></g>'
            '<rect x="45" y="217" width="318" height="60" rx="18" fill="#1f1d18"/><rect x="40" y="211" width="318" height="60" rx="18" fill="#c8296a"/>'
            f'<text x="199" y="249" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#fffefb">{html.escape(t["tr"])}</text></svg>')


def cover_candor(t):
    # a pear face being watched, a sound line under it and corner marks
    bars = ''.join(f'<rect x="{40+i*12}" y="{252-h/2:.0f}" width="6" height="{h}" rx="3" fill="#2b59c3"/>' for i, h in enumerate([10,22,34,18,40,28,12,8,26,44,30,16,10,20,36,24,14,30,42,22,12,8,18,28,16,10]))
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#f4eedf"/>'
            '<rect x="118" y="34" width="164" height="164" rx="48" fill="#f7d21a" stroke="#c9a000" stroke-width="6"/>'
            '<circle cx="172" cy="100" r="13" fill="#12161c"/><circle cx="228" cy="100" r="13" fill="#12161c"/>'
            '<path d="M164 140c20 18 52 18 72 0" stroke="#12161c" stroke-width="11" fill="none" stroke-linecap="round"/>'
            '<path d="M100 54v-20h20M300 54v-20h-20M100 178v20h20M300 178v20h-20" stroke="#12161c" stroke-width="5" fill="none"/>'
            + bars +
            "</svg>")

def cover_elementi(t):
    # a corner of the periodic table at night: coloured tiles with eyes, hydrogen smiling
    tiles = [(0,0,'#3cc7f5','H'),(1,1,'#ff6b5a','Li'),(2,1,'#ffa94d','Be'),(3,2,'#ffd84d','Fe'),(4,2,'#ffd84d','Cu'),(5,1,'#3cc7f5','O'),(6,1,'#5d86ff','F'),(7,0,'#a17dff','He'),(7,1,'#a17dff','Ne'),(5,2,'#b5e35a','Al'),(6,2,'#35d6a6','Si'),(1,2,'#ff6b5a','Na'),(2,2,'#ffa94d','Mg'),(0,3,'#ff74c4','La'),(1,3,'#e9a6ff','U')]
    g = ''
    for c, r, col, sym in tiles:
        x, y = 28 + c*44, 40 + r*58
        g += (f'<g transform="translate({x} {y})"><rect width="40" height="52" rx="9" fill="{col}"/>'
              '<ellipse cx="13" cy="16" rx="4" ry="5" fill="#fff"/><ellipse cx="27" cy="16" rx="4" ry="5" fill="#fff"/><circle cx="14" cy="17" r="2.2" fill="#16122e"/><circle cx="28" cy="17" r="2.2" fill="#16122e"/>'
              f'<text x="20" y="44" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#16122e">{sym}</text></g>')
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#15112f"/>' + g +
            '<g transform="translate(306 248)" fill="none" stroke-width="5"><ellipse rx="44" ry="15" stroke="#3cc7f5"/><ellipse rx="44" ry="15" stroke="#ff74c4" transform="rotate(60)"/><ellipse rx="44" ry="15" stroke="#ffd84d" transform="rotate(-60)"/></g>'
            '<circle cx="306" cy="248" r="10" fill="#ff6b5a"/></svg>')

def cover_particelle(t):
    # the particle zoo: photon as the sun, Higgs on the snowy mountain, top, gluon, strange and muon on the hills
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#ff5d73"/><circle cx="292" cy="104" r="112" fill="#ff7b5c"/><circle cx="292" cy="104" r="76" fill="#ff9d4a"/>'
            '<path d="M170 240L276 48l48 66 22-24 90 150z" fill="#5b2ab5"/><path d="M276 48l48 66-24-8-12-14-14 18-11-18-18 7z" fill="#fff"/>'
            '<path d="M0 168q70-46 160-6t240 4v134H0z" fill="#1cc8ba"/><path d="M0 222q110-40 220-12t180-6v96H0z" fill="#10a79b"/>'
            '<g transform="translate(74 74) scale(0.5)"><clipPath id="k93"><path d="M76.0 0.0L50.2 13.5L65.8 38.0L36.8 36.8L38.0 65.8L13.5 50.2L0.0 76.0L-13.5 50.2L-38.0 65.8L-36.8 36.8L-65.8 38.0L-50.2 13.5L-76.0 0.0L-50.2 -13.5L-65.8 -38.0L-36.8 -36.8L-38.0 -65.8L-13.5 -50.2L-0.0 -76.0L13.5 -50.2L38.0 -65.8L36.8 -36.8L65.8 -38.0L50.2 -13.5Z"/></clipPath><path d="M76.0 0.0L50.2 13.5L65.8 38.0L36.8 36.8L38.0 65.8L13.5 50.2L0.0 76.0L-13.5 50.2L-38.0 65.8L-36.8 36.8L-65.8 38.0L-50.2 13.5L-76.0 0.0L-50.2 -13.5L-65.8 -38.0L-36.8 -36.8L-38.0 -65.8L-13.5 -50.2L-0.0 -76.0L13.5 -50.2L38.0 -65.8L36.8 -36.8L65.8 -38.0L50.2 -13.5Z" fill="#ffb300"/><g clip-path="url(#k93)"><path d="M76.0 0.0L50.2 13.5L65.8 38.0L36.8 36.8L38.0 65.8L13.5 50.2L0.0 76.0L-13.5 50.2L-38.0 65.8L-36.8 36.8L-65.8 38.0L-50.2 13.5L-76.0 0.0L-50.2 -13.5L-65.8 -38.0L-36.8 -36.8L-38.0 -65.8L-13.5 -50.2L-0.0 -76.0L13.5 -50.2L38.0 -65.8L36.8 -36.8L65.8 -38.0L50.2 -13.5Z" fill="#fff4b0" transform="translate(-9 -8)"/></g><path d="M-36 -16h72v8q-2 22 -18 22T2 -8h-4q0 22 -16 22T-36 -8z" fill="#2a1046"/><path d="M-27 -9l8 14M10 -9l8 14" stroke="#fff" stroke-width="3"/><path d="M-12 26q12 12 24 0" fill="none" stroke="#2a1046" stroke-width="4.199999999999999" stroke-linecap="round"/></g>'
            '<g transform="translate(250 158) scale(0.5)"><path d="M-26 56v18h-9M26 56v18h9" fill="none" stroke="#8fb8dc" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><clipPath id="k97"><path d="M0 -66Q14 -78 24 -62Q44 -66 46 -44Q68 -36 60 -12Q76 8 58 24Q62 48 38 50Q24 66 0 56Q-24 66 -38 50Q-62 48 -58 24Q-76 8 -60 -12Q-68 -36 -46 -44Q-44 -66 -24 -62Q-14 -78 0 -66Z"/></clipPath><path d="M0 -66Q14 -78 24 -62Q44 -66 46 -44Q68 -36 60 -12Q76 8 58 24Q62 48 38 50Q24 66 0 56Q-24 66 -38 50Q-62 48 -58 24Q-76 8 -60 -12Q-68 -36 -46 -44Q-44 -66 -24 -62Q-14 -78 0 -66Z" fill="#bcdcf5"/><g clip-path="url(#k97)"><path d="M0 -66Q14 -78 24 -62Q44 -66 46 -44Q68 -36 60 -12Q76 8 58 24Q62 48 38 50Q24 66 0 56Q-24 66 -38 50Q-62 48 -58 24Q-76 8 -60 -12Q-68 -36 -46 -44Q-44 -66 -24 -62Q-14 -78 0 -66Z" fill="#ffffff" transform="translate(-9 -8)"/></g><path d="M-34 -30q34 -22 68 0q10 44 -34 46t-34 -46z" fill="#9fd0f5"/><g class="oc"><ellipse cx="-13.799999999999999" cy="-14" rx="12" ry="13.799999999999999" fill="#fff"/><circle cx="-11.399999999999999" cy="-12.2" r="6.6000000000000005" fill="#2a1046"/><circle cx="-8.759999999999998" cy="-15.44" r="2.16" fill="#fff"/><ellipse cx="13.799999999999999" cy="-14" rx="12" ry="13.799999999999999" fill="#fff"/><circle cx="16.2" cy="-12.2" r="6.6000000000000005" fill="#2a1046"/><circle cx="18.84" cy="-15.44" r="2.16" fill="#fff"/></g><path d="M-11 6h22q-1.1 13.2 -11 13.2t-11 -13.2z" fill="#2a1046"/><path d="M-5.5 15.35q5.5 -5.5 11 0q-5.5 5.5 -11 0z" fill="#ff5d73"/></g>'
            '<g transform="translate(66 168) scale(0.4)"><path d="M-44 10l-26 -16l8 24l-30 -4l34 30z" fill="#ffcb2e" stroke="#2a1046" stroke-width="4" stroke-linejoin="round"/><clipPath id="k88"><path d="M0 -48C32 -48 50 -24 50 4S30 50 0 50S-50 32 -50 4S-32 -48 0 -48Z"/></clipPath><path d="M0 -48C32 -48 50 -24 50 4S30 50 0 50S-50 32 -50 4S-32 -48 0 -48Z" fill="#0a968d"/><g clip-path="url(#k88)"><path d="M0 -48C32 -48 50 -24 50 4S30 50 0 50S-50 32 -50 4S-32 -48 0 -48Z" fill="#19c8b9" transform="translate(-9 -8)"/></g><path d="M-42 -24C-42 -76 42 -76 42 -24Z" fill="#ffcb2e"/><path d="M-8 -64h16v40h-16z" fill="#f0a800"/><path d="M-54 -24h108" stroke="#f0a800" stroke-width="9" stroke-linecap="round"/><g class="oc"><ellipse cx="-14.099999999999998" cy="-2" rx="14" ry="16.099999999999998" fill="#fff"/><circle cx="-11.299999999999997" cy="0.10000000000000009" r="7.700000000000001" fill="#2a1046"/><circle cx="-8.219999999999999" cy="-3.6799999999999997" r="2.52" fill="#fff"/><ellipse cx="18.099999999999998" cy="-2" rx="14" ry="16.099999999999998" fill="#fff"/><circle cx="20.9" cy="0.10000000000000009" r="7.700000000000001" fill="#2a1046"/><circle cx="23.979999999999997" cy="-3.6799999999999997" r="2.52" fill="#fff"/></g><path d="M-8 22h24q-1.2000000000000002 14.399999999999999 -12 14.399999999999999t-12 -14.399999999999999z" fill="#2a1046"/><path d="M-2 32.2q6 -6 12 0q-6 6 -12 0z" fill="#ff5d73"/></g>'
            '<g transform="translate(70 244) scale(0.42)"><path d="M-15 44v18h-9M15 44v18h9" fill="none" stroke="#a32468" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 -44c-6 -30 24 -40 28 -20s-20 16 -14 2" fill="none" stroke="#a32468" stroke-width="7" stroke-linecap="round"/><clipPath id="k82"><path d="M-10 -50C30 -58 44 -30 50 0S34 52 -4 50S-56 34 -50 6S-40 -44 -10 -50Z"/></clipPath><path d="M-10 -50C30 -58 44 -30 50 0S34 52 -4 50S-56 34 -50 6S-40 -44 -10 -50Z" fill="#d93583"/><g clip-path="url(#k82)"><path d="M-10 -50C30 -58 44 -30 50 0S34 52 -4 50S-56 34 -50 6S-40 -44 -10 -50Z" fill="#ff6fb1" transform="translate(-9 -8)"/></g><g class="oc"><ellipse cx="-21.175000000000004" cy="-4" rx="11" ry="12.649999999999999" fill="#fff"/><circle cx="-18.975000000000005" cy="-2.35" r="6.050000000000001" fill="#2a1046"/><circle cx="-16.555000000000003" cy="-5.32" r="1.98" fill="#fff"/><ellipse cx="0" cy="-12.8" rx="11" ry="12.649999999999999" fill="#fff"/><circle cx="2.2" cy="-11.15" r="6.050000000000001" fill="#2a1046"/><circle cx="4.62" cy="-14.120000000000001" r="1.98" fill="#fff"/><ellipse cx="21.175000000000004" cy="-4" rx="11" ry="12.649999999999999" fill="#fff"/><circle cx="23.375000000000004" cy="-2.35" r="6.050000000000001" fill="#2a1046"/><circle cx="25.795000000000005" cy="-5.32" r="1.98" fill="#fff"/></g><ellipse cx="0" cy="24.4" rx="4.199999999999999" ry="5.4" fill="#2a1046"/></g>'
            '<g transform="translate(158 232) scale(0.42)"><ellipse cx="0" cy="66" rx="36" ry="13" fill="none" stroke="#63d471" stroke-width="9"/><ellipse cx="0" cy="51" rx="36" ry="13" fill="none" stroke="#3fa34a" stroke-width="9"/><ellipse cx="0" cy="36" rx="36" ry="13" fill="none" stroke="#63d471" stroke-width="9"/><ellipse cx="0" cy="21" rx="36" ry="13" fill="none" stroke="#3fa34a" stroke-width="9"/><ellipse cx="0" cy="6" rx="36" ry="13" fill="none" stroke="#63d471" stroke-width="9"/><ellipse cx="0" cy="-9" rx="36" ry="13" fill="none" stroke="#3fa34a" stroke-width="9"/><clipPath id="k94"><path d="M0 -66C30 -66 40 -47 38 -30S19 -8 0 -8S-36 -13 -38 -30S-30 -66 0 -66Z"/></clipPath><path d="M0 -66C30 -66 40 -47 38 -30S19 -8 0 -8S-36 -13 -38 -30S-30 -66 0 -66Z" fill="#3fa34a"/><g clip-path="url(#k94)"><path d="M0 -66C30 -66 40 -47 38 -30S19 -8 0 -8S-36 -13 -38 -30S-30 -66 0 -66Z" fill="#63d471" transform="translate(-9 -8)"/></g><g class="oc"><ellipse cx="-13.799999999999999" cy="-40" rx="12" ry="13.799999999999999" fill="#fff"/><circle cx="-11.399999999999999" cy="-38.2" r="6.6000000000000005" fill="#2a1046"/><circle cx="-8.759999999999998" cy="-41.44" r="2.16" fill="#fff"/><ellipse cx="13.799999999999999" cy="-40" rx="12" ry="13.799999999999999" fill="#fff"/><circle cx="16.2" cy="-38.2" r="6.6000000000000005" fill="#2a1046"/><circle cx="18.84" cy="-41.44" r="2.16" fill="#fff"/></g><path d="M-9 -21q9 9 18 0" fill="none" stroke="#2a1046" stroke-width="3.15" stroke-linecap="round"/></g>'
            '<g transform="translate(312 232) scale(0.66)"><path d="M-60 -6C-92 -10 -90 -44 -70 -48M60 -6C92 -10 90 -44 70 -48" fill="none" stroke="#1f4fb0" stroke-width="20" stroke-linecap="round"/><path d="M-32 58v18h-9M32 58v18h9" fill="none" stroke="#173c88" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><clipPath id="k85"><path d="M-64 60C-80 12 -72 -56 -30 -70H30C72 -56 80 12 64 60Q0 78 -64 60Z"/></clipPath><path d="M-64 60C-80 12 -72 -56 -30 -70H30C72 -56 80 12 64 60Q0 78 -64 60Z" fill="#1f4fb0"/><g clip-path="url(#k85)"><path d="M-64 60C-80 12 -72 -56 -30 -70H30C72 -56 80 12 64 60Q0 78 -64 60Z" fill="#3f86f5" transform="translate(-9 -8)"/></g><g class="oc"><ellipse cx="-13.2" cy="-34" rx="11" ry="12.649999999999999" fill="#fff"/><circle cx="-11" cy="-32.35" r="6.050000000000001" fill="#2a1046"/><circle cx="-8.579999999999998" cy="-35.32" r="1.98" fill="#fff"/><ellipse cx="13.2" cy="-34" rx="11" ry="12.649999999999999" fill="#fff"/><circle cx="15.399999999999999" cy="-32.35" r="6.050000000000001" fill="#2a1046"/><circle cx="17.82" cy="-35.32" r="1.98" fill="#fff"/></g><path d="M-26 0h52q-2.6 31.2 -26 31.2t-26 -31.2z" fill="#2a1046"/><path d="M-13 22.099999999999998q13 -13 26 0q-13 13 -26 0z" fill="#ff5d73"/><path d="M-30 -54l22 8M30 -54l-22 8" stroke="#2a1046" stroke-width="7" stroke-linecap="round"/></g>'
            '</svg>')

def cover_babbo(t):
    # Santa's sleigh racing past the moon over snowy roofs, with a speed trail
    stelle = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff"/>' for x, y, r in ((30,30,2),(90,60,1.5),(150,24,2),(210,70,1.5),(372,40,2),(340,120,1.5),(60,120,1.5),(250,30,1.5)))
    case = ''.join(f'<g transform="translate({x} {y})"><path d="M0 22L22 4 44 22z" fill="#8a2a3a"/><rect x="4" y="22" width="36" height="30" fill="{c}"/><rect x="11" y="29" width="10" height="10" fill="#ffcb2e"/><rect x="28" y="6" width="7" height="12" fill="#5a2230"/></g>'
                   for x, y, c in ((24,214,'#5fb0e8'),(96,222,'#e8a33a'),(168,212,'#7bc47f'),(240,224,'#e87fa8'),(312,216,'#5fb0e8')))
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#16204f"/>' + stelle +
            '<circle cx="316" cy="70" r="38" fill="#fff4c9"/><circle cx="332" cy="60" r="34" fill="#16204f"/>'
            '<path d="M-10 170Q110 150 200 160" fill="none" stroke="#ffcb2e" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 16"/>'
            '<path d="M-10 140Q100 120 190 128" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round" stroke-dasharray="30 14"/>'
            '<g transform="translate(200 112) scale(1.6)"><path d="M0 30h70q14 0 16-14" fill="none" stroke="#ffcb2e" stroke-width="5" stroke-linecap="round"/>'
            '<path d="M4 8h60q8 0 8 10v6H4z" fill="#e8343f"/><circle cx="30" cy="-8" r="13" fill="#ffd2b0"/><path d="M18 -12q12-26 30-6z" fill="#e8343f"/><circle cx="48" cy="-18" r="4" fill="#fff"/>'
            '<path d="M19 -4q11 22 22 0z" fill="#fff"/><circle cx="26" cy="-10" r="2" fill="#16204f"/><circle cx="34" cy="-10" r="2" fill="#16204f"/><path d="M-6 -2q10-18 20-4" fill="#8a5a2b"/></g>'
            '<path d="M0 248q100-24 200-8t200-6v66H0z" fill="#eef4ff"/>' + case +
            '<path d="M0 270q120-14 220-2t180-4v36H0z" fill="#fff"/>'
            # the 'V.M. 8' seal, like the old 'forbidden to under-18s' film rating
            '<g transform="translate(52 58) rotate(-10)"><circle r="36" fill="#e8343f" stroke="#fff" stroke-width="5"/><circle r="41" fill="none" stroke="#e8343f" stroke-width="4"/>'
            '<text y="-12" text-anchor="middle" font-family="Chango, Fredoka, sans-serif" font-size="12" fill="#fff">V.M.</text><text y="20" text-anchor="middle" font-family="Chango, Fredoka, sans-serif" font-size="32" fill="#fff">8</text></g></svg>')

def cover_sala(t):
    # scenes cut from the three real games: tools/sala.mjs
    png = base64.b64encode((ROOT / ('mac/copertina.png' if t['lang'] == 'it' else 'mac/copertina-en.png')).read_bytes()).decode()
    return f'<svg viewBox="0 0 400 300" aria-hidden="true"><image width="400" height="300" href="data:image/png;base64,{png}" style="image-rendering:pixelated"/></svg>'

T = { 'it': dict(lang='it', title='Mario Mele Edu · I giochi di Mario Mele', desc='Giochi gratuiti da aprire nel browser, per bambini e adulti curiosi: scienza, trucchi della mente, numeri e robot.',
   url='https://mariomele.github.io/edu/', og='og.png', other='en/', other_lab='English', other_lang='en', base='',
   cap='Si gioca gratis nel browser, senza registrarsi.', h1='I giochi di Mario Mele', scopo='Giochi gratuiti per capire idee di scienza, logica e pensiero critico. Prima si gioca, poi si scopre che cosa c’è dietro.', lead='Un robot che fa calzini, uno zoo di particelle, un’isola dove sbagliano tutti. Scegli e gioca.',
   lt_kick='5000 ANNI IN 3D', lt_a='Egitto', lt_b='Fenici', lt_c='Oggi', cp=['Intelligente', 'Sprovveduto', 'Bandito', 'Stupido'], tr='«Quindi vuoi vietare tutto!»', pw=['PAROLE', 'STORTE'],
   nav='Scaffali', by='Un progetto di',
   S=[('scienza', 'Scienza e storia', ['elementi', 'particelle', 'babbo', 'alphabet']), ('mente', 'Trucchi della mente', ['bias', 'ariely', 'linguaggio', 'troll']),
      ('scelte', 'Numeri e scelte', ['mathgames', 'nash', 'cipolla']), ('macchine', 'Robot e computer', ['bit', 'candor', 'mac'])], it_only='',
   P=[('alphabet/', 'Il viaggio delle lettere', cover_lettere),
      ('mathgames/', 'Giochi matematici', cover_quaderno),
      ('bit/', 'Bit Do Things', cover_bit),
      ('cipolla/', 'Il Gioco di Cipolla', cover_cipolla),
      ('nash/', 'Il Tavolo di Nash', cover_nash),
      ('ariely/', 'L’Isola dei Prevedibili', cover_ariely),
      ('bias/', 'Due in testa', cover_bias),
      ('linguaggio/', 'Parole Storte', cover_parole),
      ('troll/', 'Acchiappatroll', cover_troll),
      ('candor/', 'Candor', cover_candor),
      ('elementi/', 'Il Gioco degli Elementi', cover_elementi),
      ('particelle/', 'Lo zoo delle particelle', cover_particelle),
      ('babbo/', 'Babbo Natale e la fisica', cover_babbo),
      ('mac/', 'Sala Giochi Retrò', cover_sala)]),
 'en': dict(lang='en', title='Mario Mele Edu · Games by Mario Mele', desc='Free games that open in your browser, for kids and curious adults: science, tricks of the mind, numbers and robots.',
   url='https://mariomele.github.io/edu/en/', og='og-en.png', other='../', other_lab='Italiano', other_lang='it', base='../',
   cap='Free to play in your browser, no sign-up.', h1='Games by Mario Mele', scopo='Free games to understand ideas in science, logic and critical thinking. First you play, then you find out what is behind it.', lead='A robot that makes socks, a zoo of particles, an island of mistakes. Pick one and play.',
   lt_kick='5000 YEARS IN 3D', lt_a='Egypt', lt_b='Phoenicia', lt_c='Today', cp=['Clever', 'Helpless', 'Bandit', 'Stupid'], tr='“So you want to ban it all!”', pw=['TWISTED', 'WORDS'],
   nav='Shelves', by='A project by',
   S=[('science', 'Science and history', ['elementi', 'particelle', 'babbo', 'alphabet']), ('mind', 'Tricks of the mind', ['bias', 'ariely', 'linguaggio', 'troll']),
      ('choices', 'Numbers and choices', ['mathgames', 'nash', 'cipolla']), ('machines', 'Robots and computers', ['bit', 'candor', 'mac'])], it_only=' <span class="it-only">(in Italian)</span>',
   P=[('alphabet/en/', 'The Journey of the Letters', cover_lettere),
      ('mathgames/', 'Math games', cover_quaderno),
      ('bit/en/', 'Bit Do Things', cover_bit),
      ('cipolla/en/', "Cipolla's Game", cover_cipolla),
      ('nash/en/', "Nash's Table", cover_nash),
      ('ariely/en/', 'Predictable Island', cover_ariely),
      ('bias/en/', 'In Two Minds', cover_bias),
      ('linguaggio/en/', 'Twisted Words', cover_parole),
      ('troll/en/', 'Troll Catcher', cover_troll),
      ('candor/en/', 'Candor', cover_candor),
      ('elementi/en/', 'The Elements Game', cover_elementi),
      ('particelle/en/', 'The Particle Zoo', cover_particelle),
      ('babbo/en/', 'Santa and Physics', cover_babbo),
      ('mac/?lang=en', 'Retro Game Room', cover_sala)]),
}

# the hero introduces one game at a time, in this order: the first one shows without scripts
INVITI = {'it': dict(gioca='Gioca', altro='Un altro gioco', G=[
   ('bit', 'Un robot ha un solo compito: calzini, biscotti o post. Quanto sei disposto a lasciargli fare?'),
   ('bias', 'Nella tua testa siete in due, e una dorme. Chi sta rispondendo adesso?'),
   ('particelle', 'Quark, gluoni e il bosone di Higgs vivono in uno zoo. Riesci a trovarli tutti e 17?'),
   ('babbo', 'Due miliardi di bambini, una notte, un sacco. Fai tu i conti di Babbo Natale: ce la fa?'),
   ('nash', 'Un polpo in porta studia le tue abitudini: dieci rigori, quanti ne segni?'),
   ('alphabet', 'Scegli una lettera e torna indietro di 5000 anni, fino al disegno da cui è nata.'),
   ('troll', 'Nei commenti si nascondono dei troll. Impara i loro trucchi e catturali, una figurina alla volta.'),
   ('mathgames', 'Sfida un amico o il computer a Hex, Nim e Buco nero. Le regole si spiegano in un minuto.'),
   ('ariely', 'Razio è una calcolatrice con le gambe, sicura che tutti ragionino. Sai prevedere le persone meglio di lui?'),
   ('elementi', 'I 118 elementi hanno gli occhi e ti parlano. Costruisci molecole e fai esplodere una stella.'),
   ('mac', 'Scacchi che combattono, un bar di strani sfidanti e una principessa che rivuole il trono. Da dove cominci?'),
   ('linguaggio', 'In questo paese le case sono lettere storte. Cambia una parola e guarda cento persone cambiare idea.'),
   ('cipolla', 'Un villaggio, sette giorni e un mulino da costruire. Ma chi combina pasticci, e chi ti frega?'),
   ('candor', 'Accendi la fotocamera e rispondi alle domande. Candor prova a indovinare se è vero. Può anche sbagliare!')]),
 'en': dict(gioca='Play', altro='Another game', G=[
   ('bit', 'A robot has one job: socks, cookies or posts. How much are you willing to let it do?'),
   ('bias', 'There are two of you in your head, and one is asleep. Who’s answering right now?'),
   ('particelle', 'Quarks, gluons and the Higgs boson live in a zoo. Can you find all 17?'),
   ('babbo', 'Two billion children, one night, one sack. Do Santa’s sums yourself: can he make it?'),
   ('nash', 'An octopus in goal studies your habits: ten penalties, how many will you score?'),
   ('alphabet', 'Pick a letter and go back 5000 years, to the drawing it was born from.'),
   ('troll', 'Trolls are hiding in the comments. Learn their tricks and catch them, one sticker at a time.'),
   ('mathgames', 'Challenge a friend or the computer to Hex, Nim and Black hole. The rules take a minute.'),
   ('ariely', 'Ratio is a calculator on legs, sure that everyone is rational. Can you predict people better than him?'),
   ('elementi', 'The 118 elements have eyes and talk to you. Build molecules and make a star explode.'),
   ('mac', 'Chess pieces that fight, a bar full of odd opponents and a princess who wants her throne back. Where do you start?'),
   ('linguaggio', 'In this town the houses are crooked letters. Change one word and watch a hundred people change their minds.'),
   ('cipolla', 'A village, seven days and a windmill to build. But who makes a mess, and who is cheating you?'),
   ('candor', 'Turn on your camera and answer the questions. Candor tries to guess if it is true. It can be wrong!')])}

# two descriptions for each game: the hook everyone sees and, behind the button, the one for the parent (subject, then what is learned and why)
TESTI = {'it': dict(grandi='Per i genitori: cosa si impara', allena='I colori dicono che cosa si allena:', colori=('sapere', 'pensare', 'agire'), su='Ogni gioco parte da un’idea vera: un esperimento, una scoperta, un libro. Ogni scheda si chiude con una domanda per parlarne insieme.', G={
   'elementi': ('Costruisci una molecola, accendi una stella e falla esplodere. I 118 elementi ti aspettano, tutti con gli occhi.', 'Chimica e fisica'),
   'particelle': ('Diciassette creature invisibili e quattro giganti che reggono il mondo. Riesci a trovarli tutti?', 'Fisica delle particelle'),
   'babbo': ('Le renne, il sacco, il camino, la velocità della luce: dieci tappe per scoprire che cosa chiede la fisica a Babbo Natale.', 'Fisica: forze, velocità, energia'),
   'alphabet': ('La A era la testa di un bue. E la prima lettera del tuo nome?', 'Storia della scrittura'),
   'bias': ('Nella testa siete in due: uno risponde subito, l’altra dorme. Dieci stanze per scoprire chi decide.', 'Come sbaglia il pensiero'),
   'ariely': ('Dieci creature invisibili fanno sbagliare gli isolani, sempre nello stesso modo. Scovale, e batti il robot che ragiona.', 'Prevedere le scelte'),
   'linguaggio': ('Cambi una parola e cento persone corrono dall’altra parte. Riesci a prevedere quante?', 'Leggere con spirito critico'),
   'troll': ('I troll si nascondono nei commenti. Scopri i loro trucchi, riempi l’album e sfida il Trollone!', 'Discutere bene'),
   'mathgames': ('L’hotel infinito è pieno. C’è posto anche per te? Scoprilo, poi sfida un amico o il computer.', 'Logica e probabilità'),
   'nash': ('Dodici furbacchioni al tavolo verde. Attento: anche loro pensano a che cosa farai tu.', 'Teoria dei giochi'),
   'cipolla': ('C’è chi aiuta, chi frega e chi combina pasticci. Sai riconoscerli prima che rovinino il villaggio?', 'Pensare alle conseguenze'),
   'bit': ('Dai a un robot un solo compito: calzini, biscotti, quello che vuoi. E se poi non si ferma più?', 'Intelligenza artificiale'),
   'candor': ('Candor ti guarda, ti ascolta e dice «sembra vero» o «sembra falso». Ci azzecca? Mettilo alla prova!', 'Non fidarsi troppo delle macchine'),
   'mac': ('Scacchi che si picchiano, dodici strani sfidanti al bar e una principessa che si riprende il trono a colpi di spada.', 'Strategia e vecchi computer')}),
 'en': dict(grandi='For parents: what they learn', allena='Colours show what it trains:', colori=('knowing', 'thinking', 'doing'), su='Every game starts from a real idea: an experiment, a discovery, a book. Each card ends with a question to talk about together.', G={
   'elementi': ('Build a molecule, light a star and make it explode. All 118 elements are waiting, and they all have eyes.', 'Chemistry and physics'),
   'particelle': ('Seventeen invisible creatures and four giants that hold up the world. Can you find them all?', 'Particle physics'),
   'babbo': ('The reindeer, the sack, the chimney, the speed of light: ten stops to find out what physics asks of Santa.', 'Physics: forces, speed, energy'),
   'alphabet': ('The A was once an ox head. What about the first letter of your name?', 'The history of writing'),
   'bias': ('There are two of you in your head: one answers at once, the other is asleep. Ten rooms to find out who decides.', 'How thinking goes wrong'),
   'ariely': ('Ten hidden creatures make the islanders go wrong, always in the same way. Find them, and beat the robot that reasons.', 'Predicting choices'),
   'linguaggio': ('Change one word and a hundred people run to the other side. Can you guess how many?', 'Critical reading'),
   'troll': ('Trolls are hiding in the comments. Spot their tricks, fill the album and face the Megatroll!', 'Arguing well'),
   'mathgames': ('The infinite hotel is full. Is there room for you too? Find out, then challenge a friend or the computer.', 'Logic and probability'),
   'nash': ('Twelve sly players at the green table. Careful: they are wondering what you will do, too.', 'Game theory'),
   'cipolla': ('Some people help, some cheat, some just make a mess. Can you spot them before they ruin the village?', 'Thinking about consequences'),
   'bit': ('Give a robot a single job: socks, cookies, whatever you like. What if it never stops?', 'Artificial intelligence'),
   'candor': ('Candor watches, listens and says “looks true” or “looks false”. Is it right? Put it to the test!', 'Not trusting machines too much'),
   'mac': ('Chess pieces that fight, twelve odd challengers at the bar and a princess who wins back her throne, sword in hand.', 'Strategy and old computers')})}

# the parent's card, read at a glance: three skills as signs, then who plays, how much reading (1-3) and how big the game is.
# FATTI is the same in both languages (troll has the class challenge and the deck to print only in Italian). No ages (the author's choice), only facts that are in the game.
FATTI = {'elementi': ('1', 2, '118', 'scienza memoria causa', 'voce'),
   'particelle': ('1c', 2, '22', 'scienza occhio riflessi', 'voce stampa'),
   'babbo': ('1c', 2, '10', 'scienza numeri causa', 'voce'),
   'alphabet': ('1', 1, '10–15', 'storia scrittura memoria', 'voce'),
   'bias': ('1', 3, '10', 'critico scelte calma', ''),
   'ariely': ('1', 3, '12', 'critico scelte soldi', 'voce'),
   'linguaggio': ('1', 3, '12', 'critico parole memoria', ''),
   'troll': ('1c', 3, '3', 'critico dialogo calma', 'stampa'),
   'mathgames': ('12', 2, '3–20', 'numeri strategia critico', ''),
   'nash': ('1', 2, '12', 'strategia scelte insieme', 'voce'),
   'cipolla': ('1', 2, '3', 'empatia scelte causa', 'voce'),
   'bit': ('1', 2, '½–3', 'tecno strategia numeri', ''),
   'candor': ('12', 1, '3+', 'occhio critico tecno', 'camera'),
   'mac': ('12', 1, '3', 'strategia riflessi storia', '')}
# the colour says the kind of skill: green = knowing, violet = thinking, yellow = doing, alone and with others
SAPERE, AGIRE = 'scienza storia tecno numeri soldi scrittura parole'.split(), 'dialogo empatia insieme calma riflessi'.split()
TRATTI = {'scienza': '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 14h8"/>', 'storia': '<path d="M3 9l9-6 9 6zM5 20h14M7 9v11M12 9v11M17 9v11"/>',
   'tecno': '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>', 'numeri': '<path d="M4 7h6M7 4v6M14 7h6M4.500 14.500l5 5M9.500 14.500l-5 5M14 15h6M14 19h6"/>',
   'soldi': '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500a4.500 4.500 0 1 0 0 7M7 11h6M7 14h5"/>', 'critico': '<circle cx="10.500" cy="10.500" r="7"/><path d="M16 16l5 5M8.500 9a2 2 0 1 1 2.600 2c-.5.2-.6.5-.6 1M10.500 14.200h.01"/>',
   'strategia': '<path d="M6 21V4M6 4h12l-3 4 3 4H6"/>', 'memoria': '<rect x="3" y="7" width="10" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12M8 14h.01"/>', 'scelte': '<path d="M12 21v-7M12 14C12 9 5 10 5 4M12 14c0-5 7-4 7-10M2.500 6.500L5 4l2.500 2.500M16.500 6.500L19 4l2.500 2.500"/>',
   'causa': '<circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="2.500"/><circle cx="19" cy="19" r="2.500"/><path d="M8 11l8.500-5M8 13l8.500 5"/>', 'dialogo': '<path d="M3 4h12v8H8l-3 3v-3H3zM19 9h2v9h-2v3l-3-3h-6v-2"/>', 'empatia': '<path d="M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 14.500 12 20 12 20z"/>',
   'insieme': '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>', 'calma': '<circle cx="12" cy="12" r="9"/><path d="M9.500 8.500v7M14.500 8.500v7"/>', 'riflessi': '<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>', 'occhio': '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
   'scrittura': '<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>', 'parole': '<path d="M4 6h16M4 11h16M4 16h8M14 17l2.500 2.500L21 15"/>',
   'voce': '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6a8 8 0 0 1 0 12"/>', 'stampa': '<path d="M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7z"/>', 'camera': '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
   'uno': '<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8z"/>', 'due': '<circle cx="8" cy="8" r="3.500"/><circle cx="16" cy="8" r="3.500"/><path d="M1.500 20c0-4 2.500-6.500 6.500-6.500s6.500 2.500 6.500 6.500zM17 13.600c3.500.3 5.500 2.700 5.500 6.400h-4"/>', 'classe': '<path d="M2 3h20v10H2z"/><circle cx="5" cy="18.500" r="2.700"/><circle cx="12" cy="18.500" r="2.700"/><circle cx="19" cy="18.500" r="2.700"/>',
   'libro': '<path d="M12 6C10 4 6 4 3 5v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zM12 6v14"/>'}
SCHEDE = {'it': dict(v=('Allena', 'Che cosa si impara', 'Da chiedere dopo', 'Il gioco', 'Fonti'), chi={'1': 'da soli', '12': 'da soli o in due', '1c': 'da soli o in classe'}, l=('si legge poco', 'si legge un po’', 'si legge parecchio'),
   a=dict(scienza='Scienza', storia='Storia', tecno='Tecnologia', numeri='Numeri', soldi='Denaro', critico='Spirito critico', strategia='Strategia', memoria='Memoria', scelte='Scelte', causa='Causa ed effetto', dialogo='Dialogo', empatia='Empatia', insieme='Cooperare', calma='Calma', riflessi='Riflessi', occhio='Osservare', scrittura='Scrittura', parole='Lettura attenta'),
   x=dict(voce='Legge ad alta voce', stampa='Schede da stampare', camera='Fotocamera e microfono: tutto resta sul dispositivo'), G={
   'elementi': ('elementi', 'Si esplora la tavola periodica, poi si segue una mappa di giochi: si cercano gli isotopi, si fa crescere un nucleo, si montano molecole, si accende una stella e si dirige una centrale nucleare per un giorno intero.', 'Che l’acqua, noi e le stelle siamo fatti con gli stessi elementi, e che cosa succede quando si uniscono o si spezzano.', 'Quale elemento ti è rimasto più simpatico? In casa dove lo troviamo?', 'La tavola periodica con tutti i 118 elementi, temperature e anni di scoperta. Dove un valore è una stima, il gioco lo dice.'),
   'particelle': ('tappe', 'Uno zoo di creature invisibili, ognuna con un gioco diverso e una corsa in cui la si guida. Poi, in «Costruisci il mondo», si uniscono i pezzi in sei tappe a tempo, dai quark fino alla pioggia.', 'Di che cosa è fatta la materia, e come si studia ciò che nessuno può vedere.', 'Se la tua mano è fatta di particelle, che cosa le tiene insieme?', 'Il Modello Standard della fisica. Date, luoghi e masse sono veri; le collisioni sono semplificate. Gioco indipendente dal CERN.'),
   'babbo': ('tappe', 'Babbo Natale deve portare i regali a tutti i bambini del mondo in una notte. In dieci tappe si fanno i suoi conti con le regole vere della fisica: il peso del sacco, le renne, la velocità, le frenate, la luce, il camino, i biscotti.', 'Che cosa sono massa, forza, velocità ed energia, perché niente può raggiungere la velocità della luce e quanta energia servirebbe davvero: più di quella atomica.', 'Secondo te Babbo Natale come fa?', 'Bambini sotto i 18 anni: UNICEF 2024 (2,4 miliardi). Velocità del suono e della luce, gravità, relatività ristretta: fisica di base. Energia delle bombe atomiche e del Sole: valori di riferimento. Distanza fra le case: commesso viaggiatore sulle zone abitate (circa 300 m). Stime: 2 bambini per casa, regali da 1 kg, renne di 130 kg che tirano 130 kg.'),
   'alphabet': ('minuti', 'Si sceglie una lettera e la si ridisegna epoca dopo epoca, dalla testa di bue egizia alla nostra A. Poi si decifrano messaggi in fenicio e si confrontano cinque alfabeti.', 'Che l’alfabeto è un’invenzione, passata e cambiata da un popolo all’altro.', 'Se dovessi inventare tu una lettera, da quale oggetto partiresti?', 'Le tavole di Matt Baker (UsefulCharts) e altre, elencate nel gioco in «Note e fonti». Alcune origini sono ancora discusse.'),
   'bias': ('stanze', 'La testa è una casa con dieci stanze, una per ogni ora del giorno e per ogni esperimento di Kahneman. Si gioca la prova, si scopre chi ha risposto, Lampo il veloce o Flemma la lenta, e la stanza si accende.', 'Quando fidarsi dell’istinto e quando fermarsi a pensare. La mente prende scorciatoie e sbaglia in modi prevedibili: conoscerli aiuta.', 'L’ultima volta che hai detto «ci metto cinque minuti», quanto ci hai messo davvero?', '«Pensieri lenti e veloci» di Daniel Kahneman (2011) e gli studi originali con Amos Tversky e altri, elencati nel quaderno del gioco.'),
   'ariely': ('tappe', 'Su ogni tappa dell’isola si prova un vero esperimento, poi si scommette contro Razio su che cosa hanno fatto gli altri. Alla fine esce la creatura nascosta, con il suo nome vero e la contromossa.', 'Perché prezzi, regali, premi e aspettative ci fanno scegliere in modi strani, ma prevedibili.', 'Quale creatura hai incontrato oggi, fuori dal gioco?', 'Dan Ariely, «Prevedibilmente irrazionale» (2008), e gli articoli originali. Ogni scheda dice anche i dubbi; una tappa racconta i dati falsi scoperti nel 2021.'),
   'linguaggio': ('case', 'Un paese di dodici case storte, una prova in ogni casa. In molte si cambia una parola in una frase, si prevede quanti cambieranno idea e cento omini si spostano secondo i numeri degli esperimenti.', 'Che le parole cambiano quello che ricordiamo, immaginiamo e scegliamo, e come accorgersi di quella che spinge.', 'Prendiamo un titolo di oggi: quale parola spinge? E con quale altra si poteva scrivere?', 'Gli studi di Elizabeth Loftus, Robert Cialdini e Lera Boroditsky e le idee di George Lakoff, citati nel gioco. Dove le conferme sono deboli, è scritto.'),
   'troll': ('livelli', 'Si leggono commenti come quelli dei social e si tocca il pezzo col trucco. Ogni troll smascherato diventa una figurina. C’è anche un percorso per i più grandi, con casi e album suoi.', 'A riconoscere diciannove ragionamenti che sembrano giusti e non lo sono, e a rispondere con calma.', 'L’ultima volta che abbiamo litigato, qualcuno ha usato uno di questi trucchi? Anch’io?', 'Le fallacie classiche della logica, con i loro nomi veri: ad personam, fantoccio, falso dilemma. Messaggi e personaggi sono inventati.'),
   'mathgames': ('minuti', 'Tredici giochi di strategia, contro un amico o il computer, e sei enigmi da soli: ninfee che raddoppiano, grafici bugiardi, un hotel infinito.', 'A pensare alla mossa dopo, e a non fidarsi sempre dell’intuito quando ci sono di mezzo i numeri.', 'Un hotel infinito è tutto pieno. Come fai a trovare posto per me?', 'Problemi classici della matematica, come l’hotel di David Hilbert (1924) e le stime di Enrico Fermi. Ogni gioco spiega la sua idea.'),
   'nash': ('partite', 'Si sfidano dodici animali in partite brevi: rigori a un polpo che impara le tue abitudini, gemme da dividere con un leone, un robot da programmare per un torneo. Ogni animale battuto svela un’idea.', 'Che la scelta migliore dipende anche dagli altri e che, con chi si incontra di nuovo, collaborare conviene.', 'Se puoi imbrogliare una volta sola o giocare insieme tante volte, che cosa scegli?', 'John von Neumann (1928), John Nash e il dilemma del prigioniero (1950), il torneo di Robert Axelrod (1980).'),
   'cipolla': ('parti', 'Storie buffe da giudicare, uno specchio che chiede «tu che cosa faresti?» e un villaggio da guidare per sette giorni: si danno i lavori, si fermano i guai e si scopre chi è chi.', 'A guardare ogni azione con due domande: chi la fa ci guadagna o ci perde? E gli altri?', 'Oggi hai fatto qualcosa che è andata bene sia a te sia a qualcun altro?', 'Carlo M. Cipolla, «Le leggi fondamentali della stupidità umana» (1976), in «Allegro ma non troppo». Le storie sono inventate.'),
   'bit': ('ore', 'Un robot fa calzini. Si decidono prezzi e scorte, lui diventa sempre più bravo e può arrivare fino allo spazio. Chi gli dice basta?', 'Che una macchina bravissima può fare danni senza essere cattiva: basta un obiettivo sbagliato.', 'Se avessi un robot che ubbidisce alla lettera, che cosa non gli chiederesti mai?', 'Il «massimizzatore di graffette» di Nick Bostrom (2003) e il gioco «Universal Paperclips» di Frank Lantz (2017).'),
   'candor': ('domande', 'Tre domande facili, poi quelle difficili. La fotocamera misura quanto cambiano viso, voce e parole, poi Candor dice la sua: «sembra vero» o «sembra falso».', 'Che un’ipotesi non è una prova: la macchina vede che qualcosa cambia, non perché, e può sbagliare.', 'Da che cosa capisci se sono nervoso o se sto dicendo una bugia? Ci scommetteresti?', 'Gli studi di Bond e DePaulo (2006): le persone scoprono le bugie il 54% delle volte, quasi come tirare una moneta.'),
   'mac': ('giochi', 'Scacchi che si animano a ogni cattura, air hockey contro dodici strani clienti di un bar e nove livelli con la principessa Shahrzad, tra trappole e duelli nell’antica Persia. In bianco e nero o a colori.', 'A prevedere le mosse negli scacchi, com’erano i giochi di fine anni ’80 e qualche nome e leggenda della Persia.', 'Ti piace di più in bianco e nero o a colori? Perché?', 'Gli scacchi seguono le regole vere. Luoghi e leggende vengono dalla Persia e dallo «Shahnameh» di Ferdowsi. Disegni e musiche sono originali.')}),
 'en': dict(v=('Trains', 'What they learn', 'Ask them afterwards', 'The game', 'Sources'), chi={'1': 'alone', '12': 'alone or in two', '1c': 'alone or in class'}, l=('a little reading', 'some reading', 'a lot of reading'),
   a=dict(scienza='Science', storia='History', tecno='Technology', numeri='Numbers', soldi='Money', critico='Critical thinking', strategia='Strategy', memoria='Memory', scelte='Choices', causa='Cause and effect', dialogo='Dialogue', empatia='Empathy', insieme='Teamwork', calma='Calm', riflessi='Reflexes', occhio='Observing', scrittura='Writing', parole='Careful reading'),
   x=dict(voce='Reads aloud', stampa='Cards to print', camera='Camera and microphone: it all stays on the device'), G={
   'elementi': ('elements', 'They explore the periodic table, then follow a map of games: they hunt isotopes, grow a nucleus, build molecules, light a star and run a nuclear power plant for a whole day.', 'That water, people and stars are made of the same elements, and what happens when they join or split.', 'Which element did you like most? Where can we find it at home?', 'The periodic table with all 118 elements, temperatures and years of discovery. Where a value is an estimate, the game says so.'),
   'particelle': ('stops', 'A zoo of invisible creatures, each with a different game and a run where they steer it. Then, in “Build the world”, they join the pieces in six stages against the clock, from quarks to rain.', 'What matter is made of, and how we study what nobody can see.', 'If your hand is made of particles, what holds them together?', 'The Standard Model of physics. Dates, places and masses are real; the collisions are simplified. Not connected with CERN.'),
   'babbo': ('stops', 'Santa has to bring presents to every child in the world in one night. In ten stops you do his sums with the real rules of physics: the weight of the sack, the reindeer, speed, braking, light, the chimney, the cookies.', 'What mass, force, speed and energy are, why nothing can reach the speed of light, and how much energy it would really take: more than atomic energy.', 'How do you think Santa does it?', 'Children under 18: UNICEF 2024 (2.4 billion). Speed of sound and light, gravity, special relativity: basic physics. Energy of atomic bombs and of the Sun: reference values. Distance between homes: travelling-salesman formula on inhabited land (about 300 m). Estimates: 2 children per home, 1 kg presents, 130 kg reindeer pulling 130 kg.'),
   'alphabet': ('minutes', 'They pick a letter and redraw it age after age, from the Egyptian ox head to our A. Then they decipher messages in Phoenician and compare five alphabets.', 'That the alphabet is an invention, handed on and changed from one people to another.', 'If you had to invent a letter, which object would you start from?', 'The charts by Matt Baker (UsefulCharts) and others, listed at the end of the game. Some origins are still debated.'),
   'bias': ('rooms', 'The head is a house with ten rooms, one for each hour of the day and each Kahneman experiment. You play the test, find out who answered, fast Zip or slow Ponder, and the room lights up.', 'When to trust instinct and when to stop and think. The mind takes shortcuts and goes wrong in predictable ways: knowing them helps.', 'The last time you said “it’ll take five minutes”, how long did it really take?', '“Thinking, Fast and Slow” by Daniel Kahneman (2011) and the original studies with Amos Tversky and others, listed in the game’s notebook.'),
   'ariely': ('stages', 'At each stage of the island they try a real experiment, then bet against Ratio on what other people did. Then the hidden creature comes out, with its real name and a countermove.', 'Why prices, gifts, prizes and expectations make us choose in strange but predictable ways.', 'Which creature did you meet today, outside the game?', 'Dan Ariely, “Predictably Irrational” (2008), and the original papers. Each card also states the doubts; one stage tells the story of the fake data found in 2021.'),
   'linguaggio': ('houses', 'A town of twelve crooked houses, with a challenge in each. In many of them they change one word in a sentence, guess how many people will change their minds, and a hundred little people move by the numbers of the experiments.', 'That words change what we remember, picture and choose, and how to notice the one that pushes.', 'Let’s take a headline from today: which word is pushing? What other word could they have used?', 'Studies by Elizabeth Loftus, Robert Cialdini and Lera Boroditsky and the ideas of George Lakoff, quoted in the game. Where the evidence is weak, it says so.'),
   'troll': ('levels', 'They read comments like those on social media and tap the part with the trick. Every troll they unmask becomes a sticker in the album.', 'How to spot nineteen kinds of reasoning that look right and are not, and how to answer calmly.', 'Last time we argued, did anyone use one of these tricks? Did I?', 'The classic fallacies of logic, with their real names, such as straw man and false dilemma. Messages and characters are made up.'),
   'mathgames': ('minutes', 'Thirteen strategy games, against a friend or the computer, and six puzzles to play alone: doubling lilies, lying charts, an infinite hotel.', 'To think one move ahead, and not to trust intuition every time numbers are involved.', 'An infinite hotel is completely full. How would you find a room for me?', 'Classic maths problems, like David Hilbert’s hotel (1924) and Enrico Fermi’s estimates. Each game explains its idea.'),
   'nash': ('games', 'They face twelve animals in short games: penalties against an octopus who learns their habits, gems to split with a lion, a robot to program for a tournament. Each animal they beat reveals an idea.', 'That the best choice also depends on others and that, with people you meet again, cooperating pays.', 'If you could cheat once or play together many times, which would you choose?', 'John von Neumann (1928), John Nash and the prisoner’s dilemma (1950), Robert Axelrod’s tournament (1980).'),
   'cipolla': ('parts', 'Funny stories to judge, a mirror that asks “what would you do?” and a village to run for seven days: they hand out jobs, stop trouble and find out who is who.', 'To look at any action with two questions: does the person who acts gain or lose? And the others?', 'Did you do anything today that was good both for you and for someone else?', 'Carlo M. Cipolla, “The Basic Laws of Human Stupidity” (1976). The stories are made up.'),
   'bit': ('hours', 'A robot makes socks. They set prices and stocks, it gets better and better and can even reach space. Who tells it to stop?', 'That a brilliant machine can do harm without being evil: the wrong goal is enough.', 'If you had a robot that took every word literally, what would you never ask it?', 'Nick Bostrom’s “paperclip maximiser” (2003) and the game “Universal Paperclips” by Frank Lantz (2017).'),
   'candor': ('questions', 'Three easy questions, then the hard ones. The camera measures how much face, voice and words change, then Candor makes its guess: “looks true” or “looks false”.', 'That a guess is not a proof: the machine sees that something changes, not why, and it can be wrong.', 'How can you tell if I’m nervous or lying? Would you bet on it?', 'The research by Bond and DePaulo (2006): people spot lies 54% of the time, almost like tossing a coin.'),
   'mac': ('games', 'Chess that comes alive at every capture, air hockey against twelve odd customers in a bar, and nine levels with Princess Shahrzad, through traps and duels in ancient Persia. In black and white or in colour.', 'To plan ahead at chess, what games looked like in the late ’80s, and a few names and legends of Persia.', 'Do you like it better in black and white or in colour? Why?', 'The chess follows the real rules. Places and legends come from Persia and Ferdowsi’s “Shahnameh”. Drawings and music are original.')})}

def segno(k, c=''):
    return f'<svg viewBox="0 0 24 24" aria-hidden="true"{f" class={c}" if c else ""}>{TRATTI[k]}</svg>'

def scheda(t, k):
    c = SCHEDE[t['lang']]; v = c['v']; unita, gioco, impara, dopo, fonti = c['G'][k]; chi, n, quanto, abilita, extra = FATTI[k]
    if k == 'troll' and t['lang'] == 'en': chi, extra = '1', ''
    q = '«»' if t['lang'] == 'it' else '“”'
    tipo = lambda a: 'sa' if a in SAPERE else 'st' if a in AGIRE else 'pe'
    allena = ''.join(f'<li class="{tipo(a)}">{segno(a)}{c["a"][a]}</li>' for a in abilita.split())
    gente = ''.join(segno(i, 'si' if x in chi else 'no') for x, i in (('1', 'uno'), ('2', 'due'), ('c', 'classe')))
    libri = ''.join(segno('libro', 'si' if i < n else 'no') for i in range(3))
    piu = ''.join(f'<li>{segno(x)}{c["x"][x]}</li>' for x in extra.split())
    return (f'<p class="tema"><b>{TESTI[t["lang"]]["G"][k][1]}</b></p><ul class="allena" aria-label="{v[0]}">{allena}</ul>'
            f'<div class="dati"><ul><li><span>{gente}</span>{c["chi"][chi]}</li><li><span>{libri}</span>{c["l"][n-1]}</li><li><span class="num">{quanto}</span>{unita}</li></ul>{f"<ul class=piu>{piu}</ul>" if piu else ""}</div>'
            f'<p><b>{v[3]}</b>{gioco}</p><p><b>{v[1]}</b>{impara}</p><p class="dopo"><b>{v[2]}</b>{q[0]}{dopo}{q[1]}</p>'
            f'<p class="fonti">{segno("libro")}<span><b>{v[4]}</b>{fonti}</span></p>')

def scelta(t):
    v = TESTI[t['lang']]
    return (f'<div class="chi-legge"><label><input type="checkbox" role="switch" id="grandi"><span>{v["grandi"]}</span></label><p class="adulto">{v["su"]} <span class="colori">{v["allena"]} <em><i class="sa"></i>{v["colori"][0]}</em> <em><i class="pe"></i>{v["colori"][1]}</em> <em><i class="st"></i>{v["colori"][2]}</em></span></p></div><script>{CHI}</script>\n')

# the choice is remembered; it runs before the shelves are drawn, so nothing flashes
CHI = "{const g=document.getElementById('grandi');try{g.checked=localStorage.eduChi=='grandi'}catch{}g.onchange=()=>{try{localStorage.eduChi=g.checked?'grandi':''}catch{}}}"

# how to put the site on the phone's home screen: button names as in Apple's and Chrome's own help pages
SEGNI = {'share': '<path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/>', 'add': '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>', 'ok': '<path d="M5 12.5l4.5 4.5L19 7.5"/>', 'dots': '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="4"/>', 'globe': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c6 6 6 12 0 18M12 3c-6 6-6 12 0 18"/>', 'down': '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>'}
INSTALLA = {'it': dict(h='Mettila sul telefono', p='Diventa un’icona come le altre app, a tutto schermo. Niente store, niente da pagare. Serve solo la connessione.', pill='Installa l’app', sub='Vale anche per un gioco solo: aprilo e segui gli stessi passi.', btn='Installa adesso',
   L=[('iPhone e iPad', [('globe', 'Apri questa pagina con <b>Safari</b>.'), ('share', 'Tocca <b>Condividi</b>. Se non lo vedi, tocca prima i tre puntini.'), ('add', 'Scorri e tocca <b>Aggiungi alla schermata Home</b>.'), ('ok', 'Lascia acceso <b>Apri come app web</b> e tocca <b>Aggiungi</b>.')]),
      ('Android', [('globe', 'Apri questa pagina con <b>Chrome</b>.'), ('dots', 'Tocca i <b>tre puntini</b> in alto a destra.'), ('add', 'Tocca <b>Aggiungi a schermata Home</b>.'), ('down', 'Tocca <b>Installa</b> e conferma.')])]),
 'en': dict(h='Put it on your phone', p='It becomes an icon like your other apps, full screen. No store, nothing to pay. You only need a connection.', pill='Install the app', sub='It works for a single game too: open it and follow the same steps.', btn='Install now',
   L=[('iPhone and iPad', [('globe', 'Open this page in <b>Safari</b>.'), ('share', 'Tap <b>Share</b>. If you cannot see it, tap the three dots first.'), ('add', 'Scroll and tap <b>Add to Home Screen</b>.'), ('ok', 'Keep <b>Open as Web App</b> on and tap <b>Add</b>.')]),
      ('Android', [('globe', 'Open this page in <b>Chrome</b>.'), ('dots', 'Tap the <b>three dots</b> at the top right.'), ('add', 'Tap <b>Add to home screen</b>.'), ('down', 'Tap <b>Install</b> and confirm.')])])}

# Chrome on Android can install with one tap: the button shows only there
TOCCO = "addEventListener('beforeinstallprompt',e=>{e.preventDefault();const b=document.querySelector('.subito');b.hidden=false;b.onclick=()=>{e.prompt();b.hidden=true}})"

def installa(t):
    v, b = INSTALLA[t['lang']], t['base']
    passi = lambda ps: ''.join(f'<li><svg viewBox="0 0 24 24" aria-hidden="true">{SEGNI[s]}</svg><span>{x}</span></li>' for s, x in ps)
    (ios, a), (andr, c) = v['L']
    return (f'<section class="installa" id="app" aria-labelledby="h-app"><div class="in"><div class="perche"><img src="{b}apple-touch-icon.png" alt="" width="96" height="96" loading="lazy"><div><h2 id="h-app">{v["h"]}</h2><p>{v["p"]}</p></div></div>'
            f'<div><h3>{ios}</h3><ol>{passi(a)}</ol></div><div><h3>{andr}</h3><ol>{passi(c)}</ol><button class="gioca subito" type="button" hidden>{v["btn"]}</button></div><p class="solo">{v["sub"]}</p></div></section>\n')

def manifesto(t):
    b = t['base']
    return json.dumps(dict(name='Mario Mele Edu', short_name='Edu', lang=t['lang'], description=t['desc'], start_url='./', scope=b or './', display='standalone', background_color='#241b63', theme_color='#241b63',
        icons=[dict(src=b + 'icon-192.png', sizes='192x192', type='image/png'), dict(src=b + 'icon-512.png', sizes='512x512', type='image/png'), dict(src=b + 'icon-maskable.png', sizes='512x512', type='image/png', purpose='maskable')]), ensure_ascii=False, indent=1)

# one invitation every 6 s; it waits while you point at it or tab into it, and the button stops it for good
GIRO = """(()=>{const v=document.querySelector('.inviti'),l=[...v.querySelectorAll('.invito')],b=document.querySelector('.altro');let i=0,t=0;
const va=()=>{l[i].classList.remove('on');i=(i+1)%l.length;l[i].classList.add('on')};
b.hidden=false;b.onclick=()=>{clearInterval(t);v.setAttribute('aria-live','polite');va()};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>{if(!document.hidden&&!v.matches(':hover,:focus-within'))va()},6000)})()"""

ZOOM = "if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){document.querySelector('meta[name=viewport]').content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false})}"

CSS = """/* Hallmark · v2.0.0 · redesign: full · genre: playful · theme: brand (mariomele.com: deep violet, indigo, saffron, warm paper, Geist) · shape: index on shelves · hero: Banner · nav: edge-aligned · footer: mast · signature: Mario's M wearing Mario's glasses, its eyes follow you */
/* Hallmark · pre-emit critique: P5 H4 E4 S5 R4 V4 · weakest: H, thirteen covers shout together; grouped on four shelves, one line each */
/* waive 80 · the covers are the games' own box art, the M is the owner's logo */
/* waive 44c 58 · an index: the first shelf belongs on the first screen, the list is the reason to come */
:root{--night:#241b63;--ink:#17113f;--soft:#5b5677;--paper:#f4eee0;--line:#dcd3bf;--saffron:#f2a900;--saffron-lt:#ffc93c;--saffron-dk:#b97700;--dim:#d5cfee;--edge:#8f86d6;--focus:#4a3fe0;--focus-i:#4a3fe0;--green:#12705f;--shade:#17113f33;--display:Geist,system-ui,sans-serif;--text:Geist,system-ui,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}html,body{overflow-x:clip}
body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.45 var(--text);min-height:100svh;-webkit-font-smoothing:antialiased}
.in{width:min(100% - 40px,1160px);margin-inline:auto}
:focus-visible{outline:3px solid var(--focus);outline-offset:4px}
.top,footer{background:var(--night);color:var(--paper);--focus:var(--saffron-lt)}
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:80px}
.logo{display:flex;align-items:center;gap:12px;font:600 22px/1 var(--display);letter-spacing:-.02em;white-space:nowrap}.logo img{width:44px;height:44px}.logo b{font-weight:600;color:var(--saffron)}
.pill{font-weight:600;font-size:16px;color:var(--paper);text-decoration:none;border:2px solid var(--edge);border-radius:99px;padding:8px 16px;min-height:44px;display:inline-flex;align-items:center;white-space:nowrap;transition:background-color .15s,color .15s}
.pill:hover{background:var(--saffron);border-color:var(--saffron);color:var(--ink)}.pill:active{background:var(--saffron-lt)}
.hero{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:24px 48px;align-items:center;padding:16px 0 56px}
h1{font:600 clamp(48px,7.6vw,100px)/.96 var(--display);margin:0;letter-spacing:-.05em;text-wrap:balance;overflow-wrap:break-word;min-width:0}
.scopo{margin:20px 0 0;max-width:32em;font-size:20px;font-weight:500;line-height:1.4;text-wrap:pretty}
/* the invitations share one cell, so the page never jumps */
.inviti{display:grid;margin:28px 0 12px}.invito{grid-area:1/1;display:flex;flex-direction:column;align-items:flex-start;visibility:hidden;opacity:0;transition:opacity .3s}.invito.on{visibility:visible;opacity:1}
.chi{display:grid;grid-template-columns:72px minmax(0,1fr);gap:16px;align-items:start;margin-bottom:20px}.chi img{display:block;width:72px;height:72px}
.invito p{margin:0;max-width:30em;color:var(--dim);font-size:20px;text-wrap:pretty}.invito b{display:block;font-weight:600;font-size:24px;letter-spacing:-.02em;color:var(--saffron)}
.gioca{margin-top:auto;width:108px;min-height:48px;display:inline-flex;justify-content:center;align-items:center;border-radius:99px;background:var(--saffron);color:var(--ink);font-weight:600;font-size:18px;text-decoration:none;transition:background-color .15s}
.gioca:hover{background:var(--saffron-lt)}.gioca:active{background:var(--paper)}
.giro{position:relative}.altro{position:absolute;right:auto;bottom:0;left:calc(108px + 12px);min-height:48px;font:600 16px var(--text);background:none;cursor:pointer}.altro[hidden]{display:none}
.jump{display:flex;flex-wrap:wrap;gap:8px;max-width:600px;margin-top:28px}
.emme{display:block;width:100%;height:auto;overflow:visible}.pup{transition:transform .12s ease-out}
main{padding-top:56px}
.shelf{scroll-margin-top:24px;padding-bottom:72px}
h2{font:600 clamp(28px,3.4vw,42px)/1.05 var(--display);letter-spacing:-.035em;margin:0 0 24px;text-wrap:balance}
.row{--n:3;list-style:none;margin:0;padding:0 24px;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:0 32px;position:relative}
.row.four{--n:4;gap:0 24px}
/* the plank: it sits under the boxes, whose height follows their width */
.game{position:relative;display:grid;grid-template-rows:auto 1fr}
.box{position:relative;z-index:1;display:block;border-radius:12px 12px 4px 4px;overflow:hidden;box-shadow:0 0 0 1px var(--shade),8px 0 12px -4px var(--shade);transform-origin:50% 100%;transition:transform .22s cubic-bezier(.2,.8,.3,1)}
.box svg{display:block;width:100%;height:auto;aspect-ratio:4/3}
.game::before{content:"";position:absolute;grid-row:2;top:0;left:-24px;right:-24px;height:20px;background:linear-gradient(var(--saffron-lt) 0 5px,var(--saffron) 5px 17px,var(--saffron-dk) 17px);box-shadow:0 12px 16px -8px var(--shade)}
.txt{padding:36px 0 0}
h3{font:600 21px/1.15 var(--display);letter-spacing:-.02em;margin:0 0 4px;text-wrap:balance}
h3 a{color:inherit;text-decoration:none}h3 a::after{content:"";position:absolute;inset:0;z-index:2;border-radius:12px}
h3 a:focus-visible{outline:none}h3 a:focus-visible::after{outline:3px solid var(--focus);outline-offset:6px}
.txt p{margin:0;color:var(--soft);font-size:17px;max-width:34ch;text-wrap:pretty}
.adulto b{display:block;font-weight:600;color:var(--ink);margin-bottom:4px}.txt .adulto p{font-size:16px;max-width:38ch}
/* one checkbox swaps every description, with no script needed */
.adulto,body:has(#grandi:checked) .breve{display:none}body:has(#grandi:checked) .adulto{display:block}
.chi-legge{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;margin-bottom:48px}.chi-legge p{margin:0;flex:1 1 320px;max-width:56ch;color:var(--soft);text-wrap:pretty}
.chi-legge label{position:relative;cursor:pointer}.chi-legge input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.chi-legge span{display:flex;align-items:center;gap:12px;min-height:48px;padding:8px 20px 8px 12px;border-radius:99px;background:var(--night);color:var(--paper);font-weight:600;line-height:1.2;transition:background-color .15s,color .15s}
.chi-legge span::before{content:"";flex:none;width:44px;height:26px;border-radius:99px;background:radial-gradient(circle at 13px 50%,var(--night) 8px,transparent 9px) var(--paper)}
.chi-legge label:hover span{background:var(--focus-i)}.chi-legge input:checked+span{background:var(--saffron);color:var(--ink)}
.chi-legge input:checked+span::before{background:radial-gradient(circle at 31px 50%,var(--saffron) 8px,transparent 9px) var(--ink)}.chi-legge input:focus-visible+span{outline:3px solid var(--focus);outline-offset:4px}
/* the parent's card: cards on one shelf start on the same line */
body:has(#grandi:checked) :is(.txt,.txt .adulto){display:contents}body:has(#grandi:checked) .row{row-gap:0}body:has(#grandi:checked) .game{grid-row:span 9;grid-template-rows:subgrid;row-gap:0}body:has(#grandi:checked) .game h3{padding-top:36px}
.adulto p{padding:0 0 16px}.adulto .tema b{font-size:18px;margin:0}
.txt ul{list-style:none;margin:0;padding:0}.txt svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sa{--c:var(--green);--s:var(--paper)}.pe{--c:var(--focus-i);--s:var(--paper)}.st{--c:var(--saffron);--s:var(--ink)}
.allena,.dati ul:first-child{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.allena{padding-bottom:16px!important}
.allena li{display:grid;justify-items:center;align-content:start;gap:6px;font-size:14px;font-weight:600;line-height:1.2;text-align:center;color:var(--ink);overflow-wrap:anywhere}
.allena svg{width:100%;height:64px;padding:14px 0;border-radius:16px;background:var(--c);color:var(--s)}
.dati{padding:12px 0;margin-bottom:16px;border-block:1px solid var(--line);font-size:14px;line-height:1.25;color:var(--ink)}.dati ul:first-child li{display:grid;justify-items:center;align-content:start;gap:6px;text-align:center}
.dati span{display:flex;align-items:center;height:28px}.dati span svg{width:24px;height:24px}.txt .dati .si{fill:var(--ink);stroke:var(--paper);stroke-width:.8}.txt .dati .no{color:var(--soft);opacity:.45;stroke-width:1.4}.num{font:600 26px/1 var(--display);letter-spacing:-.04em;white-space:nowrap}
.piu{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;padding-top:12px!important}.piu li{display:flex;align-items:center;gap:6px}.piu svg{width:20px;height:20px;flex:none;color:var(--focus-i)}
.txt .adulto .fonti{display:grid;grid-template-columns:22px minmax(0,1fr);gap:10px;font-size:15px;line-height:1.4}.fonti svg{width:22px;height:22px;color:var(--green)}
.colori{display:block!important;min-height:0!important;padding:0!important;background:none!important;color:var(--ink)!important;font-weight:500!important}.colori em{font-style:normal;white-space:nowrap;margin-right:12px}.colori i{display:inline-block;width:14px;height:14px;border-radius:4px;background:var(--c);margin:0 6px 0 0;vertical-align:-1px}
/* the question to ask is the piece to take away: it gets the colour */
.txt .adulto .dopo{align-self:start;padding:14px 16px;margin-bottom:16px;border-radius:16px 16px 16px 4px;background:var(--night);color:var(--paper);font-weight:500}.adulto .dopo b{color:inherit}
.it-only{font:500 16px var(--text);color:var(--soft)}
@media(hover:hover){.game:hover .box{transform:translateY(-8px) rotate(-1.2deg)}.game:hover h3 a{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}}
.game:active .box{transform:none}
.installa{background:var(--saffron);color:var(--ink);padding:64px 0;--focus:var(--ink)}.installa .in{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px 56px}
.perche{display:grid;gap:20px;align-content:start}.perche img{display:block;width:96px;height:96px;border-radius:22px;box-shadow:0 0 0 3px var(--ink)}.installa h2{margin:0 0 12px}.installa p{margin:0;font-size:18px;text-wrap:pretty}
.installa h3{font-size:24px;margin:0 0 16px}.installa ol{list-style:none;counter-reset:p;margin:0;padding:0;display:grid;gap:8px}
.installa li{counter-increment:p;display:grid;grid-template-columns:1.2em 28px minmax(0,1fr);gap:12px;align-items:center;min-height:64px;padding:12px 16px;border-radius:16px;background:var(--paper)}
.installa li::before{content:counter(p);font:600 24px/1 var(--display)}.installa li svg{width:28px;height:28px;fill:none;stroke:var(--focus-i);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.installa li b{font-weight:600}
.subito{margin-top:16px;width:auto;padding:0 24px;border:0;background:var(--ink);color:var(--paper);font:600 18px var(--text);cursor:pointer}.subito[hidden]{display:none}.subito:hover{background:var(--night)}.solo{grid-column:2/-1}
@media(display-mode:standalone){.installa,.jump .app{display:none}}
footer .in{display:grid;grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:24px 72px;align-items:center}
footer p{margin:0;color:var(--dim)}footer .by{font:600 clamp(36px,5vw,64px)/1 var(--display);letter-spacing:-.045em;color:var(--paper);margin-bottom:24px}
footer a{color:inherit;text-underline-offset:.14em;text-decoration-thickness:3px}footer .by a{color:var(--saffron)}footer a:hover{text-decoration-thickness:5px}
footer img{display:block;width:100%;height:auto;margin-top:40px;order:-1}
@media(max-width:1100px){body:has(#grandi:checked) .row.four{--n:2}}
@media(max-width:860px){
.installa .in{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 24px}.perche,.solo{grid-column:1/-1}.perche{grid-template-columns:96px minmax(0,1fr)}
.hero{gap:24px;padding:8px 0 40px}
.shelf{padding-bottom:48px}h2{margin-bottom:16px}main{padding-top:40px}
.row,.row.four{--n:2;padding:0 8px;gap:32px 24px}.game::before{left:-16px;right:-16px}}
@media(max-width:600px){body:has(#grandi:checked) .row.four{--n:1}.in{width:min(100% - 32px,1160px)}
.hero{grid-template-columns:minmax(0,1fr)}.emme{width:64%;order:-1}.scopo{margin-top:16px;font-size:18px}.inviti{margin-top:20px}.invito p{font-size:18px}.invito b{font-size:21px}.jump{margin-top:20px}.pill{font-size:15px;padding:8px 12px}
.row,.row.four{--n:1;gap:0;padding:0}
.game{grid-template-columns:132px minmax(0,1fr);grid-template-rows:auto;gap:16px;align-items:center;padding:12px 0;border-top:2px solid var(--line)}.game::before{display:none}
.box{border-radius:12px}.txt{padding:0}h3{font-size:19px}.txt p{font-size:16px;line-height:1.35}
.chi-legge{margin-bottom:32px}.chi-legge p{flex-basis:100%}
/* text and card get the full width, under cover and title */
body:has(#grandi:checked) .game{grid-row:auto;grid-template-rows:none;gap:12px 16px;padding:24px 0}body:has(#grandi:checked) .game h3{padding:0}.txt .adulto>*{grid-column:1/-1}.txt .adulto p{max-width:none;line-height:1.45;padding-bottom:0}.txt .adulto .dopo{padding:14px 16px;margin:0}
.installa{padding:48px 0}.installa .in{grid-template-columns:minmax(0,1fr)}.perche{grid-template-columns:72px minmax(0,1fr);gap:16px}.perche img{width:72px;height:72px;border-radius:16px}
footer .in{grid-template-columns:minmax(0,1fr);padding-top:48px}footer img{margin-top:0;order:0}}
@media(max-width:360px){.logo{gap:8px;font-size:18px}.logo img{width:36px;height:36px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.box,.pill,.pup,.invito,.gioca,.chi-legge span{transition:none}.game:hover .box{transform:none}}"""

# the pupils look at the pointer (or at the last touch)
OCCHI = "if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const m=document.querySelector('.emme'),p=[...m.querySelectorAll('.pup')];addEventListener('pointermove',e=>{const r=m.getBoundingClientRect(),k=1322/r.width;p.forEach(c=>{const x=(e.clientX-r.x)*k-(+c.getAttribute('cx')-34),y=(e.clientY-r.y)*k-300,d=Math.hypot(x,y)||1,q=Math.min(60,d/6);c.style.transform=`translate(${x/d*q-34}px,${y/d*q}px)`})},{passive:true})}"

def page(t):
    b = t['base']
    games = {g[0].split('/')[0]: g for g in t['P']}
    def card(k):
        href, name, cov = games[k]
        bimbo = TESTI[t['lang']]['G'][k][0]
        return (f'<li class="game"><div class="box">{cov(t)}</div><div class="txt"><h3><a href="{b}{href}">{html.escape(name)}</a>{t["it_only"] if k == "mathgames" else ""}</h3>'
                f'<p class="breve">{html.escape(bimbo)}</p><div class="adulto">{scheda(t, k)}</div></div></li>\n')
    shelves = ''.join(f'<section class="shelf" id="{i}" aria-labelledby="h-{i}"><h2 id="h-{i}">{name}</h2>\n<ul class="row{" four" if len(ks) == 4 else ""}">\n{"".join(map(card, ks))}</ul></section>\n'
                      for i, name, ks in t['S'])
    jump = ''.join(f'<a class="pill" href="#{i}">{name}</a>' for i, name, _ in t['S']) + f'<a class="pill app" href="#app">{INSTALLA[t["lang"]]["pill"]}</a>'
    v = INVITI[t['lang']]
    inviti = ''.join(f'<div class="invito{" on" if n == 0 else ""}"><div class="chi"><img src="{b}{k}/favicon.svg" alt="" width="72" height="72"><p><b>{html.escape(games[k][1])}</b> {html.escape(x)}</p></div><a class="gioca" href="{b}{games[k][0]}" aria-label="{v["gioca"]}: {html.escape(games[k][1])}">{v["gioca"]}</a></div>' for n, (k, x) in enumerate(v['G']))
    return f'''<!doctype html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t['title']}</title>
<meta name="description" content="{t['desc']}"><meta name="author" content="Mario Mele">
<link rel="icon" href="{b}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{b}apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#241b63"><meta name="apple-mobile-web-app-title" content="Edu">
<link rel="canonical" href="{t['url']}">
<link rel="alternate" hreflang="it" href="https://mariomele.github.io/edu/"><link rel="alternate" hreflang="en" href="https://mariomele.github.io/edu/en/">
<meta property="og:title" content="{t['title']}"><meta property="og:description" content="{t['desc']}"><meta property="og:type" content="website"><meta property="og:url" content="{t['url']}"><meta property="og:image" content="https://mariomele.github.io/edu/{t['og']}?v=7"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&family=Geist:wght@400..700&family=Nunito:wght@800&display=swap" rel="stylesheet">
<style>
{CSS}
</style>
</head>
<body>
<div class="top"><header class="bar in"><span class="logo"><img src="{b}favicon.svg" alt="" width="44" height="44"><span>Mario Mele <b>Edu</b></span></span><a class="pill" href="{t['other']}" hreflang="{t['other_lang']}" lang="{t['other_lang']}">{t['other_lab']}</a></header>
<div class="hero in"><div><h1>{t['h1']}</h1><p class="scopo">{t['scopo']}</p>
<div class="giro"><div class="inviti">{inviti}</div><button class="pill altro" type="button" hidden>{v['altro']}</button></div>
<nav class="jump" aria-label="{t['nav']}">{jump}</nav></div>
<svg class="emme" viewBox="0 0 1322 794" aria-hidden="true">{emme()}</svg></div></div>
<main class="in">
{scelta(t)}{shelves}</main>
{installa(t)}<footer><div class="in"><div><p class="by">{t['by']} <a href="https://mariomele.com/" rel="author">Mario&nbsp;Mele</a></p><p>{t['cap']}</p></div><img src="{b}mario.webp" alt="Mario Mele" width="1000" height="777" loading="lazy"></div></footer>
<script>
// installed as an app: no pinch or double-tap zoom
{ZOOM}
{OCCHI}
{GIRO}
{TOCCO}
</script>
</body>
</html>
'''

def og(t):
    # Mario's name and his M, then one box from each shelf in turn, on a plank that runs off the edge
    cov = {g[0].split('/')[0]: g[2] for g in t['P']}
    covers = ''.join(f'<div class="c">{cov[k](t)}</div>' for r in zip(*(ks for *_, ks in t['S'])) for k in r)
    return f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&family=Geist:wght@400..700&family=Nunito:wght@800&display=block" rel="stylesheet"><style>
*{{box-sizing:border-box}}html,body{{margin:0;width:1200px;height:630px;overflow:hidden}}body{{background:#241b63;color:#f4eee0;position:relative}}
.t{{position:absolute;left:48px;top:44px;width:680px;font:600 112px/.94 Geist;letter-spacing:-.05em}}.s{{position:absolute;left:54px;top:280px;width:640px;text-wrap:balance;font:500 29px/1.3 Geist;color:#d5cfee}}
.m{{position:absolute;right:56px;top:52px;width:410px;overflow:visible}}
.r{{position:absolute;left:48px;top:402px;display:flex;gap:18px}}.p{{position:absolute;left:0;right:0;top:552px;height:30px;background:linear-gradient(#ffc93c 0 6px,#f2a900 6px 24px,#b97700 24px)}}
.c{{flex:none;width:200px;border-radius:10px 10px 3px 3px;overflow:hidden}}.c svg{{display:block;width:100%;height:auto}}
</style></head><body><div class="t">{t['h1']}</div><div class="s">{t['lead']}</div><svg class="m" viewBox="0 0 1322 794">{emme()}</svg><div class="r">{covers}</div><div class="p"></div></body></html>'''

if __name__ == '__main__':
    # every game is on one shelf, in both languages
    for t in T.values():
        assert sorted(k for *_, ks in t['S'] for k in ks) == sorted(g[0].split('/')[0] for g in t['P']) == sorted(k for k, _ in INVITI[t['lang']]['G']) == sorted(TESTI[t['lang']]['G']) == sorted(SCHEDE[t['lang']]['G'])
    (ROOT / 'en').mkdir(exist_ok=True)
    (ROOT / 'favicon.svg').write_text(icona(340))
    (ROOT / 'manifest.webmanifest').write_text(manifesto(T['it']))
    (ROOT / 'en/manifest.webmanifest').write_text(manifesto(T['en']))
    (ROOT / 'index.html').write_text(page(T['it']))
    (ROOT / 'en/index.html').write_text(page(T['en']))
