/* Due in testa: il motore del gioco, uguale per le due lingue. I testi sono in T, dentro ogni pagina. */
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=(n,d=2)=>Number(n).toLocaleString(T.loc,{maximumFractionDigits:d});
const eur=n=>Number(n).toLocaleString(T.loc,{style:'currency',currency:T.cur,maximumFractionDigits:0});
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const U=T.ui,R=T.r;

/* ---------- disegni ---------- */
const svg=(b,v='0 0 100 100',c='')=>`<svg viewBox="${v}" class="${c}" aria-hidden="true">${b}</svg>`;
// umore di Lampo: '' contento, 'o' sorpreso, 'u' offeso
const LAMPO=(u='')=>`<g class="zip"><path class="bordo" d="M104 6l18 34 36-22-6 42 42 4-30 30 34 24-42 8 12 42-40-18-18 36-20-34-38 22 6-42L14 124l34-24L20 70l42-4-8-40 36 18Z"/><path class="l" d="M78 160l-14 26h-18M122 160l10 24h18M166 112l26-18M34 114L8 100"/><path class="r j" d="M104 6l18 34 36-22-6 42 42 4-30 30 34 24-42 8 12 42-40-18-18 36-20-34-38 22 6-42L14 124l34-24L20 70l42-4-8-40 36 18Z"/><circle class="p" cx="58" cy="112" r="10"/><circle class="p" cx="148" cy="108" r="10"/><circle class="w" cx="80" cy="84" r="20"/><circle class="w" cx="124" cy="82" r="23"/><g class="pup"><circle class="i" cx="86" cy="84" r="9"/><circle class="i" cx="132" cy="82" r="10"/><circle class="w" cx="89" cy="80" r="3"/><circle class="w" cx="136" cy="78" r="3.5"/></g>${u==='o'?'<ellipse class="i" cx="103" cy="130" rx="13" ry="16"/>':u==='u'?'<path class="l" d="M82 136q22-18 44 0"/>':'<path class="i" d="M72 114q32 12 64-4-4 34-32 34-26 0-32-30Z"/><path class="p" d="M88 138q14-12 34-4-8 10-18 10-10 0-16-6Z"/>'}</g>`;
const FLEMMA=s=>`<g class="yawn"><path class="bordo" d="M26 198Q18 118 50 78 64 22 102 22t52 56q32 40 24 120ZM44 118q-24 26 10 48M160 118q24 26-10 48"/><path class="t" d="M26 198Q18 118 50 78 64 22 102 22t52 56q32 40 24 120Z"/><path class="t2" d="M44 118q-24 26 10 48M160 118q24 26-10 48"/><path class="w" d="M102 44q-44 0-46 40 2 42 46 42t46-42q-2-40-46-40Z"/><path class="i" d="M60 82q4-20 30-10 4 18-12 26-16 0-18-16ZM144 82q-4-20-30-10-4 18 12 26 16 0 18-16Z"/>${s?'<circle class="w" cx="78" cy="83" r="9"/><circle class="w" cx="126" cy="83" r="9"/><g class="pup"><circle class="i" cx="80" cy="84" r="5"/><circle class="i" cx="128" cy="84" r="5"/></g>':'<path class="lw" d="M68 85q9 7 18 0M118 85q9 7 18 0"/>'}<ellipse class="i" cx="102" cy="99" rx="10" ry="7"/><path class="l s4" d="M86 110q16 ${s?12:8} 32 0"/><circle class="p" cx="64" cy="106" r="7"/><circle class="p" cx="140" cy="106" r="7"/><path class="l s4" d="M56 158l14 2M56 168l14 4M148 158l-14 2M148 168l-14 4"/></g>${s?'':'<g class="zz i"><text x="158" y="46" font-size="34">Z</text><text x="184" y="20" font-size="22">Z</text></g>'}`;
const GATTO='<path class="v" d="M28 98Q18 52 34 38L30 12l20 14h16L86 12l-4 26q16 14 6 60Z"/><circle class="y" cx="46" cy="46" r="9"/><circle class="y" cx="72" cy="46" r="9"/><circle class="i" cx="47" cy="47" r="4.5"/><circle class="i" cx="71" cy="47" r="4.5"/><path class="p" d="M55 57h8l-4 5z"/><path class="l s3" d="M59 62q-6 8-12 2M59 62q6 8 12 2M28 58l-16-3M28 64l-15 4M90 58l14-3M90 64l13 4"/>';
const PAPERO='<path class="y" d="M10 58q4 32 42 32 40 0 42-38 2-26-18-26-18 0-18 20-28 4-48 12Z"/><path class="r" d="M88 36l12 6-14 7z"/><circle class="i" cx="78" cy="38" r="4"/><path class="o2" d="M30 62q14-12 28 2-10 16-28-2Z"/>';
const uccello=(a,b)=>`<path class="${b}" d="M4 62l26-14-4 24z"/><path class="${a}" d="M22 60q2 28 34 28 30 0 32-34 0-26-20-26-16 0-18 18-16 2-28 14Z"/><path class="y" d="M86 44l14 8-16 6z"/><circle class="w" cx="74" cy="46" r="7"/><circle class="i" cx="76" cy="46" r="3.5"/><path class="${b}" d="M36 60q18-8 26 6-14 14-26-6ZM62 30l-6-18 12 10 2-18 8 18 10-8-6 20z"/>`;
const PICCIONE='<path class="q" d="M6 66l26-12-2 18z"/><path class="q" d="M24 62q4 24 32 24 28 0 28-32 0-20-16-20-14 0-14 16-18 2-30 12Z"/><path class="i" d="M82 48l10 5-11 4z"/><circle class="i" cx="71" cy="46" r="3"/>';
const TAZZA=c=>`<path class="l s10 ${c}s" d="M70 42q26 0 22 22t-26 18"/><path class="${c}" d="M14 32h58v46q0 16-16 16H30q-16 0-16-16Z"/><path class="w" d="M26 52q8-10 17 2 9-12 17-2 4 12-17 26-21-14-17-26Z"/><path class="l s4 fumo" d="M30 24q-6-8 0-16M46 24q-6-8 0-16M62 24q-6-8 0-16"/>`;
const gente=(capelli,vest,extra,pelle='k1')=>`<path class="${vest}" d="M30 200q-6-74 70-76 76 2 70 76Z"/><path class="${pelle}" d="M86 100h28v34q-14 12-28 0Z"/>${capelli[0]}<circle class="${pelle}" cx="100" cy="72" r="40"/>${capelli[1]}<circle class="i" cx="86" cy="74" r="4.5"/><circle class="i" cx="116" cy="74" r="4.5"/><path class="l s4" d="M88 92q12 9 24 0"/>${extra}`;
const VISI=[gente(['','<path class="i" d="M60 66q2-38 40-38t40 38q-14-18-40-18T60 66Z"/>'],'g','<circle class="l s4" cx="86" cy="74" r="13"/><circle class="l s4" cx="116" cy="74" r="13"/><path class="r" d="M92 130h16l6 44-14 14-14-14z"/><path class="w" d="M34 160h44v40H34z"/><path class="l s4" d="M42 172h28M42 184h20"/>'),
 gente(['<path class="o" d="M100 10q-62 0-62 60 0 40 18 56h88q18-16 18-56 0-60-62-60Z"/>','<path class="o" d="M58 70q6-40 42-40t42 40q-18-20-42-22-24 2-42 22Z"/>'],'p','<path class="l s6" d="M160 200V120"/><path class="y" d="M128 76h64v48h-64z"/><path class="g" d="M160 84q18 10 0 32-18-22 0-32Z"/>','k2')];
