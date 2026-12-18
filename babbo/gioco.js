/* Babbo Natale e la fisica / Santa and Physics: un solo motore per le due lingue. L(italiano, inglese) sceglie in base a <html lang>.
   Un solo file: base e disegni, le dieci tappe (T), giro del gioco. I numeri stanno in fisica.js. */
{
const EN=document.documentElement.lang==='en',L=(i,e)=>EN?e:i,F=FIS;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=n=>Math.floor(Math.random()*n),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lg=Math.log10;
const nf=(x,d=0)=>x.toLocaleString(EN?'en-GB':'it-IT',{maximumFractionDigits:d,useGrouping:'always'});
/* numeri grandi a parole: 2,4 miliardi / 2.4 billion */
function gr(x,d=1){
 const S=EN?[[1e18,'quintillion','quintillion'],[1e15,'quadrillion','quadrillion'],[1e12,'trillion','trillion'],[1e9,'billion','billion'],[1e6,'million','million']]
  :[[1e18,'miliardi di miliardi','miliardo di miliardi'],[1e15,'milioni di miliardi','milione di miliardi'],[1e12,'mila miliardi','mille miliardi'],[1e9,'miliardi','miliardo'],[1e6,'milioni','milione']];
 for(const[v,w,u]of S)if(x>=v*.9995){const q=x/v,t=nf(q,q<10?d:0);return(t==='1'?(EN?'1 ':'un ')+u:t+' '+w)}
 return nf(x,x<10?d:0)}
const grd=(x,d=1)=>gr(x,d)+(!EN&&x>=1e6*.9995?' di':'');
const lungh=m=>m<1?nf(m*100)+' cm':m<1000?nf(m,m<10?1:0)+' m':grd(m/1000)+' km';
const anni=s=>{const y=F.anni(s);return y>=1?gr(y,y<10?1:0)+' '+L(y<1.5?'anno':'anni',y<1.5?'year':'years'):s>=86400*2?nf(s/86400)+' '+L('giorni','days'):s>=7200?nf(s/3600)+' '+L('ore','hours'):nf(s,1)+' '+L('secondi','seconds')};

/* ---------- salvataggio: st = stelle per tappa (1..10) ---------- */
let S={};try{S=JSON.parse(localStorage.getItem('babbo1'))||{}}catch(e){}
S.st=S.st||{};if(S.snd===undefined)S.snd=true;
const save=()=>{try{localStorage.setItem('babbo1',JSON.stringify(S))}catch(e){}};
const tot=()=>Object.values(S.st).reduce((a,b)=>a+b,0);

/* ---------- suoni ---------- */
let ac;const ctx=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};
// telefono: l'audio si sblocca solo dentro un tocco; su iPhone 'playback' suona anche col tasto silenzioso
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
/* musica: carillon originale in loop, generato dal vivo, volume basso */
const MUS=(()=>{let on=false,nx=0,k=0,tm,bus;const BPM=96,b=60/BPM/2;
 // re maggiore: melodia di 32 crome (0 = pausa) e basso ogni 4
 const M=[74,0,78,81,79,78,76,0, 74,76,78,0,76,74,71,0, 69,71,74,0,78,76,74,0, 76,78,79,78,76,0,74,0];
 const B=[50,47,43,45,50,47,43,45];const hz=n=>440*Math.pow(2,(n-69)/12);
 const nota=(a,f,t,d,v,tipo)=>{const o=a.createOscillator(),g=a.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(bus);o.start(t);o.stop(t+d+.05)};
 const giro=()=>{const a=ac;while(nx<a.currentTime+.4){const m=M[k%32];if(m){nota(a,hz(m),nx,.9,.07,'sine');nota(a,hz(m+12),nx,.4,.015,'triangle')}if(k%4===0)nota(a,hz(B[(k/4|0)%8]),nx,1.6,.05,'triangle');nx+=b;k++}};
 return{start(){if(on||!S.snd)return;const a=ctx();bus=a.createGain();bus.gain.value=.6;bus.connect(a.destination);on=true;nx=a.currentTime+.1;tm=setInterval(giro,100)},
  stop(){if(!on)return;on=false;clearInterval(tm);try{bus.gain.setTargetAtTime(0,ac.currentTime,.1)}catch(e){}}}})();
const sblocca=()=>{if(!S.snd)return;MUS.start();try{const a=ctx(),b=a.createBufferSource();b.buffer=a.createBuffer(1,1,22050);b.connect(a.destination);b.start(0)}catch(e){}if(ac&&ac.state==='running')['pointerdown','touchend','keydown'].forEach(e=>removeEventListener(e,sblocca,true))};
['pointerdown','touchend','keydown'].forEach(e=>addEventListener(e,sblocca,true));
function beep(f,d=.12,t='triangle',v=.12,w=0,f2){if(!S.snd)return;try{const a=ctx(),o=a.createOscillator(),g=a.createGain(),n=a.currentTime+w;o.type=t;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
function rumore(d=.6,v=.5,f=200,w=0){if(!S.snd)return;try{const a=ctx(),b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2);const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();fl.type='lowpass';fl.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(fl).connect(g).connect(a.destination);s.start(a.currentTime+w)}catch(e){}}
const SU={
 si:()=>[784,988,1175].forEach((f,i)=>beep(f,.18,'triangle',.11,i*.07)),
 no:()=>{beep(260,.16,'square',.04);beep(190,.26,'square',.04,.12)},
 tic:()=>beep(1320,.05,'sine',.06),
 campanelli:()=>[0,.09,.18,.3,.39].forEach((w,i)=>beep(1568+(i%2)*220,.25,'sine',.05,w)),
 boom:()=>{rumore(1.2,.9,140);beep(70,.8,'sine',.4,0,30)},
 frenata:()=>beep(900,.7,'sawtooth',.05,0,120),
 splat:()=>{rumore(.3,.6,500);beep(160,.25,'sine',.25,0,60)},
 su:()=>beep(300,.5,'triangle',.08,0,900),
 giu:()=>beep(700,.45,'triangle',.08,0,140),
 morso:()=>{rumore(.08,.4,2000);rumore(.08,.4,2000,.12)},
 fine:()=>[523,659,784,1047,784,1047].forEach((f,i)=>beep(f,.24,'triangle',.11,i*.11))};

/* ---------- lettura ad alta voce ---------- */
let LEGGI=false;
function leggi(t){if(!LEGGI||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g,''));u.lang=EN?'en-GB':'it-IT';u.rate=.95;speechSynthesis.speak(u)}

/* ---------- disegni: ogni personaggio sta in -60..60, m = umore (1 contento, 0 serio, -1 preoccupato, 2 stupito) ---------- */
const INK='#16204f',RO='#e8343f',RO2='#b81f2b',ORO='#ffcb2e',VE='#1fae6a',VE2='#15824f',BR='#a8683a',BR2='#7f4b25',PE='#ffd3b4';
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,
 E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`,R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,
 G=(x,y,s,h,a='')=>`<g transform="translate(${x} ${y}) scale(${s})" ${a}>${h}</g>`,
 TX=(x,y,t,s=24,f='#fff',a='middle',w=400)=>`<text x="${x}" y="${y}" font-family="${w>400?'Baloo 2':'Chango'}" font-weight="${w}" font-size="${s}" fill="${f}" text-anchor="${a}">${t}</text>`,
 LN=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const eye=(x,y,r)=>`<g class="e"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+r*.12}" cy="${y+r*.15}" r="${r*.56}" fill="${INK}"/><circle cx="${x+r*.3}" cy="${y-r*.12}" r="${r*.18}" fill="#fff"/></g>`;
const bocca=(x,y,w,m,c=INK)=>m===2?E(x,y,w*.5,w*.65,c):LN(`M${x-w} ${y}Q${x} ${y+(m>0?w*.9:m<0?-w*.7:0)} ${x+w} ${y}`,c,3.5);
const stella=(x,y,r,f=ORO)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return P(d+'Z',f)};
const A={
 babbo:(m=1)=>P('M-46 62C-54 4-36-22 0-22S54 4 46 62Z',RO)+P('M16-19C42-6 52 32 46 62H31C37 30 31 0 16-19Z',RO2)
  +R(-50,33,100,12,'#2a1d3a',3)+R(-10,30,20,18,ORO,4)+R(-5,35,10,8,'#2a1d3a',2)+P('M-50 55Q0 66 50 55L48 66H-48Z','#fff')
  +C(0,-38,25,PE)+P('M-28-38C-35 2-13 14 0 14S35 2 28-38C21-24-21-24-28-38Z','#fff')+P('M-9-6Q0 6 9-6Q0 0-9-6Z','#dfe6f3')
  +C(-15,-33,5,'#ff9fb2')+C(15,-33,5,'#ff9fb2')+eye(-10,-44,6.5)+eye(10,-44,6.5)
  +bocca(0,-15,6,m)+P('M-17-25Q-8-32 0-26Q8-32 17-25Q8-18 0-22Q-8-18-17-25Z','#eef2fa')+C(0,-31,5.5,'#ff8d8d')
  +P('M-27-53C-22-80 12-88 33-68L24-53Z',RO)+P('M18-76C27-74 32-71 33-68L24-53H14Z',RO2)+R(-31,-60,60,12,'#fff',6)+C(34,-69,8.5,'#fff'),
 renna:(m=1)=>R(-34,30,10,30,BR2,5)+R(-16,32,10,28,BR2,5)+R(14,32,10,28,BR2,5)+R(30,30,10,30,BR2,5)
  +P('M-44 14Q-58 6-52-6Q-44 0-40 8Z',BR)+E(0,22,44,24,BR)+E(6,30,28,12,'#d9a477')+P('M-20 4C10-4 30 0 40 14Q20 6-20 4Z','#ffffff18')
  +LN('M40-30C36-48 26-54 18-64M32-46L20-50M50-30C56-50 66-56 76-64M62-48L74-50',BR2,5.5)
  +P('M22 12C24-10 34-28 48-30C64-31 72-16 68-4C64 7 50 9 40 16Z',BR)+P('M34-28L24-40L42-34Z',BR2)
  +E(64,-6,12,9,'#e9bf93')+C(74,-9,5,INK)+stella(48,-22,6)+eye(52,-12,6.5)+bocca(64,4,5,m),
 tilde:(m=1)=>P('M-34 62C-40 12-24-6 0-6S40 12 34 62Z',VE)+P('M12-2C30 8 38 36 34 62H22C26 36 22 12 12-2Z',VE2)+R(-36,30,72,9,BR2,4)+R(10,28,16,13,ORO,3)
  +P('M-22-30L-46-44L-20-20Z',PE)+P('M22-30L46-44L20-20Z',PE)+C(0,-26,24,PE)+P('M-24-32Q-30-6-22 2L-17-28ZM24-32Q30-6 22 2L17-28Z','#e0592f')
  +P('M-27-36Q0-52 27-36L8-86Z',VE)+P('M-27-36Q0-46 27-36L25-30Q0-40-25-30Z','#fff')+C(9,-88,6.5,ORO)
  +`<g stroke="${ORO}" stroke-width="4.5">`+C(-10,-27,9.5,'#fff')+C(10,-27,9.5,'#fff')+`</g>`+C(-9,-26,5,INK)+C(11,-26,5,INK)+R(-2,-29,4,4,ORO)
  +C(-16,-12,4.5,'#ff9fb2')+C(16,-12,4.5,'#ff9fb2')+bocca(0,-9,6,m)};
const pers=(k,x,y,s=1,m=1,cl='bob',fl=0)=>G(x,y,s,`<g class="${cl}"${fl?' transform="scale(-1 1)"':''}>${A[k](m)}</g>`);
/* casa: c colore dei muri, luce alla finestra, sv = bambini svegli alla finestra */
const casa=(x,y,s=1,c='#ff7ab8',luce=0,sv=0,id='')=>G(x,y,s,R(18,-74,16,34,'#c2463e')+R(15,-78,22,8,'#fff',4)+R(-40,-34,80,64,c)+R(-40,-34,80,64,'#00000014')
 +P('M-52-30L0-70L52-30Z','#7a3b55')+P('M-54-30L0-72L54-30L46-28L0-62L-46-28Z','#fff')
 +R(-31,-18,26,24,luce?'#ffe27a':'#24305f',4)+(sv?eye(-23,-7,4.5)+eye(-13,-7,4.5):'')+LN('M-18-18V6M-31-6H-5',luce?'#e9b949':'#3a4677',2.5)+R(8,-6,20,36,'#7a3b55',4),id?`id="${id}"`:'');
const slitta=(s=1,sacco=1)=>(sacco?P('M-46-14C-66-50-34-84-8-78C18-84 40-56 16-14Z','#c98345')+P('M-24-76Q-8-84 6-76L2-68Q-8-72-20-68Z','#a8683a')+P('M-8-74C-4-64 0-58-2-48','none','stroke="#a8683a" stroke-width="3"'):'')
 +LN('M-72 34H52Q74 34 78 12',ORO,7)+LN('M-50 20V34M30 20V34',ORO,6)+P('M-66 24C-72-6-62-22-40-22H24C44-22 52-6 54 24Z',RO)+P('M-66 18H54V24H-66Z',ORO)+P('M24-22C44-22 52-6 54 24H40C40 0 34-14 24-22Z',RO2);
/* cielo di notte con stelle fisse */
const STELLE=Array.from({length:46},(_,i)=>[(i*173.3)%800,(i*97.7)%260,1+(i%3)]);
const cielo=(c1='#16204f',neve=1,luna=1)=>R(0,0,800,450,c1)+STELLE.map(([x,y,r])=>C(x.toFixed(0),y.toFixed(0),r,'#fff','opacity=".75"')).join('')+(luna?C(690,74,34,'#fff4c8')+C(706,64,30,c1):'')
 +(neve?P('M0 360Q200 320 400 352T800 340V450H0Z','#e9f4ff')+P('M0 392Q260 360 520 392T800 384V450H0Z','#fff'):'');
const svg=(h,lab='',vb='0 0 800 450')=>`<svg viewBox="${vb}" role="img" aria-label="${lab}" preserveAspectRatio="xMidYMid meet">${h}</svg>`;
/* icone delle tappe, 64x64 centrate */
const IC={
 lista:P('M-18-26h32a6 6 0 0 1 6 6v42a6 6 0 0 1-6 6h-32z','#fff')+LN('M-10-14h22M-10-4h22M-10 6h16M-10 16h20',INK,4)+C(-18,-26,7,ORO)+C(-18,28,7,ORO),
 notte:C(0,0,26,'#fff4c8')+C(12,-8,22,'#16204f')+stella(-14,-16,6,'#fff'),
 sacco:P('M-14-16C-36 4-30 30 0 30S36 4 14-16Z','#c98345')+P('M-16-28h32l-6 12H-10z','#e0a566')+stella(0,8,9,'#fff'),
 renne:LN('M-6 8C-14-12-12-22-20-30M-12-10L-24-12M6 8C14-12 12-22 20-30M12-10L24-12','#fff',5)+E(0,14,14,13,'#fff')+C(0,22,4,INK),
 volo:P('M-30 6C-20-24 10-30 30-24C14-18 8-4 6 10C0 2-16 2-30 6Z','#fff')+P('M-12 8Q2 0 18 4','none','stroke="#4cc4f0" stroke-width="3"'),
 velocita:LN('M-28-12H4M-34 0H10M-28 12H4',`#fff`,5)+C(20,0,12,'#fff'),
 frenate:P('M-24 18H24L0-24Z','#fff')+R(-3,-8,6,14,INK,3)+C(0,12,3.5,INK),
 luce:P('M6-30L-16 4H0L-8 30L18-6H2Z','#fff'),
 camino:R(-14,-26,28,52,'#fff',3)+R(-20,-32,40,10,'#fff',4)+LN('M-14-10H14M-14 6H14M0-10V6M-7 6V22M7-26V-10',`#8c3b2e`,3),
 biscotti:C(0,0,24,'#fff')+C(-8,-8,4,'#8c3b2e')+C(9,-4,4,'#8c3b2e')+C(-2,10,4,'#8c3b2e')+C(12,12,3,'#8c3b2e')};
const ico=k=>`<svg viewBox="-32 -32 64 64" aria-hidden="true">${IC[k]}</svg>`;
const star=on=>`<svg class="${on?'s':''}" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l4 9 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1z" stroke-linejoin="round"/></svg>`;
const stars=n=>`<span class="sts" role="img" aria-label="${n} ${L('stelle su 3','stars out of 3')}">${[1,2,3].map(i=>star(i<=n)).join('')}</span>`;

/* ---------- le dieci tappe ----------
   k: icona, c: colore, tit: titolo, ver(): il verdetto con il conto vero. Il gioco di ogni tappa è in LIV, più sotto. */
const BIMBI=F.bambini,CASE=F.case_,SCATOLA=.3*.3*.1/* m³: gioco in scatola 30×30×10 cm */,VUOTI=1.4/* +40% di spazi fra le scatole */,VOLR=BIMBI*SCATOLA*VUOTI,PIR=VOLR/F.piramide,DIST=300/* m fra le case, zig-zag e mari compresi */,V100=F.v(DIST);
/* energia di tutto il viaggio: il sacco si svuota, in media pesa metà; si conta solo la partenza a ogni casa (la frenata la rende come calore) */
const ENE=(()=>{const renne=F.renne(F.bambini),massa=F.bambini+renne*F.renna+F.babbo,media=F.bambini/2+renne*F.renna+F.babbo,v=V100,casa=F.cinetica(media,v),
 hiro=6.3e13,tsar=2.1e17,sole=3.83e26,solo=F.cinetica(F.babbo,v)*F.case_,tutto=casa*F.case_;  // Hiroshima 15 kt, Tsar Bomba 50 Mt, potenza del Sole
 return{renne,massa,casa,hiro,sole,tutto,scala:[[L('una bomba atomica','one atomic bomb'),hiro,'#ffcb2e'],[L('la bomba più grande mai esplosa','the biggest bomb ever'),tsar,'#ff9a3a'],
  [L('tutta l’umanità in un anno','all humanity in a year'),F.energiaMondo,'#5fb0e8'],[L('Babbo da solo, tutta la notte','Santa alone, all night'),solo,'#63d471'],
  [L('il Sole in un secondo','the Sun in one second'),sole,'#fff4c9'],[L('Babbo con sacco e renne','Santa with sack and reindeer'),tutto,'#e8343f']]}})();
