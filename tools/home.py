# Builds edu/index.html (it) and edu/en/index.html (en) from one template.
# Run: python3 tools/home.py   (from the edu folder)
import pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent

# the M of mariomele.com wearing Mario's own glasses: the hero, the favicon and the social image
EMME = 'M 222 792 C186,790 157,782 130,769 C112,760 100,751 85,736 C71,722 65,714 55,698 C27,651 9,575 2,473 C-0,445 0,370 2,340 C11,219 29,150 67,99 C75,88 97,66 109,58 C121,49 141,39 155,35 C181,26 215,22 248,22 C278,23 299,27 323,36 C340,42 363,55 373,64 L 377 67 L 382 62 C392,51 409,40 427,32 C464,17 509,7 560,2 C580,-0 631,0 652,2 C708,8 755,21 783,40 C793,47 809,62 817,72 C841,104 854,147 859,208 C860,215 860,225 861,229 L 861 236 L 864 224 C883,117 938,49 1022,29 C1039,24 1051,23 1073,22 C1109,21 1146,26 1173,37 C1243,63 1289,128 1307,230 C1330,361 1326,523 1297,626 C1278,690 1253,730 1212,757 C1177,781 1135,792 1082,792 C1072,792 1058,792 1052,791 C980,783 926,747 896,686 C872,639 857,574 850,496 C848,470 847,418 848,400 C848,392 848,386 848,386 C847,386 846,391 844,396 C834,435 814,469 793,487 C785,493 772,500 762,503 C710,519 639,497 558,439 C531,421 504,398 485,379 L 474 368 L 474 414 C474,495 467,559 452,616 C434,687 406,731 362,760 C325,784 275,795 222,792 Z'

def emme():
    lente = lambda x: (f'<circle cx="{x}" cy="300" r="178" fill="#fff" stroke="#178a7a" stroke-width="62"/>'
                       f'<path d="M{x-144} 404A178 178 0 0 0 {x+144} 404" fill="none" stroke="#e5532d" stroke-width="62"/><circle class="pup" cx="{x+34}" cy="300" r="80" fill="#17113f"/>')
    return (f'<path fill="#4a3fe0" d="{EMME}"/><path d="M226 262 30 222M1096 262l196-40" stroke="#c9202f" stroke-width="62" stroke-linecap="round"/>'
            '<path d="M604 270q57-46 114 0" fill="none" stroke="#178a7a" stroke-width="62"/>' + lente(426) + lente(896))

def icona(r):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1460 1460"><rect width="1460" height="1460" rx="{r}" fill="#f2a900"/><g transform="translate(69 334)">{emme()}</g></svg>'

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
    # the prisoner's dilemma board on the green felt, the equilibrium cell starred
    cells = [(0, 0, 3, 3), (1, 0, 0, 5), (0, 1, 5, 0), (1, 1, 1, 1)]
    body = ''.join(f'<g transform="translate({110+c*118} {92+r*94})"><rect width="108" height="84" rx="16" fill="{"#fff3c4" if (r, c) == (1, 1) else "#eef6f2"}" stroke="{"#ffd23f" if (r, c) == (1, 1) else "none"}" stroke-width="5"/>'
                   f'<text x="14" y="70" font-family="Fredoka" font-weight="700" font-size="34" fill="#1563c7">{a}</text><text x="94" y="30" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="24" fill="#c63a28">{b}</text></g>'
                   for c, r, a, b in cells)
    lab = lambda x, y, w, fill, ink, txt: f'<rect x="{x}" y="{y}" width="{w}" height="30" rx="10" fill="{fill}"/><text x="{x+w/2}" y="{y+21}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="15" fill="{ink}">{html.escape(txt)}</text>'
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><defs><pattern id="cn" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#1d7a62"/></pattern></defs>'
            '<rect width="400" height="300" fill="#11624d"/><rect width="400" height="300" fill="url(#cn)"/>'
            '<rect x="20" y="40" width="360" height="236" rx="28" fill="#0b2f27" opacity=".35"/>'
            + lab(110, 54, 108, '#ff6b5a', '#2a0904', t['nash'][0]) + lab(228, 54, 108, '#ff6b5a', '#2a0904', t['nash'][1])
            + lab(28, 119, 74, '#2f8fff', '#fff', t['nash'][0]) + lab(28, 213, 74, '#2f8fff', '#fff', t['nash'][1])
            + body + '<text x="282" y="243" text-anchor="middle" font-size="30" fill="#ffd23f" stroke="#c99a00" stroke-width="1.5">★</text>'
            '</svg>')

