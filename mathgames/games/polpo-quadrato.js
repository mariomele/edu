/* Polpo quadrato · Walter Joris, "100 Strategic Games for Pen and Paper", n. 90 */
(() => {
  const C = 8;                                    // 9×9 dots → 8×8 cells
  // edges: "h r c" joins dot (r,c)-(r,c+1); "v r c" joins dot (r,c)-(r+1,c)
  const ok = e => { const [t, r, c] = e.split(' '); return t === 'h' ? r >= 0 && r <= C && c >= 0 && c < C : r >= 0 && r < C && c >= 0 && c <= C; };
  const quadrato = (r, c) => [`h ${r} ${c}`, `h ${r + 1} ${c}`, `v ${r} ${c}`, `v ${r} ${c + 1}`];
  const tentacoli = (r, c) => [`h ${r} ${c - 1}`, `v ${r - 1} ${c}`, `h ${r} ${c + 1}`, `v ${r - 1} ${c + 1}`,
    `h ${r + 1} ${c - 1}`, `v ${r + 1} ${c}`, `h ${r + 1} ${c + 1}`, `v ${r + 1} ${c + 1}`].filter(ok);

  // the six shapes named in the book, from where the two tentacles leave the square
  const FORME = [['pesce', 'un'], ['pistola', 'una'], ['cappello', 'un'], ['galassia', 'una'], ['aereo', 'un'], ['coniglietto', 'un']];
  // tentacle edge → [corner row 0|1, corner col 0|1, axis 'h'|'v']
  const angolo = (r, c, e) => { const [t, a, b] = e.split(' ').map((v, i) => i ? +v : v); return t === 'h' ? [a - r, b < c ? 0 : 1, 'h'] : [a < r ? 0 : 1, b - c, 'v']; };
  // doodles that pop up for a moment over a finished octopus, drawn in a -45..45 box
  const DISEGNI = {
    pesce: '<path d="M-32 0Q-2-26 24 0Q-2 26-32 0Z" class="corpo"/><path d="M24 0L40-15V15Z" class="corpo"/><path d="M-12-12Q-6 0-12 12" class="tratto"/><circle cx="-22" cy="-4" r="3.5" class="occhio"/>',
    pistola: '<path d="M-36-16H26V-2H8L14 26H0L-6-2H-36Z" class="corpo"/><path d="M-6 6Q0 14 6 6" class="tratto"/><path d="M-36-10H-44" class="tratto"/>',
    cappello: '<path d="M-42 14Q0 28 42 14Q0 2-42 14Z" class="corpo"/><path d="M-22 12V-16Q0-30 22-16V12Z" class="corpo"/><path d="M-22 4Q0 12 22 4" class="tratto"/>',
    galassia: '<circle r="7" class="corpo"/><path d="M2.0 0.0 L2.7 0.7 L3.2 1.7 L3.2 3.0 L2.8 4.4 L1.9 5.7 L0.5 6.8 L-1.4 7.5 L-3.5 7.6 L-5.8 7.2 L-8.0 6.0 L-10.0 4.1 L-11.5 1.6 L-12.3 -1.3 L-12.4 -4.6 L-11.5 -8.0 L-9.7 -11.2 L-7.0 -14.0 L-3.5 -16.0 L0.6 -17.2 L5.1 -17.3 L9.6 -16.1 L13.9 -13.8 L17.6 -10.4 L20.4 -5.9 L22.0 -0.7 L22.3 4.9 L21.1 10.6 L18.4 16.0 L14.3 20.7 L9.0 24.4 L2.8 26.7 L-4.0 27.3 L-11.0 26.2 L-17.6 23.3 L-23.4 18.7 L-28.1 12.7 L-31.1 5.5 L-32.3 -2.4 L-31.5 -10.6 L-28.5 -18.5 L-23.6 -25.6 L-16.9 -31.3 L-8.8 -35.3 L0.2 -37.2 L9.6 -36.8 L18.8 -34.0" class="tratto"/><path d="M-2.0 0.0 L-2.7 -0.7 L-3.2 -1.7 L-3.2 -3.0 L-2.8 -4.4 L-1.9 -5.7 L-0.5 -6.8 L1.4 -7.5 L3.5 -7.6 L5.8 -7.2 L8.0 -6.0 L10.0 -4.1 L11.5 -1.6 L12.3 1.3 L12.4 4.6 L11.5 8.0 L9.7 11.2 L7.0 14.0 L3.5 16.0 L-0.6 17.2 L-5.1 17.3 L-9.6 16.1 L-13.9 13.8 L-17.6 10.4 L-20.4 5.9 L-22.0 0.7 L-22.3 -4.9 L-21.1 -10.6 L-18.4 -16.0 L-14.3 -20.7 L-9.0 -24.4 L-2.8 -26.7 L4.0 -27.3 L11.0 -26.2 L17.6 -23.3 L23.4 -18.7 L28.1 -12.7 L31.1 -5.5 L32.3 2.4 L31.5 10.6 L28.5 18.5 L23.6 25.6 L16.9 31.3 L8.8 35.3 L-0.2 37.2 L-9.6 36.8 L-18.8 34.0" class="tratto"/><circle cx="34" cy="-30" r="2" class="occhio"/><circle cx="-36" cy="28" r="2" class="occhio"/><circle cx="-30" cy="-34" r="1.6" class="occhio"/>',
    aereo: '<path d="M-6-3L-16-34H-2L14-3ZM-6 3L-16 34H-2L14 3Z" class="corpo"/><path d="M-30-3L-40-18H-32L-22-3Z" class="corpo"/><path d="M-40 0Q-36-7 30-5Q42 0 30 5Q-36 7-40 0Z" class="corpo"/><circle cx="26" cy="-1" r="2.5" class="occhio"/>',
    coniglietto: '<ellipse cx="-9" cy="-22" rx="6" ry="18" class="corpo"/><ellipse cx="9" cy="-22" rx="6" ry="18" class="corpo"/><circle cy="10" r="20" class="corpo"/><circle cx="-7" cy="6" r="2.8" class="occhio"/><circle cx="7" cy="6" r="2.8" class="occhio"/><path d="M-3 14L0 17L3 14M0 17V20" class="tratto"/>'
  };
  function forma(r, c, e1, e2) {
    const [r1, c1, a1] = angolo(r, c, e1), [r2, c2, a2] = angolo(r, c, e2);
    if (r1 === r2 && c1 === c2) return 0;                          // pesce: both from one corner
    if (r1 !== r2 && c1 !== c2) return a1 === a2 ? 3 : 1;          // opposite corners: galassia or pistola
    const lato = r1 === r2 ? 'h' : 'v';                            // adjacent corners share a side
    return a1 === lato && a2 === lato ? 2 : a1 !== lato && a2 !== lato ? 5 : 4;   // cappello, coniglietto, aereo
  }
  {
    const t = tentacoli(4, 4), n = [0, 0, 0, 0, 0, 0];
    t.forEach((a, i) => t.slice(i + 1).forEach(b => n[forma(4, 4, a, b)]++));
    console.assert(n.join() === '4,4,4,4,8,4', 'polpo: le 28 coppie di tentacoli nelle sei forme');
  }

  // cell → player that encloses it with its own lines (the smallest enclosure wins)
  function territori(lin) {
    const own = Array.from({ length: C }, () => Array(C).fill(null)), size = Array.from({ length: C }, () => Array(C).fill(Infinity));
    for (const p of [0, 1]) {
      const muro = e => lin[e] === p;
      const passi = (r, c) => [[r - 1, c, `h ${r} ${c}`], [r + 1, c, `h ${r + 1} ${c}`], [r, c - 1, `v ${r} ${c}`], [r, c + 1, `v ${r} ${c + 1}`]].filter(([, , e]) => !muro(e));
      const fuori = new Set(), coda = [];
      for (let r = 0; r < C; r++) for (let c = 0; c < C; c++)
        if (passi(r, c).some(([rr, cc]) => rr < 0 || cc < 0 || rr >= C || cc >= C)) { fuori.add(r * C + c); coda.push([r, c]); }
      while (coda.length) { const [r, c] = coda.pop(); for (const [rr, cc] of passi(r, c)) if (rr >= 0 && cc >= 0 && rr < C && cc < C && !fuori.has(rr * C + cc)) { fuori.add(rr * C + cc); coda.push([rr, cc]); } }
      const visto = new Set(fuori);
      for (let r = 0; r < C; r++) for (let c = 0; c < C; c++) {
        if (visto.has(r * C + c)) continue;
        const comp = [[r, c]]; visto.add(r * C + c);
        for (let i = 0; i < comp.length; i++) for (const [rr, cc] of passi(...comp[i])) if (!visto.has(rr * C + cc)) { visto.add(rr * C + cc); comp.push([rr, cc]); }
        for (const [rr, cc] of comp) if (comp.length < size[rr][cc]) { size[rr][cc] = comp.length; own[rr][cc] = p; }
      }
    }
    return own;
  }
  {
    const lin = {}; quadrato(3, 3).forEach(e => lin[e] = 1);
    const t = territori(lin);
    console.assert(t[3][3] === 1 && t.flat().filter(x => x !== null).length === 1, 'polpo: un polpo vale un quadratino');
    quadrato(0, 0).concat(['h 0 1', 'h 2 0', 'h 2 1', 'v 1 0', 'v 0 2', 'v 1 2']).forEach(e => lin[e] = 0);
    const u = territori(lin);
    console.assert(u[0][0] === 0 && u[1][1] === 0 && u[0][1] === 0 && u[1][0] === 0, 'polpo: area 2×2 chiusa dal blu');
  }

  GIOCHI.push({
    id: 'polpo-quadrato',
    nome: 'Polpo quadrato',
    frase: 'Ogni mossa è un quadratino con due tentacoli. Chiudi più territorio dell\'altro.',
    chips: ['2 giocatori', '15 minuti', 'territorio', 'aree'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g class="inchiostro">${[15,45,75,105].flatMap(x=>[15,45,75].map(y=>`<circle cx="${x}" cy="${y}" r="3"/>`)).join('')}</g><g stroke-width="4" stroke-linecap="round" style="fill:none"><path class="c0" d="M15 45H45V75H15ZM15 45V15M45 75H75"/><path class="c1" d="M75 15H105V45H75ZM75 15V45M105 45V75M75 15H45"/></g></svg>`,
    regole: [
      'La griglia ha 9 × 9 puntini. A turno, ognuno disegna un polpo quadrato del suo colore.',
      'Un polpo è un quadratino 1 × 1 con due tentacoli: due righe lunghe un passo che partono dagli angoli del quadratino. Tocca un quadratino libero, poi scegli i due tentacoli.',
      'Secondo dove partono i tentacoli, il polpo ha un nome: pesce, pistola, cappello, galassia, aereo o coniglietto. Le sei forme sono disegnate sotto il tavolo.',
      'Le righe non si possono sovrapporre a nessuna riga già disegnata (con la variante attiva, puoi passare sulle tue righe ma non su quelle dell\'avversario).',
      'Ogni zona chiusa tutta dal tuo colore è tua: ogni polpo conquista almeno il suo quadratino.',
      'Si gioca finché ci sono mosse possibili. Vince chi ha più quadratini di territorio.'
    ],
    perche: 'È un gioco di aree e confini: con sei righe a mossa devi decidere se chiudere subito un quadratino sicuro o lanciare tentacoli per recintare una zona grande. E basta un solo tentacolo avversario messo nel punto giusto per bucare un recinto, perché le righe non si possono sovrapporre.',
    opzioni: [{ id: 'mie', testo: 'Variante: puoi sovrapporti alle tue righe, non a quelle dell\'avversario' }],
    viewBox: '0 0 400 500',
    avvio(svg, ui, opz) {
      const P = 44, O = 24;
      const xy = e => { const [t, r, c] = e.split(' ').map((v, i) => i ? +v : v); return t === 'h' ? [O + c * P, O + r * P, O + (c + 1) * P, O + r * P] : [O + c * P, O + r * P, O + c * P, O + (r + 1) * P]; };
      // pencil hatching for territory, one pattern per player
      S('defs', {}, svg).innerHTML = [0, 1].map(i => `<pattern id="tratto${i}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(${i ? -45 : 45})"><rect width="8" height="8" style="fill:var(--p${i + 1}-bg)"/><line x1="0" y1="0" x2="0" y2="8" style="stroke:var(--p${i + 1});opacity:.35" stroke-width="2.5"/></pattern>`).join('');
      S('rect', { x: O - 12, y: O - 12, width: C * P + 24, height: C * P + 24, rx: 10, class: 'mano matita', 'stroke-width': 2, style: 'fill:none' }, svg);
      const terre = S('g', {}, svg), corpi = S('g', {}, svg);
      const linee = S('g', { class: 'mano', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      S('g', { class: 'inchiostro' }, svg).innerHTML = Array.from({ length: (C + 1) ** 2 }, (_, i) => `<circle cx="${O + (i % (C + 1)) * P}" cy="${O + Math.floor(i / (C + 1)) * P}" r="3"/>`).join('');
      const punte = S('g', {}, svg), occhi = S('g', {}, svg);
      // an octopus body: tinted square with two eyes and a small mouth
      const corpo = (r, c, g, ghost) => S('rect', { x: O + c * P + 3, y: O + r * P + 3, width: P - 6, height: P - 6, rx: 3, class: ghost ? 'ghost' : 'bg' + p, style: ghost ? 'opacity:.35' : '' }, g);
      const viso = (r, c, g) => {
        const x = O + c * P + P / 2, y = O + r * P + P / 2;
        for (const dx of [-7, 7]) {
          S('circle', { cx: x + dx, cy: y - 3, r: 5, style: 'fill:var(--sheet);stroke:var(--ink)', 'stroke-width': 1.5 }, g);
          S('circle', { cx: x + dx + 1, cy: y - 2, r: 2.3, style: 'fill:var(--ink)' }, g);
        }
        S('path', { d: `M${x - 4} ${y + 7}q4 3 8 0`, style: 'fill:none;stroke:var(--ink)', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, g);
      };
      // the free end of a tentacle (the end that is not a corner of the body) gets a sucker
      const punta = (e, r, c) => {
        const [x1, y1, x2, y2] = xy(e), angolo = (x, y) => (x === O + c * P || x === O + (c + 1) * P) && (y === O + r * P || y === O + (r + 1) * P);
        return angolo(x1, y1) ? [x2, y2] : [x1, y1];
      };
      const scelta = S('g', {}, svg), celle = S('g', {}, svg);
      const lin = {}, conta = FORME.map(() => [0, 0]);
      let ultima = -1, chi = 0, provo = -1;
      // bestiary under the board: the six shapes as in the book, with how many each player drew
      const bestiario = S('g', {}, svg);
      const FIGURE = [[[0, 0, 'h'], [0, 0, 'v']], [[0, 0, 'h'], [1, 1, 'v']], [[1, 0, 'h'], [1, 1, 'h']], [[0, 0, 'h'], [1, 1, 'h']], [[1, 0, 'v'], [1, 1, 'h']], [[0, 0, 'v'], [0, 1, 'v']]];
      function disegnaBestiario() {
        bestiario.innerHTML = '';
        FORME.forEach(([nome], i) => {
          const W = 64, x0 = 8 + i * W, u = 13, sx = x0 + W / 2 - u / 2, sy = 418, g = S('g', {}, bestiario), su = i === ultima || i === provo, k = i === provo ? p : chi;
          S('rect', { x: x0 + 2, y: 396, width: W - 4, height: 100, rx: 8, class: 'mano', 'stroke-width': 2, style: `fill:var(--${su ? (k ? 'p2-bg' : 'p1-bg') : 'sheet'});stroke:var(--${su ? (k ? 'p2' : 'p1') : 'line'})` }, g);
          const tratto = S('g', { style: `fill:none;stroke:var(--${su ? (k ? 'p2' : 'p1') : 'ink'})`, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
          S('rect', { x: sx, y: sy, width: u, height: u }, tratto);
          for (const [cr, cc, ax] of FIGURE[i]) { const x = sx + cc * u, y = sy + cr * u; S('line', { x1: x, y1: y, x2: x + (ax === 'h' ? (cc ? u : -u) : 0), y2: y + (ax === 'v' ? (cr ? u : -u) : 0) }, tratto); }
          S('text', { x: x0 + W / 2, y: 464, class: 'scritta', 'font-size': 15, style: 'fill:var(--ink)' }, g).textContent = nome;
          [0, 1].forEach(q => S('text', { x: x0 + W / 2 + (q ? 12 : -12), y: 484, class: 'scritta c' + q, 'font-size': 17 }, g).textContent = conta[i][q]);
        });
      }
      let p = 0, cella = null, presi = [], finito = false;

      const libera = e => lin[e] === undefined;
      const usabile = e => libera(e) || (opz.mie && lin[e] === p);
      // a move must add at least one new line, or the variant would never end
      const valida = (r, c) => quadrato(r, c).every(usabile) && tentacoli(r, c).filter(usabile).length >= 2 &&
        (quadrato(r, c).some(libera) || tentacoli(r, c).some(libera));
      const nuovo = () => quadrato(...cella).some(libera) || presi.some(libera);

      function aggiorna() {
        const own = territori(lin), pt = [0, 0];
        terre.innerHTML = '';
        own.forEach((row, r) => row.forEach((v, c) => { if (v === null) return; pt[v]++; S('rect', { x: O + c * P + 1, y: O + r * P + 1, width: P - 2, height: P - 2, style: `fill:url(#tratto${v})` }, terre); }));
        ui.punti(pt);
        return pt;
      }
      function disegnaScelta() {
        scelta.innerHTML = ''; celle.innerHTML = '';
        if (finito) return;
        if (cella) {
          const [r, c] = cella;
          corpo(r, c, scelta, true);
          for (const e of quadrato(r, c)) { const [x1, y1, x2, y2] = xy(e); S('line', { x1, y1, x2, y2, class: 'ghost', 'stroke-width': 5, style: 'opacity:.6' }, scelta); }
          for (const e of presi) { const [x1, y1, x2, y2] = xy(e); S('line', { x1, y1, x2, y2, class: 'c' + p, 'stroke-width': 5, 'stroke-linecap': 'round' }, scelta); }
          for (const e of tentacoli(r, c).filter(e => usabile(e) && !presi.includes(e) && (presi.length === 0 || nuovo() || libera(e)))) {
            const [x1, y1, x2, y2] = xy(e), g = S('g', {}, scelta);
            S('line', { x1, y1, x2, y2, class: 'ghost', 'stroke-width': 5, 'stroke-dasharray': '4 6', style: 'opacity:.55' }, g);
            S('line', { x1, y1, x2, y2, class: 'hit', 'stroke-width': 20 }, g);
            const f = presi.length ? forma(r, c, presi[0], e) : -1;
            mossa(g, `Tentacolo ${e.startsWith('h') ? 'orizzontale' : 'verticale'} (${presi.length + 1} di 2)${f < 0 ? '' : ': fa ' + FORME[f][1] + ' ' + FORME[f][0]}`, () => scegli(e));
            if (f >= 0) {
              const su = () => { provo = f; ui.dici(`Con questo tentacolo fai ${FORME[f][1]} ${FORME[f][0]}.`); disegnaBestiario(); };
              const giu = () => { provo = -1; ui.dici('Scegli il secondo tentacolo.'); disegnaBestiario(); };
              g.addEventListener('pointerenter', su); g.addEventListener('focus', su);
              g.addEventListener('pointerleave', giu); g.addEventListener('blur', giu);
            }
          }
        }
        for (let r = 0; r < C; r++) for (let c = 0; c < C; c++) {
          if (!valida(r, c) || (cella && cella[0] === r && cella[1] === c)) continue;
          const g = S('g', {}, celle);
          S('rect', { x: O + c * P + 10, y: O + r * P + 10, width: P - 20, height: P - 20, rx: 4, class: 'ghost' }, g);
          S('rect', { x: O + c * P + 10, y: O + r * P + 10, width: P - 20, height: P - 20, class: 'hit' }, g);
          mossa(g, `Quadratino fila ${r + 1}, colonna ${c + 1}`, () => { cella = [r, c]; presi = []; ui.dici('Ora scegli due tentacoli tratteggiati.'); disegnaScelta(); });
        }
      }
      function scegli(e) {
        presi.push(e);
        if (presi.length < 2) { ui.dici('Scegli il secondo tentacolo.'); return disegnaScelta(); }
        const f = forma(...cella, ...presi);
        for (const k of [...quadrato(...cella), ...presi]) { lin[k] = p; const [x1, y1, x2, y2] = xy(k); S('line', { x1, y1, x2, y2, class: 'c' + p + ' traccia', pathLength: 1 }, linee); }
        for (const k of presi) { const [x, y] = punta(k, ...cella); S('circle', { cx: x, cy: y, r: 6, style: `fill:var(--p${p + 1})` }, punte); S('circle', { cx: x, cy: y, r: 2.4, style: 'fill:var(--sheet)' }, punte); }
        corpo(...cella, corpi); viso(...cella, occhi);
        conta[f][p]++; ultima = f; chi = p; provo = -1; disegnaBestiario();
        const detto = `${NOMI[p]} disegna ${FORME[f][1]} ${FORME[f][0]}.`;
        // the shape pops up over the board for a moment, then goes
        {
          const [r, c] = cella, cl = v => Math.min(Math.max(v, 80), 320);
          const g = S('g', { transform: `translate(${cl(O + c * P + P / 2)} ${cl(O + r * P + P / 2)})`, style: `pointer-events:none;--c:var(--p${p + 1});--bg:var(--p${p + 1}-bg)`, 'aria-hidden': 'true' }, svg);
          g.innerHTML = `<g class="appare"><circle r="62" class="fondo"/><g class="figura" transform="translate(0 -12) scale(.82)">${DISEGNI[FORME[f][0]]}</g><text y="40" class="scritta">${FORME[f][0]}!</text></g>`;
          setTimeout(() => g.remove(), 1600);
        }

        cella = null; presi = [];
        const pt = aggiorna();
        let ancora = false;
        for (let r = 0; r < C && !ancora; r++) for (let c = 0; c < C && !ancora; c++) ancora = valida(r, c);
        if (!ancora) {
          finito = true; disegnaScelta();
          ui.fine(pt[0] === pt[1] ? 'Pareggio!' : `Vince ${NOMI[pt[0] > pt[1] ? 0 : 1]}!`);
          return ui.dici(`Non ci sono più mosse. Territorio: ${pt[0]} a ${pt[1]}.`);
        }
        p = 1 - p; ui.turno(p); ui.dici(detto + ' Ora tocca un quadratino libero.');
        disegnaScelta();
      }
      ui.dici('Tocca un quadratino libero.');
      aggiorna(); disegnaScelta(); disegnaBestiario();
    }
  });
})();