const T=[
/* 1 ------------------------------------------------------------------ */
{k:'lista',c:'#2b3a8c',tit:L('La lista','The list'),
 ver:()=>({tb:L('Il primo problema','The first problem'),big:L('2,4 miliardi','2.4 billion'),sub:L('di bambini, in 1,2 miliardi di case','children, in 1.2 billion homes'),
  cmp:L('Una lista lunga 24.000 km. Per leggerla, un nome al secondo, servono 76 anni.','A list 24,000 km long. Reading one name a second takes 76 years.'),
  reg:L('Numeri grandi. Mille volte mille fa un milione. Mille milioni fanno un miliardo. Per capire un numero grande si confronta con cose che conosci, come i chilometri o gli anni.','Big numbers. A thousand thousands make a million. A thousand millions make a billion. To grasp a big number, compare it with things you know, like kilometres or years.'),
  mis:L('Eppure Babbo Natale la conosce tutta. Come fa?','Yet Santa knows it all. How does he do it?')})},
/* 2 ------------------------------------------------------------------ */
{k:'notte',c:'#16204f',tit:L('Una sola notte','One single night'),
 ver:()=>({big:L('0,0001 secondi','0.0001 seconds'),sub:L('per ogni casa','for each home'),
  cmp:L('33 ore divise per 1,2 miliardi di case: 10.000 case ogni secondo. Un battito di ciglia dura circa un decimo di secondo: mille volte di più.','33 hours divided by 1.2 billion homes: 10,000 homes every second. A blink lasts about a tenth of a second: a thousand times longer.'),
  reg:L('Il tempo si divide. Tempo per ogni casa = tempo totale ÷ numero di case. E la Terra gira su se stessa in un giorno: per questo, mentre da una parte è notte, dall’altra è giorno.','Time gets shared. Time per home = total time ÷ number of homes. And the Earth spins once a day: that is why it is night on one side while it is day on the other.'),
  mis:L('Nessuna persona fa 10.000 cose in un secondo.','Nobody does 10,000 things in a second.')})},
/* 3 ------------------------------------------------------------------ */
{k:'sacco',c:'#6a2c91',tit:L('Il sacco','The sack'),
 ver:()=>({big:L('2,4 milioni di tonnellate','2.4 million tonnes'),sub:L('con regali da un chilo','with one-kilo gifts'),
  cmp:L(`Pesa come 238 Torri Eiffel. In scatole da 30×30×10 cm, con gli spazi fra l’una e l’altra, riempie ${nf(Math.round(PIR))} Grandi Piramidi d’Egitto.`,`It weighs as much as 238 Eiffel Towers. In 30×30×10 cm boxes, with the gaps between them, it fills ${nf(Math.round(PIR))} Great Pyramids of Egypt.`),
  reg:L('Massa: quanta materia c’è in una cosa. Tante cose leggere tutte insieme fanno una massa enorme. Massa totale = massa di un regalo × numero dei regali.','Mass: how much matter there is in a thing. Lots of light things together make a huge mass. Total mass = mass of one gift × number of gifts.'),
  mis:L('Nessuna slitta regge 238 Torri Eiffel.','No sleigh can hold 238 Eiffel Towers.')})},
/* 4 ------------------------------------------------------------------ */
{k:'renne',c:'#0f6b5a',tit:L('Le renne','The reindeer'),
 ver:()=>({big:L('18 milioni di renne','18 million reindeer'),sub:L('per tirare il sacco','to pull the sack'),
  cmp:L('Messe in fila sarebbero lunghe 37.000 km: quasi quanto il giro della Terra all’equatore, che è 40.000 km.','In single file they would stretch 37,000 km: almost the 40,000 km round the Earth at the equator.'),
  reg:L('Forza: per muovere una cosa bisogna tirarla o spingerla. Più massa c’è, più forza serve. E ogni renna ha una forza sola.','Force: to move a thing you must pull or push it. The more mass, the more force it takes. And each reindeer has only so much.'),
  mis:L('Eppure nelle storie le renne sono solo nove.','And yet in the stories there are only nine reindeer.')})},
/* 5 ------------------------------------------------------------------ */
{k:'volo',c:'#2f8fd0',tit:L('Le renne volano?','Can reindeer fly?'),
 ver:()=>({big:L('6 volte troppo pesante','6 times too heavy'),sub:L('rispetto al più grande uccello che vola','compared with the biggest flying bird'),
  cmp:L('Una renna pesa 130 chili, l’otarda 21. Anche correndo a 80 km/h, a una renna servirebbero ali grandi quasi come un tavolo da ping pong, e muscoli per sbatterle.','A reindeer weighs 130 kilos, the great bustard 21. Even running at 80 km/h, a reindeer would need wings almost as big as a ping pong table, and the muscles to flap them.'),
  reg:L('Gravità e portanza. La Terra tira tutto verso il basso. Le ali, muovendosi nell’aria, ricevono una spinta verso l’alto. Se un animale diventa due volte più grande, le ali crescono 4 volte ma il peso 8: per questo i giganti non volano.','Gravity and lift. The Earth pulls everything down. Wings moving through the air get pushed up. If an animal grows twice as big, its wings grow 4 times but its weight 8: that is why giants don’t fly.'),
  mis:L('Le renne di Babbo volano senza ali. Come fanno?','Santa’s reindeer fly without wings. How do they do it?')})},
/* 6 ------------------------------------------------------------------ */
{k:'velocita',c:'#d9561f',tit:L('Quanto veloce?','How fast?'),
 ver:()=>({big:L('3.000 km al secondo','3,000 km a second'),sub:L('cioè 11 milioni di km/h, l’1% della luce','that is 11 million km/h, 1% of light speed'),
  cmp:L('8.800 volte più veloce del suono, 40 volte più delle stelle cadenti più veloci. L’aria che sfrega lo scalderebbe quasi 100 volte più di tutta la luce del Sole che arriva sulla Terra. E per scappare dalla Terra bastano 11,2 km al secondo: Babbo finirebbe nello spazio.','8,800 times faster than sound, 40 times faster than the fastest shooting stars. The rubbing air would heat him almost 100 times more than all the sunlight reaching the Earth. And 11.2 km a second is enough to escape the Earth: Santa would end up in space.'),
  reg:L('Velocità = strada ÷ tempo. Oltre 343 metri al secondo si supera il muro del suono e si sente un boom. E l’aria che sfrega scalda: per questo le stelle cadenti bruciano.','Speed = distance ÷ time. Past 343 metres a second you break the sound barrier and there is a boom. And rubbing air heats things up: that is why shooting stars burn.'),
  mis:L('Nessuno ha mai sentito un boom la notte di Natale. Strano, no?','Nobody has ever heard a boom on Christmas night. Strange, isn’t it?')})},
/* 7 ------------------------------------------------------------------ */
{k:'frenate',c:'#4a2a9e',tit:L('Le frenate','The braking'),
 ver:()=>({big:L('9 miliardi di g','9 billion g'),sub:L('per fermarsi sul tetto','to stop on the roof'),
  cmp:L('Un pilota di caccia, con la tuta speciale, regge circa 9 g; tante persone svengono già a 5. E i regali continuerebbero dritti attraverso la casa.','A fighter pilot in a special suit can take about 9 g; many people pass out at 5. And the gifts would carry straight on through the house.'),
  reg:L('Inerzia: una cosa che si muove vuole continuare a muoversi, finché una forza non la ferma. Per fermarsi in poco spazio serve una forza enorme. È per questo che in auto si mette la cintura.','Inertia: a moving thing wants to keep moving until a force stops it. Stopping in a short distance takes a huge force. That is why we wear seat belts in cars.'),
  mis:L('Babbo frena più di un miliardo di volte in una notte e il giorno dopo sta benissimo. Come fa?','Santa brakes over a billion times in a night and is perfectly fine the next day. How does he do it?')})},
/* 8 ------------------------------------------------------------------ */
{k:'luce',c:'#ffcb2e',chiaro:1,tit:L('La velocità della luce','The speed of light'),
 ver:()=>({big:L('300.000 km al secondo','300,000 km a second'),sub:L('il limite che niente può superare','the limit nothing can beat'),
  cmp:L('Con un secondo in ogni casa servirebbero 38 anni, anche volando come la luce. Per restare in una notte, Babbo deve fermarsi meno di un decimillesimo di secondo.','With one second in each home it would take 38 years, even flying as fast as light. To fit in one night, Santa must stop less than a ten-thousandth of a second.'),
  reg:L('Niente che ha massa raggiunge la luce. Più ti avvicini, più spingere è come spostare una massa sempre più grande: al 99% della luce è come se Babbo pesasse 850 kg, al 99,99% 8,5 tonnellate, alla luce infinito. Per arrivarci servirebbe un’energia infinita. Lo ha scoperto Albert Einstein nel 1905.','Nothing with mass reaches the speed of light. The closer you get, the more pushing is like moving a bigger and bigger mass: at 99% of light it is as if Santa weighed 850 kg, at 99.99% 8.5 tonnes, at light speed infinity. Getting there would take infinite energy. Albert Einstein found this out in 1905.'),
  mis:L('Eppure ogni anno i regali arrivano.','And yet every year the presents arrive.')})},
/* 9 ------------------------------------------------------------------ */
{k:'camino',c:'#8c3b2e',tit:L('Il camino','The chimney'),
 ver:()=>({big:L('10 metri','10 metres'),sub:L('quanto diventerebbe alto Babbo per passare','how tall Santa would get to fit through'),
  cmp:L('E per risalire un miliardo di camini in una notte gli servirebbe la potenza di una centrale elettrica: 240 milioni di watt.','And to climb back up a billion chimneys in a night he would need the power of a power station: 240 million watts.'),
  reg:L('Volume: lo spazio che occupa una cosa. L’acqua non si schiaccia: se stringi un corpo da una parte, si allunga dall’altra. E salire costa energia: più sei pesante e più sali in alto, più ne serve.','Volume: the space a thing takes up. Water can’t be squashed: squeeze a body on one side and it stretches on the other. And going up costs energy: the heavier you are and the higher you climb, the more it takes.'),
  mis:L('Babbo passa dal camino e non si sporca nemmeno la barba. Come fa?','Santa comes down the chimney without even getting his beard dirty. How does he do it?')})},
/* 10 ----------------------------------------------------------------- */
{k:'biscotti',c:'#e0558f',tit:L('Latte e biscotti','Milk and cookies'),
 ver:()=>({big:L(grd(ENE.tutto/ENE.hiro)+' bombe atomiche',gr(ENE.tutto/ENE.hiro)+' atomic bombs'),sub:L('di energia, per far partire Babbo, il sacco e le renne in ogni casa','of energy, to start Santa, the sack and the reindeer off at every home'),
  cmp:L(`È tutto il Sole che brilla per 14 ore. Nemmeno l’energia atomica basta: bisognerebbe trasformare in energia pura ${grd(ENE.tutto/F.c**2/1000)} tonnellate di materia, ${nf(Math.round(ENE.tutto/F.c**2/ENE.massa/100)*100)} volte il peso della slitta carica.`,
   `That is the whole Sun shining for 14 hours. Not even atomic energy is enough: you would need to turn ${gr(ENE.tutto/F.c**2/1000)} tonnes of matter into pure energy, ${nf(Math.round(ENE.tutto/F.c**2/ENE.massa/100)*100)} times the weight of the loaded sleigh.`),
  reg:L('Energia: serve per muoversi, scaldarsi, vivere. Il cibo la contiene e si misura in calorie. L’energia del movimento cresce con il peso e col quadrato della velocità: il doppio della velocità, 4 volte l’energia. Anche la materia è energia (E = mc², di nuovo Einstein): una bomba atomica ne trasforma meno di un grammo.','Energy: you need it to move, keep warm, live. Food contains it, measured in calories. The energy of motion grows with weight and with the square of speed: twice the speed, 4 times the energy. Matter is energy too (E = mc², Einstein again): an atomic bomb turns less than one gram of it into energy.'),
  mis:L('Eppure Babbo Natale non resta mai senza forze.','Yet Santa never runs out of strength.')})}
];

/* ---------- giro del gioco: casa, tappa (livello, verdetto), pagella ---------- */
let LOOPS=[],TIMER=[],cur=-1;
const stop=()=>{LOOPS.forEach(l=>l.on=false);LOOPS=[];TIMER.forEach(clearTimeout);TIMER=[];const s=$('#sc');if(s)s.onpointerdown=null;if(window.speechSynthesis)speechSynthesis.cancel()};
const api={
 sc:h=>{$('#sc').innerHTML=h},
 msg:t=>{$('#msg').innerHTML=t;leggi(t)},
 ctl:h=>{$('#ctl').innerHTML=h;return $('#ctl')},
 on:(id,fn)=>{const e=$('#'+id);if(e)e.onclick=fn},
 loop:fn=>{const l={on:true};LOOPS.push(l);const f=t=>{if(!l.on)return;let r;try{r=fn(t)}catch(e){r=false}/* la scena è cambiata sotto l'animazione */if(r===false){l.on=false;return}requestAnimationFrame(f)};requestAnimationFrame(f)},
 dopo:(ms,fn)=>TIMER.push(setTimeout(fn,ms)),
 fine:n=>verdetto(n)};