def cover_ariely(t):
    # the art deco store in section, a magpie at the door with a price tag
    floors = ''.join(f'<rect x="64" y="{78+i*30}" width="196" height="24" rx="4" fill="{"#f6ead0" if i % 2 else "#efe0c0"}"/><circle cx="80" cy="{90+i*30}" r="8" fill="#d9a441"/><text x="80" y="{95+i*30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="12" fill="#1d2725">{6-i}</text>' for i in range(6))
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#1f6b5b"/>'
            '<path d="M44 74V58h40V46h40V32h96v14h40v12h40v16z" fill="#114237"/><rect x="88" y="38" width="168" height="22" rx="5" fill="#d9a441"/>'
            f'<text x="172" y="54" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="11" fill="#1d2725">{html.escape(t["ar"])}</text>'
            '<rect x="56" y="72" width="232" height="208" fill="#fbf4e4"/><rect x="264" y="74" width="20" height="206" fill="#1d2725"/><rect x="266" y="150" width="16" height="22" rx="3" fill="#d9a441"/>'
            + floors + '<path d="M56 260h232v20H56z" fill="#e5d9bf"/><rect x="146" y="262" width="40" height="18" fill="#1d2725"/>'
            '<g transform="translate(300 150)"><path d="M10 88 L-14 118 L-4 121 L18 96Z" fill="#2d63b0"/><ellipse cx="24" cy="68" rx="24" ry="32" fill="#1d2725"/><ellipse cx="30" cy="74" rx="13" ry="22" fill="#fff"/>'
            '<path d="M6 50Q-6 80 14 102Q24 80 18 54Z" fill="#2d63b0"/><circle cx="26" cy="28" r="18" fill="#1d2725"/><path d="M42 24l18 6-18 5z" fill="#3a3a3a"/><circle cx="32" cy="25" r="5" fill="#fff"/><circle cx="33" cy="25" r="2.6" fill="#1d2725"/>'
            '<g transform="rotate(-12 26 8)"><rect x="12" y="2" width="28" height="11" rx="3" fill="#d9a441"/><rect x="12" y="9" width="28" height="3" fill="#c8436a"/></g>'
            '<path d="M58 32l6 14" stroke="#d9a441" stroke-width="2"/><g transform="rotate(14 70 58)"><path d="M58 48h22v22H58l-5-11z" fill="#fffaf0" stroke="#d9a441" stroke-width="2"/><text x="69" y="65" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="14" fill="#1d2725">€</text></g></g>'
            '</svg>')

def cover_bias(t):
    # a red striped tent with Professor Shortcut's top hat and the rigged number wheel
    stripes = ''.join(f'<rect x="{i*50}" width="25" height="300" fill="#c62f23"/>' for i in range(8))
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#d4372a"/>' + stripes +
            '<path d="M0 34 Q100 70 200 34 T400 34" stroke="#1d1412" stroke-width="2" fill="none"/>'
            '<g fill="#ffcc33"><circle cx="40" cy="47" r="6"/><circle cx="100" cy="53" r="6"/><circle cx="160" cy="45" r="6"/><circle cx="240" cy="24" r="6"/><circle cx="300" cy="16" r="6"/><circle cx="360" cy="23" r="6"/></g>'
            '<circle cx="270" cy="170" r="74" fill="#ffcc33" stroke="#1d1412" stroke-width="5"/>'
            '<circle cx="270" cy="170" r="37" fill="none" stroke="#e5412f" stroke-width="74" stroke-dasharray="29 29"/>'
            '<circle cx="270" cy="170" r="12" fill="#1d1412"/><path d="M270 86 L258 70 L282 70 Z" fill="#1d1412"/>'
            '<g transform="translate(60 120)"><rect x="12" y="0" width="76" height="70" rx="6" fill="#1d1412"/><rect x="12" y="50" width="76" height="13" fill="#ffcc33"/><ellipse cx="50" cy="72" rx="64" ry="13" fill="#1d1412"/></g>'
            f'<rect x="40" y="236" width="150" height="40" rx="20" fill="#ffcc33"/><text x="115" y="263" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="20" fill="#1d1412">{t["bi"]}</text>'
            '</svg>')

