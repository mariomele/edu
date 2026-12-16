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
  // doodles laid over a finished octopus, drawn on its own geometry: square -.5..+.5, tentacles as in FIGURE
  const DISEGNI = {
    pesce: '<g transform="rotate(45)"><path d="M-.71 0Q.2-.62 1.05 0Q.2.62-.71 0ZM-.71 0L-1.41-.71V.71Z" class="corpo"/><circle cx=".62" cy="-.12" r=".07" class="occhio"/></g>',
    pistola: '<path d="M-.75.27H1.6V.68H-.22V1.5H-.75Z" class="corpo"/><path d="M.08.68Q.08.98-.22.98" class="tratto"/>',
    cappello: '<path d="M-1.6.5Q0 .82 1.6.5M-.5.55V-.38Q0-.68.5-.38V.55" class="corpo"/><path d="M-.5.22H.5" class="tratto"/>',
    galassia: '<path d="M0.12 -0.02 L0.17 -0 L0.22 0.02 L0.26 0.06 L0.3 0.1 L0.33 0.16 L0.35 0.22 L0.35 0.29 L0.35 0.37 L0.33 0.45 L0.3 0.53 L0.25 0.61 L0.19 0.68 L0.12 0.74 L0.03 0.8 L-0.07 0.85 L-0.18 0.88 L-0.3 0.9 L-0.43 0.9 L-0.56 0.88 L-0.69 0.85 L-0.83 0.79 L-0.95 0.71 L-1.08 0.62 L-1.19 0.5 L-1.29 0.37 L-1.37 0.22 L-1.43 0.06 L-1.48 -0.12 L-1.5 -0.31 L-1.5 -0.5M-0.12 0.02 L-0.17 0 L-0.22 -0.02 L-0.26 -0.06 L-0.3 -0.1 L-0.33 -0.16 L-0.35 -0.22 L-0.35 -0.29 L-0.35 -0.37 L-0.33 -0.45 L-0.3 -0.53 L-0.25 -0.61 L-0.19 -0.68 L-0.12 -0.74 L-0.03 -0.8 L0.07 -0.85 L0.18 -0.88 L0.3 -0.9 L0.43 -0.9 L0.56 -0.88 L0.69 -0.85 L0.83 -0.79 L0.95 -0.71 L1.08 -0.62 L1.19 -0.5 L1.29 -0.37 L1.37 -0.22 L1.43 -0.06 L1.48 0.12 L1.5 0.31 L1.5 0.5" class="tratto"/><circle r=".09" class="occhio"/><circle cx="1.1" cy="-.95" r=".05" class="occhio"/><circle cx="-1.15" cy=".95" r=".05" class="occhio"/>',
    aereo: '<g transform="rotate(45)"><path d="M0-1.05Q.16-.8.13.2L.07 1.3H-.07L-.13.2Q-.16-.8 0-1.05ZM-.13.18L-1.41.71L-.13.5M.13.18L1.41.71L.13.5M-.07 1.15L-.42 1.38M.07 1.15L.42 1.38" class="corpo"/></g>',
    coniglietto: '<path d="M-.5-.42C-.75-.9-.7-1.5-.5-1.5S-.25-.9-.33-.45M.5-.42C.75-.9.7-1.5.5-1.5S.25-.9.33-.45" class="corpo"/><circle cy=".05" r=".55" class="corpo"/><circle cx="-.2" cy="-.05" r=".06" class="occhio"/><circle cx=".2" cy="-.05" r=".06" class="occhio"/><circle cy=".18" r=".05" class="occhio"/>'
  };
  function forma(r, c, e1, e2) {
    const [r1, c1, a1] = angolo(r, c, e1), [r2, c2, a2] = angolo(r, c, e2);
    if (r1 === r2 && c1 === c2) return 0;                          // pesce: both from one corner
    if (r1 !== r2 && c1 !== c2) return a1 === a2 ? 3 : 4;          // opposite corners: galassia or aereo
    const lato = r1 === r2 ? 'h' : 'v';                            // adjacent corners share a side
    return a1 === lato && a2 === lato ? 2 : a1 !== lato && a2 !== lato ? 5 : 1;   // cappello, coniglietto, pistola
  }
  {
    const t = tentacoli(4, 4), n = [0, 0, 0, 0, 0, 0];
    t.forEach((a, i) => t.slice(i + 1).forEach(b => n[forma(4, 4, a, b)]++));
    console.assert(n.join() === '4,8,4,4,4,4', 'polpo: le 28 coppie di tentacoli nelle sei forme');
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
    chips: ['1 o 2 giocatori', '15 minuti', 'territorio', 'aree'],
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
      const FIGURE = [[[0, 0, 'h'], [0, 0, 'v']], [[1, 0, 'v'], [1, 1, 'h']], [[1, 0, 'h'], [1, 1, 'h']], [[0, 0, 'h'], [1, 1, 'h']], [[0, 0, 'h'], [1, 1, 'v']], [[0, 0, 'v'], [0, 1, 'v']]];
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
      const usabile = (e, q = p) => libera(e) || (opz.mie && lin[e] === q);
      // a move must add at least one new line, or the variant would never end
      const valida = (r, c, q = p) => quadrato(r, c).every(e => usabile(e, q)) && tentacoli(r, c).filter(e => usabile(e, q)).length >= 2 &&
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
        // a see-through doodle of the shape lands on the octopus itself, turned and mirrored like it, then fades
        {
          const [r, c] = cella, X = O + c * P + P / 2, Y = O + r * P + P / 2;
          const seg = ([cr, cc, ax]) => { const x = cc - .5, y = cr - .5; return [x, y, x + (ax === 'h' ? (cc ? 1 : -1) : 0), y + (ax === 'v' ? (cr ? 1 : -1) : 0)]; };
          const vero = presi.length ? presi : [];
          const chiave = segs => segs.map(([a, b, c2, d]) => [a, b, c2, d].map(v => Math.round(v * 2)).join()).sort().join('|');
          const voluto = chiave(vero.map(e => { const [x1, y1, x2, y2] = xy(e), q = [(x1 - X) / P, (y1 - Y) / P, (x2 - X) / P, (y2 - Y) / P]; const [cr, cc] = angolo(r, c, e); const cx0 = cc - .5, cy0 = cr - .5; return Math.abs(q[0] - cx0) + Math.abs(q[1] - cy0) < .01 ? q : [q[2], q[3], q[0], q[1]]; }));
          // the 8 symmetries of the square: find the one that turns the book figure into this octopus
          const SIM = [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0], [-1, 0, 0, 1], [1, 0, 0, -1], [0, 1, 1, 0], [0, -1, -1, 0]];
          const m = SIM.find(([a, b, c2, d]) => chiave(FIGURE[f].map(seg).map(([x1, y1, x2, y2]) => [a * x1 + b * y1, c2 * x1 + d * y1, a * x2 + b * y2, c2 * x2 + d * y2])) === voluto) || SIM[0];
          const g = S('g', { style: `pointer-events:none;--c:var(--p${p + 1});--bg:var(--p${p + 1}-bg)`, 'aria-hidden': 'true' }, svg);
          g.innerHTML = `<g class="sopra"><g transform="matrix(${m[0] * P} ${m[2] * P} ${m[1] * P} ${m[3] * P} ${X} ${Y})">${DISEGNI[FORME[f][0]]}</g><text x="${Math.min(Math.max(X, 60), 340)}" y="${Math.max(Y - P * 1.75, 16)}" class="scritta">${FORME[f][0]}!</text></g>`;
          setTimeout(() => g.remove(), 1700);
        }

        cella = null; presi = [];
        const pt = aggiorna();
        // with the variant one player can be stuck while the other still has moves: then the turn comes back
        const puo = q => Array.from({ length: C * C }, (_, i) => i).some(i => valida(Math.floor(i / C), i % C, q)), salta = !puo(1 - p);
        if (salta && !puo(p)) {
          finito = true; disegnaScelta();
          ui.fine(pt[0] === pt[1] ? 'Pareggio!' : `Vince ${NOMI[pt[0] > pt[1] ? 0 : 1]}!`);
          return ui.dici(`Non ci sono più mosse. Territorio: ${pt[0]} a ${pt[1]}.`);
        }
        if (!salta) p = 1 - p;
        ui.turno(p); ui.dici(detto + (salta ? ` ${NOMI[1 - p]} non ha mosse: gioca ancora ${NOMI[p]}.` : ' Ora tocca un quadratino libero.'));
        disegnaScelta();
      }
      ui.dici('Tocca un quadratino libero.');
      aggiorna(); disegnaScelta(); disegnaBestiario();

      // every octopus q can draw: { r, c, due: the two tentacles }
      const polpi = q => {
        const out = [];
        for (let r = 0; r < C; r++) for (let c = 0; c < C; c++) {
          const corpo = quadrato(r, c); if (!corpo.every(e => usabile(e, q))) continue;
          const t = tentacoli(r, c).filter(e => usabile(e, q));
          t.forEach((e, i) => t.slice(i + 1).forEach(f => { if ([...corpo, e, f].some(libera)) out.push({ r, c, due: [e, f] }); }));
        }
        return out;
      };
      const righe = m => [...quadrato(m.r, m.c), ...m.due];
      // runs fn with octopus m of player q on the board, then takes it off
      const con = (m, q, fn) => { const nuove = righe(m).filter(libera); for (const e of nuove) lin[e] = q; const v = fn(); for (const e of nuove) delete lin[e]; return v; };
      const saldo = q => { let s = 0; for (const row of territori(lin)) for (const v of row) if (v !== null) s += v === q ? 1 : -1; return s; };
      // q's balance after drawing m. An octopus that meets q's lines in fewer than two dots cannot close a new fence: it only wins its own square
      const voti = q => {
        const own = territori(lin), ora = saldo(q), miei = new Set();
        for (const e in lin) if (lin[e] === q) capi(e).forEach(k => miei.add(k));
        return m => new Set(righe(m).flatMap(capi).filter(k => miei.has(k))).size < 2 ? ora + (own[m.r][m.c] === q ? 0 : own[m.r][m.c] === null ? 1 : 2) : con(m, q, () => saldo(q));
      };
      const capi = e => { const [t, r, c] = e.split(' ').map((v, i) => i ? +v : v); return [r + ',' + c, t === 'h' ? r + ',' + (c + 1) : r + 1 + ',' + c]; };
      return facile => {
        const mie = polpi(p), voto = voti(p), tocca = new Set();
        for (const e in lin) if (lin[e] === p) capi(e).forEach(k => tocca.add(k));
        // first glance: territory won at once, then tentacles that reach its own lines and may close a fence later
        const primo = m => voto(m) + .1 * m.due.filter(e => capi(e).every(k => tocca.has(k) || [[m.r, m.c], [m.r, m.c + 1], [m.r + 1, m.c], [m.r + 1, m.c + 1]].some(q => q.join() === k))).length;
        let scelta;
        if (facile) scelta = migliore(mie, primo, true);
        else {
          // the few best, plus those that spoil the opponent's best octopus, judged after the opponent's best answer
          const ordina = (l, voto) => l.map(m => [voto(m), m]).sort((a, b) => b[0] - a[0]);
          const buone = ordina(mescola(mie), primo), ora = saldo(1 - p);
          const [g, sua] = ordina(polpi(1 - p), voti(1 - p))[0] || [ora];
          const rovina = sua && g - ora > 1 ? buone.filter(([, m]) => righe(m).some(e => righe(sua).includes(e))).slice(0, 4) : [];
          const finaliste = new Map([...buone.slice(0, 4), ...rovina].map(([v, m]) => [m, v]));
          scelta = migliore([...finaliste.keys()], m => con(m, p, () => {
            const sue = polpi(1 - p);
            return (sue.length ? -Math.max(...sue.map(voti(1 - p))) : saldo(p)) + .1 * (finaliste.get(m) % 1);
          }));
        }
        cella = [scelta.r, scelta.c]; presi = [scelta.due[0]];
        scegli(scelta.due[1]);
      };
    }
  });
})();