const GRADI=[[0,L('Apprendista elfo','Apprentice elf')],[6,L('Elfo dei conti','Counting elf')],[15,L('Ingegnere del Polo','North Pole engineer')],[23,L('Scienziato delle renne','Reindeer scientist')],[30,L('Fisico di Babbo Natale','Santa’s physicist')]];
const grado=()=>GRADI.filter(g=>tot()>=g[0]).pop()[1];
function conto(){$('#conto').innerHTML=star(1)+`<span>${tot()}/30</span>`;$('#conto').setAttribute('aria-label',L(`${tot()} stelle su 30`,`${tot()} stars out of 30`))}
function pip(n){$('#pip').innerHTML=[0,1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}

function apri(i){stop();cur=i;const t=T[i];
 $('#casa').hidden=true;$('#pagella').hidden=true;$('#play').hidden=false;$('#esci').hidden=false;
 const p=$('#play');p.style.setProperty('--mondo',t.c);p.classList.toggle('chiaro',!!t.chiaro);
 $('#num').textContent=L(`Tappa ${i+1} di 10`,`Stop ${i+1} of 10`);$('#tt').textContent=t.tit;document.title=t.tit+' · '+L('Babbo Natale e la fisica','Santa and Physics');
 $('#extra').innerHTML='';window.scrollTo(0,0);$('#tt').focus({preventScroll:true});livello(i)}
/* ---------- casa ---------- */
function casaIn(){stop();cur=-1;$('#casa').hidden=false;$('#play').hidden=true;$('#pagella').hidden=true;$('#esci').hidden=true;document.title=L('Babbo Natale e la fisica','Santa and Physics');
 const ora=T.findIndex((_,i)=>!S.st[i+1]);
 $('#mappa').innerHTML=T.map((t,i)=>`<li class="${i===ora?'ora':''}"><a href="#t${i+1}"><span class="ic" style="--c:${t.c}">${ico(t.k)}</span><span><span class="q">${L('Tappa','Stop')} ${i+1}</span><h3>${t.tit}</h3>${stars(S.st[i+1]||0)}</span></a>${i===ora?`<svg class="slitta" viewBox="-80 -90 160 130" aria-hidden="true">${slitta()}</svg>`:''}</li>`).join('');
 $('#grado').innerHTML=`${star(1)}<span>${tot()}/30</span><b>${grado()}</b>`;
 const v=$('#via');v.textContent=L('Gioca la notte','Play the night');v.href='#notte';
 $('#scena').innerHTML=`<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${cielo('#16204f',0)}
  ${[0,1,2,3,4,5,6].map(i=>casa(60+i*120,400-(i%2)*14,.9,['#ff7ab8','#4cc4f0','#ffcb2e','#63d471','#ff8a3d','#c8a6ff','#ff7ab8'][i],i%3!==1)).join('')}${R(0,420,800,30,'#fff')}
  <g class="vola">${G(0,0,.62,`<g transform="translate(150 0)">${A.renna(1)}</g>`+LN('M70 10Q110 20 150 0',ORO,3)+slitta()+G(-6,-64,.6,A.babbo(1)))}</g></svg>`;
 conto()}
/* ---------- pagella ---------- */
function pagella(){stop();cur=-1;$('#casa').hidden=true;$('#play').hidden=true;$('#pagella').hidden=false;$('#esci').hidden=false;window.scrollTo(0,0);
 document.title=L('La pagella della fisica','The physics report card');
 $('#pg').innerHTML=`<h1 tabindex="-1">${L('La pagella della fisica','The physics report card')}</h1><p>${L('Il viaggio di Babbo Natale, fatto con le regole della fisica. Ogni riga è un muro contro cui sbatte.','Santa’s journey, done by the rules of physics. Every line is a wall it crashes into.')}</p>
 <ol class="voti">${T.map((t,i)=>{const v=t.ver();return`<li><span class="ic" style="--c:${t.c}">${ico(t.k)}</span><div><h3><a href="#t${i+1}">${t.tit}</a></h3><p>${v.reg.split('. ')[0]}.</p></div><span class="num">${v.big}</span></li>`}).join('')}</ol>
 <div class="chiusa"><div><h2>${L('E allora?','So?')}</h2><p>${L('Una persona, con le regole della fisica, non ce la farebbe mai: troppi bambini, troppo peso, troppa strada, troppa poca notte. Babbo Natale come fa? Questo è il suo segreto. Il tuo, adesso, è sapere perché è così difficile.','A person, following the rules of physics, could never make it: too many children, too much weight, too much distance, too little night. How does Santa do it? That is his secret. Yours, now, is knowing why it is so hard.')}</p>
  <p><b>${grado()}</b> · ${tot()}/30 ${L('stelle','stars')}</p></div>${svg(cielo('#16204f',1,0)+G(400,290,2.6,`<g class="bob">${A.babbo(1)}</g>`)+pers('renna',150,330,1.2)+pers('tilde',650,320,1.2,1,'bob',1),'','0 0 800 450')}</div>
 <div class="fonti"><h2>${L('Da dove vengono i numeri','Where the numbers come from')}</h2><ol>
  <li>${L('Bambini e ragazzi nel mondo: 2,4 miliardi sotto i 18 anni (UNICEF, su dati ONU World Population Prospects 2024).','Children in the world: 2.4 billion under 18 (UNICEF, from UN World Population Prospects 2024).')}</li>
  <li>${L('Distanza fra le case: giro più corto fra 1,2 miliardi di case sparse sulle zone abitate (da 1,5 a 130 milioni di km²), formula del commesso viaggiatore 0,71·√(case × area): circa 230 m a casa; con lo zig-zag dentro la fascia di notte (+30%) e i salti sul mare, circa 300 m.','Distance between homes: shortest round through 1.2 billion homes spread over inhabited land (1.5 to 130 million km²), travelling-salesman formula 0.71·√(homes × area): about 230 m a home; with the zigzag inside the night strip (+30%) and the hops over the sea, about 300 m.')}</li>
  <li>${L('La notte: dalle 22 di Kiribati (UTC+14) alle 6 delle Samoa Americane (UTC−11), 33 ore.','The night: from 10 pm on Kiribati (UTC+14) to 6 am in American Samoa (UTC−11), 33 hours.')}</li>
  <li>${L('Volume dei regali: gioco in scatola da 30×30×10 cm (9 litri), più il 40% di spazi vuoti fra le scatole.','Volume of the gifts: board game box 30×30×10 cm (9 litres), plus 40% gaps between boxes.')}</li>
  <li>${L('Torre Eiffel 10.100 tonnellate; Grande Piramide circa 2,6 milioni di metri cubi.','Eiffel Tower 10,100 tonnes; Great Pyramid about 2.6 million cubic metres.')}</li>
  <li>${L('Una renna tira circa 130 chili su una slitta (stima); l’uccello più pesante che vola, l’otarda, arriva a 21 chili.','A reindeer pulls about 130 kilos on a sleigh (estimate); the heaviest flying bird, the great bustard, reaches 21 kilos.')}</li>
  <li>${L('Velocità di fuga dalla Terra 11,2 km/s, velocità per girarle intorno circa 8 km/s; accelerazione per seguire la curva = v² ÷ raggio terrestre (6.371 km).','Escape velocity from the Earth 11.2 km/s, orbital speed about 8 km/s; acceleration to follow the curve = v² ÷ Earth radius (6,371 km).')}</li>
  <li>${L('Suono 343 m/s a 20 °C; meteore fra 11 e 72 km/s (American Meteor Society); luce del Sole sulla Terra 1.361 watt per metro quadro.','Sound 343 m/s at 20 °C; meteors between 11 and 72 km/s (American Meteor Society); sunlight at the Earth 1,361 watts per square metre.')}</li>
  <li>${L('Luce 299.792 km/s; relatività ristretta, Albert Einstein, 1905. Piloti di caccia: circa 9 g con la tuta anti-g.','Light 299,792 km/s; special relativity, Albert Einstein, 1905. Fighter pilots: about 9 g with a g-suit.')}</li>
  <li>${L('Energia usata dall’umanità: circa 620 miliardi di miliardi di joule all’anno (Energy Institute, 2024).','Energy used by humanity: about 620 quintillion joules a year (Energy Institute, 2024).')}</li>
  <li>${L('Bomba di Hiroshima circa 15 chilotoni, 63.000 miliardi di joule; la bomba più grande mai esplosa (Tsar Bomba, 1961) 50 megatoni; il Sole emette 383 milioni di miliardi di miliardi di watt; E = mc², Einstein, 1905.','Hiroshima bomb about 15 kilotons, 63 trillion joules; the biggest bomb ever exploded (Tsar Bomba, 1961) 50 megatons; the Sun gives off 383 septillion watts; E = mc², Einstein, 1905.')}</li>
  <li>${L('Ipotesi del gioco: due bambini per casa, 300 metri fra le case (zig-zag e mari compresi), Babbo di 120 chili, camino largo 20 cm e alto 10 m, merenda da 150 calorie.','Game assumptions: two children per home, 300 metres between homes (zigzag and seas included), Santa weighing 120 kilos, chimney 20 cm wide and 10 m tall, a 150-calorie snack.')}</li></ol></div>`;
 $('#pg h1').focus({preventScroll:true})}

/* ---------- la notte: il gioco d'azione. Lanci i regali nei camini; per stare al passo acceleri e sbatti contro la fisica ---------- */
const MARCE=[[20,L('renna al trotto','trotting reindeer'),150],[250,L('come un aereo','like a plane'),220],[400,L('più del suono','faster than sound'),290],[8000,L('come un razzo','like a rocket'),370],[12000,L('più della fuga','beyond escape speed'),440],[3.03e6,L('quanto serve a Babbo','what Santa needs'),520]];
const SCOP={
 lento:[L('Troppo lento','Too slow'),L('Per finire in una notte servono 10.000 case al secondo.','To finish in one night you need 10,000 homes a second.'),2],
 inerzia:[L('Inerzia','Inertia'),L('Il regalo si porta dietro la velocità della slitta: cade sotto di te, non sul camino. Va lanciato prima!','The gift keeps the sleigh’s speed: it falls under you, not onto the chimney. Let go early!'),7],
 suono:[L('Il muro del suono','The sound barrier'),L('Sopra 343 metri al secondo rompi il muro del suono: il boom sveglia i bambini.','Above 343 metres a second you break the sound barrier: the boom wakes the children.'),6],
 frenata:[L('Frenata','Braking'),'',7],
 calore:[L('Attrito dell’aria','Air friction'),L('A 8 km al secondo l’aria che sfrega scalda la slitta come una stella cadente.','At 8 km a second the rubbing air heats the sleigh like a shooting star.'),6],
 fuga:[L('Velocità di fuga','Escape velocity'),L('Sopra 11,2 km al secondo la Terra non ti tiene più: la slitta scappa nello spazio.','Above 11.2 km a second the Earth can’t hold you: the sleigh flies off into space.'),6]};
const IMG=(h,vb)=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${h}</svg>`);return i};
let NI;const nimg=()=>NI||(NI={
 slitta:IMG(`<g transform="translate(150 0)">${A.renna(1)}</g>`+LN('M70 10Q110 20 150 0',ORO,3)+slitta()+G(-6,-64,.6,A.babbo(1)),'-75 -130 270 160'),
 piatto:IMG(`<g transform="translate(150 0)">${A.renna(1)}</g>`+slitta(1,0)+G(-6,-30,.6,`<g transform="scale(1.6 .35)">${A.babbo(1)}</g>`),'-75 -130 270 160'),
 case:['#ff7ab8','#4cc4f0','#ffcb2e','#63d471','#ff8a3d','#c8a6ff'].map(c=>[0,1].map(sv=>IMG(casa(0,0,1,c,sv,sv),'-56 -82 112 114')))});
function notte(){stop();cur=-1;const I=nimg();
 $('#casa').hidden=true;$('#pagella').hidden=true;$('#play').hidden=false;$('#esci').hidden=false;$('#pip').innerHTML='';
 const p=$('#play');p.style.setProperty('--mondo','#16204f');p.classList.remove('chiaro');
 $('#num').textContent=L('Il gioco','The game');$('#tt').textContent=L('La notte di Natale','Christmas night');document.title=$('#tt').textContent+' · '+L('Babbo Natale e la fisica','Santa and Physics');
 $('#extra').innerHTML='';window.scrollTo(0,0);
 S.scop=S.scop||{};
 const W=800,H=450,DUR=45,SX=210,G0=1100,BASE=392;
 let t0,last,g,vis,houses,gifts,fx,parts,score,woke,missed,stun,shake,esc,heat,fine,sy,gap,txt,boomT;
 api.sc(`<canvas width="${W*2}" height="${H*2}" style="width:100%;height:100%;display:block;cursor:pointer" aria-label="${L('Slitta sopra i tetti: tocca per lanciare un regalo','Sleigh over the roofs: tap to drop a gift')}"></canvas>`);
 const cv=$('#sc canvas'),c=cv.getContext('2d');c.scale(2,2);
 const nuova=x=>({x,col:rnd(6),s:1.25+Math.random()*.3,awake:g>=2,done:0});
 const scopri=k=>{if(S.scop[k])return;S.scop[k]=1;save();SU.campanelli();const d=SCOP[k];
  txt.push({t:'★ '+L('Scoperta: ','Discovery: ')+d[0],y:90,v:0,big:1,life:2.4,wait:txt.filter(o=>o.big).reduce((m,o)=>Math.max(m,(o.wait||0)+o.life),0)});msgScop(k)};
 const msgScop=k=>{const d=SCOP[k];api.msg(`<b>${L('Scoperta','Discovery')}: ${d[0]}.</b> ${k==='frenata'?txt.fren:d[1]} <a href="#t${d[2]}">${L('Apri la tappa','Open the stop')} ${d[2]}</a>`)};
 const marcia=d=>{if(fine||esc)return;const n=clamp(g+d,0,5);if(n===g)return;const v0=MARCE[g][0];g=n;
  if(d<0||n===0){}
  const v=MARCE[g][0];
  if(v>343&&v0<=343){boomT=1;shake=18;SU.boom();houses.forEach(h=>h.awake=true);parts.push({ring:1,x:SX,y:sy,r:10,life:1});scopri('suono')}
  if(v>=8000)scopri('calore');
  if(v>=11200){esc=0.001;SU.su();scopri('fuga')}
  ui()};
 const frena=()=>{if(fine||esc||g===0)return;const v=MARCE[g][0],gg=v/0.5/F.g;g=0;
  txt.fren=L(`Fermarsi da ${nf(v)} m/s in mezzo secondo vuol dire ${nf(gg)} g. Un pilota di caccia ne regge 9.`,`Stopping from ${nf(v)} m/s in half a second means ${nf(gg)} g. A fighter pilot can take 9.`);
  if(gg>9){stun=2.2;shake=14;SU.splat();txt.push({t:nf(gg)+' g!',y:sy+80,x:SX,v:0,life:1.6});scopri('frenata');if(S.scop.frenata)msgScop('frenata')}else SU.frenata();ui()};
 const lancia=()=>{if(fine||esc||stun>0)return;gifts.push({x:SX+6,y:sy+8,vy:0});SU.tic()};
 function ui(){api.ctl(fine?'':`<div class="giostick"><button class="btn alt" id="nf">${L('Frena','Brake')}</button><button class="btn oro" id="nl">${L('Lancia il regalo','Drop a gift')}</button><button class="btn" id="nv">${L('Più veloce','Faster')}</button></div>
  <p class="tasti">${L('Tastiera: spazio lancia, freccia su accelera, freccia giù frena.','Keyboard: space drops, up arrow speeds up, down arrow brakes.')}</p>`);
  if(!fine){api.on('nl',lancia);api.on('nv',()=>marcia(1));api.on('nf',frena)}}
 const key=e=>{if($('#play').hidden||!$('#sc canvas'))return removeEventListener('keydown',key);
  if(e.code==='Space'){e.preventDefault();lancia()}else if(e.key==='ArrowUp'||e.key==='ArrowRight'){e.preventDefault();marcia(1)}else if(e.key==='ArrowDown'||e.key==='ArrowLeft'){e.preventDefault();frena()}};
 addEventListener('keydown',key);
 cv.addEventListener('pointerdown',e=>{e.preventDefault();lancia()});
 function via(){t0=null;g=0;houses=[];gifts=[];parts=[];txt=[];score=0;woke=0;missed=0;stun=0;shake=0;esc=0;heat=0;fine=false;sy=120;gap=0;boomT=0;
  for(let x=330;x<W+200;x+=170+rnd(120))houses.push(nuova(x));
  api.msg(L('Babbo parte! <b>Tocca la scena</b> (o premi spazio) per lanciare un regalo: deve finire dentro un camino. La notte dura 33 ore, qui 45 secondi. Ce la fai a stare al passo?','Santa’s off! <b>Tap the scene</b> (or press space) to drop a gift: it must land in a chimney. The night lasts 33 hours, here 45 seconds. Can you keep up?'));
  ui();api.loop(passo)}
 function passo(t){if(t0===null){t0=t;last=t}const dt=Math.min(.05,(t-last)/1000);last=t;const el=(t-t0)/1000;
  const vx=MARCE[g][2]*(stun>0?.3:1);vis=vx;stun=Math.max(0,stun-dt);shake*=Math.pow(.02,dt);
  if(esc){esc+=dt;sy-=dt*(80+esc*220)}else sy=130+Math.sin(el*2.2)*10;
  heat+=((MARCE[g][0]>=8000?1:0)-heat)*dt*2;
  houses.forEach(h=>h.x-=vx*dt);houses=houses.filter(h=>h.x>-80);
  const lx=houses.length?houses[houses.length-1].x:0;if(lx<W+60)houses.push(nuova(lx+150+rnd(130)));
  gifts.forEach(q=>{q.vy+=G0*dt;q.y+=q.vy*dt;
   for(const h of houses){const cx=h.x+26*h.s,cy=BASE-78*h.s;if(!q.hit&&q.y>=cy&&q.y-q.vy*dt<cy){if(Math.abs(q.x-cx)<16*h.s+4){q.hit=1;q.dead=1;
     if(h.awake){woke++;txt.push({t:L('Ti hanno visto!','They saw you!'),x:cx,y:cy-20,v:-40,life:1.2});SU.no()}
     else{score++;h.done=1;SU.si();txt.push({t:'+1',x:cx,y:cy-20,v:-60,life:1});for(let i=0;i<10;i++)parts.push({x:cx,y:cy,vx:(Math.random()-.5)*160,vy:-Math.random()*220,life:.8,col:ORO})}}}}
   if(!q.dead&&q.y>BASE+10){q.dead=1;missed++;if(missed===2)scopri('inerzia');parts.push({x:q.x,y:BASE+8,vx:0,vy:0,life:.5,poof:1})}});
  gifts=gifts.filter(q=>!q.dead);
  parts.forEach(o=>{o.life-=dt;if(o.ring)o.r+=dt*700;else{o.vy=(o.vy||0)+600*dt;o.x+=(o.vx||0)*dt;o.y+=o.vy*dt}});parts=parts.filter(o=>o.life>0);
  txt.forEach(o=>{if(o.wait>0){o.wait-=dt;return}o.life-=dt;o.y+=(o.v||0)*dt});txt=txt.filter(o=>o.life>0);
  if(heat>.5&&Math.random()<heat*.6)parts.push({x:SX-40+Math.random()*30,y:sy+Math.random()*20,vx:-200-Math.random()*200,vy:-40,life:.4,col:'#ff8a3d'});
  disegna(el);
  if(el>=DUR||sy<-120){fine=true;chiudi(el);return false}}
 function disegna(el){c.save();c.clearRect(0,0,W,H);if(shake>.5)c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
  const up=esc?Math.min(1,esc/2):0;
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,up?'#05061a':'#0d1438');gr.addColorStop(1,'#2b3a8c');c.fillStyle=gr;c.fillRect(-20,-20,W+40,H+40);
  STELLE.forEach(([x,y,r])=>{c.fillStyle='#ffffffb0';c.beginPath();c.arc(((x-el*vis*.05)%W+W)%W,y,r,0,7);c.fill()});
  c.fillStyle='#fff4c8';c.beginPath();c.arc(690,74,30,0,7);c.fill();c.fillStyle=up?'#05061a':'#0d1438';c.beginPath();c.arc(704,66,27,0,7);c.fill();
  c.save();if(up){c.translate(0,up*260)}
  if(up){c.fillStyle='#2f6fd6';c.beginPath();c.ellipse(W/2,BASE+900,1400-up*700,900,0,0,7);c.fill()}
  houses.forEach(h=>{const im=I.case[h.col][h.awake?1:0];if(im.complete)c.drawImage(im,h.x-56*h.s,BASE-82*h.s,112*h.s,114*h.s);
   if(h.done){c.fillStyle='#ffffffaa';c.font='700 18px sans-serif';c.fillText('★',h.x+16*h.s,BASE-92*h.s)}});
  c.fillStyle='#fff';c.fillRect(-20,BASE+28,W+40,H);
  c.restore();
  gifts.forEach(q=>{c.fillStyle='#e8343f';c.fillRect(q.x-7,q.y-7,14,14);c.fillStyle=ORO;c.fillRect(q.x-2,q.y-7,4,14);c.fillRect(q.x-7,q.y-2,14,4)});
  parts.forEach(o=>{if(o.ring){c.strokeStyle=`rgba(255,255,255,${o.life})`;c.lineWidth=4;c.beginPath();c.arc(o.x,o.y,o.r,0,7);c.stroke()}else if(o.poof){c.fillStyle=`rgba(255,255,255,${o.life*1.6})`;c.beginPath();c.arc(o.x,o.y,14*(1.4-o.life),0,7);c.fill()}else{c.fillStyle=o.col;c.globalAlpha=Math.max(0,o.life);c.fillRect(o.x-3,o.y-3,6,6);c.globalAlpha=1}});
  if(heat>.05){const hg=c.createRadialGradient(SX,sy,10,SX,sy,90);hg.addColorStop(0,`rgba(255,140,40,${heat*.8})`);hg.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=hg;c.beginPath();c.arc(SX,sy,90,0,7);c.fill()}
  if(!esc&&stun<=0){c.save();c.setLineDash([4,8]);c.strokeStyle='#ffffff55';c.lineWidth=2;c.beginPath();c.moveTo(SX+6,sy+20);c.lineTo(SX+6,BASE+20);c.stroke();c.restore();c.fillStyle='#ffffff30';c.beginPath();c.ellipse(SX+6,BASE+28,16,4,0,0,7);c.fill()}
  const im=stun>0?I.piatto:I.slitta;if(im.complete)c.drawImage(im,SX-75*.85-50,sy-130*.85+40,270*.85,160*.85);
  // cruscotto
  c.fillStyle='#0d1438cc';c.beginPath();c.roundRect(12,12,W-24,50,16);c.fill();
  c.fillStyle='#fff';c.font='900 22px system-ui,sans-serif';c.textBaseline='middle';
  c.fillText(`🎁 ${score}`+(S.rec?`  /  ${S.rec}`:''),28,37);c.fillStyle='#ffcb2e';c.fillText(`${nf(MARCE[g][0])} m/s · ${MARCE[g][1]}`,S.rec?160:120,37);
  c.fillStyle='#ffffff40';c.fillRect(W-190,31,160,12);c.fillStyle='#ffcb2e';c.fillRect(W-190,31,160*Math.min(1,el/DUR),12);
  c.fillStyle='#fff';c.font='800 15px system-ui,sans-serif';c.fillText(L('notte','night'),W-240,37);
  txt.forEach(o=>{if(o.wait>0)return;c.globalAlpha=Math.min(1,o.life*2);c.textAlign='center';if(o.big){c.font='900 28px system-ui,sans-serif';c.fillStyle='#0d1438';c.fillText(o.t,W/2+2,o.y+2);c.fillStyle='#ffcb2e';c.fillText(o.t,W/2,o.y)}else{c.font='900 20px system-ui,sans-serif';c.fillStyle='#fff';c.fillText(o.t,o.x,o.y)}c.textAlign='left';c.globalAlpha=1});
  c.restore()}
 function chiudi(el){const r=score/Math.max(1,el),rec=score>(S.rec||0);if(rec){S.rec=score;save()}if(score>=0)scopri('lento');
  const anni=r>0?F.anni(CASE/r):Infinity,trov=Object.keys(SCOP).filter(k=>S.scop[k]);
  api.sc(`<div class="ver"><div class="timbro">${esc?L('Nello spazio!','Into space!'):L('Fine della notte','End of the night')}</div><div class="big">${score} ${L('regali','gifts')}</div>
   <div class="sub">${rec&&score?L('Nuovo record! ','New record! '):L(`Record: ${S.rec||0} · `,`Record: ${S.rec||0} · `)}${L('al secondo','a second')}: ${nf(r,1)} · ${L('ne servono','needed')} 10.000</div>
   <p class="cmp">${r>0?L(`Al tuo ritmo la notte di Natale durerebbe ${nf(anni)} anni.`,`At your pace Christmas night would last ${nf(anni)} years.`):L('Senza consegne la notte non finisce mai.','Without deliveries the night never ends.')}${woke?L(` E ${woke} bambini ti hanno visto.`,` And ${woke} children saw you.`):''}</p></div>`);
  api.msg(`<b>${L('Scoperte','Discoveries')}: ${trov.length}/${Object.keys(SCOP).length}.</b> `+(trov.length<Object.keys(SCOP).length?L('Prova a fare il contrario: accelera, frena, sbaglia. Ogni muro della fisica è una scoperta.','Try something different: speed up, brake, miss. Every wall of physics is a discovery.'):L('Le hai trovate tutte!','You found them all!')));
  api.ctl(`<ul class="scop">${Object.entries(SCOP).map(([k,d])=>`<li class="${S.scop[k]?'si':''}">${S.scop[k]?`<a href="#t${d[2]}">★ ${d[0]}</a>`:'☆ ???'}</li>`).join('')}</ul>
   <button class="btn oro" id="nr">${L('Rifai la notte','Play the night again')}</button><a class="btn alt" href="#t1">${L('Le tappe con i conti','The stops with the sums')}</a>`);
  api.on('nr',via)}
 via()}
/* ---------- i dieci livelli: ogni tappa è un gioco d'arcade in cui la regola della fisica è la regola del gioco ---------- */
const CW=800,CH=450,BASE=392,FONT='"Baloo 2",system-ui,sans-serif';
let LI;const limg=()=>LI||(LI=Object.assign({},nimg(),{
 babbo:IMG(A.babbo(1),'-60 -92 120 162'),bocca:IMG(A.babbo(2),'-60 -92 120 162'),
 renna:IMG(A.renna(1),'-60 -70 145 135')}));
const disegna=(c,im,x,y,w,h)=>{if(im&&im.complete&&im.naturalWidth)c.drawImage(im,x,y,w,h)};
/* slitta con renna e Babbo: (x,y) è il centro del pattino, s la scala */
const slittaC=(c,x,y,s=.8,piatta=0)=>disegna(c,piatta?LI.piatto:LI.slitta,x-75*s,y-130*s,270*s,160*s);
const scritto=(c,t,x,y,sz=22,col='#fff',al='center',ombra=1)=>{c.font=`800 ${sz}px ${FONT}`;c.textAlign=al;c.textBaseline='middle';if(ombra){c.fillStyle='#0d1438cc';c.fillText(t,x+2,y+2)}c.fillStyle=col;c.fillText(t,x,y);c.textAlign='left'};
const cieloC=(c,el,v,c1='#0d1438',c2='#2b3a8c',luna=1)=>{const g=c.createLinearGradient(0,0,0,CH);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.fillRect(-30,-30,CW+60,CH+60);
 STELLE.forEach(([x,y,r])=>{c.fillStyle='#ffffffa0';c.beginPath();c.arc(((x-el*v*.05)%CW+CW)%CW,y,r,0,7);c.fill()});
 if(luna){c.fillStyle='#fff4c8';c.beginPath();c.arc(690,84,28,0,7);c.fill();c.fillStyle=c1;c.beginPath();c.arc(703,77,25,0,7);c.fill()}};
const neveC=(c,y=BASE+28)=>{c.fillStyle='#fff';c.fillRect(-30,y,CW+60,CH)};
const regaloC=(c,x,y,s=18,col=RO)=>{c.fillStyle=col;c.fillRect(x-s/2,y-s/2,s,s);c.fillStyle=ORO;c.fillRect(x-s*.14,y-s/2,s*.28,s);c.fillRect(x-s/2,y-s*.14,s,s*.28)};
const stellaC=(c,x,y,r,on)=>{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=on?ORO:'#ffffff30';c.fill()};
const barraC=(c,x,y,w,h,p,col=ORO,fondo='#ffffff30')=>{c.fillStyle=fondo;c.beginPath();c.roundRect(x,y,w,h,h/2);c.fill();if(p>0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,Math.max(h,w*Math.min(1,p)),h,h/2);c.fill()}};
const casaC=(c,h)=>disegna(c,LI.case[h.col][h.aw?1:0],h.x-56*h.s,BASE-82*h.s,112*h.s,114*h.s);
const nuovaCasa=(x,sveglie=0)=>({x,col:rnd(6),s:1.25+Math.random()*.25,aw:Math.random()<sveglie,done:0});
const NOMI=['Ada','Luca','Mia','Omar','Sofia','Yuki','Amir','Lena','Tom','Zoe','Kofi','Ines','Ravi','Ana','Leo','Noor','Ivan','Lea','Sami','Eva','Hugo','Aisha','Pablo','Mei','Nico','Sara','Taro','Emma','Ali','Giulia','Kai','Nadia'];
const ST=(x,a,b,c)=>x>=c?3:x>=b?2:x>=a?1:0;

const LIV=[
/* 1 la lista: ritmo. Spunti i nomi che passano; la lista è troppo lunga */
{ora:L('Spunta i nomi!','Tick the names!'),dur:30,
 goal:L('Tocca quando un nome è dentro il cerchio d’oro.','Tap when a name is inside the gold ring.'),
 init:()=>({n:[],next:.4,ok:0,combo:0,best:0}),
 step(s,dt,K){const ZX=250,r=1.3+K.el*.085,vel=150+K.el*7;s.next-=dt;
  const ul=s.n[s.n.length-1];if(s.next<=0&&(!ul||ul.x<CW-60)){s.next=(.7+Math.random()*.6)/r;s.n.push({x:CW+60,t:NOMI[rnd(NOMI.length)],st:0})}
  s.n.forEach(o=>{o.x-=vel*dt;if(o.st===0&&o.x<ZX-46){o.st=-1;s.combo=0;K.scritta('✗',ZX-60,190,RO)}});s.n=s.n.filter(o=>o.x>-90);
  if(K.tap){const o=s.n.filter(o=>o.st===0).sort((a,b)=>Math.abs(a.x-ZX)-Math.abs(b.x-ZX))[0];
   if(o&&Math.abs(o.x-ZX)<46){o.st=1;s.ok++;s.combo++;s.best=Math.max(s.best,s.combo);SU.tic();K.sprizza(ZX,250,VE,8);
    if(s.combo%10===0){K.grande(L(`${s.combo} di fila!`,`${s.combo} in a row!`));SU.si()}}
   else{s.combo=0;SU.no();K.scossa(6)}}},
 draw(c,s,K){const ZX=250;cieloC(c,K.el,0,'#16204f','#2b3a8c',0);
  disegna(c,LI.babbo,40,250,130,175);
  c.fillStyle='#fff6df';c.fillRect(0,205,CW,92);c.fillStyle='#e8d9b0';c.fillRect(0,205,CW,6);c.fillRect(0,291,CW,6);
  c.strokeStyle=ORO;c.lineWidth=5;c.beginPath();c.arc(ZX,251,46,0,7);c.stroke();
  s.n.forEach(o=>{c.font=`800 30px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=o.st>0?VE:o.st<0?'#b9b4c9':INK;c.fillText((o.st>0?'✓ ':'')+o.t,o.x,252);
   if(o.st<0){c.strokeStyle='#b9b4c9';c.lineWidth=3;c.beginPath();c.moveTo(o.x-40,252);c.lineTo(o.x+40,252);c.stroke()}});c.textAlign='left';
  if(s.combo>=3)scritto(c,L(`combo ×${s.combo}`,`combo ×${s.combo}`),ZX,330,22,ORO)},
 hud:s=>`✓ ${s.ok}`,
 esito(s){const r=s.ok/30,a=r>0?BIMBI/r/31557600:Infinity;
  return{st:ST(s.ok,18,34,48),tit:`${s.ok} ${L('nomi','names')}`,
   msg:L(`Hai spuntato <b>${s.ok} nomi</b> in 30 secondi. La lista ne ha <b>2,4 miliardi</b>: al tuo ritmo ti servirebbero <b>${nf(a)} anni</b>. Babbo ha una notte sola: dovrebbe spuntarne ${nf(BIMBI/F.notte)} al secondo.`,
    `You ticked <b>${s.ok} names</b> in 30 seconds. The list has <b>2.4 billion</b>: at your pace it would take <b>${nf(a)} years</b>. Santa has one night: he would have to tick ${nf(BIMBI/F.notte)} a second.`)}}},

