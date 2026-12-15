/* Hotel Infinito · l'albergo di David Hilbert e la diagonale di Georg Cantor */
(() => {
  const X = n => 24 + (n - 1) * 36;   // left edge of room n
  const LIVELLI = [
    { titolo: 'Arriva un ospite', nuovi: 1,
      testo: 'L\'Hotel Infinito ha infinite stanze, numerate 1, 2, 3, … e sono tutte occupate. Arriva una persona e chiede una stanza. Che cosa dici agli ospiti?',
      scelte: [
        { t: 'Ognuno si sposti nella stanza dopo: dalla n alla n + 1', f: n => n + 1, entra: [1], ok: true, msg: 'La stanza 1 si è liberata e nessuno è rimasto fuori, perché dopo ogni numero ce n\'è sempre un altro. In un albergo normale e pieno non si poteva fare.' },
        { t: 'L\'ospite dell\'ultima stanza lasci il posto', f: n => n, entra: [], cerca: true, ok: false, msg: 'Il nuovo arrivato sta ancora cercando l\'ultima stanza. Non c\'è: dopo ogni stanza ce n\'è un\'altra.' },
        { t: 'Ognuno si sposti nella stanza prima: dalla n alla n − 1', f: n => n - 1, entra: [], ok: false, msg: 'L\'ospite della stanza 1 è finito nella stanza 0, che non esiste: è in strada. E il nuovo arrivato è ancora senza stanza.' }
      ] },
    { titolo: 'Arriva una comitiva', nuovi: 4,
      testo: 'L\'albergo è di nuovo pieno. Arrivano quattro amici in gita e vogliono una stanza ciascuno.',
      scelte: [
        { t: 'Ognuno si sposti nella stanza n + 1', f: n => n + 1, entra: [1], ok: false, msg: 'Si è liberata solo la stanza 1: tre amici aspettano ancora. (Ripetendo lo spostamento quattro volte però funzionerebbe.)' },
        { t: 'Ognuno si sposti nella stanza n − 4', f: n => n - 4, entra: [], ok: false, msg: 'Gli ospiti delle stanze 1, 2, 3 e 4 sono finiti in strada. Bisogna andare avanti, non indietro.' },
        { t: 'Ognuno si sposti nella stanza n + 4', f: n => n + 4, entra: [1, 2, 3, 4], ok: true, msg: 'Le stanze 1, 2, 3 e 4 sono libere per la comitiva. Con qualsiasi numero finito di persone funziona allo stesso modo.' }
      ] },
    { titolo: 'Arriva un autobus infinito', nuovi: 9, bus: true,
      testo: 'Arriva un autobus con infiniti passeggeri: il passeggero 1, il 2, il 3, … senza fine. L\'albergo è pieno. Come li sistemi?',
      scelte: [
        { t: 'Gli ospiti vanno nella stanza n + 1000, i passeggeri nelle stanze da 1 a 1000', f: n => n + 1000, entra: [1, 2, 3, 4, 5, 6, 7, 8, 9], ok: false, msg: 'Hai sistemato mille passeggeri, ma il passeggero 1001 è ancora sull\'autobus, e dopo di lui ce ne sono infiniti altri.' },
        { t: 'L\'ospite della stanza n va nella 2 × n, il passeggero k nella 2 × k − 1', f: n => 2 * n, entra: [1, 3, 5, 7, 9], ok: true, msg: 'Gli ospiti hanno preso le stanze pari, i passeggeri tutte le dispari. Infinito più infinito fa lo stesso infinito.' },
        { t: 'Ognuno si sposti di una stanza, una volta per ogni passeggero', f: n => n + 1, entra: [1], ok: false, msg: 'Un passeggero alla volta non finiresti mai: a ogni giro tutti traslocano e ne entra uno solo. Gli ospiti stanno ancora facendo le valigie.' }
      ] }
  ];
  // the right answers really do give every guest and every visible newcomer a room of their own
  LIVELLI.forEach(L => L.scelte.filter(o => o.ok).forEach(o => {
    const prese = Array.from({ length: 50 }, (_, i) => o.f(i + 1));
    console.assert(prese.every(m => m >= 1 && !o.entra.includes(m)) && new Set(prese).size === 50, 'hotel: ' + o.t);
  }));

  GIOCHI.push({
    id: 'hotel', solo: true,
    nome: 'Hotel Infinito',
    frase: 'Un albergo con infinite stanze, tutte occupate. Arriva un ospite, poi un autobus infinito. Trova una stanza a tutti.',
    chips: ['1 giocatore', '10 minuti', 'infinito', 'logica'],
    invito: 'Livello 1 di 4',
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><g stroke-width="2.5" style="stroke:var(--ink)">${[0, 1, 2, 3].map(i => `<rect x="${6 + i * 22}" y="26" width="18" height="40" rx="2" style="fill:var(--p1-bg)"/><circle cx="${15 + i * 22}" cy="40" r="4" style="fill:var(--ink)"/><rect x="${11 + i * 22}" y="46" width="8" height="14" rx="3" style="fill:var(--ink)"/>`).join('')}</g><text x="106" y="46" class="scritta" font-size="30" style="fill:var(--p2)">∞</text><text x="50" y="14" class="scritta" font-size="14" style="fill:var(--soft)">1 2 3 4 …</text></svg>`,
    regole: [
      'L\'albergo ha infinite stanze, numerate 1, 2, 3, … Ogni stanza ospita una persona sola.',
      'A ogni livello arriva qualcuno e l\'albergo è pieno. Scegli che cosa dire agli ospiti: nessuno deve finire in strada e ogni nuovo arrivato deve avere la sua stanza.',
      'Nell\'ultimo livello costruisci, una cifra alla volta, un passeggero che nella lista del portiere non c\'è.'
    ],
    perche: 'Il matematico David Hilbert raccontava questo albergo nel 1924 per spiegare una cosa strana: con l\'infinito, «pieno» non vuol dire «senza posto», perché un insieme infinito si può spostare dentro una sua parte (i numeri pari sono tanti quanti tutti i numeri). Ma non tutti gli infiniti sono uguali: Georg Cantor dimostrò nel 1891 che le file infinite di 0 e 1 sono troppe per essere messe in fila, una per stanza. Il trucco dell\'ultimo livello, cambiare la cifra k della riga k, si chiama argomento diagonale.',
    viewBox: '0 0 400 260',
    avvio(svg, ui) {
      const foglio = svg.parentNode;
      const testo = H('p');
      foglio.insertBefore(testo, svg);
      const pan = H('div', { className: 'pannello' }, foglio);
      const omino = (parent, cx, piedi, col) => {
        const g = S('g', {}, parent);
        S('circle', { cx, cy: piedi - 38, r: 7, style: `fill:${col}` }, g);
        S('rect', { x: cx - 7, y: piedi - 29, width: 14, height: 29, rx: 6, style: `fill:${col}` }, g);
        g.style.transition = 'transform .9s cubic-bezier(.2,.7,.3,1), opacity .9s';
        return g;
      };
      const tra = (ms, fn) => setTimeout(() => svg.isConnected && fn(), ms);

      function livello(i) {
        const L = LIVELLI[i];
        ui.titolo(`Livello ${i + 1} di 4 · ${L.titolo}`);
        ui.dici('');
        testo.textContent = L.testo;
        svg.innerHTML = ''; pan.innerHTML = '';
        const cp = S('clipPath', { id: 'hotel-corridoio' }, S('defs', {}, svg));
        S('rect', { x: 18, y: 0, width: 364, height: 260 }, cp);
        for (let n = 1; n <= 10; n++) {
          S('rect', { x: X(n), y: 50, width: 32, height: 100, rx: 3, 'stroke-width': 2.5, style: 'fill:var(--sheet);stroke:var(--ink)' }, svg);
          S('text', { x: X(n) + 16, y: 36, class: 'scritta', 'font-size': 20, style: 'fill:var(--p1)' }, svg).textContent = n;
        }
        S('text', { x: 392, y: 100, class: 'scritta', 'font-size': 28, style: 'fill:var(--ink)' }, svg).textContent = '…';
        S('line', { x1: 10, y1: 150, x2: 390, y2: 150, 'stroke-width': 3, style: 'stroke:var(--ink)' }, svg);
        const corridoio = S('g', { 'clip-path': 'url(#hotel-corridoio)' }, svg);
        // guests 11–14 wait just outside the picture, ready to slide in
        const ospiti = Array.from({ length: 14 }, (_, k) => [k + 1, omino(corridoio, X(k + 1) + 16, 145, 'var(--ink)')]);
        const nuovi = [];
        if (L.bus) {
          S('rect', { x: 140, y: 184, width: 236, height: 66, rx: 12, 'stroke-width': 2.5, style: 'fill:var(--p2-bg);stroke:var(--ink)' }, svg);
          S('text', { x: 362, y: 202, class: 'scritta', 'font-size': 22, style: 'fill:var(--p2)' }, svg).textContent = '∞';
          for (let k = 0; k < L.nuovi; k++) nuovi.push([156 + k * 22, omino(svg, 156 + k * 22, 244, 'var(--p2)')]);
        } else {
          S('text', { x: 64, y: 254, class: 'scritta', 'font-size': 16, style: 'fill:var(--soft)' }, svg).textContent = 'in arrivo';
          for (let k = 0; k < L.nuovi; k++) nuovi.push([34 + k * 26, omino(svg, 34 + k * 26, 236, 'var(--p2)')]);
        }
        const box = H('div', { className: 'scelte' }, pan);
        const bs = L.scelte.map(o => H('button', { type: 'button', className: 'btn', textContent: o.t, onclick: () => {
          bs.forEach(b => b.disabled = true);
          ospiti.forEach(([n, g]) => {
            const m = o.f(n);
            if (m >= 1) return g.style.transform = `translateX(${X(m) - X(n)}px)`;
            // no room 0: out on the street, bottom right
            g.style.transform = `translate(${360 + m * 26 - X(n) - 16}px, 96px)`;
            g.querySelectorAll('*').forEach(e => e.style.fill = 'var(--soft)');
          });
          if (o.f(1) < 1) S('text', { x: 300, y: 254, class: 'scritta', 'font-size': 16, style: 'fill:var(--soft)' }, svg).textContent = 'in strada';
          tra(1000, () => {
            nuovi.forEach(([cx, g], k) => {
              if (k < o.entra.length) g.style.transform = `translate(${X(o.entra[k]) + 16 - cx}px, ${145 - (L.bus ? 244 : 236)}px)`;
              else if (o.cerca) g.style.transform = 'translateX(420px)';
            });
          });
          tra(2000, () => {
            bs[L.scelte.indexOf(o)].classList.add(o.ok ? 'giusto' : 'sbagliato');
            ui.dici(o.ok ? 'Tutti a posto!' : 'Qualcosa non va.');
            H('p', { className: 'spiega', textContent: o.msg }, pan);
            H('button', { type: 'button', className: 'btn forte', textContent: o.ok ? 'Avanti' : 'Riprova', onclick: () => o.ok ? (i < 2 ? livello(i + 1) : cantor()) : livello(i) }, pan);
          });
        } }, box));
      }

      function cantor() {
        ui.titolo('Livello 4 di 4 · Il bus di Cantor');
        ui.dici('Scegli la prima cifra guardando la stanza 1.');
        testo.textContent = 'Ultimo autobus, il più strano. Ogni passeggero ha per nome una fila infinita di 0 e 1, e sul bus c\'è ogni fila possibile. Il portiere dice: «Ho fatto una lista, ognuno ha la sua stanza». Trova un passeggero che nella lista non c\'è. Regola: la cifra numero k del nuovo nome la scegli guardando solo la stanza k.';
        const righe = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => caso(0, 1)));
        let nuovo = [];
        function disegna(segni) {
          svg.innerHTML = '';
          const tutto = nuovo.length === 8;
          righe.forEach((r, i) => {
            const y = 18 + i * 24, vista = tutto || i <= nuovo.length;
            const g = S('g', { style: `opacity:${tutto || i === nuovo.length ? 1 : vista ? .45 : .2}` }, svg);
            S('text', { x: 50, y, class: 'scritta', 'font-size': 18, style: 'fill:var(--soft)' }, g).textContent = `stanza ${i + 1}`;
            r.forEach((b, j) => {
              if (j === i) S('circle', { cx: 118 + j * 30, cy: y, r: 11, 'stroke-width': 2.5, style: 'fill:var(--p2-bg);stroke:var(--p2)' }, g);
              S('text', { x: 118 + j * 30, y, class: 'scritta', 'font-size': 22, style: 'fill:var(--ink)' }, g).textContent = vista ? b : '·';
            });
            S('text', { x: 352, y, class: 'scritta', 'font-size': 22, style: 'fill:var(--soft)' }, g).textContent = '…';
            if (segni) S('text', { x: 382, y, class: 'scritta', 'font-size': 22, style: `fill:${segni[i] === '✓' ? 'var(--p1)' : segni[i] === '=' ? 'var(--p2)' : 'var(--soft)'}` }, svg).textContent = segni[i];
          });
          S('line', { x1: 96, y1: 210, x2: 340, y2: 210, 'stroke-width': 2, style: 'stroke:var(--line)' }, svg);
          S('text', { x: 50, y: 232, class: 'scritta', 'font-size': 20, style: 'fill:var(--p1)' }, svg).textContent = 'nuovo';
          for (let j = 0; j < 8; j++) S('text', { x: 118 + j * 30, y: 232, class: 'scritta', 'font-size': 28, style: 'fill:var(--p1)' }, svg).textContent = j < nuovo.length ? nuovo[j] : '_';
          S('text', { x: 352, y: 232, class: 'scritta', 'font-size': 22, style: 'fill:var(--p1)' }, svg).textContent = '…';
        }
        function bottoni() {
          pan.innerHTML = '';
          const box = H('div', { className: 'scelte' }, pan);
          [0, 1].forEach(b => H('button', { type: 'button', className: 'btn', textContent: `Cifra ${nuovo.length + 1}: ${b}`, onclick: () => {
            nuovo.push(b);
            if (nuovo.length < 8) { ui.dici(`Scegli la cifra ${nuovo.length + 1} guardando la stanza ${nuovo.length + 1}.`); disegna(); return bottoni(); }
            verdetto();
          } }, box));
        }
        function verdetto() {
          const diag = righe.map((r, i) => r[i] !== nuovo[i]), uguale = righe.findIndex(r => r.every((b, j) => b === nuovo[j]));
          disegna(righe.map((r, i) => diag[i] ? '✓' : i === uguale ? '=' : '?'));
          pan.innerHTML = '';
          if (diag.every(Boolean)) {
            ui.dici('Trovato: questo passeggero non ha stanza!');
            H('p', { className: 'spiega', textContent: 'Il nuovo nome è diverso dalla stanza 1 alla prima cifra, dalla stanza 2 alla seconda, e così via. Con una lista infinita faresti lo stesso, cifra dopo cifra: chiunque stia nella stanza k, il nuovo nome è diverso proprio alla cifra k. Quindi nessuna lista, nemmeno infinita, contiene tutti i passeggeri: questo infinito è più grande di quello delle stanze.' }, pan);
            return ui.fine('Più che infinito');
          }
          ui.dici(uguale >= 0 ? `Questo passeggero ha già la stanza ${uguale + 1}.` : 'Diverso da tutte e otto le righe, ma solo per fortuna.');
          H('p', { className: 'spiega', textContent: uguale >= 0 ? 'Il nuovo nome è identico a una riga della lista. Guarda le cifre cerchiate: che cosa succede se le scegli sempre al contrario?' : 'Con otto righe puoi controllarle tutte, ma con infinite righe no. C\'è un modo che funziona sempre, senza controllare niente: guarda le cifre cerchiate e scegli il contrario.' }, pan);
          H('button', { type: 'button', className: 'btn forte', textContent: 'Riprova', onclick: () => { nuovo = []; disegna(); bottoni(); ui.dici('Scegli la prima cifra guardando la stanza 1.'); } }, pan);
        }
        disegna(); bottoni();
      }

      livello(0);
    }
  });
})();
