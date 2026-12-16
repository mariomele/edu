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

<title>Lo zoo delle particelle</title>
<title>The Particle Zoo</title>

Gioco educativo sul Modello Standard e sugli acceleratori di particelle, per bambini e curiosi. Le 17 particelle elementari sono creature da trovare in uno zoo colorato, con dieci missioni diverse: si entra in un anello d’oro fino ai quark, si spingono elettroni e positroni in un anello, si leggono i segnali di un rivelatore, si cerca una V in una camera a nebbia, si fa il trigger, si contano i getti, si trovano picchi di massa fino al bosone di Higgs. Con glossario e tabella.
An educational game about the Standard Model and particle accelerators, for kids and curious minds. The 17 elementary particles are creatures to find in a colourful zoo, with ten different missions: zoom into a gold ring down to the quarks, push electrons and positrons around a ring, read the signals of a detector, look for a V in a cloud chamber, be the trigger, count the jets, find mass peaks up to the Higgs boson. With a glossary and the full table.

Dieci missioni per trovare le 17 particelle elementari, dal quark up al bosone di Higgs: ogni particella è una creatura, ogni missione è una scoperta vera.
Ten missions to find the 17 elementary particles, from the up quark to the Higgs boson: every particle is a creature, every mission is a real discovery.

content="Imparare giocando"
content="Learning by playing"

href="favicon.svg"
href="../favicon.svg"

href="apple-touch-icon.png"
href="../apple-touch-icon.png"

og:title" content="Lo zoo delle particelle"
og:title" content="The Particle Zoo"

og:url" content="https://mariomele.github.io/edu/particelle/"
og:url" content="https://mariomele.github.io/edu/particelle/en/"

edu/particelle/og.png
edu/particelle/en/og.png

Le particelle come creature colorate su una collina, con il bosone di Higgs sulla montagna innevata.
The particles as colourful creatures on a hill, with the Higgs boson on the snowy mountain.

og:locale" content="it_IT"
og:locale" content="en_US"

locale:alternate" content="en_US"
locale:alternate" content="it_IT"

href="#">Lo zoo delle particelle</a>
href="#">The Particle Zoo</a>

0 su 17</span>
0 of 17</span>

aria-pressed="true">Suoni sì</button>
aria-pressed="true">Sound on</button>

href="https://mariomele.github.io/edu/particelle/en/" lang="en" hreflang="en" aria-label="English">EN</a>
href="https://mariomele.github.io/edu/particelle/" lang="it" hreflang="it" aria-label="Italiano">IT</a>

hidden>Esci</a>
hidden>Exit</a>

Il gioco ha bisogno di JavaScript per partire.
The game needs JavaScript to start.

Trova le 17 creature dell’universo
Find the 17 creatures of the universe

Sono le particelle elementari: tutto quello che tocchi è fatto di loro.
They are the elementary particles: everything you touch is made of them.

href="#m1">Prima missione</a>
href="#m1">First mission</a>

Dieci missioni, dieci scoperte vere
Ten missions, ten real discoveries

Ogni missione è ispirata a un esperimento reale: il luogo e l’anno sono quelli giusti.
Every mission is inspired by a real experiment: the place and the year are the true ones.

<h2>Il Modello Standard</h2><p>È la tabella dei fisici. A sinistra la materia, in tre generazioni: la seconda e la terza sono copie più pesanti della prima. A destra i bosoni.</p>
<h2>The Standard Model</h2><p>This is the physicists’ table. On the left, matter, in three generations: the second and the third are heavier copies of the first. On the right, the bosons.</p>

</i>Quark</span>
</i>Quarks</span>

</i>Leptoni</span>
</i>Leptons</span>

</i>Bosoni delle forze</span>
</i>Force bosons</span>

</i>Bosone di Higgs</span>
</i>Higgs boson</span>

<h2>Le parole dei fisici</h2><p>Sono le stesse che si usano al CERN.</p>
<h2>The physicists’ words</h2><p>The same ones they use at CERN.</p>

aria-label="La scena della missione"
aria-label="The mission scene"

La numero 18 tocca a te</h1>
Number 18 is up to you</h1>

Con 17 particelle si spiega tutta la materia che conosciamo, dalle stelle ai calzini. Ma è solo il 5% circa dell’universo. Come sarà la prossima creatura?
With 17 particles we can explain all the matter we know, from stars to socks. But that is only about 5% of the universe. What will the next creature look like?

<legend>Corpo</legend>
<legend>Body</legend>

<legend>Colore</legend>
<legend>Colour</legend>

<legend>Occhi</legend>
<legend>Eyes</legend>

Come si chiama?<input
What is it called?<input

Per esempio, brillone
For example, sparklon

Chi la scopre?<input
Who discovers it?<input

placeholder="Il tuo nome"
placeholder="Your name"

href="#">Portala allo zoo</a>
href="#">Take it to the zoo</a>

Quattro misteri ancora aperti
Four mysteries still open

<dt>Materia oscura</dt><dd>Tiene insieme le galassie con la sua gravità, ma nessun rivelatore l’ha mai vista.
<dt>Dark matter</dt><dd>Its gravity holds galaxies together, but no detector has ever seen it.

<dt>Gravità</dt><dd>Il Modello Standard non la spiega. Forse ha un suo bosone, il gravitone: nessuno lo ha trovato.
<dt>Gravity</dt><dd>The Standard Model does not explain it. It may have its own boson, the graviton: nobody has found it.

<dt>Antimateria</dt><dd>Dopo il Big Bang dovevano essercene quantità uguali. Perché è rimasta quasi solo materia?
<dt>Antimatter</dt><dd>After the Big Bang there should have been equal amounts. Why is almost only matter left?

<dt>Neutrini</dt><dd>Hanno una massa, minuscola. Nessuno sa quanto vale, né da dove viene.
<dt>Neutrinos</dt><dd>They have a mass, a tiny one. Nobody knows how big it is, or where it comes from.

Da qui al CERN
From here to CERN

<dt>A ogni età</dt><dd>Il CERN di Ginevra ha un museo da toccare, il <a href="https://visit.cern/science-gateway">Science Gateway</a>. L’ingresso è gratis.
<dt>At any age</dt><dd>CERN in Geneva has a hands-on museum, the <a href="https://visit.cern/science-gateway">Science Gateway</a>. Entry is free.

