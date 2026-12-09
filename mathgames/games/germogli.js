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

  GIOCHI.push({
    id: 'germogli',
    nome: 'Germogli',
    frase: 'Unisci due punti con una curva e fai nascere un punto nuovo. Le curve non si incrociano mai.',
    chips: ['2 giocatori', '5 minuti', 'topologia', 'si disegna'],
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
      const linee = S('g', { class: 'mano', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', style: 'fill:none' }, svg);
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
        // new point at half the arc length; the curve is stored as two halves
        const tot = path.slice(1).reduce((s, q, i) => s + dist(q, path[i]), 0);
        let s = 0, k = 1;
        for (; k < path.length; k++) { const d = dist(path[k], path[k - 1]); if (s + d >= tot / 2) break; s += d; }
        const t = (tot / 2 - s) / dist(path[k], path[k - 1]);
        const m = [path[k - 1][0] + t * (path[k][0] - path[k - 1][0]), path[k - 1][1] + t * (path[k][1] - path[k - 1][1])];
        curve.push([...path.slice(0, k), m], [m, ...path.slice(k)]);
        S('polyline', { points: path.join(' '), class: 'c' + p }, linee);
        da.vite--; b.vite--; pti.push({ x: m[0], y: m[1], vite: 1 });
        viva.setAttribute('points', ''); via = null;
        disegnaPunti();
        p = 1 - p; dopoMossa();
      });

      const g = S('g', {}, bottone);
      S('rect', { x: 120, y: 296, width: 160, height: 36, rx: 18, class: 'inchiostro', 'stroke-width': 2, style: 'fill:var(--sheet)' }, g);
      S('text', { x: 200, y: 314, class: 'scritta', 'font-size': 20, style: 'fill:var(--ink)' }, g).textContent = 'Non posso muovere';
      mossa(g, 'Non posso muovere: dichiaro di aver perso', () => !finito && chiudi(p, `${NOMI[p]} non trova più mosse.`));
      disegnaPunti();
      dopoMossa();
    }
  });
})();
