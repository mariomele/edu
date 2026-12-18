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
   storia: vignette; dom: domanda con tre risposte (ok = indice giusto, h = aiuto per le sbagliate); gioco(a): la prova; ver(): il verdetto */
const BIMBI=F.bambini,CASE=F.case_,SCATOLA=.3*.3*.1/* m³: gioco in scatola 30×30×10 cm */,VUOTI=1.4/* +40% di spazi fra le scatole */,VOLR=BIMBI*SCATOLA*VUOTI,PIR=VOLR/F.piramide,DIST=300/* m fra le case, zig-zag e mari compresi */,V100=F.v(DIST);
/* energia di tutto il viaggio: il sacco si svuota, in media pesa metà; si conta solo la partenza a ogni casa (la frenata la rende come calore) */
const ENE=(()=>{const renne=F.renne(F.bambini),massa=F.bambini+renne*F.renna+F.babbo,media=F.bambini/2+renne*F.renna+F.babbo,v=V100,casa=F.cinetica(media,v),
 hiro=6.3e13,tsar=2.1e17,sole=3.83e26,solo=F.cinetica(F.babbo,v)*F.case_,tutto=casa*F.case_;  // Hiroshima 15 kt, Tsar Bomba 50 Mt, potenza del Sole
 return{renne,massa,casa,hiro,sole,tutto,scala:[[L('una bomba atomica','one atomic bomb'),hiro,'#ffcb2e'],[L('la bomba più grande mai esplosa','the biggest bomb ever'),tsar,'#ff9a3a'],
  [L('tutta l’umanità in un anno','all humanity in a year'),F.energiaMondo,'#5fb0e8'],[L('Babbo da solo, tutta la notte','Santa alone, all night'),solo,'#63d471'],
  [L('il Sole in un secondo','the Sun in one second'),sole,'#fff4c9'],[L('Babbo con sacco e renne','Santa with sack and reindeer'),tutto,'#e8343f']]}})();
/* sfida a stima, cursore a scala logaritmica: entro 3 volte dal vero 2 stelle, entro 30 una */
function stima(a,q,lo,hi,vero,dopo){let g=lo;
 a.ctl(`<div class="reg"><label for="rs">${q} <output id="os"></output></label><input id="rs" type="range" min="0" max="1000" step="1" value="0"></div><button class="btn" id="bs">${L('Ecco la mia stima','That’s my guess')}</button>`);
 const up=()=>{g=+(lo*Math.pow(hi/lo,+$('#rs').value/1000)).toPrecision(2);$('#os').value=gr(g,0)};$('#rs').oninput=up;up();
 a.on('bs',()=>{const r=Math.max(g/vero,vero/g),n=r<=3?2:r<=30?1:0;SU[n?'si':'no']();dopo(n,g)})}
const VT=(x,y,t,sz=11,c='#1d1b3a',a='middle',w=700)=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" text-anchor="${a}" font-weight="${w}">${t}</text>`;
const VNOTTE=()=>{const X=h=>20+h*8.5,f=['Kiribati','','','','','Samoa'];let b='';
 for(let i=0;i<6;i++){const h=i*5;b+=`<g class="a-cresci" style="animation-delay:${.3+i*.35}s"><rect x="${X(h)}" y="${34+i*13}" width="${8*8.5}" height="10" rx="5" fill="#2b2f6b"/>${f[i]?VT(X(h)+34,43+i*13,f[i],9,'#ffcb2e'):''}</g>`}
 return `<svg viewBox="0 0 320 175" role="img" aria-label="${L('Le notti dei fusi una dopo l’altra fanno 33 ore','The time zones’ nights one after another add up to 33 hours')}">`
 +VT(160,14,L('Ogni casa: 8 ore di buio. Il giro: 33 ore','Each home: 8 hours of dark. The round: 33 hours'),11)+b
 +`<line class="a-traccia" pathLength="1" x1="20" y1="122" x2="300" y2="122" stroke="#1d1b3a" stroke-width="2"/><path d="M20 117v10M300 117v10" stroke="#1d1b3a" stroke-width="2"/>`
 +VT(20,138,L('24 dic, 8:00','24 Dec, 8 am'),9,'#1d1b3a','start',600)+VT(300,138,L('25 dic, 17:00','25 Dec, 5 pm'),9,'#1d1b3a','end',600)+VT(160,138,L('ora di Londra','London time'),9,'#6b6890','middle',600)
 +`<g class="a-pop" style="animation-delay:2.8s"><rect x="40" y="148" width="240" height="22" rx="11" fill="#ffcb2e"/>`+VT(160,163,L('118.800 s ÷ 1,2 miliardi = 0,0001 s a casa','118,800 s ÷ 1.2 billion = 0.0001 s a home'),10)+`</g></svg>`};
const VDIST=()=>{let d='',p='';const r=n=>{let x=Math.sin(n*99.7)*1e4;return x-Math.floor(x)};
 for(let i=0;i<22;i++){const x=180+r(i)*120,y=30+r(i+50)*100;d+=`<circle class="a-pop" style="animation-delay:${1.2+i*.06}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="3" fill="#ffcb2e"/>`}
 for(let i=0;i<=6;i++)p+=`${190+i*17},${i%2?125:35} `;
 return `<svg viewBox="0 0 320 185" role="img" aria-label="${L('Un quadrato di 330 metri per casa; il giro a zig-zag nella fascia di notte','A 330-metre square per home; the zigzag round through the night strip')}">`
 +`<rect class="a-pop" x="20" y="30" width="100" height="100" fill="#e8f1ff" stroke="#2f6fd6" stroke-width="2" stroke-dasharray="5 4"/><g class="a-pop" style="animation-delay:0.5s"><path d="M58 92l12-11 12 11v14H58z" fill="#e0453a"/><rect x="66" y="96" width="8" height="10" fill="#1d1b3a"/></g>`
 +VT(70,22,'330 m',11)+VT(70,146,L('1 casa ogni 330×330 m','1 home per 330×330 m'),10)+VT(70,160,L('9 case per km²','9 homes per km²'),10,'#2f6fd6')
 +`<polygon class="a-pop" style="animation-delay:.9s" points="190,25 310,25 290,135 170,135" fill="#2b2f6b"/>${d}<polyline class="a-traccia" style="animation-delay:2.4s;animation-duration:2.4s" pathLength="1" points="${p}" fill="none" stroke="#fff" stroke-width="2.5"/>`
 +VT(240,146,L('zig-zag: 230 → 300 m','zigzag: 230 → 300 m'),10)+VT(240,160,L('+30% e salti sul mare','+30% and hops over the sea'),10,'#6b6890',undefined,600)
 +`<g class="a-pop" style="animation-delay:4.9s"><rect x="30" y="166" width="260" height="18" rx="9" fill="#ffcb2e"/>`+VT(160,179,L('300 m ÷ 0,0001 s = 3.000 km/s = 1% della luce','300 m ÷ 0.0001 s = 3,000 km/s = 1% of light'),10)+`</g></svg>`};
const VFUGA=()=>{const cx=80,cy=175,R=80,top=cy-R-8;
 const st=(d,c,dl,w=2.5)=>`<path class="a-traccia" style="animation-delay:${dl}s;animation-duration:1.6s" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 const vol=`M${cx} ${top} L330 ${top-40}`;
 return `<svg viewBox="0 0 320 185" role="img" aria-label="${L('A 8 km/s si gira intorno alla Terra, a 11,2 km/s si scappa, a 3.000 km/s si va dritti nello spazio','At 8 km/s you circle the Earth, at 11.2 km/s you escape, at 3,000 km/s you fly straight into space')}">`
 +`<rect width="320" height="185" fill="#141a44"/>`+[[30,20],[150,14],[260,30],[300,90],[200,50],[120,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')
 +`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#2f6fd6"/><path d="M30 130c20-14 40-6 50 6s30 4 44-8" fill="none" stroke="#63d471" stroke-width="14" stroke-linecap="round"/>`
 +st(`M${cx} ${top} A${R+8} ${R+8} 0 0 1 ${cx+R+8} ${cy}`,'#9fc2ff',.3,2)
 +st(`M${cx} ${top} C150 ${top} 210 ${top+20} 300 ${top+70}`,'#ffcb2e',1.6)
 +st(vol,'#ff6b5e',2.9,3)
 +`<g class="a-pop" style="animation-delay:.9s">${VT(174,150,L('8 km/s: gira intorno','8 km/s: goes round'),9,'#9fc2ff','start')}</g>`
 +`<g class="a-pop" style="animation-delay:2.2s">${VT(312,180,L('11,2 km/s: scappa','11.2 km/s: escapes'),9,'#ffcb2e','end')}</g>`
 +`<g class="a-pop" style="animation-delay:3.5s">${VT(250,80,L('3.000 km/s: dritto nello spazio','3,000 km/s: straight into space'),10,'#ff6b5e')}</g>`
 +`<circle r="5" fill="#e0453a" stroke="#fff" stroke-width="1.5"><animateMotion path="${vol}" begin="3s" dur="1.2s" fill="freeze" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 1 1"/></circle>`
 +`<g class="a-pop" style="animation-delay:4.6s"><rect x="8" y="6" width="204" height="28" rx="10" fill="#ffcb2e"/>`
 +VT(110,18,L('Per restare sulla curva della Terra','To stay on the Earth’s curve'),9)+VT(110,29,L('servirebbero 147.000 g, sempre','he would need 147,000 g, all the time'),9)+`</g></svg>`};