/* 2 una sola notte: lanci i regali nei camini, il regalo si porta dietro la velocità della slitta */
{ora:L('Nei camini!','Down the chimneys!'),dur:40,
 goal:L('Tocca per lanciare il regalo, <b>prima</b> del camino. Le case accese sono sveglie!','Tap to drop the gift, <b>before</b> the chimney. Lit homes are awake!'),
 init:()=>{const h=[];for(let x=420;x<CW+200;x+=190+rnd(110))h.push(nuovaCasa(x,.25));return{h,g:[],ok:0,vis:0,sy:130}},
 step(s,dt,K){const SX=200,v=170+K.el*5;s.v=v;s.sy=130+Math.sin(K.el*2.2)*8;
  s.h.forEach(h=>h.x-=v*dt);s.h=s.h.filter(h=>h.x>-90);const lx=s.h[s.h.length-1].x;if(lx<CW+80)s.h.push(nuovaCasa(lx+170+rnd(130),.25));
  if(K.tap&&s.g.length<3){s.g.push({x:SX,y:s.sy+10,vy:0});SU.tic()}
  s.g.forEach(q=>{q.vy+=1100*dt;const y0=q.y;q.y+=q.vy*dt;
   for(const h of s.h){const cx=h.x+26*h.s,cy=BASE-78*h.s;if(!q.dead&&y0<cy&&q.y>=cy&&Math.abs(q.x-cx)<15*h.s+5){q.dead=1;
    if(h.aw||h.done){K.scritta(h.aw?L('Ti hanno visto!','They saw you!'):L('Già fatto','Done already'),cx,cy-30,RO);SU.no()}
    else{h.done=1;s.ok++;SU.si();K.scritta('+1',cx,cy-30,ORO);K.sprizza(cx,cy,ORO,12)}}}
   if(!q.dead&&q.y>BASE+10){q.dead=1;const nx=s.h.filter(h=>!h.done&&!h.aw).map(h=>h.x+26*h.s).sort((a,b)=>Math.abs(a-q.x)-Math.abs(b-q.x))[0];
    K.scritta(nx===undefined?'':nx>q.x?L('Presto!','Too early!'):L('Tardi!','Too late!'),q.x,BASE-20,'#fff');K.sprizza(q.x,BASE+6,'#fff',6,80)}});
  s.g=s.g.filter(q=>!q.dead)},
 draw(c,s,K){cieloC(c,K.el,s.v||170);s.h.forEach(h=>{casaC(c,h);if(h.done)scritto(c,'★',h.x+18*h.s,BASE-96*h.s,20,ORO)});neveC(c);
  s.g.forEach(q=>regaloC(c,q.x,q.y));slittaC(c,200,s.sy,.75)},
 hud:s=>`🎁 ${s.ok}`,
 esito(s){const r=s.ok/40,a=r>0?F.anni(CASE/r):Infinity;
  return{st:ST(s.ok,8,15,22),tit:`${s.ok} ${L('regali','gifts')}`,
   msg:L(`${s.ok} regali in 40 secondi: <b>${nf(r,1)} al secondo</b>. Per finire in una notte Babbo deve consegnarne <b>10.000 al secondo</b>, per 33 ore di fila. Al tuo ritmo la notte di Natale durerebbe ${nf(a)} anni.`,
    `${s.ok} gifts in 40 seconds: <b>${nf(r,1)} a second</b>. To finish in one night Santa must deliver <b>10,000 a second</b>, for 33 hours straight. At your pace Christmas night would last ${nf(a)} years.`)}}},

/* 3 il sacco: più massa, meno accelerazione con la stessa forza */
{ora:L('Carica e vola!','Load up and fly!'),dur:35,
 goal:L('Tieni premuto per salire. Prendi i regali, evita i tetti.','Hold to climb. Catch the gifts, dodge the roofs.'),
 init:()=>{const h=[];for(let x=300;x<CW+200;x+=200+rnd(120))h.push(nuovaCasa(x));return{h,y:180,vy:0,n:0,g:[],next:.6}},
 step(s,dt,K){const SX=200,v=230,m=1+s.n*.09;
  s.vy+=(800-(K.down?2400/m:0))*dt;s.vy=clamp(s.vy,-480,620);s.y+=s.vy*dt;if(s.y<70){s.y=70;s.vy=0}
  s.h.forEach(h=>h.x-=v*dt);s.h=s.h.filter(h=>h.x>-90);const lx=s.h[s.h.length-1].x;if(lx<CW+80)s.h.push(nuovaCasa(lx+190+rnd(140)));
  s.next-=dt;if(s.next<=0){s.next=1.25;s.g.push({x:CW+30,y:80+Math.random()*(BASE-200)})}
  s.g.forEach(q=>{q.x-=v*dt;if(!q.ok&&Math.hypot(q.x-(SX+20),q.y-(s.y-10))<40){q.ok=1;s.n++;SU.si();K.sprizza(q.x,q.y,ORO,10);K.scritta(`+${grd(150000)} t`,q.x,q.y-24,ORO,18)}});s.g=s.g.filter(q=>!q.ok&&q.x>-30);
  const tocca=s.h.some(h=>Math.abs(h.x-SX)<55*h.s&&s.y+22>BASE-62*h.s)||s.y+22>BASE+28;
  if(tocca){s.fine='crash';SU.splat();K.scossa(18);K.sprizza(SX,s.y,'#fff',20)}},
 draw(c,s,K){cieloC(c,K.el,230);s.h.forEach(h=>casaC(c,h));neveC(c);s.g.forEach(q=>regaloC(c,q.x,q.y,22,['#ff7ab8','#63d471','#4cc4f0',RO][Math.floor(q.y)%4]));
  c.fillStyle='#c98345';c.beginPath();c.arc(170,s.y-34,14+s.n*2.6,0,7);c.fill();slittaC(c,200,s.y,.7,s.fine==='crash')},
 hud:s=>`🎁 ${s.n} · ${grd(s.n*150000)} t`,
 esito(s){const t=s.n*150000,st=s.fine==='crash'?0:ST(s.n,4,8,12);
  return{st,tit:s.fine==='crash'?L('Schianto!','Crash!'):`${grd(t)} t`,
   msg:(s.fine==='crash'?L(`La slitta è caduta con ${s.n} regali${s.n>=12?': troppo pesante, le renne non riuscivano più a tenerla su':''}. Per le stelle bisogna arrivare in fondo: a volte un regalo va lasciato! `,`The sleigh crashed with ${s.n} gifts${s.n>=12?': too heavy, the reindeer could no longer hold it up':''}. For stars you must reach the end: sometimes a gift has to be left behind! `):L(`Hai caricato ${s.n} regali: <b>${grd(t)} tonnellate</b>. `,`You loaded ${s.n} gifts: <b>${gr(t)} tonnes</b>. `))
    +L('Con un regalo da un chilo per ogni bambino il sacco intero pesa <b>2,4 milioni di tonnellate</b>, come 238 Torri Eiffel. Le renne tirano sempre con la stessa forza: con più massa la slitta accelera meno. <b>Accelerazione = forza ÷ massa.</b>',
     'With a one-kilo gift for every child the whole sack weighs <b>2.4 million tonnes</b>, like 238 Eiffel Towers. The reindeer always pull with the same force: with more mass the sleigh accelerates less. <b>Acceleration = force ÷ mass.</b>')}}},

/* 4 le renne: raddoppiano da sole, premi al momento giusto */
{ora:L('Tirate al momento giusto!','Pull at the right moment!'),
 goal:L('Le renne raddoppiano: tocca appena superano la linea bianca.','The reindeer double: tap as soon as they pass the white line.'),
 init:()=>({r:0,n:1,t:.55,fase:'conta',ft:0,ris:[],x:0}),
 GIRI:[[1000,L('Una via: 1.000 bambini','One street: 1,000 children')],[1e6,L('Una città: 1 milione','A city: 1 million')],[BIMBI,L('Il mondo: 2,4 miliardi','The world: 2.4 billion')]],
 step(s,dt,K){const g=LIV[3].GIRI[s.r],need=F.renne(g[0]);s.need=need;
  if(s.fase==='conta'){s.t-=dt;if(s.t<=0){s.t=.55;s.n*=2;SU.tic();if(s.n>need*64){s.fase='tira';s.ft=0;s.ris.push(0);K.scritta(L('Troppo tardi!','Too late!'),CW/2,200,RO);SU.no()}}
   if(K.tap){s.fase='tira';s.ft=0;
    if(s.n<need){s.ris.push(0);SU.no();K.scossa(10);K.scritta(L('Troppo poche!','Not enough!'),CW/2,200,RO)}
    else if(s.n/2<need){s.ris.push(1);SU.si();K.grande(L('Perfetto!','Perfect!'))}
    else{s.ris.push(0);SU.giu();K.scritta(L(`${gr(s.n-need)} renne sprecate`,`${gr(s.n-need)} reindeer wasted`),CW/2,200,'#fff')}}}
  else{s.ft+=dt;if(s.n>=need)s.x+=dt*260;if(s.ft>1.8){s.r++;s.x=0;if(s.r>=3){s.fine=1;return}s.n=1;s.t=.55;s.fase='conta'}}},
 draw(c,s,K){const need=s.need||9,g=LIV[3].GIRI[Math.min(2,s.r)];cieloC(c,K.el,0,'#0b3b33','#0f6b5a');neveC(c,BASE);
  const sx=150+s.x,tira=s.fase==='tira'&&s.n<need;
  c.fillStyle='#c98345';c.beginPath();c.arc(sx-10,BASE-55,26+s.r*22,0,7);c.fill();slittaC(c,sx+(tira?Math.sin(K.el*60)*2:0),BASE-14,.6);
  const vis=Math.min(s.n,10),rx=sx+130;c.strokeStyle=ORO;c.lineWidth=3;c.beginPath();c.moveTo(sx+60,BASE-30);c.lineTo(CW+20,BASE-40);c.stroke();
  for(let i=0;i<vis;i++)disegna(c,LI.renna,rx+i*58+(tira?Math.sin(K.el*40+i)*3:0),BASE-62,58,54);
  if(s.n>10)scritto(c,L(`× ${gr(s.n)} renne · fila lunga ${lungh(s.n*F.lunRenna)}`,`× ${gr(s.n)} reindeer · a line ${lungh(s.n*F.lunRenna)} long`),CW-20,BASE-90,22,'#fff','right');
  scritto(c,g[1],CW/2,92,24,'#fff');
  const top=lg(need*64),px=v=>140+520*clamp(lg(Math.max(1,v))/top,0,1);
  barraC(c,140,118,520,20,(px(s.n)-140)/520,s.n>=need?'#63d471':'#ff8a3d');
  c.fillStyle='#fff';c.fillRect(px(need)-2,110,4,36);scritto(c,L('peso del sacco','weight of the sack'),px(need),160,15,'#fff')},
 hud:s=>`${L('Giro','Round')} ${Math.min(3,s.r+1)}/3 · ★ ${s.ris.reduce((a,b)=>a+b,0)}`,
 esito(s){const p=s.ris.reduce((a,b)=>a+b,0),need=F.renne(BIMBI);
  return{st:p,tit:`${p}/3 ${L('perfetti','perfect')}`,
   msg:L(`Per il sacco di tutto il mondo servono <b>${grd(need)} renne</b>: in fila sono lunghe ${lungh(need*F.lunRenna)}, quasi il giro della Terra. Raddoppiando, un numero cresce piano e poi esplode: bastano 25 raddoppi per passare da 1 a 18 milioni.`,
    `For the whole world’s sack you need <b>${gr(need)} reindeer</b>: in a line they stretch ${lungh(need*F.lunRenna)}, almost around the Earth. Doubling, a number grows slowly and then explodes: 25 doublings take you from 1 to 18 million.`)}}},

