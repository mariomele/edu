/* Il Luna Park della Mente: il motore del gioco, uguale per le due lingue. I testi sono in T, dentro ogni pagina. */
{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const wait=ms=>new Promise(r=>setTimeout(r,RM.matches?Math.min(ms,40):ms));
const fmt=(n,d=2)=>Number(n).toLocaleString(T.loc,{maximumFractionDigits:d});
const pct=x=>(x>=0?'+':'−')+fmt(Math.abs(x)*100,0)+'%';
const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[a.length>>1]};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// numeri scritti a mano: in italiano il punto separa le migliaia, in inglese la virgola
const num=s=>{s=String(s).replace(/\s/g,'');s=T.loc==='it-IT'?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');const v=parseFloat(s);return isFinite(v)?v:NaN};
// la serie più lunga di lanci uguali: [inizio, lunghezza]
const run=a=>{let b=[0,0],s=0;a.forEach((x,i)=>{if(x!==a[s])s=i;if(i-s+1>b[1])b=[s,i-s+1]});return b};
console.assert(run([1,1,0,0,0,1]).join()==='2,3'&&run([1]).join()==='0,1','run');

/* ---------- disegni ---------- */
const lampo=(c='')=>`<svg viewBox="0 0 200 200" aria-hidden="true"><g class="${c}"><path class="lk" d="M78 160l-14 26h-18M122 160l10 24h18"/><path class="f" d="M104 6l18 34 36-22-6 42 42 4-30 30 34 24-42 8 12 42-40-18-18 36-20-34-38 22 6-42L14 124l34-24L20 70l42-4-8-40 36 18Z"/><path class="lk" d="M166 112l26-18M34 114L8 100"/><circle class="e" cx="80" cy="84" r="19"/><circle class="e" cx="124" cy="82" r="22"/><circle class="o" cx="86" cy="84" r="8"/><circle class="o" cx="132" cy="82" r="9"/><path class="o" d="M72 114q32 12 64-4-4 34-32 34-26 0-32-30Z"/></g></svg>`;
const flemma=(sveglia,c='')=>`<svg viewBox="0 0 200 200" aria-hidden="true"><g class="${c}"><path class="s" d="M30 196Q22 118 52 78 66 24 102 24t50 54q30 40 22 118Z"/><path class="e" d="M102 44q-42 0-44 40 2 40 44 40t44-40q-2-40-44-40Z"/><path class="o" d="M62 82q4-18 28-10 4 18-12 24-14 0-16-14ZM142 82q-4-18-28-10-4 18 12 24 14 0 16-14Z"/>${sveglia?'<circle class="e" cx="79" cy="83" r="8"/><circle class="e" cx="125" cy="83" r="8"/><circle class="o" cx="80" cy="83" r="4"/><circle class="o" cx="126" cy="83" r="4"/>':'<path d="M70 85q8 6 16 0M118 85q8 6 16 0" fill="none" stroke="var(--color-eye)" stroke-width="4" stroke-linecap="round"/>'}<ellipse class="o" cx="102" cy="98" rx="9" ry="6"/><path class="lo" d="M88 108q14 9 28 0"/><path class="ls" d="M44 120q-20 24 12 44M160 120q20 24-12 44"/><path class="lo" d="M58 158l14 2M58 168l14 4M146 158l-14 2M146 168l-14 4"/></g>${sveglia?'':'<text class="k" x="158" y="44" font-size="30">Z</text><text class="k" x="182" y="20" font-size="20">Z</text>'}</svg>`;
const PROFG=`<path class="k" d="M50 170h14v50H50zM76 170h14v50H76zM36 216h30v10H36zM74 216h30v10H74z"/><path class="k" d="M34 118q36-16 72 0l8 62q-44 12-88 0Z"/><path class="e" d="M70 112l-13 36 13 30 13-30Z"/><path class="f" d="M56 110l14 7-14 8zM84 110l-14 7 14 8z"/><path d="M36 124Q18 110 14 88M106 124q20 12 16 36" fill="none" stroke="var(--color-ink)" stroke-width="13" stroke-linecap="round"/><circle class="e" cx="14" cy="84" r="8"/><circle class="e" cx="122" cy="162" r="8"/><circle class="e" cx="70" cy="78" r="30" stroke="var(--color-on)" stroke-width="3"/><circle class="o" cx="60" cy="75" r="4"/><circle class="o" cx="81" cy="74" r="4"/><circle cx="81" cy="74" r="10" fill="none" stroke="var(--color-on)" stroke-width="3"/><path class="o" d="M70 92c-9-6-21-4-25 3-3 6-10 4-9-3 4 7 15 6 22 4 6-1 10 0 12 0 2 0 6-1 12 0 7 2 18 3 22-4 1 7-6 9-9 3-4-7-16-9-25-3Z"/><path class="k" d="M44 8h52v42H44z"/><path class="f" d="M44 36h52v9H44z"/><path class="k" d="M28 46h84v9H28z"/>`;
const bust=`<svg viewBox="22 2 98 124" aria-hidden="true">${PROFG}</svg>`;
const duck=(x,y,c)=>`<g class="dk" transform="translate(${x} ${y})"><path class="${c}" d="M-34-6q4 26 32 26 34 0 34-30 4-24-16-24-16 0-16 18-20 6-34 10Z"/><path class="k" d="M30-22l18 6-18 6z"/><circle class="o" cx="18" cy="-22" r="4"/></g>`;
const ART={
 biglietto:`<svg viewBox="0 0 160 110"><path class="k" d="M8 26h92v14H8zM8 62h14v14H8z"/><text class="k" x="30" y="77" font-size="18">?</text></svg>`,
 palloncini:`<svg viewBox="0 0 160 110"><circle class="k" cx="52" cy="46" r="40"/><circle class="p" cx="52" cy="46" r="27"/><circle class="k" cx="52" cy="46" r="13"/><path class="lk" d="M140 46H100M114 28L96 46l18 18M52 86v20"/></svg>`,
 specchi:`<svg viewBox="0 0 160 110"><path class="lk" d="M30 32h100M48 14L30 32l18 18M112 14l18 18-18 18M30 84h100M14 68l16 16-16 16M146 68l-16 16 16 16"/></svg>`,
 papere:`<svg viewBox="0 0 160 110"><g transform="translate(76 52) scale(1.5)"><path class="k" d="M-34-6q4 26 32 26 34 0 34-30 4-24-16-24-16 0-16 18-20 6-34 10ZM30-22l18 6-18 6z"/><circle class="p" cx="18" cy="-22" r="4"/></g><path class="lk" d="M6 100q18-12 37 0t37 0 37 0 37 0"/></svg>`,
 ruota:`<svg viewBox="0 0 160 110"><path class="k" d="M6 14h148v82H6z"/><g class="p"><path d="M16 26h38v58H16zM61 26h38v58H61zM106 26h38v58h-38z"/></g><g class="k" font-size="42" text-anchor="middle"><text x="35" y="70">1</text><text x="80" y="70">4</text><text x="125" y="70">0</text></g></svg>`,
 vetrine:`<svg viewBox="0 0 160 110"><path class="lk" d="M9 13h66v84H9zM89 13h66v84H89z"/><path class="k" d="M12 37h60v57H12zM92 73h60v21H92z"/></svg>`,
 treno:`<svg viewBox="0 0 160 110"><path class="k" d="M36 106V52q0-46 44-46t44 46v54l-15-14-14 14-15-14-15 14-14-14Z"/><circle class="p" cx="64" cy="48" r="10"/><circle class="p" cx="96" cy="48" r="10"/><ellipse class="p" cx="80" cy="74" rx="9" ry="12"/></svg>`,
 veggente:`<svg viewBox="0 0 160 110"><circle class="k" cx="80" cy="46" r="42"/><path class="k" d="M44 88h72l12 18H32z"/><path class="p" d="M48 46q32-30 64 0-32 30-64 0Z"/><circle class="k" cx="80" cy="46" r="11"/></svg>`,
 moneta:`<svg viewBox="0 0 160 110"><ellipse class="k" cx="54" cy="56" rx="46" ry="48"/><circle class="p" cx="54" cy="56" r="33"/><text class="k" x="54" y="71" font-size="42" text-anchor="middle">?</text><ellipse class="k" cx="130" cy="56" rx="12" ry="48"/></svg>`,
 gru:`<svg viewBox="0 0 160 110"><path class="lk" d="M80 0v22M66 34Q34 52 56 84M94 34q32 18 10 50"/><path class="k" d="M60 20h40v16H60z"/><path class="k" d="M60 104V82l10 8 10-14 10 14 10-8v22z"/></svg>`,
 notte:`<svg viewBox="0 0 140 230">${PROFG}</svg>`};
// i fantasmi sulle due porte del treno
const GH=[ART.treno,`<svg viewBox="0 0 160 110"><path class="k" d="M20 106Q10 30 62 26q10-22 30 0 56 4 46 80-10-18-20 0-12-18-24 0-12-18-24 0-14-18-26 0-12-18-24 0Z"/><path class="p" d="M48 52l24 10-24 8zM112 52l-24 10 24 8zM56 84h48l-8 10-8-8-8 8-8-8-8 8z"/></svg>`];
// la testa di profilo, con i due inquilini che si sovrappongono
const SCENE=`<svg class="scene" viewBox="0 0 520 470" role="img" aria-label="${T.home.alt}"><path d="M250 8C118 2 58 88 62 178c2 28-10 44-40 84-10 14-2 22 34 28-4 20-2 30 6 36-6 8-4 16 6 22-8 40 12 54 92 46l10 76h230c-14-60 8-96 40-140C500 222 440 18 250 8Z" fill="var(--color-sheet)"/><g class="mul"><g transform="translate(204 92) scale(1.36)">${flemma(0).replace(/<\/?svg[^>]*>/g,'').replace('class=""','class="yawn"')}</g></g><g class="mul"><g transform="translate(66 50) scale(1.16)">${lampo('zip').replace(/<\/?svg[^>]*>/g,'')}</g></g></svg>`;

/* ---------- stato ---------- */
const ORD=['biglietto','palloncini','specchi','papere','ruota','vetrine','treno','veggente','moneta','gru','notte'];
const LV={1:ORD.slice(1,4),2:ORD.slice(4,10),3:['notte']};
let S={res:{}},fresh='',turn=0;
const save=()=>{try{localStorage.setItem('bias2',JSON.stringify(S))}catch(e){}};
const mark=(k,c)=>{S.res[k]=c?'c':'r';fresh=k;save()};
const next=k=>ORD.slice(ORD.indexOf(k)+1).find(x=>!S.res[x])||ORD.find(x=>!S.res[x])||'svelato';
const main=$('#main'),html=h=>{main.innerHTML=h};
const U=T.ui,B=T.b;

/* ---------- pezzi comuni ---------- */
const said=(t,w='p')=>`<div class="said ${w}">${w==='f'?lampo():w==='s'?flemma(1):bust}<p aria-live="polite">${t}</p></div>`;
const bars=(rows,max,u='')=>`<div class="bars">${rows.map(([l,v,c])=>`<div class="bar"><span>${l}</span><span><i class="${c||''}" style="--w:${Math.max(3,v/max*100)}%"></i></span><span class="num">${fmt(v)}${u}</span></div>`).join('')}</div>`;
const booth=(k,dark)=>html(`<div class="band"><div class="wrap"><h1 tabindex="-1">${B[k].t}</h1><p class="big">${B[k].lead}</p></div></div><div class="wrap" id="zona"><div class="play"><div class="stage ${dark||''}" id="stage"></div><div class="card" id="card" tabindex="-1"></div></div></div>`);
const stage=h=>{$('#stage').innerHTML=h};
// riscrive la scheda senza perdere il fuoco di chi gioca da tastiera
const card=h=>{const c=$('#card'),had=c.contains(document.activeElement);c.innerHTML=h;if(had)c.focus({preventScroll:true})};
const pick=(sel,fn,root=$('#card'))=>$$(sel,root).forEach(b=>b.onclick=()=>fn(b.dataset.v,b));
const step=(i,n)=>`<p class="step">${U.step(i,n)}</p>`;
const intro=(t,rule,go,fn)=>{card(said(t)+(rule?`<p class="big">${rule}</p>`:'')+`<div class="row"><button class="btn go" id="go">${go}</button></div>`);$('#go').onclick=fn};
const up=()=>scrollTo({top:0,behavior:'instant'});

/* la fine di ogni bancarella: chi ha risposto, le tue mosse, e solo dopo il nome del trucco */
function verdict(k,c,line,data){
 mark(k,c);$('.band').classList.add(c?'c':'r');
 const b=B[k],n=next(k);
 $('#zona').innerHTML=`<div class="res"><div class="who ${c?'c':'r'}">${c?lampo():flemma(1)}<div class="stack"><h2 tabindex="-1" id="vh">${c?b.c||U.c:b.r||U.r}</h2><p class="big">${line}</p></div></div><div class="data">${data}</div></div>
 <div class="row"><button class="btn go" id="why">${U.why}</button><button class="btn" id="again">${U.again}</button></div>
 <section id="sv" hidden><div class="ticket"><div class="t1"><small>${U.name}</small><h2 tabindex="-1">${b.n}</h2><p>${b.w}</p></div><div class="t2"><small>${U.move}</small><h3>${b.m}</h3><p>${b.mt}</p></div></div>
 <div class="lab"><div class="stack"><h3>${U.exp}</h3><p>${b.s[0]}</p>${b.s[1]?bars(...b.s[1]):''}</div><div class="stack"><h3>${U.life}</h3><p>${b.e}</p></div></div>
 <div class="row"><a class="btn go" href="#${n}">${n==='svelato'?U.secrets:U.next+' '+B[n].t}</a><a class="btn" href="#inizio">${U.map}</a></div></section>`;
 $('#why').onclick=e=>{e.target.parentNode.hidden=true;$('#sv').hidden=false;$('#sv h2').focus({preventScroll:true});$('#sv').scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'})};
 $('#again').onclick=()=>{turn++;GAMES[k]();up()};
 up();$('#vh').focus({preventScroll:true});
}

/* ---------- la mappa ---------- */
function home(){
 const nx=next('inizio'),started=S.res.biglietto;
 const bill=k=>{const r=S.res[k],b=B[k];return `<li><a class="bill ${r||''} ${k===nx?'next':''} ${k===fresh?'new':''}" href="#${k}"><span class="ic">${ART[k].replace('<svg','<svg aria-hidden="true"')}</span><h3>${b.t}</h3><p>${r?`<b>${b.n}</b>${b.m}`:b.d}</p></a></li>`};
 const head=i=>`<header><span class="num">${i}</span><div><h2>${T.lv[i-1][0]}</h2><p>${T.lv[i-1][1]}</p></div></header>`;
 html(`<div class="wrap"><div class="open"><div class="stack"><h1 tabindex="-1">${T.home.h}</h1><p class="big">${T.home.p}</p><div class="row"><a class="btn go" href="#${started?nx:'biglietto'}">${started?(nx==='svelato'?U.secrets:U.go+' '+B[nx].t):T.home.go}</a></div></div>${SCENE}</div>
 <section class="lv">${head(1)}<ul class="bills">${LV[1].map(bill).join('')}</ul></section>
 <section class="lv">${head(2)}<ul class="bills">${LV[2].map(bill).join('')}</ul><ul class="legend"><li><i></i>${T.home.lf}</li><li><i></i>${T.home.ls}</li></ul></section>
 <section class="lv">${head(3)}<div class="finale"><div class="stack"><h3>${B.notte.t}</h3><p class="big">${S.fin?T.notte.best(...S.fin):B.notte.d}</p><a class="btn" href="#notte">${T.home.fin}</a></div>${ART.notte}</div></section></div>`);
 fresh='';
}

/* ---------- il biglietto ---------- */
function biglietto(){
 const t=T.biglietto;booth('biglietto');
 stage(`<div class="stack" style="width:100%"><p class="q">${t.q}</p>${flemma(0)}</div>`);$('#stage svg').style.width='min(230px,60%)';
 card(said(t.p)+`<form novalidate><label for="in">${t.l}</label><div class="row"><input id="in" inputmode="decimal" autocomplete="off" placeholder="${t.ph}" aria-describedby="er"><b>${t.cur}</b><button class="btn go">${t.go}</button></div><p class="err" id="er" aria-live="polite"></p></form>`);
 $('form').onsubmit=e=>{
  e.preventDefault();
  const s=$('#in').value.trim();let n=parseFloat(s.replace(/[^\d.,]/g,'').replace(',','.'));
  if(!isFinite(n)){$('#er').textContent=t.er;return}
  if(n>=1&&!/[.,]/.test(s))n/=100; // ha scritto i centesimi
  const c=Math.abs(n-.05)>.001,bar=(a,b,g)=>`<svg viewBox="0 0 440 84" role="img" aria-label="${g}"><path class="s" d="M0 0h${a}v36H0z"/><path class="f" d="M${a} 0h${b}v36H${a}z"/><path class="f" d="M0 46h${b}v36H0z"/><text class="o" x="12" y="25" font-size="18">${t.one}</text></svg>`;
  verdict('biglietto',c,Math.abs(n-.1)<.001?t.ten:c?t.other(fmt(n)):t.ok,`<h3>${t.check}</h3><p>${t.no}</p>${bar(320,60,t.no)}<p>${t.yes}</p>${bar(320,30,t.yes)}`);
 };
}

/* ---------- 1. il tirassegno ---------- */
function palloncini(){
 const t=T.palloncini,id=turn;booth('palloncini','dark');
 const rest=()=>stage(`<div class="range"><div></div><div></div></div>`);rest();
 const R=[[],[]],E=[0,0];
 async function round(r){
  // primo giro: parola e posto d'accordo; secondo giro: quasi mai
  const list=shuffle(r?[1,1,1,1,1,1,1,1,0,0]:[0,0,0,0,0,0,0,0]).map(x=>{const w=Math.random()<.5?0:1;return{w,at:x?1-w:w}});
  card(`<p class="big">${t.rule}</p><div class="two"><button class="btn fast" data-v="0">${t.side[0]}</button><button class="btn slow" data-v="1">${t.side[1]}</button></div><p class="soft kb">${t.keys}</p>`);
  let hit=null;
  pick('[data-v]',v=>hit&&hit(+v));
  onkeydown=e=>{const v={ArrowLeft:0,ArrowRight:1}[e.key];if(v!==undefined&&hit){e.preventDefault();hit(v)}};
  for(const q of list){
   rest();await new Promise(r=>setTimeout(r,380+Math.random()*420));if(id!==turn)return;
   $$('.range div')[q.at].innerHTML=`<span class="ball ${q.at?'alt':''}">${t.side[q.w]}</span>`;
   const t0=performance.now(),v=await new Promise(r=>hit=r);hit=null;if(id!==turn)return;
   if(v===q.w){if(q.at!==q.w||!r)R[r].push(performance.now()-t0)}
   else{E[r]++;const s=$('#stage');s.classList.remove('miss');void s.offsetWidth;s.classList.add('miss')}
  }
  onkeydown=null;rest();
  if(!r)return intro(t.mid,'',t.go2,()=>round(1));
  const a=R[0].length?med(R[0]):0,b=R[1].length?med(R[1]):0,c=b-a>30||E[1]>E[0];
  verdict('palloncini',c,c?t.c(Math.round(b-a),E[1]):t.r,`<h3>${t.h}</h3>`+bars([[t.b1,Math.round(a)],[t.b2,Math.round(b),'hi']],Math.max(a,b,1),' ms')+`<p>${t.er(E[0],E[1])}</p><p>${t.note}</p>`);
 }
 intro(t.p,t.rule,t.go,()=>round(0));
}

/* ---------- 2. gli specchi ---------- */
function specchi(){
 const t=T.specchi,L=260,err=[];booth('specchi');
 const fin=(x,y,d)=>`M${x+d*30} ${y-26}L${x} ${y}l${d*30} 26`;
 const line=(x,y,l,out)=>`<path class="lk" d="M${x} ${y}h${l}"/><path class="lk fins" d="${fin(x,y,out?-1:1)}${fin(x+l,y,out?1:-1)}"/>`;
 const draw=(i,v)=>`<svg class="lines" viewBox="0 0 480 250" role="img" aria-label="${t.alt}">${line(140,70,L,i)}${line(86,180,v,!i)}</svg>`;
 const show=i=>{
  let v=i?190:350;stage(draw(i,v));
  card((i?step(2,2):said(t.p)+step(1,2))+`<p class="q">${t.q}</p><form><label for="sl">${t.l}</label><input type="range" id="sl" min="170" max="370" value="${v}"><button class="btn go">${t.go}</button></form>`);
  $('#sl').oninput=e=>{v=+e.target.value;stage(draw(i,v))};
  $('form').onsubmit=e=>{e.preventDefault();err.push(i?(v-L)/L:(L-v)/L);V.push(v);i?end():show(1)};
 };
 const V=[];
 const end=()=>{
  const m=avg(err),c=m>.03;
  const row=(i,y)=>`<g class="fins">${line(60,y,L,i)}${line(60,y+64,V[i],!i)}</g><path class="lk" d="M60 ${y}h${L}M60 ${y+64}h${V[i]}"/>`;
  verdict('specchi',c,c?t.c(fmt(m*100,0)):t.r,`<h3>${t.h}</h3><svg class="lines ruled" viewBox="0 0 480 300" role="img" aria-label="${t.h}"><path class="f mul" d="M60 10h${L}v280H60z"/>${row(0,40)}${row(1,190)}</svg><p>${t.note}</p>`);
 };
 show(0);
}

/* ---------- 3. le papere ---------- */
function papere(){
 const t=T.papere,id=turn;booth('papere');
 const N=9+(Math.random()*4|0),LEN=15.5;
 const list=shuffle([...Array(N).fill('f'),...Array(20-N).fill('s')]).map((c,i)=>({c,lane:i%2,at:(i>>1)*1.08+(i%2)*.5}));
 const pond=again=>`<svg class="pond ${again?'again':''}" viewBox="0 0 600 380" role="img" aria-label="${t.alt}"><path class="k" d="M0 0h600v10H0z"/><path class="f hl" d="M0 20h600v190H0z"/><g id="prof"><g transform="scale(.86)">${PROFG}</g></g><path d="M0 250q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0v130H0z" fill="var(--color-paper-2)"/>${list.map(d=>duck(-90,0,d.c)).join('')}</svg>`;
 stage(pond());$('#prof').setAttribute('transform','translate(-200 0)');
 const roll=again=>new Promise(done=>{
  stage(pond(again));const dk=$$('.dk'),pr=$('#prof'),t0=performance.now();
  // il Professore passa fra 4,5 e 11 secondi: il movimento qui è il gioco, quindi resta anche con le animazioni ridotte
  const f=now=>{
   if(id!==turn||!pr.isConnected)return;
   const s=(now-t0)/1000;
   list.forEach((d,i)=>{const x=(s-d.at)*(d.lane?165:150);dk[i].setAttribute('transform',d.lane?`translate(${660-x} ${330+Math.sin(s*5+i)*5}) scale(-1.05 1.05)`:`translate(${x-60} ${262+Math.sin(s*4+i)*5})`)});
   pr.setAttribute('transform',`translate(${640-(s-4.5)*115} ${22+Math.abs(Math.sin(s*6))*-8})`);
   s<LEN?requestAnimationFrame(f):done();
  };
  requestAnimationFrame(f);
 });
 intro(t.p,t.rule,t.go,async()=>{
  card(`<p class="q">${t.rule}</p><p class="soft">${t.now}</p>`);if(innerWidth<861)$('#stage').scrollIntoView({block:'center'});
  await roll();
  card(said(t.ask)+`<div class="five" style="grid-template-columns:repeat(4,1fr)">${[-3,-2,-1,0,1,2,3,4].map(d=>`<button class="btn" data-v="${N+d}">${N+d}</button>`).join('')}</div>`);
  pick('[data-v]',g=>{
   card(`<p class="q">${t.else}</p><div class="opts">${t.o.map((o,i)=>`<button class="opt" data-v="${i}">${o}</button>`).join('')}</div>`);
   pick('[data-v]',v=>{
    const c=+v!==2;
    verdict('papere',c,c?t.c:t.r,`<h3>${+g===N?t.right(N):t.wrong(N,g)}</h3><div class="stage" id="stage">${pond(1)}</div><div class="row"><button class="btn" id="re">${t.re}</button></div>`);
    $('#prof').setAttribute('transform','translate(250 22)');
    $('#re').onclick=()=>roll(1);
   });
  });
 });
}

/* ---------- 4. il contanumeri ---------- */
function ruota(){
 const t=T.ruota,Q=t.q,hi=shuffle([1,1,0,0]),ans=[],id=turn;booth('ruota','dark');
 const reels=(n,spin)=>{const d=n==null?'':String(n);stage(`<div><div class="reels num ${spin?'spin':''}" aria-live="${spin?'off':'polite'}">${[...d.padStart(5,' ')].map(c=>`<span class="reel ${c===' '?'off':''}">${c}</span>`).join('')}</div><p class="unit" id="un"></p></div>`)};
 const a=i=>Q[i].a[hi[i]];
 const spin=i=>{
  reels(null);card(step(i+1,4)+said(t.say[i])+`<div class="row"><button class="btn go" id="go">${t.go}</button></div>`);
  $('#go').onclick=async()=>{
   $('#go').disabled=true;for(let j=0;j<14;j++){reels(Math.random()*89999+10000|0,1);await wait(75);if(id!==turn)return}
   reels(a(i));$('#un').textContent=Q[i].u;
   card(step(i+1,4)+`<p class="q">${Q[i].c(fmt(a(i)))}</p><div class="two">${Q[i].o.map(o=>`<button class="btn" data-v="">${o}</button>`).join('')}</div>`);
   pick('[data-v]',()=>{
    card(step(i+1,4)+said(t.est)+`<form novalidate><label for="in">${Q[i].q}</label><div class="row"><input id="in" inputmode="numeric" autocomplete="off" aria-describedby="er"><b>${Q[i].u}</b><button class="btn go">${t.ok}</button></div><p class="err" id="er" aria-live="polite"></p></form>`);
    $('#in').focus();
    $('form').onsubmit=e=>{e.preventDefault();const v=num($('#in').value);if(!(v>0)){$('#er').textContent=t.er;return}ans.push(v);i<3?spin(i+1):end()};
   });
  };
 };
 const end=()=>{
  const r=Q.map((q,i)=>({q,n:a(i),hi:hi[i],v:ans[i],r:Math.log(ans[i]/q.t)})),mh=avg(r.filter(x=>x.hi).map(x=>x.r)),ml=avg(r.filter(x=>!x.hi).map(x=>x.r)),c=mh-ml>Math.log(1.15);
  verdict('ruota',c,c?t.c(pct(Math.exp(mh)-1),pct(Math.exp(ml)-1)):t.r,`<h3>${t.h}</h3><p class="soft">${t.key}</p>${r.map(x=>{const w=Math.min(Math.abs(x.r)/Math.log(6),1)*50,p=pct(Math.exp(x.r)-1);return `<div><p><b>${x.q.s}</b><br>${t.row(fmt(x.n),fmt(x.v),fmt(x.q.t)+' '+x.q.u)} <b>${p}</b></p><div class="trk" role="img" aria-label="${p}"><i class="${x.hi?'hi':''}" style="left:${x.r>=0?50:50-w}%;width:${Math.max(w,1)}%"></i></div></div>`}).join('')}`);
 };
 spin(0);
}

/* ---------- 5. le vetrine ---------- */
function vetrine(){
 const t=T.vetrine,a={};booth('vetrine');
 const K=Object.fromEntries(t.s.map(x=>[x.k,x]));
 const show=i=>{
  const it=t.s[i];
  stage(`<div class="poster ${i%2?'alt':''}"><span class="small">${it.sh}</span><b>${it.cl}</b></div>`);
  card(step(i+1,6)+(i?'':said(t.p))+`<p class="q">${it.x}</p>`+(it.o?`<div class="opts">${it.o.map((o,j)=>`<button class="opt" data-v="${j}">${o}</button>`).join('')}</div>`
   :`<div class="five">${[1,2,3,4,5].map(j=>`<button class="btn" data-v="${j}" aria-label="${t.of5(j)}">${j}</button>`).join('')}</div><div class="ends"><span>${t.ends[0]}</span><span>${t.ends[1]}</span></div>`));
  pick('[data-v]',v=>{a[it.k]=+v;i<5?show(i+1):end()});
 };
 const end=()=>{
  const P=[['bo','po',a.bo!==a.po],['hr','hv',a.hr>a.hv],['rb','nl',a.rb>a.nl]],n=P.filter(p=>p[2]).length;
  const cell=k=>`<div><b>${K[k].cl}</b>${K[k].sh}<br>${U.you}: ${K[k].o?t.plan[a[k]]:t.of5(a[k])}</div>`;
  verdict('vetrine',n>0,n?t.c(n):t.r,`<h3>${t.h}</h3><div class="pairs">${P.map((p,i)=>`<div class="pair ${p[2]?'c':'r'}">${cell(p[0])}${cell(p[1])}<p>${t.eq[i]} ${p[2]?t.bad:t.good}</p></div>`).join('')}</div>`);
 };
 show(0);
}

/* ---------- 6. il treno ---------- */
function treno(){
 const t=T.treno,a=[],Q=shuffle(t.q).map(q=>Math.random()<.5?q:[q[1],q[0],q[2]]);booth('treno','dark');
 const show=i=>{
  const q=Q[i];
  stage(`<div class="doors">${[0,1].map(j=>`<button class="door" data-v="${j}">${GH[(i+j)%2]}<span>${q[j][0]}</span></button>`).join('')}</div>`);
  card((i?'':said(t.p))+step(i+1,Q.length)+`<p class="q">${t.ask}</p><p class="soft">${t.how}</p>`);
  pick('[data-v]',v=>{a.push(+v);i<Q.length-1?show(i+1):end()},$('#stage'));
 };
 const end=()=>{
  const bad=Q.map((q,i)=>q[a[i]][1]<q[1-a[i]][1]),n=bad.filter(Boolean).length;
  verdict('treno',n>0,n?t.c(n):t.r,`<h3>${t.h}</h3><div class="pairs">${Q.map((q,i)=>`<div class="pair ${bad[i]?'c':'r'}">${[0,1].map(j=>`<div><b>${q[j][0]}</b><span class="num">${t.n(fmt(q[j][1]))}</span>${j===a[i]?`<br>${t.yours}`:''}</div>`).join('')}<p>${q[2]}</p></div>`).join('')}</div><p class="soft">${t.src}</p>`);
 };
 show(0);
}

/* ---------- 7. la veggente ---------- */
function veggente(){
 const t=T.veggente,a=[];booth('veggente');
 const show=i=>{
  const q=t.q[i];
  stage(`<div class="poster ${i%2?'alt':''}"><span style="width:110px">${ART.veggente.replace('<svg','<svg aria-hidden="true" style="--color-ink:var(--color-on)"')}</span><b>${q.who}</b><p>${q.x}</p></div>`);
  card(step(i+1,3)+(i?'':said(t.p))+`<p class="q">${t.ask}</p><div class="opts">${q.o.map((o,j)=>`<button class="opt" data-v="${j}">${o}</button>`).join('')}</div>`);
  pick('[data-v]',v=>{a.push(+v);i<2?show(i+1):end()});
 };
 const end=()=>{
  const bad=t.q.map((q,i)=>a[i]===q.bad),n=bad.filter(Boolean).length;
  const circ=q=>`<svg viewBox="0 0 440 170" role="img" aria-label="${q.big}; ${q.small}" style="isolation:isolate;max-width:440px"><circle class="s mul" cx="85" cy="85" r="82"/><circle class="f mul" cx="${q.in?112:190}" cy="${q.in?104:140}" r="${q.in?26:18}"/><path class="lk" d="M130 36H210M${q.in?138:206} ${q.in?112:140}H232" style="stroke-width:3"/><foreignObject x="216" y="12" width="224" height="60"><p class="small">${q.big}</p></foreignObject><foreignObject x="238" y="92" width="202" height="78"><p class="small">${q.small}</p></foreignObject></svg>`;
  verdict('veggente',n>0,n?t.c(n):t.r,`<h3>${t.h}</h3>${t.q.map((q,i)=>`<div class="stack">${circ(q)}<p><b>${bad[i]?U.bad:U.good}</b> ${q.e}</p></div>`).join('')}`);
 };
 show(0);
}

/* ---------- 8. la moneta ---------- */
function moneta(){
 const t=T.moneta,me=[],N=20,id=turn;booth('moneta','top0');
 const tape=(a,mark)=>{const r=run(a);return `<div class="tape" role="img" aria-label="${a.map(x=>t.s[x]).join(' ')}">${Array.from({length:N},(_,i)=>`<i class="${i<a.length?(a[i]?'t':'h'):''} ${mark&&i>=r[0]&&i<r[0]+r[1]?'run':''}">${i<a.length?t.s[a[i]]:''}</i>`).join('')}</div>`};
 const show=()=>stage(`<div class="flips"><div><b>${t.mine}</b>${tape(me)}</div></div>`);show();
 card(said(t.p)+`<p class="q">${t.q}</p><div class="two"><button class="btn fast" data-v="0">${t.o[0]}</button><button class="btn slow" data-v="1">${t.o[1]}</button></div><p class="step" id="left" aria-live="polite">${t.left(N)}</p>`);
 pick('[data-v]',async v=>{
  if(me.length>=N)return;me.push(+v);show();$('#left').textContent=t.left(N-me.length);
  if(me.length<N)return;
  card(said(t.wait));
  const real=[[],[],[]];
  for(let i=0;i<N;i++){real.forEach(r=>r.push(Math.random()<.5?0:1));stage(`<div class="flips"><div><b>${t.mine}</b>${tape(me)}</div>${real.map((r,j)=>`<div><b>${t.real(j+1)}</b>${tape(r)}</div>`).join('')}</div>`);await wait(95);if(id!==turn)return}
  const m=run(me)[1],c=m<4;
  verdict('moneta',c,c?t.c(m):t.r(m),`<h3>${t.h}</h3><div class="flips"><div><b>${t.mine}: ${m}</b>${tape(me,1)}</div>${real.map((r,j)=>`<div><b>${t.real(j+1)}: ${run(r)[1]}</b>${tape(r,1)}</div>`).join('')}</div><p>${t.note}</p>`);
 });
}

/* ---------- 9. la gru ---------- */
function gru(){
 const t=T.gru,id=turn,HOME=52,SURE=8,WIN=1/40,G={coins:20,lim:0,spent:0,won:0,dx:200,said:0};booth('gru');
 stage(`<svg class="crane" viewBox="0 0 300 380" role="img" aria-label="${t.alt}"><path class="k" d="M0 0h300v380H0z"/><path d="M14 56h272v222H14z" fill="var(--color-eye)"/><path class="o" d="M18 206h68v72H18z"/>
 <g class="mul"><circle class="f" cx="108" cy="260" r="20"/><circle class="s" cx="146" cy="262" r="20"/><circle class="f" cx="236" cy="262" r="19"/><circle class="s" cx="268" cy="258" r="18"/><circle class="s" cx="122" cy="240" r="16"/><circle class="f" cx="254" cy="240" r="15"/></g>
 <g id="dr" class="mv" style="transform:translate(200px,224px)"><path class="o" d="M-24-12l6-18 7 14 6-18 7 18 6-16 6 20z"/><path class="s" d="M-44-12q14 2 18 10 4-20 32-18 2-12 16-12 16 0 14 18-2 10-10 12 2 24-28 24-26 0-27-20-13-2-15-14Z"/><circle class="o" cx="24" cy="-18" r="3.5"/></g>
 <g id="cl" class="mv open" style="transform:translate(${HOME}px,80px)"><path class="lo" d="M0-160V0"/><path class="o" d="M-16-4h32v15h-32z"/><path id="pl" class="pr lo" d="M-8 11q-14 14-4 31"/><path id="pr" class="pr lo" d="M8 11q14 14 4 31"/></g>
 <path class="f" d="M0 0h300v48H0z"/><text class="o" x="150" y="33" text-anchor="middle" font-size="24">${t.sign}</text><path class="p" d="M104 296h176v34H104zM20 296h62v60H20z"/><text class="k print" x="192" y="319" text-anchor="middle" font-size="17">${t.odds}</text></svg>`);
 const cl=$('#cl'),dr=$('#dr'),at=(el,x,y,d)=>{el.style.transitionDuration=(RM.matches?0:d)+'ms';el.style.transform=`translate(${x}px,${y}px)`;return wait(d+40)};
 card(said(t.p)+`<p>${t.rule}</p><p class="q">${t.q}</p><div class="five" style="grid-template-columns:repeat(4,1fr)">${[3,5,8,12].map(n=>`<button class="btn" data-v="${n}">${n}</button>`).join('')}</div>`);
 pick('[data-v]',v=>{G.lim=+v;play(t.set(v))});
 const play=say=>{
  card(said(say)+`<dl class="meter"><div><dt>${t.m[0]}</dt><dd class="num">${G.coins}</dd></div><div class="${G.spent>G.lim?'over':''}"><dt>${t.m[1]}</dt><dd class="num">${G.spent}</dd></div><div><dt>${t.m[2]}</dt><dd class="num">${G.lim}</dd></div></dl><div class="two"><button class="btn fast" id="try">${t.try}</button><button class="btn slow" id="stop">${t.stop}</button></div>`);
  $('#try').onclick=pull;$('#stop').onclick=ask;
 };
 const pull=async()=>{
  G.coins--;G.spent++;$('#try').disabled=$('#stop').disabled=true;
  const win=Math.random()<WIN,dead=()=>id!==turn;
  await at(cl,G.dx,80,600);await at(cl,G.dx,178,400);cl.classList.remove('open');await wait(200);
  at(dr,G.dx,136,500);await at(cl,G.dx,90,500);if(dead())return;
  if(win){at(dr,HOME,136,700);await at(cl,HOME,90,700);cl.classList.add('open');await at(dr,HOME,360,450);G.won=1;if(!dead())ask();return}
  const x=108+Math.random()*16;at(dr,x,136,600);await at(cl,x,90,600);cl.classList.add('open');G.dx=x;await at(dr,x,224,300);at(cl,HOME,80,400);if(dead())return;
  if(!G.coins){play(t.none);$('#try').disabled=true;return}
  if(G.coins<SURE&&!G.said){G.said=1;return play(t.nosure)}
  play(G.spent<G.lim?t.near[G.spent%t.near.length]:G.spent===G.lim?t.limit(G.lim):t.sunk[(G.spent-G.lim-1)%t.sunk.length]);
 };
 const ask=()=>{
  card(said(G.won?t.won:G.coins>=SURE?t.can(G.coins):t.cant(G.coins))+`<p class="q">${t.tix}</p><div class="opts">${t.o.map((o,i)=>`<button class="opt" data-v="${i}">${o}</button>`).join('')}</div>`);
  pick('[data-v]',v=>{
   const over=Math.max(0,G.spent-G.lim),ct=+v===0,c=over>0||ct;
   verdict('gru',c,over&&ct?t.c2:over?t.c(over):ct?t.ct:t.r,`<h3>${t.h(G.spent,G.lim)}</h3><div class="coins" role="img" aria-label="${t.h(G.spent,G.lim)}">${Array.from({length:Math.max(G.spent,G.lim)},(_,i)=>`<i class="${i>=G.spent?'e':i>=G.lim?'x':''}"></i>`).join('')}</div><p>${t.drop}</p><p>${t.tixe}</p>`);
  });
 };
}

/* ---------- la notte del Professore ---------- */
function notte(){
 const t=T.notte,id=turn;
 const Q=shuffle([...shuffle(t.trap).slice(0,5).map(q=>({...q,bad:1})),...shuffle(t.ok).slice(0,5)]);
 const F={en:6,up:0,trap:0,ok:0,first:0};
 html(`<div class="band"><div class="wrap"><h1 tabindex="-1">${B.notte.t}</h1><p class="big">${B.notte.lead}</p></div></div><div class="wrap" id="zona"><div class="night"><div class="tower"><svg viewBox="0 0 120 470" role="img" aria-label="${t.tower}"><path class="k" d="M48 60h24v390H48zM20 446h80v14H20z"/><circle class="f" cx="60" cy="34" r="30"/><circle class="o" cx="60" cy="34" r="9"/><path d="M30 78h60M30 116h60M30 154h60M30 192h60M30 230h60M30 268h60M30 306h60M30 344h60M30 382h60M30 420h60" stroke="var(--color-muted)" stroke-width="3"/><path class="puck s" id="puck" d="M26 424h68v22H26z"/></svg></div><div class="card" id="card" tabindex="-1"></div></div></div>`);
 const lift=()=>{$('#puck').style.transform=`translateY(${-F.up*36.5}px)`};
 const en=()=>`<div class="energy" role="img" aria-label="${t.en}: ${F.en}"><span>${t.en}</span>${Array.from({length:6},(_,i)=>`<i class="${i<F.en?'':'off'}"></i>`).join('')}</div>`;
 const cont=(i,h)=>{lift();card(step(i+1,10)+h+`<div class="row"><button class="btn go" id="go">${i<9?t.nx:t.end}</button></div>`);$('#go').onclick=()=>i<9?show(i+1):end()};
 const show=i=>{
  const q=Q[i],head=step(i+1,10)+`<p class="q">${q.x}</p>`;
  card(head+said(q.l,'f')+`<div class="two"><button class="btn fast" id="tr">${t.trust}</button><button class="btn slow" id="wk" ${F.en?'':'disabled'}>${F.en?t.wake:t.asleep}</button></div>`+en());
  $('#tr').onclick=()=>{if(q.bad)return cont(i,said(t.gotcha)+`<p class="big">${q.e}</p><p><b>${U.move}:</b> ${B[q.m[0]].m}</p>`);F.ok++;F.up++;cont(i,said(t.fine,'f')+`<p class="big">${q.e}</p>`)};
  $('#wk').onclick=()=>{
   F.en--;
   if(!q.bad)return cont(i,said(t.waste,'s')+`<p class="big">${q.e}</p>`);
   F.trap++;F.up++;lift();let tries=0;
   card(head+said(t.awake,'s')+`<div class="opts">${shuffle(q.m).map(m=>`<button class="opt" data-v="${m}">${B[m].m}</button>`).join('')}</div>`);
   pick('[data-v]',(m,b)=>{if(m!==q.m[0]){tries++;b.disabled=true;$('.said p').textContent=t.retry;return}if(!tries)F.first++;cont(i,said(q.e,'s')+`<p><b>${B[m].n}.</b> ${t.beat}</p>`)});
  };
 };
 const end=()=>{
  const win=F.trap>=4&&F.ok>=4,s=[F.trap,F.ok,F.first];mark('notte',!win);$('.band').classList.add(win?'r':'c');
  if(!S.fin||s[0]+s[1]>S.fin[0]+S.fin[1])S.fin=s;save();
  $('#zona').innerHTML=`<div class="res"><div class="who ${win?'r':'c'}">${win?flemma(1):lampo()}<div class="stack"><h2 tabindex="-1" id="vh">${win?t.win:t.lose}</h2><p class="big">${win?t.wint:F.trap<4?t.loset:t.losew}</p></div></div><div class="data"><dl class="skills">${t.sk.map((k,i)=>`<div><dt>${k}</dt><dd class="num">${s[i]}/5</dd></div>`).join('')}</dl>${said(win?t.bye:t.more)}<div class="row">${win?`<a class="btn go" href="#svelato">${U.secrets}</a><button class="btn" id="re">${U.again}</button>`:`<button class="btn go" id="re">${U.again}</button><a class="btn" href="#inizio">${U.map}</a>`}</div></div></div>`;
  $('#re').onclick=()=>{notte();up()};up();$('#vh').focus({preventScroll:true});
 };
 card(said(t.p)+`<p class="big">${t.rule}</p>`+en()+`<div class="row"><button class="btn go" id="go">${t.go}</button></div>`);
 $('#go').onclick=()=>show(0);
}

/* ---------- i segreti ---------- */
function svelato(){
 const t=T.svelato;
 html(`<div class="wrap"><div class="stack"><h1 tabindex="-1">${t.h}</h1><p class="big">${t.p}</p></div>
 <div class="minds"><div>${lampo()}<h2>${t.f[0]}</h2><p>${t.f[1]}</p></div><div>${flemma(1)}<h2>${t.s[0]}</h2><p>${t.s[1]}</p></div></div>
 <div class="lab"><div class="stack"><h3>${t.when[0]}</h3><p>${t.when[1]}</p></div><div class="stack"><h3>${t.when[2]}</h3><p>${t.when[3]}</p></div></div>
 <h2>${t.th}</h2><table><thead><tr>${t.cols.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${ORD.slice(0,10).map(k=>`<tr><th scope="row"><a href="#${k}">${B[k].t}</a></th><td>${S.res[k]?B[k].n:t.hid}</td><td>${S.res[k]?`<b>${B[k].m}.</b> ${B[k].mt}`:''}</td></tr>`).join('')}</tbody></table>
 <h2>${t.kh}</h2><div class="story">${t.ev.map(([y,x])=>`<div class="ev"><span class="num">${y}</span><p>${x}</p></div>`).join('')}</div>
 <div class="lab"><div class="stack"><h3>${t.doubt[0]}</h3><p>${t.doubt[1]}</p></div><div class="stack"><h3>${t.ar[0]}</h3><p>${t.ar[1]}</p><a class="btn" href="${t.ar[3]}">${t.ar[2]}</a></div></div></div>`);
}

/* ---------- avvio ---------- */
const GAMES={inizio:home,biglietto,palloncini,specchi,papere,ruota,vetrine,treno,veggente,moneta,gru,notte,svelato};
function route(){
 const v=location.hash.slice(1),k=GAMES[v]?v:'inizio';
 turn++;onkeydown=null;
 document.documentElement.dataset.lv=k==='notte'?3:LV[2].includes(k)?2:1;
 $$('.top nav a').forEach(a=>a.getAttribute('href')==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 GAMES[k]();up();
 if(route.on)$('h1').focus({preventScroll:true});route.on=1;
}
$('#reset').onclick=()=>{if(!confirm(U.sure))return;S={res:{}};save();location.hash==='#inizio'?route():location.hash='inizio'};
try{S=JSON.parse(localStorage.getItem('bias2'))||S}catch(e){}
S.res=S.res||{};
addEventListener('hashchange',route);route();
}
