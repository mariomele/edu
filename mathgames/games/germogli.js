/* Germogli (Sprouts) · John Conway e Michael Paterson, 1967 */
(() => {
  // intersection point of segments ab and cd, or null
  function incrocio([ax, ay], [bx, by], [cx, cy], [dx, dy]) {
    const d = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx);
    if (Math.abs(d) < 1e-9) return null;
    const t = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / d, u = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / d;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [ax + t * (bx - ax), ay + t * (by - ay)] : null;
  }
  console.assert(incrocio([0, 0], [10, 10], [0, 10], [10, 0])?.join() === '5,5' && incrocio([0, 0], [1, 0], [0, 1], [1, 1]) === null, 'germogli: incroci');
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  // half-way point of a curve, and its two halves
  function dividi(path) {
    const tot = path.slice(1).reduce((s, q, i) => s + dist(q, path[i]), 0);
    let s = 0, k = 1;
    for (; k < path.length - 1; k++) { const d = dist(path[k], path[k - 1]); if (s + d >= tot / 2) break; s += d; }
    const t = (tot / 2 - s) / dist(path[k], path[k - 1]);
    const m = [path[k - 1][0] + t * (path[k][0] - path[k - 1][0]), path[k - 1][1] + t * (path[k][1] - path[k - 1][1])];
    return [m, [...path.slice(0, k), m], [m, ...path.slice(k)]];
  }

  /* The computer's pen: the sheet becomes a grid of G-pixel cells, cells close to a curve or a point are walls,
   * and a cheapest path that keeps away from the walls joins two points.
   * shortcut: one curve per pair of points and small loops only, so it can miss clever ways round; it needs planar regions to see them all */
  const G = 6, W = 65, H = 47, cella = i => [8 + (i % W) * G, 8 + Math.floor(i / W) * G];
  function muri(pti, curve, aria) {
    const m = new Uint8Array(W * H);               // 0 free, 1 close to something, 2 wall
    const segna = ([x, y], muro, largo) => {
      const n = Math.ceil(largo / G), ci = Math.round((x - 8) / G), ri = Math.round((y - 8) / G);
      for (let r = Math.max(0, ri - n); r <= Math.min(H - 1, ri + n); r++) for (let c = Math.max(0, ci - n); c <= Math.min(W - 1, ci + n); c++) {
        const i = r * W + c, d = dist(cella(i), [x, y]);
        if (d < muro) m[i] = 2; else if (d < largo && !m[i]) m[i] = 1;
      }
    };
    for (const c of curve) for (let j = 1; j < c.length; j++) { const [a, b] = [c[j - 1], c[j]], n = Math.ceil(dist(a, b) / 2); for (let k = 0; k <= n; k++) segna([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], 5.3, aria); }
    for (const q of pti) segna([q.x, q.y], 12, aria + 8);
    return m;
  }
  // true if the straight stroke from point a to q touches no curve, apart from those that end in a
  const pulito = (a, q, curve) => curve.every(c => c.every((v, j) => { if (!j) return true; const x = incrocio(a, q, c[j - 1], v); return !x || dist(x, a) < 1; }));
  // every curve the computer knows how to draw: { a, b, path }, a and b are indexes in pti
  function vie(pti, curve, aria = 14) {
    const out = [], m = muri(pti, curve, aria), vivi = pti.flatMap((q, i) => q.vite ? [i] : []), P = pti.map(q => [q.x, q.y]);
    const porte = vivi.map(i => { const l = []; for (let k = 0; k < W * H; k++) if (m[k] < 2 && dist(cella(k), P[i]) < 21 && pulito(P[i], cella(k), curve)) l.push(k); return l; });
    vivi.forEach((a, ia) => {
      const prec = new Int32Array(W * H).fill(-2), costo = new Float64Array(W * H).fill(Infinity), code = [[]];
      for (const k of porte[ia]) { costo[k] = 0; prec[k] = -1; code[0].push(k); }
      for (let g = 0; g < code.length; g++) for (const k of code[g] || []) {   // Dijkstra with one bucket per cost
        if (costo[k] !== g) continue;
        const r = Math.floor(k / W), c = k % W;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const rr = r + dr, cc = c + dc, j = rr * W + cc;
          if (rr < 0 || cc < 0 || rr >= H || cc >= W || m[j] === 2) continue;
          const nd = g + (dr && dc ? 3 : 2) + 5 * m[j];
          if (nd < costo[j]) { costo[j] = nd; prec[j] = k; (code[nd] ??= []).push(j); }
        }
      }
      vivi.forEach((b, ib) => {
        if (b <= a) return;
        const fine = porte[ib].reduce((x, y) => costo[y] < (costo[x] ?? Infinity) ? y : x, -1);
        if (fine < 0 || costo[fine] === Infinity) return;
        const path = [P[b]]; for (let k = fine; k >= 0; k = prec[k]) path.push(cella(k));
        out.push({ a, b, path: [...path, P[a]].reverse() });
      });
      if (pti[a].vite > 1) for (let t = 0; t < 12; t++) {       // a small loop that starts and ends in a
        const R = 17, an = t * Math.PI / 6, cx = P[a][0] + R * Math.cos(an), cy = P[a][1] + R * Math.sin(an);
        const path = Array.from({ length: 17 }, (_, i) => [cx - R * Math.cos(an + i * Math.PI / 8), cy - R * Math.sin(an + i * Math.PI / 8)]);
        path[0] = path[16] = P[a];
        if (path.every(([x, y]) => x > 6 && x < 394 && y > 6 && y < 290 && P.every((q, i) => i === a || dist(q, [x, y]) > 12)) &&
          path.every((q, i) => !i || curve.every(c => c.every((v, j) => { const x = j && incrocio(path[i - 1], q, c[j - 1], v); return !x || dist(x, P[a]) < 1; })))) { out.push({ a, b: a, path }); break; }
      }
    });
    return out;
  }
  // the sheet after that curve
  function dopo(pti, curve, { a, b, path }) {
    const q = pti.map(x => ({ ...x })), [m, c1, c2] = dividi(path);
    q[a].vite--; q[b].vite--; q.push({ x: m[0], y: m[1], vite: 1 });
    return [q, [...curve, c1, c2]];
  }
  const vite = pti => pti.reduce((s, q) => s + q.vite, 0);
  const vince = (pti, curve) => vite(pti) > 1 && vie(pti, curve, 6).some(v => !vince(...dopo(pti, curve, v)));
  // round the corners of a path made of grid steps
  const liscia = path => {
    let l = path.filter((_, i) => i < 2 || i > path.length - 3 || i % 3 === 0);
    for (let k = 0; k < 2; k++) l = [l[0], ...l.slice(1).flatMap((q, i) => [.25, .75].map(t => [l[i][0] + (q[0] - l[i][0]) * t, l[i][1] + (q[1] - l[i][1]) * t])), l[l.length - 1]];
    return l;
  };
  {
    const v = vie([{ x: 100, y: 100, vite: 1 }, { x: 250, y: 100, vite: 1 }], [[[170, 20], [170, 200]]]);
    console.assert(v.length === 1 && v[0].path.some(([, y]) => y > 200 || y < 20), 'germogli: la curva del computer gira intorno al muro');
  }

  GIOCHI.push({
    id: 'germogli',
    nome: 'Germogli',
    frase: 'Unisci due punti con una curva e fai nascere un punto nuovo. Le curve non si incrociano mai.',
    chips: ['1 o 2 giocatori', '5 minuti', 'topologia', 'si disegna'],
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-width="3.5" stroke-linecap="round" style="fill:none"><path class="c0" d="M25 60C25 20 95 20 95 60"/><path class="c1" d="M25 60C40 85 80 85 95 60"/></g><g class="inchiostro" stroke-width="2.5">${[[25,60],[95,60],[60,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" style="fill:var(--sheet)"/>`).join('')}<circle cx="60" cy="79" r="5"/></g></svg>`,
    regole: [
      'Si parte con tre punti. A turno, disegna una curva (trascina con il mouse o con il dito) che parte da un punto e arriva a un punto, anche lo stesso.',
      'La curva non può incrociare sé stessa, le altre curve, né passare sopra altri punti.',
      'Sulla curva appena disegnata nasce un punto nuovo, a metà strada.',
      'Da ogni punto possono uscire al massimo tre righe: i punti pieni sono "morti" e non si usano più.',
      'Chi non riesce più a muovere perde. Se non trovi mosse, tocca "Non posso muovere".'
    ],
    perche: 'Ogni mossa toglie due "vite" ai punti e ne aggiunge una con il punto nuovo, quindi la partita finisce sempre: con n punti all\'inizio dura al massimo 3n − 1 mosse. Ma chi vince dipende dalla forma del foglio, cioè dalla topologia: i computer hanno risolto il gioco solo fino a qualche decina di punti iniziali.',
    opzioni: [{ id: 'due', testo: 'Partita corta: si parte con due punti' }],
    viewBox: '0 0 400 340',
    avvio(svg, ui, opz) {
      svg.style.touchAction = 'none';
      const pti = (opz.due ? [[130, 150], [270, 150]] : [[120, 110], [280, 110], [200, 230]]).map(([x, y]) => ({ x, y, vite: 3 }));
      const curve = [];                                   // polylines, each from a point to a point
      const linee = S('g', { class: 'mano righe', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', style: 'fill:none' }, svg);
      const viva = S('polyline', { 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', style: 'fill:none;opacity:.6' }, svg);
      const punti = S('g', {}, svg);
      const bottone = S('g', {}, svg);
      let p = 0, finito = false, via = null, da = null;

      function disegnaPunti() {
        punti.innerHTML = '';
        pti.forEach(q => S('circle', { cx: q.x, cy: q.y, r: 8, class: 'inchiostro', 'stroke-width': 3, style: q.vite ? 'fill:var(--sheet)' : '' }, punti));
      }
      const vicino = ([x, y]) => pti.find(q => q.vite > 0 && Math.hypot(q.x - x, q.y - y) < 18);
      const coord = e => { const m = svg.getScreenCTM().inverse(), t = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [t.x, t.y]; };

      function errore(s) { ui.dici(s); viva.setAttribute('points', ''); via = null; }
      function controlla(path, a, b) {
        if (a === b && a.vite < 2) return 'Da quel punto escono già due righe: un anello ne usa due.';
        const lungo = path.slice(1).reduce((s, q, i) => s + dist(q, path[i]), 0);
        if (lungo < (a === b ? 60 : 20)) return 'Curva troppo corta.';
        const vicinoA = q => dist(q, [a.x, a.y]) < 12 || dist(q, [b.x, b.y]) < 12;
        for (let i = 1; i < path.length - 1; i++)
          if (pti.some(q => q !== a && q !== b && Math.hypot(q.x - path[i][0], q.y - path[i][1]) < 10)) return 'La curva passa sopra un punto.';
        for (let i = 0; i < path.length - 1; i++) {
          for (const c of curve) for (let j = 0; j < c.length - 1; j++) {
            const x = incrocio(path[i], path[i + 1], c[j], c[j + 1]);
            if (x && !vicinoA(x)) return 'La curva incrocia un\'altra curva.';
          }
          for (let j = i + 2; j < path.length - 1; j++) {
            const x = incrocio(path[i], path[i + 1], path[j], path[j + 1]);
            if (x && !vicinoA(x)) return 'La curva incrocia sé stessa.';
          }
        }
        return null;
      }
      function chiudi(perde, perche) {
        finito = true; bottone.innerHTML = '';
        ui.fine(`Vince ${NOMI[1 - perde]}!`); ui.dici(perche);
      }
      function dopoMossa() {
        const vite = pti.reduce((s, q) => s + q.vite, 0);
        // fewer than 2 lives left: nobody can move, so the next player loses for sure
        if (vite < 2) return chiudi(p, `${NOMI[p]} non ha più mosse: restano meno di due vite.`);
        ui.turno(p); ui.dici('Trascina da un punto a un punto.');
      }

      svg.addEventListener('pointerdown', e => {
        if (finito) return;
        const q = vicino(coord(e));
        if (!q) return;
        da = q; via = [[q.x, q.y]];
        viva.setAttribute('class', 'c' + p);
        svg.setPointerCapture(e.pointerId);
      });
      svg.addEventListener('pointermove', e => {
        if (!via) return;
        const c = coord(e);
        if (dist(c, via[via.length - 1]) > 4) { via.push(c); viva.setAttribute('points', via.join(' ')); }
      });
      svg.addEventListener('pointerup', e => {
        if (!via) return;
        const b = vicino(coord(e));
        if (!b) return errore('La curva deve finire su un punto vivo.');
        const path = [...via.slice(0, -1), [b.x, b.y]];
        if (path.length < 3) path.splice(1, 0, [(da.x + b.x) / 2, (da.y + b.y) / 2]);
        const no = controlla(path, da, b);
        if (no) return errore(no);
        viva.setAttribute('points', ''); via = null;
        traccia(path, da, b);
      });
      // new point at half the arc length; the curve is stored as two halves
      function traccia(path, a, b, cls = '') {
        const [m, ...meta] = dividi(path);
        curve.push(...meta);
        S('polyline', { points: path.join(' '), class: 'c' + p + cls, pathLength: 1 }, linee);
        a.vite--; b.vite--; pti.push({ x: m[0], y: m[1], vite: 1 });
        disegnaPunti();
        p = 1 - p; dopoMossa();
      }

      const g = S('g', {}, bottone);
      S('rect', { x: 120, y: 296, width: 160, height: 36, rx: 18, class: 'inchiostro', 'stroke-width': 2, style: 'fill:var(--sheet)' }, g);
      S('text', { x: 200, y: 314, class: 'scritta', 'font-size': 20, style: 'fill:var(--ink)' }, g).textContent = 'Non posso muovere';
      mossa(g, 'Non posso muovere: dichiaro di aver perso', () => !finito && chiudi(p, `${NOMI[p]} non trova più mosse.`));
      disegnaPunti();
      dopoMossa();
      return facile => {
        const l = vie(pti, curve).filter(v => !controlla(v.path, pti[v.a], pti[v.b]));
        if (!l.length) return chiudi(p, `${NOMI[p]} non trova più mosse.`);
        // with few lives left it looks ahead to the end; before that it plays at random, joining different points when it can
        const colpo = !facile && vite(pti) <= 5 && mescola(l).find(v => !vince(...dopo(pti, curve, v)));
        const v = colpo || migliore(l, v => v.a === v.b ? 0 : 1, facile), tonda = liscia(v.path);
        traccia(controlla(tonda, pti[v.a], pti[v.b]) ? v.path : tonda, pti[v.a], pti[v.b], ' traccia');
      };
    }
  });
})();