/* 5 le renne volano? portanza: serve velocità al quadrato per ogni chilo */
{ora:L('Prendi la rincorsa!','Take a run-up!'),
 goal:L('Tieni premuto per correre, lascia dopo la linea verde.','Hold to run, let go past the green line.'),
 CHI:[[L('Passero','Sparrow'),.03,.01,12,8,6,'#a8683a',.5],[L('Otarda','Great bustard'),21,1.2,20,6,40,'#c9a46a',1],[L('Renna con le ali','Reindeer with wings'),130,1.2,22,7,80,BR,1]],
 init:()=>({r:0,x:0,v:0,y:0,fase:'attesa',ft:0,ris:[],pf:0}),
 step(s,dt,K){const a=LIV[4].CHI[s.r],vt=Math.sqrt(2*a[1]*F.g/(1.2*a[2]*1.2));s.vt=vt;
  if(s.fase==='attesa'&&K.tap)s.fase='corsa';
  if(s.fase==='corsa'){if(K.down){s.v=Math.min(a[3],s.v+a[4]*dt);if(s.v>=a[3]&&!s.capo){s.capo=1;K.scritta(L(`Più veloce non corre: ${nf(a[3]*3.6)} km/h`,`It can’t run faster: ${nf(a[3]*3.6)} km/h`),CW/2,250,'#fff',20,2)}}else s.v=Math.max(0,s.v-4*dt);
   s.x+=s.v*dt;if(K.rel&&s.v>0){s.fase=s.v>=vt?'vola':'cade';s.ft=0;
    if(s.v>=vt){SU.su();const pf=s.v<=vt*1.3;s.ris.push(1);if(pf)s.pf++;K.grande(pf?L('Decollo perfetto!','Perfect take-off!'):L('Vola!','It flies!'))}
    else{SU.no();s.ris.push(0);K.scritta(L('Troppo piano!','Too slow!'),CW/2,220,RO)}}
   if(s.x>=a[5]){s.fase='cade';s.ft=0;s.ris.push(0);SU.splat();K.scossa(12);K.scritta(L('Fine della pista!','End of the runway!'),CW/2,220,RO)}}
  if(s.fase==='vola'){s.ft+=dt;s.y+=dt*(60+s.ft*120);s.x+=s.v*dt}
  if(s.fase==='cade'){s.ft+=dt;s.y=Math.max(0,s.y-dt*40);s.x+=s.v*dt*.3}
  if((s.fase==='vola'||s.fase==='cade')&&s.ft>1.8){s.r++;if(s.r>=3){s.fine=1;return}Object.assign(s,{x:0,v:0,y:0,fase:'attesa',ft:0,capo:0})}},
 draw(c,s,K){const a=LIV[4].CHI[Math.min(2,s.r)],k=480/a[5],vt=s.vt||1,ox=180-s.x*k;
  const g=c.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#1f6fae');g.addColorStop(1,'#8fd0f5');c.fillStyle=g;c.fillRect(-30,-30,CW+60,CH+60);
  neveC(c,BASE);for(let m=0;m<=a[5];m+=a[5]/8){c.fillStyle='#d9e6f5';c.fillRect(ox+m*k-2,BASE+6,4,14)}
  c.fillStyle='#fff';c.beginPath();c.ellipse(ox+a[5]*k+40,BASE-10,50,40,0,0,7);c.fill();c.fillStyle='#d9e6f5';c.fillRect(ox+a[5]*k,BASE-4,6,30);
  const x=180,y=BASE-26-s.y,fl=Math.sin(K.el*(s.fase==='vola'?18:8))*.6,sc=a[7];
  if(s.r<2){c.fillStyle=a[6];c.beginPath();c.ellipse(x,y,34*sc,22*sc,0,0,7);c.fill();c.beginPath();c.arc(x+32*sc,y-14*sc,13*sc,0,7);c.fill();c.fillStyle=ORO;c.beginPath();c.moveTo(x+44*sc,y-16*sc);c.lineTo(x+58*sc,y-12*sc);c.lineTo(x+44*sc,y-8*sc);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(x+36*sc,y-17*sc,3.5*sc,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(x+37*sc,y-17*sc,2*sc,0,7);c.fill()}
  else disegna(c,LI.renna,x-58,y-58,116,108);
  const wl=s.r<2?46*sc:56;c.save();c.translate(x-2,y-8);c.rotate(-.35-fl*.6);c.fillStyle='#ffffffe8';c.beginPath();c.ellipse(-wl*.35,-wl*.18,wl*.55,wl*.2,-.3,0,7);c.fill();c.restore();
  scritto(c,a[0],CW/2,92,28,'#fff');
  const mx=Math.max(vt*1.4,a[3]*1.1),px=v=>140+520*Math.min(1,v/mx);barraC(c,140,118,520,20,s.v/mx,s.v>=vt?'#63d471':'#ff8a3d');
  c.fillStyle='#63d471';c.fillRect(px(vt)-2,108,5,40);scritto(c,L(`decollo ${nf(vt*3.6)} km/h`,`take-off ${nf(vt*3.6)} km/h`),Math.min(px(vt),640),164,15,'#fff');
  scritto(c,`${nf(s.v*3.6)} km/h`,140,164,18,'#fff','left');
  if(s.fase==='attesa')scritto(c,L('Tieni premuto per correre','Hold to run'),CW/2,240,26,ORO)},
 hud:s=>`${L('Animale','Animal')} ${Math.min(3,s.r+1)}/3`,
 esito(s){const ok=s.ris.reduce((a,b)=>a+b,0),vS=Math.sqrt(2*BIMBI*F.g/(1.2*1.2*1.2));
  return{st:Math.min(3,ok+(ok===2&&s.pf===2?1:0)),tit:`${ok} ${L('decolli','take-offs')}`,
   msg:L(`Per volare serve velocità: con ali uguali, un animale <b>due volte più pesante</b> deve correre <b>1,4 volte più forte</b>. Una renna con le ali dell’otarda dovrebbe correre a ${nf(Math.sqrt(2*130*F.g/1.728)*3.6)} km/h, il doppio di quanto corre. E la slitta con tutti i regali? A <b>${gr(vS/1000)} km al secondo</b>. ${ok===2&&s.pf<2?'Per la terza stella: decolla appena dopo la linea verde.':''}`,
    `Flying takes speed: with the same wings, an animal <b>twice as heavy</b> must run <b>1.4 times faster</b>. A reindeer with a bustard’s wings would have to run at ${nf(Math.sqrt(2*130*F.g/1.728)*3.6)} km/h, twice what it can. And the sleigh with all the gifts? At <b>${gr(vS/1000)} km a second</b>. ${ok===2&&s.pf<2?'For the third star: take off just past the green line.':''}`)}}},

/* 6 quanto veloce: i muri del suono, del calore e della fuga */
{ora:L('Più veloce!','Faster!'),dur:30,
 goal:L('Tieni premuto per accelerare. Resta fra 8 e 11,2 km/s per 4 secondi!','Hold to speed up. Stay between 8 and 11.2 km/s for 4 seconds!'),
 init:()=>{const h=[];for(let x=300;x<CW+200;x+=200+rnd(120))h.push(nuovaCasa(x));return{h,lv:1.3,heat:0,bt:0,m:[0,0,0],esc:0,top:20}},
 step(s,dt,K){if(s.esc){s.esc+=dt;if(s.esc>2.2)s.fine='fuga';return}
  s.lv=clamp(s.lv+(K.down?.55:-.35)*dt,1,4.5);const v=Math.pow(10,s.lv);s.v=v;s.top=Math.max(s.top,v);
  if(v>F.suono&&!s.m[0]){s.m[0]=1;SU.boom();K.scossa(16);K.grande(L('Muro del suono!','Sound barrier!'));s.ring=1}
  if(v>F.suono)s.h.forEach(h=>h.aw=1);
  if(v>=8000){if(!s.m[1]){s.m[1]=1;K.grande(L('Stella cadente!','Shooting star!'))}s.heat+=dt*Math.pow(v/8000,3)*.12;s.bt+=dt;K.sprizza(150,190+Math.random()*20,'#ff8a3d',1,120)}
  else s.heat=Math.max(0,s.heat-dt*.25);
  if(s.bt>=4&&!s.m[2]){s.m[2]=1;SU.campanelli();K.grande(L('Tenuta perfetta!','Perfect hold!'))}
  if(v>=11200){s.esc=.001;SU.su();K.grande(L('Nello spazio!','Into space!'))}
  if(s.heat>=1){s.fine='brucia';SU.splat();K.scossa(20);K.sprizza(200,200,'#ff8a3d',30)}
  if(s.ring)s.ring+=dt*700;if(s.ring>900)s.ring=0;
  const px=60+(s.lv-1)*140;s.h.forEach(h=>h.x-=px*dt);s.h=s.h.filter(h=>h.x>-90);const lx=s.h[s.h.length-1].x;if(lx<CW+80)s.h.push(nuovaCasa(lx+190+rnd(140)))},
 draw(c,s,K){const up=s.esc?Math.min(1,s.esc/1.5):0;cieloC(c,K.el,60+(s.lv-1)*140,up?'#05061a':'#0d1438');
  c.save();c.translate(0,up*300);s.h.forEach(h=>casaC(c,h));neveC(c);c.restore();
  const sy=200-up*260;if(s.heat>.02){const hg=c.createRadialGradient(200,sy,10,200,sy,110);hg.addColorStop(0,`rgba(255,140,40,${Math.min(1,s.heat)*.9})`);hg.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=hg;c.beginPath();c.arc(200,sy,110,0,7);c.fill()}
  slittaC(c,200,sy,.7,s.fine==='brucia');
  if(s.ring){c.strokeStyle=`rgba(255,255,255,${1-s.ring/900})`;c.lineWidth=5;c.beginPath();c.arc(200,sy,s.ring,0,7);c.stroke()}
  const v=Math.pow(10,s.lv),nome=v<40?L('renna al trotto','trotting reindeer'):v<120?L('come un’auto da corsa','like a racing car'):v<F.suono?L('come un aereo','like a plane'):v<2500?L('più del suono','faster than sound'):v<8000?L('come un razzo','like a rocket'):L('come una meteora','like a meteor');
  scritto(c,`${nf(v)} m/s`,CW/2,96,40,ORO);scritto(c,nome,CW/2,132,20,'#fff');
  c.fillStyle='#0d1438c0';c.beginPath();c.roundRect(110,346,580,84,16);c.fill();const px=x=>140+520*clamp((lg(x)-1)/(lg(3.03e6)-1),0,1);barraC(c,140,380,520,14,(px(v)-140)/520,s.heat>.6?RO:ORO,'#00000050');
  [[F.suono,L('suono','sound')],[8000,L('calore','heat')],[11200,L('fuga','escape')],[3.03e6,L('Babbo','Santa')]].forEach(([x,t],i)=>{c.fillStyle='#fff';c.fillRect(px(x)-1.5,372,3,30);scritto(c,t,px(x),i%2?362:414,14,'#fff')});
  if(s.lv>3.85){barraC(c,560,80,200,14,s.heat,RO,'#00000080');scritto(c,L('calore','heat'),550,87,15,'#fff','right')}},
 hud:s=>`★ ${s.m.reduce((a,b)=>a+b,0)} · ${L('fra 8 e 11,2 km/s','between 8 and 11.2 km/s')}: ${nf(Math.min(4,s.bt),1)}/4 s`,
 esito(s){const st=s.m.reduce((a,b)=>a+b,0);
  return{st,tit:s.fine==='fuga'?L('Nello spazio!','Into space!'):s.fine==='brucia'?L('Bruciato!','Burnt up!'):`${nf(s.top)} m/s`,
   msg:(s.fine==='fuga'?L('Sopra 11,2 km al secondo la Terra non ti tiene più: sei scappato nello spazio. ','Above 11.2 km a second the Earth can’t hold you: you flew off into space. '):s.fine==='brucia'?L('L’aria che sfrega a quella velocità scalda la slitta come una stella cadente: bruciata. ','At that speed the rubbing air heats the sleigh like a shooting star: burnt up. '):'')
    +L(`A 343 m/s si rompe il muro del suono e il boom sveglia tutti. Sopra 8 km/s l’aria fa bruciare le meteore. Sopra 11,2 km/s si scappa dalla Terra. E Babbo dovrebbe andare a <b>3.000 km al secondo</b>: ${nf(3.03e6/11200)} volte la velocità di fuga.`,
     `At 343 m/s you break the sound barrier and the boom wakes everyone. Above 8 km/s the air burns up meteors. Above 11.2 km/s you escape from the Earth. And Santa would have to go <b>3,000 km a second</b>: ${nf(3.03e6/11200)} times escape speed.`)}}},

/* 7 le frenate: tieni premuto per frenare; sopra 9 g Babbo sviene */
{ora:L('Fermati sul camino!','Stop on the chimney!'),
 goal:L('Tieni premuto per frenare sul camino. Sopra 9 g Babbo sviene!','Hold to brake on the chimney. Above 9 g Santa passes out!'),
 V0:[40,120,300],
 init:()=>({r:0,x:0,v:40,ht:0,gc:0,bo:0,fase:'vola',ft:0,ris:[]}),
 step(s,dt,K){const v0=LIV[6].V0[s.r],D=v0*v0/(2*3.5*F.g),tol=Math.max(1.5,D*.04);s.D=D;s.tol=tol;
  if(s.fase==='vola'){if(K.down){s.ht+=dt;s.gc=Math.min(14,1+s.ht*12);if(K.tap)SU.frenata()}else{s.ht=0;s.gc=0}
   s.v=Math.max(0,s.v-s.gc*F.g*dt);if(s.v<.4)s.v=0;s.x+=s.v*dt;
   s.bo=s.gc>9?s.bo+dt:Math.max(0,s.bo-dt*1.5);
   const fin=t=>{s.fase='esito';s.ft=0;s.ris.push(t)};
   if(s.bo>.7){fin(0);SU.splat();K.scossa(14);K.scritta(L(`${nf(s.gc)} g: Babbo è svenuto!`,`${nf(s.gc)} g: Santa passed out!`),CW/2,190,RO,26,1.6)}
   else if(s.x>D+tol){fin(0);SU.no();K.scritta(L('Lungo! Hai superato il camino','Too far! You passed the chimney'),CW/2,190,RO,24,1.6)}
   else if(s.v<=0){const e=s.x-D;if(Math.abs(e)<=tol){fin(1);SU.si();K.grande(L('Sul camino!','On the chimney!'))}else{fin(0);SU.no();K.scritta(L(`Corto di ${nf(-e,1)} m`,`${nf(-e,1)} m short`),CW/2,190,'#fff',24,1.6)}}}
  else{s.ft+=dt;s.gc=0;s.bo=Math.max(0,s.bo-dt);if(s.ft>1.8){s.r++;if(s.r>=3){s.fine=1;return}Object.assign(s,{x:0,v:LIV[6].V0[s.r],ht:0,gc:0,fase:'vola'})}}},
 draw(c,s,K){const D=s.D||1,k=520/D,cx=200+(D-s.x)*k;cieloC(c,K.el,s.v*k*.4,'#2a1a5e','#4a2a9e');
  const h={x:cx-26*1.4,col:2,s:1.4,aw:0};for(let i=-3;i<4;i++)if(i)casaC(c,{x:h.x+i*260,col:(i+6)%6,s:1.3,aw:0});
  casaC(c,h);neveC(c);c.fillStyle=ORO;c.beginPath();c.moveTo(cx-14,BASE-150);c.lineTo(cx+14,BASE-150);c.lineTo(cx,BASE-128);c.fill();scritto(c,L('qui','here'),cx,BASE-166,16,ORO);
  slittaC(c,200,BASE-150,.6,s.bo>.7&&s.fase==='esito');
  if(s.gc>6){c.fillStyle=`rgba(20,20,30,${clamp((s.gc-6)/6,0,.75)})`;c.fillRect(-30,-30,CW+60,CH+60)}
  barraC(c,140,118,520,20,s.gc/14,s.gc>9?RO:s.gc>5?'#ff8a3d':'#63d471');const g9=140+520*9/14;c.fillStyle='#fff';c.fillRect(g9-2,110,4,36);scritto(c,L('9 g: pilota','9 g: pilot'),g9,160,15,'#fff');
  scritto(c,`${nf(s.gc,1)} g`,140,160,18,'#fff','left');
  scritto(c,`${nf(s.v)} m/s · ${L('camino a','chimney in')} ${nf(Math.max(0,D-s.x))} m`,CW/2,92,24,'#fff')},
 hud:s=>`${L('Tetto','Roof')} ${Math.min(3,s.r+1)}/3 · ★ ${s.ris.reduce((a,b)=>a+b,0)}`,
 esito(s){const p=s.ris.reduce((a,b)=>a+b,0),d9=V100*V100/(2*9*F.g),GG=V100*V100/(2*50)/F.g;
  return{st:p,tit:`${p}/3 ${L('tetti','roofs')}`,
   msg:L(`Per fermarsi serve spazio: a velocità doppia, lo spazio di frenata diventa <b>4 volte</b>. Babbo va a 3.000 km al secondo: anche frenando a 9 g si fermerebbe dopo <b>${grd(d9/1000)} km</b>. Per fermarsi sul camino gli servirebbero <b>${gr(GG)} g</b>.`,
    `Stopping takes room: at double speed, the braking distance becomes <b>4 times</b> longer. Santa is doing 3,000 km a second: even braking at 9 g he would stop after <b>${gr(d9/1000)} km</b>. To stop on the chimney he would need <b>${gr(GG)} g</b>.`)}}},

/* 8 la luce: carica e spingi; più vai veloce, meno serve spingere. La luce ti supera sempre */
{ora:L('Insegui la luce!','Chase the light!'),dur:22,
 goal:L('Tieni premuto per caricare, lascia quando la barra è nel verde.','Hold to charge, let go when the bar is in the green.'),
 init:()=>({phi:0,ch:0,raggi:[],rt:0}),
 step(s,dt,K){if(K.down)s.ch+=dt/.8;
  if(K.rel||s.ch>1.35){const ch=s.ch;s.ch=0;if(ch>=.8&&ch<=1.08){s.phi+=.17;SU.si();K.sprizza(150,225,'#8fe7ff',14,180)}else if(ch>1.08){SU.no();K.scossa(8);K.scritta(L('Troppo!','Too much!'),200,170,RO)}else if(ch>.1){s.phi+=.04*ch;SU.tic()}}
  const b=Math.tanh(s.phi);[.5,.9,.99].forEach((t,i)=>{if(b>=t&&!s['m'+i]){s['m'+i]=1;K.grande(`${t*100}%!`);SU.campanelli()}});
  s.rt-=dt;if(s.rt<=0){s.rt=1.4;s.raggi.push(-40)}s.raggi=s.raggi.map(x=>x+dt*700).filter(x=>x<CW+60)},
 draw(c,s,K){const b=Math.tanh(s.phi),gm=Math.cosh(s.phi);c.fillStyle='#05061a';c.fillRect(-30,-30,CW+60,CH+60);
  STELLE.forEach(([x,y,r],i)=>{const xx=((x-K.el*(40+b*2400))%CW+CW)%CW;c.strokeStyle='#ffffffb0';c.lineWidth=r;c.beginPath();c.moveTo(xx,y+100);c.lineTo(xx+2+b*90,y+100);c.stroke()});
  s.raggi.forEach(x=>{const g=c.createLinearGradient(x-60,0,x,0);g.addColorStop(0,'rgba(255,220,80,0)');g.addColorStop(1,'rgba(255,230,120,.9)');c.fillStyle=g;c.fillRect(x-60,150,60,150)});
  const gl=c.createRadialGradient(170,225,10,170,225,40+gm*12);gl.addColorStop(0,'rgba(140,230,255,.55)');gl.addColorStop(1,'rgba(140,230,255,0)');c.fillStyle=gl;c.beginPath();c.arc(170,225,40+gm*12,0,7);c.fill();
  slittaC(c,170,240,.65);
  scritto(c,`${nf(Math.min(b*100,99.9),b>.9?1:0)}% ${L('della luce','of light speed')}`,CW/2,92,36,ORO);
  scritto(c,L(`massa × ${nf(gm,2)} · orologio di Babbo × ${nf(1/gm,2)}`,`mass × ${nf(gm,2)} · Santa’s clock × ${nf(1/gm,2)}`),CW/2,128,19,'#fff');
  scritto(c,L('la luce ti supera sempre a 300.000 km/s','light always passes you at 300,000 km/s'),CW/2,330,17,'#ffe27a');
  barraC(c,250,385,300,18,s.ch/1.35,s.ch>1.08?RO:s.ch>=.8?'#63d471':'#8fe7ff','#ffffff25');c.strokeStyle='#63d471';c.lineWidth=2;c.strokeRect(250+300*.8/1.35,381,300*.28/1.35,26)},
 hud:s=>`★ ${['m0','m1','m2'].filter(k=>s[k]).length}`,
 esito(s){const b=Math.tanh(s.phi),st=['m0','m1','m2'].filter(k=>s[k]).length;
  return{st,tit:`${nf(Math.min(b*100,99.9),1)}% ${L('della luce','of light')}`,
   msg:L(`Sei arrivato al <b>${nf(Math.min(b*100,99.9),1)}%</b> della velocità della luce. Più ti avvicini, meno serve spingere: la massa cresce e il tempo di Babbo rallenta. Raggiungere la luce non si può: 299.792 km al secondo è il limite di tutto (Einstein, 1905). Babbo deve andare all’1%: lì la massa cresce poco, ma è già ${nf(3.03e6/11200)} volte la velocità di fuga.`,
    `You reached <b>${nf(Math.min(b*100,99.9),1)}%</b> of the speed of light. The closer you get, the less pushing helps: the mass grows and Santa’s time slows down. Reaching light speed is impossible: 299,792 km a second is the limit of everything (Einstein, 1905). Santa must go at 1%: there the mass barely grows, but it is already ${nf(3.03e6/11200)} times escape speed.`)}}},

/* 9 il camino: stringi Babbo; l'acqua non si schiaccia, quindi si allunga */
{ora:L('Infila Babbo!','Squeeze Santa in!'),dur:30,
 goal:L('Tieni premuto per stringere Babbo: più stretto del camino!','Hold to squeeze Santa: thinner than the chimney!'),
 init:()=>({w:50,ca:[{x:CW+40,cw:40}],next:1.4,p:0,giu:0}),
 step(s,dt,K){const BX=300,v=250;s.w=clamp(s.w+(K.down?-48:36)*dt,12,50);s.giu=Math.max(0,s.giu-dt);
  s.next-=dt;if(s.next<=0){s.next=1.3+Math.random()*.4;s.ca.push({x:CW+40,cw:[20,25,30,35,40,45][rnd(6)]})}
  s.ca.forEach(o=>{o.x-=v*dt;if(!o.f&&o.x<=BX){o.f=1;if(s.w<=o.cw){const pf=s.w>=o.cw*.8;s.p+=pf?2:1;s.giu=.5;SU.si();K.sprizza(BX,BASE-70,'#3a3a4a',14);K.scritta(pf?L('Perfetto! +2','Perfect! +2'):'+1',BX,BASE-170,pf?ORO:'#fff')}
   else{SU.no();K.scossa(10);K.scritta(L(`Incastrato! ${nf(s.w)} cm`,`Stuck! ${nf(s.w)} cm`),BX,BASE-170,RO)}}});s.ca=s.ca.filter(o=>o.x>-60)},
 draw(c,s,K){cieloC(c,K.el,250,'#3a1414','#8c3b2e',0);const top=BASE-40;c.fillStyle='#7a3b55';c.fillRect(-30,top,CW+60,CH);c.fillStyle='#fff';c.fillRect(-30,top-6,CW+60,10);
  s.ca.forEach(o=>{const w=o.cw*2.4;c.fillStyle='#c2463e';c.fillRect(o.x-w/2-8,top-50,w+16,50);c.fillStyle='#1a1020';c.fillRect(o.x-w/2,top-50,w,10);c.fillStyle='#fff';c.fillRect(o.x-w/2-12,top-58,w+24,8);scritto(c,`${o.cw} cm`,o.x,top+26,16,'#fff')});
  const sx=s.w/50,sy=Math.pow(50/s.w,2),bw=104*sx,bh=Math.min(150*sy,420),y=top-58-bh+(s.giu?s.giu*0:0);
  c.save();if(s.giu){c.globalAlpha=Math.min(1,s.giu*2+.2)}disegna(c,LI.babbo,300-bw/2,y,bw,bh);c.restore();
  scritto(c,L(`largo ${nf(s.w)} cm · alto ${nf(1.7*sy,1)} m`,`${nf(s.w)} cm wide · ${nf(1.7*sy,1)} m tall`),CW-20,92,22,ORO,'right')},
 hud:s=>`🎅 ${s.p}`,
 esito(s){return{st:ST(s.p,10,20,30),tit:`${s.p} ${L('punti','points')}`,
  msg:L('Babbo è largo 50 cm, il camino 20. Il corpo è quasi tutto acqua, e l’acqua non si schiaccia: se lo stringi, si allunga. Per passare in 20 cm Babbo diventa <b>alto 10,6 metri</b>, come una casa di tre piani. E poi deve risalire in un decimillesimo di secondo.',
   'Santa is 50 cm wide, the chimney 20. The body is mostly water, and water can’t be squashed: squeeze him and he gets longer. To fit through 20 cm Santa becomes <b>10.6 metres tall</b>, like a three-storey house. And then he has to climb back up in a ten-thousandth of a second.')}}},

/* 10 latte e biscotti: l'energia che serve è enorme */
{ora:L('A tutta merenda!','Snack attack!'),dur:30,
 goal:L('Tieni premuto per aprire la bocca. Il carbone no!','Hold to open wide. Not the coal!'),
 init:()=>({o:[],next:.5,n:0,cb:0}),
 step(s,dt,K){const MX=228,v=260+K.el*6;s.next-=dt;if(s.next<=0){s.next=Math.max(.42,.9-K.el*.015);s.o.push({x:CW+30,y:150+Math.random()*120,cb:Math.random()<.27})}
  s.o.forEach(o=>{const y0=o.y;o.x-=v*dt;o.y+=(232-o.y)*dt*1.6;if(!o.f&&o.x<=MX){o.f=1;
   if(K.down){o.via=1;if(o.cb){s.n=Math.max(0,s.n-2);SU.no();K.scossa(10);K.scritta(L('Bleah! −2','Yuck! −2'),MX,150,RO)}else{s.n++;SU.morso();K.sprizza(MX,232,'#d9944a',8,120)}}
   else if(o.cb)K.scritta(L('Schivato!','Dodged!'),MX,150,'#fff')}});s.o=s.o.filter(o=>!o.via&&o.x>-30)},
 draw(c,s,K){const g=c.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#5a1a3e');g.addColorStop(1,'#e0558f');c.fillStyle=g;c.fillRect(-30,-30,CW+60,CH+60);
  disegna(c,K.down?LI.bocca:LI.babbo,120,110,190,256);
  s.o.forEach(o=>{if(o.cb){c.fillStyle='#2a2a33';c.beginPath();c.arc(o.x,o.y,15,0,7);c.fill();c.fillStyle='#4a4a58';c.beginPath();c.arc(o.x-4,o.y-4,5,0,7);c.fill()}
   else{c.fillStyle='#d9944a';c.beginPath();c.arc(o.x,o.y,16,0,7);c.fill();c.fillStyle='#6b3a1e';[[-5,-4],[5,2],[-1,7]].forEach(([a,b])=>{c.beginPath();c.arc(o.x+a,o.y+b,2.6,0,7);c.fill()})}});
  const per=F.cinetica(F.babbo,V100)/(150*F.kcal);barraC(c,380,390,380,16,s.n/per*1e6,ORO,'#00000040');
  scritto(c,L(`energia per ripartire da UNA casa: ${nf(s.n/per*100,7)}%`,`energy to set off from ONE home: ${nf(s.n/per*100,7)}%`),570,370,16,'#fff')},
 hud:s=>`🍪 ${s.n}`,
 esito(s){const per=F.cinetica(F.babbo,V100)/(150*F.kcal);
  return{st:ST(s.n,12,22,32),tit:`${s.n} ${L('biscotti','cookies')}`,
   msg:L(`Hai mangiato ${s.n} biscotti: ${nf(s.n*150)} calorie. Per ripartire da una sola casa a 3.000 km al secondo Babbo ha bisogno dell’energia di <b>${grd(per)} biscotti</b>. Con sacco e renne, in tutta la notte, l’energia di <b>${grd(ENE.tutto/ENE.hiro)} bombe atomiche</b>. Energia del movimento = ½ × massa × velocità².`,
    `You ate ${s.n} cookies: ${nf(s.n*150)} calories. To set off from a single home at 3,000 km a second Santa needs the energy of <b>${gr(per)} cookies</b>. With sack and reindeer, all night long, the energy of <b>${gr(ENE.tutto/ENE.hiro)} atomic bombs</b>. Energy of motion = ½ × mass × speed².`)}}}];