def cover_parole(t):
    # the evening paper's front page with the green parrot editor perched on top
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#1b1a17"/>'
            '<g transform="rotate(-3 180 170)"><rect x="34" y="56" width="270" height="222" fill="#fffdf7"/>'
            f'<text x="48" y="92" font-family="Fredoka" font-weight="700" font-size="24" fill="#1b1a17">{html.escape(t["pw"][0])}</text>'
            '<path d="M44 102h250M44 107h250" stroke="#1b1a17" stroke-width="2.5"/>'
            f'<text x="48" y="138" font-family="Fredoka" font-weight="700" font-size="19" fill="#1b1a17">{html.escape(t["pw"][1])}</text>'
            '<rect x="48" y="148" width="112" height="22" fill="#ffe14d"/><text x="104" y="165" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="17" fill="#1b1a17">???</text>'
            '<rect x="48" y="182" width="236" height="78" fill="#e9e2d2"/><rect x="48" y="210" width="236" height="20" fill="#9a9aa3"/><rect x="150" y="182" width="26" height="78" fill="#9a9aa3"/>'
            '<rect x="112" y="212" width="34" height="15" rx="4" fill="#d8342c"/><rect x="156" y="190" width="14" height="32" rx="4" fill="#2b59c3"/></g>'
            '<g transform="translate(250 20)"><path d="M54 150l-8 26h14zM76 150l-4 26h14z" fill="#1a8a48"/><ellipse cx="62" cy="122" rx="38" ry="50" fill="#2fbf6a"/><ellipse cx="70" cy="134" rx="21" ry="33" fill="#a8e66e"/>'
            '<path d="M28 104q-10 36 12 64 16-18 12-56z" fill="#1a8a48"/><circle cx="74" cy="64" r="32" fill="#2fbf6a"/><ellipse cx="86" cy="62" rx="13" ry="14" fill="#fff"/><circle cx="88" cy="62" r="5.5" fill="#1b1a17"/>'
            '<path d="M98 64q24-2 20 26-8-10-20-8z" fill="#f2b632"/><path d="M40 52q34-24 70-6l-4 8q-32-14-62 6z" fill="#2b59c3"/><path d="M54 40q36-18 72 0-14 10-24 6-22-10-44 0z" fill="#2b59c3"/>'
            '<g transform="rotate(-30 92 136)"><rect x="64" y="132" width="52" height="8" rx="2" fill="#d8342c"/></g></g></svg>')