const O={
occhio:'<ellipse class="v" cx="50" cy="49" rx="40" ry="46"/><ellipse class="b" cx="50" cy="49" rx="31" ry="37"/><path class="w" d="M22 49q28-30 56 0-28 30-56 0Z"/><circle class="t" cx="50" cy="49" r="14"/><circle class="i" cx="50" cy="49" r="8"/><circle class="w" cx="54" cy="45" r="3"/>',
zaino:'<path class="l s6" d="M36 24q0-18 14-18t14 18"/><rect class="r" x="16" y="18" width="68" height="78" rx="24"/><path class="o2" d="M16 44q34 16 68 0v10q-34 16-68 0z"/><rect class="y" x="28" y="60" width="44" height="28" rx="8"/><path class="l s4" d="M28 70h44M50 70v8"/>',
finestra:'<rect class="w" x="8" y="6" width="84" height="82" rx="8"/><rect class="b" x="17" y="15" width="66" height="64"/><g transform="translate(22 20) scale(.56)">'+uccello('p','g')+'</g><path class="l s4 ws" d="M50 15v64M17 47h66" opacity=".55"/><rect class="y" x="3" y="86" width="94" height="10" rx="5"/>',
porta:'<path class="w" d="M14 98V42q0-38 36-38t36 38v56z"/><path class="g" d="M22 98V44q0-32 28-32t28 32v54z"/><circle class="y" cx="68" cy="60" r="5"/><circle class="w" cx="50" cy="38" r="9"/><circle class="i" cx="50" cy="38" r="4"/>',
papero:'<ellipse class="b" cx="50" cy="82" rx="48" ry="15"/><ellipse class="w" cx="50" cy="82" rx="30" ry="9"/><ellipse class="r" cx="50" cy="82" rx="16" ry="5"/><g transform="translate(14 4) scale(.74)">'+PAPERO+'</g>',
ruota:'<path class="l s8" d="M50 60L32 96M50 60l18 36"/><circle class="w" cx="50" cy="48" r="44"/><g><path class="r" d="M50 48V10a38 38 0 0 1 33 19z"/><path class="t" d="M50 48l33 19a38 38 0 0 1-33 19z"/><path class="p" d="M50 48L17 67a38 38 0 0 1 0-38z"/></g><circle class="i" cx="50" cy="48" r="6"/><path class="y" d="M50 14L42 0h16z"/>',
moneta:'<circle class="o2" cx="54" cy="53" r="43"/><circle class="y" cx="48" cy="49" r="43"/><circle class="l s4 os" cx="48" cy="49" r="32"/><path class="i" d="M48 25l7 16 17 2-13 12 4 17-15-9-15 9 4-17-13-12 17-2Z"/>',
tazza:TAZZA('p'),
tv:'<path class="l s4" d="M50 22L32 4M50 22L70 2"/><rect class="v" x="4" y="20" width="92" height="66" rx="14"/><rect class="b" x="13" y="29" width="58" height="48" rx="8"/><path class="w" d="M20 66h44v6H20zM22 36h20v20H22zM48 38h16v5H48zM48 49h12v5H48z"/><circle class="y" cx="84" cy="40" r="6"/><circle class="r" cx="84" cy="58" r="6"/><path class="l s6" d="M26 86l-6 10M74 86l6 10"/>',
vasca:'<path class="l s6" d="M84 46V20q0-12-12-12T60 18"/><path class="b" d="M10 48q10-14 22-4 10-12 22-2 12-10 34 6z"/><path class="w" d="M4 46h92v8q0 32-30 32H34Q4 86 4 54Z"/><path class="y" d="M24 84h12l-4 12h-8zM64 84h12v12h-8z"/><path class="l s4 ts" d="M36 14v20M27 19l18 10M45 19L27 29"/>',
notte:'<path class="y" d="M62 6a40 40 0 1 0 30 60A34 34 0 0 1 62 6Z"/><path class="w" d="M78 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>'};
// le cose da mettere nello zaino, nell'ordine di R.zaino.c
const COSE=['<rect class="t" x="14" y="10" width="72" height="80" rx="6"/><path class="w" d="M34 26h42v18H34z"/><path class="l s4" d="M24 10v80"/>','<rect class="p" x="4" y="34" width="92" height="34" rx="17"/><path class="l s4" d="M14 50h66"/><circle class="y" cx="82" cy="50" r="6"/>','<path class="r" d="M50 30q-14-12-30 0-14 20 6 48 12 16 24 8 12 8 24-8 20-28 6-48-16-12-30 0Z"/><path class="l s4" d="M50 30q0-14 10-22"/><path class="g" d="M56 18q8-14 24-8-6 14-24 8Z"/>','<rect class="b" x="30" y="24" width="40" height="72" rx="12"/><rect class="i" x="36" y="6" width="28" height="18" rx="5"/><path class="w" d="M30 46h40v16H30z"/>','<path class="y" d="M6 64L72 8l22 24-66 58z"/><path class="l s4" d="M26 56l8 10M42 42l8 10M58 28l8 10"/>','<circle class="l s8 os" cx="30" cy="34" r="20"/><path class="l s8 os" d="M44 48l42 40M70 72l12-12M58 62l10-10"/>','<path class="v" d="M32 10h36l28 22-12 18-12-8v50H28V42l-12 8L4 32z"/><path class="w" d="M38 10q12 16 24 0z"/>','<path class="w" d="M12 26h76v52H12z"/><path class="o2" d="M12 26h76L50 56z"/><path class="l s4" d="M12 26l38 30 38-30"/>'];
const SCARPA='<path class="t" d="M6 78V40h30q8 22 34 24 24 2 24 14z"/><path class="w" d="M6 78h88v12H6z"/><path class="l s4" d="M36 46l14-8M44 56l14-8M54 62l12-9"/>';
const PING='<path class="i" d="M50 6q28 0 28 46 0 42-28 42T22 52Q22 6 50 6Z"/><path class="w" d="M50 34q18 0 18 28 0 26-18 26T32 62q0-28 18-28Z"/><circle class="w" cx="41" cy="26" r="6"/><circle class="w" cx="59" cy="26" r="6"/><circle class="i" cx="42" cy="27" r="3"/><circle class="i" cx="58" cy="27" r="3"/><path class="r" d="M43 35h14l-7 9zM32 90h16v7H28zM52 90h16l4 7H52z"/>';
const TART='<ellipse class="g" cx="46" cy="54" rx="38" ry="28"/><path class="l s4" d="M46 28v52M18 44l56 20M74 44L18 64"/><path class="y" d="M80 46q18-8 18 6t-18 10zM14 74l-10 14 20-6zM72 76l14 12-22-6z"/><circle class="i" cx="90" cy="50" r="2.5"/>';
const BURG='<path class="o" d="M8 44Q10 12 50 12t42 32z"/><path class="g" d="M4 46h92l-8 12-12-6-12 8-14-8-14 8-12-8-12 6z"/><path class="i" d="M8 60h84v14H8z"/><path class="o" d="M8 76h84q0 16-16 16H24Q8 92 8 76Z"/><path class="l s4 ws" d="M34 26l6 2M52 21l6 2M66 29l6 2"/>';
const MANO='<path class="k1" d="M30 100V58Q16 48 20 40q6-6 16 4V16q0-8 7-8t7 8v22l2-26q0-7 7-7t7 8l-1 26 5-18q2-7 8-5t5 9l-8 40q-2 18-10 35Z"/>';
const OCCHIONE='<ellipse class="v" cx="200" cy="150" rx="186" ry="146"/><ellipse class="b" cx="200" cy="150" rx="168" ry="130"/><path class="w" d="M50 158q150-150 300 0-150 130-300 0Z"/><circle class="t" cx="200" cy="152" r="62"/><circle class="t3" cx="200" cy="152" r="54"/><g class="pupilla"><circle class="i" cx="200" cy="152" r="18"/></g><circle class="w" cx="224" cy="126" r="9"/><path class="l s8" d="M50 158q150-150 300 0M92 110l-16-20M140 82l-9-24M200 72V46M260 82l9-24M308 110l16-20"/>';
const occhietto=(r,x='')=>svg(`<circle class="w" cx="50" cy="50" r="48"/><circle class="t" cx="50" cy="50" r="38"/><circle class="i" cx="50" cy="50" r="${r}"/><circle class="w" cx="62" cy="36" r="6"/>`)+x;
const LAGO='<ellipse class="b" cx="200" cy="210" rx="196" ry="84"/><ellipse class="w" cx="200" cy="210" rx="150" ry="62"/><ellipse class="r" cx="200" cy="210" rx="108" ry="44"/><ellipse class="w" cx="200" cy="210" rx="66" ry="27"/><ellipse class="r" cx="200" cy="210" rx="28" ry="12"/>';
const OMINO='<circle cx="50" cy="24" r="20"/><path d="M14 100q-2-50 36-50t36 50z"/>';

