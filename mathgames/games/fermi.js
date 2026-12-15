/* Fermi · stime a occhio: indovinare l'ordine di grandezza */
(() => {
  // r: the reasoned estimate the guess is scored against (a Fermi answer, not an exact count)
  const DOMANDE = [
    { d: 'Quanti secondi ha vissuto un bambino di 10 anni?', r: 10 * 365 * 24 * 3600, aiuto: 'Quanti secondi ci sono in un\'ora? Quante ore in un giorno? Quanti giorni in un anno?', conto: '10 anni × 365 giorni × 24 ore × 3600 secondi' },
    { d: 'Quante volte batte il tuo cuore in un anno?', r: 75 * 60 * 24 * 365, aiuto: 'Metti due dita sul polso e conta i battiti in un minuto.', conto: 'circa 75 battiti al minuto × 60 minuti × 24 ore × 365 giorni' },
    { d: 'Quanti capelli hai in testa?', r: 500 * 200, aiuto: 'Quanti centimetri quadrati di testa sono coperti di capelli? E quanti capelli ci sono in un quadratino di un centimetro?', conto: 'circa 500 cm² di testa con i capelli × circa 200 capelli per cm²' },
    { d: 'Quanti chicchi ci sono in un pacco di riso da un chilo?', r: 1000 / .025, aiuto: 'Quanto pesa un chicco? Molto meno di un grammo: ne servono parecchi per fare un grammo.', conto: '1000 grammi : circa 0,025 grammi per chicco' },
    { d: 'Quante gocce d\'acqua servono per riempire una vasca da bagno?', r: 150000 * 20, aiuto: 'Quanti litri tiene una vasca? E quante gocce ci sono in un cucchiaino?', conto: 'circa 150 litri = 150.000 millilitri × circa 20 gocce per millilitro' },
    { d: 'Quanti passi servono per fare il giro della Terra lungo l\'Equatore?', r: 40e6 / .7, aiuto: 'Il giro della Terra è lungo circa 40.000 km. Quanto è lungo un tuo passo?', conto: '40.000 km = 40 milioni di metri : circa 0,7 metri a passo' },
    { d: 'Quante volte sbatti le palpebre in un anno?', r: 15 * 60 * 16 * 365, aiuto: 'Conta quante volte sbatti le palpebre in un minuto. Quante ore al giorno sei sveglio?', conto: 'circa 15 volte al minuto × 60 minuti × 16 ore da svegli × 365 giorni' },
    { d: 'Quanti fogli di carta impilati servono per arrivare in cima alla Torre di Pisa?', r: 56000 * 10, aiuto: 'La torre è alta circa 56 metri. Una risma da 500 fogli è alta circa 5 centimetri.', conto: '56 metri = 56.000 millimetri × 10 fogli per millimetro' },
    { d: 'Quante pizze si mangiano in Italia in un anno?', r: 59e6 * 52, aiuto: 'Quanti italiani ci sono? Ogni quanto mangia una pizza una persona?', conto: 'circa 59 milioni di persone × una pizza a settimana × 52 settimane' },
    { d: 'Quanti litri d\'acqua beve una persona in tutta la vita?', r: 1.5 * 365 * 80, aiuto: 'Quanti bicchieri bevi in un giorno? E quanti anni dura una vita?', conto: 'circa 1,5 litri al giorno × 365 giorni × 80 anni' },
    { d: 'Quanti granelli di sabbia ci sono in un secchiello da spiaggia?', r: 3e6 * 8, aiuto: 'Un granello è largo circa mezzo millimetro. Quanti ne stanno in un cubetto di un millimetro?', conto: 'un secchiello da 3 litri = 3 milioni di mm³ × circa 8 granelli per mm³' },
    { d: 'Quante lettere ci sono in un romanzo di 300 pagine?', r: 300 * 300 * 5, aiuto: 'Quante parole ci sono in una pagina? Quanto è lunga una parola?', conto: '300 pagine × circa 300 parole per pagina × circa 5 lettere per parola' },
    { d: 'Quanti mattoncini da costruzione servono per riempire un cubo di un metro di lato?', r: 1e6 / 5, aiuto: 'Un mattoncino classico occupa circa 5 centimetri cubi. Quanti cm³ ci sono in un metro cubo?', conto: '1 metro cubo = 1 milione di cm³ : circa 5 cm³ per mattoncino' },
    { d: 'Quanti respiri fai in un giorno?', r: 15 * 60 * 24, aiuto: 'Conta i tuoi respiri per un minuto. Quanti minuti ha un giorno?', conto: 'circa 15 respiri al minuto × 60 minuti × 24 ore' }
  ];
  const TURNO = 6, MAX = 10;
  // 4500 → "4.500", 315360000 → "320 milioni"
  const num = n => {
    const f = x => x.toLocaleString('it-IT', { maximumSignificantDigits: 2 });
    n = +n.toPrecision(2);   // 999.999 → 1.000.000, so it reads "1 milione" and not "1000 mila"
    if (n < 1e4) return f(n);
    if (n < 1e6) return f(n / 1e3) + ' mila';
    const [x, uno, tanti] = n < 1e9 ? [n / 1e6, ' milione', ' milioni'] : [n / 1e9, ' miliardo', ' miliardi'];
    return f(x) + (f(x) === '1' ? uno : tanti);
  };
  console.assert(num(4500) === '4500' || num(4500) === '4.500', 'fermi: numeri piccoli');
  console.assert(num(315360000) === '320 milioni' && num(45000) === '45 mila' && num(999999) === '1 milione' && num(3.1e9) === '3,1 miliardi', 'fermi: numeri in parole');
  // points from the distance in powers of ten
  const punti = d => d <= Math.log10(2) ? 3 : d <= 1 ? 2 : d <= 2 ? 1 : 0;
  console.assert(punti(.2) === 3 && punti(.9) === 2 && punti(1.5) === 1 && punti(3) === 0, 'fermi: punti');
  const ETICHETTE = ['1', '10', '100', '1 mila', '10 mila', '100 mila', '1 mln', '10 mln', '100 mln', '1 mld', '10 mld'];

  GIOCHI.push({
    id: 'fermi', solo: true,
    nome: 'Fermi',
    frase: 'Quanti capelli hai in testa? Nessuno lo sa, ma si può stimare. Spezza la domanda in pezzi e indovina l\'ordine di grandezza.',
    chips: ['1 giocatore', '10 minuti', 'stime', 'ordini di grandezza'],
    invito: 'Domanda 1 di 6',
    disegno: `<svg class="mano" viewBox="0 0 120 90" aria-hidden="true"><line x1="8" y1="58" x2="112" y2="58" style="stroke:var(--ink)" stroke-width="3" stroke-linecap="round"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${12 + i * 19}" y1="52" x2="${12 + i * 19}" y2="64" style="stroke:var(--ink)" stroke-width="2.5"/>`).join('')}<path d="M69 44l-6-12h12z" style="fill:var(--p1)"/><rect x="50" y="49" width="38" height="18" rx="3" style="fill:var(--p2);opacity:.25"/><text x="60" y="80" class="scritta" font-size="15" style="fill:var(--soft)">10 · 100 · 1000</text><text x="69" y="20" class="scritta" font-size="18" style="fill:var(--p2)">≈</text></svg>`,
    regole: [
      'Ogni partita ha sei domande impossibili da contare, ma possibili da stimare.',
      'Sposta il cursore sul numero che ti sembra giusto. Non serve la cifra esatta: conta l\'ordine di grandezza, cioè se sono migliaia, milioni o miliardi.',
      'Entro il doppio o la metà della stima ragionata fai 3 punti, entro dieci volte 2 punti, entro cento volte 1 punto.',
      'Se sei bloccato chiedi un aiutino: spezza la domanda in pezzi più piccoli.'
    ],
    perche: 'Enrico Fermi, fisico italiano premio Nobel, chiedeva ai suoi studenti cose come «quanti accordatori di pianoforte ci sono a Chicago?». Nessuno lo sa, ma si può spezzare la domanda in pezzi che conosci più o meno: quante persone, quanti pianoforti, ogni quanto si accordano. Gli errori dei pezzi tendono a compensarsi, e il risultato finisce quasi sempre nell\'ordine di grandezza giusto. Il cursore va per potenze di dieci: un passo è sempre «dieci volte tanto», come succede negli ordini di grandezza.',
    viewBox: '0 0 400 145',
    avvio(svg, ui) {
      const foglio = svg.parentNode;
      const dom = H('p', { className: 'grande' });
      foglio.insertBefore(dom, svg);
      const pan = H('div', { className: 'pannello' }, foglio);
      const giro = mescola(DOMANDE).slice(0, TURNO);
      let k = 0, tot = 0;
      const X = v => 20 + v / MAX * 360;
      function asse() {
        svg.innerHTML = '';
        S('line', { x1: 14, y1: 70, x2: 386, y2: 70, 'stroke-width': 3, 'stroke-linecap': 'round', style: 'stroke:var(--ink)' }, svg);
        ETICHETTE.forEach((t, i) => {
          S('line', { x1: X(i), y1: 62, x2: X(i), y2: 78, 'stroke-width': 2.5, style: 'stroke:var(--ink)' }, svg);
          S('text', { x: X(i), y: i % 2 ? 108 : 92, class: 'scritta', 'font-size': 15, style: 'fill:var(--soft)' }, svg).textContent = t;
        });
        const bande = S('g', {}, svg), freccia = S('g', {}, svg);
        return { bande, freccia };
      }
      let parti;
      function segna(v) {
        parti.freccia.innerHTML = '';
        S('path', { d: `M${X(v)} 60l-8-16h16z`, style: 'fill:var(--p1)' }, parti.freccia);
        S('text', { x: Math.min(340, Math.max(60, X(v))), y: 26, class: 'scritta', 'font-size': 22, style: 'fill:var(--p1)' }, parti.freccia).textContent = 'tu: ' + num(10 ** v);
      }
      function domanda() {
        const q = giro[k];
        ui.titolo(`Domanda ${k + 1} di ${TURNO}`);
        ui.dici(`Punti finora: ${tot}`);
        dom.textContent = q.d;
        parti = asse();
        pan.innerHTML = '';
        const box = H('label', { className: 'cursore' }, pan);
        const val = H('span', { className: 'grande' }, box);
        const cur = H('input', { type: 'range', min: 0, max: MAX, step: .05, value: 3 }, box);
        cur.setAttribute('aria-label', 'La tua stima');
        const mostra = () => { const t = num(10 ** +cur.value); val.textContent = t; cur.setAttribute('aria-valuetext', t); segna(+cur.value); };
        cur.oninput = mostra; mostra();
        const az = H('div', { className: 'scelte' }, pan);
        const bAiuto = H('button', { type: 'button', className: 'btn', textContent: 'Aiutino', onclick: () => { bAiuto.remove(); H('p', { className: 'spiega', textContent: q.aiuto }, pan); } }, az);
        H('button', { type: 'button', className: 'btn forte', textContent: 'Rispondi', onclick: () => rispondi(q, +cur.value, cur, az) }, az);
      }
      function rispondi(q, v, cur, az) {
        cur.disabled = true; az.remove();
        const a = Math.log10(q.r), d = Math.abs(v - a), p = punti(d);
        tot += p;
        // scoring bands around the estimate: ×100, ×10, ×2
        [[2, .18], [1, .3], [Math.log10(2), .55]].forEach(([w, o]) => S('rect', { x: X(Math.max(0, a - w)), y: 56, width: X(Math.min(MAX, a + w)) - X(Math.max(0, a - w)), height: 28, rx: 4, style: `fill:var(--p2);opacity:${o}` }, parti.bande));
        S('text', { x: Math.min(340, Math.max(60, X(a))), y: 132, class: 'scritta', 'font-size': 18, style: 'fill:var(--p2)' }, parti.bande).textContent = 'stima: ' + num(q.r);
        const volte = 10 ** d;
        const quanto = volte < 1.1 ? 'praticamente lo stesso numero' : `${volte.toLocaleString('it-IT', { maximumSignificantDigits: 2 })} volte ${v > a ? 'di più' : 'di meno'}`;
        const giudizio = ['Lontano', 'Vicino: entro cento volte', 'Ordine di grandezza giusto', 'Centro!'][p];
        ui.dici(`${giudizio}: ${p ? '+' + p : 0} ${p === 1 ? 'punto' : 'punti'}. Totale: ${tot}`);
        H('p', { innerHTML: `<b>La stima ragionata: circa ${num(q.r)}.</b> Tu hai detto ${num(10 ** v)}: ${quanto}.` }, pan);
        H('p', { className: 'spiega', textContent: 'Come si stima: ' + q.conto + ' ≈ ' + num(q.r) + '.' }, pan);
        const ultimo = k === TURNO - 1;
        H('button', { type: 'button', className: 'btn forte', textContent: ultimo ? 'Vedi il risultato' : 'Prossima domanda', onclick: () => {
          if (!ultimo) { k++; return domanda(); }
          pan.innerHTML = '';
          H('p', { className: 'grande', textContent: tot >= 14 ? 'Stimatore da premio Nobel.' : tot >= 9 ? 'Buon occhio per gli ordini di grandezza.' : 'Prova a spezzare le domande in pezzi: aiuta molto.' }, pan);
          ui.fine(`${tot} punti su ${TURNO * 3}`);
        } }, pan);
      }
      domanda();
    }
  });
})();