def cover_troll(t):
    # three sticker trolls above the Scarecrow's comment
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#cde564"/><g transform="translate(14 58) scale(0.85) rotate(-8 100 100)"><g stroke="#fffefb" stroke-width="19" stroke-linejoin="round" stroke-linecap="round" fill="#fffefb"><path fill="#fffefb" d="M48 56L34 16l38 18ZM152 52l16-38-38 18Z"/><path fill="#fffefb" d="M28 110C22 52 62 24 102 25c46 2 74 36 70 88-3 42-32 62-72 62s-68-22-72-65Z"/><circle fill="#fffefb" cx="70" cy="78" r="15"/><circle fill="#fffefb"  cx="73" cy="81" r="7.199999999999999"/><path d="M116 82q16-18 32 0"/><path fill="#fffefb" d="M54 108q48 20 94 0-2 38-46 38t-48-38Z"/><path fill="#fffefb" d="M82 120q20 8 42 0v48q-2 22-21 22t-21-22Z"/><path d="M103 132v32"/></g><g stroke="#1f1d18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="#a01f55" d="M48 56L34 16l38 18ZM152 52l16-38-38 18Z"/><path fill="#c8296a" d="M28 110C22 52 62 24 102 25c46 2 74 36 70 88-3 42-32 62-72 62s-68-22-72-65Z"/><circle fill="#fffefb" cx="70" cy="78" r="15"/><circle fill="#1f1d18" stroke="none" cx="73" cy="81" r="7.199999999999999"/><path d="M116 82q16-18 32 0"/><path fill="#1f1d18" d="M54 108q48 20 94 0-2 38-46 38t-48-38Z"/><path fill="#cde564" d="M82 120q20 8 42 0v48q-2 22-21 22t-21-22Z"/><path d="M103 132v32"/></g></g><g transform="translate(218 64) scale(0.85) rotate(6 100 100)"><g stroke="#fffefb" stroke-width="19" stroke-linejoin="round" stroke-linecap="round" fill="#fffefb"><path fill="#fffefb" d="M144 54l18 4-4 16 18 8-8 16 18 12-10 14"/><path fill="#fffefb" d="M16 128c0-22 20-28 42-30l22-2c0-40 14-58 38-58 18 0 24 10 26 22 26 8 38 32 38 62 0 36-20 54-56 54H48c-20 0-32-14-32-26Z"/><path fill="#fffefb" d="M34 134l9 18 9-17ZM60 138l9 18 9-18ZM86 136l9 16 9-20Z"/><path d="M18 130q54 18 104-8"/><circle fill="#fffefb"  cx="32" cy="114" r="5"/><circle fill="#fffefb" cx="114" cy="70" r="16"/><circle fill="#fffefb"  cx="111" cy="73" r="7.68"/><path fill="#fffefb" d="M106 94q-18 26 0 32 18-6 0-32Z"/><path fill="#fffefb" d="M134 100q-12 18 0 22 12-4 0-22Z"/></g><g stroke="#1f1d18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="#a9c94a" d="M144 54l18 4-4 16 18 8-8 16 18 12-10 14"/><path fill="#cde564" d="M16 128c0-22 20-28 42-30l22-2c0-40 14-58 38-58 18 0 24 10 26 22 26 8 38 32 38 62 0 36-20 54-56 54H48c-20 0-32-14-32-26Z"/><path fill="#fffefb" d="M34 134l9 18 9-17ZM60 138l9 18 9-18ZM86 136l9 16 9-20Z"/><path d="M18 130q54 18 104-8"/><circle fill="#1f1d18" stroke="none" cx="32" cy="114" r="5"/><circle fill="#fffefb" cx="114" cy="70" r="16"/><circle fill="#1f1d18" stroke="none" cx="111" cy="73" r="7.68"/><path fill="#fffefb" d="M106 94q-18 26 0 32 18-6 0-32Z"/><path fill="#fffefb" d="M134 100q-12 18 0 22 12-4 0-22Z"/></g></g><g transform="translate(92 2) scale(1.08) rotate(0 100 100)"><g stroke="#fffefb" stroke-width="19" stroke-linejoin="round" stroke-linecap="round" fill="#fffefb"><path fill="#fffefb" d="M92 150h16v42H92Z"/><path d="M20 118L6 108M18 130H2M20 142L6 152M180 118l14-10M182 130h16M180 142l14 10"/><path fill="#fffefb" d="M20 112h160v36h-38v36H58v-36H20Z"/><path fill="#fffefb" d="M110 150h22v22h-22Z"/><path fill="#fffefb" d="M62 72l-18 28 18-4-4 22 22-16M138 72l18 28-18-4 4 22-22-16"/><circle fill="#fffefb" cx="100" cy="82" r="42"/><path fill="#fffefb" d="M22 60q78-30 156 0-78 26-156 0Z"/><path fill="#fffefb" d="M62 52L80 14q22-12 40 0l18 38q-38 14-76 0Z"/><path fill="#fffefb" d="M62 50l6-14q32 12 64 0l6 14q-38 14-76 0Z"/><circle fill="#fffefb" cx="83" cy="86" r="9"/><circle fill="#fffefb"  cx="84" cy="87" r="4.32"/><circle fill="#fffefb" cx="117" cy="86" r="9"/><circle fill="#fffefb"  cx="118" cy="87" r="4.32"/><path fill="#fffefb" d="M100 92l7 11H93Z"/><path d="M76 106q24 16 48 0M88 106v11M112 106v11"/><path fill="#fffefb"  d="M66 98h10v7H66ZM124 98h10v7h-10Z"/></g><g stroke="#1f1d18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="#1f1d18" d="M92 150h16v42H92Z"/><path d="M20 118L6 108M18 130H2M20 142L6 152M180 118l14-10M182 130h16M180 142l14 10"/><path fill="#c8296a" d="M20 112h160v36h-38v36H58v-36H20Z"/><path fill="#cde564" d="M110 150h22v22h-22Z"/><path fill="#a9c94a" d="M62 72l-18 28 18-4-4 22 22-16M138 72l18 28-18-4 4 22-22-16"/><circle fill="#eacb9a" cx="100" cy="82" r="42"/><path fill="#cde564" d="M22 60q78-30 156 0-78 26-156 0Z"/><path fill="#cde564" d="M62 52L80 14q22-12 40 0l18 38q-38 14-76 0Z"/><path fill="#c8296a" d="M62 50l6-14q32 12 64 0l6 14q-38 14-76 0Z"/><circle fill="#fffefb" cx="83" cy="86" r="9"/><circle fill="#1f1d18" stroke="none" cx="84" cy="87" r="4.32"/><circle fill="#fffefb" cx="117" cy="86" r="9"/><circle fill="#1f1d18" stroke="none" cx="118" cy="87" r="4.32"/><path fill="#c8296a" d="M100 92l7 11H93Z"/><path d="M76 106q24 16 48 0M88 106v11M112 106v11"/><path fill="#c8296a" stroke="none" d="M66 98h10v7H66ZM124 98h10v7h-10Z"/></g></g>'
            '<rect x="45" y="217" width="318" height="60" rx="18" fill="#1f1d18"/><rect x="40" y="211" width="318" height="60" rx="18" fill="#c8296a"/>'
            f'<text x="199" y="249" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#fffefb">{html.escape(t["tr"])}</text></svg>')