/* la testa è una casa in sezione: [stanza, x, y, larghezza, altezza, spostamento del disegno] */
const PIANTA=[['occhio',160,44,116,126,14],['zaino',282,44,116,126,0],['finestra',404,44,116,126,-24],['porta',94,176,118,124,4],['papero',218,176,118,124,0],['ruota',342,176,118,124,0],['moneta',466,176,118,124,-6],['tazza',100,306,155,124,0],['tv',261,306,155,124,0],['vasca',422,306,155,124,-4],['notte',214,436,334,106,0]];
const TESTA='M330 20C150 10 70 120 74 250C76 290 56 312 22 366C8 390 20 402 66 410C60 440 64 452 74 460C64 472 68 484 80 492C68 548 96 566 200 556L212 720H500C484 640 516 590 556 520C640 330 560 36 330 20Z';
const stella=(x,y)=>`<path class="y" transform="translate(${x} ${y})" d="M0-13l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/>`;
// acc: stanze accese [{k,q}]; ora: la prossima; link: se si può cliccare (no nelle immagini social)
const CASA=(acc,ora,link=1)=>{const n=acc.filter(a=>a.k!=='notte').length;
 return `<svg class="casa" viewBox="-70 -76 730 798" role="${link?'group':'img'}" aria-label="${T.home.alt}"><defs><clipPath id="cr"><path d="${TESTA}" transform="translate(19 14) scale(.94)"/></clipPath></defs><g transform="translate(400 -84) scale(.92) rotate(12 100 100)">${FLEMMA(n>9)}</g><path class="i" d="${TESTA}"/><g clip-path="url(#cr)">${PIANTA.map(([k,x,y,w,h,d])=>{
 const nt=k==='notte',on=acc.find(a=>a.k===k),c=nt?.86:.7,lock=nt&&n<5&&!on;
 const g=`<rect class="muro" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><rect class="pav" x="${x}" y="${y+h-34}" width="${w}" height="34"/><g class="ob" transform="translate(${nt?x+20:x+w/2-35+d} ${y+(nt?8:14)}) scale(${c})">${O[k]}</g>${nt?`<text class="nt" x="${x+112}" y="${y+50}">${R.notte.t}</text><text class="nh" x="${x+112}" y="${y+78}">${lock?U.lock(5-n):R.notte.h}</text>`:`<text class="hh" x="${x+w/2+d}" y="${y+h-10}" text-anchor="middle">${R[k].h}</text>`}${on&&on.q?stella(nt||k==='occhio'?x+w-20:x+18,y+22):''}${on&&on.w&&!nt?`<g class="bollino" transform="translate(${k==='occhio'?x+4:x+w-47} ${k==='occhio'?y+h-84:k==='finestra'?y+h-48:y+5}) scale(.21)"><circle class="w" cx="100" cy="100" r="98"/>${on.w==='f'?`<g transform="translate(-8 4)">${FLEMMA(1)}</g>`:LAMPO()}</g>`:''}<rect class="orlo" x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" rx="6"/>`;
 const cl=`st ${on?'on':'off'} ${ora===k?'ora':''} s-${k}`;
 return link&&!lock?`<a class="${cl}" href="#${k}" aria-label="${R[k].h}, ${R[k].t}. ${on?U.lit:U.dark}">${g}</a>`:`<g class="${cl}">${g}</g>`}).join('')}</g><g transform="translate(-66 92) scale(.8) rotate(-8 100 100)">${LAMPO()}</g></svg>`};

/* ---------- suoni ---------- */
let ac,muto=false;
const nota=(f,t=0,d=.12,w='triangle',v=.16,f2)=>{if(muto)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=w;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}};
const sfx={pop:()=>nota(420,0,.09,'sine',.2,720),tic:()=>nota(900,0,.04,'square',.04),si:()=>{nota(523);nota(784,.09,.2)},no:()=>nota(220,0,.28,'sawtooth',.08,110),boing:()=>nota(180,0,.3,'sine',.25,620),luce:()=>[523,659,784,1047].forEach((f,i)=>nota(f,i*.09,.3)),freddo:()=>nota(1400,0,.25,'sine',.03,1700)};

/* ---------- stato ---------- */
const ORD=PIANTA.map(p=>p[0]),DIECI=ORD.slice(0,10);
let S={res:{},best:0},giro=0;
try{S={...S,...JSON.parse(localStorage.getItem('due'))};muto=!!S.muto}catch(e){}
const salva=()=>{try{localStorage.setItem('due',JSON.stringify(S))}catch(e){}};
const fatte=()=>DIECI.filter(k=>S.res[k]).length;
const prossima=()=>DIECI.find(x=>!S.res[x])||(S.res.notte?'':'notte');
const main=$('#main');

/* ---------- palco e voce ----------
   Ogni stanza è una funzione async. Se si cambia pagina, `giro` sale e le attese in corso non finiscono mai: la stanza vecchia si ferma lì. */
const sl=ms=>{const g=giro;return new Promise(k=>setTimeout(()=>{if(g===giro)k()},ms))};
const box=h=>{const b=$('#box');b.className='';b.removeAttribute('style');b.innerHTML=h;return b};
const passo=p=>$('#passo').style.setProperty('--p',p);
const DORME='0 -10 220 210',Q2='0 0 200 200';
const FACCE={l:()=>svg(LAMPO(),Q2),lo:()=>svg(LAMPO('o'),Q2),lu:()=>svg(LAMPO('u'),Q2),f:()=>svg(FLEMMA(1),Q2),z:()=>svg(FLEMMA(0),DORME),g:()=>svg(GATTO,'0 0 116 100')};
// riscrive il fumetto senza perdere il fuoco di chi gioca da tastiera
const voce=(w,h,x='')=>{const t=$('#talk'),had=t.contains(document.activeElement);
 t.className=`talk di-${w[0]}`;t.innerHTML=`<div class="chi">${FACCE[w]()}</div><div class="dice" aria-live="polite">${h}</div><div class="acts">${x}</div>`;if(had)t.focus({preventScroll:true});return t};
const premi=(sel,f=x=>+x.dataset.i)=>new Promise(k=>$$(sel,$('#talk')).forEach(b=>b.onclick=()=>{sfx.pop();k(f(b))}));
const di=(w,h,...b)=>{voce(w,`<p>${h}</p>`,b.map((t,i)=>`<button class="btn ${i?'':'go'}" data-i="${i}">${t}</button>`).join(''));return premi('.btn')};
const scegli=(w,h,o)=>{voce(w,`<p>${h}</p>`,o.map((t,i)=>`<button class="btn opt" data-i="${i}">${t}</button>`).join(''));return premi('.opt')};
const quanto=(w,h,{min=0,max=100,v=50,u=x=>x,go=U.ok,ends}={})=>{const t=voce(w,`<p>${h}</p>`,`<div class="quanto"><output id="q">${u(v)}</output><input type="range" id="sl" aria-label="${h.replace(/<[^>]+>/g,'')}" aria-valuetext="${u(v)}" min="${min}" max="${max}" value="${v}">${ends?`<div class="ends"><span>${ends[0]}</span><span>${ends[1]}</span></div>`:''}</div><button class="btn go">${go}</button>`),s=$('#sl',t);s.oninput=()=>{const x=u(+s.value);$('#q',t).textContent=x;s.setAttribute('aria-valuetext',x);sfx.tic()};return premi('.btn',()=>+s.value)};
const barre=(rows,u=x=>fmt(x),max=Math.max(...rows.map(r=>r[1])))=>`<div class="barre">${rows.map(([l,v,c],i)=>`<div class="bar"><span>${l}</span><b>${u(v)}</b><i class="${c}" style="--w:${Math.max(.03,v/max)};--d:${i*.25}s"></i></div>`).join('')}</div>`;
const foglio=(t,h)=>`<div class="foglio">${t?`<h2>${t}</h2>`:''}${h}</div>`;

/* dopo ogni prova: che cosa è successo, il nome, lo studio, la prova del nove, la luce */
async function svela(k,{f,own,x}){
 const d=R[k];passo(.55);
 box(own+`<div class="bollo">${f?svg(FLEMMA(1),DORME):svg(LAMPO(),Q2)}</div>`);sfx[f?'si':'boing']();
 await di(f?'f':'l',`<b class="chi-ha">${f?U.wf:U.wl}</b>${x}`,U.why);
 passo(.65);box(`<div class="nome"><div class="ogg">${svg(O[k])}</div><p>${U.name}</p><h2>${d.n}</h2></div>`);sfx.luce();
 await di('f',d.w,U.exp);
 passo(.75);box(foglio(d.st,STUDIO[k]()));
 await di('f',d.s,U.nove);
 passo(.88);box(`<div class="scena"><div class="fumetto"><p>${d.q.x}</p></div></div>`);
 const ord=shuffle([0,1]),i=await scegli('z',d.q.a||U.which,ord.map(j=>d.q.o[j])),ok=ord[i]===0;
 const prima=S.res[k];S.res[k]={w:f||prima&&prima.w==='f'?'f':'l',q:ok||!!(prima&&prima.q)};salva();sfx[ok?'si':'no']();
 // la stanza si accende subito, con la stella se la prova del nove è giusta
 passo(1);box(`<div class="luce">${'<i></i>'.repeat(12)}<div class="ogg">${svg(O[k])}</div>${ok?`<div class="premio">${svg(stella(0,0),'-15 -15 30 30')}</div>`:''}</div>`);
 const p=prossima(),n=fatte();$('.luce').insertAdjacentHTML('beforeend',tabella(U.conta(n)+(n===5?' '+U.unlock:'')));
 voce(ok?'f':'lu',`<b class="chi-ha">${ok?U.right:U.wrong}</b><p>${d.q.e}</p><p class="mossa">${U.move}: <b>${d.m}</b></p>`,`<a class="btn go" href="#${p||'quaderno'}">${p?U.next+' '+R[p].t:U.book}</a><a class="btn" href="#casa">${U.home}</a>`);
 await sl(260);sfx.luce()
}
const perc=x=>fmt(x)+'%';
// chi ha deciso finora, stanza per stanza
const tabella=(tt=U.tab)=>{const w=DIECI.filter(k=>S.res[k]).map(k=>S.res[k].w),f=w.filter(x=>x==='f').length;return `<div class="tabella"><span class="tt">${tt}</span><span class="lb">${svg(LAMPO(),Q2)}${U.chi[0]} <b>${w.length-f}</b></span><span class="fb">${svg(FLEMMA(1),DORME)}${U.chi[1]} <b>${f}</b></span></div>`};
const STUDIO={
 occhio:()=>`<div class="pupille">${[3,4,5,6,7].map((n,i)=>`<span>${occhietto(12+i*4.5)}<b>${n}</b></span>`).join('')}</div><p class="nota">${R.occhio.nota}</p>`,
 zaino:()=>barre([[R.zaino.b[0],2,'t'],[R.zaino.b[1],8,'r']],U.anni),
 finestra:()=>`<div class="nomi">${R.finestra.b.map((n,i)=>`<span class="${i%2?'':'big'}">${n}</span>`).join('')}</div><p class="nota">${R.finestra.nota}</p>`,
 porta:()=>barre([[R.porta.b[0],85,'r'],[R.porta.b[1],15,'t']],perc,100),
 // duemila voli a caso, con un maestro che sgrida sotto il 6 e loda dal 6 in su
 papero:()=>{const s=[0,0],l=[0,0];for(let i=0,a=rnd(1,10),b;i<2000;i++,a=b){b=rnd(1,10);a<6?(s[1]++,b>a&&s[0]++):(l[1]++,b<a&&l[0]++)}return barre([[R.papero.b[0],Math.round(s[0]/s[1]*100),'r'],[R.papero.b[1],Math.round(l[0]/l[1]*100),'t']],perc,100)+`<p class="nota">${R.papero.nota}</p>`},
 ruota:()=>barre([[R.ruota.b[0],25,'t'],[R.ruota.b[1],45,'r']],perc,60),
 moneta:()=>barre([[R.moneta.b[0],1,'t'],[R.moneta.b[1],2.25,'r']]),
 tazza:()=>barre([[R.tazza.b[0],7.12,'r'],[R.tazza.b[1],2.87,'t']],x=>'$ '+x.toLocaleString(T.loc,{minimumFractionDigits:2})),
 tv:()=>barre([[R.tv.b[0],72,'t'],[R.tv.b[1],22,'r']],perc,100),
 vasca:()=>barre([[R.vasca.b[0],22,'r'],[R.vasca.b[1],10,'t']],x=>U.su(x,32),32)};

/* ---------- le stanze: ognuna finisce con {f: ha risposto Flemma?, x: la frase, own: i dati di chi ha giocato} ---------- */
const G={
async occhio(){
 const d=R.occhio,b=box(`<div class="specchio">${svg(OCCHIONE,'0 0 400 300')}<div class="cifra" id="cifra"></div></div>`),pup=x=>b.style.setProperty('--pup',x),ris=[];
 const tasti=(n,h)=>new Promise(fine=>{let s='';const t=voce('f',`<p>${h}</p>`,`<div class="slot" aria-live="polite">${'<span></span>'.repeat(n)}</div><div class="tasti">${[1,2,3,4,5,6,7,8,9,0].map(x=>`<button class="tasto" data-n="${x}">${x}</button>`).join('')}</div>`);
  const giu=x=>{if(s.length>=n)return;s+=x;sfx.tic();$$('.slot span',t)[s.length-1].textContent=x;pup(1+.22*(n-s.length));if(s.length===n){document.onkeydown=null;fine(s)}};
  $$('.tasto',t).forEach(e=>e.onclick=()=>giu(e.dataset.n));document.onkeydown=e=>{if(/^\d$/.test(e.key))giu(e.key)}});
 await di('l',d.i,U.start);
 for(const [j,[n,piu]] of [[3,0],[5,0],[4,1]].entries()){passo(.1+j*.14);
  if(j)await di(piu?'z':'l',d.say[j-1],U.ready);
  voce('l',`<p>${piu?d.piu:d.hold}</p>`);const a=[],c=$('#cifra');
  for(let i=0;i<n;i++){let x;do x=rnd(1,piu?8:9);while(x===a[i-1]);a.push(x);await sl(i?260:500);c.textContent=x;sfx.tic();pup(1+.22*(i+1)*(piu?1.25:1));await sl(piu?1100:850);c.textContent=''}
  const sc=await tasti(n,piu?d.ask1:d.ask),giu=a.map(x=>x+piu).join(''),ok=sc===giu;$('.tasti').classList.add('chiusi');$$('.slot span').forEach((e,i)=>e.classList.add(sc[i]===giu[i]?'si':'no'));ris.push(ok);sfx[ok?'si':'no']();pup(1);await sl(750);
  await di(ok?'l':'lo',ok?d.ok[j]:d.no(a.map(x=>x+piu).join(' ')),U.avanti)}
 return{f:ris[2],x:ris[2]?d.f:d.c,own:foglio(d.own,`<div class="pupille tre">${[18,23,28].map((r,i)=>`<span>${occhietto(r)}<b>${d.l[i]}</b><em class="${ris[i]?'si':'no'}">${ris[i]?U.si:U.no}</em></span>`).join('')}</div>`)}},

async zaino(){
 const d=R.zaino,pos=[[3,4],[40,1],[77,5],[1,40],[79,38],[6,74],[75,72],[25,22]];
 const st=x=>box(`<div class="cam">${COSE.map((c,i)=>`<button class="cosa" style="left:${pos[i][0]}%;top:${pos[i][1]}%" data-c="${i}" aria-label="${d.c[i]}"${x?'':' disabled'}>${svg(c)}</button>`).join('')}<div class="sacco">${svg(O.zaino)}</div></div>`);
 st(0);const stima=await quanto('l',d.i,{min:5,max:60,v:20,u:U.sec,go:d.go});
 const b=st(1),t0=performance.now();
 const tocca=i=>new Promise(k=>$$('.cosa',b).forEach(e=>e.onclick=()=>{if(+e.dataset.c===i){sfx.pop();e.classList.add('via');e.disabled=true;k()}else{sfx.no();e.classList.remove('scuoti');void e.offsetWidth;e.classList.add('scuoti')}}));
 const intoppo=(h,n,art)=>new Promise(k=>{sfx.boing();voce('lo',`<p>${h}</p>`);const e=document.createElement('button');e.className='intoppo';e.setAttribute('aria-label',d.tap);e.innerHTML=art+`<b>${n}</b>`;b.append(e);e.focus({preventScroll:true});e.onclick=()=>{sfx.tic();n--;$('b',e).textContent=n;if(!n){e.remove();k()}}});
 for(const [j,i] of shuffle(COSE.map((_,i)=>i)).entries()){passo(.05+j*.05);voce('l',`<p>${d.put}</p><h2>${d.c[i]}</h2>`);await tocca(i);if(j===2)await intoppo(d.gatto,5,svg(GATTO,'0 0 116 100'));if(j===5)await intoppo(d.zip,6,svg(O.zaino))}
 await intoppo(d.scarpe,4,svg(SCARPA));
 const vero=Math.round((performance.now()-t0)/1000),f=vero<=stima*1.1;
 return{f,x:f?d.f:d.x(vero-stima),own:foglio(d.own,barre([[d.b1,stima,'t'],[d.b2,vero,'r']],U.sec))}},

async finestra(){
 const d=R.finestra,A=7,B=9;
 box('<div class="vetro"><div class="collina"></div><div class="telaio"></div></div>');await di('l',d.i,U.start);voce('l',`<p>${d.look}</p>`);
 const v=$('.collina');
 for(const [i,x] of shuffle([...Array(A).fill(1),...Array(B).fill(0)]).entries()){passo(.1+i*.02);const e=document.createElement('div');e.className='vola '+(x?'pap':'pic');e.style.top=(x?rnd(6,34):rnd(34,64))+'%';e.innerHTML=svg(x?uccello(...[['p','g'],['r','y'],['t','p']][i%3]):PICCIONE)+(x?`<b>${d.cra}</b>`:'');v.append(e);if(x)nota(900+i*20,0,.16,'square',.05,500);await sl(x?1000:420)}
 await sl(2200);
 const r=await scegli('l',d.ask,d.o);
 return{f:r===1,x:r===1?d.f:r?d.eq:d.x,own:foglio(d.own,`<div class="conta"><div>${svg(uccello('p','g')).repeat(A)}</div><b>${A}</b><div>${svg(PICCIONE).repeat(B)}</div><b>${B}</b></div>`)}},

async porta(){
 const d=R.porta,own=[];
 for(const [j,q] of d.v.entries()){passo(.1+j*.2);
  box(`<div class="uscio"><div class="ospite">${svg(VISI[j],Q2)}</div><div class="zerbino"></div></div>`);sfx.si();
  const i=await scegli('l',`<b>${q.who}</b> ${q.x} ${d.ask}`,q.o),ok=i!==q.bad;
  box(foglio('',`<div class="folla">${shuffle(Array.from({length:q.n},(_,z)=>z<q.k?'r':'t')).map(c=>svg(OMINO,'0 0 100 100','om '+c)).join('')}</div><p class="leg"><i class="r"></i>${q.leg[0]}</p><p class="leg"><i class="t"></i>${q.leg[1]}</p>`));sfx[ok?'si':'no']();
  own.push([q.who,ok]);
  await di(ok?'f':'lo',q.e,U.avanti)}
 const male=own.filter(x=>!x[1]).length;
 return{f:!male,x:male?d.x(male):d.f,own:foglio(d.own,`<ul class="esiti">${own.map(([n,ok],i)=>`<li>${svg(VISI[i],Q2)}<span><b>${n}</b><em class="${ok?'si':'no'}">${ok?d.yes:d.nope}</em></span></li>`).join('')}</ul>`)}},

async papero(){
 const d=R.papero,v=[],f=[];
 box(`<div class="lago">${svg(LAGO,'0 0 400 300')}<div class="volo" id="volo">${svg(PAPERO)}</div><div class="voti" id="voti"></div></div>`);
 await di('l',d.i,U.start);
 const vola=async()=>{const x=rnd(1,10),e=$('#volo');v.push(x);e.className='volo';void e.offsetWidth;e.style.setProperty('--x',rnd(0,1)*2-1);e.style.setProperty('--m',10-x);e.classList.add('va');sfx.boing();await sl(RM.matches?200:1100);$('#voti').insertAdjacentHTML('beforeend',`<span class="${x>5?'t':'r'}">${x}</span>`);sfx[x>5?'si':'no']();return x};
 voce('l',`<p>${d.go}</p>`);let x=await vola();
 for(let j=0;j<7;j++){passo(.05+j*.06);f.push(await scegli('l',d.land(x),d.o));$('#volo').classList.add(f[j]?'giu':'su');voce('l',`<p>${f[j]?d.shout:d.praise}</p>`);await sl(600);x=await vola()}
 const idea=await scegli('l',d.land(x)+' '+d.ask,d.a),c=f.map((g,i)=>[g,v[i+1]-v[i]]),pr=c.filter(z=>!z[0]),sg=c.filter(z=>z[0]);
 return{f:idea===2,x:idea===2?d.f:d.x,own:foglio(d.own,`<div class="voli">${v.map(n=>`<span class="${n>5?'t':'r'}" style="--h:${n/10}"><i></i><b>${n}</b></span>`).join('')}</div><p class="nota">${pr.length?d.p(pr.filter(z=>z[1]<0).length,pr.length):''} ${sg.length?d.s2(sg.filter(z=>z[1]>0).length,sg.length):''}</p>`)}},

async ruota(){
 // dodici spicchi, ma si ferma solo sul 10 e sul 65, come quella di Kahneman e Tversky
 const d=R.ruota,N=[65,10,65,10],num=[10,80,35,65,5,90,25,50,70,15,95,40],a=[];let ang=0;
 box(`<div class="giostra"><div class="disco" id="disco">${svg(num.map((n,i)=>`<g transform="rotate(${i*30} 100 100)"><path class="${['r','w','t','y'][i%4]}" d="M100 100L75 7a96 96 0 0 1 50 0z"/><text x="100" y="34" text-anchor="middle" font-size="20" class="i">${n}</text></g>`).join('')+'<circle class="i" cx="100" cy="100" r="14"/><circle class="y" cx="100" cy="100" r="6"/>',Q2)}</div><div class="punta">${svg('<path class="i" d="M50 96L14 10h72z"/>')}</div></div>`);
 for(const [j,q] of d.qq.entries()){passo(.05+j*.12);
  await di('l',j?d.again[j-1]:d.i,d.go);
  voce('l',`<p>${d.spin}</p>`);ang+=1440+((360-num.indexOf(N[j])*30)-ang%360+360)%360;$('#disco').style.transform=`rotate(${ang}deg)`;for(let z=0;z<9;z++)nota(700,z*z*.028,.03,'square',.04);await sl(RM.matches?300:2700);sfx.si();
  await scegli('l',d.more(N[j],q[0]),d.o);
  a.push(await quanto('l',d.now(q[0]),{u:perc}))}
 // quanto è più alta la stima dopo il 65 rispetto a dopo il 10, tolta la risposta vera
 const e=a.map((x,i)=>x-d.qq[i][1]),f=(e[0]+e[2]-e[1]-e[3])/2<5;
 return{f,x:f?d.f:d.x,own:foglio(d.own,`<div class="scale">${d.qq.map((q,i)=>`<div><span>${q[2]}</span><div class="scala"><i class="vero" style="left:${q[1]}%"></i><i class="anc" style="left:${N[i]}%"></i><i class="tu ${N[i]>50?'r':'t'}" style="left:${a[i]}%"></i></div></div>`).join('')}</div><p class="nota">${d.key}</p>`)}},

async moneta(){
 const d=R.moneta,X=[10,12,15,20,25,30,40];let ok=-1;
 const tavolo=x=>box(`<div class="tavolo"><div class="pila r"><b>−10</b>${'<i></i>'.repeat(5)}<span>${d.side[0]}</span></div><div class="lancio" id="lancio">${svg(O.moneta)}</div><div class="pila t"><b>+${x}</b>${'<i></i>'.repeat(Math.round(x/2))}<span>${d.side[1]}</span></div></div>`);
 tavolo(10);await di('l',d.i,U.start);
 for(const [j,x] of X.entries()){passo(.08+j*.06);tavolo(x);if(await scegli('l',j?d.up(x):d.first(x),d.o)===0){ok=j;break}}
 if(ok>=0){voce('lo',`<p>${d.fly}</p>`);$('#lancio').classList.add('va');sfx.boing();await sl(RM.matches?300:1700);const w=Math.random()<.5;sfx[w?'luce':'no']();$('#lancio').classList.remove('va');$(`.pila.${w?'t':'r'}`).classList.add('salta');await di(w?'l':'lu',w?d.win(X[ok]):d.lose,U.avanti)}
 const x=ok<0?45:X[ok],f=x<15;
 return{f,x:f?d.f(x):d.x(ok<0?d.over:x),own:foglio(d.own,barre([[d.b1,10,'r'],[ok<0?d.b3:d.b2,x,'t']],v=>v===45?'40+':fmt(v))+`<p class="nota">${d.sim}</p>`)}},

async tazza(){
 const d=R.tazza,banco=(c,g)=>box(`<div class="banco"><div class="tenda"></div>${g?`<div class="micio">${svg(GATTO,'0 0 116 100')}</div>`:''}<div class="merce">${svg(TAZZA(c))}</div><div class="asse"></div></div>`);
 banco('p');await di('l',d.i,d.take);
 $('.merce').classList.add('mia');sfx.luce();await di('l',d.yours,U.avanti);
 passo(.2);banco('p',1);const v=await quanto('g',d.sell,{max:30,v:15,u:eur});
 await di('g',d.hmm,U.avanti);
 passo(.35);banco('t');const c=await quanto('l',d.buy,{max:30,v:15,u:eur}),f=v<=c*1.1;
 return{f,x:f?d.f:d.x(eur(v),eur(c)),own:foglio(d.own,barre([[d.b1,v,'r'],[d.b2,c,'t']],eur,Math.max(v,c,1)))}},

async tv(){
 const d=R.tv,a=[];
 const tele=(i,s)=>box(`<div class="tele"><div class="schermo"><div class="img">${svg(i)}</div><p>${s}</p></div><div class="manop"><i></i><i></i></div></div>`);
 tele(PING,d.sig);await di('l',d.i,d.on);
 for(const [j,q] of d.qq.entries()){passo(.08+j*.1);tele([PING,BURG,TART,BURG][j],q.s);sfx.tic();
  a[j]=q.o?await scegli('l',q.x,q.o):await quanto('l',q.x,{min:1,max:10,v:5,u:x=>U.su(x,10),ends:d.ends})}
 const m=[a[0]!==a[2],a[1]!==a[3]],n=m.filter(Boolean).length;
 return{f:!n,x:n?d.x(n):d.f,own:foglio(d.own,`<div class="coppie">${[[0,2],[1,3]].map((p,i)=>`<div class="${m[i]?'no':'si'}">${p.map(z=>`<span><b>${d.qq[z].s}</b>${d.qq[z].o?d.plan[a[z]]:U.su(a[z],10)}</span>`).join('')}<p>${d.eq[i]}</p></div>`).join('')}</div>`)}},

async vasca(){
 const d=R.vasca,CORTA=7000,CODA=4000,ord=shuffle([0,1]);// 1 = quella lunga, con la coda meno fredda
 const tieni=lunga=>new Promise(k=>{const tot=CORTA+(lunga?CODA:0),b=box(`<div class="bagno"><div class="term" aria-hidden="true"><i id="mer"></i></div><b id="gradi">14°</b><div class="mano">${svg(MANO)}</div><div class="acqua"></div></div>`);
  const t=voce('l',`<p>${d.hold}</p>`,`<button class="btn go tieni" id="tieni"><i></i><span>${d.press}</span></button>`),e=$('#tieni',t),g=giro;let fatto=0,giu=0,p=0,brr=0;
  const su=()=>{giu=0;b.classList.remove('freddo')},gi=x=>{x.preventDefault();if(!giu){giu=1;b.classList.add('freddo');p=performance.now();requestAnimationFrame(f)}};
  const f=n=>{if(g!==giro||!giu)return;fatto+=Math.max(0,n-p);p=n;const coda=fatto>CORTA;b.classList.toggle('tiepido',coda);$('#gradi').textContent=coda?'15°':'14°';$('#mer').style.setProperty('--t',coda?.6:.3);e.style.setProperty('--p',Math.min(1,fatto/tot));if(n-brr>420){brr=n;if(!coda)sfx.freddo()}if(fatto>=tot){su();e.disabled=true;window.onpointerup=null;sfx.si();k()}else requestAnimationFrame(f)};
  e.onpointerdown=gi;window.onpointerup=window.onpointercancel=su;e.oncontextmenu=x=>x.preventDefault();e.onkeydown=x=>{if((x.key===' '||x.key==='Enter')&&!x.repeat)gi(x)};e.onkeyup=su;e.onblur=su});
 box(`<div class="bagno"><div class="mano">${svg(MANO)}</div><div class="acqua"></div></div>`);
 await di('l',d.i,U.start);await tieni(ord[0]);passo(.2);await di('lo',d.one,U.ready);await tieni(ord[1]);passo(.4);
 const lunga=ord[await scegli('l',d.ask,d.o)]===1;
 const graf=l=>`<div class="graf"><span>${l?d.b2:d.b1}</span><div><i class="r" style="width:${CORTA/110}%"></i>${l?`<i class="o2" style="width:${CODA/110}%;height:60%"></i>`:''}</div></div>`;
 return{f:!lunga,x:lunga?d.x:d.f,own:foglio(d.own,graf(0)+graf(1)+`<p class="nota">${d.key}</p>`)}}
};

/* la notte: decidere a chi dare retta, con sette risvegli per sei trappole */
async function notte(){
 const d=R.notte,N=12,tr=[0,0],fi=[0,0];let en=7,ok=0;
 const letto=()=>box(`<div class="letto"><div class="luna">${svg(O.notte)}</div><div class="dorme" id="dorme">${svg(FLEMMA(0),DORME)}</div><div class="coperta"></div><div class="ener"><span>${d.en}</span><div role="img" aria-label="${d.enl(en)}">${Array.from({length:7},(_,i)=>`<i class="${i<en?'on':''}"></i>`).join('')}</div></div><div class="carta" id="carta"></div></div>`);
 letto();$('#carta').hidden=true;const calma=await scegli('l',d.i+(S.best?` <b>${U.rec(S.best)}</b>`:''),d.mode)===1;let fila=0;
 const carte=shuffle([...shuffle(d.trap).slice(0,N/2).map(c=>[...c,1]),...shuffle(d.ok).slice(0,N/2).map(c=>[...c,0])]);
 for(const [j,[x,l,e,t]] of carte.entries()){passo(j/N);letto();const c=$('#carta');c.innerHTML=`<p>${x}</p>`;sfx.pop();
  voce('l',`<p class="cont">${U.di(j+1,N)}</p><p class="grida">${l}</p>`,`<div class="duello"><button class="btn lam" data-i="0">${d.trust}</button><button class="btn fle" data-i="1"${en?'':' disabled'}>${en?d.wake:d.out}</button></div>${calma?'':'<div class="miccia"><i></i></div>'}`);
  // 0 mi fido, 1 sveglio Flemma, 2 tempo scaduto: allora decide Lampo
  const s=await new Promise(k=>{const g=giro,fine=z=>{clearTimeout(to);document.onkeydown=null;sfx.pop();k(z)},to=calma?0:setTimeout(()=>g===giro&&fine(2),16000);let x0=null;
   $$('.duello .btn').forEach(b=>b.onclick=()=>fine(+b.dataset.i));
   document.onkeydown=e=>{if(e.key==='ArrowLeft')fine(0);if(e.key==='ArrowRight'&&en)fine(1)};
   c.onpointerdown=e=>{x0=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(x0!==null)c.style.transform=`translateX(${e.clientX-x0}px) rotate(${(e.clientX-x0)/14}deg)`};
   c.onpointerup=c.onpointercancel=e=>{const m=x0===null?0:e.clientX-x0;x0=null;if(m<-70)return fine(0);if(m>70&&en)return fine(1);c.style.transform=''}});
  c.onpointerdown=c.onpointermove=c.onpointerup=null;
  const w=s===1,g=w===!!t,r=t?tr:fi;if(w)en--;r[1]++;if(g){ok++;r[0]++}fila=g?fila+1:0;
  c.style.transform='';c.classList.add(g?'bene':'male');sfx[g?'si':'no']();if(fila>2)nota(523+fila*45,.16,.18,'triangle',.14);if(w){$('#dorme').innerHTML=svg(FLEMMA(1),DORME);const p=$$('.ener i.on').pop();if(p)p.className='spento'}
  await di(w?'f':g?'l':'lu',`<b class="chi-ha">${s===2?d.late+' ':''}${t?(g?d.r[0]:d.r[1]):(g?d.r[2]:d.r[3])}</b>${fila>2?`<span class="fila">${U.fila(fila)}</span>`:''}${e}`,j<N-1?U.avanti:d.end)}
 passo(1);const g=ok>=10?0:ok>=7?1:2,rec=S.best&&ok>S.best;S.best=Math.max(S.best||0,ok);S.res.notte={w:g<2?'f':'l',q:ok>=10||!!(S.res.notte&&S.res.notte.q)};salva();sfx.luce();
 box(foglio(`<span class="punti">${U.su(ok,N)}</span>`,barre([[d.sk[0],tr[0],'t'],[d.sk[1],fi[0],'r']],x=>U.su(x,N/2),N/2)+`<div class="coppia">${svg(LAMPO(g>1?'u':''),Q2)}${svg(FLEMMA(g<2),DORME)}</div>`));
 voce(g>1?'lu':'f',`${rec?`<span class="fila">${U.nuovo}</span>`:''}<h2>${d.rank[g][0]}</h2><p>${d.rank[g][1]}</p>`,`<button class="btn go" id="anc">${U.again}</button><a class="btn" href="#quaderno">${U.book}</a>`);$('#anc').onclick=vai;
}

/* ---------- pagine ---------- */
function casa(){
 const n=fatte(),p=prossima();
 main.innerHTML=`<section class="hero"><div class="wrap"><div class="testo"><h1 tabindex="-1">${T.home.h}</h1><p>${n?U.conta(n):T.home.p}</p>${n?tabella():''}<a class="btn go" href="#${p||'notte'}">${!p?T.home.again:n?U.next+' '+R[p].t:T.home.go}</a></div><div class="figura">${CASA(ORD.filter(k=>S.res[k]).map(k=>({k,...S.res[k]})),p)}</div></div></section>`}
function quaderno(){
 const q=T.q;main.innerHTML=`<section class="libro"><div class="wrap"><h1 tabindex="-1">${q.h}</h1><p class="intro">${q.p}</p>
 <div class="due">${q.chi.map((c,i)=>`<div class="${i?'fb':'lb'}">${svg(i?FLEMMA(1):LAMPO(),Q2)}<h2>${c[0]}</h2><p>${c[1]}</p><p><b>${c[2]}</b> ${c[3]}</p></div>`).join('')}</div>
 <h2>${q.t}</h2><ul class="mosse">${DIECI.map(k=>`<li><a class="${S.res[k]?'on':'off'} s-${k}" href="#${k}"><span class="ogg">${svg(O[k])}</span><span><b>${S.res[k]?R[k].n:R[k].t}</b>${S.res[k]?R[k].m:U.todo}</span></a></li>`).join('')}</ul>
 <h2>${q.kt}</h2><dl class="vita">${q.ev.map(([y,t])=>`<dt>${y}</dt><dd>${t}</dd>`).join('')}</dl>
 <div class="due piane"><div><h2>${q.du[0]}</h2><p>${q.du[1]}</p></div><div><h2>${q.ar[0]}</h2><p>${q.ar[1]}</p><a class="btn" href="${q.ar[3]}">${q.ar[2]}</a></div></div>
 <details><summary>${q.ft}</summary><ul class="fonti">${q.f.map(x=>`<li>${x}</li>`).join('')}</ul></details></div></section>`}
async function vai(){
 giro++;document.onkeydown=null;window.onpointerup=null;
 let k=location.hash.slice(1);if(k==='notte'&&fatte()<5&&!S.res.notte)k='casa';
 const st=R[k],g=giro;document.documentElement.dataset.k=st?k:'casa';
 $$('.top nav a').forEach(a=>a.getAttribute('href')==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=(st?st.t+' – ':'')+T.title;
 if(st)main.innerHTML=`<section class="stanza s-${k}"><div class="wrap"><div class="targa"><h1 tabindex="-1"><span>${st.h}</span> ${st.t}</h1><a class="esci" href="#casa">${U.esci}</a></div><div class="passo" id="passo"><i></i></div><div class="gioco"><div class="palco"><div id="box"></div></div><div class="talk" id="talk" tabindex="-1"></div></div></div></section>`;
 else k==='quaderno'?quaderno():casa();
 if(g>1){scrollTo(0,0);$('h1',main).focus({preventScroll:true})}
 if(k==='notte')notte();else if(st){const r=await G[k]();if(g===giro)svela(k,r)}
}
const sb=$('#suoni'),sd=()=>{sb.setAttribute('aria-pressed',!muto);sb.title=muto?U.son[1]:U.son[0]};sb.onclick=()=>{muto=!muto;S.muto=muto;salva();sd();sfx.si()};sd();
$('#reset').onclick=()=>{if(confirm(U.sure)){S={res:{},best:0,muto};salva();location.hash==='#casa'||!location.hash?vai():location.hash='#casa'}};
addEventListener('hashchange',vai);vai();
}
