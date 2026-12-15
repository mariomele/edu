/* Cifrario · da Giulio Cesare ai numeri primi dei lucchetti di internet, più un laboratorio per cifrare i propri messaggi */
(() => {
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // È → E, à → A: the ciphers work on the 26 plain letters
  const norm = s => s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const sposta = (s, k) => s.replace(/[A-Z]/g, c => ABC[((ABC.indexOf(c) + k) % 26 + 26) % 26]);
  // scitala: written in rows of k letters, the unwound strip reads the columns
  const scitala = (s, k) => { let r = ''; for (let c = 0; c < k; c++) for (let i = c; i < s.length; i += k) r += s[i]; return r; };
  const scitalaInv = (s, k) => {
    const out = [], idx = [];
    for (let c = 0; c < k; c++) for (let i = c; i < s.length; i += k) idx.push(i);
    idx.forEach((pos, j) => out[pos] = s[j]);
    return out.join('');
  };
  // Bellaso / Vigenère: one Caesar shift per letter of the key, taking turns; only letters advance the key
  const vig = (s, chiave, verso = 1) => {
    const K = [...norm(chiave)].filter(c => ABC.includes(c)).map(c => ABC.indexOf(c));
    if (!K.length) return s;
    let j = 0;
    return s.replace(/[A-Z]/g, c => ABC[(ABC.indexOf(c) + verso * K[j++ % K.length] + 26) % 26]);
  };
  // keyword alphabet: the key's letters without repeats, then the rest in order
  const alfabetoChiave = chiave => [...new Set([...[...norm(chiave)].filter(c => ABC.includes(c)), ...ABC])].join('');
  const sost = (s, chiave, verso = 1) => {
    const A = alfabetoChiave(chiave), [da, a] = verso > 0 ? [ABC, A] : [A, ABC];
    return s.replace(/[A-Z]/g, c => a[da.indexOf(c)]);
  };
  // toy RSA: p = 53, q = 61, so n = 3233; e·d ≡ 1 mod (52·60). Letters go in pairs: space = 0, A..Z = 1..26, pair = a·27 + b ≤ 728 < n
  const RSA = { n: 3233, e: 17, d: 2753 };
  const potmod = (b, e, m) => { let r = 1; b %= m; while (e) { if (e & 1) r = r * b % m; b = b * b % m; e >>= 1; } return r; };
  const rsaCifra = s => {
    const v = [...norm(s).replace(/[^A-Z ]/g, '').replace(/ +/g, ' ')].map(c => c === ' ' ? 0 : ABC.indexOf(c) + 1);
    if (v.length % 2) v.push(0);
    const out = [];
    for (let i = 0; i < v.length; i += 2) out.push(potmod(v[i] * 27 + v[i + 1], RSA.e, RSA.n));
    return out.join(' ');
  };
  const rsaDecifra = s => (s.match(/\d+/g) || []).map(x => {
    const m = potmod(+x, RSA.d, RSA.n);
    return [Math.floor(m / 27), m % 27].map(v => v === 0 ? ' ' : v <= 26 ? ABC[v - 1] : '?').join('');
  }).join('').trimEnd();

  console.assert(sposta('ZAINO', 3) === 'CDLQR' && sposta(sposta('CIAO', 7), -7) === 'CIAO', 'cifrario: Cesare');
  console.assert([2, 3, 4, 7, 12].every(k => scitalaInv(scitala('CIAO A TUTTI QUANTI', k), k) === 'CIAO A TUTTI QUANTI') && scitala('ABCDEF', 2) === 'ACEBDF', 'cifrario: scitala');
  console.assert(vig('AAA', 'BC') === 'BCB' && vig(vig('ATTACCATE ALL ALBA', 'limone'), 'LIMONE', -1) === 'ATTACCATE ALL ALBA', 'cifrario: Bellaso');
  console.assert(alfabetoChiave('gatto').startsWith('GATOBCDEF') && alfabetoChiave('gatto').length === 26 && sost(sost('CIAO MONDO', 'GATTO'), 'GATTO', -1) === 'CIAO MONDO', 'cifrario: alfabeto con chiave');
  console.assert(RSA.e * RSA.d % (52 * 60) === 1 && rsaDecifra(rsaCifra('Ciao a tutti!')) === 'CIAO A TUTTI', 'cifrario: RSA');

  const MESSAGGI = ['LA MATEMATICA E UN SUPERPOTERE', 'CI VEDIAMO AL PARCO ALLE TRE', 'LA PASSWORD E GATTO SUL TETTO', 'DOMANI PORTA LA MERENDA PER DUE', 'IL CODICE SEGRETO E SOTTO IL BANCO'];
  const DANTE = 'NEL MEZZO DEL CAMMIN DI NOSTRA VITA MI RITROVAI PER UNA SELVA OSCURA CHE LA DIRITTA VIA ERA SMARRITA';
  const BELLASO = 'GIOVAN BATTISTA BELLASO INVENTO QUESTO CIFRARIO NEL MILLECINQUECENTOCINQUANTATRE E PER TRE SECOLI QUASI TUTTI LO CREDETTERO IMPOSSIBILE DA ROMPERE';
  const PAROLE = ['SOLE', 'LUNA', 'MARE', 'NEVE', 'ORSO', 'FARO', 'RAMO', 'VELA'];   // 4-letter keys, one wheel each
  // [product, p, q, try primes up to]: the hint bound is the first number whose square passes the product
  const PRIMI = [[3233, 53, 61, 57], [10403, 101, 103, 102]];
  console.assert(PRIMI.every(([n, p, q, m]) => p * q === n && m * m > n && (m - 1) ** 2 <= n && p <= m), 'cifrario: lucchetti');
  const NOMI_LIV = ['Il cifrario di Cesare', 'La chiave segreta', 'La scitala di Sparta', 'Le lettere più frequenti', 'Il cifrario di Bellaso', 'Il lucchetto dei primi'];
  const N = NOMI_LIV.length;
  const COL = ['var(--p1)', 'var(--p2)', 'var(--erba)', 'var(--ink)'];   // one colour per Bellaso wheel
  const t = (svg, x, y, testo, size, colore, extra = {}) => {
    const n = S('text', { x, y, class: 'scritta', 'font-size': size, style: `fill:${colore}`, ...extra }, svg);
    n.textContent = testo; return n;
  };
  const pressa = (bottoni, attivo) => bottoni.forEach(b => b.setAttribute('aria-pressed', b === attivo));

  const LAB = {
    cesare: { nome: 'Cesare', chiave: { tipo: 'number', min: 1, max: 25, def: '3', etichetta: 'Spostamento (da 1 a 25)' },
      nota: () => 'Ogni lettera avanza nell\'alfabeto di tanti posti quanti dice la chiave.',
      f: (s, k, v) => sposta(s, v * (parseInt(k, 10) || 0)) },
    scitala: { nome: 'Scitala', chiave: { tipo: 'number', min: 2, max: 12, def: '4', etichetta: 'Giri della striscia (da 2 a 12)' },
      nota: () => 'Le lettere non cambiano: cambia l\'ordine. Anche gli spazi vengono rimescolati, quindi copia il messaggio cifrato così com\'è.',
      f: (s, k, v) => { const n = Math.min(12, Math.max(2, parseInt(k, 10) || 2)); return v > 0 ? scitala(s, n) : scitalaInv(s, n); } },
    sost: { nome: 'Alfabeto con parola chiave', chiave: { tipo: 'text', def: 'GATTO', etichetta: 'Parola chiave' },
      nota: k => `Alfabeto cifrato: ${alfabetoChiave(k)}. Sotto ogni lettera normale c'è la sua sostituta: la A diventa ${alfabetoChiave(k)[0]}, la B diventa ${alfabetoChiave(k)[1]} e così via.`,
      f: sost },
    bellaso: { nome: 'Bellaso (Vigenère)', chiave: { tipo: 'text', def: 'LIMONE', etichetta: 'Parola chiave' },
      nota: k => { const p = [...norm(k)].filter(c => ABC.includes(c)).join(''); return p ? `Le lettere del messaggio si spostano a turno come ${[...p].join(', ')}, poi si ricomincia. Più lunga è la parola chiave, più è difficile da rompere.` : 'Scrivi una parola chiave.'; },
      f: vig },
    rsa: { nome: 'RSA giocattolo', chiave: null,
      nota: () => `Chiave pubblica: n = ${RSA.n} ed e = ${RSA.e}. Chiunque la conosca può cifrare. Per decifrare serve la chiave privata d = ${RSA.d}, che si calcola solo sapendo che ${RSA.n} = 53 × 61. Le lettere vanno a coppie e diventano numeri; restano solo lettere e spazi.`,
      f: (s, k, v) => v > 0 ? rsaCifra(s) : rsaDecifra(s) }
  };

  GIOCHI.push({
    id: 'cifrario', solo: true,
    nome: 'Cifrario',
    frase: 'Messaggi segreti da decifrare, dalla ruota di Giulio Cesare ai numeri primi di internet, e un laboratorio per cifrare i tuoi.',
    chips: ['1 giocatore', '20 minuti', 'crittografia', 'numeri primi'],
    invito: `Livello 1 di ${N}`,
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><circle cx="60" cy="45" r="40" style="fill:var(--sheet);stroke:var(--ink)" stroke-width="2.5"/><circle cx="60" cy="45" r="27" style="fill:var(--p2-bg);stroke:var(--ink)" stroke-width="2.5"/><circle cx="60" cy="45" r="11" style="fill:var(--sheet);stroke:var(--ink)" stroke-width="2"/><text x="60" y="13" class="scritta" font-size="13" style="fill:var(--ink)">A</text><text x="60" y="26" class="scritta" font-size="12" style="fill:var(--p2)">D</text><text x="92" y="45" class="scritta" font-size="13" style="fill:var(--ink)">B</text><text x="79" y="45" class="scritta" font-size="12" style="fill:var(--p2)">E</text><text x="28" y="45" class="scritta" font-size="13" style="fill:var(--ink)">Z</text><text x="41" y="45" class="scritta" font-size="12" style="fill:var(--p2)">C</text></svg>`,
    regole: [
      `Nella Sfida ci sono ${N} livelli, ${N} modi di nascondere un messaggio, dal più antico al più moderno.`,
      'Con la ruota di Cesare giri l\'anello finché il messaggio si legge. Con la scitala cambi i giri della striscia finché le lettere tornano in ordine.',
      'Con le lettere mescolate tocchi una barra e scrivi la lettera che secondo te nasconde. Con il cifrario di Bellaso giri quattro ruote, una per ogni lettera della parola chiave.',
      'Con il lucchetto dei primi dividi un numero finché trovi i due primi che lo compongono.',
      'Nel Laboratorio scrivi un messaggio, lo cifri con uno dei cinque sistemi e lo mandi a chi conosce la chiave. Un messaggio cifrato che ricevi lo incolli e lo decifri.'
    ],
    perche: 'Per secoli i messaggi segreti si sono nascosti in due modi: cambiando le lettere (Cesare) o cambiandone l\'ordine (la scitala di Sparta). Il cifrario di Cesare ha solo 25 chiavi: si provano tutte. Mescolare l\'alfabeto dà miliardi di miliardi di chiavi, ma le lettere conservano la loro frequenza, e al-Kindi, uno studioso arabo del IX secolo, insegnò a usarla per decifrare. Nel 1553 Giovan Battista Bellaso usò tanti Cesare a turno, guidati da una parola chiave, e le frequenze si appiattirono: ci vollero tre secoli per romperlo. I lucchetti di oggi (come il sistema RSA, del 1977) si basano su un fatto dell\'aritmetica: moltiplicare due numeri primi è facilissimo, scomporre il prodotto nei due primi è difficilissimo quando i numeri sono enormi. RSA ha due chiavi: quella pubblica chiude, solo quella privata apre.',
    viewBox: '0 0 400 300',
    avvio(svg, ui) {
      const foglio = svg.parentNode;
      const modi = H('div', { className: 'schede' });
      modi.setAttribute('role', 'group'); modi.setAttribute('aria-label', 'Modalità');
      foglio.insertBefore(modi, svg);
      const intro = H('p');
      foglio.insertBefore(intro, svg);
      const pan = H('div', { className: 'pannello' }, foglio);
      let tastiera = null;   // keydown handler of the substitution level
      let liv = 0;
      const lab = { c: 'cesare', verso: 1, testo: '', chiavi: {} };   // the lab remembers its state between visits
      const avanti = (testo, fn) => H('button', { type: 'button', className: 'btn forte', textContent: testo, onclick: fn }, pan);
      const bSfida = H('button', { type: 'button', textContent: 'Sfida', onclick: () => { pressa([bSfida, bLab], bSfida); livello(liv); } }, modi);
      const bLab = H('button', { type: 'button', textContent: 'Laboratorio', onclick: () => { pressa([bSfida, bLab], bLab); laboratorio(); } }, modi);
      pressa([bSfida, bLab], bSfida);

      function pulisci() {
        if (tastiera) { document.removeEventListener('keydown', tastiera); tastiera = null; }
        svg.innerHTML = ''; svg.style.display = ''; pan.innerHTML = ''; ui.dici('');
      }
      function livello(i) {
        pulisci();
        liv = i;
        ui.titolo(`Livello ${i + 1} di ${N} · ${NOMI_LIV[i]}`);
        [() => ruota(3, 'IL TESORO E SOTTO IL MELO', 'Giulio Cesare scriveva ai suoi generali spostando ogni lettera di tre posti: la A diventa D, la B diventa E, e così via. Qui sotto c\'è un suo messaggio. Gira l\'anello rosso finché si legge: la chiave è 3.', 1),
         () => ruota(caso(1, 25), mescola(MESSAGGI)[0], 'Stavolta la chiave è segreta. Ma le chiavi possibili sono solo 25: gira l\'anello finché il messaggio ha senso.', 2),
         striscia,
         sostituzione,
         bellaso,
         () => lucchetto(0)][i]();
      }

      /* ---- the wheel: outer ring plain letters, inner ring cipher letters ---- */
      function ruota(chiave, msg, testo, prossimo) {
        intro.textContent = testo;
        const cifrato = sposta(msg, chiave);
        let k = 0, vinto = false;
        const pos = (i, r) => { const a = (i * 360 / 26 - 90) * Math.PI / 180; return [200 + r * Math.cos(a), 150 + r * Math.sin(a)]; };
        S('circle', { cx: 200, cy: 150, r: 145, 'stroke-width': 2.5, style: 'fill:var(--sheet);stroke:var(--ink)' }, svg);
        [...ABC].forEach((c, i) => { const [x, y] = pos(i, 129); t(svg, x, y, c, 21, 'var(--ink)', { transform: `rotate(${i * 360 / 26} ${x} ${y})` }); });
        const anello = S('g', {}, svg);
        anello.style.transformOrigin = '200px 150px'; anello.style.transition = 'transform .35s cubic-bezier(.2,.7,.3,1)';
        S('circle', { cx: 200, cy: 150, r: 113, 'stroke-width': 2.5, style: 'fill:var(--p2-bg);stroke:var(--ink)' }, anello);
        [...ABC].forEach((c, i) => { const [x, y] = pos(i, 98); t(anello, x, y, c, 18, 'var(--p2)', { transform: `rotate(${i * 360 / 26} ${x} ${y})` }); });
        S('circle', { cx: 200, cy: 150, r: 54, 'stroke-width': 2, style: 'fill:var(--sheet);stroke:var(--ink)' }, svg);
        t(svg, 200, 136, 'chiave', 18, 'var(--soft)');
        const num = t(svg, 200, 166, '0', 40, 'var(--p2)');
        H('p', { innerHTML: `Messaggio cifrato: <b style="color:var(--p2);letter-spacing:.08em">${cifrato}</b>` }, pan);
        const letto = H('p', { className: 'grande', style: 'letter-spacing:.06em' }, pan);
        const box = H('div', { className: 'scelte' }, pan);
        const gira = d => {
          k += d;
          const kk = ((k % 26) + 26) % 26;
          anello.style.transform = `rotate(${-k * 360 / 26}deg)`;
          num.textContent = kk;
          letto.textContent = sposta(cifrato, -kk);
          if (kk === chiave && !vinto) {
            vinto = true;
            ui.dici(`Decifrato! La chiave era ${chiave}.`);
            H('p', { className: 'spiega', textContent: prossimo === 1 ? 'Ogni lettera rossa, letta sull\'anello nero, torna quella vera. Con la chiave giusta il messaggio si legge.' : 'Con solo 25 chiavi possibili basta provarle tutte, una dopo l\'altra: un cifrario così si rompe in un minuto. Serve qualcosa di diverso.' }, pan);
            avanti('Avanti', () => livello(prossimo));
          }
        };
        H('button', { type: 'button', className: 'btn', textContent: '◀ Gira', onclick: () => gira(-1) }, box);
        H('button', { type: 'button', className: 'btn', textContent: 'Gira ▶', onclick: () => gira(1) }, box);
        gira(0);
      }

      /* ---- the scytale: same letters, different order ---- */
      function striscia() {
        intro.textContent = 'Ancora prima di Cesare, a Sparta i messaggi viaggiavano su una striscia di cuoio. La si avvolgeva intorno a un bastone, la scitala, e si scriveva lungo il bastone; srotolata, la striscia mostrava solo lettere in disordine. Qui le lettere non cambiano: cambia l\'ordine. Prova a riavvolgere la striscia con un numero diverso di giri finché il messaggio torna in fila.';
        const msg = mescola(MESSAGGI)[0], giri = caso(3, 6), cifrato = scitala(msg, giri);
        let k = 2, vinto = false;
        H('p', { innerHTML: `Striscia srotolata: <b style="color:var(--p2);letter-spacing:.08em">${cifrato.replace(/ /g, '·')}</b>` }, pan);
        const letto = H('p', { className: 'grande', style: 'letter-spacing:.06em' }, pan);
        const box = H('div', { className: 'scelte' }, pan);
        const meno = H('button', { type: 'button', className: 'btn', textContent: '◀ Meno giri', onclick: () => cambia(-1) }, box);
        const piu = H('button', { type: 'button', className: 'btn', textContent: 'Più giri ▶', onclick: () => cambia(1) }, box);
        function disegna() {
          svg.innerHTML = '';
          const testo = scitalaInv(cifrato, k), righe = Math.ceil(testo.length / k);
          const cella = Math.min(34, 246 / righe, 360 / k), x0 = 200 - k * cella / 2, y0 = 34 + (246 - righe * cella) / 2;
          t(svg, 200, 16, `Striscia avvolta con ${k} giri: ogni colonna è un giro`, 16, 'var(--soft)');
          for (let c = 0; c < k; c++) {
            const alte = Math.ceil((testo.length - c) / k);
            S('rect', { x: x0 + c * cella + 1, y: y0 - 4, width: cella - 2, height: alte * cella + 8, rx: 4, 'stroke-width': 1.5, style: `fill:${c % 2 ? 'var(--p2-bg)' : 'var(--sheet)'};stroke:var(--p2)` }, svg);
          }
          [...testo].forEach((ch, i) => t(svg, x0 + (i % k + .5) * cella, y0 + (Math.floor(i / k) + .5) * cella, ch === ' ' ? '·' : ch, Math.min(26, cella * .8), ch === ' ' ? 'var(--line)' : 'var(--ink)'));
          letto.textContent = testo;
          meno.disabled = k <= 2 || vinto; piu.disabled = k >= 10 || vinto;
        }
        function cambia(d) {
          k = Math.min(10, Math.max(2, k + d));
          if (scitalaInv(cifrato, k) === msg && !vinto) {
            vinto = true;
            ui.dici(`Decifrato! La striscia faceva ${giri} giri.`);
            H('p', { className: 'spiega', textContent: 'Nella scitala le lettere restano le stesse: cambia solo il loro ordine. È una trasposizione, l\'altra grande famiglia di cifrari. Anche qui le chiavi sono poche: basta provare tutti i bastoni.' }, pan);
            avanti('Avanti', () => livello(3));
          }
          disegna();
        }
        cambia(0);
      }

      /* ---- substitution: a shuffled alphabet, broken by letter frequency ---- */
      function sostituzione() {
        intro.textContent = 'Ora le lettere sono mescolate a caso: ogni lettera è sostituita sempre dalla stessa altra lettera, ma senza un ordine. Le chiavi possibili sono più di un miliardo di miliardi. Però in italiano alcune lettere si usano molto più di altre, e nel messaggio cifrato si vede. Tocca una barra e scrivi la lettera che secondo te nasconde.';
        const perm = mescola([...ABC]);
        const cifrato = DANTE.replace(/[A-Z]/g, c => perm[ABC.indexOf(c)]);
        const conta = {};
        for (const c of cifrato) if (c !== ' ') conta[c] = (conta[c] || 0) + 1;
        const lettere = Object.keys(conta).sort((a, b) => conta[b] - conta[a] || a.localeCompare(b));
        const vera = Object.fromEntries(lettere.map(c => [c, ABC[perm.indexOf(c)]]));
        const scelta = {};
        let sel = lettere[0], fatto = false;
        const max = conta[lettere[0]], w = 344 / lettere.length;
        H('p', { innerHTML: `Messaggio cifrato: <b style="color:var(--p2);letter-spacing:.06em">${cifrato}</b>` }, pan);
        const letto = H('p', { className: 'grande', style: 'letter-spacing:.06em' }, pan);
        H('p', { innerHTML: 'In italiano le lettere più usate sono, in ordine: <b>E A I O N L R T S C</b>.' }, pan);
        const tasti = H('div', { className: 'scelte' }, pan);
        [...ABC].forEach(c => H('button', { type: 'button', className: 'btn', textContent: c, style: 'padding:6px 0;width:42px;text-align:center', onclick: () => assegna(c) }, tasti));
        const az = H('div', { className: 'scelte' }, pan);
        H('button', { type: 'button', className: 'btn', textContent: 'Aiutino: svela una lettera', onclick: () => { const c = lettere.find(x => scelta[x] !== vera[x]); if (c) { sel = c; assegna(vera[c]); } } }, az);
        function disegna() {
          svg.innerHTML = '';
          t(svg, 200, 16, 'Quante volte compare ogni lettera nel messaggio cifrato', 16, 'var(--soft)');
          lettere.forEach((c, i) => {
            const x = 28 + i * w, h = conta[c] / max * 170, g = S('g', {}, svg);
            S('rect', { x: x + 2, y: 220 - h, width: w - 4, height: h, rx: 3, 'stroke-width': c === sel ? 3.5 : 1.5, style: `fill:${c === sel ? 'var(--p2)' : 'var(--p2-bg)'};stroke:var(--p2)` }, g);
            t(g, x + w / 2, 210 - h, String(conta[c]), 13, 'var(--soft)');
            t(g, x + w / 2, 240, c, 20, 'var(--p2)');
            t(g, x + w / 2, 272, scelta[c] || '?', 22, scelta[c] ? 'var(--p1)' : 'var(--line)');
            S('rect', { x, y: 30, width: w, height: 260, class: 'hit' }, g);
            mossa(g, `Lettera cifrata ${c}, compare ${conta[c]} volte${scelta[c] ? ', secondo te è ' + scelta[c] : ''}`, () => { sel = c; disegna(); });
          });
          t(svg, 14, 240, '🔒', 14, 'var(--p2)'); t(svg, 14, 272, '✎', 16, 'var(--p1)');
          letto.textContent = cifrato.replace(/[A-Z]/g, c => scelta[c] || '_');
        }
        function assegna(L) {
          if (fatto || !sel) return;
          for (const c in scelta) if (scelta[c] === L) delete scelta[c];   // one plain letter for one cipher letter
          scelta[sel] = L;
          sel = lettere.find(c => !scelta[c]) || sel;
          disegna();
          if (lettere.every(c => scelta[c] === vera[c])) {
            fatto = true;
            tasti.querySelectorAll('button').forEach(x => x.disabled = true); az.querySelectorAll('button').forEach(x => x.disabled = true);
            ui.dici('Decifrato! È l\'inizio della Divina Commedia.');
            H('p', { className: 'spiega', textContent: 'Le lettere più alte del grafico erano quasi certamente vocali: è questa l\'analisi delle frequenze. Funziona meglio con messaggi lunghi, ed è il motivo per cui i cifrari a sostituzione non bastano più da secoli.' }, pan);
            avanti('Avanti', () => livello(4));
          } else if (lettere.every(c => scelta[c])) ui.dici('Hai assegnato tutte le lettere, ma qualcosa non torna: rileggi il messaggio.');
        }
        tastiera = e => {
          if (!svg.isConnected) { document.removeEventListener('keydown', tastiera); return; }
          if (e.ctrlKey || e.metaKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
          const L = e.key.toUpperCase();
          if (L.length === 1 && ABC.includes(L)) { e.preventDefault(); assegna(L); }
        };
        document.addEventListener('keydown', tastiera);
        disegna();
      }

      /* ---- Bellaso (Vigenère): four Caesar wheels taking turns ---- */
      function bellaso() {
        intro.textContent = 'Nel 1553 il bresciano Giovan Battista Bellaso ebbe un\'idea: usare tanti cifrari di Cesare a turno, guidati da una parola chiave. Con la chiave PANE la prima lettera si sposta come la P, la seconda come la A, la terza come la N, la quarta come la E, poi si ricomincia. Così la stessa lettera diventa ogni volta una lettera diversa e le frequenze si confondono. Oggi lo chiamiamo cifrario di Vigenère, dal nome di un francese che lo descrisse più tardi. Qui la parola chiave ha 4 lettere: quattro ruote, quattro colori. Scegli una ruota e girala finché le sue barre più alte cadono sulle vocali. Quando il messaggio comincia a leggersi, le parole ti dicono come sistemare le ruote che mancano.';
        const chiave = mescola(PAROLE)[0], K = [...chiave].map(c => ABC.indexOf(c));
        const cifrato = vig(BELLASO, chiave);
        const giro = [0, 0, 0, 0];
        let sel = 0, fatto = false;
        const colora = s => { let j = 0; return [...s].map(c => ABC.includes(c) ? `<span style="color:${COL[j++ % 4]}">${c}</span>` : c).join(''); };
        const decifra = () => { let j = 0; return cifrato.replace(/[A-Z]/g, c => ABC[(ABC.indexOf(c) - giro[j++ % 4] + 26) % 26]); };
        H('p', { innerHTML: `Messaggio cifrato: <b style="letter-spacing:.06em">${colora(cifrato)}</b>` }, pan);
        const letto = H('p', { className: 'grande', style: 'letter-spacing:.06em;overflow-wrap:anywhere' }, pan);
        const ruote = H('div', { className: 'schede' }, pan);
        ruote.setAttribute('role', 'group'); ruote.setAttribute('aria-label', 'Ruote');
        const bRuote = giro.map((_, j) => H('button', { type: 'button', onclick: () => { sel = j; disegna(); } }, ruote));
        const box = H('div', { className: 'scelte' }, pan);
        const comandi = [
          H('button', { type: 'button', className: 'btn', textContent: '◀ Gira', onclick: () => gira(-1) }, box),
          H('button', { type: 'button', className: 'btn', textContent: 'Gira ▶', onclick: () => gira(1) }, box),
          H('button', { type: 'button', className: 'btn', textContent: 'Aiutino: sistema una ruota', onclick: () => { const j = giro.findIndex((g, i) => g !== K[i]); if (j >= 0) { sel = j; giro[j] = K[j]; controlla(); } } }, box)
        ];
        function disegna() {
          bRuote.forEach((b, j) => { b.textContent = `Ruota ${j + 1}: ${ABC[giro[j]]}`; b.style.color = b === bRuote[sel] ? '' : COL[j]; });
          pressa(bRuote, bRuote[sel]);
          const testo = decifra();
          letto.innerHTML = colora(testo);
          svg.innerHTML = '';
          const conta = Array(26).fill(0);
          let j = 0;
          for (const c of testo) if (ABC.includes(c)) { if (j % 4 === sel) conta[ABC.indexOf(c)]++; j++; }
          const max = Math.max(...conta, 1), w = 14, x0 = 18;
          t(svg, 200, 16, `Ruota ${sel + 1}: quante volte esce ogni lettera che decifra`, 16, 'var(--soft)');
          [...'AEIO'].forEach(v => S('rect', { x: x0 + ABC.indexOf(v) * w, y: 34, width: w, height: 226, rx: 3, style: 'fill:var(--p1-bg)' }, svg));
          conta.forEach((n, i) => {
            const h = n / max * 180;
            if (n) S('rect', { x: x0 + i * w + 2, y: 236 - h, width: w - 4, height: h, rx: 2, style: `fill:${COL[sel]}` }, svg);
            t(svg, x0 + (i + .5) * w, 250, ABC[i], 13, 'AEIO'.includes(ABC[i]) ? 'var(--p1)' : 'var(--soft)');
          });
          t(svg, 200, 284, 'Le colonne azzurre sono le vocali, le lettere più usate in italiano.', 14, 'var(--soft)');
        }
        function controlla() {
          disegna();
          if (!fatto && giro.every((g, i) => g === K[i])) {
            fatto = true;
            comandi.forEach(b => b.disabled = true);
            ui.dici(`Decifrato! La parola chiave era ${chiave}.`);
            H('p', { className: 'spiega', textContent: 'Per trecento anni lo chiamarono «il cifrario indecifrabile». Poi, nell\'Ottocento, Charles Babbage e Friedrich Kasiski capirono come scoprire quanto è lunga la parola chiave. Da lì basta dividere il messaggio in gruppi e fare l\'analisi delle frequenze su ognuno, come hai fatto tu con le ruote. Più la chiave è lunga, più i gruppi sono corti e il trucco funziona male.' }, pan);
            avanti('Avanti', () => livello(5));
          }
        }
        function gira(d) { giro[sel] = (giro[sel] + d + 26) % 26; controlla(); }
        disegna();
      }

      /* ---- the prime lock: multiplying is easy, going back is hard ---- */
      function lucchetto(j) {
        const [n, p, q, m] = PRIMI[j];
        ui.titolo(`Livello ${N} di ${N} · ${NOMI_LIV[N - 1]}${j ? ' (secondo)' : ''}`);
        svg.innerHTML = ''; pan.innerHTML = ''; ui.dici('');
        intro.textContent = j ? `Un lucchetto più grande: ${n}. Anche questo è il prodotto di due numeri primi.` : `I lucchetti di internet usano due numeri primi. Moltiplicarli è facile: 47 × 59 fa 2773, un attimo con la calcolatrice. Tornare indietro è difficile: trova i due numeri primi che moltiplicati fanno ${n}.`;
        const arco = S('path', { d: 'M150 128V86a50 50 0 0 1 100 0V128', 'stroke-width': 16, 'stroke-linecap': 'round', style: 'fill:none;stroke:var(--soft)' }, svg);
        arco.style.transition = 'transform .6s cubic-bezier(.2,.7,.3,1)';
        S('rect', { x: 110, y: 120, width: 180, height: 140, rx: 16, 'stroke-width': 3, style: 'fill:var(--p1-bg);stroke:var(--ink)' }, svg);
        t(svg, 200, 178, n.toLocaleString('it-IT'), 52, 'var(--p1)');
        const sotto = t(svg, 200, 228, '= ? × ?', 26, 'var(--soft)');
        H('p', { className: 'spiega', textContent: `Non serve provare tutti i numeri: basta provare 2, 3, 5, 7, 11, 13, … cioè i numeri primi, fino a ${m}, perché ${m} × ${m} è già più di ${n}.` }, pan);
        const riga = H('div', { className: 'scelte' }, pan);
        const campo = H('input', { type: 'number', className: 'campo-num', min: 2, inputMode: 'numeric', placeholder: 'es. 7' }, riga);
        campo.setAttribute('aria-label', `Per quale numero divido ${n}?`);
        const prova = H('button', { type: 'button', className: 'btn forte', textContent: 'Dividi', onclick: dividi }, riga);
        campo.addEventListener('keydown', e => { if (e.key === 'Enter') dividi(); });
        const diario = H('p', { style: 'color:var(--soft)' }, pan);
        const fatti = [];
        let tentativi = 0;
        function dividi() {
          const d = Math.floor(+campo.value);
          if (!(d > 1 && d < n)) return ui.dici(`Scrivi un numero tra 2 e ${n - 1}.`);
          tentativi++;
          if (n % d) {
            ui.dici(`${n} : ${d} = ${(n / d).toLocaleString('it-IT', { maximumFractionDigits: 2 })}. Non è intero: ${d} non va.`);
            fatti.push(d); diario.textContent = 'Già provati: ' + fatti.join(', ');
            campo.select(); return;
          }
          prova.disabled = campo.disabled = true;
          arco.style.transform = 'translateY(-30px)'; arco.style.stroke = 'var(--p1)';
          sotto.textContent = `= ${p} × ${q}`; sotto.style.fill = 'var(--p1)';
          ui.dici(`${n} : ${d} = ${n / d}. Aperto in ${tentativi} ${tentativi === 1 ? 'tentativo' : 'tentativi'}!`);
          if (!j) return avanti('Prova un lucchetto più grande', () => lucchetto(1));
          H('p', { className: 'spiega', textContent: 'I lucchetti veri, come quelli che proteggono i pagamenti online, usano numeri primi con centinaia di cifre. Moltiplicarli è questione di un attimo; trovare i due primi partendo dal prodotto richiederebbe ai computer di oggi un tempo lunghissimo. Tutta la sicurezza sta in questa differenza. Nel Laboratorio puoi provare un RSA in miniatura, costruito proprio con 53 e 61.' }, pan);
          ui.fine('Codice violato');
        }
      }

      /* ---- the lab: write, encrypt, decrypt your own messages ---- */
      function laboratorio() {
        pulisci();
        svg.style.display = 'none';
        ui.titolo('Laboratorio · cifra e decifra');
        intro.textContent = 'Scrivi un messaggio, scegli un cifrario e una chiave: il laboratorio lo cifra mentre scrivi. Se un amico ti manda un messaggio cifrato, incollalo, premi Decifra e usa la stessa chiave. Le lettere accentate diventano lettere semplici: È diventa E.';
        const tipi = H('div', { className: 'schede' }, pan);
        tipi.setAttribute('role', 'group'); tipi.setAttribute('aria-label', 'Cifrario');
        const bTipi = Object.entries(LAB).map(([id, c]) => { const b = H('button', { type: 'button', textContent: c.nome, onclick: () => { lab.c = id; aggiorna(); } }, tipi); b.dataset.id = id; return b; });
        const versi = H('div', { className: 'schede' }, pan);
        versi.setAttribute('role', 'group'); versi.setAttribute('aria-label', 'Cifra o decifra');
        const bCifra = H('button', { type: 'button', textContent: 'Cifra', onclick: () => { lab.verso = 1; aggiorna(); } }, versi);
        const bDecifra = H('button', { type: 'button', textContent: 'Decifra', onclick: () => { lab.verso = -1; aggiorna(); } }, versi);
        const etTesto = H('label', { style: 'font-weight:800' }, pan);
        const area = H('textarea', { value: lab.testo, rows: 4, style: 'width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border:2px solid var(--ink);border-radius:10px;background:var(--sheet);resize:vertical' }, pan);
        area.id = 'lab-testo'; etTesto.htmlFor = 'lab-testo';
        const rigaChiave = H('div', { className: 'scelte', style: 'align-items:center' }, pan);
        const etChiave = H('label', { style: 'font-weight:800' }, rigaChiave);
        const campo = H('input', { className: 'campo-num', style: 'width:12em' }, rigaChiave);
        campo.id = 'lab-chiave'; etChiave.htmlFor = 'lab-chiave';
        const nota = H('p', { className: 'spiega' }, pan);
        H('p', { textContent: 'Risultato:', style: 'font-weight:800;margin-bottom:0' }, pan);
        const out = H('p', { className: 'grande', style: 'letter-spacing:.04em;overflow-wrap:anywhere;min-height:1.2em' }, pan);
        out.setAttribute('aria-live', 'polite');
        const box = H('div', { className: 'scelte' }, pan);
        H('button', { type: 'button', className: 'btn forte', textContent: 'Copia il risultato', onclick: () => {
          if (!out.dataset.v) return;
          (navigator.clipboard ? navigator.clipboard.writeText(out.dataset.v) : Promise.reject())
            .then(() => ui.dici('Copiato: ora puoi incollarlo in un messaggio.'), () => ui.dici('Non riesco a copiare: seleziona il risultato e copialo a mano.'));
        } }, box);
        H('button', { type: 'button', className: 'btn', textContent: 'Prova a rovesciarlo', onclick: () => {
          if (!out.dataset.v) return;
          area.value = lab.testo = out.dataset.v; lab.verso = -lab.verso; aggiorna();
          ui.dici(lab.verso > 0 ? 'Rovesciato: ora lo cifri di nuovo.' : 'Rovesciato: con la stessa chiave deve tornare il messaggio di partenza.');
        } }, box);
        area.addEventListener('input', () => { lab.testo = area.value; calcola(); });
        campo.addEventListener('input', () => { lab.chiavi[lab.c] = campo.value; calcola(); });
        function aggiorna() {
          const c = LAB[lab.c];
          pressa(bTipi, bTipi.find(b => b.dataset.id === lab.c));
          pressa([bCifra, bDecifra], lab.verso > 0 ? bCifra : bDecifra);
          etTesto.textContent = lab.verso > 0 ? 'Il tuo messaggio' : (lab.c === 'rsa' ? 'Il messaggio cifrato (i numeri)' : 'Il messaggio cifrato');
          area.placeholder = lab.verso > 0 ? 'es. Ci vediamo alle cinque dietro la palestra' : 'Incolla qui il messaggio cifrato';
          rigaChiave.hidden = !c.chiave;
          if (c.chiave) {
            etChiave.textContent = c.chiave.etichetta;
            campo.type = c.chiave.tipo; campo.min = c.chiave.min ?? ''; campo.max = c.chiave.max ?? '';
            campo.inputMode = c.chiave.tipo === 'number' ? 'numeric' : 'text';
            campo.value = lab.chiavi[lab.c] ?? c.chiave.def;
          }
          calcola();
        }
        function calcola() {
          const c = LAB[lab.c], k = c.chiave ? campo.value : '';
          nota.textContent = c.nota(k);
          const v = lab.testo.trim() ? c.f(norm(lab.testo), k, lab.verso) : '';
          out.dataset.v = v;
          out.textContent = v || 'Il risultato appare qui.';
          out.style.color = v ? (lab.verso > 0 ? 'var(--p2)' : 'var(--p1)') : 'var(--line)';
          ui.dici('');
        }
        aggiorna();
      }

      livello(0);
    }
  });
})();