def cover_candor(t):
    # a pear face being watched, a sound line under it and the answer that never changes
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

def cover_scacchi(t):
    # a 1-bit desktop window with the board in perspective and a knight in front
    P = lambda u, v: (200 + (u - 4) * 225 / (6 + v), 1680 / (6 + v) - 20)
    sq = ''
    for v in range(8):
        for u in range(8):
            if (u + v) % 2 == 0:
                pts = [P(u, v), P(u + 1, v), P(u + 1, v + 1), P(u, v + 1)]
                sq += '<path d="M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'z"/>'
    edge = [P(0, 0), P(8, 0), P(8, 8), P(0, 8)]
    stripes = ''.join(f'<rect x="34" y="{50+i*3}" width="332" height="1"/>' for i in range(6))
    return ('<svg viewBox="0 0 400 300" aria-hidden="true"><defs><pattern id="cs" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><rect width="2" height="2" fill="#000"/><rect x="2" y="2" width="2" height="2" fill="#000"/></pattern>'
            '<pattern id="cg" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#fff"/><rect width="1" height="1" fill="#000"/></pattern></defs>'
            '<rect width="400" height="300" fill="url(#cs)"/><rect x="36" y="40" width="336" height="236" fill="#000"/><rect x="30" y="34" width="336" height="236" fill="#fff" stroke="#000" stroke-width="3"/>'
            f'<g fill="#000">{stripes}</g><rect x="140" y="47" width="120" height="20" fill="#fff"/>'
            f'<text x="200" y="62" text-anchor="middle" font-family="Geneva,Verdana,sans-serif" font-weight="700" font-size="13" fill="#000">{html.escape(t["chess"])}</text>'
            '<rect x="33" y="70" width="330" height="198" fill="#fff"/><path d="M33 70h330v40H33z" fill="url(#cg)" opacity=".6"/>'
            f'<g fill="url(#cg)" stroke="none">{sq}</g><path d="M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in edge) + 'z" fill="none" stroke="#000" stroke-width="2.5"/>'
            '<g transform="translate(232 112) scale(4.2)" stroke="#000" stroke-width=".6" stroke-linejoin="round"><path d="M9 28h15v-3h-2l-1-6 3-3-1-6-4-4-2 2-5 4-2 4 2 2 4-2-3 7h-2v2H9z" fill="#fff"/><path d="M17 9h2v2h-2z" fill="#000"/></g>'
            '<text x="58" y="250" font-family="Geneva,Verdana,sans-serif" font-weight="700" font-size="34" fill="#000" stroke="#fff" stroke-width="6" paint-order="stroke">SBAM!</text></svg>')