<dt>Alle superiori</dt><dd>Con le <a href="https://masterclass.infn.it">Masterclass dell’INFN</a> passi un giorno da fisico e analizzi dati veri dell’LHC.
<dt>In high school</dt><dd>With the <a href="https://physicsmasterclasses.org">International Masterclasses</a> you spend a day as a physicist and analyse real LHC data.

<dt>Da grandi</dt><dd>Al CERN lavorano fisici, ma anche ingegneri, informatici, elettricisti e saldatori.
<dt>When you grow up</dt><dd>Physicists work at CERN, and so do engineers, programmers, electricians and welders.

<dt>Adesso</dt><dd>Torna in sala di controllo e prova le <a href="#libero">collisioni libere</a>.
<dt>Now</dt><dd>Go back to the control room and try <a href="#libero">free collisions</a>.

Gli atomi fatti con queste particelle stanno nel <a href="https://mariomele.github.io/edu/elementi/">Gioco degli Elementi</a>.
The atoms made of these particles live in the <a href="https://mariomele.github.io/edu/elementi/en/">Elements Game</a>.

Gioco indipendente, non collegato al CERN. Le collisioni sono simulate e semplificate; date, luoghi e masse sono quelli veri.
An independent game, not connected to CERN. The collisions are simulated and simplified; dates, places and masses are the real ones.

f:'Bosone, porta una forza',h:'Bosone di Higgs'}
f:'Boson, carries a force',h:'Higgs boson'}

l:'Leptone'
l:'Lepton'

n:'Quark up'
n:'Up quark'

n:'Quark charm'
n:'Charm quark'

n:'Quark top'
n:'Top quark'

n:'Gluone'
n:'Gluon'

n:'Bosone di Higgs'
n:'Higgs boson'

n:'Quark down'
n:'Down quark'

n:'Quark strange'
n:'Strange quark'

n:'Quark bottom'
n:'Bottom quark'

n:'Fotone'
n:'Photon'

n:'Elettrone'
n:'Electron'

n:'Muone'
n:'Muon'

n:'Bosone Z'
n:'Z boson'

n:'Bosone W'
n:'W boson'

n:'Neutrino elettronico'
n:'Electron neutrino'

n:'Neutrino muonico'
n:'Muon neutrino'

n:'Neutrino tauonico'
n:'Tau neutrino'

ge:'Prima'
ge:'First'

ge:'Seconda'
ge:'Second'

ge:'Terza'
ge:'Third'

fo:'Interazione forte'
fo:'Strong interaction'

fo:'Interazione elettromagnetica'
fo:'Electromagnetic interaction'

fo:'Interazione debole'
fo:'Weak interaction'

Circa 5 × 10<sup>−25</sup> secondi
About 5 × 10<sup>−25</sup> seconds

Circa 10<sup>−22</sup> secondi
About 10<sup>−22</sup> seconds

Circa 3 × 10<sup>−13</sup> secondi
About 3 × 10<sup>−13</sup> seconds

Circa 3 × 10<sup>−25</sup> secondi
About 3 × 10<sup>−25</sup> seconds

ma:'2,2 MeV'
ma:'2.2 MeV'

ma:'1,27 GeV'
ma:'1.27 GeV'

ma:'4,7 MeV'
ma:'4.7 MeV'

ma:'4,2 GeV'
ma:'4.2 GeV'

ma:'0,511 MeV'
ma:'0.511 MeV'

ma:'105,7 MeV'
ma:'105.7 MeV'

ma:'1,777 GeV'
ma:'1.777 GeV'

ma:'91,2 GeV'
ma:'91.2 GeV'

ma:'80,4 GeV'
ma:'80.4 GeV'

ma:'Meno di 1 eV, ma non zero'
ma:'Less than 1 eV, but not zero'

vi:'2,2 microsecondi'
vi:'2.2 microseconds'

ca:'+1 o −1'
ca:'+1 or −1'

Sono leggero e ho la punta in su. Due di me e un down fanno un protone.
I am light and my tip points up. Two of me and one down make a proton.

Stanford, 1968. Gli elettroni sparati contro i protoni rimbalzavano su qualcosa di piccolissimo: eravamo noi.
Stanford, 1968. Electrons fired at protons bounced off something very tiny: it was us.

Mi hanno scoperto due laboratori diversi, e lo hanno annunciato lo stesso giorno.
Two different labs discovered me, and announced it on the same day.

11 novembre 1974. Samuel Ting a Brookhaven e Burton Richter a Stanford: Nobel a tutti e due.
11 November 1974. Samuel Ting at Brookhaven and Burton Richter at Stanford: a Nobel Prize for both.

Sono la particella elementare più pesante. Decado così in fretta che non riesco a stringere amicizia con nessun quark.
I am the heaviest elementary particle. I decay so fast that I never manage to make friends with another quark.

Fermilab, vicino a Chicago, 1995. Mi cercavano dal 1977.
Fermilab, near Chicago, 1995. They had been looking for me since 1977.

Sono la molla che tiene insieme i quark. Se provi a separarli, l’energia della molla cresce.
I am the spring that holds quarks together. If you try to pull them apart, the energy in the spring grows.

DESY, Amburgo, 1979. Ogni tanto i getti erano tre invece di due: il terzo ero io.
DESY, Hamburg, 1979. Now and then there were three jets instead of two: the third one was me.

Vengo da un campo che riempie tutto lo spazio, come neve. Chi ci affonda ha massa, chi ci scivola sopra no.
I come from a field that fills all of space, like snow. Those who sink in have mass, those who glide over it do not.

CERN, 4 luglio 2012, con gli esperimenti ATLAS e CMS. Peter Higgs e François Englert ci avevano pensato nel 1964.
CERN, 4 July 2012, with the ATLAS and CMS experiments. Peter Higgs and François Englert had thought of it in 1964.

Ho la punta in giù. Due di me e un up fanno un neutrone.
My tip points down. Two of me and one up make a neutron.

Stanford, 1968. Mi scoprirono insieme a up, dentro i protoni.
Stanford, 1968. They discovered me together with up, inside protons.

Le mie particelle vivevano molto più del previsto e nessuno capiva perché. Così le chiamarono strane.
My particles lived much longer than expected and nobody knew why. So they called them strange.

Manchester, 1947. George Rochester e Clifford Butler fotografarono una V in una camera a nebbia.
Manchester, 1947. George Rochester and Clifford Butler photographed a V in a cloud chamber.

Dentro le particelle che formo faccio un passetto di qualche millimetro, poi decado. Così i rivelatori mi riconoscono.
Inside the particles I form I take a little step of a few millimetres, then I decay. That is how detectors recognise me.

