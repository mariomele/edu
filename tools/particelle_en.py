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

pulsante('Tieni premuto')});motore
pulsante('Press and hold')});motore

Prova a staccarne uno
Try to pull one out

Costruisci un protone
Build a proton

'Energia della molla'
'Energy in the spring'

scritta(c,'Protone'
scritta(c,'Proton'

scritta(c,'Mesone'
scritta(c,'Meson'

pulsante('Tira')
pulsante('Pull')

'Carica '+(v>0
'Charge '+(v>0

'Riprova'
'Try again'

Aggiungi un elettrone
Add an electron

E gli altri 117?
And the other 117?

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

'MeV per fascio'
'MeV per beam'

'GeV per fascio'
'GeV per beam'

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

'Via!'
'Go!'

'Ora indovina':'Avanti'
'Now guess':'Next'

'La prossima':'Fatto'
'Next one':'Done'

Conosci il muone
Meet the muon

Cerca la V
Look for the V

Controlla il punto
Check the point

Muovi il mirino con le frecce della tastiera, oppure tocca la foto.
Move the crosshair with the arrow keys, or tap the photo.

'La prossima foto':'Che cos’era?'
'Next photo':'What was it?'

Conosci lo strange
Meet the strange quark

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

avanti('Scontra i fasci')
avanti('Collide the beams')

Elettrone e neutrino elettronico nascono in coppia.
Electron and electron neutrino are born as a pair.

Con il muone nasce il neutrino muonico.
With the muon comes the muon neutrino.

Con il tau nasce il neutrino tauonico.
With the tau comes the tau neutrino.

Conoscili tutti
Meet them all

const b=pulsante('Tieni premuto')
const b=pulsante('Hold')

uni:'chilometri'
uni:'kilometres'

Accendi l’LHC
Switch on the LHC

'Due fotoni e nient’altro'
'Two photons and nothing else'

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

'Energia: '+(E<1
'Energy: '+(E<1

'Un elettrone e un muone'
'An electron and a muon'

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

hidden>Aiuto</button>
hidden>Help</button>

Come si costruisce il mondo
How the world is built

Ogni creatura ha un lavoro. Insieme fanno tutto quello che vedi, e anche te.
Every creature has a job. Together they make everything you see, and you too.

I gluoni incollano i quark: ecco un protone
Gluons glue quarks together: here is a proton

Protoni e neutroni si stringono: ecco un nucleo
Protons and neutrons huddle up: here is a nucleus

Arrivano gli elettroni: ecco un atomo
The electrons arrive: here is an atom

Gli atomi si uniscono: acqua, sassi, gatti, tu
Atoms join up: water, stones, cats, you

Costruiscilo tu
Build it yourself

R('Nella materia',
R('In matter',

Con down costruisco protoni e neutroni, cioè il cuore di ogni atomo.
With down I build protons and neutrons, the heart of every atom.

Con up costruisco protoni e neutroni, cioè il cuore di ogni atomo.
With up I build protons and neutrons, the heart of every atom.

Giro attorno al nucleo e aiuto gli atomi a unirsi, per esempio nell’acqua.
I go round the nucleus and help atoms join up, for example in water.

Sono la colla: tengo insieme i quark, i protoni e i neutroni.
I am the glue: I hold quarks, protons and neutrons together.

Porto la forza elettrica, che tiene gli elettroni vicini al nucleo. E faccio la luce.
I carry the electric force, which keeps electrons close to the nucleus. And I make light.

Vengo dal campo che dà massa a elettroni e quark. Senza, non ci sarebbero atomi.
I come from the field that gives mass to electrons and quarks. Without it, there would be no atoms.

Trasformo i protoni in neutroni dentro il Sole, e così il Sole ci scalda.
I turn protons into neutrons inside the Sun, and that is how the Sun keeps us warm.

Faccio rimbalzare i neutrini sulla materia. Nelle cose di tutti i giorni non mi noti.
I make neutrinos bounce off matter. In everyday things you do not notice me.

Non costruisco niente: nasco nel Sole e attraverso tutto, anche te.
I do not build anything: I am born in the Sun and I go through everything, even you.

Non costruisco niente: passo attraverso la materia quasi senza toccarla.
I do not build anything: I pass through matter almost without touching it.

Non costruisco niente: sono il fantasma più difficile da vedere.
I do not build anything: I am the hardest ghost to see.

Non sto negli atomi: sono un cugino pesante dell’elettrone e duro un attimo.
I am not in atoms: I am a heavy cousin of the electron and I last a moment.

Non sto negli atomi: sono il cugino più pesante dell’elettrone e sparisco subito.
I am not in atoms: I am the electron’s heaviest cousin and I vanish at once.

Non sto negli atomi: sono un cugino pesante di up e duro pochissimo.
I am not in atoms: I am a heavy cousin of up and I last a very short time.

Non sto negli atomi: sono il cugino più pesante di up e sparisco subito.
I am not in atoms: I am up’s heaviest cousin and I vanish at once.

Non sto negli atomi: sono un cugino pesante di down e duro pochissimo.
I am not in atoms: I am a heavy cousin of down and I last a very short time.

Non sto negli atomi: sono il cugino più pesante di down e duro pochissimo.
I am not in atoms: I am down’s heaviest cousin and I last a very short time.

Di che cosa è fatto un anello d’oro? <b>Tieni premuto il pulsante</b> per entrarci dentro.
What is a gold ring made of? <b>Press and hold the button</b> to go inside.

Sembra ancora oro liscio. Continua a premere.
It still looks like smooth gold. Keep holding.

Ecco gli <b>atomi</b>: palline tutte uguali. L’oro è fatto solo di queste.
Here are the <b>atoms</b>: little balls, all the same. Gold is made only of these.

Siamo dentro un atomo. I puntini che girano sono <b>elettroni</b>. In mezzo c’è tanto vuoto, e un <b>nucleo</b> piccolissimo. Continua!
We are inside an atom. The whirling dots are <b>electrons</b>. In between there is lots of empty space, and a tiny <b>nucleus</b>. Keep going!

Ecco il <b>nucleo</b>: protoni arancioni e neutroni lilla, tutti stretti.
Here is the <b>nucleus</b>: orange protons and lilac neutrons, all squeezed together.

Dentro un protone ci sono tre creature: due <b>up</b> e un <b>down</b>. Si chiamano [[qua|quark]].
Inside a proton there are three creatures: two <b>ups</b> and one <b>down</b>. They are called [[qua|quarks]].

Crac! L’energia della molla è diventata <b>due quark nuovi</b>. Ora il protone è di nuovo intero e il quark che tiravi ha già un compagno: un quark non resta mai solo.
Snap! The energy in the spring became <b>two new quarks</b>. Now the proton is whole again and the quark you were pulling already has a friend: a quark is never left alone.

I quark sono legati da molle: sono i [[glu|gluoni]]. <b>Tieni premuto «Tira»</b> e prova a portarne via uno.
Quarks are tied by springs: they are [[glu|gluons]]. <b>Press and hold “Pull”</b> and try to take one away.

Costruisci un <b>protone</b>. La ricetta: <b>due up e un down</b>. Toccali qui sotto.
Build a <b>proton</b>. The recipe: <b>two ups and one down</b>. Tap them below.

Ora un <b>neutrone</b>. La ricetta cambia: <b>un up e due down</b>.
Now a <b>neutron</b>. The recipe changes: <b>one up and two downs</b>.

Un protone! La sua carica elettrica è +1.
A proton! Its electric charge is +1.

Un neutrone! La sua carica è zero. Per fare un atomo manca chi gira attorno: l’<b>elettrone</b>.
A neutron! Its charge is zero. To make an atom we still need someone to go round it: the <b>electron</b>.

Un protone al centro, un elettrone che gira: hai fatto un <b>atomo di idrogeno</b>, il più semplice di tutti.
A proton in the middle, an electron going round: you made a <b>hydrogen atom</b>, the simplest of all.

Oro, ferro, ossigeno: cambia solo quanti pezzi metti. <b>Tutti i 118 elementi</b> si fanno con up, down ed elettroni, tenuti insieme dai gluoni e dalla forza elettrica.
Gold, iron, oxygen: only the number of pieces changes. <b>All 118 elements</b> are made of ups, downs and electrons, held together by gluons and the electric force.

Tre up fanno una particella che si rompe subito. Ci serve '
Three ups make a particle that breaks at once. We need '

Tre down fanno una particella che si rompe subito. Ci serve '
Three downs make a particle that breaks at once. We need '

Bello, ma questo è un altro protone. Ci serve '
Nice, but this is another proton. We need '

Bello, ma questo è un neutrone. Ci serve '
Nice, but this is a neutron. We need '

'un protone: due up e un down'
'a proton: two ups and one down'

'un neutrone: un up e due down'
'a neutron: one up and two downs'

'Ora!'
'Now!'

fuori?'Premi!':preme?'Così!':'Scappano…'
fuori?'Press!':preme?'Good!':'Escaping…'

'Accendi i magneti'
'Magnets on'

L’elettrone ha un gemello al contrario: il <b>positrone</b>. Sono uguali, ma la carica è opposta. Il gemello è fatto di [[ant|antimateria]]. Che succede se si toccano?
The electron has an opposite twin: the <b>positron</b>. They are the same, but the charge is opposite. The twin is made of [[ant|antimatter]]. What happens if they touch?

Facciamoli correre! Quando passano nella [[rad|cavità]] in alto prendono una spinta, come su un’altalena. <b>Premi «Spingi» quando vedi «Ora!»</b>
Let’s make them run! When they pass through the [[rad|cavity]] at the top they get a push, like on a swing. <b>Press “Push” when you see “Now!”</b>

Corrono fortissimo. Guarda al rallentatore…
They are running super fast. Watch in slow motion…

Spariti! La loro energia è diventata luce: <b>due fotoni</b>. I fisici dicono che si sono [[ann|annichilati]]. Il primo anello così si chiamava AdA e nacque a Frascati, vicino a Roma.
Gone! Their energy became light: <b>two photons</b>. Physicists say they [[ann|annihilated]]. The first ring like this was called AdA and was born in Frascati, near Rome.

Lascia i puntini rossi e si ferma nello <b>strato giallo</b>.
It leaves red dots and stops in the <b>yellow layer</b>.

<b>Niente puntini</b>, poi si ferma nello <b>strato giallo</b>.
<b>No dots</b>, then it stops in the <b>yellow layer</b>.

Lascia i puntini rossi e si ferma nello <b>strato arancione</b>.
It leaves red dots and stops in the <b>orange layer</b>.

Attraversa tutto e arriva <b>fino al viola</b>.
It goes through everything and reaches <b>the purple</b>.

Le particelle sono troppo piccole per vederle. Ma lasciano impronte, come un gatto sulla neve! Il rivelatore ha quattro strati colorati: <b>guarda dove si ferma ognuna</b>.
Particles are too small to see. But they leave footprints, like a cat in the snow! The detector has four coloured layers: <b>watch where each one stops</b>.

Chi è passato? Guarda <b>se ci sono i puntini</b> e <b>in che colore si ferma</b>.
Who went by? Look <b>for dots</b> and <b>at the colour where it stops</b>.

`Non è lui. <b>
`Not this one. <b>

 Guarda di nuovo.`
 Look again.`

Che occhio! Il <b>muone</b> è quello che arriva più lontano. Ne piovono dal cielo: uno attraversa la tua mano circa ogni secondo, e non senti niente.
Sharp eyes! The <b>muon</b> is the one that goes furthest. They rain from the sky: one passes through your hand about every second, and you feel nothing.

Questa è una foto del 1947 rifatta da noi. Nella [[neb|camera a nebbia]] le particelle lasciano una scia, come gli aerei nel cielo. <b>Una scia è strana: ha la forma di una V sdraiata.</b>
This is a 1947 photo, redrawn by us. In a [[neb|cloud chamber]] particles leave a trail, like planes in the sky. <b>One trail is odd: it looks like a V lying down.</b>

Trovata! Da sinistra arrivava una particella invisibile. Lì si è rotta in due, e i due pezzi hanno lasciato la V. Si dice che è [[dec|decaduta]].
Found it! An invisible particle was coming from the left. There it broke in two, and the two pieces left the V. We say it [[dec|decayed]].

Esatto! Un pezzo curva in su e l’altro in giù: hanno cariche opposte, e un magnete li piega da parti diverse.
Exactly! One piece bends up and the other down: they have opposite charges, and a magnet bends them different ways.

Ancora lei! Vive meno di un battito di ciglia, ma per una particella così è tantissimo.
That one again! It lives less than the blink of an eye, but for a particle like this that is ages.

Un’altra foto, con più scie. <b>Tocca la punta della V.</b>
Another photo, with more trails. <b>Tap the tip of the V.</b>

La V sdraiata sembra un becco aperto: &lt;. <b>Tocca la sua punta</b>, dove le due scie si uniscono.
The lying V looks like an open beak: &lt;. <b>Tap its tip</b>, where the two trails meet.

Guarda la manina: la punta della V è lì. <b>Toccala.</b>
Look at the little hand: the tip of the V is there. <b>Tap it.</b>

Qui no. Le righe lunghe che attraversano tutta la foto non contano: cerca la punta della V.
Not here. The long lines that cross the whole photo do not count: look for the tip of the V.

I fisici non capivano perché durasse tanto e dissero: «che strana!». Dentro c’era un quark nuovo, lo <b>strange</b>.
Physicists could not see why it lasted so long and said: “how strange!”. Inside there was a new quark, the <b>strange</b> quark.

avanti('Via!')
avanti('Go!')

'Ora i nomi non ci sono più: guarda le forme. '
'Now the names are gone: look at the shapes. '

Giusto: questo non ci serve, via.
Right: we do not need this one, off it goes.

`Questo era da scartare: ci sono ${conta(ev)}. Noi cerchiamo ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`Questo era da salvare! Ci sono proprio ${conta(ev)}.`
`This one was to discard: it has ${conta(ev)}. We are looking for ${cerca[0].toLowerCase()+cerca.slice(1)}.`:`This one was to save! It has exactly ${conta(ev)}.`

Ci sono troppi scontri per tenerli tutti: bisogna scegliere. Chi sceglie si chiama [[tri|trigger]], e oggi sei tu! Cerchiamo questa foto: <b>un elettrone</b> (riga corta) e <b>un muone</b> (riga lunga, arriva al viola).
There are too many collisions to keep them all: someone has to choose. The chooser is called the [[tri|trigger]], and today it is you! We want this picture: <b>one electron</b> (short line) and <b>one muon</b> (long line, reaches the purple).

Ci sono <b>solo un elettrone e un muone</b>? Salva. C’è altro? Scarta.
Is there <b>only one electron and one muon</b>? Save. Anything else? Discard.

Sai chi c’era dietro? Due <b>tau</b>! Si sono rotti subito: uno è diventato un elettrone, l’altro un muone. Il resto se lo sono portato via i neutrini, invisibili.
Guess who was behind it? Two <b>taus</b>! They broke at once: one became an electron, the other a muon. The invisible neutrinos carried off the rest.

Getti trovati: <b>${sel.length}</b>. Ce ne sono altri?
Jets found: <b>${sel.length}</b>. Are there any more?

Qui è vuoto. Tocca dove le righe vanno tutte insieme, come uno spruzzo.
It is empty here. Tap where the lines all go together, like a spray.

Quando un quark scappa veloce diventa uno <b>spruzzo</b> di particelle, come l’acqua dal tubo. Si chiama [[jet|getto]]. La colonna arancione dice quanto è forte.
When a quark shoots away it becomes a <b>spray</b> of particles, like water from a hose. It is called a [[jet|jet]]. The orange column shows how strong it is.

Cerca i getti
Find the jets

Tocca con le frecce
Tap with the arrows

<b>Tocca ogni spruzzo.</b> Quanti ne trovi?
<b>Tap every spray.</b> How many can you find?

Due getti, uno di qua e uno di là: erano un <b>quark</b> e un <b>antiquark</b>. Succede quasi sempre così.
Two jets, one each way: they were a <b>quark</b> and an <b>antiquark</b>. That is how it almost always goes.

avanti('Il prossimo scontro')
avanti('Next collision')

Tre getti! Il terzo è nato da un <b>gluone</b>, di solito il più debole. <b>Tocca la colonna più corta.</b>
Three jets! The third came from a <b>gluon</b>, usually the weakest. <b>Tap the shortest column.</b>

Di nuovo tre. Dov’è il gluone? <b>Tocca la colonna più corta.</b>
Three again. Where is the gluon? <b>Tap the shortest column.</b>

Non questo: cerca la colonna arancione <b>più corta</b>.
Not this one: look for the <b>shortest</b> orange column.

Eccolo: il <b>gluone</b>! È la colla che tiene insieme i quark. I tre getti sono stati la prima prova diretta che esiste.
There it is: the <b>gluon</b>! It is the glue that holds quarks together. The three jets were the first direct proof that it exists.

'Il prossimo scontro':'Conosci il gluone'
'Next collision':'Meet the gluon'

Più i protoni corrono, più <b>scappano verso fuori</b>, come te su una giostra. I magneti, detti [[dip|dipoli]], li tirano dentro. <b>Tieni premuto quando scappano.</b>
The faster protons run, the more they <b>escape outwards</b>, like you on a merry-go-round. The magnets, called [[dip|dipoles]], pull them in. <b>Press and hold when they escape.</b>

Non ancora: la pallina è rossa. Porta il fantasma <b>dalla parte opposta</b> alle frecce colorate.
Not yet: the ball is red. Take the ghost to <b>the opposite side</b> from the coloured arrows.

Dopo uno scontro c’è una regola: <b>le frecce devono pareggiare</b>, come in un tiro alla fune finito pari. Se da una parte manca qualcosa, è scappato un <b>neutrino</b>: è invisibile, come un fantasma! [[pt|Perché pareggiano?]]
After a collision there is a rule: <b>the arrows must balance</b>, like a tug of war that ends in a draw. If something is missing on one side, a <b>neutrino</b> slipped away: it is invisible, like a ghost! [[pt|Why do they balance?]]

Da una parte c’è un elettrone, dall’altra niente: manca un fantasma! <b>Trascinalo dalla parte opposta</b>, finché la pallina diventa verde.
On one side there is an electron, on the other nothing: a ghost is missing! <b>Drag it to the opposite side</b> until the ball turns green.

Qui le frecce sono due. Dove è scappato il fantasma? <b>Trascinalo finché la pallina diventa verde.</b>
Here there are two arrows. Where did the ghost go? <b>Drag it until the ball turns green.</b>

L’ultimo. I fisici la chiamano [[mis|energia mancante]]. <b>Trascina il fantasma</b> finché la pallina diventa verde.
The last one. Physicists call it [[mis|missing energy]]. <b>Drag the ghost</b> until the ball turns green.

È scappato di qui
It escaped this way

`<b>Trovato!</b> Ora è tutto pari. ${dopo}`
`<b>Got it!</b> Now it all balances. ${dopo}`

Tre fantasmi diversi, uno per ogni compagno. E tutti nati dalla stessa creatura, che si era appena rotta: il <b>bosone W</b>.
Three different ghosts, one for each partner. And all born from the same creature, which had just broken: the <b>W boson</b>.

Guarda, è cresciuta una <b>montagnola</b>! <b>Toccala.</b>
Look, a <b>little hill</b> has grown! <b>Tap it.</b>

Questa montagnola l’hai già trovata. Cercane un’altra.
You have already found this hill. Look for another one.

`È una <b>scoperta</b>! ${testi[p.id]} Sicurezza: <b>${n} [[sig|sigma]]</b>, ne bastano 5.`
`It is a <b>discovery</b>! ${testi[p.id]} Certainty: <b>${n} [[sig|sigma]]</b>, and 5 is enough.`

avanti('Festeggia!')
avanti('Celebrate!')

Qui forse cresce qualcosa, ma è presto: potrebbe essere un caso. <b>Tieni premuto</b> per fare altri scontri.
Something may be growing here, but it is early: it could be chance. <b>Press and hold</b> to make more collisions.

Qui è piatto. <b>Tieni premuto</b> finché spunta una montagnola, poi toccala.
It is flat here. <b>Press and hold</b> until a little hill pops up, then tap it.

tastiera('Controlla'
tastiera('Check'

tastiera('Controlla il punto'
tastiera('Check the point'

Sposta la linea con le frecce della tastiera, poi premi di nuovo.
Move the line with the arrow keys, then press again.

scritta(c,'scontri'
scritta(c,'collisions'

'Massa, in GeV'
'Mass, in GeV'

Due muoni sono i pezzi di una creatura che si è rotta. Mettendo insieme i pezzi si calcola <b>quanto era pesante</b>: è la [[inv|massa invariante]].
Two muons are the pieces of a creature that broke. Put the pieces together and you can work out <b>how heavy it was</b>: that is the [[inv|invariant mass]].

Ogni scontro aggiunge un mattoncino al suo peso. Dove c’è una creatura, i mattoncini si ammucchiano. <b>Tieni premuto</b> e cerca tre montagnole!
Every collision adds a little brick at its weight. Where there is a creature, the bricks pile up. <b>Press and hold</b> and look for three little hills!

Qui c’è il quark <b>charm</b>, in coppia con il suo gemello di antimateria.
Here is the <b>charm</b> quark, paired with its antimatter twin.

Qui c’è il quark <b>bottom</b>, in coppia con il suo gemello di antimateria.
Here is the <b>bottom</b> quark, paired with its antimatter twin.

Questo è il <b>bosone Z</b>.
This is the <b>Z boson</b>.

'Peso: '
'Weight: '

`No, così ${val()>MTOP?'pesa troppo':'pesa troppo poco'}. Non era lui l’intruso: <b>provane un altro</b>.`
`No, now ${val()>MTOP?'it weighs too much':'it weighs too little'}. That was not the intruder: <b>try another one</b>.`

tasto('Togli '
tasto('Remove '

Il quark <b>top</b> si rompe subito in <b>tre getti</b>. Ma qui i getti sono quattro: c’è un <b>intruso</b>!
The <b>top</b> quark breaks at once into <b>three jets</b>. But here there are four: there is an <b>intruder</b>!

Trova l’intruso
Find the intruder

<b>Tocca il getto da togliere.</b> Se è quello giusto, la pallina viola va nella zona verde: 173, il peso del top.
<b>Tap the jet to remove.</b> If you are right, the purple ball goes into the green zone: 173, the weight of the top.

Preso! Con i tre getti giusti si ricostruisce il <b>top</b>, come un vaso rotto.
Got it! With the right three jets you can rebuild the <b>top</b>, like a broken vase.

Un altro top! Pesa quasi come un intero atomo d’oro, ma è più piccolo di un protone.
Another top! It weighs almost as much as a whole gold atom, but it is smaller than a proton.

Tre su tre! Nel 1995 ne bastarono poche decine per annunciare la scoperta.
Three out of three! In 1995 a few dozen were enough to announce the discovery.

'Il prossimo scontro':'Conosci il top'
'Next collision':'Meet the top quark'

Questo è l’<b>LHC</b>, un anello lungo 27 chilometri sotto terra. Il piano: far correre i protoni, farli scontrare e cercare l’<b>Higgs</b> fra i pezzi. Sono cinque passi.
This is the <b>LHC</b>, a 27 kilometre ring underground. The plan: make protons run, make them collide and look for the <b>Higgs</b> among the pieces. Five steps.

<b>Passo 1: falli correre.</b> Premi «Spingi» quando vedi «Ora!»
<b>Step 1: make them run.</b> Press “Push” when you see “Now!”

<b>Passo 2: tienili nell’anello.</b> Più energia hanno, più scappano verso fuori. <b>Tieni premuto</b> per accendere i magneti, i [[dip|dipoli]], finché il cerchio si riempie.
<b>Step 2: keep them in the ring.</b> The more energy they have, the more they escape outwards. <b>Press and hold</b> to switch on the magnets, the [[dip|dipoles]], until the circle fills up.

<b>Passo 3: falli scontrare.</b> Premi quando sono uno sopra l’altro e vedi «Ora!»
<b>Step 3: make them collide.</b> Press when they are on top of each other and you see “Now!”

<b>Passo 4: cerca gli indizi.</b> L’Higgs si rompe subito. A volte diventa <b>due fotoni</b>: due macchie arancioni nel giallo, senza nessuna riga.
<b>Step 4: look for clues.</b> The Higgs breaks at once. Sometimes it becomes <b>two photons</b>: two orange spots in the yellow, with no lines at all.

Ci sono <b>solo due fotoni</b>, senza righe? Salva. C’è altro? Scarta.
Are there <b>only two photons</b>, with no lines? Save. Anything else? Discard.

Due fotoni possono nascere anche per caso. Per essere sicuri servono tanti scontri: se c’è l’Higgs, i mattoncini si ammucchiano.
Two photons can also appear by chance. To be sure you need lots of collisions: if the Higgs is there, the bricks pile up.

fine:'Ultimo passo'
fine:'Last step'

<b>Passo 5: trova l’Higgs!</b> Tieni premuto per fare tantissimi scontri. Quando cresce una montagnola, <b>toccala</b>.
<b>Step 5: find the Higgs!</b> Press and hold to make loads of collisions. When a little hill grows, <b>tap it</b>.

È il <b>bosone di Higgs</b>! I fisici lo aspettavano da 48 anni.
It is the <b>Higgs boson</b>! Physicists waited 48 years for it.

Scegli l’energia e premi «Scontra». Con più energia possono nascere creature <b>più pesanti</b>: lo dice la formula di Einstein, E = mc².
Choose the energy and press “Collide”. With more energy, <b>heavier</b> creatures can be born: Einstein’s formula says so, E = mc².

Due up e un down vogliono fare un protone, ma ognuno va per conto suo. <b>Chi li tiene insieme?</b>
Two ups and a down want to make a proton, but each goes its own way. <b>Who holds them together?</b>

Il <b>gluone</b> è la colla! Lega i tre quark e nasce un <b>protone</b>. E tiene vicini anche protoni e neutroni: così si fa il nucleo.
The <b>gluon</b> is the glue! It ties the three quarks and a <b>proton</b> is born. It also keeps protons and neutrons close: that makes the nucleus.

Ecco un nucleo: due protoni e due neutroni. Per fare un atomo, <b>chi deve girargli attorno?</b>
Here is a nucleus: two protons and two neutrons. To make an atom, <b>who has to go round it?</b>

Gli <b>elettroni</b>! Ora è un atomo di <b>elio</b>, il gas dei palloncini che volano.
The <b>electrons</b>! Now it is an atom of <b>helium</b>, the gas in floating balloons.

Gli elettroni sono veloci. <b>Chi li tiene vicini al nucleo?</b> È la stessa creatura che fa la luce.
Electrons are fast. <b>Who keeps them close to the nucleus?</b> It is the same creature that makes light.

Il <b>fotone</b> porta la forza elettrica: i protoni e gli elettroni si attirano, e l’atomo resta insieme.
The <b>photon</b> carries the electric force: protons and electrons attract each other, and the atom stays together.

Se gli elettroni non avessero massa, scapperebbero alla velocità della luce: niente atomi! <b>Da chi viene la loro massa?</b>
If electrons had no mass, they would fly off at the speed of light: no atoms! <b>Who does their mass come from?</b>

Dal [[cam|campo di Higgs]]: riempie lo spazio come neve. Gli elettroni ci affondano un po’, prendono massa e restano nell’atomo.
From the [[cam|Higgs field]]: it fills space like snow. Electrons sink in a little, get mass and stay in the atom.

Nel Sole i protoni si uniscono e fanno luce e calore. Prima però un protone deve diventare un neutrone. <b>Chi lo trasforma?</b>
In the Sun, protons join up and make light and heat. But first a proton has to become a neutron. <b>Who transforms it?</b>

Il <b>bosone W</b>! Cambia un up in un down. Così il Sole resta acceso, e scappa via anche un <b>neutrino</b>.
The <b>W boson</b>! It changes an up into a down. That keeps the Sun shining, and a <b>neutrino</b> slips away too.

`Non è questa creatura. Lei dice: «${PZ[r].mat}» <b>Chi altro può essere?</b>`
`Not this creature. It says: “${PZ[r].mat}” <b>Who else could it be?</b>`

Gli atomi si uniscono tra loro: due di <b>idrogeno</b> e uno di <b>ossigeno</b> fanno l’<b>acqua</b>. Con altri atomi si fanno sassi, gatti, gelati e anche te!
Atoms join up with each other: two <b>hydrogens</b> and one <b>oxygen</b> make <b>water</b>. Other atoms make stones, cats, ice cream and even you!

E gli altri dello zoo?
And the rest of the zoo?

Queste creature sono <b>cugine più pesanti</b>: durano un attimo e poi si trasformano in quelle leggere. Subito dopo il Big Bang erano dappertutto. Oggi nascono negli scontri.
These creatures are <b>heavier cousins</b>: they last a moment and then turn into the light ones. Right after the Big Bang they were everywhere. Today they are born in collisions.

Torna allo zoo
Back to the zoo

['La squadra della materia','Chi fa che cosa?'
['The matter team','Who does what?'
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