T = { 'it': dict(lang='it', title='Mario Mele Edu · I giochi di Mario Mele', desc='Giochi per bambini e curiosi: scienza, trucchi della mente, numeri e robot. Si impara con le mani.',
   url='https://mariomele.github.io/edu/', og='og.png', other='en/', other_lab='English', other_lang='en', base='',
   cap='«Insegnare giocando», motto latino', h1='I giochi di Mario Mele', lead='Per bambini e curiosi: si impara con le mani.',
   lt_kick='5000 ANNI IN 3D', lt_a='Egitto', lt_b='Fenici', lt_c='Oggi', cp=['Intelligente', 'Sprovveduto', 'Bandito', 'Stupido'], ar='MAGAZZINI PREVEDIBILI', bi='Luna Park', nash=['Condividi', 'Arraffa'], tr='«Quindi vuoi vietare tutto!»', pw=['Il Gazzettino', 'Due auto si sono'], chess='Sala Giochi 1-bit',
   nav='Scaffali', by='Un progetto di',
   S=[('scienza', 'Scienza e storia', ['elementi', 'particelle', 'alphabet']), ('mente', 'Trucchi della mente', ['bias', 'ariely', 'linguaggio', 'troll']),
      ('scelte', 'Numeri e scelte', ['mathgames', 'nash', 'cipolla']), ('macchine', 'Robot e computer', ['bit', 'candor', 'mac'])], it_only='',
   P=[('alphabet/', 'Il viaggio delle lettere', 'Da una testa di bue egizia alla nostra A, in 3D.', cover_lettere),
      ('mathgames/', 'Giochi matematici', 'Diciannove giochi: in due con carta e penna, o da soli contro l’intuito.', cover_quaderno),
      ('bit/', 'Bit Do Things', 'Un robot deve fare più calzini possibile. Fin dove lo lasci arrivare?', cover_bit),
      ('cipolla/', 'Il Gioco di Cipolla', 'Intelligente, sprovveduto, bandito o stupido? Dipende da cosa fai.', cover_cipolla),
      ('nash/', 'Il Tavolo di Nash', 'Rigori, dilemma del prigioniero e tornei: la teoria dei giochi.', cover_nash),
      ('ariely/', 'I Grandi Magazzini Prevedibili', 'Sei piani, sei trucchi. Alla cassa scopri come ti hanno fregato.', cover_ariely),
      ('bias/', 'Il Luna Park della Mente', 'Quattro bancarelle che ti fregano, poi ti svelano il trucco.', cover_bias),
      ('linguaggio/', 'Parole Storte', 'Un pappagallo direttore di giornale ti frega con le parole.', cover_parole),
      ('troll/', 'Acchiappatroll', 'Un album di figurine contro i trucchi dei commenti.', cover_troll),
      ('candor/', 'Candor', 'Guarda un viso cambiare. Bugia o verità? Non si può dire.', cover_candor),
      ('elementi/', 'Il Gioco degli Elementi', 'Tutti i 118 elementi come personaggi, con gli atomi in 3D.', cover_elementi),
      ('particelle/', 'Lo zoo delle particelle', '17 particelle e quattro forze, lungo un sentiero di diciassette missioni.', cover_particelle),
      ('mac/', 'Sala Giochi 1-bit', 'Scacchi che combattono, air hockey al bar e una fuga con la spada.', cover_scacchi)]),
 'en': dict(lang='en', title='Mario Mele Edu · Games by Mario Mele', desc='Games for kids and curious minds: science, tricks of the mind, numbers and robots. You learn hands-on.',
   url='https://mariomele.github.io/edu/en/', og='og-en.png', other='../', other_lab='Italiano', other_lang='it', base='../',
   cap='“Teaching by playing”, a Latin motto', h1='Games by Mario Mele', lead='For kids and curious minds: you learn hands-on.',
   lt_kick='5000 YEARS IN 3D', lt_a='Egypt', lt_b='Phoenicia', lt_c='Today', cp=['Clever', 'Helpless', 'Bandit', 'Stupid'], ar='PREDICTABLE STORE', bi='Funfair', nash=['Share', 'Grab'], tr='“So you want to ban it all!”', pw=['The Gazette', 'Two cars'], chess='1-bit Game Room',
   nav='Shelves', by='A project by',
   S=[('science', 'Science and history', ['elementi', 'particelle', 'alphabet']), ('mind', 'Tricks of the mind', ['bias', 'ariely', 'linguaggio', 'troll']),
      ('choices', 'Numbers and choices', ['mathgames', 'nash', 'cipolla']), ('machines', 'Robots and computers', ['bit', 'candor', 'mac'])], it_only=' <span class="it-only">(in Italian)</span>',
   P=[('alphabet/en/', 'The Journey of the Letters', 'From an Egyptian ox head to our A, in 3D.', cover_lettere),
      ('mathgames/', 'Math games', 'Nineteen games: for two on paper, or alone against your intuition.', cover_quaderno),
      ('bit/en/', 'Bit Do Things', 'A robot must make as many socks as it can. How far will you let it go?', cover_bit),
      ('cipolla/en/', "Cipolla's Game", 'Clever, helpless, bandit or stupid? It depends on what you do.', cover_cipolla),
      ('nash/en/', "Nash's Table", "Penalties, the prisoner's dilemma and tournaments: game theory.", cover_nash),
      ('ariely/en/', 'The Predictable Department Store', 'Six floors, six tricks. At the checkout you see how they fooled you.', cover_ariely),
      ('bias/en/', "The Mind's Funfair", 'Four booths that fool you, then show you the trick.', cover_bias),
      ('linguaggio/en/', 'Twisted Words', 'A parrot newspaper editor fools you with words.', cover_parole),
      ('troll/en/', 'Troll Catcher', 'A sticker album against the tricks in comments.', cover_troll),
      ('candor/en/', 'Candor', 'Watch a face change. Lie or truth? No one can tell.', cover_candor),
      ('elementi/en/', 'The Elements Game', 'All 118 elements as characters, with atoms in 3D.', cover_elementi),
      ('particelle/en/', 'The Particle Zoo', '17 particles and four forces, along a trail of seventeen missions.', cover_particelle),
      ('mac/?lang=en', '1-bit Game Room', 'Fighting chess, air hockey at the bar and a sword-fighting escape.', cover_scacchi)]),
}