/* ---------- il perché, a cartone animato: ogni tappa è una fila di scene (t titolo, s sottotitolo, f disegno) ---------- */
const ease=x=>1-Math.pow(1-clamp(x,0,1),3),back=x=>{x=clamp(x,0,1)-1;return 1+2.7*x*x*x+1.7*x*x};
const cresce=(v,p)=>p>=1?v:v<100?v*p:Math.pow(10,lg(v)*p);/* i numeri grandi crescono a salti di zeri */
const pillola=(c,t,x,y,sz,col=ORO)=>{c.font=`800 ${sz}px ${FONT}`;const w=c.measureText(t).width+sz*1.2;c.fillStyle='#0d1438d0';c.beginPath();c.roundRect(x-w/2,y-sz*.8,w,sz*1.6,sz*.8);c.fill();scritto(c,t,x,y,sz,col)};
const righe=(c,t,x,y,w,sz,col)=>{c.font=`800 ${sz}px ${FONT}`;const r=[''];t.split(' ').forEach(p=>{const n=(r[r.length-1]+' '+p).trim();if(c.measureText(n).width>w)r.push(p);else r[r.length-1]=n});r.forEach((l,i)=>scritto(c,l,x,y+(i-(r.length-1)/2)*sz*1.25,sz,col))};
const globo=(c,x,y,r,rot=0,buio=0)=>{c.fillStyle='#2f7fd0';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle='#4cbf6a';
 [[0,-.35,.38],[.7,.15,.42],[1.3,-.45,.26],[2,.35,.33],[2.5,-.1,.3]].forEach(([a,b,s])=>{const xx=x+(((a+rot)%2.8+2.8)%2.8-1.4)*r*1.2;c.beginPath();c.ellipse(xx,y+b*r,s*r,s*r*.7,0,0,7);c.fill()});
 if(buio){c.fillStyle='#0d1438aa';c.fillRect(x,y-r,r,2*r)}c.restore()};
const arco=(c,x,y,r,fr,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.arc(x,y,r,-Math.PI/2,-Math.PI/2+fr*2*Math.PI);c.stroke();c.lineCap='butt'};
const orologio=(c,x,y,r,a)=>{c.fillStyle='#fff';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle=INK;for(let i=0;i<12;i++){const q=i*Math.PI/6;c.beginPath();c.arc(x+Math.cos(q)*r*.82,y+Math.sin(q)*r*.82,i%3?2.5:5,0,7);c.fill()}
 c.strokeStyle=RO;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(a)*r*.7,y-Math.cos(a)*r*.7);c.stroke();c.lineCap='butt';c.fillStyle=INK;c.beginPath();c.arc(x,y,7,0,7);c.fill()};