Fermilab, 1977. Mi scoprì la squadra di Leon Lederman, in un picco di coppie di muoni come il tuo.
Fermilab, 1977. Leon Lederman’s team discovered me, in a peak of muon pairs just like yours.

Sono la luce. Non ho massa, perciò viaggio sempre alla velocità più alta che esista.
I am light. I have no mass, so I always travel at the highest speed there is.

Berna, 1905. Albert Einstein capì che la luce è fatta di quanti.
Bern, 1905. Albert Einstein realised that light is made of quanta.

Corro nei fili e accendo le lampadine. Formo anche le nuvole attorno ai nuclei degli atomi.
I run through wires and light up bulbs. I also form the clouds around the nuclei of atoms.

Cambridge, 1897, Joseph John Thomson. Sono la prima particella elementare mai scoperta.
Cambridge, 1897, Joseph John Thomson. I am the first elementary particle ever discovered.

Sono come un elettrone, ma con una massa 207 volte più grande. Porto il casco perché attraverso i muri.
I am like an electron, but with a mass 207 times bigger. I wear a helmet because I go through walls.

Pasadena, 1936, Carl Anderson e Seth Neddermeyer. Il fisico Isidor Rabi chiese: «E questo chi l’ha ordinato?»
Pasadena, 1936, Carl Anderson and Seth Neddermeyer. The physicist Isidor Rabi asked: “Who ordered that?”

Sono il fratellone dell’elettrone: la mia massa è quasi il doppio di quella di un protone.
I am the electron’s big brother: my mass is almost twice that of a proton.

Stanford, 1975. Martin Perl notò collisioni con un elettrone, un muone e nient’altro di visibile.
Stanford, 1975. Martin Perl noticed collisions with one electron, one muon and nothing else in sight.

Porto la forza debole, come W, ma senza carica. Quando decado posso diventare due muoni.
I carry the weak force, like W, but without charge. When I decay I can turn into two muons.

CERN, 1983. Mi scoprirono pochi mesi dopo W.
CERN, 1983. They discovered me a few months after W.

Attraverso la Terra intera senza accorgermene. Ogni secondo, miliardi di noi passano dall’unghia del tuo pollice.
I cross the whole Earth without noticing. Every second, billions of us pass through your thumbnail.

Savannah River, 1956. Frederick Reines e Clyde Cowan mi scoprirono accanto a un reattore nucleare.
Savannah River, 1956. Frederick Reines and Clyde Cowan discovered me next to a nuclear reactor.

Porto il casco come il muone: nasciamo spesso insieme.
I wear a helmet like the muon: we are often born together.

Brookhaven, 1962. Lederman, Schwartz e Steinberger dimostrarono che esiste più di un tipo di neutrino.
Brookhaven, 1962. Lederman, Schwartz and Steinberger proved that there is more than one type of neutrino.

Ho i baffi come il tau. Sono l’ultimo leptone scoperto.
I have a moustache like the tau. I am the last lepton to be discovered.

Fermilab, 2000. Nei primi dati mi trovarono solo quattro volte.
Fermilab, 2000. In the first data they found me only four times.

Trasformo un quark in un altro. Senza di me il Sole non si accenderebbe.
I turn one quark into another. Without me the Sun would not light up.

CERN, gennaio 1983, con la squadra di Carlo Rubbia. Nobel l’anno dopo, con Simon van der Meer.
CERN, January 1983, with Carlo Rubbia’s team. A Nobel Prize the next year, with Simon van der Meer.

