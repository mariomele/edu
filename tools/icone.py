#!/usr/bin/env python3
"""Le icone dei giochi: ognuno ha il suo personaggio, tutti portano gli occhiali di Mario (home.occhiali).

Uso: python3 tools/icone.py   scrive favicon.svg e apple-touch-icon.png (180x180) di ogni app.
Un'app nuova va aggiunta a ICONE: (sfondo, disegno dietro gli occhiali, y degli occhiali, disegno davanti), su una griglia 64x64.
"""
import subprocess
from home import ROOT, occhiali
from og import scatta

N = 'stroke="#17113f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'
UNBIT = ('#000', '#000', '#000', '#000')  # la sala giochi è in bianco e nero
SOLE = 'M32 4l5 9 9-5 1 10 10 0-4 9 9 5-9 5 4 9-10 0-1 10-9-5-5 9-5-9-9 5-1-10-10 0 4-9-9-5 9-5-4-9 10 0 1-10 9 5z'
ICONE = {
    # testa di bue: la prima A
    'alphabet': ('#3a2110', '<path d="M14 26Q2 20 7 6M50 26q12-6 7-20" fill="none" stroke="#fff1d6" stroke-width="6" stroke-linecap="round"/><path d="M13 20h38l-5 30q-14 14-28 0z" fill="#ff9a4a"/>', 31,
                 '<ellipse cx="32" cy="50" rx="11" ry="7" fill="#ffd9ae"/><circle cx="28" cy="50" r="2" fill="#3a2110"/><circle cx="36" cy="50" r="2" fill="#3a2110"/>'),
    # Razio, la calcolatrice
    'ariely': ('#1a73e8', '<rect x="9" y="5" width="46" height="55" rx="11" fill="#eaf0ff"/><rect x="15" y="10" width="34" height="11" rx="4" fill="#1c1146"/><path d="M21 14h8M21 18h8M36 13v6M33 16h6" stroke="#8dffb0" stroke-width="2"/>', 33,
               '<g><rect x="15" y="46" width="9" height="8" rx="3" fill="#1a73e8"/><rect x="27.500" y="46" width="9" height="8" rx="3" fill="#ffb02e"/><rect x="40" y="46" width="9" height="8" rx="3" fill="#ff4f2e"/></g>'),
    # una testa, due menti: a punte quella veloce, tonda quella lenta
    'bias': ('#34102c', '<path d="M32 6l-7 8-9-5 0 10-11 1 6 9-9 6 9 5-5 10 11-1 1 10 9-5 5 5z" fill="#ff7a2b"/><path d="M32 6a26 26 0 0 1 0 53z" fill="#1fb2cc"/>', 31,
             '<path d="M24 46q8 6 16 0" fill="none" stroke="#34102c" stroke-width="3.5" stroke-linecap="round"/>'),
    'bit': ('#2b6fd0', f'<path d="M32 16V8" {N}/><circle cx="32" cy="8" r="4.5" fill="#ffc93c" {N}/><rect x="4" y="28" width="56" height="16" rx="6" fill="#ff5a4e" {N}/><rect x="10" y="15" width="44" height="42" rx="13" fill="#eef1ff" {N}/>', 33,
            f'<path d="M25 49q7 5 14 0" fill="none" {N}/>'),
    'candor': ('#14161a', '<rect x="8" y="8" width="48" height="48" rx="15" fill="#ffd21f"/>', 28,
               '<path d="M22 44q10 9 20 0" fill="none" stroke="#14161a" stroke-width="4" stroke-linecap="round"/>'),
    # i quattro quadranti
    'cipolla': ('#2a2470', '<rect x="6" y="6" width="52" height="52" rx="13" fill="#fff"/><path d="M10 31V18a8 8 0 0 1 8-8h13v21z" fill="#3aa0ff"/><path d="M33 10h13a8 8 0 0 1 8 8v13H33z" fill="#2fbf71"/><path d="M10 33h21v21H18a8 8 0 0 1-8-8z" fill="#ff5a6e"/><path d="M33 33h21v13a8 8 0 0 1-8 8H33z" fill="#ffae1f"/>', 32, ''),
    # un nucleo con le orbite
    'elementi': ('#15112f', '<g fill="none" stroke-width="4"><ellipse cx="32" cy="32" rx="29" ry="11" stroke="#ff74c4" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="29" ry="11" stroke="#ffd84d" transform="rotate(-60 32 32)"/></g><circle cx="32" cy="32" r="18" fill="#3cc7f5"/>', 30,
                 '<path d="M27 43q5 4 10 0" fill="none" stroke="#15112f" stroke-width="3" stroke-linecap="round"/>'),
    # il pappagallo direttore
    'linguaggio': ('#ffd93b', '<circle cx="32" cy="36" r="23" fill="#2fbf6a"/><path d="M9 25Q32-2 55 25l-5 3Q32 14 14 28z" fill="#2b59c3"/>', 33,
                   '<path d="M23 42q9-6 18 0 1 11-9 18-10-7-9-18z" fill="#ff8a1f"/><path d="M24 47q8 4 16 0" fill="none" stroke="#1b1a17" stroke-width="2"/>'),
    # un quadretto chiuso, sul foglio
    'mathgames': ('#fbfaf4', '<path d="M0 12h64M0 32h64M0 52h64M12 0v64M32 0v64M52 0v64" stroke="#d3dff0" stroke-width="2"/><path d="M12 12h40v40H12z" fill="#7ea2f5" stroke="#2f55b5" stroke-width="5" stroke-linejoin="round"/><g fill="#c23b2a"><circle cx="12" cy="12" r="6"/><circle cx="52" cy="12" r="6"/><circle cx="12" cy="52" r="6"/><circle cx="52" cy="52" r="6"/></g>', 31, ''),
    # la stella dell'equilibrio
    'nash': ('#11624d', '<path d="M32 7l8 16 18 3-13 13 3 18-16-8-16 8 3-18L6 26l18-3z" fill="#ffd23f" stroke="#ffd23f" stroke-width="7" stroke-linejoin="round"/>', 33,
             '<path d="M27 46q5 4 10 0" fill="none" stroke="#11624d" stroke-width="3" stroke-linecap="round"/>'),
    # il fotone
    'particelle': ('#ff5d73', f'<path d="{SOLE}" fill="#ffc21a" stroke="#ffc21a" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="18" fill="#fff4b0"/>', 30,
                   '<path d="M26 43q6 5 12 0" fill="none" stroke="#2a1046" stroke-width="3" stroke-linecap="round"/>'),
    # Babbo Natale: cappello rosso, barba bianca
    'babbo': ('#16204f', '<path d="M12 24Q26-2 50 8l4 16z" fill="#e8343f"/><circle cx="52" cy="9" r="6" fill="#fff"/><circle cx="32" cy="34" r="17" fill="#ffd2b0"/><rect x="10" y="19" width="44" height="9" rx="4.500" fill="#fff"/>', 33,
              '<path d="M13 37q1 24 19 24t19-24q-5 7-11 7H24q-6 0-11-7z" fill="#fff"/><path d="M27 47q5 3 10 0" fill="none" stroke="#16204f" stroke-width="3" stroke-linecap="round"/>'),
    'troll': ('#cde564', '<path d="M14 24L9 5l18 10zM50 24l5-19-18 10z" fill="#a01f55"/><circle cx="32" cy="36" r="23" fill="#d42f74"/>', 30,
              '<path d="M18 43h28q-3 13-14 13T18 43z" fill="#1f1d18"/><path d="M27 48h10v9q0 5-5 5t-5-5z" fill="#8fe06a"/>'),
    'mac': ('#fff', '<path d="M7 5h50v44H7z" fill="#fff" stroke="#000" stroke-width="5"/><path d="M14 56h36v5H14z"/>', 26, '<path d="M26 39h12v4H26z"/>'),
    'scacchi': ('#fff', '<path d="M24 36h16l5 16H19z"/><path d="M14 52h36v9H14z"/><circle cx="32" cy="24" r="18"/>', 25, ''),
    'mac/disco': ('#fff', '<path d="M4 30v12c0 18 56 18 56 0V30z"/><ellipse cx="32" cy="29" rx="28" ry="15" fill="#fff" stroke="#000" stroke-width="5"/>', 28, ''),
    'mac/rocca': ('#fff', '<path d="M8 6h10v7h9V6h10v7h9V6h10v55H8z"/>', 29, '<path d="M24 61V51q0-7 8-7t8 7v10z" fill="#fff"/>'),
}


def icona(app, r):
    sfondo, dietro, y, davanti = ICONE[app]
    if sfondo == '#fff':  # nero su nero: un bordo bianco stacca la montatura
        vetri = f'<g stroke="#fff" fill="none"><path d="M426 300h470" stroke-width="130"/></g><circle cx="426" cy="300" r="245" fill="#fff"/><circle cx="896" cy="300" r="245" fill="#fff"/>' + occhiali(UNBIT, 0)
    else:
        vetri = occhiali(stanghe=70)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="{r}" fill="{sfondo}"/>{dietro}'
            f'<g transform="translate(32 {y}) scale(.053) translate(-661 -300)">{vetri}</g>{davanti}</svg>')


if __name__ == '__main__':
    for app in ICONE:
        (ROOT / app / 'favicon.svg').write_text(icona(app, 14))
        png = ROOT / app / 'apple-touch-icon.png'
        # Chrome non apre finestre da 180: si scatta a 720 e si riduce
        scatta('<style>body{margin:0}svg{display:block;width:720px}</style>' + icona(app, 0), png, 720, 720)
        subprocess.run(['sips', '-z', '180', '180', str(png)], check=True, capture_output=True)
        print('ok', app)