const VSACCO=()=>{const n=Math.round(PIR);let p='';
 for(let i=0;i<n;i++){const x=150+(i%6)*28,y=112+Math.floor(i/6)*38;p+=`<path class="a-pop" style="animation-delay:${2.2+i*.18}s" d="M${x} ${y}l13-26 13 26z" fill="#e0b25a" stroke="#a87a2a" stroke-width="1"/>`}
 return `<svg viewBox="0 0 320 185" role="img" aria-label="${L(`Un regalo da 9 litri per 2,4 miliardi di bambini riempie ${n} piramidi`,`A 9-litre gift for 2.4 billion children fills ${n} pyramids`)}">`
 +`<g class="a-pop" style="animation-delay:.2s"><path d="M30 70l30-14 30 14-30 14z" fill="#ff9ac8"/><path d="M30 70v20l30 14V84z" fill="#e0457f"/><path d="M90 70v20l-30 14V84z" fill="#ff6aa8"/></g>`
 +VT(60,40,'30×30×10 cm',10)+VT(60,122,L('1 regalo: 1 kg, 9 litri','1 gift: 1 kg, 9 litres'),10)
 +`<g class="a-pop" style="animation-delay:.9s">${VT(60,145,L('× 2,4 miliardi','× 2.4 billion'),12,'#e0457f')}${VT(60,160,L('+40% di spazi vuoti','+40% gaps'),9,'#6b6890',undefined,600)}</g>`
 +`<path class="a-traccia" style="animation-delay:1.4s;animation-duration:.6s" pathLength="1" d="M108 90h30m-7-6 7 6-7 6" fill="none" stroke="#1d1b3a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
 +p+VT(232,30,L('Grande Piramide: 2,6 milioni di m³','Great Pyramid: 2.6 million m³'),9,'#6b6890')
 +`<g class="a-pop" style="animation-delay:${2.4+n*.18}s"><rect x="110" y="160" width="204" height="20" rx="10" fill="#ffcb2e"/>${VT(212,174,L(`${nf(VOLR/1e6)} milioni di m³ = ${n} piramidi`,`${nf(VOLR/1e6)} million m³ = ${n} pyramids`),10)}</g></svg>`};
const T=[
/* 1 ------------------------------------------------------------------ */
{k:'lista',c:'#2b3a8c',tit:L('La lista','The list'),
 storia:[
  [()=>cielo('#2b3a8c')+casa(170,330,1.5,'#4cc4f0',1)+pers('babbo',420,300,2)+G(560,250,1.4,R(-30,-60,60,150,'#fff',6)+LN('M-18-40h36M-18-24h36M-18-8h28M-18 8h36M-18 24h30M-18 40h36M-18 56h22',INK,4)+C(-30,-60,9,ORO)+C(-30,90,9,ORO)),
   L('È la vigilia di Natale. Babbo Natale apre la sua lista: dentro ci sono i nomi di <b>tutti</b> i bambini del mondo.','It is Christmas Eve. Santa opens his list: it holds the names of <b>every</b> child in the world.')],
  [()=>cielo('#2b3a8c')+pers('tilde',300,300,2.2)+pers('babbo',560,300,1.8,0),
   L('L’elfa Tilde, l’ingegnera del Polo Nord, si mette gli occhialoni: «Prima di partire facciamo i conti. Quanti sono?»','Tilde the elf, the North Pole’s engineer, puts on her goggles: “Before we leave, let’s do the maths. How many are there?”')]],
 dom:{q:L('Quanti bambini e ragazzi ci sono nel mondo?','How many children are there in the world?'),
  o:[L('2 milioni','2 million'),L('2,4 miliardi','2.4 billion'),L('240 miliardi','240 billion')],ok:1,
  h:[L('Di più: solo in Italia sono circa 9 milioni.','More: Italy alone has about 9 million.'),'',L('Di meno: in tutto il mondo le persone sono circa 8 miliardi, grandi compresi.','Fewer: the whole world has about 8 billion people, adults included.')]},
 gioco(a){
  const LV=[[2,L('La tua casa','Your home')],[60,L('La tua via','Your street')],[3000,L('Il tuo paese','Your town')],[9e6,L('Un paese come l’Italia','A country like Italy')],[BIMBI,L('Il mondo','The world')]];
  let k=0,mostra=2;
  const vista=k=>k===0?casa(330,320,2.2,'#4cc4f0',1,1)
   :k===1?[0,1,2,3,4].map(i=>casa(90+i*120,330,1,['#ff7ab8','#4cc4f0','#ffcb2e','#63d471','#ff8a3d'][i],1,1)).join('')
   :k===2?Array.from({length:24},(_,i)=>casa(70+(i%8)*68+(i>>3)%2*30,250+(i>>3)*50,.45,['#ff7ab8','#4cc4f0','#ffcb2e','#63d471'][i%4],1)).join('')
   :k===3?P('M290 120L330 110L360 140L380 190L420 240L470 280L500 300L486 320L450 300L430 330L400 320L380 270L340 230L300 190L280 150Z','#63d471')+P('M380 350L430 340L440 370L390 378Z','#63d471')+P('M260 260L290 250L296 300L266 310Z','#63d471')+Array.from({length:40},(_,i)=>C(300+(i*37)%180,140+(i*53)%190,2.5,'#ffe27a')).join('')
   :C(330,230,150,'#2f6fd6')+P('M240 140C270 110 320 120 330 160C340 200 290 220 280 260C270 300 230 280 220 240C210 200 220 160 240 140Z','#63d471')+P('M360 110C410 100 460 140 450 190C440 230 400 220 390 260C380 300 350 320 340 290C330 250 360 220 350 180C345 150 340 120 360 110Z','#63d471')+P('M290 320C320 310 350 330 340 360C320 372 296 360 290 320Z','#63d471')+Array.from({length:70},(_,i)=>C(200+(i*41)%260,100+(i*67)%260,2,'#ffe27a','opacity=".9"')).join('');
  const scena=()=>{const n=LV[k][0],h=clamp(30+lg(n)*30,30,270);
   a.sc(svg(cielo('#2b3a8c',k<3,0)+`<g>${vista(k)}</g>`
    +G(690,40,1,R(-44,0,88,h,'#fff',8)+Array.from({length:Math.floor((h-20)/14)},(_,i)=>R(-30,14+i*14,40+((i*7)%20),5,'#c4cde4',2)).join('')+R(-52,h-6,104,14,ORO,7)+R(-52,-8,104,14,ORO,7))
    +TX(690,h+82,lungh(n/100),22,'#fff')+TX(690,h+106,L('di lista','of list'),16,'#fff','middle',700)
    +R(24,22,330,78,'#00000040',20)+TX(44,58,LV[k][1],22,'#fff','start')+`<text x="44" y="90" font-family="Chango" font-size="30" fill="${ORO}" id="cnt">${gr(mostra)}</text>`,L('La vista si allarga','The view zooms out')))};
  const conta=n0=>{const n1=LV[k][0],t0=performance.now();a.loop(t=>{const p=Math.min(1,(t-t0)/900),v=n0*Math.pow(n1/n0,1-Math.pow(1-p,3));const e=$('#cnt');if(e)e.textContent=gr(v);if(p>=1){mostra=n1;return false}})};
  const passo=()=>{
   if(k<LV.length-1){const n0=LV[k][0];k++;SU.su();scena();conta(n0);
    a.msg(k<4?L(`${LV[k][1]}: <b>${gr(LV[k][0])}</b> bambini. Se ogni nome occupa un centimetro, la lista è lunga ${lungh(LV[k][0]/100)}.`,`${LV[k][1]}: <b>${gr(LV[k][0])}</b> children. If every name takes one centimetre, the list is ${lungh(LV[k][0]/100)} long.`)
     :L(`Il mondo: <b>2,4 miliardi</b> di bambini e ragazzi, in circa 1,2 miliardi di case. La lista è lunga <b>24.000 km</b>: più di metà del giro della Terra.`,`The world: <b>2.4 billion</b> children, in about 1.2 billion homes. The list is <b>24,000 km</b> long: more than half the way round the Earth.`));
    if(k===4)a.dopo(900,()=>{a.msg($('#msg').innerHTML+L('<br><b>Sfida:</b> Babbo ha una notte sola, 33 ore. Quanti nomi al secondo deve leggere per finire la lista?','<br><b>Challenge:</b> Santa has a single night, 33 hours. How many names a second must he read to finish the list?'));
     stima(a,L('Nomi al secondo','Names a second'),1,1e7,BIMBI/(33*3600),(n,g)=>{
      a.msg(L(`Hai detto ${gr(g,0)}. Ne servono <b>20.000 al secondo</b>. ${n===2?'Bravo, ci sei andato vicino!':n?'Non lontano.':'Molto lontano!'} Leggendone uno al secondo ci vorrebbero ${anni(BIMBI)}.`,`You said ${gr(g,0)}. It takes <b>20,000 a second</b>. ${n===2?'Well done, very close!':n?'Not far off.':'Way off!'} Reading one a second would take ${anni(BIMBI)}.`));
      a.ctl(`<button class="btn oro" id="b2">${L('Il verdetto','The verdict')}</button>`);a.on('b2',()=>a.fine(n))})})}};
  scena();a.msg(L('Due bambini dormono in questa casa. Allarga la vista e conta quanti sono in tutto.','Two children sleep in this house. Zoom out and count how many there are in all.'));
  a.msg(L('Due bambini dormono in questa casa. <b>Tieni premuto</b> il tasto (o lo spazio) e la vista si allarga da sola: guarda quanto crescono i bambini.','Two children sleep in this house. <b>Hold down</b> the button (or space) and the view zooms out by itself: watch the children add up.'));
  a.ctl(`<button class="btn" id="b0">${L('Tieni premuto: allarga','Hold: zoom out')}</button>`);
  let tz=null;const giu1=e=>{if(tz||k>=LV.length-1)return;e&&e.preventDefault();passo();tz=setInterval(()=>{if(k>=LV.length-1){clearInterval(tz);tz=null;return}passo()},1100)},su1=()=>{clearInterval(tz);tz=null};
  const b0=$('#b0');b0.onpointerdown=giu1;b0.onpointerup=su1;b0.onpointerleave=su1;b0.oncontextmenu=e=>e.preventDefault();
  const kd1=e=>{if($('#play').hidden||cur!==0||!$('#b0'))return removeEventListener('keydown',kd1);if(e.code==='Space'&&!e.repeat)giu1(e)},ku1=e=>{if(e.code==='Space')su1()};
  addEventListener('keydown',kd1);addEventListener('keyup',ku1)},
 ver:()=>({tb:L('Il primo problema','The first problem'),big:L('2,4 miliardi','2.4 billion'),sub:L('di bambini, in 1,2 miliardi di case','children, in 1.2 billion homes'),
  cmp:L('Una lista lunga 24.000 km. Per leggerla, un nome al secondo, servono 76 anni.','A list 24,000 km long. Reading one name a second takes 76 years.'),
  reg:L('Numeri grandi. Mille volte mille fa un milione. Mille milioni fanno un miliardo. Per capire un numero grande si confronta con cose che conosci, come i chilometri o gli anni.','Big numbers. A thousand thousands make a million. A thousand millions make a billion. To grasp a big number, compare it with things you know, like kilometres or years.'),
  mis:L('Eppure Babbo Natale la conosce tutta. Come fa?','Yet Santa knows it all. How does he do it?')})},
/* 2 ------------------------------------------------------------------ */
{k:'notte',c:'#16204f',tit:L('Una sola notte','One single night'),
 storia:[
  [()=>R(0,0,800,450,'#16204f')+C(400,225,150,'#2f6fd6')+P('M400 75A150 150 0 0 1 400 375Z','#0d1438','opacity=".8"')+C(250,225,0,'#fff')+TX(220,420,L('giorno','day'),26,ORO)+TX(580,420,L('notte','night'),26,'#fff')+pers('babbo',610,180,1,0),
   L('Babbo parte quando i bambini dormono. Ma quando in Italia è notte, dall’altra parte del mondo è giorno: la Terra gira e la notte si sposta.','Santa leaves while children sleep. But when it is night in Italy, it is day on the other side of the world: the Earth spins and the night moves.')],
  [()=>R(0,0,800,450,'#16204f')+STELLE.map(([x,y])=>C(x.toFixed(0),y.toFixed(0),1.5,'#fff')).join('')+pers('tilde',220,300,2)+G(520,250,1.3,`<g class="bob">${slitta()}</g>`)+LN('M680 250H760M700 230H770',ORO,6),
   L('Tilde ha un trucco: «Voliamo verso ovest, insieme alla notte. Comincia nell’oceano Pacifico, all’isola di Kiribati, e finisce alle Samoa.»','Tilde has a trick: “Let’s fly west, together with the night. It starts in the Pacific Ocean, on Kiribati, and ends in Samoa.”')]],
 dom:{q:L('Volando insieme alla notte, quante ore ha Babbo per tutte le case?','Flying with the night, how many hours does Santa have for all the homes?'),
  o:[L('8 ore','8 hours'),L('33 ore','33 hours'),L('Una settimana','A week')],ok:1,
  h:[L('Di più: volando verso ovest, la notte dura di più.','More: flying west, the night lasts longer.'),'',L('Di meno: a un certo punto la notte di Natale finisce anche nell’ultima isola.','Less: at some point Christmas night ends even on the last island.')]},
 gioco(a){
  const mappa=x=>R(0,0,800,450,'#2f6fd6')+P('M60 110C120 80 200 100 210 160C214 200 170 210 180 260C190 310 150 380 130 400C110 360 120 300 90 270C50 240 40 160 60 110Z','#63d471')
   +P('M330 100C380 80 430 110 420 150C470 140 520 90 600 100C680 110 720 160 700 200C680 240 620 230 600 260C560 230 520 260 480 250C460 290 450 340 420 360C390 330 380 280 360 250C330 240 320 200 340 170C320 150 310 120 330 100Z','#63d471')
   +P('M640 300C670 290 710 300 712 330C700 350 660 352 640 330Z','#63d471')+`<g id="nt" transform="translate(${x} 0)"><polygon points="-90,0 500,0 380,450 50,450" fill="#0d1438" opacity=".72"/></g>`;
  const sA=()=>a.sc(svg(mappa(800)+G(760,230,.55,slitta(),'id="sl"')+R(20,20,250,70,'#00000055',18)+`<text x="40" y="66" font-family="Chango" font-size="30" fill="${ORO}" id="ore">0 ${L('ore','hours')}</text>`,L('Mappa del mondo con la notte che si sposta','World map with the night moving')));
  sA();a.msg(L('Il mondo visto dall’alto. Premi il tasto e segui la notte da est a ovest.','The world from above. Press the button and follow the night from east to west.'));
  a.ctl(`<button class="btn" id="b0">${L('Vola con la notte','Fly with the night')}</button>`);
  a.on('b0',()=>{a.ctl('');SU.campanelli();const t0=performance.now();a.loop(t=>{const p=Math.min(1,(t-t0)/4200),x=800-p*1000;
   $('#nt').setAttribute('transform',`translate(${x} 0)`);const y=230+Math.sin(p*46)*150;$('#sl').setAttribute('transform',`translate(${clamp(x+190-(y-230)*.3,60,760)} ${y}) scale(.55)`);$('#ore').textContent=Math.round(p*33)+' '+L('ore','hours');
   if(p>=1){a.msg(L('<b>33 ore</b>: alle 22 a Kiribati, il primo posto dove è Natale, fino alle 6 del mattino alle Samoa, l’ultimo. Ogni casa ha solo le sue 8 ore di buio, e la notte è una fascia storta: a dicembre al Polo Nord è sempre buio, al Sud è estate e le notti sono corte. Così Babbo fa su e giù da nord a sud mentre la fascia scivola verso ovest. Prova tu a consegnare!','<b>33 hours</b>: from 10 pm on Kiribati, the first place to reach Christmas, to 6 am in Samoa, the last. Each home only has its own 8 hours of dark, and the night is a slanted strip: in December the North Pole is dark all day, the south is in summer with short nights. So Santa zigzags north to south while the strip slides west. Try delivering yourself!'));
    a.ctl(`<button class="btn" id="b1">${L('Consegna più regali che puoi','Deliver as many gifts as you can')}</button>`);a.on('b1',gara);return false}})});
  function gara(){
   let n=0,fine=performance.now()+10000;const col=['#ff7ab8','#4cc4f0','#ffcb2e','#63d471','#ff8a3d','#c8a6ff'];
   const disegna=()=>a.sc(svg(cielo('#16204f',1,0)+col.map((c,i)=>`<g data-h="${i}" style="cursor:pointer">${casa(110+(i%3)*290,190+(i>>1&0)+(i>2?180:0),1.1,c,0)}</g>`).join('')
    +R(20,14,760,22,'#ffffff30',11)+`<rect id="tb" x="20" y="14" width="760" height="22" rx="11" fill="${ORO}"/>`+TX(400,80,'',34,'#fff').replace('<text','<text id="cn"'),L('Sei case: toccale per consegnare','Six homes: tap them to deliver')));
   disegna();a.msg(L('Tocca le case più in fretta che puoi: ogni tocco è un regalo. Hai 10 secondi. <b>Sfida:</b> 25 regali per una stella, 45 per due.','Tap the homes as fast as you can: every tap is a gift. You have 10 seconds. <b>Challenge:</b> 25 gifts for one star, 45 for two.'));
   a.ctl(`<button class="btn kb" id="kb">${L('Consegna (anche con la barra spaziatrice)','Deliver (space bar works too)')}</button>`);
   const dai=h=>{if(performance.now()>fine)return;n++;SU.tic();$('#cn').textContent=n;const g=$(`[data-h="${h}"] rect:nth-of-type(5)`);if(g){g.setAttribute('fill','#ffe27a');setTimeout(()=>g.setAttribute('fill','#24305f'),260)}
    const x=110+(h%3)*290+29,y=(h>2?370:190)-86,sv=$('#sc svg');if(sv){sv.insertAdjacentHTML('beforeend',`<g transform="translate(${x} ${y})"><g>${R(-11,-11,22,22,['#ff7ab8','#ffcb2e','#63d471','#4cc4f0'][n%4],4)+LN('M0-11V11M-11 0H11','#fff',3)}<animateTransform attributeName="transform" type="translate" values="0 0;0 -70" dur=".6s" fill="freeze"/><animate attributeName="opacity" values="1;1;0" dur=".6s" fill="freeze"/></g></g>`);const z=sv.lastElementChild;setTimeout(()=>z.remove(),700)}};
   $('#sc').onpointerdown=e=>{const g=e.target.closest('[data-h]');if(g){e.preventDefault();dai(+g.dataset.h)}};
   a.on('kb',()=>dai(rnd(6)));
   a.loop(t=>{const r=Math.max(0,fine-t);$('#tb').setAttribute('width',760*r/10000);if(r<=0){$('#sc').onpointerdown=null;esito(n);return false}})}
  let top=0;function esito(n){const r=n/10,y=CASE/Math.max(r,.1);top=Math.max(top,n);
   a.msg(L(`Hai consegnato <b>${n}</b> regali in 10 secondi: ${nf(r,1)} al secondo. Babbo ne deve fare <b>10.000 al secondo</b>: al tuo ritmo finiresti tra ${anni(y)}.`,`You delivered <b>${n}</b> gifts in 10 seconds: ${nf(r,1)} a second. Santa must do <b>10,000 a second</b>. At your pace you would finish in ${anni(y)}.`));
   a.ctl(`<button class="btn oro" id="b2">${L('Il verdetto','The verdict')}</button><button class="btn alt" id="b3">${L('Riprova','Try again')}</button>`);a.on('b2',()=>a.fine(top>=45?2:top>=25?1:0));a.on('b3',gara)}},
 ver:()=>({big:L('0,0001 secondi','0.0001 seconds'),sub:L('per ogni casa','for each home'),
  cmp:L('33 ore divise per 1,2 miliardi di case: 10.000 case ogni secondo. Un battito di ciglia dura circa un decimo di secondo: mille volte di più.','33 hours divided by 1.2 billion homes: 10,000 homes every second. A blink lasts about a tenth of a second: a thousand times longer.'),
  conto:VNOTTE(),
  reg:L('Il tempo si divide. Tempo per ogni casa = tempo totale ÷ numero di case. E la Terra gira su se stessa in un giorno: per questo, mentre da una parte è notte, dall’altra è giorno.','Time gets shared. Time per home = total time ÷ number of homes. And the Earth spins once a day: that is why it is night on one side while it is day on the other.'),
  mis:L('Nessuna persona fa 10.000 cose in un secondo.','Nobody does 10,000 things in a second.')})},
/* 3 ------------------------------------------------------------------ */
{k:'sacco',c:'#6a2c91',tit:L('Il sacco','The sack'),
 storia:[
  [()=>cielo('#6a2c91')+pers('babbo',260,300,2)+G(520,320,2.4,P('M-46-14C-66-50-34-84-8-78C18-84 40-56 16-14Z','#c98345')+R(-60,-16,90,20,'#a8683a',8)),
   L('Un regalo per ogni bambino. Babbo li mette tutti nel suo sacco, uno sopra l’altro.','One gift for every child. Santa puts them all in his sack, one on top of the other.')],
  [()=>cielo('#6a2c91')+pers('tilde',260,300,2.2,0)+G(540,330,1.8,R(-60,-10,120,24,'#fff',8)+R(-8,-60,16,52,'#fff',6)+C(0,-70,26,'#fff')+LN('M0-70L14-82',RO,4)),
   L('«Un momento», dice Tilde, e tira fuori la bilancia. «Quanto pesa questo sacco?»','“Hold on,” says Tilde, pulling out her scales. “How heavy is this sack?”')]],
 dom:{q:L('Se ogni regalo pesa 1 chilo, come un pacco di zucchero, quanto pesa il sacco?','If every gift weighs 1 kilo, like a bag of sugar, how heavy is the sack?'),
  o:[L('Come un elefante','Like an elephant'),L('Come 240 Torri Eiffel','Like 240 Eiffel Towers'),L('Come la Luna','Like the Moon')],ok:1,
  h:[L('Di più: i regali sono 2,4 miliardi!','More: there are 2.4 billion gifts!'),'',L('Di meno: la Luna pesa trenta miliardi di volte di più.','Less: the Moon weighs thirty billion times more.')]},
 gioco(a){
  const REG=[[.002,L('Una figurina','A sticker'),'2 g'],[.05,L('Una macchinina','A toy car'),'50 g'],[.3,L('Un peluche','A teddy bear'),'300 g'],[.4,L('Un libro','A book'),'400 g'],[1,L('Un gioco in scatola','A board game'),'1 kg'],[12,L('Una bicicletta','A bicycle'),'12 kg']];
  const icR=[R(-14,-18,28,36,'#ff7ab8',4)+stella(0,0,9,'#fff'),R(-20,-4,40,14,'#4cc4f0',5)+C(-10,12,6,INK)+C(10,12,6,INK)+R(-8,-14,18,12,'#4cc4f0',4),C(0,4,15,'#c98345')+C(-11,-12,7,'#c98345')+C(11,-12,7,'#c98345')+C(-5,0,2.5,INK)+C(5,0,2.5,INK),R(-16,-18,32,36,'#e8343f',3)+R(-12,-18,4,36,'#b81f2b'),R(-20,-14,40,28,'#ffcb2e',3)+LN('M-20-2H20M0-14V14',RO,4),LN('M-12 8L0-6L10 8M0-6H-8M-12 8L-2 8',INK,3)+`<circle cx="-12" cy="8" r="9" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="12" cy="8" r="9" fill="none" stroke="${INK}" stroke-width="3"/>`];
  let prov=new Set();
  const scena=i=>{const m=BIMBI*REG[i][0],e=m/F.eiffel,s=clamp(.8+lg(m/1e6)*.3,.6,1.9),n=Math.min(Math.ceil(e),40);
   const torre=(x,y,f=1)=>G(x,y,.42,`<g ${f<1?`clip-path="inset(${(1-f)*100}% 0 0 0)"`:''}>`+P('M-42 0C-26-40-12-90-7-130L-3-172H3L7-130C12-90 26-40 42 0H24Q0-44-24 0Z','#ffcb2e')+R(-34,-46,68,9,'#ffcb2e',3)+R(-18,-100,36,8,'#ffcb2e',3)+R(-8,-140,16,6,'#ffcb2e',2)+`</g>`);
   a.sc(svg(cielo('#6a2c91',1,0)+G(200,340,1,R(-110,0,220,20,'#fff',8)+R(-16,-26,32,28,'#fff',4)+G(0,-30,s,P('M-46-14C-66-50-34-84-8-78C18-84 40-56 16-14Z','#c98345')+R(-60,-16,90,20,'#a8683a',8)+stella(-10,-44,12,'#fff')))
    +TX(200,410,nf(m/1000)+' '+L('tonnellate','tonnes'),26,INK)
    +Array.from({length:n},(_,j)=>torre(440+(j%10)*34,190+Math.floor(j/10)*76,j===n-1&&e<1?e:1)).join('')
    +TX(600,66,e<1?L(`${nf(e*100)}% di una Torre Eiffel`,`${nf(e*100)}% of an Eiffel Tower`):L(`${nf(e)} Torri Eiffel`,`${nf(e)} Eiffel Towers`),24,'#fff')+(e>40?TX(600,92,L('qui ne vedi solo 40','only 40 shown here'),16,'#fff','middle',700):''),L('Il sacco sulla bilancia e le Torri Eiffel che pesano uguale','The sack on the scales and the Eiffel Towers that weigh the same')))};
  scena(4);
  a.msg(L('Tocca un regalo sul nastro: tutti i bambini ricevono quello. La Torre Eiffel pesa 10.100 tonnellate. <b>Sfida: trova un regalo con cui il sacco pesa meno di una Torre Eiffel.</b> Al primo colpo vale due stelle.','Tap a gift on the belt: every child gets that one. The Eiffel Tower weighs 10,100 tonnes. <b>Challenge: find a gift that makes the sack lighter than one Eiffel Tower.</b> First try is worth two stars.'));
  a.ctl(`<div class="sce vh">${REG.map((r,i)=>`<button data-i="${i}" aria-pressed="${i===4}"><svg viewBox="-24 -24 48 48" aria-hidden="true">${icR[i]}</svg><span>${r[1]}<small>${r[2]}</small></span></button>`).join('')}</div>`);
  const nastro=()=>{if(prov.has(0))return;const t0=performance.now(),ord=[0,1,2,3,4,5].sort(()=>Math.random()-.5);
   a.sc(svg(cielo('#6a2c91',1,0)+G(130,330,1.3,P('M-46-14C-66-50-34-84-8-78C18-84 40-56 16-14Z','#c98345')+R(-60,-16,90,20,'#a8683a',8))+R(0,380,800,26,'#2a1d3a')+R(0,376,800,6,'#ffffff40')
    +TX(470,80,L('Tocca il regalo da mettere nel sacco','Tap the gift to put in the sack'),26,'#fff')+`<g id="ns">${ord.map((i,j)=>`<g data-i="${i}" style="cursor:pointer" transform="translate(${260+j*95} 330)"><circle r="42" fill="#ffffff26"/><g transform="scale(1.9)">${icR[i]}</g><text y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${REG[i][2]}</text></g>`).join('')}</g>`,L('I regali sul nastro','The gifts on the belt')));
   $('#ns').onpointerdown=e=>{const g=e.target.closest('[data-i]');if(g){e.preventDefault();$$('.sce button')[+g.dataset.i].click()}};
   a.loop(t=>{const n=$('#ns');if(!n)return false;const p=(t-t0)/1000;n.querySelectorAll('[data-i]').forEach((g,j)=>{const x=((260+j*100-p*(150+prov.size*40))%600+600)%600+240;g.setAttribute('transform',`translate(${x.toFixed(0)} ${(330-Math.abs(Math.sin(p*3+j))*8).toFixed(0)})`)})})};
  $$('.sce button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;prov.add(i);$$('.sce button').forEach(x=>x.setAttribute('aria-pressed',x===b));scena(i);const m=BIMBI*REG[i][0];
   if(i===0){SU.si();a.msg(L(`Sì! Con le figurine il sacco pesa <b>${nf(m/1000)} tonnellate</b>: metà Torre Eiffel. Ed è il regalo più piccolo che ci sia.`,`Yes! With stickers the sack weighs <b>${nf(m/1000)} tonnes</b>: half an Eiffel Tower. And that is the smallest gift there is.`));
    $('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;const st=prov.size<=1?2:prov.size<=3?1:0;a.on('b9',()=>a.fine(st))}
   else{SU.giu();a.msg(L(`${REG[i][1]} per tutti: il sacco pesa <b>${grd(m/1000)} tonnellate</b>, come ${gr(m/F.eiffel)} Torri Eiffel.`,`${REG[i][1]} for everyone: the sack weighs <b>${gr(m/1000)} tonnes</b>, like ${gr(m/F.eiffel)} Eiffel Towers.`)+(prov.size>2?L(' Prova il regalo più leggero di tutti.',' Try the lightest gift of all.'):''));setTimeout(()=>{if(cur===2&&!prov.has(0))nastro()},2600)}});
  nastro()},
 ver:()=>({big:L('2,4 milioni di tonnellate','2.4 million tonnes'),sub:L('con regali da un chilo','with one-kilo gifts'),
  cmp:L(`Pesa come 238 Torri Eiffel. In scatole da 30×30×10 cm, con gli spazi fra l’una e l’altra, riempie ${nf(Math.round(PIR))} Grandi Piramidi d’Egitto.`,`It weighs as much as 238 Eiffel Towers. In 30×30×10 cm boxes, with the gaps between them, it fills ${nf(Math.round(PIR))} Great Pyramids of Egypt.`),
  conto:VSACCO(),
  reg:L('Massa: quanta materia c’è in una cosa. Tante cose leggere tutte insieme fanno una massa enorme. Massa totale = massa di un regalo × numero dei regali.','Mass: how much matter there is in a thing. Lots of light things together make a huge mass. Total mass = mass of one gift × number of gifts.'),
  mis:L('Nessuna slitta regge 238 Torri Eiffel.','No sleigh can hold 238 Eiffel Towers.')})},
/* 4 ------------------------------------------------------------------ */
{k:'renne',c:'#0f6b5a',tit:L('Le renne','The reindeer'),
 storia:[
  [()=>cielo('#0f6b5a')+G(560,320,1.6,slitta())+pers('renna',250,320,1.5),
   L('Il sacco è sulla slitta. Ora servono le renne per tirarla.','The sack is on the sleigh. Now the reindeer have to pull it.')],
  [()=>cielo('#0f6b5a')+pers('renna',300,320,2.2,0)+pers('tilde',600,310,1.6,0,'bob',1),
   L('La renna Cometa sbuffa: «Una renna vera tira una slitta di circa 130 chili. Il sacco ne pesa 2,4 miliardi. Quante ne servono?»','Comet the reindeer snorts: “A real reindeer pulls a sleigh of about 130 kilos. The sack weighs 2.4 billion. How many of us does it take?”')]],
 dom:{q:L('Quante renne servono per tirare il sacco?','How many reindeer does it take to pull the sack?'),
  o:[L('Nove, come nelle storie','Nine, like in the stories'),L('Circa 18 milioni','About 18 million'),L('Mille miliardi','A trillion')],ok:1,
  h:[L('Molte di più: nove renne tirano poco più di mille chili.','Far more: nine reindeer pull just over a thousand kilos.'),'',L('Di meno: 130 chili per renna, 2,4 miliardi di chili in tutto. Dividi!','Fewer: 130 kilos per reindeer, 2.4 billion kilos in all. Divide!')]},
 gioco(a){
  const need=F.renne(BIMBI*1);let n=9,via=false,best=Infinity;
  const scena=()=>{const f=n*F.trainoRenna,p=clamp(lg(f)/lg(BIMBI+120),0,1);let h;
   if(n<4000)h=cielo('#0f6b5a')+G(650,330,1.3,slitta(),'id="sl"')+Array.from({length:Math.min(n,8)},(_,i)=>pers('renna',520-i*70,340,.55,n>=need?1:-1,'bob')).join('')
    +(n>8?R(0,300,520-8*70+40,70,'#7f4b25',30)+TX(90,345,`+${nf(n-8)}`,26,'#fff'):'')
   else{const fr=clamp(n*F.lunRenna/F.equatore,0,1);
    h=R(0,0,800,450,'#0f6b5a')+STELLE.map(([x,y])=>C(x.toFixed(0),y.toFixed(0),1.5,'#fff')).join('')+C(400,225,150,'#2f6fd6')+P('M300 140C330 110 380 120 390 160C400 200 350 220 340 260C330 300 290 280 280 240C270 200 280 160 300 140Z','#63d471')
     +`<ellipse cx="400" cy="225" rx="160" ry="34" fill="none" stroke="#ffffff40" stroke-width="10"/><ellipse cx="400" cy="225" rx="160" ry="34" fill="none" stroke="${BR}" stroke-width="12" stroke-dasharray="${(fr*1060).toFixed(0)} 2000" pathLength="1060"/>`
     +TX(400,420,L(`fila di renne: ${lungh(n*F.lunRenna)}`,`reindeer line: ${lungh(n*F.lunRenna)}`),24,'#fff')}
   a.sc(svg(h+R(20,20,370,64,'#00000050',18)+R(36,50,338,16,'#ffffff40',8)+R(36,50,338*p,16,p>=1?'#63d471':ORO,8)+TX(36,42,L(`${grd(n)} renne`,`${gr(n)} reindeer`),20,'#fff','start'),L('Le renne in fila davanti alla slitta','The reindeer lined up in front of the sleigh')))};
  const prova=()=>{scena();
   if(n>=need){best=Math.min(best,n);if(!via){via=true;SU.campanelli()}else SU.si();const ok=n<=need*1.5;
    a.msg(L(`Con ${grd(n)} renne la slitta si muove! Ne bastano <b>${gr(need)}</b>: in fila sarebbero lunghe ${lungh(need*F.lunRenna)}, quasi il giro della Terra. `,`With ${gr(n)} reindeer the sleigh moves! <b>${gr(need)}</b> are enough: in single file they would be ${lungh(need*F.lunRenna)} long, almost round the Earth. `)
     +(ok?L('Sfida vinta: quasi nessuna renna sprecata.','Challenge won: hardly a reindeer wasted.'):L(`Ne hai ${gr(n-need)} di troppo: prova a dimezzarle.`,`You have ${gr(n-need)} too many: try halving them.`)));
    if(!$('#b9')){$('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;a.on('b9',()=>a.fine(best<=need*1.5?2:1))}}
   else{const g=$('#sl');if(g)g.classList.add('trema');SU.no();a.msg(L(`${grd(n)} renne tirano ${grd(n*F.trainoRenna)} chili. Il sacco ne pesa 2,4 miliardi: la slitta non si muove.`,`${gr(n)} reindeer pull ${gr(n*F.trainoRenna)} kilos. The sack weighs 2.4 billion: the sleigh won’t budge.`))}};
   let corre=null;
   const ancora=()=>{a.ctl(`<button class="btn" id="b0">${L('Riprova','Try again')}</button>`);a.on('b0',corsa,true)};
   const corsa=()=>{if(corre)return;n=9;scena();a.ctl(`<button class="btn oro" id="bt">${L('Tirate!','Pull!')}</button>`);let k=0,tl=performance.now();corre={on:true};const cc=corre;
    a.msg(L('Le renne raddoppiano da sole, sempre più in fretta di quanto pensi. <b>Premi «Tirate!» appena sono abbastanza</b>: troppo presto la slitta non si muove, troppo tardi sprechi renne.','The reindeer double by themselves, faster than you think. <b>Press “Pull!” as soon as there are enough</b>: too early the sleigh won’t move, too late you waste reindeer.'));
    a.on('bt',()=>{cc.on=false;corre=null;prova();ancora()},true);
    a.loop(t=>{if(!cc.on)return false;if(t-tl>420){tl=t;k++;n=9*Math.pow(2,k);SU.tic();scena();if(k>=30){cc.on=false;corre=null;prova();ancora();return false}}})};
  scena();a.msg(L('Babbo ha nove renne. Prova a partire, poi moltiplicale finché la slitta si muove. <b>Sfida:</b> non più della metà di renne in più di quelle che servono.','Santa has nine reindeer. Try to leave, then multiply them until the sleigh moves. <b>Challenge:</b> no more than half again as many reindeer as needed.'));
   a.msg(L('Babbo ha nove renne e il sacco pesa 2,4 milioni di tonnellate. Ogni renna tira 130 chili.','Santa has nine reindeer and the sack weighs 2.4 million tonnes. Each reindeer pulls 130 kilos.'));
   a.ctl(`<button class="btn oro" id="b0">${L('Via! Le renne raddoppiano','Go! The reindeer double')}</button>`);a.on('b0',corsa,true)},
 ver:()=>({big:L('18 milioni di renne','18 million reindeer'),sub:L('per tirare il sacco','to pull the sack'),
  cmp:L('Messe in fila sarebbero lunghe 37.000 km: quasi quanto il giro della Terra all’equatore, che è 40.000 km.','In single file they would stretch 37,000 km: almost the 40,000 km round the Earth at the equator.'),
  reg:L('Forza: per muovere una cosa bisogna tirarla o spingerla. Più massa c’è, più forza serve. E ogni renna ha una forza sola.','Force: to move a thing you must pull or push it. The more mass, the more force it takes. And each reindeer has only so much.'),
  mis:L('Eppure nelle storie le renne sono solo nove.','And yet in the stories there are only nine reindeer.')})},
/* 5 ------------------------------------------------------------------ */
{k:'volo',c:'#2f8fd0',tit:L('Le renne volano?','Can reindeer fly?'),
 storia:[
  [()=>cielo('#2f8fd0',1,0)+pers('renna',400,320,2,-1)+G(620,120,1.6,P('M-30 6C-20-24 10-30 30-24C14-18 8-4 6 10C0 2-16 2-30 6Z','#fff')+C(-36,4,8,'#fff')),
   L('Ancora un problema: per volare gli uccelli hanno le ali. Le renne no.','Another problem: birds have wings to fly. Reindeer don’t.')],
  [()=>cielo('#2f8fd0',1,0)+pers('tilde',260,300,2.2)+G(560,240,1.2,`<g class="bob">${LN('M-80 0Q0-40 80 0',ORO,8)}${LN('M0 60V-10M-14 4L0-14L14 4','#fff',8)}${LN('M0-40V50M-14 36L0 54L14 36',RO,8)}</g>`),
   L('Tilde spiega: «Per stare in aria, l’aria deve spingere verso l’alto quanto il peso tira verso il basso. Costruiamo delle ali!»','Tilde explains: “To stay up, the air must push upwards as hard as the weight pulls down. Let’s build some wings!”')]],
 dom:{q:L('Quanto pesa l’uccello più pesante che riesce a volare?','How heavy is the heaviest bird that can fly?'),
  o:[L('2 chili','2 kilos'),L('21 chili','21 kilos'),L('500 chili','500 kilos')],ok:1,
  h:[L('Di più: un cigno ne pesa già più di 10.','More: a swan already weighs over 10.'),'',L('Di meno: nessun animale così pesante riesce a volare.','Less: no animal that heavy can fly.')]},
 gioco(a){
  const W=F.renna*F.g;let S2=.6,V=8,fatto=false,st=1;
  const port=()=>.5*1.2*V*V*S2*1.2;
  const scena=(y=0,ang=0)=>{const l=port(),k=clamp(l/W,0,2),w=clamp(Math.sqrt(S2)*55,14,200);
   a.sc(svg(cielo('#2f8fd0',1,0)+`<g id="rn" transform="translate(360 ${310-y}) rotate(${ang})">`+`<g class="ali">${P(`M-10-4C-${w} -${w*1.1} -${w*.4} -${w*1.6} 20-10Z`,'#fff')}${P(`M10 0C${w*.6} -${w*1.2} ${w*1.2} -${w*1.4} 30-6Z`,'#e9f4ff')}</g>`+G(0,0,1.3,A.renna(l>=W?1:0))+`</g>`
    +G(680,250,1,R(-60,-150,50,150,'#ffffff30',10)+R(10,-150,50,150,'#ffffff30',10)+R(-60,-Math.min(150,75*k),50,Math.min(150,75*k),l>=W?'#63d471':ORO,10)+R(10,-75,50,75,RO,10)+TX(-35,26,L('su','up'),18,'#fff','middle',700)+TX(35,26,L('giù','down'),18,'#fff','middle',700)),L('La renna con le ali e le spinte su e giù','The reindeer with wings and the up and down forces')))};
  const testo=()=>{const l=port();$('#o1').value=nf(S2,1)+' m²';$('#o2').value=nf(V*3.6)+' km/h';
   a.msg((l>=W?L('<b>Basta!</b> L’aria spinge su più del peso. Prova a saltare.','<b>Enough!</b> The air pushes up harder than the weight. Try jumping.'):L(`L’aria spinge su ${nf(l/F.g)} chili, la renna ne pesa 130. Servono ali più grandi o più velocità.`,`The air holds up ${nf(l/F.g)} kilos, the reindeer weighs 130. You need bigger wings or more speed.`))
    +(V>22?L(' Attenzione: una renna corre al massimo a circa 80 km/h.',' Careful: a reindeer runs at most about 80 km/h.'):'')+(S2>=4?L(` Ali di ${nf(S2,1)} m²: un tavolo da ping pong è 4 m².`,` Wings of ${nf(S2,1)} m²: a ping pong table is 4 m².`):''))};
  scena();
  a.ctl(`<div class="reg"><label for="r1">${L('Grandezza delle ali','Wing size')} <output id="o1"></output></label><input id="r1" type="range" min="0.2" max="12" step="0.1" value="${S2}"></div>
   <div class="reg"><label for="r2">${L('Velocità della rincorsa','Run-up speed')} <output id="o2"></output></label><input id="r2" type="range" min="1" max="25" step="1" value="${V}"></div>
   <button class="btn" id="b0">${L('Salta!','Jump!')}</button>`);
  $('#r1').oninput=e=>{S2=+e.target.value;scena();testo()};$('#r2').oninput=e=>{V=+e.target.value;scena();testo()};testo();
  a.on('b0',()=>{const vola=port()>=W,t0=performance.now();SU[vola?'su':'giu']();
   a.loop(t=>{const p=(t-t0)/1600;if(p>=1){scena(vola?140:0);fine(vola);return false}
    const y=vola?p*140+Math.sin(p*20)*6:Math.max(0,Math.sin(p*Math.PI)*60*Math.min(1,port()/W+.3));$('#rn').setAttribute('transform',`translate(${360+(vola?p*80:0)} ${310-y}) rotate(${vola?-6:0})`)})},true);
  function fine(v){if(!v){SU.no();a.msg(L('Pum! Un saltello e giù. Il peso vince sulla spinta dell’aria.','Thud! A little hop and down. The weight beats the push of the air.'));return}
   SU.si();a.msg(L(`Vola! Ma con ali di <b>${nf(S2,1)} m²</b> e una rincorsa a ${nf(V*3.6)} km/h. `,`It flies! But with wings of <b>${nf(S2,1)} m²</b> and a run-up at ${nf(V*3.6)} km/h. `)
    +(S2<=4&&V<=22?L('<b>Sfida vinta!</b> Ali come un tavolo da ping pong: e servono muscoli enormi per sbatterle.','<b>Challenge won!</b> Wings like a ping pong table: and it takes huge muscles to flap them.'):L('<b>Sfida:</b> fallo volare con ali sotto i 4 m² (un tavolo da ping pong) e una rincorsa da renna vera, non più di 80 km/h.','<b>Challenge:</b> make it fly with wings under 4 m² (a ping pong table) and a real reindeer’s run-up, no more than 80 km/h.')));
   if(S2<=4&&V<=22)st=2;
   if(!fatto){fatto=true;$('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;a.on('b9',()=>a.fine(st))}}},
 ver:()=>({big:L('6 volte troppo pesante','6 times too heavy'),sub:L('rispetto al più grande uccello che vola','compared with the biggest flying bird'),
  cmp:L('Una renna pesa 130 chili, l’otarda 21. Anche correndo a 80 km/h, a una renna servirebbero ali grandi quasi come un tavolo da ping pong, e muscoli per sbatterle.','A reindeer weighs 130 kilos, the great bustard 21. Even running at 80 km/h, a reindeer would need wings almost as big as a ping pong table, and the muscles to flap them.'),
  reg:L('Gravità e portanza. La Terra tira tutto verso il basso. Le ali, muovendosi nell’aria, ricevono una spinta verso l’alto. Se un animale diventa due volte più grande, le ali crescono 4 volte ma il peso 8: per questo i giganti non volano.','Gravity and lift. The Earth pulls everything down. Wings moving through the air get pushed up. If an animal grows twice as big, its wings grow 4 times but its weight 8: that is why giants don’t fly.'),
  mis:L('Le renne di Babbo volano senza ali. Come fanno?','Santa’s reindeer fly without wings. How do they do it?')})},
/* 6 ------------------------------------------------------------------ */
{k:'velocita',c:'#d9561f',tit:L('Quanto veloce?','How fast?'),
 storia:[
  [()=>cielo('#d9561f')+[0,1,2,3].map(i=>casa(110+i*190,340,1,['#ff7ab8','#4cc4f0','#ffcb2e','#63d471'][i])).join('')+LN('M150 250H290M150 250l10-8M290 250l-10 8',`#fff`,4)+TX(220,236,'?',26,'#fff'),
   L('Le case non sono attaccate: fra una e l’altra c’è strada da fare.','Homes aren’t stuck together: there is distance to travel between them.')],
  [()=>cielo('#d9561f')+pers('tilde',260,300,2.2)+G(560,280,1.4,R(-80,-10,160,22,ORO,6)+Array.from({length:9},(_,i)=>R(-76+i*19,-10,3,i%2?10:16,INK)).join('')),
   L('Tilde srotola il metro: «In un palazzo le famiglie sono a pochi metri, in campagna a chilometri. Con lo zig-zag nella notte e i salti sul mare, in media circa 300 metri a casa. E per ogni casa abbiamo 0,0001 secondi.»','Tilde unrolls her tape: “In a block of flats families are a few metres apart, in the countryside kilometres. With the zigzag through the night and the hops over the sea, about 300 metres a home on average. And we have 0.0001 seconds per home.”')]],
 dom:{q:L('Quanto deve andare veloce Babbo?','How fast must Santa go?'),
  o:[L('Come un aereo, 900 km/h','Like a plane, 900 km/h'),L('Come un razzo, 40.000 km/h','Like a rocket, 40,000 km/h'),L('3.000 km al secondo','3,000 km a second'),L('Più veloce della luce','Faster than light')],ok:2,
  h:[L('Molto di più: in un decimillesimo di secondo un aereo fa 2 centimetri e mezzo.','Far more: in a ten-thousandth of a second a plane moves two and a half centimetres.'),L('Di più ancora: un razzo in quel tempo fa un metro.','Even more: a rocket covers one metre in that time.'),'',L('Meno: la luce è 100 volte più veloce di quello che serve.','Less: light is 100 times faster than what is needed.')]},
 gioco(a){
  let d=DIST,lanci=0,ok=false,x0=0,last=0,vic=false;
  const MK=[[20,L('bici','bike')],[130,L('auto','car')],[1235,L('suono','sound')],[40000,L('razzo','rocket')],[259200,L('stella cadente','meteor')]];
  const px=kmh=>60+(lg(kmh)-1)/7*680;
  const scena=()=>{const v=F.v(d),kmh=v*3.6,cal=clamp(v/F.meteoraMax,0,1);
   a.sc(svg(cielo('#d9561f',0)+`<g id="cs">${Array.from({length:12},(_,i)=>casa(i*150,330,.8,['#ff7ab8','#4cc4f0','#ffcb2e','#63d471'][i%4],0,0)).join('')}</g>`+R(0,360,800,90,'#fff')
    +`<g id="bm"></g>`+G(400,150,1,`<g class="bob">${C(0,0,70,'#fff4c8',`opacity="${(cal*.7).toFixed(2)}"`)}${C(0,0,46,'#ffcb2e',`opacity="${(cal*.6).toFixed(2)}"`)}${slitta()}</g>`)
    +R(40,22,720,62,'#00000050',18)+LN(`M60 64H740`,'#ffffff60',6)+MK.map(([k,t])=>LN(`M${px(k)} 56V72`,'#fff',3)+TX(px(k),50,t,13,'#fff','middle',700)).join('')
    +C(px(kmh).toFixed(0),64,11,RO,'stroke="#fff" stroke-width="3"'),L('La slitta sopra i tetti e la scala delle velocità','The sleigh above the roofs and the speed scale')))};
  const testo=()=>{const v=F.v(d);$('#o1').value=lungh(d);
   a.msg(L(`Case a ${lungh(d)}: Babbo va a <b>${grd(v/1000)} km al secondo</b>, cioè ${grd(v*3.6)} km/h. È ${gr(v/F.suono)} volte la velocità del suono.`,`Homes ${lungh(d)} apart: Santa goes at <b>${gr(v/1000)} km a second</b>, that is ${gr(v*3.6)} km/h. That’s ${gr(v/F.suono)} times the speed of sound.`)
    +(v>F.meteoraMax?L(' Più veloce delle stelle cadenti, che bruciano nell’aria!',' Faster than shooting stars, which burn up in the air!'):''))};
  scena();
  a.ctl(`<div class="reg"><label for="r1">${L('Distanza fra una casa e l’altra','Distance between homes')} <output id="o1"></output></label><input id="r1" type="range" min="0" max="1000" step="1" value="${Math.round(lg(DIST)/lg(1000)*1000)}"></div><button class="btn" id="b0">${L('Parti!','Go!')}</button>`);
  $('#r1').oninput=e=>{d=Math.pow(1000,e.target.value/1000);scena();testo()};testo();a.msg($('#msg').innerHTML+L(' <b>Sfida:</b> trova la distanza con cui Babbo non sveglia nessuno.',' <b>Challenge:</b> find a distance where Santa wakes nobody.'));
  a.loop((t)=>{const dt=Math.min(.05,(t-(last||t))/1000);last=t;x0=(x0-dt*clamp(lg(F.v(d))*120,60,900))%300;const g=$('#cs');if(g)g.setAttribute('transform',`translate(${x0} 0)`)});
  a.on('b0',()=>{lanci++;if(d<=3)vic=true;SU.boom();const g=$('#bm');g.innerHTML=`<circle cx="400" cy="150" r="20" fill="none" stroke="#fff" stroke-width="10"><animate attributeName="r" from="20" to="600" dur="1.1s" fill="freeze"/><animate attributeName="stroke-opacity" from="1" to="0" dur="1.1s" fill="freeze"/></circle>`;
   setTimeout(()=>{const c=$('#cs');if(c)c.innerHTML=Array.from({length:12},(_,i)=>casa(i*150,330,.8,['#ff7ab8','#4cc4f0','#ffcb2e','#63d471'][i%4],1,1)).join('')},120);
   a.msg(L(`<b>BOOM!</b> Oltre 343 metri al secondo si rompe il muro del suono: il boom sveglia tutti i bambini. ${d>3?'Prova ad avvicinare le case: riesci a non svegliarli?':'Anche con le case attaccate, Babbo va '+gr(F.v(d)/F.suono)+' volte più veloce del suono.'}`,`<b>BOOM!</b> Past 343 metres a second you break the sound barrier: the boom wakes every child. ${d>3?'Try moving the homes closer: can you keep them asleep?':'Even with the homes touching, Santa goes '+gr(F.v(d)/F.suono)+' times faster than sound.'}`));
   if((d<=3||lanci>=3)&&!ok){ok=true;$('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;a.on('b9',()=>a.fine(vic?2:1))}},true)},
 ver:()=>({big:L('3.000 km al secondo','3,000 km a second'),sub:L('cioè 11 milioni di km/h, l’1% della luce','that is 11 million km/h, 1% of light speed'),
  cmp:L('8.800 volte più veloce del suono, 40 volte più delle stelle cadenti più veloci. L’aria che sfrega lo scalderebbe quasi 100 volte più di tutta la luce del Sole che arriva sulla Terra. E per scappare dalla Terra bastano 11,2 km al secondo: Babbo finirebbe nello spazio.','8,800 times faster than sound, 40 times faster than the fastest shooting stars. The rubbing air would heat him almost 100 times more than all the sunlight reaching the Earth. And 11.2 km a second is enough to escape the Earth: Santa would end up in space.'),
  conto:[VDIST(),VFUGA()],
  reg:L('Velocità = strada ÷ tempo. Oltre 343 metri al secondo si supera il muro del suono e si sente un boom. E l’aria che sfrega scalda: per questo le stelle cadenti bruciano.','Speed = distance ÷ time. Past 343 metres a second you break the sound barrier and there is a boom. And rubbing air heats things up: that is why shooting stars burn.'),
  mis:L('Nessuno ha mai sentito un boom la notte di Natale. Strano, no?','Nobody has ever heard a boom on Christmas night. Strange, isn’t it?')})},
/* 7 ------------------------------------------------------------------ */
{k:'frenate',c:'#4a2a9e',tit:L('Le frenate','The braking'),
 storia:[
  [()=>cielo('#4a2a9e')+casa(560,330,1.6,'#4cc4f0')+G(220,180,1,slitta())+LN('M80 180H130M60 200H120',ORO,6),
   L('A ogni casa Babbo deve fermarsi sul tetto, scendere, lasciare il regalo e ripartire. Un miliardo di volte.','At every home Santa must stop on the roof, go down, leave the gift and set off again. A billion times.')],
  [()=>cielo('#4a2a9e')+pers('renna',300,320,2.1,2)+pers('babbo',580,300,1.6,0),
   L('Cometa guarda il tachimetro: «Andiamo a 3.000 km al secondo. Chi frena?»','Comet looks at the speedometer: “We are doing 3,000 km a second. Who’s braking?”')]],
 dom:{q:L('Se a 3.000 km al secondo frena come un’auto, dove si ferma?','If at 3,000 km a second he brakes like a car, where does he stop?'),
  o:[L('Sul tetto giusto','On the right roof'),L('Nella casa accanto','At the house next door'),L('Dopo 470 milioni di km','After 470 million km'),L('Oltre Plutone','Beyond Pluto')],ok:2,
  h:[L('Molto più in là: più vai veloce, più strada serve per fermarsi.','Much further: the faster you go, the more distance it takes to stop.'),L('Molto, molto più in là.','Much, much further.'),'',L('Meno: Plutone è a 6 miliardi di km. Babbo si ferma a 3 volte la strada fino al Sole, fra gli asteroidi.','Less: Pluto is 6 billion km away. Santa stops 3 times the way to the Sun, among the asteroids.')]},
 gioco(a){
  const v=V100,prov=new Set(),SOLE=F.solTerra,LUNA=384400e3;
  const sc0=()=>a.sc(svg(cielo('#4a2a9e')+casa(560,330,1.6,'#4cc4f0')+`<g id="sl" transform="translate(120 190)">${slitta()}${G(-4,-40,.55,A.babbo(1),'id="bb"')}</g>`+`<g id="rg"></g>`,L('La slitta che arriva sulla casa','The sleigh arriving at the house')));
  sc0();
  const GG=v*v/(2*50)/F.g,GM=lg(GG*3);
  const metro=p=>{const m=$('#gm');if(!m)return;const g=Math.pow(10,p*GM),x=k=>60+680*lg(k)/GM;
   m.innerHTML=R(40,20,720,86,'#00000055',18)+R(60,60,680,16,'#ffffff30',8)+R(60,60,680*p,16,g>GG*.5?RO:g>9?'#ff8a3d':'#63d471',8)
    +LN(`M${x(9)} 54V80`,'#fff',3)+TX(x(9),94,L('pilota 9 g','pilot 9 g'),13,'#fff','middle',700)+LN(`M${x(GG)} 54V80`,ORO,3)+TX(x(GG),94,L('fermarsi sul tetto','stop on the roof'),13,ORO,'end',700)
    +TX(60,46,(g<1e6?nf(g,1):gr(g))+' g',22,'#fff','start')};
  a.msg(L('Babbo va a 3.000 km al secondo e deve fermarsi sopra il camino. <b>Tieni premuto</b> il tasto (o lo spazio): più tieni, più freni forte. Lascia quando vuoi.','Santa is doing 3,000 km a second and must stop above the chimney. <b>Hold down</b> the button (or space): the longer you hold, the harder you brake. Let go whenever you like.'));
  let hold=null,gcur=1;
  const pronto=()=>{a.ctl(`<button class="btn" id="hf">${L('Tieni premuto per frenare','Hold to brake')}</button>`);sc0();$('#sc svg').insertAdjacentHTML('beforeend','<g id="gm"></g>');metro(0);
   const bt=$('#hf');bt.onpointerdown=giu;bt.onpointerup=su;bt.onpointerleave=su;bt.oncontextmenu=e=>e.preventDefault()};
  const giu=e=>{if(hold||!$('#hf')||(e&&e.repeat))return;e&&e.preventDefault();SU.frenata();const t0=performance.now();hold={on:true};const hh=hold;
   a.loop(t=>{if(!hh.on)return false;const p=clamp((t-t0)/2800,0,1);gcur=Math.pow(10,p*GM);metro(p);const b=$('#bb');if(b)b.setAttribute('transform',`translate(-4 -40) scale(.55 ${(.55/Math.min(8,1+lg(gcur)*.25)).toFixed(3)})`)})};
  const su=()=>{if(!hold)return;hold.on=false;hold=null;frena(gcur)};
  const kd=e=>{if($('#play').hidden||cur!==6)return removeEventListener('keydown',kd);if(e.code==='Space')giu(e)},ku=e=>{if($('#play').hidden||cur!==6)return removeEventListener('keyup',ku);if(e.code==='Space'){e.preventDefault();su()}};
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  pronto();
  const lontano=(s,txt)=>{const f=clamp(s/SOLE,0,1);
   a.sc(svg(R(0,0,800,450,'#0d1438')+STELLE.map(([x,y])=>C(x.toFixed(0),y.toFixed(0),1.5,'#fff')).join('')+LN('M60 260H740','#ffffff50',4)+C(60,260,16,'#2f6fd6')+C(60+680*LUNA/SOLE,260,5,'#ddd')+C(740,260,40,ORO)
    +TX(60,310,L('Terra','Earth'),18,'#fff','middle',700)+TX(740,330,L('Sole','Sun'),18,'#fff','middle',700)+G((60+680*f).toFixed(0),220,.45,`<g class="bob">${slitta()}</g>`)+TX(400,120,txt,30,ORO),L('La strada fino al Sole e dove si ferma Babbo','The way to the Sun and where Santa stops')))};
  const frena=g=>{const cat=g>=GG*.5?0:g<=2?1:g<=9?9:5;prov.add(cat);a.ctl(`<button class="btn alt" id="ri7">${L('Riprova a frenare','Brake again')}</button>`);a.on('ri7',pronto);
   if(cat){const s=v*v/(2*g*F.g);sc0();const t0=performance.now();
    a.loop(t=>{const p=(t-t0)/700;$('#sl').setAttribute('transform',`translate(${120+p*900} 190)`);if(p>=1){lontano(s,grd(s/1000)+' km');
     a.msg(cat===5?L(`Con <b>${grd(g)} g</b> Babbo sviene (già a 5 g molti svengono) e si ferma comunque dopo <b>${grd(s/1000)} km</b>.`,`At <b>${gr(g)} g</b> Santa passes out (many people do at 5 g) and still stops after <b>${gr(s/1000)} km</b>.`):cat===1?L(`Frenando come un’auto si ferma dopo <b>${grd(s/1000)} km</b>: tre volte la strada fino al Sole, fra gli asteroidi!`,`Braking like a car he stops after <b>${gr(s/1000)} km</b>: three times the way to the Sun, out among the asteroids!`)
      :L(`Frenando a ${nf(g,1)} g (un pilota di caccia con la tuta speciale ne regge 9) si ferma dopo <b>${grd(s/1000)} km</b>: ${nf(s/LUNA)} volte la strada fino alla Luna.`,`Braking at ${nf(g,1)} g (a fighter pilot in a special suit can take 9) he stops after <b>${gr(s/1000)} km</b>: ${nf(s/LUNA)} times the way to the Moon.`));fine();return false}})}
   else{const gg=g;sc0();const t0=performance.now();
    a.loop(t=>{const p=Math.min(1,(t-t0)/400);$('#sl').setAttribute('transform',`translate(${120+p*360} 190)`);if(p>=1){SU.splat();
     $('#bb').setAttribute('transform','translate(-4 -14) scale(.95 .18)');$('#rg').innerHTML=[0,1,2,3,4].map(i=>G(520,170,1,`<g>${R(-10,-10,20,20,['#ff7ab8','#ffcb2e','#63d471','#4cc4f0','#fff'][i],3)}<animateTransform attributeName="transform" type="translate" from="0 0" to="${500+i*60} ${-80+i*40}" dur="${.7+i*.1}s" fill="freeze"/></g>`)).join('');
     a.msg(L(`Si ferma sul tetto, ma con una frenata di <b>${grd(gg)} g</b>: Babbo diventa una frittella. E i regali, per inerzia, continuano dritti!`,`He stops on the roof, but with a braking of <b>${gr(gg)} g</b>: Santa turns into a pancake. And the gifts, by inertia, carry straight on!`));fine();return false}})}};
  function fine(){if(prov.has(0)&&prov.size>=2&&!$('#b9')){$('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;a.on('b9',()=>a.fine(prov.size>=3?2:1))}
   if(prov.has(0)&&prov.size===2)a.msg($('#msg').innerHTML+L(' <b>Sfida:</b> prova tre frenate diverse: leggera, da pilota, fortissima.',' <b>Challenge:</b> try three different brakings: gentle, pilot, huge.'));
   else if(!prov.has(0))a.msg($('#msg').innerHTML+L(' Ora tieni premuto più a lungo: frena abbastanza da fermarti sul tetto.',' Now hold longer: brake hard enough to stop on the roof.'))
   else if(prov.size<2)a.msg($('#msg').innerHTML+L(' Prova anche una frenata leggera: lascia subito.',' Try a gentle braking too: let go straight away.'))}},
 ver:()=>({big:L('9 miliardi di g','9 billion g'),sub:L('per fermarsi sul tetto','to stop on the roof'),
  cmp:L('Un pilota di caccia, con la tuta speciale, regge circa 9 g; tante persone svengono già a 5. E i regali continuerebbero dritti attraverso la casa.','A fighter pilot in a special suit can take about 9 g; many people pass out at 5. And the gifts would carry straight on through the house.'),
  reg:L('Inerzia: una cosa che si muove vuole continuare a muoversi, finché una forza non la ferma. Per fermarsi in poco spazio serve una forza enorme. È per questo che in auto si mette la cintura.','Inertia: a moving thing wants to keep moving until a force stops it. Stopping in a short distance takes a huge force. That is why we wear seat belts in cars.'),
  mis:L('Babbo frena più di un miliardo di volte in una notte e il giorno dopo sta benissimo. Come fa?','Santa brakes over a billion times in a night and is perfectly fine the next day. How does he do it?')})},
/* 8 ------------------------------------------------------------------ */
{k:'luce',c:'#ffcb2e',chiaro:1,tit:L('La velocità della luce','The speed of light'),
 storia:[
  [()=>R(0,0,800,450,'#ffcb2e')+pers('tilde',240,300,2.2)+G(560,200,2,P('M6-30L-16 4H0L-8 30L18-6H2Z','#fff')),
   L('Tilde ha un’idea: «E se Babbo andasse ancora più veloce? Veloce come la luce!»','Tilde has an idea: “What if Santa went even faster? As fast as light!”')],
  [()=>R(0,0,800,450,'#ffcb2e')+C(400,225,120,'#2f6fd6')+`<ellipse cx="400" cy="225" rx="170" ry="60" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="20 14"/>`+TX(400,420,L('7 giri e mezzo in un secondo','7 and a half laps in one second'),28,INK),
   L('La luce è la cosa più veloce dell’universo: 300.000 km al secondo. In un secondo fa il giro della Terra sette volte e mezza.','Light is the fastest thing in the universe: 300,000 km a second. In one second it goes round the Earth seven and a half times.')]],
 dom:{q:L('Se Babbo si ferma un secondo in ogni casa, quanto ci mette, anche volando veloce come la luce?','If Santa stops one second in every home, how long does it take him, even flying as fast as light?'),
  o:[L('33 ore','33 hours'),L('Una settimana','A week'),L('38 anni','38 years'),L('3.800 anni','3,800 years')],ok:2,
  h:[L('Di più: un secondo per 1,2 miliardi di case fa 1,2 miliardi di secondi.','More: one second for 1.2 billion homes makes 1.2 billion seconds.'),L('Di più: un miliardo di secondi sono più di 30 anni.','More: a billion seconds is over 30 years.'),'',L('Meno: un miliardo di secondi sono circa 32 anni, non migliaia.','Less: a billion seconds is about 32 years, not thousands.')]},
 gioco(a){
  let x=20,fase=1,ra=0,tiene=false,ok=false,last=0;
  const dial=p=>{const an=Math.PI*(1-clamp(p,0,1.12)),cx=400,cy=330;return P('M140 330A260 260 0 0 1 660 330','none',`stroke="#fff" stroke-width="36"`)+P('M612 180A260 260 0 0 1 660 330','none',`stroke="${RO}" stroke-width="36"`)
   +[[0,'1 km/s'],[2/lg(F.c/1000),'100 km/s'],[4/lg(F.c/1000),L('10.000 km/s','10,000 km/s')],[1,L('luce','light')]].map(([q,t])=>{const b=Math.PI*(1-q);return TX((cx+Math.cos(b)*310).toFixed(0),(cy-Math.sin(b)*300).toFixed(0),t,16,INK,'middle',700)}).join('')
   +LN(`M${cx} ${cy}L${(cx+Math.cos(an)*230).toFixed(0)} ${(cy-Math.sin(an)*230).toFixed(0)}`,INK,10)+C(cx,cy,20,INK)};
  const sosta=()=>Math.pow(10,-6+x/100*6);
  const s1=()=>{const s=sosta(),lib=F.tCasa-s,v=lib>0?DIST/lib:Infinity,p=v===Infinity?1.12:clamp((lg(v/1000))/lg(F.c/1000),0,1.12);
   a.sc(svg(R(0,0,800,450,'#ffcb2e')+dial(p)+(v>F.c?G(400,250,1,`<g transform="rotate(-8)">${R(-150,-34,300,68,RO,12)}${TX(0,14,L('VIETATO!','FORBIDDEN!'),40,'#fff')}</g>`):'')+pers('babbo',90,380,.9,v>F.c?-1:1),L('Il tachimetro che arriva alla velocità della luce','The speedometer reaching the speed of light')));
   $('#o1').value=s>=.01?nf(s,2)+' s':s>=1e-3?nf(s*1e3,1)+' '+L('millesimi di s','thousandths of a s'):nf(s*1e6,0)+' '+L('milionesimi di s','millionths of a s');
   a.msg(lib<=0?L(`Nemmeno con velocità infinita: solo le soste durano <b>${anni(CASE*s)}</b>.`,`Not even at infinite speed: the stops alone take <b>${anni(CASE*s)}</b>.`)
    :v>F.c?L(`Servirebbero <b>${grd(v/1000)} km al secondo</b>: più veloce della luce. La fisica dice di no!`,`It would take <b>${gr(v/1000)} km a second</b>: faster than light. Physics says no!`)
    :L(`Servono <b>${grd(v/1000)} km al secondo</b>, cioè ${nf(v/F.c*100,v/F.c<.01?2:0)}% della velocità della luce.`,`It needs <b>${gr(v/1000)} km a second</b>, that is ${nf(v/F.c*100,v/F.c<.01?2:0)}% of the speed of light.`));
   if(v>F.c&&!$('#b1')){$('#ctl').insertAdjacentHTML('beforeend',`<button class="btn" id="b1">${L('Spingi la slitta verso la luce','Push the sleigh towards light')}</button>`);a.on('b1',fase2)}};
  const inp=e=>{x=+e.target.value;s1()};
  a.ctl(`<div class="reg"><label for="r1">${L('Quanto si ferma in ogni casa','How long he stops in each home')} <output id="o1"></output></label><input id="r1" type="range" min="0" max="100" step="1" value="${x}"></div>`);
  $('#r1').oninput=inp;s1();
  function fase2(){fase=2;ra=0;
   a.ctl(`<button class="btn" id="b2">${L('Tieni premuto: spingi!','Hold down: push!')}</button>`);const b=$('#b2');
   const giu=e=>{e.preventDefault();tiene=true;b.classList.add('giu')},su=()=>{tiene=false;b.classList.remove('giu')};
   b.onpointerdown=giu;b.onpointerup=b.onpointerleave=b.onpointercancel=su;b.onkeydown=e=>{if(e.key===' '||e.key==='Enter')giu(e)};b.onkeyup=su;
   a.msg(L('Tieni premuto il tasto: le renne spingono sempre con la stessa forza. Guarda la velocità e quanto pesa Babbo. Arriverai alla luce?','Hold the button: the reindeer always push with the same force. Watch the speed and how much Santa weighs. Will you reach light?'));
   a.loop(t=>{const dt=Math.min(.05,(t-(last||t))/1000);last=t;if(tiene)ra+=dt*5;/* forza costante: la quantità di moto ra (in unità di m·c) cresce uguale ogni secondo */const g=Math.sqrt(1+ra*ra),b2=ra/g,kg=F.babbo*g;
    const cif=b2<.999?nf(b2*100,1):(b2*100).toFixed(Math.min(8,2+Math.floor(-lg(1-b2))));
    a.sc(svg(R(0,0,800,450,'#ffcb2e')+R(40,250,720,16,'#fff',8)+R(40,250,720*b2,16,RO,8)+C(760,258,26,'#fff')+TX(760,316,L('luce','light'),18,INK,'middle',700)
     +G(40+680*b2,200,.5+.06*Math.min(g,40)**.5,`<g class="bob">${slitta()}</g>`)+TX(400,90,cif+'%',54,INK)+TX(400,130,L('della velocità della luce','of the speed of light'),20,INK,'middle',700)
     +TX(400,372,L(`come se pesasse ${nf(kg)} kg`,`as if he weighed ${nf(kg)} kg`),32,RO2)+TX(400,410,L(`fermo pesa ${F.babbo} kg: ora × ${nf(g,g<2?2:g<10?1:0)}`,`at rest he weighs ${F.babbo} kg: now × ${nf(g,g<2?2:g<10?1:0)}`),20,INK,'middle',700),L('La slitta che si avvicina alla luce','The sleigh approaching light')));
    if(g>12&&!ok){ok=true;SU.si();a.msg(L(`Al ${cif}% Babbo è come se pesasse <b>${nf(kg)} kg</b>. Le renne spingono sempre uguale, ma la slitta accelera sempre meno. <b>Sfida:</b> continua fino al 99,99%.`,`At ${cif}% it is as if Santa weighed <b>${nf(kg)} kg</b>. The reindeer push just the same, but the sleigh speeds up less and less. <b>Challenge:</b> keep going to 99.99%.`));
     $('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;a.on('b9',()=>a.fine(ra>=70.7?2:1))}
    if(ra>=70.7&&ok!==2){ok=2;SU.si();a.msg(L(`<b>Sfida vinta: 99,99%!</b> Ora è come se Babbo pesasse ${nf(kg)} kg, e la luce resta lontana: non ci arriverai mai. E il suo tempo scorre ${nf(g)} volte più piano!`,`<b>Challenge won: 99.99%!</b> Now it is as if Santa weighed ${nf(kg)} kg, and light is still out of reach: you will never get there. And his time runs ${nf(g)} times slower!`))}})}
  a.msg(L('Sposta il cursore: quanto tempo si ferma Babbo in ogni casa? Guarda che velocità serve.','Move the slider: how long does Santa stop in each home? See what speed it takes.'))},
 ver:()=>({big:L('300.000 km al secondo','300,000 km a second'),sub:L('il limite che niente può superare','the limit nothing can beat'),
  cmp:L('Con un secondo in ogni casa servirebbero 38 anni, anche volando come la luce. Per restare in una notte, Babbo deve fermarsi meno di un decimillesimo di secondo.','With one second in each home it would take 38 years, even flying as fast as light. To fit in one night, Santa must stop less than a ten-thousandth of a second.'),
  reg:L('Niente che ha massa raggiunge la luce. Più ti avvicini, più spingere è come spostare una massa sempre più grande: al 99% della luce è come se Babbo pesasse 850 kg, al 99,99% 8,5 tonnellate, alla luce infinito. Per arrivarci servirebbe un’energia infinita. Lo ha scoperto Albert Einstein nel 1905.','Nothing with mass reaches the speed of light. The closer you get, the more pushing is like moving a bigger and bigger mass: at 99% of light it is as if Santa weighed 850 kg, at 99.99% 8.5 tonnes, at light speed infinity. Getting there would take infinite energy. Albert Einstein found this out in 1905.'),
  mis:L('Eppure ogni anno i regali arrivano.','And yet every year the presents arrive.')})},
/* 9 ------------------------------------------------------------------ */
{k:'camino',c:'#8c3b2e',tit:L('Il camino','The chimney'),
 storia:[
  [()=>cielo('#8c3b2e')+casa(400,340,2.4,'#ffcb2e')+pers('babbo',438,130,.8),
   L('Arrivato sul tetto, Babbo entra dal camino.','On the roof, Santa goes down the chimney.')],
  [()=>cielo('#8c3b2e')+pers('tilde',240,300,2.2,0)+G(560,300,1.6,R(-26,-110,52,140,'#c2463e',4)+R(-10,-110,20,140,'#2a1d3a')+LN('M-10-124H10M-10-130V-118M10-130V-118',`#fff`,3)+TX(0,-140,'20 cm',18,'#fff','middle',700)),
   L('Tilde misura: «Dentro, il camino è largo circa 20 centimetri. E la pancia di Babbo?» E poi: tante case un camino non ce l’hanno proprio.','Tilde measures: “Inside, a chimney is about 20 centimetres wide. And Santa’s tummy?” Besides, lots of homes don’t have a chimney at all.')]],
 dom:{q:L('Babbo è largo 50 cm, il camino 20 cm. Che cosa succede se lo spingi dentro?','Santa is 50 cm wide, the chimney 20 cm. What happens if you push him in?'),
  o:[L('Si schiaccia e passa','He squashes and gets through'),L('Resta incastrato','He gets stuck'),L('Il camino si allarga','The chimney gets wider')],ok:1,
  h:[L('No: il corpo è fatto quasi tutto d’acqua, e l’acqua non si schiaccia.','No: the body is mostly water, and water can’t be squashed.'),'',L('No: i mattoni sono molto più duri di Babbo.','No: bricks are much harder than Santa.')]},
 gioco(a){
  const fatti=new Set();
  const scena=(y=0,sx=1,sy=1,extra='')=>a.sc(svg(cielo('#8c3b2e',0)+P('M0 260L400 160L800 260V450H0Z','#7a3b55')+P('M0 256L400 156L800 256V266L400 168L0 266Z','#fff')
   +R(340,120,120,330,'#c2463e')+R(332,110,136,20,'#fff',8)+R(380,130,40,320,'#2a1d3a')+`<g id="bb" transform="translate(400 ${30+y}) scale(${.9*sx} ${.9*sy})">${A.babbo(sy>1.5?2:y>0?-1:1)}</g>`+R(340,130,40,320,'#c2463e')+R(420,130,40,320,'#c2463e')
   +LN('M380 104H420M380 98V110M420 98V110','#fff',3)+TX(400,92,'20 cm',16,'#fff','middle',700)+extra,L('Babbo sopra il camino','Santa above the chimney')));
  scena();
  a.msg(L('<b>Sfida:</b> prova tutte e tre. Tocca a raffica per spingere Babbo, <b>tieni premuto</b> per stringerlo come un tubetto di dentifricio, poi tocca a raffica per farlo risalire.','<b>Challenge:</b> try all three. Tap fast to push Santa, <b>hold</b> to squeeze him like a toothpaste tube, then tap fast to make him climb back up.'));
  a.ctl(`<button class="btn" id="b0">${L('Spingi giù (tocca)','Push down (tap)')}</button><button class="btn" id="b1">${L('Stringilo (tieni)','Squeeze (hold)')}</button><button class="btn alt" id="b2">${L('Risali (tocca)','Climb up (tap)')}</button>`);
  const pronto=()=>{if(fatti.size>=2&&!$('#b9')){$('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;a.on('b9',()=>a.fine(fatti.size>=3?2:1))}};
  let spinte=0;
  a.on('b0',()=>{spinte++;scena(Math.min(30,spinte*6));SU.tic();if(spinte<5){a.msg(L(`Spingi ancora! (${spinte}/5)`,`Keep pushing! (${spinte}/5)`));return}fatti.add(0);scena(30);SU.no();$('#bb').classList.add('trema');a.msg(L('Incastrato! La pancia è larga 50 cm, il buco 20. Babbo non passa.','Stuck! The tummy is 50 cm wide, the hole 20. Santa won’t fit.'));pronto()},true);
  let hs=null;const b1=$('#b1');
  b1.onpointerdown=e=>{e.preventDefault();if(hs)return;SU.giu();const t0=performance.now();hs={on:true,p:0};const hh=hs;
   a.loop(t=>{if(!hh.on)return false;const p=Math.min(1,(t-t0)/2200),sx=1-.6*p,sy=1+5.25*p;hh.p=p;scena(30+p*40,sx,sy,TX(560,240,`${nf(50-30*p)} cm`,24,'#fff','start')+TX(560,272,L(`alto ${nf(1.7*sy,1)} m`,`${nf(1.7*sy,1)} m tall`),20,ORO,'start'));
    if(p>=1){hh.on=false;hs=null;fatti.add(1);scena(70,.4,6.25,LN('M500 70V440','#fff',3)+TX(520,260,'10,6 m',22,'#fff','start'));a.msg(L('Il corpo è fatto quasi tutto d’acqua, e l’acqua non si schiaccia: se diventa stretto 20 cm, Babbo si allunga fino a <b>10 metri</b>, come una casa di tre piani!','The body is mostly water, and water can’t be squashed: if he becomes 20 cm thin, Santa stretches to <b>10 metres</b>, as tall as a three-storey house!'));pronto();return false}})};
  b1.onpointerup=b1.onpointerleave=()=>{if(!hs)return;const p=hs.p;hs.on=false;hs=null;if(p<1)a.msg(L(`Ancora troppo largo: ${nf(50-30*p)} cm. Il buco è 20 cm: <b>tieni premuto</b> più a lungo.`,`Still too wide: ${nf(50-30*p)} cm. The hole is 20 cm: <b>hold</b> longer.`))};b1.oncontextmenu=e=>e.preventDefault();
  let sal=0,ts0=0;
  a.on('b2',()=>{if(sal===0)ts0=performance.now();sal++;SU.tic();scena(70-sal*8);if(sal<10){a.msg(L(`Risali! Tocca in fretta: ${sal} metri su 10.`,`Climb! Tap fast: ${sal} metres out of 10.`));return}
   const tu=(performance.now()-ts0)/1000;sal=0;fatti.add(2);SU.su();const W=F.salita(F.babbo,10),P2=W/(F.tCasa/2);scena(-10);
   a.msg(L(`Ci hai messo <b>${nf(tu,1)} secondi</b>: ${gr(tu/(F.tCasa/2))} volte troppo. `,`You took <b>${nf(tu,1)} seconds</b>: ${gr(tu/(F.tCasa/2))} times too long. `)+L(`Per risalire 10 metri servono ${nf(W)} joule di energia. Ma Babbo ha solo mezzo decimillesimo di secondo: gli servirebbe una potenza di <b>${grd(P2)} watt</b>, come ${gr(P2/400)} ciclisti che pedalano al massimo.`,`Climbing 10 metres takes ${nf(W)} joules of energy. But Santa has only half a ten-thousandth of a second: he would need a power of <b>${gr(P2)} watts</b>, like ${gr(P2/400)} cyclists pedalling flat out.`));pronto()})},
 ver:()=>({big:L('10 metri','10 metres'),sub:L('quanto diventerebbe alto Babbo per passare','how tall Santa would get to fit through'),
  cmp:L('E per risalire un miliardo di camini in una notte gli servirebbe la potenza di una centrale elettrica: 240 milioni di watt.','And to climb back up a billion chimneys in a night he would need the power of a power station: 240 million watts.'),
  reg:L('Volume: lo spazio che occupa una cosa. L’acqua non si schiaccia: se stringi un corpo da una parte, si allunga dall’altra. E salire costa energia: più sei pesante e più sali in alto, più ne serve.','Volume: the space a thing takes up. Water can’t be squashed: squeeze a body on one side and it stretches on the other. And going up costs energy: the heavier you are and the higher you climb, the more it takes.'),
  mis:L('Babbo passa dal camino e non si sporca nemmeno la barba. Come fa?','Santa comes down the chimney without even getting his beard dirty. How does he do it?')})},
/* 10 ----------------------------------------------------------------- */
{k:'biscotti',c:'#e0558f',tit:L('Latte e biscotti','Milk and cookies'),
 storia:[
  [()=>cielo('#e0558f',0)+R(180,300,440,20,'#7a3b55',6)+R(200,320,16,130,'#7a3b55')+R(584,320,16,130,'#7a3b55')+R(300,230,44,70,'#fff',6)+R(304,250,36,46,'#e9f4ff',4)+E(470,296,70,10,'#fff')+[0,1,2].map(i=>C(440+i*30,282-(i%2)*8,18,'#d9944a')).join(''),
   L('In tante case c’è un regalo anche per Babbo: un bicchiere di latte e un biscotto.','In many homes there is a gift for Santa too: a glass of milk and a cookie.')],
  [()=>cielo('#e0558f',0)+pers('renna',300,320,2.1)+pers('babbo',580,300,1.6),
   L('Cometa è contenta: «Il cibo è energia! Con tutti quei biscotti avremo energia per il viaggio?»','Comet is pleased: “Food is energy! With all those cookies, will we have enough energy for the trip?”')]],
 dom:{q:L('Con un biscotto e un bicchiere di latte per casa, per quanto tempo potrebbe mangiare una persona?','With one cookie and one glass of milk per home, how long could a person eat?'),
  o:[L('Una settimana','A week'),L('Un anno','A year'),L('197.000 anni','197,000 years'),L('20 milioni di anni','20 million years')],ok:2,
  h:[L('Di più: sono 1,2 miliardi di merende!','More: that’s 1.2 billion snacks!'),L('Molto di più: una persona mangia circa 2.500 calorie al giorno, una merenda ne ha 150.','Far more: a person eats about 2,500 calories a day, a snack has 150.'),'',L('Meno: 1,2 miliardi di merende, una persona ne mangia circa 17 al giorno.','Less: 1.2 billion snacks, and a person eats about 17 a day.')]},
 gioco(a){
  const merenda=150*F.kcal,serve1=F.cinetica(F.babbo,V100)*CASE;let k=1,dop=false,ok=false,st=1;
  const OP=[[1,L('1 merenda','1 snack')],[1000,L('1.000 merende','1,000 snacks')],[1e6,L('1 milione','1 million')],[1e9,L('1 miliardo','1 billion')],[1e11,L('100 miliardi','100 billion')]];
  const bar=(x,v,c,t)=>{const h=clamp((lg(v)-10)/14*300,6,300);return R(x,370-h,90,h,c,12)+TX(x+45,400,t,18,'#fff','middle',700)};
  const scena=()=>{const ha=merenda*CASE*k,serve=serve1*(dop?4:1);
   a.sc(svg(cielo('#e0558f',0)+R(0,370,800,80,'#7a3b55')+`<g id="bb">${pers('babbo',190,290,1.6,ha>=serve?1:0)}</g>`+R(270,250,40,60,'#fff',6)+[0,1,2].map(i=>C(150+i*30,360,14,'#d9944a')).join('')
    +bar(470,ha,'#63d471',L('biscotti','cookies'))+bar(620,serve,RO,L('Babbo da solo','Santa alone'))+LN('M450 70V370',`#ffffff60`,3)+TX(440,82,L('energia','energy'),16,'#fff','end',700),L('Babbo mangia e le due colonne dell’energia','Santa eats and the two energy columns')))};
  const nome=v=>(OP.find(o=>o[0]===v)||[0,L(`${gr(v)} merende`,`${gr(v)} snacks`)])[1];
  const testo=()=>{const ha=merenda*CASE*k,serve=serve1*(dop?4:1);
   a.msg((ha>=serve?L(`<b>Ce la fa!</b> Ma servono ${nome(k)} di merende in ogni casa.`,`<b>Enough!</b> But it takes ${nome(k)} snacks in every home.`):L(`Con ${nome(k).toLowerCase()} per casa, i biscotti danno solo <b>una parte su ${gr(serve/ha)}</b> dell’energia che serve per far partire e fermare Babbo a ogni casa.`,`With ${nome(k).toLowerCase()} per home, the cookies give only <b>one part in ${gr(serve/ha)}</b> of the energy needed to start and stop Santa at each home.`))
    +(dop?L(' Velocità doppia: l’energia diventa 4 volte!',' Double speed: the energy becomes 4 times bigger!'):''));
   if(ha>=serve){const min=Math.pow(10,Math.ceil(lg(serve/(merenda*CASE))*2)/2);if(k<=min*1.01)st=2;a.msg($('#msg').innerHTML+(k<=min*1.01?L(' <b>Sfida vinta:</b> è il numero più piccolo che basta.',' <b>Challenge won:</b> the smallest number that works.'):L(' <b>Sfida:</b> trova il numero più piccolo che basta.',' <b>Challenge:</b> find the smallest number that works.')))}
   if(ha>=serve&&!ok){ok=true;SU.si();$('#extra').innerHTML=`<button class="btn oro" id="b1">${L('Ora carica il sacco e le renne','Now load the sack and the reindeer')}</button>`;a.on('b1',carica)}};
  function carica(){$('#extra').innerHTML='';a.ctl('');const t0=performance.now(),N=ENE.scala.length;
   a.loop(t=>{const p=(t-t0)/600;
    a.sc(svg(R(0,0,800,450,'#2a1036')+ENE.scala.map(([lab,v,c],i)=>{const q=clamp(p-i,0,1),w=(lg(v)-12)/19*390*q,y=28+i*66;
     return TX(380,y+33,lab,24,'#fff','end',700)+R(392,y+6,390,40,'#ffffff14',10)+(q>0?R(392,y+6,Math.max(w,8),40,c,10):'')}).join('')+[1,2,3,4,5,6].map(k=>LN(`M${392+k*3/19*390} 30V410`,'#ffffff30',2)).join('')
     +TX(587,436,L('da una tacca all’altra: 1.000 volte di più','from one line to the next: 1,000 times more'),18,'#ffffffa8','middle',700),
     L('La scala dell’energia, dalla bomba atomica al viaggio di Babbo','The energy ladder, from the atomic bomb to Santa’s journey')));
    if(p>=N){SU.boom();$('#sc').classList.add('trema');
     a.msg(L(`Con sacco e renne sono ${grd(ENE.massa/1000)} tonnellate. Ripartire da ogni casa costa <b>${grd(ENE.tutto/ENE.hiro)} bombe atomiche</b>: tutto il Sole per ${nf(ENE.tutto/ENE.sole/3600,1)} ore!`,
      `With sack and reindeer that is ${gr(ENE.massa/1000)} tonnes. Setting off from every home costs <b>${gr(ENE.tutto/ENE.hiro)} atomic bombs</b>: the whole Sun for ${nf(ENE.tutto/ENE.sole/3600,1)} hours!`));
     $('#extra').innerHTML=`<button class="btn oro" id="b9">${L('Il verdetto','The verdict')}</button>`;a.on('b9',()=>a.fine(st));return false}})}
  scena();a.msg(L(`Per prima cosa il latte: un bicchiere per casa fa 240 milioni di litri, ${nf(CASE*.2/2.5e6)} piscine olimpioniche! Ora scegli quante merende trova Babbo in ogni casa.`,`First the milk: one glass per home makes 240 million litres, ${nf(CASE*.2/2.5e6)} Olympic swimming pools! Now choose how many snacks Santa finds in each home.`));
  const fase2=()=>{a.ctl(`<button class="btn" id="hm">${L('Tieni premuto: più merende','Hold: more snacks')}</button><div class="sce" hidden>${OP.map(([v,t],i)=>`<button data-k="${v}" aria-pressed="${i===0}">${t}<small>${L('per casa','per home')}</small></button>`).join('')}</div><button class="btn alt" id="b0" aria-pressed="false">${L('Velocità doppia','Double speed')}</button>`);
   a.on('b0',()=>{dop=!dop;$('#b0').setAttribute('aria-pressed',dop);SU[dop?'su':'giu']();scena();testo()});
   let hm=null;const bh=$('#hm');
   bh.onpointerdown=e=>{e.preventDefault();if(hm)return;const t0=performance.now();hm={on:true};const hh=hm;
    a.loop(t=>{if(!hh.on)return false;const q=Math.min(11,(t-t0)/450);k=Math.pow(10,Math.round(q*2)/2);if(k>1e11)k=1e11;scena();a.msg(L(`<b>${gr(k)}</b> merende per casa…`,`<b>${gr(k)}</b> snacks per home…`))})};
   bh.onpointerup=bh.onpointerleave=()=>{if(!hm)return;hm.on=false;hm=null;SU.morso();scena();$('#bb').classList.add('salta');testo()};bh.oncontextmenu=e=>e.preventDefault()};
  let morsi=0,tf=0;
  a.ctl(`<button class="btn oro" id="bm">${L('Dai un biscotto! (tocca a raffica)','Give a cookie! (tap fast)')}</button>`);
  a.on('bm',()=>{if(!tf){tf=performance.now()+6000;a.loop(t=>{const r=Math.max(0,tf-t);if(r<=0){const ha=merenda*morsi,serve=serve1/CASE;k=1;
     a.msg(L(`Babbo ha mangiato <b>${morsi}</b> biscotti in 6 secondi. Per una casa sola gliene servirebbero <b>${gr(serve/merenda)}</b>. Ora <b>tieni premuto</b> e trova quante merende servono in ogni casa.`,`Santa ate <b>${morsi}</b> cookies in 6 seconds. For a single home he would need <b>${gr(serve/merenda)}</b>. Now <b>hold</b> and find how many snacks each home needs.`));fase2();return false}})}
   morsi++;SU.morso();k=Math.max(1,morsi);scena();$('#bb').classList.remove('salta');void $('#bb').offsetWidth;$('#bb').classList.add('salta');a.msg(L(`Gnam! ${morsi} biscotti.`,`Yum! ${morsi} cookies.`))});
  $$('.sce button').forEach(b=>b.onclick=()=>{k=+b.dataset.k;$$('.sce button').forEach(x=>x.setAttribute('aria-pressed',x===b));SU.morso();scena();$('#bb').classList.add('salta');testo()});
  },
 ver:()=>({big:L(grd(ENE.tutto/ENE.hiro)+' bombe atomiche',gr(ENE.tutto/ENE.hiro)+' atomic bombs'),sub:L('di energia, per far partire Babbo, il sacco e le renne in ogni casa','of energy, to start Santa, the sack and the reindeer off at every home'),
  cmp:L(`È tutto il Sole che brilla per 14 ore. Nemmeno l’energia atomica basta: bisognerebbe trasformare in energia pura ${grd(ENE.tutto/F.c**2/1000)} tonnellate di materia, ${nf(Math.round(ENE.tutto/F.c**2/ENE.massa/100)*100)} volte il peso della slitta carica.`,
   `That is the whole Sun shining for 14 hours. Not even atomic energy is enough: you would need to turn ${gr(ENE.tutto/F.c**2/1000)} tonnes of matter into pure energy, ${nf(Math.round(ENE.tutto/F.c**2/ENE.massa/100)*100)} times the weight of the loaded sleigh.`),
  reg:L('Energia: serve per muoversi, scaldarsi, vivere. Il cibo la contiene e si misura in calorie. L’energia del movimento cresce con il peso e col quadrato della velocità: il doppio della velocità, 4 volte l’energia. Anche la materia è energia (E = mc², di nuovo Einstein): una bomba atomica ne trasforma meno di un grammo.','Energy: you need it to move, keep warm, live. Food contains it, measured in calories. The energy of motion grows with weight and with the square of speed: twice the speed, 4 times the energy. Matter is energy too (E = mc², Einstein again): an atomic bomb turns less than one gram of it into energy.'),
  mis:L('Eppure Babbo Natale non resta mai senza forze.','Yet Santa never runs out of strength.')})}
];

/* ---------- giro del gioco: casa, tappa (storia, domanda, prova, verdetto), pagella ---------- */
let LOOPS=[],TIMER=[],cur=-1,prove=0;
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
const avanti=(t,fn,cl='btn')=>{api.ctl(`<button class="${cl}" id="av">${t}</button>`);api.on('av',fn);setTimeout(()=>{const b=$('#av');if(b&&document.activeElement===document.body)b.focus({preventScroll:true})},0)};

function apri(i){stop();cur=i;prove=0;const t=T[i];
 $('#casa').hidden=true;$('#pagella').hidden=true;$('#play').hidden=false;$('#esci').hidden=false;
 const p=$('#play');p.style.setProperty('--mondo',t.c);p.classList.toggle('chiaro',!!t.chiaro);
 $('#num').textContent=L(`Tappa ${i+1} di 10`,`Stop ${i+1} of 10`);$('#tt').textContent=t.tit;document.title=t.tit+' · '+L('Babbo Natale e la fisica','Santa and Physics');
 $('#extra').innerHTML='';window.scrollTo(0,0);$('#tt').focus({preventScroll:true});livello(i)}
function storia(j){const t=T[cur],s=t.storia[j];pip(0);api.sc(svg(s[0](),L('Vignetta della storia','Story picture')));api.msg(s[1]);
 avanti(j<t.storia.length-1?L('Avanti','Next'):L('Gioca','Play'),()=>j<t.storia.length-1?storia(j+1):(pip(2),t.gioco(api)))}
function domanda(){const t=T[cur],d=t.dom;pip(1);$('#extra').innerHTML='';
 api.sc(svg(R(0,0,800,450,t.c)+STELLE.map(([x,y])=>C(x.toFixed(0),y.toFixed(0),1.5,'#fff','opacity=".5"')).join('')+pers('tilde',250,300,2.2,0)+G(560,230,1,`<g class="bob">${C(0,0,110,'#fff')}${TX(0,48,'?',150,t.c)}</g>`),L('Tilde con un punto di domanda','Tilde with a question mark')));
 api.msg(L('<b>Indovina prima.</b> ','<b>Guess first.</b> ')+d.q);
 const ord=d.o.map((_,i)=>i);for(let i=ord.length-1;i>0;i--){const j=rnd(i+1);[ord[i],ord[j]]=[ord[j],ord[i]]}
 api.ctl(`<div class="sce">${ord.map(i=>`<button data-i="${i}">${d.o[i]}</button>`).join('')}</div>`);
 $$('#ctl .sce button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(b.classList.contains('no'))return;prove++;
  if(i===d.ok){SU.si();b.setAttribute('aria-pressed','true');api.msg(L('<b>Giusto!</b> Adesso provalo con le tue mani.','<b>Right!</b> Now try it with your own hands.'));
   api.ctl('');api.dopo(900,()=>{pip(2);t.gioco(api)})}
  else{SU.no();b.classList.add('no');b.setAttribute('aria-disabled','true');api.msg(d.h[i])}})}
function verdetto(n){stop();const t=T[cur],v=t.ver(),k=cur+1;pip(3);
 const vv=`<div class="ver"><div class="timbro">${v.tb||L('Contro la fisica','Against physics')}</div><div class="big${v.big.length>24?' lunga':''}">${v.big}</div><div class="sub">${v.sub}</div><p class="cmp">${v.cmp}</p></div>`;api.sc(vv);
 api.msg(`<span class="mistero">${svg(A.babbo(2),'','-64 -92 128 160')}<span>${v.mis}</span></span>`);
 $('#extra').innerHTML='';
 api.ctl(`<div class="regola"><h3>${L('La regola della fisica','The rule of physics')}</h3><p>${v.reg}</p></div>${v.conto?`<button class="btn alt" id="vc">${L('Guarda il conto','See the sum')}</button>`:''}
  <div class="fila">${stars(S.st[k]||0)}<span>${n<3?L('Rigioca per prendere tre stelle.','Play again for three stars.'):L('Tre stelle!','Three stars!')}</span></div>
  ${k<10?`<a class="btn oro" href="#t${k+1}">${L('Prossima tappa','Next stop')}</a>`:`<a class="btn oro" href="#pagella">${L('La pagella della fisica','The physics report card')}</a>`}<button class="btn alt" id="ri">${L('Rigioca','Play again')}</button>`);
 if(v.conto){const pg=[].concat(v.conto);let su=0;$('#vc').onclick=()=>{su=(su+1)%(pg.length+1);api.sc(su?`<div class="ver vis">${pg[su-1]}</div>`:vv);$('#vc').textContent=su===pg.length?L('Torna al verdetto','Back to the verdict'):L('Avanti col conto','Next sum')}}
 api.on('ri',()=>livello(cur))}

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
 goal:L('La lista di Babbo scorre. <b>Tocca quando un nome è dentro il cerchio</b> (o premi spazio) per spuntarlo. Più vai avanti, più corre.','Santa’s list rolls by. <b>Tap when a name is inside the ring</b> (or press space) to tick it. The longer you go, the faster it runs.'),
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
 goal:L('<b>Tocca per lanciare il regalo</b>: deve cadere nel camino. Il regalo va avanti insieme alla slitta, quindi lancialo <b>prima</b>. Le case con la luce accesa sono sveglie: lì non si consegna!','<b>Tap to drop the gift</b>: it must fall into the chimney. The gift moves forward with the sleigh, so drop it <b>early</b>. Homes with the light on are awake: no delivering there!'),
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
 goal:L('<b>Tieni premuto</b>: le renne tirano su la slitta. Lascia e scende. Prendi i regali al volo senza toccare i tetti. Ma ogni regalo pesa: le renne tirano sempre uguale, la slitta sale sempre più piano.','<b>Hold down</b>: the reindeer pull the sleigh up. Let go and it sinks. Catch gifts in the air without touching the roofs. But every gift is heavy: the reindeer always pull the same, so the sleigh climbs slower and slower.'),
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
 goal:L('Le renne raddoppiano da sole: 1, 2, 4, 8… <b>Tocca appena bastano</b> a tirare il sacco (la barra supera la linea). Troppo presto la slitta non si muove, troppo tardi sprechi renne. Tre giri, sacchi sempre più grandi.','The reindeer double by themselves: 1, 2, 4, 8… <b>Tap as soon as there are enough</b> to pull the sack (the bar passes the line). Too early and the sleigh won’t move, too late and you waste reindeer. Three rounds, bigger and bigger sacks.'),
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
 goal:L('<b>Tieni premuto</b> per correre, <b>lascia</b> per saltare. Si vola solo se lasci dopo la linea verde e prima della fine della pista. Tre animali, sempre più pesanti.','<b>Hold down</b> to run, <b>let go</b> to jump. You fly only if you let go past the green line and before the end of the runway. Three animals, heavier and heavier.'),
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
 goal:L('<b>Tieni premuto</b> per accelerare, lascia per rallentare. Babbo deve andare a 3.000 km al secondo: vedi fin dove arrivi. Sopra gli 8 km/s la slitta scotta: resta fra 8 e 11,2 km/s per 4 secondi, ma non bruciare e non scappare nello spazio!','<b>Hold down</b> to speed up, let go to slow down. Santa must go 3,000 km a second: see how far you get. Above 8 km/s the sleigh gets hot: stay between 8 and 11.2 km/s for 4 seconds, but don’t burn up or fly off into space!'),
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
 goal:L('<b>Tieni premuto per frenare</b>: più tieni, più la frenata è forte. Fermati sopra il camino. Ma sopra i 9 g, il massimo di un pilota di caccia, Babbo vede grigio e sviene: frena presto e a colpi. Tre tetti, sempre più veloci.','<b>Hold down to brake</b>: the longer you hold, the harder you brake. Stop above the chimney. But above 9 g, the most a fighter pilot can take, Santa sees grey and passes out: brake early and in bursts. Three roofs, faster and faster.'),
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
 goal:L('<b>Tieni premuto per caricare</b> il motore e <b>lascia quando la barra è nel verde</b>: è una spinta piena. Arriva al 50%, al 90%, al 99% della velocità della luce. Guarda il raggio di luce: ti supera sempre alla stessa velocità.','<b>Hold to charge</b> the engine and <b>let go when the bar is in the green</b>: that’s a full push. Reach 50%, 90%, 99% of the speed of light. Watch the light beam: it always overtakes you at the same speed.'),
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
 goal:L('<b>Tieni premuto per stringere Babbo</b> come un tubetto di dentifricio: più è stretto, più si allunga. Quando il camino passa sotto, deve essere più stretto del camino. Stretto giusto, poco meno del camino, vale doppio.','<b>Hold down to squeeze Santa</b> like a toothpaste tube: the thinner he gets, the taller he grows. When the chimney passes under him, he must be thinner than the chimney. Just a little thinner is worth double.'),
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
 goal:L('<b>Tieni premuto per aprire la bocca</b> di Babbo: mangia i biscotti che arrivano. Ma chiudila quando arriva il carbone! Ogni biscotto dà energia: vediamo quanta ne serve per ripartire da una casa.','<b>Hold down to open Santa’s mouth</b>: eat the cookies that fly in. But shut it when coal comes! Every cookie gives energy: let’s see how much it takes to set off from one home.'),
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

function livello(i){stop();limg();const d=LIV[i],k=i+1;$('#extra').innerHTML='';pip(1);
 api.sc(`<canvas width="${CW*2}" height="${CH*2}" style="width:100%;height:100%;display:block;touch-action:none;cursor:pointer" aria-label="${d.ora}"></canvas>`);
 const cv=$('#sc canvas'),c=cv.getContext('2d');c.scale(2,2);
 const K={down:false,tap:false,rel:false,el:0,shake:0,P:[],X:[],
  scossa:n=>{K.shake=Math.max(K.shake,n)},
  sprizza:(x,y,col,n=10,v=200)=>{for(let j=0;j<n;j++)K.P.push({x,y,vx:(Math.random()-.5)*v*2,vy:-Math.random()*v*1.3,life:.5+Math.random()*.4,col})},
  scritta:(t,x,y,col='#fff',sz=22,life=1)=>{if(t)K.X.push({t,x,y,col,sz,life,v:-50})},
  grande:(t,col=ORO)=>{K.X.push({t,x:CW/2,y:CH/2-30,col,sz:40,life:1.3,v:0})}};
 let s=d.init(),stato='pronto',cd=0,last=null,ris=null;
 if(location.search.includes('prova'))window.__s=()=>({s,K,stato,ris});/* per i test automatici */
 const giu=()=>{if(K.down)return;K.down=true;K.tap=true;if(stato==='pronto'){stato='via';cd=1;SU.tic()}},su=()=>{if(K.down){K.down=false;K.rel=true}};
 cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}giu()};cv.onpointerup=cv.onpointercancel=su;cv.oncontextmenu=e=>e.preventDefault();
 const kd=e=>{if(!cv.isConnected)return removeEventListener('keydown',kd);if(e.code==='Space'){e.preventDefault();if(!e.repeat)giu()}},
  ku=e=>{if(!cv.isConnected)return removeEventListener('keyup',ku);if(e.code==='Space'){e.preventDefault();su()}};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 api.msg(d.goal);api.ctl(`<p class="tasti">${L('Si gioca toccando la scena o con la barra spaziatrice.','Play by touching the scene or with the space bar.')}</p>`);
 const chiudi=()=>{stato='fine';ris=d.esito(s);K.down=false;pip(2);
  const old=S.st[k]||0;if(ris.st>old){S.st[k]=ris.st;save();conto()}
  ris.st?SU.fine():SU.no();
  api.msg(ris.msg);
  api.ctl(`<div class="fila">${stars(ris.st)}<span>${ris.st<3?L(`Record: ${S.st[k]||0} su 3`,`Best: ${S.st[k]||0} of 3`):L('Tre stelle!','Three stars!')}</span></div>
   <button class="btn ${ris.st<3?'oro':''}" id="lr">${L('Riprova','Play again')}</button><button class="btn ${ris.st<3?'alt':'oro'}" id="lf">${L('Il conto vero','The real sum')}</button>`
   +(k<10?`<a class="btn alt" href="#t${k+1}">${L('Prossima tappa','Next stop')}</a>`:`<a class="btn alt" href="#pagella">${L('La pagella','The report card')}</a>`));
  api.on('lr',()=>livello(i));api.on('lf',()=>verdetto(ris.st))};
 api.loop(t=>{if(!cv.isConnected)return false;if(last===null)last=t;const dt=Math.min(.05,(t-last)/1000);last=t;
  if(stato==='via'){cd-=dt;if(cd<=0){stato='gioco';K.tap=false}}
  else if(stato==='gioco'){K.el+=dt;d.step(s,dt,K);if(d.dur&&K.el>=d.dur&&!s.fine)s.fine='tempo';if(s.fine)chiudi()}
  K.shake*=Math.pow(.02,dt);K.P.forEach(o=>{o.life-=dt;o.vy+=600*dt;o.x+=o.vx*dt;o.y+=o.vy*dt});K.P=K.P.filter(o=>o.life>0);
  K.X.forEach(o=>{o.life-=dt;o.y+=o.v*dt});K.X=K.X.filter(o=>o.life>0);
  c.save();c.clearRect(0,0,CW,CH);if(K.shake>.5)c.translate((Math.random()-.5)*K.shake,(Math.random()-.5)*K.shake);
  d.draw(c,s,K);
  K.P.forEach(o=>{c.globalAlpha=Math.max(0,Math.min(1,o.life*2));c.fillStyle=o.col;c.fillRect(o.x-3,o.y-3,6,6)});c.globalAlpha=1;
  K.X.forEach(o=>{c.globalAlpha=Math.min(1,o.life*2.5);scritto(c,o.t,o.x,o.y,o.sz,o.col)});c.globalAlpha=1;
  c.fillStyle='#0d1438cc';c.beginPath();c.roundRect(12,12,CW-24,46,14);c.fill();scritto(c,d.hud(s),30,36,22,'#fff','left',0);
  if(d.dur){barraC(c,CW-200,29,170,12,K.el/d.dur,ORO);scritto(c,L('tempo','time'),CW-210,36,15,'#fff','right',0)}
  if(stato!=='gioco'){c.fillStyle='#0d1438b0';c.fillRect(-30,-30,CW+60,CH+60);
   if(stato==='pronto'){scritto(c,d.ora,CW/2,CH/2-30,46,ORO);scritto(c,L('Tocca per partire','Tap to start'),CW/2,CH/2+30,26,'#fff')}
   else if(stato==='via')scritto(c,cd>.5?L('Pronti…','Ready…'):L('Via!','Go!'),CW/2,CH/2,54,ORO);
   else{scritto(c,ris.tit,CW/2,CH/2-50,46,'#fff');[0,1,2].forEach(j=>stellaC(c,CW/2-70+j*70,CH/2+30,28,j<ris.st))}}
  c.restore();K.tap=false;K.rel=false})}

/* ---------- strada ---------- */
function vai(){const h=location.hash;const m=h.match(/^#t(\d+)$/);
 if(m&&+m[1]>=1&&+m[1]<=10)apri(+m[1]-1);else if(h==='#pagella')pagella();else if(h==='#notte')notte();else casaIn()}
addEventListener('hashchange',vai);conto();
$('#snd').onclick=()=>{S.snd=!S.snd;save();S.snd?MUS.start():MUS.stop();$('#snd').setAttribute('aria-pressed',S.snd)};$('#snd').setAttribute('aria-pressed',S.snd);
$('#leg').onclick=()=>{LEGGI=!LEGGI;$('#leg').setAttribute('aria-pressed',LEGGI);if(LEGGI)leggi($('#play').hidden?$('.cielo p').textContent:$('#msg').innerHTML);else if(window.speechSynthesis)speechSynthesis.cancel()};
if(!window.speechSynthesis)$('#leg').hidden=true;
const st=document.createElement('style');st.textContent='.vola{animation:vola 16s linear infinite}@keyframes vola{from{transform:translate(-160px,150px)}to{transform:translate(960px,40px)}}'+(location.search.includes('og')?'.vola{animation-delay:-9.7s;animation-play-state:paused}.tit>p:not(.vm),#via{display:none}':'');document.head.append(st);/* ?og: slitta ferma per l'immagine social */
vai();
}