ZOOM = "if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){document.querySelector('meta[name=viewport]').content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false})}"

CSS = """/* Hallmark · v2.0.0 · redesign: full · genre: playful · theme: brand (mariomele.com: deep violet, indigo, saffron, warm paper, Geist) · shape: index on shelves · hero: Banner · nav: edge-aligned · footer: mast · signature: Mario's M wearing Mario's glasses, its eyes follow you */
/* Hallmark · pre-emit critique: P5 H4 E4 S5 R4 V4 · weakest: H, thirteen covers shout together; grouped on four shelves, one line each */
/* waive 80 · the covers are the games' own box art, the M is the owner's logo */
/* waive 44c 58 · an index: the first shelf belongs on the first screen, the list is the reason to come */
:root{--night:#241b63;--ink:#17113f;--soft:#5b5677;--paper:#f4eee0;--line:#dcd3bf;--saffron:#f2a900;--saffron-lt:#ffc93c;--saffron-dk:#b97700;--dim:#d5cfee;--edge:#8f86d6;--focus:#4a3fe0;--shade:#17113f33;--display:Geist,system-ui,sans-serif;--text:Geist,system-ui,sans-serif}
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
.lead{margin:20px 0 28px;color:var(--dim);font-size:21px;text-wrap:balance}
.jump{display:flex;flex-wrap:wrap;gap:8px;max-width:400px}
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
.it-only{font:500 16px var(--text);color:var(--soft)}
@media(hover:hover){.game:hover .box{transform:translateY(-8px) rotate(-1.2deg)}.game:hover h3 a{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}}
.game:active .box{transform:none}
footer .in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px);gap:24px 48px;align-items:center}
footer p{margin:0;color:var(--dim)}footer .by{font:600 clamp(36px,5vw,64px)/1 var(--display);letter-spacing:-.045em;color:var(--paper);margin-bottom:24px}
footer a{color:inherit;text-underline-offset:.14em;text-decoration-thickness:3px}footer .by a{color:var(--saffron)}footer a:hover{text-decoration-thickness:5px}
footer img{display:block;width:100%;height:auto;margin-top:40px}
@media(max-width:860px){
.hero{gap:24px;padding:8px 0 40px}
.shelf{padding-bottom:48px}h2{margin-bottom:16px}main{padding-top:40px}
.row,.row.four{--n:2;padding:0 8px;gap:32px 24px}.game::before{left:-16px;right:-16px}}
@media(max-width:600px){.in{width:min(100% - 32px,1160px)}
.hero{grid-template-columns:minmax(0,1fr)}.emme{width:74%;order:-1}.lead{margin:12px 0 20px}.pill{font-size:15px;padding:8px 12px}
.row,.row.four{--n:1;gap:0;padding:0}
.game{grid-template-columns:132px minmax(0,1fr);grid-template-rows:auto;gap:16px;align-items:center;padding:12px 0;border-top:2px solid var(--line)}.game::before{display:none}
.box{border-radius:12px}.txt{padding:0}h3{font-size:19px}.txt p{font-size:16px;line-height:1.35}
footer .in{grid-template-columns:minmax(0,1fr);padding-top:48px}footer img{margin-top:0}}
@media(max-width:360px){.logo{gap:8px;font-size:18px}.logo img{width:36px;height:36px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.box,.pill,.pup{transition:none}.game:hover .box{transform:none}}"""

# the pupils look at the pointer (or at the last touch)
OCCHI = "if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const m=document.querySelector('.emme'),p=[...m.querySelectorAll('.pup')];addEventListener('pointermove',e=>{const r=m.getBoundingClientRect(),k=1322/r.width;p.forEach(c=>{const x=(e.clientX-r.x)*k-(+c.getAttribute('cx')-34),y=(e.clientY-r.y)*k-300,d=Math.hypot(x,y)||1,q=Math.min(60,d/6);c.style.transform=`translate(${x/d*q-34}px,${y/d*q}px)`})},{passive:true})}"