const occhio=(c,x,y,ap)=>{c.save();c.beginPath();c.ellipse(x,y,120,72,0,0,7);c.clip();c.fillStyle='#fff';c.fillRect(x-120,y-72,240,144);c.fillStyle='#2f7fd0';c.beginPath();c.arc(x,y,40,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(x,y,18,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+10,y-10,7,0,7);c.fill();
 c.fillStyle=PE;c.fillRect(x-120,y-72,240,144*(1-ap));c.fillStyle=INK;c.fillRect(x-120,y-75+144*(1-ap),240,6);c.restore();c.strokeStyle='#fff';c.lineWidth=6;c.beginPath();c.ellipse(x,y,120,72,0,0,7);c.stroke()};
const eiffel=(c,x,y,h,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y-h);c.lineTo(x+h*.32,y);c.lineTo(x+h*.16,y);c.lineTo(x,y-h*.3);c.lineTo(x-h*.16,y);c.lineTo(x-h*.32,y);c.fill()};
const cubo=(c,x,y,s)=>{const d=s*.35;c.fillStyle=RO;c.fillRect(x-s/2,y-s,s,s);c.fillStyle='#ff6b74';c.beginPath();c.moveTo(x-s/2,y-s);c.lineTo(x-s/2+d,y-s-d);c.lineTo(x+s/2+d,y-s-d);c.lineTo(x+s/2,y-s);c.fill();c.fillStyle=RO2;c.beginPath();c.moveTo(x+s/2,y-s);c.lineTo(x+s/2+d,y-s-d);c.lineTo(x+s/2+d,y-d);c.lineTo(x+s/2,y);c.fill()};
const freccia=(c,x1,y,x2,col,w=5)=>{const s=Math.sign(x2-x1);c.strokeStyle=c.fillStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y);c.lineTo(x2-s*12,y);c.stroke();c.beginPath();c.moveTo(x2,y);c.lineTo(x2-s*16,y-10);c.lineTo(x2-s*16,y+10);c.fill()};
const carrello=(c,x,y)=>{c.fillStyle='#4cc4f0';c.beginPath();c.roundRect(x,y-34,110,34,8);c.fill();c.fillStyle=INK;[x+22,x+88].forEach(q=>{c.beginPath();c.arc(q,y,11,0,7);c.fill()})};
const omino=(c,x,y)=>{c.fillStyle=VE;c.beginPath();c.roundRect(x-12,y-6,24,34,8);c.fill();c.fillStyle=PE;c.beginPath();c.arc(x,y-20,14,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(x+5,y-22,2.5,0,7);c.fill()};
const camino=(c,x,y,w)=>{c.fillStyle='#c2463e';c.fillRect(x-w/2-22,y,w+44,CH-y);c.fillStyle='#1a1020';c.fillRect(x-w/2,y,w,CH-y);c.fillStyle='#fff';c.fillRect(x-w/2-28,y-8,w+56,10)};
const misura=(c,x1,x2,y,t,col='#fff')=>{c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(x1,y-8);c.lineTo(x1,y+8);c.moveTo(x1,y);c.lineTo(x2,y);c.moveTo(x2,y-8);c.lineTo(x2,y+8);c.stroke();scritto(c,t,(x1+x2)/2,y+22,18,col)};
const biscotto=(c,x,y,r)=>{c.fillStyle='#d9944a';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#6b3a1e';[[-.3,-.25],[.3,.12],[-.06,.42]].forEach(([a,b])=>{c.beginPath();c.arc(x+a*r,y+b*r,r*.16,0,7);c.fill()})};
const lampo=(c,x,y,r)=>{c.fillStyle=ORO;c.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x,y,r*.28,0,7);c.fill()};
/* barre a confronto, una dopo l'altra; log per numeri lontanissimi */
const barre=(c,e,it,log)=>{const n=it.length,h=Math.min(64,270/n),y0=135+(270-h*n)/2,vs=it.map(x=>x[1]),lo=log?lg(Math.min(...vs))-.6:0,hi=log?lg(Math.max(...vs)):Math.max(...vs);
 it.forEach(([t,v,col,tx],i)=>{const a=ease((e-.3-i*.55)/.8),y=y0+i*h+h/2,f=log?(lg(v)-lo)/(hi-lo):v/hi,w=Math.max(6,480*f*a);
  scritto(c,t,220,y,19,'#fff','right');c.fillStyle=col;c.beginPath();c.roundRect(235,y-h*.32,w,h*.64,10);c.fill();
  if(a>.9)f>.6?scritto(c,tx,235+w-12,y,18,INK,'right',0):scritto(c,tx,235+w+10,y,18,col,'left')});if(log)scritto(c,L('scala a salti: ogni tacca è ×10','stepped scale: each notch is ×10'),715,412,14,'#ffffffa0','right');if(log)for(let q=Math.ceil(lo);q<=hi;q++){c.fillStyle='#ffffff50';c.fillRect(235+480*(q-lo)/(hi-lo),398,2,6)}};
const barX=f=>235+480*f;
const GG=V100*V100/(2*50)/F.g,PER=F.cinetica(F.babbo,V100)/(150*F.kcal),NRENNE=F.renne(BIMBI),REGALI=[RO,'#4cc4f0','#63d471','#ff7ab8'];

const CART=[
/* 1 la lista */
[{t:L('2,4 miliardi di bambini','2.4 billion children'),s:L('tutti sulla lista di Babbo','all on Santa’s list'),
  f(c,p,e){c.globalAlpha=.5;for(let i=0;i<28;i++)scritto(c,NOMI[i%NOMI.length],40+(i*97)%720,120+((e*60+i*53)%300),18,'#fff');c.globalAlpha=1;pillola(c,gr(cresce(BIMBI,p)),CW/2,270,64)}},
 {t:L('Una lista lunga 24.000 km','A list 24,000 km long'),s:L('più di metà del giro della Terra','more than half way round the Earth'),
  f(c,p,e){globo(c,CW/2,270,100,e*.15);arco(c,CW/2,270,126,.6*p,'#fff6df',18);c.setLineDash([4,8]);arco(c,CW/2,270,126,.6*p,'#16204f90',4);c.setLineDash([]);pillola(c,`${nf(24000*p)} km`,CW/2,270,28)}},
 {t:L('Un nome al secondo: 76 anni!','One name a second: 76 years!'),s:L('e Babbo ha una notte sola','and Santa has one night'),
  f(c,p,e){disegna(c,LI.babbo,150,140+Math.sin(e*3)*4,170,230);orologio(c,540,250,90,e*14);pillola(c,`${nf(Math.min(76,e*22))} ${L('anni','years')}`,540,380,32)}},
 {t:L('Mille × mille = un milione','A thousand × a thousand = a million'),s:L('e mille milioni fanno un miliardo','and a thousand millions make a billion'),
  f(c,p,e){const k=Math.min(2,Math.floor(e/2.4)),q=e-k*2.4,col=['#fff',ORO,'#63d471'],W=40,cw=10,x0=CW/2-W*cw/2,y0=125;
   const n=k?1+999*clamp((q-.7)/1.2,0,1):1000*clamp(q/1.4,0,1);c.fillStyle=col[k];
   for(let i=0;i<n;i++){const x=x0+(i%W)*cw,y=y0+Math.floor(i/W)*cw;if(k)c.fillRect(x+1,y+1,cw-2,cw-2);else{c.beginPath();c.arc(x+cw/2,y+cw/2,2.4,0,7);c.fill()}}
   if(k){const z=1-ease(q/.7)*(1-1/W);c.fillStyle=col[k-1];c.fillRect(x0,y0,W*cw*z,25*cw*z)}
   scritto(c,`${nf(10**(3*k+3))} = ${[L('mille','a thousand'),L('un milione','a million'),L('un miliardo','a billion')][k]}`,CW/2,y0+25*cw+18,28,col[k]);if(k)scritto(c,L(`ogni quadretto = ${nf(10**(3*k))}`,`each square = ${nf(10**(3*k))}`),CW/2,y0+25*cw+44,16,'#fff')}}],
/* 2 una sola notte */
[{t:L('1,2 miliardi di case','1.2 billion homes'),s:L('in 33 ore di notte, dalle Kiribati alle Samoa','in 33 hours of night, from Kiribati to Samoa'),
  f(c,p,e){globo(c,CW/2,262,120,e*.4,1);for(let i=0;i<46;i++){const a=i*2.4,r=12+(i*37%100);const x=CW/2+Math.cos(a)*r,y=262+Math.sin(a)*r;if(x>CW/2+6&&Math.sin(e*4+i)>-.3){c.fillStyle=ORO;c.beginPath();c.arc(x,y,2.6,0,7);c.fill()}}
   pillola(c,`${grd(cresce(CASE,p))} ${L('case','homes')}`,CW/2,412,26)}},
 {t:L('10.000 case ogni secondo','10,000 homes every second'),s:L('per 33 ore di fila','for 33 hours straight'),
  f(c,p,e){const fr=e%1;neveC(c,BASE+28);for(let i=0;i<6;i++)casaC(c,{x:((i*150-e*2600)%900+900)%900-50,col:i,s:.9,aw:1});orologio(c,230,220,90,fr*Math.PI*2);
   pillola(c,`${nf(Math.floor(fr*10000))} ${L('case','homes')}`,540,220,40)}},
 {t:L('Un battito di ciglia: 1.000 case','One blink: 1,000 homes'),s:L('un battito dura un decimo di secondo','a blink lasts a tenth of a second'),
  f(c,p,e){const q=(e%3)/3,ap=q<.5?1-q*2:q<.6?0:(q-.6)/.4;occhio(c,260,255,ap);pillola(c,nf(Math.floor(Math.min(1,q/.6)*1000)),570,240,52);scritto(c,L('case consegnate','homes done'),570,300,20,'#fff');scritto(c,L('al rallentatore','in slow motion'),260,360,18,'#ffffffa0')}},
 {t:L('Tempo per casa = notte ÷ case','Time per home = night ÷ homes'),s:L('33 ore ÷ 1,2 miliardi = 0,0001 secondi','33 hours ÷ 1.2 billion = 0.0001 seconds'),
  f(c,p,e){const n=Math.min(2048,Math.pow(2,Math.floor(e*2.4))),x0=100,w=600,y=210;for(let i=0;i<n;i++){c.fillStyle=i%2?ORO:'#ff8a3d';c.fillRect(x0+i*w/n,y,w/n-(n<200?2:-.5),64)}
   scritto(c,L('33 ore','33 hours'),CW/2,y-28,22,'#fff');pillola(c,n<2048?`÷ ${nf(n)}`:L('÷ 1,2 miliardi: fette invisibili!','÷ 1.2 billion: invisible slices!'),CW/2,y+120,26)}}],
/* 3 il sacco */
[{t:L('2,4 milioni di tonnellate','2.4 million tonnes'),s:L('un regalo da un chilo per ogni bambino','a one-kilo gift for every child'),
  f(c,p,e){neveC(c,BASE+28);const h=30+p*150;c.fillStyle='#c98345';c.beginPath();c.moveTo(CW/2-h*1.6,BASE+30);c.quadraticCurveTo(CW/2,BASE+30-h*2,CW/2+h*1.6,BASE+30);c.fill();
   for(let i=0;i<14;i++)regaloC(c,CW/2-210+(i*67)%420,((e*280+i*61)%300)+110,22,REGALI[i%4]);pillola(c,`${grd(cresce(2.4e6,p))} ${L('tonnellate','tonnes')}`,CW/2,160,40)}},
 {t:L('Pesano come 238 Torri Eiffel','As heavy as 238 Eiffel Towers'),
  f(c,p,e,o){const n=Math.min(238,Math.floor(e*80));if(n>(o.n||0)&&n%10===0)SU.tic();o.n=n;for(let i=0;i<n;i++)eiffel(c,103+(i%20)*31,138+Math.floor(i/20)*22,20,i===n-1?'#fff':ORO);pillola(c,nf(n),CW/2,404,24)}},
 {t:L('Stessa forza, più massa: più lento','Same force, more mass: slower'),s:L('accelerazione = forza ÷ massa','acceleration = force ÷ mass'),
  f(c,p,e){const q=e%3.4;[[1,215,L('sacco piccolo','small sack')],[6,365,L('sacco enorme','huge sack')]].forEach(([m,y,tx])=>{const x=110+Math.min(520,95*q*q/m);c.fillStyle='#c98345';c.beginPath();c.arc(x-34,y-40,10+m*5,0,7);c.fill();slittaC(c,x,y,.5);freccia(c,x+105,y-25,x+170,ORO);scritto(c,tx,24,y-92,18,'#fff','left')});
   scritto(c,L('stessa spinta →','same pull →'),680,125,16,ORO)}}],
/* 4 le renne */
[{t:L(`Servono ${grd(NRENNE)} renne`,`It takes ${gr(NRENNE)} reindeer`),s:L('raddoppia 25 volte: 1, 2, 4, 8…','double 25 times: 1, 2, 4, 8…'),
  f(c,p,e,o){const k=Math.min(lg(NRENNE)/lg(2),e*4),n=Math.pow(2,Math.floor(k));if(Math.floor(k)>(o.k||0)){o.k=Math.floor(k);SU.tic()}for(let i=0;i<Math.min(375,Math.floor(n));i++)disegna(c,LI.renna,40+(i%25)*29,118+Math.floor(i/25)*17,24,22);
   pillola(c,gr(Math.max(1,k>=lg(NRENNE)/lg(2)?NRENNE:Math.floor(n))),CW/2,400,42)}},
 {t:L('In fila: 37.000 km','In a line: 37,000 km'),s:L('quasi il giro della Terra, che è 40.000 km','almost round the Earth, which is 40,000 km'),
  f(c,p,e){const R=128,fr=NRENNE*F.lunRenna/F.equatore*p;globo(c,CW/2,270,100,e*.1);c.fillStyle=BR;for(let a=0;a<fr;a+=.005){const an=-Math.PI/2+a*2*Math.PI;c.beginPath();c.arc(CW/2+Math.cos(an)*R,270+Math.sin(an)*R,3.4,0,7);c.fill()}
   const an=-Math.PI/2+fr*2*Math.PI;disegna(c,LI.renna,CW/2+Math.cos(an)*R-20,270+Math.sin(an)*R-19,40,38);pillola(c,`${nf(Math.round(37*p)*1000)} km`,CW/2,270,26)}},
 {t:L('Doppio peso, doppie renne','Twice the weight, twice the reindeer'),s:L('ogni renna tira 130 kg, non di più','each reindeer pulls 130 kg, no more'),
  f(c,p,e){[1,2,4].forEach((n,r)=>{const a=ease((e-r*.8)/.6);if(a<=0)return;const y=170+r*92;c.globalAlpha=a;c.strokeStyle=ORO;c.lineWidth=3;c.beginPath();c.moveTo(200,y);c.lineTo(270+(n-1)*64,y);c.stroke();
   c.fillStyle='#c98345';c.beginPath();c.arc(170,y,18*Math.sqrt(n)+8,0,7);c.fill();scritto(c,`${n*130} kg`,170,y,15,'#fff');for(let i=0;i<n;i++)disegna(c,LI.renna,250+i*64+Math.sin(e*9+i)*2,y-30,60,56);c.globalAlpha=1})}}],
/* 5 le renne volano? */
[{t:L('Una renna pesa 130 kg','A reindeer weighs 130 kg'),s:L('il più pesante uccello che vola: 21 kg','the heaviest flying bird: 21 kg'),
  f(c,p,e){barre(c,e,[[L('passero','sparrow'),.03,'#d9b48a','30 g'],[L('otarda','bustard'),21,'#c9a46a','21 kg'],[L('renna','reindeer'),130,RO,'130 kg']]);
   if(e>1.8){const x=barX(21/130);c.setLineDash([6,6]);c.strokeStyle='#63d471';c.lineWidth=3;c.beginPath();c.moveTo(x,140);c.lineTo(x,395);c.stroke();c.setLineDash([]);scritto(c,L('si vola fino a qui','flying stops here'),x,415,17,'#63d471')}}},
 {t:L('Le servirebbero ali enormi','It would need huge wings'),s:L('grandi quasi come un tavolo da ping pong','almost as big as a ping pong table'),
  f(c,p,e){const W=2.74*95,H=1.525*95;c.strokeStyle='#ffffff90';c.setLineDash([8,6]);c.lineWidth=3;c.strokeRect(CW/2-W/2,200,W,H);c.setLineDash([]);scritto(c,L('tavolo da ping pong','ping pong table'),CW/2,186,16,'#ffffffb0');
   const wl=40+p*W*.5,fl=Math.sin(e*7)*.3;c.fillStyle='#ffffffe0';[-1,1].forEach(sg=>{c.save();c.translate(CW/2,270);c.scale(sg,1);c.rotate(-.15+fl);c.beginPath();c.ellipse(wl*.5,0,wl*.55,wl*.2,0,0,7);c.fill();c.restore()});disegna(c,LI.renna,CW/2-58,218,116,108)}},
 {t:L('Doppio più grande: ali ×4, peso ×8','Twice as big: wings ×4, weight ×8'),s:L('per questo i giganti non volano','that is why giants don’t fly'),
  f(c,p,e){const q=1+ease((e%4.5)/2.6),s=55*q;c.fillStyle='#ffffffd8';c.fillRect(240-s/2,290-s,s,s);scritto(c,L('ali','wings'),240,315,20,'#fff');pillola(c,`×${nf(q*q,1)}`,240,362,30,'#63d471');
   cubo(c,540,290,s);scritto(c,L('peso','weight'),540,315,20,'#fff');pillola(c,`×${nf(q*q*q,1)}`,540,362,30,'#ff8a8f');c.setLineDash([5,5]);c.strokeStyle=INK;c.lineWidth=2;[240,540].forEach(x=>c.strokeRect(x-27.5,235,55,55));c.setLineDash([])}}],
/* 6 quanto veloce */
[{t:L('Babbo: 3.000 km al secondo','Santa: 3,000 km a second'),s:L('11 milioni di km all’ora','11 million km an hour'),
  f(c,p,e){const k=v=>`${nf(v*3.6)} km/h`;barre(c,e,[[L('auto','car'),40,'#8fe7ff',k(40)],[L('aereo','plane'),250,'#8fe7ff',k(250)],[L('suono','sound'),F.suono,'#fff',k(F.suono)],[L('razzo','rocket'),11200,'#ff8a3d',k(11200)],[L('Babbo','Santa'),V100,ORO,L('11 milioni km/h','11 million km/h')]],1)}},
 {t:L('8.800 volte il suono: BOOM!','8,800 times sound speed: BOOM!'),s:L('il boom sveglierebbe tutti','the boom would wake everyone up'),
  f(c,p,e,o){const q=(e%2.4)/2.4,x=-200+q*1200;neveC(c,BASE+28);for(let i=0;i<5;i++)casaC(c,{x:90+i*155,col:i,s:1,aw:x>90+i*155+60});
   c.strokeStyle='#ffffff90';c.lineWidth=3;for(let r=1;r<5;r++){c.beginPath();c.moveTo(x-r*70,170-r*42);c.lineTo(x,170);c.lineTo(x-r*70,170+r*42);c.stroke()}slittaC(c,x,170,.5);
   if(q>.42&&!o.b){o.b=1;SU.boom();o.sh=.5}if(q<.42)o.b=0;if(q>.42&&q<.7)scritto(c,'BOOM!',CW/2,250,76*back((q-.42)/.1),ORO)}},
 {t:L('Oltre 11,2 km/s scappi dalla Terra','Past 11.2 km/s you escape the Earth'),s:L(`e Babbo va ${nf(V100/11200)} volte più veloce`,`and Santa goes ${nf(V100/11200)} times faster`),
  f(c,p,e){globo(c,190,340,120,e*.1);c.setLineDash([4,8]);c.strokeStyle='#ffffff70';c.lineWidth=2;c.beginPath();c.arc(190,340,175,0,7);c.stroke();c.setLineDash([]);scritto(c,L('a 8 km/s le giri intorno','at 8 km/s you orbit'),190,148,16,'#ffffffb0');
   const q=(e%2.4)/2.4,x=330+q*560,y=270-q*250;c.strokeStyle='#ffcb2e90';c.lineWidth=5;c.beginPath();c.moveTo(310,290);c.lineTo(x,y);c.stroke();slittaC(c,x,y,.4)}},
 {t:L('Velocità = strada ÷ tempo','Speed = distance ÷ time'),s:L('300 m ÷ 0,0001 s = 3.000 km al secondo','300 m ÷ 0.0001 s = 3,000 km a second'),
  f(c,p,e,o){neveC(c,BASE+28);casaC(c,{x:160,col:1,s:1.1});casaC(c,{x:640,col:3,s:1.1});freccia(c,215,250,640,'#fff',3);freccia(c,585,250,160,'#fff',3);pillola(c,'300 m',CW/2,250,24,'#fff');
   const lato=Math.floor(e/.9)%2,q=(e%.9)/.9;if(lato!==o.l){o.l=lato;SU.tic()}if(q<.12){c.fillStyle=`rgba(255,203,46,${1-q/.12})`;c.fillRect(160,150,480,26)}slittaC(c,lato?600:130,190,.45);pillola(c,L('0,0001 secondi','0.0001 seconds'),CW/2,340,24)}}],
/* 7 le frenate */
[{t:L(`Per fermarsi: ${grd(GG,0)} g`,`To stop: ${gr(GG,0)} g`),s:L('1 g è il peso che senti stando fermo','1 g is the weight you feel standing still'),
  f(c,p,e){barre(c,e,[[L('in piedi','standing'),1,'#8fe7ff','1 g'],[L('montagne russe','roller coaster'),4,'#8fe7ff','4 g'],[L('pilota di caccia','fighter pilot'),9,'#ff8a3d','9 g'],[L('Babbo','Santa'),GG,RO,gr(GG,0)+' g']],1)}},
 {t:L('I regali tirano dritto','The gifts keep going'),s:L('la slitta si ferma, il sacco no','the sleigh stops, the sack doesn’t'),
  f(c,p,e,o){const q=e%3,sx=Math.min(330,-180+q*580),st=q>=.88;neveC(c,BASE+28);casaC(c,{x:600,col:2,s:1.3});slittaC(c,sx,BASE-120,.55);
   if(st&&!o.s){o.s=1;SU.frenata();o.sh=.4}if(!st)o.s=0;const t=st?q-.88:0;for(let i=0;i<4;i++)regaloC(c,sx-20+i*14+t*(520+i*70),BASE-150-i*10+t*t*240,20,REGALI[i]);if(st&&t<1)scritto(c,L('Stop!','Stop!'),sx+40,BASE-230,30,RO)}},
 {t:L('Inerzia: per questo c’è la cintura','Inertia: that’s why we wear seat belts'),s:L('chi si muove vuole continuare a muoversi','moving things want to keep moving'),
  f(c,p,e,o){const q=e%3,x=Math.min(500,30+q*520),t=Math.min(.78,Math.max(0,q-.9));if(t>0&&!o.s){o.s=1;SU.splat();o.sh=.35}if(!t)o.s=0;
   [[220,0],[370,1]].forEach(([y,cin])=>{c.fillStyle='#ffffff60';c.fillRect(612,y-40,20,40);carrello(c,x,y);const px=x+50+(cin?0:t*290),py=y-40-(cin?0:t*260-t*t*330);c.save();c.translate(px,py);c.rotate(cin?0:t*2);omino(c,0,0);c.restore();if(cin){c.strokeStyle=ORO;c.lineWidth=5;c.beginPath();c.moveTo(px-12,py-6);c.lineTo(px+12,py+24);c.stroke()}
    scritto(c,cin?L('con la cintura','with a seat belt'):L('senza cintura','no seat belt'),24,y-90,18,cin?'#63d471':'#ff8a8f','left')})}}],
/* 8 la luce */
[{t:L('La luce: 300.000 km al secondo','Light: 300,000 km a second'),s:L('in un secondo fa 7 volte e mezzo il giro della Terra','in one second it goes round the Earth 7½ times'),
  f(c,p,e){globo(c,CW/2,265,105,e*.05);const g=Math.min(7.5,e*1.6),a=-Math.PI/2+g*2*Math.PI;for(let k=0;k<24;k++){const aa=a-k*.045;c.fillStyle=`rgba(255,230,120,${1-k/24})`;c.beginPath();c.arc(CW/2+Math.cos(aa)*140,265+Math.sin(aa)*140,7-k*.25,0,7);c.fill()}
   pillola(c,`${nf(g,1)} ${L('giri','laps')}`,CW/2,265,28);scritto(c,L('al rallentatore','in slow motion'),CW-100,130,16,'#ffffffa0')}},
 {t:L('Più vai veloce, più pesi','The faster you go, the heavier you get'),s:L('alla velocità della luce: peso infinito (Einstein, 1905)','at light speed: infinite weight (Einstein, 1905)'),
  f(c,p,e,o){const k=Math.min(3,Math.floor(e/1.5));if(k!==o.k){o.k=k;SU.su()}const z=[1,1.4,1.8,2.2][k]*(k===3?1+Math.sin(e*9)*.05:1),pz=back((e-k*1.5)/.4);
   barraC(c,160,126,480,16,[0,.99,.9999,1][k],ORO);scritto(c,k<3?`${nf([0,99,99.99][k],2)}% ${L('della luce','of light speed')}`:L('100%? Impossibile!','100%? Impossible!'),CW/2,160,20,k<3?'#fff':'#ff8a8f');
   const w=78*z*(.85+.15*pz),h=105*z*(.85+.15*pz);disegna(c,LI.babbo,300-w/2,412-h,w,h);pillola(c,['120 kg','850 kg',L('8,5 tonnellate','8.5 tonnes'),'∞'][k],560,300,40)}},
 {t:L('Veloce come la luce: 38 anni','As fast as light: 38 years'),s:L('se si ferma un secondo in ogni casa','if he stops for one second in each home'),
  f(c,p,e){orologio(c,250,265,95,e*6);pillola(c,`${nf(Math.min(38,e*12))} ${L('anni','years')}`,540,250,52);scritto(c,L('invece di una notte','instead of one night'),540,312,20,'#fff')}}],
/* 9 il camino */
[{t:L('Babbo: 50 cm. Camino: 20 cm','Santa: 50 cm. Chimney: 20 cm'),s:L('non ci passa','he doesn’t fit'),
  f(c,p,e){disegna(c,LI.babbo,150,150+Math.sin(e*3)*3,170,230);misura(c,172,297,395,'50 cm');camino(c,570,300,50);misura(c,545,595,262,'20 cm',ORO)}},
 {t:L('Stretto 20 cm, è alto 10 metri!','Squeezed to 20 cm, he’s 10 metres tall!'),s:L('come una casa di tre piani','as tall as a three-storey house'),
  f(c,p,e){const G=BASE+28,M=28;neveC(c,G);c.fillStyle='#e9b46a';c.fillRect(470,G-10.6*M,170,10.6*M);c.fillStyle='#5a2f1a';for(let f=0;f<3;f++)for(let w=0;w<3;w++)c.fillRect(490+w*52,G-10.6*M+18+f*99,30,40);
   const wd=50-30*p,sy=Math.pow(50/wd,2),h=1.7*M*sy,w=h/sy*.74*(wd/50)*1.6;disegna(c,LI.babbo,330-w/2,G-h,w,h);pillola(c,`${nf(1.7*sy,1)} m`,220,G-h,22);pillola(c,`${L('largo','wide')} ${nf(wd)} cm`,240,G-24,16,'#fff')}},
 {t:L('L’acqua non si schiaccia','Water can’t be squashed'),s:L('se la stringi da una parte, si allunga dall’altra','squeeze it on one side and it stretches on the other'),
  f(c,p,e){const q=.5+.5*Math.sin(e*2),rx=80-38*q,ry=6400/rx;c.fillStyle='#4cc4f0';c.beginPath();c.ellipse(CW/2,272,rx,ry*.95,0,0,7);c.fill();c.fillStyle='#ffffff70';c.beginPath();c.ellipse(CW/2-rx*.35,272-ry*.4,rx*.18,ry*.18,0,0,7);c.fill();
   scritto(c,'🤜',CW/2-rx-34,272,52);scritto(c,'🤛',CW/2+rx+34,272,52)}}],
/* 10 latte e biscotti */
[{t:L(`${grd(PER)} biscotti`,`${gr(PER)} cookies`),s:L('per ripartire da una sola casa','to set off from a single home'),
  f(c,p,e){for(let i=0;i<46;i++)biscotto(c,30+(i*131)%740,110+((e*90+i*47)%320),15);pillola(c,gr(cresce(PER,p)),CW/2,270,56)}},
 {t:L(`${grd(ENE.tutto/ENE.hiro)} bombe atomiche`,`${gr(ENE.tutto/ENE.hiro)} atomic bombs`),s:L('di energia, per ripartire con slitta, sacco e renne da ogni casa','of energy, to set off with sleigh, sack and reindeer from every home'),
  f(c,p,e){const n=Math.min(60,Math.floor(e*22));for(let i=0;i<n;i++)lampo(c,82+(i%12)*58,150+Math.floor(i/12)*52,18+Math.sin(e*6+i)*3);pillola(c,gr(cresce(ENE.tutto/ENE.hiro,p)),CW/2,402,28)}},
 {t:L('Doppia velocità, energia ×4','Twice the speed, 4 × the energy'),s:L('energia del movimento = ½ × massa × velocità²','energy of motion = ½ × mass × speed²'),
  f(c,p,e){[[1,200],[2,350]].forEach(([v,y])=>{slittaC(c,((e*170*v)%1000)-150,y,.45);scritto(c,v===1?L('veloce','fast'):L('veloce il doppio','twice as fast'),24,y-92,18,'#fff','left');
   barraC(c,540,y-60,220,18,v*v/4*ease(e/1.4),v===1?'#8fe7ff':ORO,'#ffffff25');scritto(c,`${L('energia','energy')} ×${v*v}`,650,y-82,18,'#fff')})}}]];

function verdetto(){stop();limg();const k=cur+1,t=T[cur],v=t.ver(),bg=t.chiaro?'#6b4e00':t.c;pip(3);$('#extra').innerHTML='';
 const SC=CART[cur].concat([{t:L('Eppure…','And yet…'),f(c,p,e){disegna(c,LI.babbo,CW/2-70,115+Math.sin(e*2.5)*6,140,190);scritto(c,'?',CW/2+90,140,60,ORO);righe(c,v.mis,CW/2,355,640,28,'#fff')}}]);
 api.sc(`<canvas width="${CW*2}" height="${CH*2}" style="width:100%;height:100%;display:block;cursor:pointer;touch-action:manipulation" aria-hidden="true"></canvas>`);
 const cv=$('#sc canvas'),c=cv.getContext('2d');c.scale(2,2);let j=0,e=0,last=null,o={};
 const passa=d=>{const n=j+d;if(n<0||n>=SC.length)return;j=n;e=0;o={};SU.su();mostra()};
 const mostra=()=>{const q=SC[j],ul=j===SC.length-1;api.msg(`<b>${q.t}</b>${q.s?'<br>'+q.s:''}${ul?'<br>'+v.mis:''}`);
  api.ctl(`<button class="btn alt" id="sp"${j?'':' disabled'} aria-label="${L('Indietro','Back')}">◀</button>`+(ul
   ?(k<10?`<a class="btn oro" href="#t${k+1}">${L('Prossima tappa','Next stop')}</a>`:`<a class="btn oro" href="#pagella">${L('La pagella','The report card')}</a>`)+`<button class="btn alt" id="ri">${L('Rigioca','Play again')}</button>${stars(S.st[k]||0)}`
   :`<button class="btn oro" id="sa">${L('Avanti','Next')} ▶</button><span class="tasti">${j+1} / ${SC.length}</span>`));
  api.on('sp',()=>passa(-1));api.on('sa',()=>passa(1));api.on('ri',()=>livello(cur))};
 cv.onpointerdown=()=>passa(1);
 const kd=e=>{if(!cv.isConnected)return removeEventListener('keydown',kd);if(e.code==='ArrowRight'||e.code==='Space'&&e.target===document.body){e.preventDefault();passa(1)}else if(e.code==='ArrowLeft')passa(-1)};addEventListener('keydown',kd);
 mostra();
 api.loop(tm=>{if(!cv.isConnected)return false;if(last===null)last=tm;const dt=Math.min(.05,(tm-last)/1000);last=tm;e+=dt;const q=SC[j];
  c.save();c.clearRect(0,0,CW,CH);if(o.sh>0){o.sh-=dt;const s=o.sh*22;c.translate(Math.sin(e*53)*s,Math.cos(e*41)*s)}
  cieloC(c,e,0,'#0d1438',bg,0);q.f(c,ease(e/1.8),e,o);
  c.fillStyle='#0d1438b0';c.fillRect(-30,-30,CW+60,108);c.save();c.translate(CW/2,44);const z=back(e/.4);c.scale(z,z);scritto(c,q.t,0,0,q.t.length>34?27:32,'#fff');c.restore();
  if(q.s){c.globalAlpha=clamp((e-.25)*3,0,1);scritto(c,q.s,CW/2,84,19,ORO);c.globalAlpha=1}
  c.fillStyle='#0d1438b0';c.beginPath();c.roundRect(CW/2-SC.length*10-8,426,SC.length*20+16,24,12);c.fill();
  SC.forEach((_,i)=>{c.fillStyle=i===j?ORO:'#ffffff55';c.beginPath();c.arc(CW/2+(i-(SC.length-1)/2)*20,438,i===j?6:4,0,7);c.fill()});
  if(e>2.6&&j<SC.length-1){c.globalAlpha=.55+.45*Math.sin(e*4);scritto(c,L('tocca ▶','tap ▶'),CW-46,436,17,'#fff');c.globalAlpha=1}
  c.restore()})}

const NEVE=Array.from({length:40},(_,i)=>[(i*151.7)%CW,(i*83.3)%CH,1.2+(i%4)*.6,16+(i%5)*8]);
const TIENI=[0,0,1,0,1,1,1,1,1,1];/* tappe che si giocano tenendo premuto */
function livello(i){stop();limg();const d=LIV[i],k=i+1,hold=TIENI[i];$('#extra').innerHTML='';pip(1);
 api.sc(`<canvas width="${CW*2}" height="${CH*2}" style="width:100%;height:100%;display:block;touch-action:none;cursor:pointer" aria-label="${d.ora}"></canvas>`);
 const cv=$('#sc canvas'),c=cv.getContext('2d');c.scale(2,2);
 const K={down:false,tap:false,rel:false,el:0,tr:0,fl:0,flc:'#fff',P:[],X:[],
  scossa:n=>{K.tr=Math.min(1,K.tr+n/22);if(n>=10){K.fl=.3;K.flc=RO}},
  sprizza:(x,y,col,n=10,v=200)=>{for(let j=0;j<n;j++)K.P.push({x,y,vx:(Math.random()-.5)*v*2,vy:-Math.random()*v*1.3,life:.5+Math.random()*.5,col,f:j%3,r:Math.random()*6,vr:(Math.random()-.5)*14,s:3+Math.random()*4})},
  scritta:(t,x,y,col='#fff',sz=22,life=1)=>{if(t)K.X.push({t,x,y,col,sz,life,v:-50,a:0})},
  grande:(t,col=ORO)=>{K.X.push({t,x:CW/2,y:CH/2-30,col,sz:44,life:1.3,v:0,a:0});K.fl=.22;K.flc='#fff';[ORO,RO,'#63d471','#4cc4f0'].forEach(q=>K.sprizza(CW/2,CH/2-30,q,6,320))}};
 let s=d.init(),stato='pronto',cd=0,last=null,ris=null,rt=0,ft=0,vis=0;
 if(location.search.includes('prova'))window.__s=()=>({s,K,stato,ris});/* per i test automatici */
 const giu=()=>{if(stato==='fine'){if(ft>1.6)verdetto();return}if(K.down)return;K.down=true;K.tap=true;if(stato==='pronto'){stato='via';cd=1.5;beep(660,.12,'triangle',.1)}},su=()=>{if(K.down){K.down=false;K.rel=true}};
 cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}giu()};cv.onpointerup=cv.onpointercancel=su;cv.oncontextmenu=e=>e.preventDefault();
 const kd=e=>{if(!cv.isConnected)return removeEventListener('keydown',kd);if(e.code==='Space'){e.preventDefault();if(!e.repeat)giu()}},
  ku=e=>{if(!cv.isConnected)return removeEventListener('keyup',ku);if(e.code==='Space'){e.preventDefault();su()}};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 api.msg(d.goal);api.ctl(`<p class="tasti">${L('Si gioca toccando la scena o con la barra spaziatrice.','Play by touching the scene or with the space bar.')}</p>`);
 const chiudi=()=>{stato='fine';ft=0;vis=0;ris=d.esito(s);K.down=false;pip(2);
  const old=S.st[k]||0;if(ris.st>old){S.st[k]=ris.st;save();conto()}
  if(!ris.st)SU.no();
  api.msg(`<b>${ris.tit}</b> · ${L('Ora guarda perché, a cartone animato.','Now watch why, as a cartoon.')}`);
  $('#extra').innerHTML=`<details class="dett"><summary>${L('I numeri della tua partita','The numbers of your game')}</summary><p>${ris.msg}</p></details>`;
  api.ctl(`<button class="btn oro" id="lf">▶ ${L('Perché?','Why?')}</button><button class="btn alt" id="lr">${L('Riprova','Play again')}</button>`
   +(k<10?`<a class="btn alt" href="#t${k+1}">${L('Prossima tappa','Next stop')}</a>`:`<a class="btn alt" href="#pagella">${L('La pagella','The report card')}</a>`)
   +`<span class="fila" style="width:auto">${stars(ris.st)}<span>${L(`Record: ${S.st[k]||0} su 3`,`Best: ${S.st[k]||0} of 3`)}</span></span>`);
  api.on('lr',()=>livello(i));api.on('lf',()=>verdetto())};
 api.loop(t=>{if(!cv.isConnected)return false;if(last===null)last=t;const dt=Math.min(.05,(t-last)/1000);last=t;rt+=dt;
  if(stato==='via'){const a=Math.ceil(cd/.5);cd-=dt;if(cd<=0){stato='gioco';K.tap=false;beep(1320,.25,'triangle',.12);K.grande(L('Via!','Go!'))}else if(Math.ceil(cd/.5)<a)beep(660,.12,'triangle',.1)}
  else if(stato==='gioco'){K.el+=dt;d.step(s,dt,K);if(d.dur&&K.el>=d.dur&&!s.fine)s.fine='tempo';if(s.fine)chiudi()}
  else if(stato==='fine'){ft+=dt;while(vis<3&&ft>.6+vis*.45){if(vis<ris.st){beep(880*Math.pow(1.26,vis),.3,'triangle',.12);K.sprizza(CW/2-80+vis*80,CH/2+10,ORO,16,260);if(vis===2)K.grande('',ORO)}else beep(220,.15,'sine',.05);vis++}}
  K.tr=Math.max(0,K.tr-dt*1.6);K.fl=Math.max(0,K.fl-dt*1.5);
  K.P.forEach(o=>{o.life-=dt;o.vy+=600*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.vr*dt});K.P=K.P.filter(o=>o.life>0);
  K.X.forEach(o=>{o.life-=dt;o.a+=dt;o.y+=o.v*dt});K.X=K.X.filter(o=>o.life>0);
  c.save();c.clearRect(0,0,CW,CH);if(K.tr>0){const q=16*K.tr*K.tr;c.translate(Math.sin(rt*47)*q,Math.sin(rt*61)*q)}
  d.draw(c,s,K);
  if(i!==7){c.fillStyle='#ffffffb0';NEVE.forEach(([x,y,r,v])=>{c.beginPath();c.arc((x+Math.sin(rt+y)*14+CW)%CW,(y+rt*v)%CH,r,0,7);c.fill()})}
  K.P.forEach(o=>{c.globalAlpha=Math.max(0,Math.min(1,o.life*2));c.fillStyle=o.col;const z=o.s*Math.min(1,o.life*1.5);if(o.f===1)stellaC(c,o.x,o.y,z*1.6,1);else{c.save();c.translate(o.x,o.y);c.rotate(o.r);c.fillRect(-z,-z*(o.f?1:.5),z*2,z*(o.f?2:1));c.restore()}});c.globalAlpha=1;
  K.X.forEach(o=>{c.globalAlpha=Math.min(1,o.life*2.5);c.save();c.translate(o.x,o.y);const z=back(o.a/.25);c.scale(z,z);scritto(c,o.t,0,0,o.sz,o.col);c.restore()});c.globalAlpha=1;
  if(K.fl>0){c.globalAlpha=K.fl;c.fillStyle=K.flc;c.fillRect(-30,-30,CW+60,CH+60);c.globalAlpha=1}
  c.fillStyle='#0d1438cc';c.beginPath();c.roundRect(12,12,CW-24,46,14);c.fill();scritto(c,d.hud(s),30,36,22,'#fff','left',0);
  if(d.dur){barraC(c,CW-200,29,170,12,K.el/d.dur,K.el>d.dur-5?'#ff8a3d':ORO);scritto(c,L('tempo','time'),CW-210,36,15,'#fff','right',0)}
  if(stato==='pronto'){c.fillStyle='#0d1438c0';c.fillRect(-30,-30,CW+60,CH+60);scritto(c,d.ora,CW/2,118+Math.sin(rt*3)*4,46,ORO);
   const hy=238,q=hold?(rt%1.6)/1.6:(rt%.9)/.9;
   if(hold){c.lineWidth=10;c.strokeStyle='#ffffff30';c.beginPath();c.arc(CW/2,hy,50,0,7);c.stroke();arco(c,CW/2,hy,50,q,'#63d471',10);scritto(c,'👆',CW/2,hy+8,54,'#fff','center',0)}
   else{c.strokeStyle=`rgba(255,203,46,${1-q})`;c.lineWidth=5;c.beginPath();c.arc(CW/2,hy,22+q*44,0,7);c.stroke();scritto(c,'👆',CW/2,hy+8+(q<.2?7:0),54,'#fff','center',0)}
   scritto(c,hold?L('TIENI PREMUTO','HOLD DOWN'):L('TOCCA','TAP'),CW/2,hy+80,24,'#fff');righe(c,d.goal.replace(/<[^>]+>/g,''),CW/2,372,660,19,'#ffffffd8');scritto(c,L('tocca per partire','tap to start'),CW/2,420,17,ORO)}
  else if(stato==='via'){c.fillStyle='#0d1438a0';c.fillRect(-30,-30,CW+60,CH+60);const n=Math.ceil(cd/.5),z=back(1-(cd%.5)/.5);c.save();c.translate(CW/2,CH/2);c.scale(z,z);scritto(c,String(n),0,0,110,ORO);c.restore()}
  else if(stato==='fine'){c.fillStyle=`rgba(13,20,56,${Math.min(.72,ft*2)})`;c.fillRect(-30,-30,CW+60,CH+60);
   c.save();c.translate(CW/2,CH/2-70);const z=back(ft/.5);c.scale(z,z);scritto(c,ris.tit,0,0,46,'#fff');c.restore();
   [0,1,2].forEach(j=>{const a=ft-.6-j*.45,z=a>0?back(a/.35):0;stellaC(c,CW/2-80+j*80,CH/2+10,34,0);if(z&&j<ris.st)stellaC(c,CW/2-80+j*80,CH/2+10,34*z,1)});
   if(ft>1.9){c.globalAlpha=.6+.4*Math.sin(ft*4);pillola(c,`▶ ${L('Tocca: perché?','Tap: why?')}`,CW/2,CH/2+100,22);c.globalAlpha=1}}
  c.restore();K.tap=false;K.rel=false})}

