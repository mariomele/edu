#!/usr/bin/env python3
"""Build particelle/en/index.html from the Italian particelle/index.html.

Every Italian string must still be found: if a pair is missing the script stops, so after
editing the Italian game, run it again and fix the pairs it names.
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
s = (ROOT / 'particelle/index.html').read_text()

# one pair per entry: Italian line, then English line
PAIRS = '''
<html lang="it">
<html lang="en">

<title>Il Gioco delle Particelle</title>
<title>The Particle Game</title>

Gioco educativo sul Modello Standard e sugli acceleratori di particelle, per bambini e curiosi. Dieci missioni: si entra dentro un anello d’oro fino ai quark, si accelera materia contro antimateria, si leggono le tracce nel rivelatore, si scelgono gli scontri buoni e si cercano picchi nei grafici fino al bosone di Higgs. Si riempie una tabella di 17 particelle, parente della tavola periodica. Grafica da manifesto stampato a due inchiostri.
An educational game about the Standard Model and particle accelerators, for kids and curious minds. Ten missions: zoom into a gold ring down to the quarks, speed up matter against antimatter, read the tracks in the detector, choose the good collisions and look for peaks in the graphs, all the way to the Higgs boson. You fill a table of 17 particles, a relative of the periodic table. It looks like a poster printed in two inks.

Accendi l’acceleratore, fai scontrare la materia e trova le 17 particelle di cui è fatto tutto, dal quark up al bosone di Higgs.
Switch on the accelerator, smash matter together and find the 17 particles everything is made of, from the up quark to the Higgs boson.

content="Imparare giocando"
content="Learning by playing"

href="favicon.svg"
href="../favicon.svg"

href="apple-touch-icon.png"
href="../apple-touch-icon.png"

og:title" content="Il Gioco delle Particelle"
og:title" content="The Particle Game"

og:url" content="https://mariomele.github.io/edu/particelle/"
og:url" content="https://mariomele.github.io/edu/particelle/en/"

edu/particelle/og.png
edu/particelle/en/og.png

Uno scontro di particelle visto di fronte nel rivelatore, accanto alla scritta Il Gioco delle Particelle.
A particle collision seen from the front inside the detector, next to the words The Particle Game.

og:locale" content="it_IT"
og:locale" content="en_US"

locale:alternate" content="en_US"
locale:alternate" content="it_IT"

aria-label="Il Gioco delle Particelle, pagina iniziale">Il Gioco delle Particelle</a>
aria-label="The Particle Game, home page">The Particle Game</a>

0 di 17</span>
0 of 17</span>

aria-pressed="true">Suoni sì</button>
aria-pressed="true">Sound on</button>

<a id="lingua" href="https://mariomele.github.io/edu/particelle/en/" lang="en" hreflang="en" aria-label="English">EN</a>
<a id="lingua" href="https://mariomele.github.io/edu/particelle/" lang="it" hreflang="it" aria-label="Italiano">IT</a>

hidden>Esci</a>
hidden>Exit</a>

Il gioco ha bisogno di JavaScript per partire.
The game needs JavaScript to start.

Trova i 17 pezzi dell’universo
Find the 17 pieces of the universe

<p>Accendi l’acceleratore, fai scontrare la materia e guarda che cosa salta fuori.</p>
<p>Switch on the accelerator, smash matter together and see what pops out.</p>

href="#m1">Prima missione</a>
href="#m1">First mission</a>

</i>Quark</span>
</i>Quarks</span>

</i>Leptoni</span><span class="f"><i></i>Forze</span><span class="h"><i></i>Higgs, dove i due inchiostri si incrociano</span>
</i>Leptons</span><span class="f"><i></i>Forces</span><span class="h"><i></i>Higgs, where the two inks cross</span>

Il giro del mondo in dieci scontri
Around the world in ten collisions

aria-label="Il tunnel"
aria-label="The tunnel"

Il numero 18 tocca a te</h1>
Number 18 is up to you</h1>

Con 17 pezzi spieghi tutto quello che puoi toccare, dalle stelle ai calzini. Ma è solo il 5% dell’universo. Il resto non l’ha ancora trovato nessuno.
With 17 pieces you can explain everything you can touch, from stars to socks. But that is only 5% of the universe. Nobody has found the rest yet.

Come si chiamerà la tua particella?
What will your particle be called?

Per esempio, brillone
For example, sparklon

E chi la scopre?
And who discovers it?

placeholder="Il tuo nome"
placeholder="Your name"

Mettila nella tabella
Put it in the table

Quattro misteri ancora aperti
Four mysteries still open

<dt>Materia oscura</dt><dd>Tiene insieme le galassie e nessuno l’ha mai vista.
<dt>Dark matter</dt><dd>It holds galaxies together, and nobody has ever seen it.

<dt>Gravità</dt><dd>Ti tiene per terra, ma la sua particella non si trova.
<dt>Gravity</dt><dd>It keeps your feet on the ground, but nobody can find its particle.

<dt>Antimateria</dt><dd>All’inizio era metà e metà. Dov’è finita l’altra metà?
<dt>Antimatter</dt><dd>At the beginning it was half and half. Where did the other half go?

<dt>Neutrini</dt><dd>Pesano qualcosa, ma nessuno sa quanto.
<dt>Neutrinos</dt><dd>They weigh something, but nobody knows how much.

Da qui al CERN
From here to CERN

<dt>A ogni età</dt><dd>Il CERN di Ginevra ha un museo da toccare, il <a href="https://visit.cern/science-gateway">Science Gateway</a>. L’ingresso è gratis.
<dt>At any age</dt><dd>CERN in Geneva has a hands-on museum, the <a href="https://visit.cern/science-gateway">Science Gateway</a>. Entry is free.

<dt>Alle superiori</dt><dd>Con le <a href="https://masterclass.infn.it">Masterclass dell’INFN</a> passi un giorno da fisico e apri dati veri dell’LHC.
<dt>In high school</dt><dd>At the <a href="https://physicsmasterclasses.org">International Masterclasses</a> you spend a day as a physicist and open real LHC data.

<dt>Da grandi</dt><dd>Al CERN lavorano fisici, ma anche ingegneri, informatici, elettricisti e saldatori.
<dt>As a grown-up</dt><dd>Physicists work at CERN, and so do engineers, programmers, electricians and welders.

<dt>Adesso</dt><dd>Torna in sala di controllo e prova gli <a href="#libero">scontri liberi</a>.
<dt>Right now</dt><dd>Go back to the control room and try the <a href="#libero">free collisions</a>.

Gli atomi fatti con questi pezzi stanno nel <a href="https://mariomele.github.io/edu/elementi/">Gioco degli Elementi</a>.
The atoms made with these pieces live in <a href="https://mariomele.github.io/edu/elementi/en/">The Elements Game</a>.

Gioco indipendente, non collegato al CERN. Gli scontri sono simulati e semplificati, le date e i pesi sono veri.
An independent game, not connected with CERN. The collisions are simulated and simplified, the dates and weights are real.

'Materia e antimateria sono diventate due lampi di luce.'
'Matter and antimatter turned into two flashes of light.'

'L’energia è diventata una coppia di muoni.'
'The energy turned into a pair of muons.'

'Due quark strange: si vedono dalle V.'
'Two strange quarks: you can tell by the Vs.'

'Due quark charm legati insieme, spariti in due muoni.'
'Two charm quarks bound together, gone into two muons.'

'Una coppia di tau, sparita in un elettrone e un muone.'
'A pair of taus, gone into an electron and a muon.'

'Due quark bottom legati insieme, spariti in due muoni.'
'Two bottom quarks bound together, gone into two muons.'

'Due quark e un gluone: tre getti.'
'Two quarks and a gluon: three jets.'

'Un bosone W, sparito in un elettrone e un neutrino invisibile.'
'A W boson, gone into an electron and an invisible neutrino.'

'Un bosone Z, sparito in un elettrone e un positrone.'
'A Z boson, gone into an electron and a positron.'

'Un bosone di Higgs, sparito in due fotoni. Capita di rado.'
'A Higgs boson, gone into two photons. It rarely happens.'

'Due quark top insieme. Più pesante di così non c’è.'
'Two top quarks together. Nothing is heavier than that.'

n:'Quark up',g:'q',m:1,c:'+2/3',pe:'Come 4 elettroni',d:'Sono leggero e sto dappertutto. Due di me e un down, ed ecco un protone.',st:'Stanford, 1968. Spararono elettroni contro i protoni: rimbalzavano su tre puntini durissimi.'
n:'Up quark',g:'q',m:1,c:'+2/3',pe:'Like 4 electrons',d:'I am light and I am everywhere. Two of me and one down, and there is your proton.',st:'Stanford, 1968. They fired electrons at protons: they bounced off three tiny, very hard dots.'

n:'Quark charm',g:'q',m:8,c:'+2/3',pe:'Più di un atomo di idrogeno',d:'Mi hanno trovato in due laboratori diversi. Lo hanno annunciato lo stesso giorno!',st:'11 novembre 1974. Samuel Ting vicino a New York, Burton Richter in California: Nobel a tutti e due.'
n:'Charm quark',g:'q',m:8,c:'+2/3',pe:'More than a hydrogen atom',d:'Two different laboratories found me. They announced it on the same day!',st:'11 November 1974. Samuel Ting near New York, Burton Richter in California: both won the Nobel Prize.'

n:'Quark top',g:'q',m:9,c:'+2/3',pe:'Come un atomo intero di tungsteno',d:'Sono il più pesante di tutti, e il più veloce a sparire.',st:'Vicino a Chicago, 1995. Mi cercavano da 18 anni.'
n:'Top quark',g:'q',m:9,c:'+2/3',pe:'Like a whole tungsten atom',d:'I am the heaviest of all, and the fastest to disappear.',st:'Near Chicago, 1995. They had been looking for me for 18 years.'

n:'Gluone',g:'f',m:6,c:'0',pe:'Niente',d:'Sono la colla dei quark. Se provi a staccarli, tiro ancora più forte.',st:'Amburgo, 1979. Ogni tanto i getti erano tre invece di due: il terzo ero io.'
n:'Gluon',g:'f',m:6,c:'0',pe:'Nothing',d:'I am the glue of the quarks. If you try to pull them apart, I pull even harder.',st:'Hamburg, 1979. Now and then there were three jets instead of two: the third one was me.'

n:'Bosone di Higgs',g:'h',m:10,c:'0',pe:'Come un atomo di cesio',d:'Il mio campo riempie tutto lo spazio, come neve. Chi ci affonda pesa, chi ci scivola sopra è luce.',st:'CERN, 4 luglio 2012. Peter Higgs mi aveva immaginato 48 anni prima. All’annuncio si asciugò una lacrima.'
n:'Higgs boson',g:'h',m:10,c:'0',pe:'Like a caesium atom',d:'My field fills all of space, like snow. If you sink into it you have weight, if you glide over it you are light.',st:'CERN, 4 July 2012. Peter Higgs had imagined me 48 years earlier. At the announcement he wiped away a tear.'

n:'Quark down',g:'q',m:1,c:'−1/3',pe:'Come 9 elettroni',d:'Sono un po’ più pesante di up. Due di me e un up, ed ecco un neutrone.',st:'Stanford, 1968. Mi videro insieme a up, dentro i protoni.'
n:'Down quark',g:'q',m:1,c:'−1/3',pe:'Like 9 electrons',d:'I am a bit heavier than up. Two of me and one up, and there is your neutron.',st:'Stanford, 1968. They saw me together with up, inside protons.'

n:'Quark strange',g:'q',m:4,c:'−1/3',pe:'Come 183 elettroni',d:'Duravo molto più del previsto e nessuno capiva perché. Così mi hanno chiamato strano.',st:'Manchester, 1947. George Rochester e Clifford Butler videro una V arrivata con i raggi del cielo.'
n:'Strange quark',g:'q',m:4,c:'−1/3',pe:'Like 183 electrons',d:'I lasted much longer than expected and nobody knew why. So they called me strange.',st:'Manchester, 1947. George Rochester and Clifford Butler saw a V brought by rays from the sky.'

n:'Quark bottom',g:'q',m:8,c:'−1/3',pe:'Un po’ più di un atomo di elio',d:'Vivo pochissimo, ma faccio in tempo a fare un passetto prima di sparire.',st:'Vicino a Chicago, 1977. Mi trovò la squadra di Leon Lederman, in un picco di muoni come il tuo.'
n:'Bottom quark',g:'q',m:8,c:'−1/3',pe:'A bit more than a helium atom',d:'My life is very short, but I have time for one tiny step before I disappear.',st:'Near Chicago, 1977. Leon Lederman’s team found me, in a peak of muons like yours.'

n:'Fotone',g:'f',m:2,c:'0',pe:'Niente',d:'Sono la luce. Non peso niente e nessuno va più veloce di me.',st:'Berna, 1905. Albert Einstein capì che la luce arriva a granelli.'
n:'Photon',g:'f',m:2,c:'0',pe:'Nothing',d:'I am light. I weigh nothing and nobody goes faster than me.',st:'Bern, 1905. Albert Einstein understood that light comes in grains.'

n:'Elettrone',g:'l',m:1,c:'−1',pe:'Pochissimo: un protone ne vale 1836',d:'Corro nei fili e accendo le lampadine. Giro anche attorno a ogni atomo.',st:'Cambridge, 1897. Joseph John Thomson. Sono stata la prima particella mai scoperta.'
n:'Electron',g:'l',m:1,c:'−1',pe:'Very little: a proton is worth 1836 of me',d:'I run through wires and light up bulbs. You also find me around every atom.',st:'Cambridge, 1897. Joseph John Thomson. I was the first of these particles to be discovered.'

n:'Muone',g:'l',m:3,c:'−1',pe:'Come 207 elettroni',d:'Sono un elettrone gigante e passo attraverso i muri. Uno di noi attraversa la tua mano circa ogni secondo.',st:'Pasadena, 1936. Carl Anderson e Seth Neddermeyer. Un fisico sbottò: «E questo chi l’ha ordinato?»'
n:'Muon',g:'l',m:3,c:'−1',pe:'Like 207 electrons',d:'I am a giant electron and I go through walls. One of us crosses your hand about every second.',st:'Pasadena, 1936. Carl Anderson and Seth Neddermeyer. One physicist grumbled: “Who ordered that?”'

pe:'Quasi come due atomi di idrogeno',d:'Sono il fratellone dell’elettrone: 3477 volte più pesante di lui.',st:'Stanford, 1975. Martin Perl notò scontri impossibili: un elettrone, un muone e nient’altro.'
pe:'Almost like two hydrogen atoms',d:'I am the electron’s big brother: 3477 times heavier.',st:'Stanford, 1975. Martin Perl noticed impossible collisions: an electron, a muon and nothing else.'

n:'Bosone Z',g:'f',m:8,c:'0',pe:'Come un atomo di molibdeno',d:'Porto la forza debole, come W, ma senza carica. Vivo un attimo e mi divido in due.',st:'CERN, 1983. Mi trovarono pochi mesi dopo W.'
n:'Z boson',g:'f',m:8,c:'0',pe:'Like a molybdenum atom',d:'I carry the weak force, like W, but with no charge. I live for an instant and split in two.',st:'CERN, 1983. They found me a few months after W.'

n:'Neutrino elettronico',g:'l',m:7,c:'0',pe:'Quasi niente, nessuno sa quanto',d:'Attraverso la Terra intera senza accorgermene. Ogni secondo miliardi di noi passano dall’unghia del tuo pollice.',st:'1956. Frederick Reines e Clyde Cowan mi presero accanto a un reattore nucleare, 26 anni dopo l’idea di Wolfgang Pauli.'
n:'Electron neutrino',g:'l',m:7,c:'0',pe:'Almost nothing, nobody knows how much',d:'I cross the whole Earth without noticing. Every second billions of us pass through your thumbnail.',st:'1956. Frederick Reines and Clyde Cowan caught me next to a nuclear reactor, 26 years after Wolfgang Pauli’s idea.'

n:'Neutrino muonico',g:'l',m:7,c:'0',pe:'Quasi niente, nessuno sa quanto',d:'Dove nasce un muone, spesso ci sono anch’io. Solo che non mi vede nessuno.',st:'Vicino a New York, 1962. Lederman, Schwartz e Steinberger scoprirono che i neutrini non sono tutti uguali.'
n:'Muon neutrino',g:'l',m:7,c:'0',pe:'Almost nothing, nobody knows how much',d:'Where a muon is born, I am often there too. It is just that nobody sees me.',st:'Near New York, 1962. Lederman, Schwartz and Steinberger discovered that neutrinos are not all the same.'

n:'Neutrino tau',g:'l',m:7,c:'0',pe:'Quasi niente, nessuno sa quanto',d:'Sono l’ultimo arrivato fra i dodici pezzi della materia.',st:'Vicino a Chicago, 2000. Nei primi dati mi trovarono solo quattro volte.'
n:'Tau neutrino',g:'l',m:7,c:'0',pe:'Almost nothing, nobody knows how much',d:'I am the last to arrive of the twelve pieces of matter.',st:'Near Chicago, 2000. In the first data they found me only four times.'

n:'Bosone W',g:'f',m:7,c:'+1 o −1',pe:'Come un atomo di rubidio',d:'Trasformo un quark in un altro. Senza di me il Sole non si accenderebbe.',st:'CERN, gennaio 1983. Mi trovò la squadra di Carlo Rubbia, Nobel l’anno dopo con Simon van der Meer.'
n:'W boson',g:'f',m:7,c:'+1 or −1',pe:'Like a rubidium atom',d:'I turn one quark into another. Without me the Sun would not light up.',st:'CERN, January 1983. Carlo Rubbia’s team found me, and he won the Nobel Prize the next year with Simon van der Meer.'

['Dentro l’oro','Un anello, oggi','u d e'],['Materia contro antimateria','Frascati, 1961','y'],['Chi è passato?','Pasadena, 1936','m']
['Inside the gold','A ring, today','u d e'],['Matter against antimatter','Frascati, 1961','y'],['Who went past?','Pasadena, 1936','m']

['La V dal nulla','Manchester, 1947','s'],['La strana coppia','Stanford, 1975','ta'],['Tre getti','Amburgo, 1979','g']
['The V from nowhere','Manchester, 1947','s'],['The odd couple','Stanford, 1975','ta'],['Three jets','Hamburg, 1979','g']

['L’invisibile','Ginevra, 1983','W ne nm nt'],['Montagne di muoni','Ginevra, 2010','c b Z'],['Il peso massimo','Chicago, 1995','t'],['Il bosone di Higgs','Ginevra, 2012','H']
['The invisible one','Geneva, 1983','W ne nm nt'],['Muon mountains','Geneva, 2010','c b Z'],['The heavyweight','Chicago, 1995','t'],['The Higgs boson','Geneva, 2012','H']

{e:['elettrone','elettroni'],f:['fotone','fotoni'],m:['muone','muoni'],j:['getto','getti'],v:['V','V'],x:['tau','tau'],n:['neutrino','neutrini']}
{e:['electron','electrons'],f:['photon','photons'],m:['muon','muons'],j:['jet','jets'],v:['V','Vs'],x:['tau','taus'],n:['neutrino','neutrinos']}

?'positrone':
?'positron':

(t='Avanti')
(t='Next')

`Cerca<b>${t}</b>`
`Look for<b>${t}</b>`

(k==='v'?'una ':'un ')
(k==='e'?'an ':'a ')

.join(', ')+' e '+
.join(', ')+' and '+

<dt>Carica</dt>
<dt>Charge</dt>

<dt>Peso</dt>
<dt>Weight</dt>

<dt>Scoperta</dt>
<dt>Discovery</dt>

${nuova?'Avanti':'Chiudi'}
${nuova?'Next':'Close'}

'Ingrandito '+(z<3?Math.round(10**z)+' volte':z<6?'migliaia di volte':z<9?'milioni di volte':z<12?'miliardi di volte':'migliaia di miliardi di volte')
'Magnified '+(z<3?Math.round(10**z)+' times':z<6?'thousands of times':z<9?'millions of times':z<12?'billions of times':'trillions of times')

'Ecco un anello d’oro. <b>Tieni premuto</b> per entrarci dentro.','Sembra ancora oro liscio. Continua.','Atomi! L’oro è fatto di palline tutte uguali.','Dentro l’atomo c’è quasi solo vuoto. Se fosse uno stadio, il nucleo al centro sarebbe una biglia.','Il nucleo: protoni e neutroni, stretti stretti.','Dentro un protone ci sono tre quark: due <b>up</b> e un <b>down</b>.'
'Here is a gold ring. <b>Press and hold</b> to go inside.','It still looks like smooth gold. Keep going.','Atoms! Gold is made of little balls, all the same.','Inside the atom there is almost only empty space. If it were a stadium, the nucleus in the middle would be a marble.','The nucleus: protons and neutrons, packed tight.','Inside a proton there are three quarks: two <b>up</b> and one <b>down</b>.'

pulsante('Tieni premuto')
pulsante('Press and hold')

'Prova a costruirne uno'
'Try building one'

scritta(c,'Carica '+
scritta(c,'Charge '+

up, carica +2/3
up, charge +2/3

down, carica −1/3
down, charge −1/3

'Carica +2. Esiste davvero, si chiama Delta, ma sparisce subito. A noi serve '+nome+'.'
'Charge +2. It really exists, it is called Delta, but it disappears at once. We need '+nome+'.'

'Carica −1. Anche questa esiste, per un lampo. A noi serve '+nome+'.'
'Charge −1. This one exists too, for a split second. We need '+nome+'.'

'Carica +1: questo è un altro protone. Serve '+nome+'.':'Carica 0: questo è un neutrone, bello! Ma ora serve '+nome+'.'
'Charge +1: this is another proton. We need '+nome+'.':'Charge 0: this is a neutron, nice! But now we need '+nome+'.'

avanti('Riprova')
avanti('Try again')

'Il <b>protone</b> ha carica +1. Scegli tre quark che facciano +1.'
'The <b>proton</b> has charge +1. Choose three quarks that add up to +1.'

'un protone, con carica +1'
'a proton, with charge +1'

'Un protone!'
'A proton!'

'Il <b>neutrone</b> ha carica 0. Scegli tre quark che facciano zero.'
'The <b>neutron</b> has charge 0. Choose three quarks that add up to zero.'

'un neutrone, con carica 0'
'a neutron, with charge 0'

'Un neutrone! Ti manca il terzo pezzo: l’<b>elettrone</b>, che gira tutto attorno.'
'A neutron! You are missing the third piece: the <b>electron</b>, which goes around the outside.'

'Aggiungi un elettrone'
'Add an electron'

'Un protone e un elettrone: hai fatto un atomo di <b>idrogeno</b>, il numero 1 della tavola periodica.'
'One proton and one electron: you made an atom of <b>hydrogen</b>, number 1 in the periodic table.'

'E gli altri 117?'
'And the other 117?'

'Cambia solo quanti ne metti. <b>118 elementi</b>, tre pezzi: up, down ed elettrone.'
'The only thing that changes is how many you use. <b>118 elements</b>, three pieces: up, down and electron.'

avanti('Prendili')
avanti('Collect them')

toLocaleString('it-IT'
toLocaleString('en-GB'

'Perfetto!':'Bene!'
'Perfect!':'Good!'

'Troppo presto':'Troppo tardi'
'Too early':'Too late'

pulsante('Spingi',
pulsante('Push',

'Tieni: magneti più forti'
'Hold: stronger magnets'

'Centrati!'
'Dead centre!'

'Si sono mancati'
'They missed each other'

pulsante('Scontra',
pulsante('Collide',

'Ogni particella ha un gemello allo specchio. Quello dell’elettrone è il <b>positrone</b>: stesso peso, carica opposta. È antimateria!'
'Every particle has a mirror twin. The electron’s is the <b>positron</b>: same weight, opposite charge. It is antimatter!'

'Questo è AdA, il primo anello dove girarono insieme, a Frascati. Era largo un metro e 30. <b>Batti quando passano nella porta in alto.</b>'
'This is AdA, the first ring where they went round together, in Frascati, Italy. It was 1.3 metres wide. <b>Tap when they pass through the gate at the top.</b>'

uni:'milioni di elettronvolt'
uni:'million electronvolts'

'Energia al massimo. Si incontrano…'
'Full energy. They are about to meet…'

'Spariti! Materia e antimateria si sono cancellate e sono diventate <b>due lampi di luce</b>. I primi scontri di AdA si videro nel 1964, a Orsay in Francia.'
'Gone! Matter and antimatter cancelled each other out and became <b>two flashes of light</b>. AdA’s first collisions were seen in 1964, in Orsay, France.'

'Prendi la luce'
'Collect the light'

e:['Elettrone','Lascia una traccia, poi si ferma nel primo muro.'],f:['Fotone','Nessuna traccia, solo un lampo nel primo muro.'],m:['Muone','Buca tutti i muri e arriva fino in fondo.'],j:['Getto di quark','Uno spruzzo di tracce che si ferma nel secondo muro.']
e:['Electron','It leaves a track, then stops in the first wall.'],f:['Photon','No track, just a flash in the first wall.'],m:['Muon','It goes through every wall, right to the end.'],j:['Quark jet','A spray of tracks that stops in the second wall.']

'Le particelle sono troppo piccole da vedere. Ma il rivelatore è una cipolla di muri, e ognuna <b>si ferma in un punto diverso</b>.'
'Particles are too small to see. But the detector is an onion of walls, and each one <b>stops in a different place</b>.'

'Spara la prima'
'Fire the first one'

'Chi è passato? Confronta il disegno.'
'Who went past? Compare the pictures.'

'La prossima':'Fatto'
'Next one':'Done'

`Non è lui. ${FIRME[r][0]}: ${FIRME[r][1][0].toLowerCase()+FIRME[r][1].slice(1)} Guarda dove finisce questa.`
`Not that one. ${FIRME[r][0]}: ${FIRME[r][1][0].toLowerCase()+FIRME[r][1].slice(1)} Look where this one ends.`

'Ora sai leggere un rivelatore. Il più testardo è il <b>muone</b>: piove dal cielo e attraversa tutto, anche te.'
'Now you can read a detector. The most stubborn one is the <b>muon</b>: it rains from the sky and goes through everything, even you.'

'Prendi il muone'
'Collect the muon'

'Accendi i fasci'
'Switch on the beams'

'Se corrisponde tienilo, altrimenti buttalo.':i===3?'Ora c’è il tempo. Al CERN un computer decide in milionesimi di secondo.':'Tieni o butti?'
'If it matches, keep it. If not, throw it away.':i===3?'Now there is a timer. At CERN a computer decides in millionths of a second.':'Keep it or throw it away?'

['Butta',0,'btn alt'],['Tieni',1]
['Throw away',0,'btn alt'],['Keep',1]

`Tempo scaduto! ${ok?'Era quello giusto: ':'Per fortuna era da buttare: '}${conta(ev)}.`);await avanti('Il prossimo')
`Time is up! ${ok?'It was the right one: ':'Luckily it was one to throw away: '}${conta(ev)}.`);await avanti('Next one')

<b>Presa!</b> ${conta
<b>Got it!</b> ${conta

'Giusto, via.'
'Right, away it goes.'

`Qui ci sono ${conta(ev)}. Cerchiamo ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`Ti è scappata! C’era proprio quello che cerchiamo: ${conta(ev)}.`);s.nu=1;await avanti('Il prossimo')
`This one has ${conta(ev)}. We are looking for ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`It got away! That was just what we are looking for: ${conta(ev)}.`);s.nu=1;await avanti('Next one')

'Riempi il grafico':'Prendila'
'Fill the graph':'Collect it'

'Nuovo anello, a Ginevra. Più energia hanno, più i fasci scappano verso fuori. <b>Tieni premuto</b> per piegarli con i magneti, e resta nella corsia chiara.'
'A new ring, in Geneva. The more energy they have, the more the beams drift outwards. <b>Press and hold</b> to bend them with the magnets, and stay in the light lane.'

testo:'0',uni:'miliardi di elettronvolt'
testo:'0',uni:'billion electronvolts'

avanti('Accendi')
avanti('Switch on')

max:540,uni:'miliardi di elettronvolt'
max:540,uni:'billion electronvolts'

'Prima dello scontro nessuno andava di lato. Quindi dopo, <b>le spinte di lato devono fare pari</b>, come un tiro alla fune in parità.'
'Before the collision nothing was moving sideways. So afterwards <b>the sideways pushes must balance</b>, like a tug of war that ends in a draw.'

avanti('Scontra')
avanti('Collide')

'Solo un elettrone, che tira da una parte. La palla è fuori dal centro: <b>da che parte è scappato l’invisibile?</b>','Elettrone e neutrino elettronico: nascono in coppia.'
'Just one electron, pulling to one side. The ball is off centre: <b>which way did the invisible one escape?</b>','Electron and electron neutrino: they are born as a pair.'

'Un muone e un getto. Le frecce dicono quanto tira ognuno. Dove punti per fare pari?','Con il muone nasce un altro tipo di neutrino.'
'A muon and a jet. The arrows show how hard each one pulls. Where do you point to balance them?','With the muon, another kind of neutrino is born.'

'Tre tracce strette: è un tau, già sparito. Con lui c’è un getto. Dove manca la spinta?','Con il tau, il terzo neutrino. Tre fratelli invisibili.'
'Three tracks close together: it is a tau, already gone. There is a jet with it. Where is the missing push?','With the tau, the third neutrino. Three invisible brothers.'

'È scappato di qui'
'It escaped this way'

`<b>Preso!</b> Adesso le spinte fanno pari. ${dopo}`
`<b>Caught!</b> Now the pushes balance. ${dopo}`

'Guarda la palla: punta la freccia <b>dalla parte opposta</b>, per riportarla al centro.':'Non fa pari. La palla si sposta dove tirano le particelle: l’invisibile tira <b>dall’altra parte</b>.'
'Look at the ball: point the arrow <b>the opposite way</b>, to bring it back to the centre.':'It does not balance. The ball moves where the particles pull: the invisible one pulls <b>the other way</b>.'

'Elettrone e neutrino, muone e neutrino, tau e neutrino. Vengono tutti dallo stesso padre, pesante e velocissimo a sparire: il <b>bosone W</b>.'
'Electron and neutrino, muon and neutrino, tau and neutrino. They all come from the same parent, heavy and very quick to disappear: the <b>W boson</b>.'

'Prendili tutti'
'Collect them all'

'Abbiamo scontri a sufficienza. Ora <b>tocca la cima</b> di una montagna.'
'We have enough collisions. Now <b>tap the top</b> of a mountain.'

'peso, in miliardi di elettronvolt'
'weight, in billion electronvolts'

NUM(g.N)+' scontri'
NUM(g.N)+' collisions'

'Tieni premuto: scontra'
'Press and hold: collide'

'Controlla qui'
'Check here'

.toFixed(1).replace('.',',')
.toFixed(1)

'Questa l’hai già presa. Cerca un’altra montagna.'
'You already have this one. Look for another mountain.'

`Sicurezza ${n} su 5: <b>è una scoperta!</b> ${testi[p.id]}`
`Certainty ${n} out of 5: <b>it is a discovery!</b> ${testi[p.id]}`

'Prendi la scoperta'
'Collect the discovery'

`Sicurezza <b>${n} su 5</b>. Forse c’è qualcosa, ma può essere un caso. Fai altri scontri.`:`Sicurezza <b>${n} su 5</b>. Qui è pianura.`
`Certainty <b>${n} out of 5</b>. Maybe there is something, but it could be chance. Make more collisions.`:`Certainty <b>${n} out of 5</b>. It is flat here.`

uni:'chilometri di giro'
uni:'kilometres around'

'Questo è l’<b>LHC</b>, 100 metri sotto terra fra Svizzera e Francia. I suoi magneti sono più freddi dello spazio. Ti serve tutto quello che hai imparato.'
'This is the <b>LHC</b>, 100 metres underground between Switzerland and France. Its magnets are colder than outer space. You will need everything you have learned.'

'Accendi l’LHC'
'Switch on the LHC'

'Prima le spinte. <b>Batti quando passano nella porta.</b>'
'First, the pushes. <b>Tap when they pass through the gate.</b>'

max:450,uni:'miliardi di elettronvolt'
max:450,uni:'billion electronvolts'

'Ora i magneti. Vanno quasi veloci come la luce: non corrono di più, ma l’energia cresce ancora.'
'Now the magnets. They are almost as fast as light: they hardly speed up any more, but their energy keeps growing.'

max:8000,uni:'miliardi di elettronvolt'
max:8000,uni:'billion electronvolts'

'Due fasci più sottili di un capello. <b>Scontrali quando si coprono.</b>'
'Two beams thinner than a hair. <b>Collide them when they overlap.</b>'

'Due fotoni e nient’altro',{intro:'L’Higgs vive pochissimo e può sparire in <b>due fotoni</b>: due lampi nel primo muro, senza nessuna traccia.',bene:'Ma anche altri scontri fanno due fotoni. Per essere sicuri ne servono tantissimi: se tante coppie <b>pesano uguale</b>, spunta una montagna.'
'Two photons and nothing else',{intro:'The Higgs has a very short life and can disappear into <b>two photons</b>: two flashes in the first wall, with no track at all.',bene:'But other collisions make two photons too. To be sure you need lots and lots of them: if many pairs <b>weigh the same</b>, a mountain pops up.'

'<b>Tieni premuto</b> per fare scontri. Quando vedi spuntare una montagna, <b>toccala</b>.'
'<b>Press and hold</b> to make collisions. When you see a mountain pop up, <b>tap it</b>.'

'Pesa 125. Dopo 48 anni di attesa, eccolo.'
'It weighs 125. After waiting 48 years, here it is.'

'Scegli l’energia e scontra. Più energia metti, più <b>pesante</b> è quello che puoi creare: l’energia diventa materia.'
'Choose the energy and collide. The more energy you put in, the <b>heavier</b> the things you can create: energy becomes matter.'

'Energia: '+(E<1?NUM(E*1000)+' milioni':NUM(E)+' miliardi')+' di elettronvolt'
'Energy: '+(E<1?NUM(E*1000)+' million':NUM(E)+' billion')+' electronvolts'

'btn','Scontra!'
'btn','Collide!'

'Una V che nasce dal nulla',{intro:'Nel 1947 in una foto comparve una <b>V</b>: due tracce nate lontano dal centro, dal nulla. Prima c’era qualcosa di invisibile che poi si è diviso in due.',bene:'Quelle V duravano troppo per essere normali. Dentro c’era un quark nuovo, che chiamarono <b>strange</b>, strano.'
'A V that comes from nowhere',{intro:'In 1947 a <b>V</b> showed up in a photo: two tracks born far from the centre, out of nowhere. Something invisible was there first, and then it split in two.',bene:'The particles behind those Vs lasted too long to be normal. Inside there was a new quark, and they called it <b>strange</b>.'

'Un elettrone e un muone, nient’altro',{intro:'Di solito escono coppie uguali: due elettroni, o due muoni. Martin Perl ne trovò di <b>miste</b>. Impossibile, a meno che…',bene:'Erano due <b>tau</b>, spariti subito: uno è diventato un elettrone, l’altro un muone. I neutrini hanno portato via il resto.'
'An electron and a muon, nothing else',{intro:'Usually matching pairs come out: two electrons, or two muons. Martin Perl found some <b>mixed</b> ones. Impossible, unless…',bene:'They were two <b>taus</b>, gone at once: one became an electron, the other a muon. The neutrinos took away the rest.'

'Tre getti e nient’altro',{intro:'I quark non escono mai da soli: diventano spruzzi di particelle, i <b>getti</b>. Due quark, due getti. Ma ogni tanto ne compare un terzo.',bene:'Un quark in corsa ha sparato via un pezzo della colla che lo teneva. Il terzo getto era un <b>gluone</b>.'
'Three jets and nothing else',{intro:'Quarks never come out alone: they turn into sprays of particles, called <b>jets</b>. Two quarks, two jets. But now and then a third one appears.',bene:'A racing quark shot off a piece of the glue that held it. The third jet was a <b>gluon</b>.'

'Da due muoni si calcola il peso della particella da cui vengono. Se tante coppie pesano uguale, nel grafico spunta una <b>montagna</b>.'
'From two muons you can work out the weight of the particle they came from. If many pairs weigh the same, a <b>mountain</b> pops up in the graph.'

'Fai il grafico'
'Make the graph'

'<b>Tieni premuto</b> per fare scontri. Poi <b>tocca le tre montagne</b>.'
'<b>Press and hold</b> to make collisions. Then <b>tap the three mountains</b>.'

c:'Pesa 3,1: sono due quark charm abbracciati.',b:'Pesa 9,5: sono due quark bottom abbracciati.',Z:'Pesa 91: è il bosone Z.'
c:'It weighs 3.1: two charm quarks hugging.',b:'It weighs 9.5: two bottom quarks hugging.',Z:'It weighs 91: it is the Z boson.'

'Quattro getti e un muone',{tempo:13,intro:'Il top è così pesante che quando sparisce riempie il rivelatore. Cerca <b>quattro getti e un muone</b>, contali bene.',bene:'Due quark <b>top</b> in un colpo solo. Ognuno pesa come un atomo intero di tungsteno, ed è un pezzo unico.'
'Four jets and a muon',{tempo:13,intro:'The top is so heavy that when it disappears it fills the detector. Look for <b>four jets and a muon</b>, and count carefully.',bene:'Two <b>top</b> quarks in one go. Each one weighs as much as a whole tungsten atom, yet it is a single piece.'

sv.f.length+' di 17'
sv.f.length+' of 17'

'Ancora da trovare'
'Still to be found'

`Particella 18: ${n}`:'Particella 18, ancora da trovare'
`Particle 18: ${n}`:'Particle 18, still to be found'

'Missione '+p.m}</small>
'Mission '+p.m}</small>

`${p.n}, da trovare nella missione ${p.m}`
`${p.n}, to be found in mission ${p.m}`

'Il numero 18 tocca a te':pr===1?'Prima missione':'Missione '+pr
'Number 18 is up to you':pr===1?'First mission':'Mission '+pr

n+' particelle':'1 particella'
n+' particles':'1 particle'

ok?'Fatta':o?'Tocca a te':'Gioca'
ok?'Done':o?'Your turn':'Play'

<span class="t">Scontri liberi</span><span class="w">Quando vuoi</span><span class="p">Senza regole</span><span class="s">Gioca</span>
<span class="t">Free collisions</span><span class="w">Any time</span><span class="p">No rules</span><span class="s">Play</span>

'Ancora senza nome'
'No name yet'

'Scoperta da '
'Discovered by '

n===11?'Scontri liberi':
n===11?'Free collisions':

'Scegli tu l’energia'
'You choose the energy'

'Suoni sì':'Suoni no'
'Sound on':'Sound off'
'''

pairs = [b.split('\n') for b in PAIRS.strip().split('\n\n')]
bad = [p for p in pairs if len(p) != 2] + [p[0] for p in pairs if len(p) == 2 and p[0] not in s]
if bad:
    raise SystemExit('pairs not found in the Italian game:\n' + '\n'.join(map(str, bad)))
# longest first, all in one pass: no translation can be translated again
d = dict(pairs)
s = re.sub('|'.join(re.escape(k) for k in sorted(d, key=len, reverse=True)), lambda m: d[m[0]], s)

# nothing Italian may survive outside comments and code identifiers
body = re.sub(r'<style>.*?</style>|/\*.*?\*/|<!--.*?-->', '', s, flags=re.S)
left = [l for l in re.findall(r"'[^'\n]*'|`[^`\n]*`|>[^<\n]+<", body)
        if re.search(r"[àèéìòù]|\b(il|lo|la|gli|una|uno|di(?= [a-z])|del|della|che|per|con|sono|questo|questa|premuto|scontri|missione|peso|carica)\b", l, re.I) and '=>' not in l]
if left:
    raise SystemExit('still in Italian:\n' + '\n'.join(left))

(ROOT / 'particelle/en').mkdir(exist_ok=True)
(ROOT / 'particelle/en/index.html').write_text(s)
print('particelle/en/index.html', len(s))