def page(t):
    b = t['base']
    games = {g[0].split('/')[0]: g for g in t['P']}
    def card(k):
        href, name, txt, cov = games[k]
        return (f'<li class="game"><div class="box">{cov(t)}</div><div class="txt"><h3><a href="{b}{href}">{html.escape(name)}</a>{t["it_only"] if k == "mathgames" else ""}</h3>'
                f'<p>{html.escape(txt)}</p></div></li>\n')
    shelves = ''.join(f'<section class="shelf" id="{i}" aria-labelledby="h-{i}"><h2 id="h-{i}">{name}</h2>\n<ul class="row{" four" if len(ks) == 4 else ""}">\n{"".join(map(card, ks))}</ul></section>\n'
                      for i, name, ks in t['S'])
    jump = ''.join(f'<a class="pill" href="#{i}">{name}</a>' for i, name, _ in t['S'])
    return f'''<!doctype html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t['title']}</title>
<meta name="description" content="{t['desc']}"><meta name="author" content="Mario Mele">
<link rel="icon" href="{b}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{b}apple-touch-icon.png">
<link rel="canonical" href="{t['url']}">
<link rel="alternate" hreflang="it" href="https://mariomele.github.io/edu/"><link rel="alternate" hreflang="en" href="https://mariomele.github.io/edu/en/">
<meta property="og:title" content="{t['title']}"><meta property="og:description" content="{t['desc']}"><meta property="og:type" content="website"><meta property="og:url" content="{t['url']}"><meta property="og:image" content="https://mariomele.github.io/edu/{t['og']}?v=4"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&family=Geist:wght@400..700&family=Nunito:wght@800&display=swap" rel="stylesheet">
<style>
{CSS}
</style>
</head>
<body>
<div class="top"><header class="bar in"><span class="logo"><img src="{b}favicon.svg" alt="" width="44" height="44"><span>Mario Mele <b>Edu</b></span></span><a class="pill" href="{t['other']}" hreflang="{t['other_lang']}" lang="{t['other_lang']}">{t['other_lab']}</a></header>
<div class="hero in"><div><h1>{t['h1']}</h1>
<p class="lead">{t['lead']}</p>
<nav class="jump" aria-label="{t['nav']}">{jump}</nav></div>
<svg class="emme" viewBox="0 0 1322 794" aria-hidden="true">{emme()}</svg></div></div>
<main class="in">
{shelves}</main>
<footer><div class="in"><div><p class="by">{t['by']} <a href="https://mariomele.com/" rel="author">Mario&nbsp;Mele</a></p><p><span lang="la">Ludendo docere</span><br>{t['cap']}</p></div><img src="{b}mario.webp" alt="Mario Mele" width="1000" height="777" loading="lazy"></div></footer>
<script>
// installed as an app: no pinch or double-tap zoom
{ZOOM}
{OCCHI}
</script>
</body>
</html>
'''

def og(t):
    # Mario's name and his M, then one box from each shelf in turn, on a plank that runs off the edge
    cov = {g[0].split('/')[0]: g[3] for g in t['P']}
    covers = ''.join(f'<div class="c">{cov[k](t)}</div>' for r in zip(*(ks for *_, ks in t['S'])) for k in r)
    return f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@700&family=Geist:wght@400..700&family=Nunito:wght@800&display=block" rel="stylesheet"><style>
*{{box-sizing:border-box}}html,body{{margin:0;width:1200px;height:630px;overflow:hidden}}body{{background:#241b63;color:#f4eee0;position:relative}}
.t{{position:absolute;left:48px;top:44px;width:680px;font:600 112px/.94 Geist;letter-spacing:-.05em}}.s{{position:absolute;left:54px;top:286px;font:500 29px/1.3 Geist;color:#d5cfee}}
.m{{position:absolute;right:56px;top:52px;width:410px;overflow:visible}}
.r{{position:absolute;left:48px;top:402px;display:flex;gap:18px}}.p{{position:absolute;left:0;right:0;top:552px;height:30px;background:linear-gradient(#ffc93c 0 6px,#f2a900 6px 24px,#b97700 24px)}}
.c{{flex:none;width:200px;border-radius:10px 10px 3px 3px;overflow:hidden}}.c svg{{display:block;width:100%;height:auto}}
</style></head><body><div class="t">{t['h1']}</div><div class="s">{t['lead']}</div><svg class="m" viewBox="0 0 1322 794">{emme()}</svg><div class="r">{covers}</div><div class="p"></div></body></html>'''

if __name__ == '__main__':
    # every game is on one shelf, in both languages
    for t in T.values():
        assert sorted(k for *_, ks in t['S'] for k in ks) == sorted(g[0].split('/')[0] for g in t['P'])
    (ROOT / 'en').mkdir(exist_ok=True)
    (ROOT / 'favicon.svg').write_text(icona(340))
    (ROOT / 'index.html').write_text(page(T['it']))
    (ROOT / 'en/index.html').write_text(page(T['en']))