['Dentro l’oro','Un anello, oggi'
['Inside gold','A ring, today'

['Materia e antimateria','Frascati, 1961'
['Matter and antimatter','Frascati, 1961'

['Chi è passato?'
['Who went by?'

['La V dal nulla'
['The V from nowhere'

['Il trigger','Stanford, 1975'
['The trigger','Stanford, 1975'

['Tre getti','Amburgo, 1979'
['Three jets','Hamburg, 1979'

['L’invisibile'
['The invisible one'

['Picchi di massa'
['Mass peaks'

['Il più pesante'
['The heaviest'

['Il bosone di Higgs'
['The Higgs boson'

['Particella elementare','Una particella che, per quanto ne sappiamo, non è fatta di pezzi più piccoli.']
['Elementary particle','A particle that, as far as we know, is not made of smaller pieces.']

['Quark','Le particelle che formano protoni e neutroni. Ce ne sono sei tipi, e non si vedono mai da soli.']
['Quark','The particles that make up protons and neutrons. There are six types, and they are never seen alone.']

['Leptone','Elettrone, muone, tau e i tre neutrini. Non sentono l’interazione forte.']
['Lepton','Electron, muon, tau and the three neutrinos. They do not feel the strong interaction.']

['Interazione forte','La forza che tiene insieme i quark. La portano i gluoni.']
['Strong interaction','The force that holds quarks together. Gluons carry it.']

['Confinamento','Se allontani due quark, l’energia tra loro cresce finché ne nascono altri due. Per questo un quark non resta mai solo.']
['Confinement','If you pull two quarks apart, the energy between them grows until two more are born. That is why a quark is never left alone.']

['Mesone','Una particella fatta di un quark e di un antiquark.']
['Meson','A particle made of a quark and an antiquark.']

['Antiparticella','La gemella di una particella: stessa massa, carica opposta.']
['Antiparticle','A particle’s twin: same mass, opposite charge.']

['Annichilazione','Una particella incontra la sua antiparticella: spariscono tutte e due e la loro energia diventa altre particelle.']
['Annihilation','A particle meets its antiparticle: both disappear and their energy becomes other particles.']

['Cavità a radiofrequenza','Il tratto dell’acceleratore dove un campo elettrico spinge le particelle a ogni giro.']
['Radiofrequency cavity','The part of the accelerator where an electric field pushes the particles on every lap.']

['Dipolo','Il magnete che curva il fascio e lo tiene dentro l’anello.']
['Dipole','The magnet that bends the beam and keeps it inside the ring.']

Unità di energia: elettronvolt, un milione e un miliardo di elettronvolt. I fisici le usano anche per la massa, perché massa ed energia si trasformano una nell’altra.
Units of energy: electronvolt, a million and a billion electronvolts. Physicists use them for mass too, because mass and energy turn into each other.

['Evento','Una collisione, con tutto quello che il rivelatore ha registrato.']
['Event','A collision, with everything the detector recorded.']

['Tracciatore','La parte più interna del rivelatore. Registra il percorso delle particelle con carica elettrica.']
['Tracker','The innermost part of the detector. It records the path of particles with an electric charge.']

['Calorimetro elettromagnetico','Lo strato che ferma elettroni e fotoni e misura la loro energia.']
['Electromagnetic calorimeter','The layer that stops electrons and photons and measures their energy.']

['Calorimetro adronico','Lo strato che ferma le particelle fatte di quark, come i protoni, e misura la loro energia.']
['Hadronic calorimeter','The layer that stops particles made of quarks, such as protons, and measures their energy.']

['Camere per muoni','Lo strato più esterno. Ci arrivano quasi solo i muoni.']
['Muon chambers','The outermost layer. Almost only muons get there.']

['Camera a nebbia','Una scatola piena di vapore: dove passa una particella carica si forma una scia di goccioline.']
['Cloud chamber','A box full of vapour: where a charged particle goes by, a trail of droplets forms.']

['Decadimento','Una particella si trasforma in altre più leggere.']
['Decay','A particle turns into lighter ones.']

['Vertice','Il punto da cui partono le tracce: lì c’è stata una collisione o un decadimento.']
['Vertex','The point where tracks start: a collision or a decay happened there.']

['Trigger','Il sistema che sceglie in un attimo quali eventi salvare. All’LHC le collisioni sono troppe per tenerle tutte.']
['Trigger','The system that chooses in a flash which events to save. At the LHC there are too many collisions to keep them all.']

['Getto','Lo spruzzo di particelle che nasce da un quark o da un gluone.']
['Jet','The spray of particles that comes from a quark or a gluon.']

['Quantità di moto trasversa','Quanto una particella va di lato rispetto ai fasci. Sommando le frecce di tutte le particelle il totale è zero.']
['Transverse momentum','How much a particle moves sideways from the beams. If you add up the arrows of all the particles, the total is zero.']

['Energia mancante','Quello che serve per far tornare la somma a zero. Di solito è un neutrino, scappato senza farsi vedere.']
['Missing energy','What it takes to bring the sum back to zero. It is usually a neutrino that slipped away unseen.']

['Massa invariante','La massa della particella di partenza, calcolata da energia e direzioni di quelle in cui è decaduta.']
['Invariant mass','The mass of the original particle, worked out from the energy and directions of the ones it decayed into.']

['Risonanza','Un picco nel grafico della massa: lì c’è una particella.']
['Resonance','A peak in the mass graph: there is a particle there.']

['Fondo','Gli eventi normali che assomigliano a quello che cerchi.']
['Background','Ordinary events that look like the one you are searching for.']

['Sigma','Misura quanto un picco è improbabile per caso. A 5 sigma i fisici dicono «scoperta».']
['Sigma','It measures how unlikely a peak is to appear by chance. At 5 sigma physicists say “discovery”.']

['Bosone','Fotone, gluone, W e Z portano le forze. Il bosone di Higgs è un caso a parte: viene dal campo che dà la massa.']
['Boson','Photon, gluon, W and Z carry the forces. The Higgs boson is a special case: it comes from the field that gives mass.']

['Generazione','Un gruppo di due quark e due leptoni. Ce ne sono tre, sempre più pesanti; i neutrini restano leggerissimi.']
['Generation','A group of two quarks and two leptons. There are three, heavier and heavier; neutrinos stay extremely light.']

['Campo di Higgs','Riempie tutto lo spazio. Le particelle elementari che ci interagiscono hanno massa.']
['Higgs field','It fills all of space. The elementary particles that interact with it have mass.']

e:['elettrone','elettroni'],f:['fotone','fotoni'],m:['muone','muoni'],j:['getto','getti'],v:['V','V'],x:['tau','tau'],n:['neutrino','neutrini']
e:['electron','electrons'],f:['photon','photons'],m:['muon','muons'],j:['jet','jets'],v:['V','Vs'],x:['tau','taus'],n:['neutrino','neutrinos']

?'positrone':
?'positron':

`Evento cercato<b>
`Wanted event<b>

avanti=(t='Avanti')
avanti=(t='Next')

(k==='v'?'una ':'un ')
(k==='e'?'an ':'a ')

.join(', ')+' e '+v.at(-1)
.join(', ')+' and '+v.at(-1)

R('Famiglia',
R('Family',

R('Generazione',
R('Generation',

R('Forza',
R('Force',

R('Carica elettrica',
R('Electric charge',

R('Massa',
R('Mass',

R('Vita media',
R('Lifetime',

R('Scoperta',
R('Discovery',

${nuova?'Portala allo zoo':'Chiudi'}
${nuova?'Take it to the zoo':'Close'}

'Ingrandito '+(z<3?Math.round(10**z)+' volte':z<6?'migliaia di volte':z<9?'milioni di volte':z<12?'miliardi di volte':'migliaia di miliardi di volte')
'Magnified '+(z<3?Math.round(10**z)+' times':z<6?'thousands of times':z<9?'millions of times':z<12?'billions of times':'trillions of times')

Ecco un anello d’oro. <b>Tieni premuto</b> per entrarci dentro.
Here is a gold ring. <b>Press and hold</b> to go inside it.

Sembra ancora oro liscio. Continua.
It still looks like smooth gold. Keep going.

Atomi! L’oro è fatto di atomi tutti uguali.
Atoms! Gold is made of atoms that are all the same.

Attorno ci sono 79 elettroni. Se l’atomo fosse uno stadio, il nucleo al centro sarebbe una biglia.
There are 79 electrons all around. If the atom were a stadium, the nucleus in the middle would be a marble.

Il nucleo: protoni arancioni e neutroni lilla.
The nucleus: orange protons and lilac neutrons.

Dentro un protone ci sono tre [[qua|quark]]: due <b>up</b> e un <b>down</b>.
Inside a proton there are three [[qua|quarks]]: two <b>ups</b> and one <b>down</b>.

pulsante('Tieni premuto')});motore
pulsante('Press and hold')});motore

Prova a staccarne uno
Try to pull one out

Crac! Nella molla c’era tanta energia che è diventata materia: sono nati un down e un <b>antidown</b>. Il protone è di nuovo intero, e il quark che tiravi è finito in un [[mes|mesone]].
Snap! There was so much energy in the spring that it became matter: a down and an <b>antidown</b> were born. The proton is whole again, and the quark you were pulling ended up in a [[mes|meson]].

Costruisci un protone
Build a proton

'Energia della molla'
'Energy in the spring'

scritta(c,'Protone'
scritta(c,'Proton'

scritta(c,'Mesone'
scritta(c,'Meson'

<b>Trascina il down lontano</b> dagli altri due, oppure tieni premuto il pulsante. Lo tiene una molla di [[glu|gluoni]].
<b>Drag the down away</b> from the other two, or press and hold the button. A spring of [[glu|gluons]] holds it back.

pulsante('Tira')
pulsante('Pull')

'Carica '+(v>0
'Charge '+(v>0

'Carica +2. Esiste davvero, si chiama Delta, ma decade subito. A noi serve '+nome
'Charge +2. It really exists, it is called Delta, but it decays at once. We need '+nome

'Carica −1. Anche questa esiste, per un lampo. A noi serve '+nome
'Charge −1. This one exists too, for a flash. We need '+nome

'Carica +1: questo è un altro protone. Serve '+nome
'Charge +1: this is another proton. We need '+nome

'Carica 0: questo è un neutrone, bello! Ma ora serve '+nome
'Charge 0: this is a neutron, nice! But right now we need '+nome

'Riprova'
'Try again'

Il <b>protone</b> ha carica +1. Scegli tre quark che insieme facciano +1.
The <b>proton</b> has charge +1. Choose three quarks that add up to +1.

'un protone, con carica +1'
'a proton, with charge +1'

'Un protone!'
'A proton!'

Il <b>neutrone</b> ha carica 0. Scegli tre quark che insieme facciano zero.
The <b>neutron</b> has charge 0. Choose three quarks that add up to zero.

'un neutrone, con carica 0'
'a neutron, with charge 0'

Un neutrone! Per un atomo serve anche un [[lep|leptone]]: l’<b>elettrone</b>.
A neutron! An atom also needs a [[lep|lepton]]: the <b>electron</b>.

Aggiungi un elettrone
Add an electron

Un protone e un elettrone: hai fatto un atomo di <b>idrogeno</b>, il numero 1 della tavola periodica.
A proton and an electron: you made a <b>hydrogen</b> atom, number 1 in the periodic table.

E gli altri 117?
And the other 117?

Cambia solo quanti ne metti. <b>118 elementi</b> con le stesse tre particelle: up, down ed elettrone.
Only how many you use changes. <b>118 elements</b> with the same three particles: up, down and electron.

avanti('Conoscile')
avanti('Meet them')

toLocaleString('it-IT'
toLocaleString('en-GB'

es=p?'Perfetto!':'Bene!'
es=p?'Perfect!':'Good!'

'Troppo presto':'Troppo tardi'
'Too early':'Too late'

'Spingi'
'Push'

'Tieni: accendi i dipoli'
'Hold: dipoles on'

'Centrati!'
'Bullseye!'

'Si sono mancati'
'They missed'

pulsante('Scontra'
pulsante('Collide'

tasto('Scontra'
tasto('Collide'

scritta(c,'Elettrone'
scritta(c,'Electron'

scritta(c,'Positrone'
scritta(c,'Positron'

scritta(c,'Carica −1'
scritta(c,'Charge −1'

scritta(c,'Carica +1'
scritta(c,'Charge +1'

Ogni particella ha la sua [[ant|antiparticella]]. Quella dell’elettrone è il <b>positrone</b>: stessa massa, carica opposta. È antimateria!
Every particle has its [[ant|antiparticle]]. The electron’s is the <b>positron</b>: same mass, opposite charge. It is antimatter!

Questo è AdA, l’Anello di Accumulazione di Frascati: il primo dove materia e antimateria girarono insieme. <b>Batti quando passano nella [[rad|cavità]] in alto.</b>
This is AdA, the storage ring in Frascati, Italy: the first where matter and antimatter went round together. <b>Tap when they pass through the [[rad|cavity]] at the top.</b>

'MeV per fascio'
'MeV per beam'

'GeV per fascio'
'GeV per beam'

Energia al massimo. Guarda al rallentatore…
Full energy. Watch in slow motion…

Elettrone e positrone si sono [[ann|annichilati]]: la loro energia è diventata <b>due fotoni</b>. Le prime collisioni di AdA si videro nel 1964, a Orsay in Francia.
Electron and positron [[ann|annihilated]]: their energy became <b>two photons</b>. AdA’s first collisions were seen in 1964, in Orsay, France.

Conosci il fotone
Meet the photon

'Tracciatore'],[
'Tracker'],[

'Calorimetro|elettromagnetico'
'Electromagnetic|calorimeter'

'Calorimetro|adronico'
'Hadronic|calorimeter'

'Camere|per muoni'
'Muon|chambers'

['Elettrone','e',.47,'Lascia una traccia e si ferma nel [[ecal|calorimetro elettromagnetico]].']
['Electron','e',.47,'It leaves a track and stops in the [[ecal|electromagnetic calorimeter]].']

['Fotone','y',.47,'Non ha carica: nessuna traccia, poi si ferma nel [[ecal|calorimetro elettromagnetico]].']
['Photon','y',.47,'It has no charge: no track, then it stops in the [[ecal|electromagnetic calorimeter]].']

['Protone','p',.67,'Lascia una traccia e si ferma nel [[hcal|calorimetro adronico]].']
['Proton','p',.67,'It leaves a track and stops in the [[hcal|hadronic calorimeter]].']

['Muone','m',1.2,'Attraversa tutto e lascia segnali anche nelle [[mu|camere per muoni]].']
['Muon','m',1.2,'It goes through everything and leaves signals in the [[mu|muon chambers]] too.']

Le particelle non si vedono, ma un rivelatore ha quattro strati, e ognuna <b>si ferma in uno strato diverso</b>. Comincia tu: ecco un elettrone.
You cannot see particles, but a detector has four layers, and each particle <b>stops in a different one</b>. You start: here is an electron.

'Via!'
'Go!'

'Ora indovina':'Avanti'
'Now guess':'Next'

Chi è passato? Guarda che tracce lascia e dove si ferma.
Who went by? Look at the tracks it leaves and where it stops.

'La prossima':'Fatto'
'Next one':'Done'

`Non è il ${FIRME[r][0].toLowerCase()}. ${FIRME[r][3]} Riguarda il passaggio.`
`It is not ${r==='e'?'an':'a'} ${FIRME[r][0].toLowerCase()}. ${FIRME[r][3]} Watch it go by again.`

Ora sai leggere un rivelatore. Il <b>muone</b> arriva più lontano di tutti. Ne nascono in alto nel cielo, dai raggi cosmici: uno attraversa la tua mano circa ogni secondo.
Now you can read a detector. The <b>muon</b> goes further than anyone. They are born high in the sky, from cosmic rays: one passes through your hand about every second.

Conosci il muone
Meet the muon

Questa è una [[neb|camera a nebbia]]: ogni particella carica lascia una scia di goccioline. Le righe lunghe sono raggi cosmici di passaggio.
This is a [[neb|cloud chamber]]: every charged particle leaves a trail of droplets. The long lines are cosmic rays passing by.

Cerca la V
Look for the V

Trovata! Da sinistra arrivava una particella <b>neutra</b>, che non lascia traccia. Lì è [[dec|decaduta]] in due particelle cariche.
Found it! A <b>neutral</b> particle was coming from the left, leaving no track. There it [[dec|decayed]] into two charged particles.

Esatto. Una curva in su e una in giù: il magnete piega in versi opposti le cariche opposte.
Exactly. One bends up and one bends down: the magnet bends opposite charges in opposite directions.

Ancora lei! Vive circa un decimo di miliardesimo di secondo: per una particella così è tantissimo.
That one again! It lives about a tenth of a billionth of a second: for a particle like this, that is ages.

'Altra foto, più affollata. <b>Tocca il punto dove nasce la V.</b>'
'Another photo, more crowded. <b>Tap the point where the V begins.</b>'

Cerca due scie che partono dallo stesso punto, in mezzo alla foto. <b>Tocca quel [[ver|vertice]].</b>
Look for two trails that start from the same point, in the middle of the photo. <b>Tap that [[ver|vertex]].</b>

Controlla il punto
Check the point

Muovi il mirino con le frecce della tastiera, oppure tocca la foto.
Move the crosshair with the arrow keys, or tap the photo.

'Guarda '+(F.v[1]<300?'nella metà alta':'nella metà bassa')+' della foto: le due scie della V <b>cominciano</b> lì, le altre attraversano tutto.'
'Look '+(F.v[1]<300?'in the top half':'in the bottom half')+' of the photo: the two trails of the V <b>begin</b> there, the others go all the way across.'

Qui no. Le righe che attraversano tutta la foto non contano: cerca la punta della V.
Not here. Lines that cross the whole photo do not count: look for the tip of the V.

'La prossima foto':'Che cos’era?'
'Next photo':'What was it?'

Viveva troppo a lungo, e i fisici dissero «che strana». Dentro c’era un quark nuovo: lo <b>strange</b>.
It lived too long, and physicists said “how strange”. Inside there was a new quark: the <b>strange</b> quark.

Conosci lo strange
Meet the strange quark

avanti('Accendi i fasci')
avanti('Beams on')

Se l’evento è quello cercato salvalo, altrimenti scartalo.
If it is the wanted event save it, otherwise discard it.

Ora c’è il tempo! All’LHC il primo [[tri|trigger]] decide in pochi milionesimi di secondo.
Now you are on the clock! At the LHC the first [[tri|trigger]] decides in a few millionths of a second.

'Salvi o scarti?'
'Save or discard?'

['Scarta',0,
['Discard',0,

['Salva',1]
['Save',1]

`Tempo scaduto! ${ok?'Era quello cercato: ':'Per fortuna era da scartare: '}${conta(ev)}.`
`Time is up! ${ok?'It was the wanted one: ':'Luckily it was one to discard: '}${conta(ev)}.`

avanti('Il prossimo')
avanti('Next one')

<b>Salvato!</b>
<b>Saved!</b>

Giusto, è [[fon|fondo]]: via.
Right, it is [[fon|background]]: off it goes.

`Qui ci sono ${conta(ev)}. Cerchiamo ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`Ti è scappato! Era proprio l’evento cercato: ${conta(ev)}.`
`Here we have ${conta(ev)}. We are looking for ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`It got away! That was the wanted event: ${conta(ev)}.`

`Getti segnati: <b>${sel.length}</b>. Quando li hai trovati tutti, premi Finito.`
`Jets marked: <b>${sel.length}</b>. When you have found them all, press Done.`

Qui non c’è un getto: cerca dove le tracce vanno tutte insieme.
There is no jet here: look where the tracks all go together.

Un quark non si vede mai da solo: diventa uno spruzzo di particelle, un [[jet|getto]]. Le colonne arancioni dicono quanta energia ha ogni getto.
You never see a quark alone: it becomes a spray of particles, a [[jet|jet]]. The orange columns show how much energy each jet has.

Conta i getti
Count the jets

<b>Tocca ogni getto</b> per segnarlo. Quanti sono?
<b>Tap every jet</b> to mark it. How many are there?

tasto('Segna qui','btn alt',()=>dir==null?dir=-TAU/4:s.segna(dir)),
tasto('Mark here','btn alt',()=>dir==null?dir=-TAU/4:s.segna(dir)),

tasto('Segna qui','btn alt',()=>dir==null?dir=-TAU/4:s.segna(dir)))
tasto('Mark here','btn alt',()=>dir==null?dir=-TAU/4:s.segna(dir)))

tasto('Finito'
tasto('Done'

Ne manca almeno uno. Guarda bene tutto intorno.
At least one is missing. Look carefully all around.

Prima segna i getti: toccali sul disegno.
Mark the jets first: tap them in the picture.

Due getti, uno contro l’altro: un <b>quark</b> e un <b>antiquark</b>. Succede quasi sempre così.
Two jets, back to back: a <b>quark</b> and an <b>antiquark</b>. That is how it almost always goes.

avanti('Il prossimo evento')
avanti('Next event')

Tre getti! Un quark in corsa ha emesso un <b>gluone</b>. Di solito il suo è il getto con <b>meno energia</b>: toccalo.
Three jets! A speeding quark gave off a <b>gluon</b>. Its jet is usually the one with the <b>least energy</b>: tap it.

Di nuovo tre. Qual è il getto del gluone?
Three again. Which one is the gluon’s jet?

Non questo: cerca la colonna <b>più corta</b>, quella con meno energia.
Not this one: look for the <b>shortest</b> column, the one with the least energy.

Eccolo: quark, antiquark e <b>gluone</b>. I tre getti sono stati la prima prova diretta che il gluone esiste.
There it is: quark, antiquark and <b>gluon</b>. The three jets were the first direct proof that the gluon exists.

'Il prossimo evento':'Conosci il gluone'
'Next event':'Meet the gluon'

Al CERN girano protoni e antiprotoni. Più energia hanno, più è difficile curvarli. <b>Tieni premuto</b> per accendere i [[dip|dipoli]] e resta nella corsia chiara.
Protons and antiprotons go round at CERN. The more energy they have, the harder they are to bend. <b>Press and hold</b> to switch on the [[dip|dipoles]] and stay in the light lane.

avanti('Accendi')
avanti('Switch on')

Prima della collisione nulla si muoveva di lato. Quindi dopo, sommando le frecce di tutte le particelle, <b>il totale deve fare zero</b>. È la [[pt|quantità di moto trasversa]].
Before the collision nothing was moving sideways. So afterwards, if you add up the arrows of all the particles, <b>the total must be zero</b>. That is [[pt|transverse momentum]].

avanti('Scontra i fasci')
avanti('Collide the beams')

C’è solo un elettrone: la somma, cioè la biglia, è fuori dal centro. <b>Trascina il fantasma</b> finché la biglia torna al centro.
There is only an electron: the sum, which is the marble, is off centre. <b>Drag the ghost</b> until the marble is back in the middle.

Elettrone e neutrino elettronico nascono in coppia.
Electron and electron neutrino are born as a pair.

Un muone e un getto. Dove è scappato il neutrino? Riporta la biglia al centro.
A muon and a jet. Where did the neutrino escape? Bring the marble back to the middle.

Con il muone nasce il neutrino muonico.
With the muon comes the muon neutrino.

Tre tracce strette: è un tau già decaduto, insieme a un getto. Trova [[mis|l’energia mancante]].
Three tight tracks: a tau that has already decayed, along with a jet. Find the [[mis|missing energy]].

Con il tau nasce il neutrino tauonico.
With the tau comes the tau neutrino.

['È scappato di qui',1]
['It escaped this way',1]

`<b>Trovato!</b> Il totale fa zero. ${dopo}`
`<b>Got it!</b> The total is zero. ${dopo}`

Punta il fantasma <b>dalla parte opposta</b> alle frecce colorate.
Point the ghost <b>the opposite way</b> from the coloured arrows.

La biglia non è ancora al centro: gira il fantasma finché diventa verde.
The marble is not in the middle yet: turn the ghost until it goes green.

Elettrone e neutrino, muone e neutrino, tau e neutrino: erano tutti decadimenti della stessa particella, il <b>bosone W</b>.
Electron and neutrino, muon and neutrino, tau and neutrino: they were all decays of the same particle, the <b>W boson</b>.

Conoscili tutti
Meet them all

I dati bastano. Ora <b>tocca la cima</b> di un picco.
That is enough data. Now <b>tap the top</b> of a peak.

scritta(c,'eventi'
scritta(c,'events'

'Massa invariante, in GeV'
'Invariant mass, in GeV'

toFixed(1).replace('.',',')
toFixed(1)

Questo picco l’hai già trovato. Cercane un altro.
You have already found this peak. Look for another one.

`Significatività <b>${n} sigma</b>: è una scoperta! ${testi[p.id]}`
`Significance <b>${n} sigma</b>: it is a discovery! ${testi[p.id]}`

Festeggia la scoperta
Celebrate the discovery

`Significatività <b>${n} [[sig|sigma]]</b>. Forse c’è qualcosa, ma può essere un caso. Raccogli altri dati.`
`Significance <b>${n} [[sig|sigma]]</b>. Maybe there is something, but it could be chance. Collect more data.`

`Significatività <b>${n} [[sig|sigma]]</b>. Qui c’è solo [[fon|fondo]].`
`Significance <b>${n} [[sig|sigma]]</b>. There is only [[fon|background]] here.`

const b=pulsante('Tieni premuto')
const b=pulsante('Hold')

tasto('Controlla','btn alt'
tasto('Check','btn alt'

Sposta la linea con le frecce della tastiera, oppure tocca il picco nel grafico.
Move the line with the arrow keys, or tap the peak in the graph.

Da energia e direzione di due muoni si calcola la [[inv|massa invariante]]: la massa della particella che è decaduta. Se tante coppie danno lo stesso valore, nel grafico spunta un <b>picco</b>.
From the energy and direction of two muons you can work out the [[inv|invariant mass]]: the mass of the particle that decayed. If many pairs give the same value, a <b>peak</b> pops up in the graph.

Fai il grafico
Make the graph

<b>Tieni premuto</b> per raccogliere eventi. Poi <b>tocca i tre picchi</b>.
<b>Hold the button</b> to collect events. Then <b>tap the three peaks</b>.

3,1 GeV è la J/ψ: un quark charm e il suo antiquark.
3.1 GeV is the J/ψ: a charm quark and its antiquark.

9,5 GeV è la Upsilon: un quark bottom e il suo antiquark.
9.5 GeV is the Upsilon: a bottom quark and its antiquark.

91 GeV è il bosone Z.
91 GeV is the Z boson.

'Massa '+NUM(val())
'Mass '+NUM(val())

'Massa: scegli i getti'
'Mass: choose the jets'

`Fa ${NUM(val())} GeV: ${val()>MTOP?'troppo':'troppo poco'}. Togli un getto e prova un’altra terna.`
`That makes ${NUM(val())} GeV: ${val()>MTOP?'too much':'too little'}. Remove a jet and try another three.`

tasto('Getto '+(i+1)
tasto('Jet '+(i+1)

Il quark top decade subito, quasi sempre in <b>tre getti</b>. Qui ce ne sono quattro, più un muone: una coppia top e antitop. Uno dei getti è dell’altro top.
The top quark decays at once, usually into <b>three jets</b>. Here there are four, plus a muon: a top and antitop pair. One of the jets belongs to the other top.

Trova la terna
Find the three

<b>Scegli i tre getti</b> che insieme danno una [[inv|massa invariante]] di 173 GeV, la zona verde.
<b>Choose the three jets</b> that together give an [[inv|invariant mass]] of 173 GeV, the green zone.

Preso! Un getto viene da un quark bottom, gli altri due da un bosone W.
Got it! One jet comes from a bottom quark, the other two from a W boson.

Un altro top! La sua massa è vicina a quella di un intero atomo di tungsteno.
Another top! Its mass is close to that of a whole tungsten atom.

Tre su tre. Nel 1995 ne bastarono poche decine per annunciare la scoperta.
Three out of three. In 1995 a few dozen were enough to announce the discovery.

'Il prossimo evento':'Conosci il top'
'Next event':'Meet the top quark'

uni:'chilometri'
uni:'kilometres'

Questo è l’<b>LHC</b>, 100 metri sotto terra fra Svizzera e Francia. I suoi [[dip|dipoli]] sono più freddi dello spazio. Ti serve tutto quello che hai imparato.
This is the <b>LHC</b>, 100 metres underground between Switzerland and France. Its [[dip|dipoles]] are colder than space. You will need everything you have learned.

Accendi l’LHC
Switch on the LHC

Prima le spinte. <b>Batti quando i protoni passano nella [[rad|cavità]].</b>
First the pushes. <b>Tap when the protons pass through the [[rad|cavity]].</b>

Ora i dipoli. I protoni vanno già quasi alla velocità della luce: più veloci non possono, ma l’energia cresce ancora.
Now the dipoles. The protons already travel at almost the speed of light: they can hardly go faster, but their energy keeps growing.

I due fasci sono più sottili di un capello. <b>Scontrali quando si sovrappongono.</b>
The two beams are thinner than a hair. <b>Collide them when they overlap.</b>

'Due fotoni e nient’altro'
'Two photons and nothing else'

Il bosone di Higgs vive pochissimo. A volte decade in <b>due fotoni</b>: due segnali nel [[ecal|calorimetro elettromagnetico]], senza tracce.
The Higgs boson lives a very short time. Sometimes it decays into <b>two photons</b>: two signals in the [[ecal|electromagnetic calorimeter]], with no tracks.

Anche altre collisioni danno due fotoni: sono il [[fon|fondo]]. Per distinguerli servono tanti eventi e un grafico della [[inv|massa invariante]].
Other collisions give two photons too: they are the [[fon|background]]. To tell them apart you need lots of events and a graph of the [[inv|invariant mass]].

Riempi il grafico
Fill the graph

<b>Tieni premuto</b> per raccogliere eventi. Quando vedi spuntare un picco, <b>toccalo</b>: servono 5 [[sig|sigma]].
<b>Hold the button</b> to collect events. When you see a peak pop up, <b>tap it</b>: you need 5 [[sig|sigma]].

125 GeV. Dopo 48 anni di attesa, eccolo.
125 GeV. After a 48 year wait, here it is.

Due <b>fotoni</b>: energia diventata luce.
Two <b>photons</b>: energy turned into light.

Una coppia di <b>muoni</b>.
A pair of <b>muons</b>.

Due V: qui dentro ci sono quark <b>strange</b>.
Two Vs: there are <b>strange</b> quarks in here.

La J/ψ: un quark <b>charm</b> e il suo antiquark, decaduti in due muoni.
The J/ψ: a <b>charm</b> quark and its antiquark, decayed into two muons.

Una coppia di <b>tau</b>: uno è decaduto in un elettrone, l’altro in un muone, con i loro neutrini.
A pair of <b>taus</b>: one decayed into an electron, the other into a muon, with their neutrinos.

La Upsilon: un quark <b>bottom</b> e il suo antiquark, decaduti in due muoni.
The Upsilon: a <b>bottom</b> quark and its antiquark, decayed into two muons.

Tre getti: quark, antiquark e <b>gluone</b>.
Three jets: quark, antiquark and <b>gluon</b>.

Un <b>bosone W</b>, decaduto in un elettrone e un neutrino.
A <b>W boson</b>, decayed into an electron and a neutrino.

Un <b>bosone Z</b>, decaduto in un elettrone e un positrone.
A <b>Z boson</b>, decayed into an electron and a positron.

Un <b>bosone di Higgs</b>, decaduto in due fotoni! È rarissimo: qui è molto più facile che al CERN.
A <b>Higgs boson</b>, decayed into two photons! It is extremely rare: here it is much easier than at CERN.

Una coppia di quark <b>top</b>: quattro getti, un muone e un neutrino.
A pair of <b>top</b> quarks: four jets, a muon and a neutrino.

Scegli l’energia e fai una collisione. Più energia c’è, più grande può essere la <b>massa</b> della particella che nasce: è la formula di Einstein, E = mc².
Choose the energy and make a collision. The more energy there is, the bigger the <b>mass</b> of the new particle can be: it is Einstein’s formula, E = mc².

'Energia: '+(E<1
'Energy: '+(E<1

'Un elettrone e un muone'
'An electron and a muon'

Un rivelatore vede troppe collisioni per tenerle tutte. Il [[tri|trigger]] sei tu. Di solito escono coppie uguali; Martin Perl ne cercava di <b>miste</b>: un elettrone e un muone.
A detector sees too many collisions to keep them all. You are the [[tri|trigger]]. Matching pairs usually come out; Martin Perl was after <b>mixed</b> ones: an electron and a muon.

Erano due <b>tau</b> decaduti subito: uno ha dato un elettrone, l’altro un muone. I neutrini hanno portato via il resto dell’energia.
They were two <b>taus</b> that decayed at once: one gave an electron, the other a muon. The neutrinos carried off the rest of the energy.

Conosci il tau
Meet the tau

sv.f.length+' su 17'
sv.f.length+' of 17'

p.n.replace(/^(Quark|Bosone) (di )?/,'')
p.n.replace(/ (quark|boson)$/,'')

`${p.n}, da trovare nella missione ${p.m}`
`${p.n}, to be found in mission ${p.m}`

'La numero 18 tocca a te':pr===1?'Prima missione':'Missione '+pr
'Number 18 is up to you':pr===1?'First mission':'Mission '+pr

${ok?'Fatta':o?'Tocca a te':'Gioca'}
${ok?'Done':o?'Your turn':'Play'}

['Prima','Seconda','Terza','','Forze','Higgs']
['First','Second','Third','','Forces','Higgs']

'Ancora da trovare'
'Not found yet'

`Particella 18: ${n}`:'Particella 18, ancora da trovare'
`Particle 18: ${n}`:'Particle 18, not found yet'

:'Missione '+p.m
:'Mission '+p.m

'Ancora senza nome'
'No name yet'

'Scoperta da '+esc(c)
'Discovered by '+esc(c)

['Collisioni libere','Scegli tu l’energia'
['Free collisions','You choose the energy'

sv.snd?'Suoni sì':'Suoni no'
sv.snd?'Sound on':'Sound off'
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
        if re.search(r"[àèéìòù]|\b(il|lo|la|gli|una|uno|di(?= [a-z])|del|della|che|con|sono|questo|questa|premuto|scontri|missione|peso|carica)\b", l, re.I) and '=>' not in l]
if left:
    raise SystemExit('still in Italian:\n' + '\n'.join(left))

(ROOT / 'particelle/en').mkdir(exist_ok=True)
(ROOT / 'particelle/en/index.html').write_text(s)
print('particelle/en/index.html', len(s))