/* ---------- strada ---------- */
function vai(){const h=location.hash;const m=h.match(/^#t(\d+)$/);
 if(m&&+m[1]>=1&&+m[1]<=10)apri(+m[1]-1);else if(h==='#pagella')pagella();else if(h==='#notte')notte();else casaIn()}
addEventListener('hashchange',vai);conto();if(location.search.includes('prova'))window.__v=j=>{apri(j);verdetto()};/* per i test automatici */
$('#snd').onclick=()=>{S.snd=!S.snd;save();S.snd?MUS.start():MUS.stop();$('#snd').setAttribute('aria-pressed',S.snd)};$('#snd').setAttribute('aria-pressed',S.snd);
$('#leg').onclick=()=>{LEGGI=!LEGGI;$('#leg').setAttribute('aria-pressed',LEGGI);if(LEGGI)leggi($('#play').hidden?$('.cielo p').textContent:$('#msg').innerHTML);else if(window.speechSynthesis)speechSynthesis.cancel()};
if(!window.speechSynthesis)$('#leg').hidden=true;
const st=document.createElement('style');st.textContent='.vola{animation:vola 16s linear infinite}@keyframes vola{from{transform:translate(-160px,150px)}to{transform:translate(960px,40px)}}'+(location.search.includes('og')?'.vola{animation-delay:-9.7s;animation-play-state:paused}.tit>p:not(.vm),#via{display:none}':'');document.head.append(st);/* ?og: slitta ferma per l'immagine social */
vai();
}
