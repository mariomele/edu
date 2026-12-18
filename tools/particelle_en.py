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

</i>Quark</span>
</i>Quarks</span>

</i>Leptoni</span>
</i>Leptons</span>

</i>Bosoni delle forze</span>
</i>Force bosons</span>

</i>Bosone di Higgs</span>
</i>Higgs boson</span>

aria-label="La scena della missione"
aria-label="The mission scene"

La numero 18 tocca a te</h1>
Number 18 is up to you</h1>

Con 17 particelle si spiega tutta la materia che conosciamo, dalle stelle ai calzini. Ma è solo il 5% circa dell’universo. Come sarà la prossima creatura?
With 17 particles we can explain all the matter we know, from stars to socks. But that is only about 5% of the universe. What will the next creature look like?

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

Manchester, 1947. George Rochester e Clifford Butler pubblicarono la foto di una V in una camera a nebbia.
Manchester, 1947. George Rochester and Clifford Butler published the photo of a V in a cloud chamber.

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

['La V dal nulla'
['The V from nowhere'

['Particella elementare','Una particella che, per quanto ne sappiamo, non è fatta di pezzi più piccoli.']
['Elementary particle','A particle that, as far as we know, is not made of smaller pieces.']

['Quark','Le particelle che formano protoni e neutroni. Ce ne sono sei tipi, e non si vedono mai da soli.']
['Quark','The particles that make up protons and neutrons. There are six types, and they are never seen alone.']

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

'Ingrandito '+(z<3?Math.round(10**z)+' volte':z<6?'migliaia di volte':z<9?'milioni di volte':z<12?'miliardi di volte':'migliaia di miliardi di volte')
'Magnified '+(z<3?Math.round(10**z)+' times':z<6?'thousands of times':z<9?'millions of times':z<12?'billions of times':'trillions of times')

pulsante('Tieni premuto')});motore
pulsante('Press and hold')});motore

'Energia della molla'
'Energy in the spring'

scritta(c,'Protone'
scritta(c,'Proton'

scritta(c,'Mesone'
scritta(c,'Meson'

pulsante('Tira')
pulsante('Pull')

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

'MeV per fascio'
'MeV per beam'

'GeV per fascio'
'GeV per beam'

Conosci il fotone
Meet the photon

'Tracciatore'],[
'Tracker'],[

'Via!'
'Go!'

Conosci il muone
Meet the muon

Cerca la V
Look for the V

Controlla il punto
Check the point

Conosci lo strange
Meet the strange quark

const b=pulsante('Tieni premuto')
const b=pulsante('Hold')

uni:'chilometri'
uni:'kilometres'

Accendi l’LHC
Switch on the LHC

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

Conosci il tau
Meet the tau

sv.f.length+' su 17'
sv.f.length+' of 17'

p.n.replace(/^(Quark|Bosone) (di )?/,'')
p.n.replace(/ (quark|boson)$/,'')

`${p.n}, da trovare nella missione ${p.m}`
`${p.n}, to be found in mission ${p.m}`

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

hidden>Aiuto</button>
hidden>Help</button>

Come si costruisce il mondo
How the world is built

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

'Ora!'
'Now!'

fuori?'Premi!':preme?'Così!':'Scappano…'
fuori?'Press!':preme?'Good!':'Escaping…'

'Accendi i magneti'
'Magnets on'

Corrono fortissimo. Guarda al rallentatore…
They are running super fast. Watch in slow motion…

Getti trovati: <b>${sel.length}</b>. Ce ne sono altri?
Jets found: <b>${sel.length}</b>. Are there any more?

Cerca i getti
Find the jets

Tocca con le frecce
Tap with the arrows

avanti('Il prossimo scontro')
avanti('Next collision')

Non questo: cerca la colonna arancione <b>più corta</b>.
Not this one: look for the <b>shortest</b> orange column.

'Il prossimo scontro':'Conosci il gluone'
'Next collision':'Meet the gluon'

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

tasto('Togli '
tasto('Remove '

È il <b>bosone di Higgs</b>! I fisici lo aspettavano da 48 anni.
It is the <b>Higgs boson</b>! Physicists waited 48 years for it.

Scegli l’energia e premi «Scontra». Con più energia possono nascere creature <b>più pesanti</b>: lo dice la formula di Einstein, E = mc².
Choose the energy and press “Collide”. With more energy, <b>heavier</b> creatures can be born: Einstein’s formula says so, E = mc².

Torna allo zoo
Back to the zoo

aria-label="Musica"
aria-label="Music"

<span>Musica</span>
<span>Music</span>

aria-label="Suoni"
aria-label="Sounds"

<span>Suoni</span>
<span>Sounds</span>

Come è nato il mondo
How the world was born

Dal Big Bang fino a te, in otto passi. I primi elementi sono nati in pochi minuti, gli altri nelle stelle.
From the Big Bang to you, in eight steps. The first elements were born in a few minutes, the others in the stars.

Guarda nascere l’universo
Watch the universe begin

Sono le stesse che si usano al CERN. Guarda la figura, poi leggi.
They are the same ones used at CERN. Look at the picture, then read.

aria-label="Che cosa vuoi cambiare"
aria-label="What do you want to change"

aria-label="Scelte"
aria-label="Choices"

Sorprendimi
Surprise me

'Il raggio misterioso'
'The mystery ray'

'Due lampi'
'Two flashes'

'13,8 miliardi di anni fa','Il Big Bang','L’universo comincia caldissimo. Dentro c’è una zuppa di tutte le creature dello zoo.'
'13.8 billion years ago','The Big Bang','The universe begins incredibly hot. Inside is a soup of all the creatures in the zoo.'

'Una frazione di secondo dopo','I quark si abbracciano','Si raffredda un po’ e i quark si uniscono a tre a tre: ecco protoni e neutroni.'
'A split second later','The quarks hug','It cools down a little and the quarks join up in threes: here are protons and neutrons.'

'Nei primi minuti','I primi nuclei','Protoni e neutroni si stringono: nasce l’elio, con un pizzico di litio. I protoni rimasti soli sono idrogeno.'
'In the first minutes','The first nuclei','Protons and neutrons squeeze together: helium is born, with a pinch of lithium. The protons left alone are hydrogen.'

'380.000 anni dopo','I primi atomi','Gli elettroni si fermano attorno ai nuclei. La nebbia sparisce e la luce parte.'
'380,000 years later','The first atoms','Electrons settle around the nuclei. The fog clears and light sets off.'

'Oltre 100 milioni di anni dopo','Le prime stelle','La gravità raduna il gas, che si stringe e si accende.'
'Over 100 million years later','The first stars','Gravity gathers the gas, which squeezes together and lights up.'

'Quando muoiono le stelle','Nuovi elementi','Le stelle grandi fabbricano carbonio, ossigeno e ferro. Quando esplodono li spargono nello spazio.'
'When stars die','New elements','Big stars make carbon, oxygen and iron. When they explode they scatter them through space.'

'Circa 4,6 miliardi di anni fa','Il Sole e la Terra','Da una nuvola di gas e polvere di stelle nascono il Sole, la Terra e gli altri pianeti.'
'About 4.6 billion years ago','The Sun and the Earth','The Sun, the Earth and the other planets are born from a cloud of gas and stardust.'

'Oggi','Tu','L’idrogeno che hai dentro viene dal Big Bang, quasi tutto il resto dalle stelle.'
'Today','You','The hydrogen inside you comes from the Big Bang, almost everything else from the stars.'

['f','Corpo'
['f','Body'

['c','Colore'
['c','Colour'

['p','Pelle'
['p','Skin'

['o','Occhi'
['o','Eyes'

['e','Sguardo'
['e','Look'

['b','Bocca'
['b','Mouth'

['t','Testa'
['t','Head'

['z','Zampe'
['z','Legs'

['a','Accessori'
['a','Extras'

'Massa',['Più leggera di un elettrone','Come un protone','Come un atomo d’oro','Più pesante del top']
'Mass',['Lighter than an electron','Like a proton','Like a gold atom','Heavier than the top']

['q','Carica'
['q','Charge'

'Superpotere',['Tiene insieme le galassie','Attraversa i muri','Rimbalza sulla luce','Diventa invisibile','Balla quando è felice','Fa ridere gli elettroni']
'Superpower',['Holds galaxies together','Walks through walls','Bounces off light','Turns invisible','Dances when happy','Makes electrons laugh']

Conosci l’elettrone
Meet the electron

Guarda la vasca
Watch the tank

tastiera('Punto '
tastiera('Spot '

'Il prossimo':'Conosci il neutrino'
'Next one':'Meet the neutrino'

'Idrogeno'
'Hydrogen'

'Elio'
'Helium'

'Carbonio'
'Carbon'

'Ossigeno'
'Oxygen'

'Ferro'
'Iron'

'Neutrone'
'Neutron'

'Nucleo di elio'
'Helium nucleus'

tastiera('Particella '
tastiera('Particle '

Torniamo indietro di <b>13,8 miliardi di anni</b>. Niente stelle, niente pianeti, nemmeno gli atomi. <b>Tieni premuto</b> per far cominciare tutto.
Let’s go back <b>13.8 billion years</b>. No stars, no planets, not even atoms. <b>Press and hold</b> to start everything.

Ecco il <b>Big Bang</b>! L’universo è caldissimo e si allarga. Dentro c’è una zuppa con <b>tutte le creature dello zoo</b>, anche quelle pesanti che oggi nascono solo negli scontri.
Here is the <b>Big Bang</b>! The universe is incredibly hot and it spreads out. Inside is a soup with <b>all the creatures in the zoo</b>, even the heavy ones that today are born only in collisions.

Fa troppo caldo: i quark corrono e nessuno sta con nessuno. <b>Tieni premuto</b> per far raffreddare l’universo.
It’s too hot: the quarks rush about and nobody sticks together. <b>Press and hold</b> to cool the universe down.

'Raffredda'
'Cool down'

È passata solo una <b>frazione di secondo</b>. I quark rallentano e i <b>gluoni</b> li incollano a tre a tre: ecco i primi <b>protoni e neutroni</b>!
Only a <b>split second</b> has gone by. The quarks slow down and the <b>gluons</b> glue them together in threes: here are the first <b>protons and neutrons</b>!

Siamo nei <b>primi minuti</b>. Protoni e neutroni si possono unire. <b>Toccali tutti e quattro</b>: due protoni e due neutroni.
We are in the <b>first minutes</b>. Protons and neutrons can join up. <b>Tap all four</b>: two protons and two neutrons.

Hai fatto un <b>nucleo di elio</b>! I protoni rimasti soli sono nuclei di <b>idrogeno</b>. Nasce anche un pizzico di litio. Sono i primi elementi della tavola periodica.
You made a <b>helium nucleus</b>! The protons left alone are <b>hydrogen</b> nuclei. A pinch of lithium is born too. They are the first elements of the periodic table.

Dopo <b>380.000 anni</b> gli elettroni si fermano attorno ai nuclei: ecco i <b>primi atomi</b>! La nebbia sparisce e i fotoni volano via. Quella luce si vede ancora oggi, con telescopi speciali.
After <b>380,000 years</b> the electrons settle around the nuclei: here are the <b>first atoms</b>! The fog clears and the photons fly away. We can still see that light today, with special telescopes.

Ora è tutto buio, con nuvole di idrogeno e di elio. La <b>gravità</b> le tira insieme piano piano. <b>Tieni premuto</b> per aiutarla.
Now it’s all dark, with clouds of hydrogen and helium. <b>Gravity</b> slowly pulls them together. <b>Press and hold</b> to help it.

'Stringi la nuvola'
'Squeeze the cloud'

Si è accesa una <b>stella</b>! Le prime nacquero forse 100 milioni di anni dopo il Big Bang. Nel centro fa così caldo che i nuclei si uniscono.
A <b>star</b> has lit up! The first ones were born perhaps 100 million years after the Big Bang. The centre is so hot that nuclei join together.

Dall’idrogeno nasce l’<b>elio</b>. È così che brilla anche il Sole.
Hydrogen turns into <b>helium</b>. That is how the Sun shines too.

Dall’elio nasce il <b>carbonio</b>: serve a tutti gli esseri viventi.
Helium turns into <b>carbon</b>: every living thing needs it.

Poi arriva l’<b>ossigeno</b>, quello che respiri.
Then comes <b>oxygen</b>, the one you breathe.

Alla fine il <b>ferro</b>. Qui la fabbrica si ferma: unire il ferro non dà più energia.
Last comes <b>iron</b>. Here the factory stops: joining iron gives no more energy.

'E adesso?'
'Now what?'

Senza più energia, la stella grande crolla su se stessa. <b>Tieni premuto</b>…
With no more energy, the big star collapses in on itself. <b>Press and hold</b>…

'Crolla'
'Collapse'

Bum, una <b>supernova</b>! Gli elementi volano nello spazio. Quelli più pesanti, come l’<b>oro</b>, nascono in eventi violentissimi: per esempio quando si scontrano due stelle di neutroni.
Boom, a <b>supernova</b>! The elements fly out into space. The heaviest ones, like <b>gold</b>, are born in very violent events: for example when two neutron stars crash into each other.

La polvere delle vecchie stelle si mescola ad altro gas. <b>Tieni premuto</b> per raccoglierla di nuovo.
The dust of the old stars mixes with other gas. <b>Press and hold</b> to gather it up again.

'Raccogli la polvere'
'Gather the dust'

Ecco il <b>Sole</b> e la <b>Terra</b>, circa 4,6 miliardi di anni fa. Dentro ci sono pezzi di stelle morte molto prima.
Here are the <b>Sun</b> and the <b>Earth</b>, about 4.6 billion years ago. Inside are pieces of stars that died long before.

E poi tocca a te. Ultima domanda: nel tuo corpo c’è tanta acqua, e nell’acqua c’è l’<b>idrogeno</b>. <b>Quando è nato quell’idrogeno?</b>
And then it’s your turn. Last question: there is a lot of water in your body, and in water there is <b>hydrogen</b>. <b>When was that hydrogen born?</b>

'Il giorno che sono nato'
'On my birthday'

'Con i dinosauri'
'With the dinosaurs'

'Dopo il Big Bang'
'After the Big Bang'

Molto, molto prima! <b>Ti ricordi chi è nato per primo?</b>
Much, much earlier! <b>Do you remember who was born first?</b>

Sì! Il tuo idrogeno ha quasi <b>13,8 miliardi di anni</b>. Il carbonio, l’ossigeno e il ferro vengono dalle stelle. Sei fatto di <b>Big Bang e polvere di stelle</b>.
Yes! Your hydrogen is almost <b>13.8 billion years</b> old. The carbon, oxygen and iron come from the stars. You are made of <b>Big Bang and stardust</b>.

'Chi abita nello zoo'
'Who lives in the zoo'

'Che cosa combinano'
'What they get up to'

'La macchina'
'The machine'

'Il rivelatore'
'The detector'

'Come si fa una scoperta'
'How to make a discovery'

'3 pezzi'
'3 pieces'

'1 solo'
'just 1'

'0,5 MeV'
'0.5 MeV'

'Pari!'
'Balanced!'

'Scoperta!'
'Discovery!'

'Il film dell’universo','Dal Big Bang a te'
'The story of the universe','From the Big Bang to you'

`Particella 18: 
`Particle 18: 

Le parole dei fisici
The words physicists use

Come funziona il CERN
How CERN works

È il laboratorio dove i fisici fanno scontrare le particelle per scoprire di che cosa è fatto il mondo.
It’s the laboratory where physicists smash particles together to find out what the world is made of.

Scendi nel tunnel
Go down into the tunnel

'Acceleratore','Una macchina che fa correre le particelle fortissimo dentro un tubo, per poi farle scontrare.'
'Accelerator','A machine that makes particles race very fast inside a pipe, and then makes them collide.'

'Fascio','Tantissime particelle che viaggiano insieme nella stessa direzione, divise in gruppi.'
'Beam','Loads of particles travelling together in the same direction, split into bunches.'

'Collisione','Due particelle si scontrano e la loro energia diventa particelle nuove.'
'Collision','Two particles crash and their energy turns into new particles.'

'Rivelatore','La macchina fotografica gigante che circonda lo scontro. Ogni suo strato vede particelle diverse.'
'Detector','The giant camera around the collision. Each of its layers sees different particles.'

'Superconduttore','Un materiale che, quando è freddissimo, lascia passare l’elettricità senza nessun ostacolo.'
'Superconductor','A material that, when it is extremely cold, lets electricity through with nothing in its way.'

'Vuoto','Un posto senza aria e quasi senza niente. Nel tubo serve perché i protoni non sbattano contro l’aria.'
'Vacuum','A place with no air and almost nothing at all. The pipe needs it so that protons don’t bump into air.'

'Dentro il CERN'
'Inside CERN'

<b>ATLAS</b> è il più grande: 46 metri per 25, come un palazzo di otto piani messo sottoterra. Cerca creature nuove. Nel 2012 ha trovato l’<b>Higgs</b>, insieme a CMS.
<b>ATLAS</b> is the biggest: 46 metres by 25, like an eight-storey building put underground. It looks for new creatures. In 2012 it found the <b>Higgs</b>, together with CMS.

<b>CMS</b> è più piccolo di ATLAS, ma pesa il doppio: <b>14.000 tonnellate</b>. Anche lui ha trovato l’<b>Higgs</b>. Sono in due apposta: così uno controlla l’altro.
<b>CMS</b> is smaller than ATLAS, but weighs twice as much: <b>14,000 tonnes</b>. It found the <b>Higgs</b> too. There are two on purpose: each one checks the other.

<b>ALICE</b> guarda scontri tra nuclei di piombo. Per un istante i quark e i gluoni tornano una <b>zuppa caldissima</b>, come appena dopo il Big Bang.
<b>ALICE</b> watches collisions between lead nuclei. For an instant quarks and gluons become a <b>super hot soup</b> again, like just after the Big Bang.

<b>LHCb</b> studia il quark <b>bottom</b>. Vuole capire perché nel mondo c’è tanta materia e quasi niente [[ant|antimateria]].
<b>LHCb</b> studies the <b>bottom</b> quark. It wants to understand why the world has so much matter and almost no [[ant|antimatter]].

'Tracciatore']
'Tracker']

'Calorimetro giallo'
'Yellow calorimeter'

'Calorimetro arancione'
'Orange calorimeter'

'Camere per muoni']]
'Muon chambers']]

' metri'
' metres'

'Il tubo dei protoni'
'The proton pipe'

'Francia'
'France'

'Svizzera'
'Switzerland'

'Ginevra'
'Geneva'

'99,999999%'
'99.999999%'

'della velocità della luce'
'of the speed of light'

' giri al secondo'
' laps per second'

'La tua stanza'
'Your room'

'Il freezer'
'The freezer'

'Antartide'
'Antarctica'

'Lo spazio'
'Outer space'

'I magneti'
'The magnets'

'−271,3'
'−271.3'

'Vuoto!'
'Vacuum!'

'Tu'
'You'

`${l} metri × ${h}`
`${l} metres × ${h}`

Il <b>CERN</b> è un grande laboratorio vicino a Ginevra, tra Svizzera e Francia. Sopra ci sono prati e case. Il bello è sotto! <b>Tieni premuto</b> per scendere.
<b>CERN</b> is a big laboratory near Geneva, between Switzerland and France. Above there are fields and houses. The best part is below! <b>Press and hold</b> to go down.

'Scendi'
'Go down'

Siamo <b>100 metri sottoterra</b>. Qui c’è un [[acc|acceleratore]]: un tubo dove corrono i protoni. La roccia sopra la testa ferma buona parte delle particelle che piovono dal cielo.
We are <b>100 metres underground</b>. Here is an [[acc|accelerator]]: a pipe where protons race. The rock above our heads stops many of the particles that rain down from the sky.

Il tubo si chiude ad anello. Si chiama <b>LHC</b> ed è l’acceleratore più grande del mondo. <b>Tieni premuto</b> per fare un giro intero.
The pipe closes into a ring. It’s called the <b>LHC</b> and it’s the biggest accelerator in the world. <b>Press and hold</b> to do a full lap.

'Fai il giro'
'Do a lap'

<b>27 chilometri</b>! A piedi ci vogliono più di cinque ore. L’anello passa sotto due nazioni. I quattro punti colorati sono gli <b>esperimenti</b>: lì i protoni si scontrano.
<b>27 kilometres</b>! On foot it takes more than five hours. The ring runs under two countries. The four coloured dots are the <b>experiments</b>: that’s where the protons collide.

Dal <b>Linac4</b>, che è dritto, al <b>Booster</b>.
From <b>Linac4</b>, which is straight, to the <b>Booster</b>.

Ora il <b>PS</b>: è nato nel 1959 e lo usano ancora.
Now the <b>PS</b>: it was born in 1959 and they still use it.

Poi l’<b>SPS</b>, lungo 7 chilometri. Qui nel 1983 hanno scoperto W e Z.
Then the <b>SPS</b>, 7 kilometres long. This is where W and Z were discovered in 1983.

Eccoci nell’<b>LHC</b>! È come cambiare le marce in bicicletta: ogni anello dà più velocità.
Here we are in the <b>LHC</b>! It’s like changing gears on a bike: each ring adds more speed.

Niente corre più veloce della <b>luce</b>. Il protone può solo provare a raggiungerla. <b>Tieni premuto</b> per accelerare!
Nothing goes faster than <b>light</b>. The proton can only try to catch up. <b>Press and hold</b> to speed up!

'Accelera'
'Speed up'

Quasi! In un secondo resta indietro di <b>circa 3 metri</b> appena. A questa velocità fa il giro dell’anello <b>11.245 volte al secondo</b>. La luce però non la raggiunge mai.
So close! In one second it falls only <b>about 3 metres</b> behind. At this speed it goes around the ring <b>11,245 times a second</b>. But it never catches the light.

Per far curvare protoni così veloci servono magneti fortissimi, e funzionano solo al <b>grande freddo</b>. <b>Tieni premuto</b> per raffreddare.
To bend protons this fast you need super strong magnets, and they only work in the <b>deep cold</b>. <b>Press and hold</b> to cool them.

<b>271 gradi sotto zero</b>: più freddo dello spazio tra le stelle! Così l’elettricità corre nei magneti senza nessun ostacolo. Si chiamano [[sup|superconduttori]].
<b>271 degrees below zero</b>: colder than the space between the stars! This way electricity runs through the magnets with nothing in its way. They are called [[sup|superconductors]].

Nel tubo non ci deve essere <b>aria</b>, se no i protoni ci sbattono contro. <b>Tocca le palline azzurre</b> per toglierla tutta.
There must be no <b>air</b> in the pipe, or the protons bump into it. <b>Tap the blue balls</b> to take it all out.

tastiera('Aria '
tastiera('Air '

Pulito! Dentro il tubo c’è il [[vuo|vuoto]]: quasi niente, come sulla Luna. Ora i protoni corrono liberi.
All clean! Inside the pipe there is a [[vuo|vacuum]]: almost nothing, like on the Moon. Now the protons run free.

I protoni viaggiano in gruppi, i [[fas|fasci]]. Uno gira in un senso, uno nell’altro. In ogni gruppo ce ne sono circa <b>100 miliardi</b>! <b>Tieni premuto</b> per farli incontrare.
Protons travel in two [[fas|beams]], split into bunches. One beam goes one way, one goes the other. Each bunch holds about <b>100 billion</b> of them! <b>Press and hold</b> to make them meet.

Le creature nuove spariscono subito. Per vederle serve un [[riv|rivelatore]]: una <b>macchina fotografica gigante</b> a strati, come una cipolla. Guardalo tagliato a fetta. <b>Aggiungi gli strati!</b>
The new creatures vanish right away. To see them you need a [[riv|detector]]: a <b>giant camera</b> in layers, like an onion. Look at it cut into a slice. <b>Add the layers!</b>

'Aggiungi uno strato'
'Add a layer'

Il <b>tracciatore</b> segna la strada, come le impronte sulla neve.
The <b>tracker</b> marks the path, like footprints in the snow.

Lo strato <b>giallo</b> ferma elettroni e fotoni e misura la loro energia.
The <b>yellow</b> layer stops electrons and photons and measures their energy.

Lo strato <b>arancione</b> ferma i protoni e le altre creature fatte di quark.
The <b>orange</b> layer stops protons and the other creatures made of quarks.

Lo strato <b>viola</b> vede chi riesce ad attraversare tutto: i <b>muoni</b>.
The <b>purple</b> layer sees those who get through everything: the <b>muons</b>.

Quel puntino in basso sei <b>tu</b>: il rivelatore più grande è alto 25 metri! Quando nelle missioni vedi questo cerchio colorato, ora sai che cos’è.
That tiny dot at the bottom is <b>you</b>: the biggest detector is 25 metres tall! When you see this coloured circle in the missions, now you know what it is.

Attorno all’anello ci sono <b>quattro grandi esperimenti</b>. Ognuno ha il suo rivelatore. <b>Vai a trovarli tutti!</b>
Around the ring there are <b>four big experiments</b>. Each one has its own detector. <b>Visit them all!</b>

Adesso sai leggere il gioco: l’<b>anello</b> è il tunnel, le <b>scie</b> sono i fasci, il <b>cerchio a strati</b> è il rivelatore. L’ultima cosa: <b>l’LHC ora è spento</b>. Lo stanno potenziando, e dovrebbe ripartire verso la metà del 2030.
Now you can read the game: the <b>ring</b> is the tunnel, the <b>trails</b> are the beams, the <b>layered circle</b> is the detector. One last thing: <b>the LHC is switched off right now</b>. They are making it more powerful, and it should restart around the middle of 2030.

'Visita al CERN','Cento metri sottoterra'
'A visit to CERN','One hundred metres underground'

'Ostacoli':'Via libera!'
'Obstacles':'All clear!'

'Nel gioco: missioni '
'In the game: missions '

'Cento metri sottoterra','Vicino a Ginevra, sotto prati e case, tra Svizzera e Francia.'
'One hundred metres down','Near Geneva, under fields and houses, between Switzerland and France.'

'La rincorsa','I protoni vengono dall’idrogeno e passano da anelli sempre più grandi.'
'The run-up','Protons come from hydrogen and pass through bigger and bigger rings.'

'Quasi come la luce','I protoni arrivano al 99,999999% della velocità della luce.'
'Almost like light','Protons reach 99.999999% of the speed of light.'

'Un tubo senz’aria','Dentro c’è il vuoto: i protoni non devono sbattere contro niente.'
'A pipe with no air','There is a vacuum inside: the protons must not bump into anything.'

'Quattro esperimenti','ATLAS, CMS, ALICE e LHCb: ognuno cerca risposte diverse.'
'Four experiments','ATLAS, CMS, ALICE and LHCb: each one looks for different answers.'

Non sai che cos’è un acceleratore? <a href="#cern">Visita prima il CERN</a>.
Don’t know what an accelerator is? <a href="#cern">Visit CERN first</a>.

'Scontra','Bum! Quasi tutti si mancano, ma qualcuno si scontra. L’energia diventa <b>creature nuove</b>, che schizzano via. Quando tutto va a pieno ritmo succede più di <b>un miliardo di volte al secondo</b>.
'Collide','Boom! Almost all of them miss, but a few collide. The energy turns into <b>new creatures</b> that shoot away. At full speed this happens more than <b>a billion times a second</b>.

'Clic!'
'Click!'

Le pagine dello zoo
The pages of the zoo

Sotto lo zoo ci sono quattro giganti
Under the zoo live four giants

Non sono particelle: sono le <b>forze</b>. Non le vedi mai, ma reggono tutto.
They are not particles: they are the <b>forces</b>. You never see them, but they hold everything up.

Scendi dai giganti
Go down to the giants

Il sentiero delle missioni
The mission trail

<h1 tabindex="-1">Le quattro forze</h1><p>Le particelle sono gli abitanti dello zoo. Le forze sono le regole: decidono chi si attira, chi si respinge e chi si trasforma. Ogni gigante manda in giro un messaggero, il suo bosone.</p>
<h1 tabindex="-1">The four forces</h1><p>Particles are the ones who live in the zoo. Forces are the rules: they decide who attracts, who repels and who transforms. Each giant sends out a messenger, its boson.</p>

Un mondo in piccolo, con il Sole, un bambino e un atomo
A tiny world, with the Sun, a child and an atom

E se un gigante dorme?
What if a giant falls asleep?

Spegni una forza e guarda che cosa succede al mondo.
Switch off a force and see what happens to the world.

aria-label="Spegni una forza"
aria-label="Switch off a force"

<h1 tabindex="-1">Come funziona il CERN</h1><p>È il laboratorio dove i fisici fanno scontrare le particelle per scoprire di che cosa è fatto il mondo.</p>
<h1 tabindex="-1">How CERN works</h1><p>It’s the laboratory where physicists smash particles together to find out what the world is made of.</p>

<h1 tabindex="-1">Come è nato il mondo</h1>
<h1 tabindex="-1">How the world was born</h1>

fo:'Forza forte'
fo:'Strong force'

fo:'Forza elettromagnetica'
fo:'Electromagnetic force'

fo:'Forza debole'
fo:'Weak force'

['Forza forte','La forza che tiene insieme i quark. La portano i gluoni. I fisici la chiamano anche interazione forte.']
['Strong force','The force that holds quarks together. Gluons carry it. Physicists also call it the strong interaction.']

mn:'Il fotone',fa:'Attira le cariche opposte e respinge quelle uguali. Tiene gli elettroni attorno al nucleo e fa la luce.'
mn:'The photon',fa:'It pulls opposite charges together and pushes equal ones apart. It keeps electrons around the nucleus and makes light.'

Sono la corrente, le calamite e la luce: è sempre la stessa forza. Se non cadi attraverso la sedia è merito mio.
I am electricity, magnets and light: it’s always the same force. If you don’t fall through your chair, that’s thanks to me.

chi:'Chi ha carica elettrica'
chi:'Anyone with electric charge'

Lontanissimo, ma più si va lontano e più è debole
Very, very far, but the farther you go the weaker it gets

Copenaghen, 1820. Hans Christian Ørsted accese una corrente vicino a una bussola, e l’ago si mosse.
Copenhagen, 1820. Hans Christian Ørsted switched on a current near a compass, and the needle moved.

n:'Forza forte',br:'Forte'
n:'Strong force',br:'Strong'

mn:'Il gluone',fa:'Incolla i quark dentro i protoni, e tiene stretti protoni e neutroni nel nucleo.'
mn:'The gluon',fa:'It glues quarks inside protons, and holds protons and neutrons tight in the nucleus.'

Sono la più forte di tutte, ma ho le braccia cortissime: appena fuori dal nucleo non mi sente più nessuno.
I am the strongest of all, but my arms are very short: just outside the nucleus nobody feels me any more.

chi:'Quark e gluoni',lon:'Solo dentro il nucleo'
chi:'Quarks and gluons',lon:'Only inside the nucleus'

Osaka, 1935. Hideki Yukawa spiegò che cosa tiene unito il nucleo. Ai quark e ai gluoni si arrivò molto dopo.
Osaka, 1935. Hideki Yukawa explained what holds the nucleus together. Quarks and gluons came much later.

n:'Forza debole',br:'Debole'
n:'Weak force',br:'Weak'

mn:'I bosoni W e Z',fa:'Trasforma una particella in un’altra. Così un neutrone diventa protone, e il Sole può brillare.'
mn:'The W and Z bosons',fa:'It turns one particle into another. That’s how a neutron becomes a proton, and how the Sun can shine.'

Non attiro e non spingo quasi niente. Io trasformo! Agisco di rado, e per questo il Sole dura tanto.
I hardly pull or push anything. I transform! I act rarely, and that’s why the Sun lasts so long.

Tutti i quark e tutti i leptoni, anche i neutrini
All quarks and all leptons, even neutrinos

Ancora meno della forza forte
Even less far than the strong force

Roma, 1934. Enrico Fermi pubblicò la prima teoria di questa forza, partendo dai neutroni che si trasformano.
Rome, 1934. Enrico Fermi published the first theory of this force, starting from neutrons that transform.

n:'Gravità',br:'Gravità'
n:'Gravity',br:'Gravity'

Nessuno lo ha mai trovato
Nobody has ever found it

Attira tutto verso tutto. Tiene te per terra, la Luna attorno alla Terra e la Terra attorno al Sole.
It pulls everything towards everything. It keeps you on the ground, the Moon around the Earth and the Earth around the Sun.

Sono la più debole dei quattro, ma arrivo dappertutto e non smetto mai di tirare. Per questo comando le stelle e i pianeti.
I am the weakest of the four, but I reach everywhere and never stop pulling. That’s why I rule stars and planets.

Tutti, anche la luce
Everyone, even light

1687. Isaac Newton capì che la mela e la Luna cadono per la stessa ragione.
1687. Isaac Newton showed that the apple and the Moon fall for the same reason.

'Accendi la corrente'
'Switch on the current'

'Conosci il gigante'
'Meet the giant'

'Nucleo di elio',m,S*.88
'Helium nucleus',m,S*.88

'Tieni e spingi'
'Hold and push'

+'Protone','p','chi'
+'Proton','p','chi'

+'Neutrone','n','chi'
+'Neutron','n','chi'

'Fino alla Luna'
'As far as the Moon'

'Per tutta la stanza'
'Across the room'

'Solo dentro il nucleo','n'
'Only inside the nucleus','n'

'Antineutrino',S*.8
'Antineutrino',S*.8

scritta(c,'Elettrone',S*.84
scritta(c,'Electron',S*.84

'Protone':'Neutrone',m*.8
'Proton':'Neutron',m*.8

[['p','Protone'],['nn','Neutrone'],['e','Elettrone']]
[['p','Proton'],['nn','Neutron'],['e','Electron']]

L’elettrone non è fatto di quark. <b>Chi ha due up e un down?</b>
The electron is not made of quarks. <b>Who has two ups and one down?</b>

'Entra nel Sole'
'Enter the Sun'

'Tieni e fai scontrare'
'Hold and bump them'

'E poi?'
'And then?'

scritta(c,'Martello'
scritta(c,'Hammer'

scritta(c,'Piuma'
scritta(c,'Feather'

'Il martello','m'
'The hammer','m'

'La piuma','p'
'The feather','p'

'Insieme','i'
'Together','i'

'E la Luna perché non cade?'
'Why doesn’t the Moon fall?'

pulsante('Spara'
pulsante('Fire'

'Il fotone','y'
'The photon','y'

'Il gluone','g'
'The gluon','g'

'Nessuno lo sa'
'Nobody knows'

['Tutte accese','Con le quattro forze al lavoro il Sole brilla, tu stai per terra e gli atomi restano interi.']
['All switched on','With the four forces at work the Sun shines, you stay on the ground and atoms stay whole.']

['Senza gravità','Niente ti tiene per terra: voli via, e con te l’aria e il mare. Il Sole si allarga e si disperde.']
['Without gravity','Nothing keeps you on the ground: you fly away, and so do the air and the sea. The Sun swells and scatters.']

['Senza forza elettromagnetica','Gli elettroni scappano e gli atomi si sfasciano. Niente luce, niente sassi, niente te.']
['Without the electromagnetic force','Electrons run away and atoms fall apart. No light, no stones, no you.']

['Senza forza forte','I nuclei esplodono, e protoni e neutroni si sciolgono in quark. Resta solo l’idrogeno? Nemmeno quello.']
['Without the strong force','Nuclei burst, and protons and neutrons melt into quarks. Not even hydrogen is left.']

['Senza forza debole','Il Sole non riesce più a trasformare protoni in neutroni, e piano piano si spegne.']
['Without the weak force','The Sun can no longer turn protons into neutrons, and little by little it goes out.']

k==='0'?'Tutte accese'
k==='0'?'All on'

<span>Messaggero: $
<span>Messenger: $

'La calamita','Copenaghen, 1820'
'The magnet','Copenhagen, 1820'

'Protoni testardi'
'Stubborn protons'

'Il trasformista','Roma, 1934'
'The shape-shifter','Rome, 1934'

'Il cannone di Newton'
'Newton’s cannon'

'Gigante '+id.slice(1):'Missione '+id.slice(1)
'Giant '+id.slice(1):'Mission '+id.slice(1)

'Occhio curioso'
'Curious eye'

'Naso da scienza'
'Nose for science'

'Mente atomica'
'Atomic mind'

'Cervello quantico'
'Quantum brain'

'Genio delle particelle'
'Particle genius'

'Leggenda dello zoo'
'Legend of the zoo'

n+(n===1?' stella su 3':' stelle su 3'):'da fare'
n+' of 3 stars':'to do'

<span>Il tuo grado</span>
<span>Your rank</span>

'tre stelle, perfetto!'
'three stars, perfect!'

'due stelle! Con meno errori arrivi a tre.'
'two stars! Fewer mistakes will get you three.'

'una stella! Rigioca con meno errori per averne di più.'
'one star! Play again with fewer mistakes to get more.'

'Ogni tappa è un gioco. Meno errori fai, più stelle prendi. Puoi rifarle quando vuoi.'
'Every stop is a game. The fewer mistakes you make, the more stars you get. Play them again whenever you like.'

'Hai finito il sentiero! Ora puoi rigiocare per prendere tutte le stelle.'
'You finished the trail! Now you can play again to get all the stars.'

'Inventa la numero 18'
'Invent number 18'

'Missioni','Segui il sentiero, tappa dopo tappa, e raccogli le stelle.'
'Missions','Follow the trail, stop by stop, and collect the stars.'

'Forze','I quattro giganti che tengono insieme il mondo.'
'Forces','The four giants that hold the world together.'

'Scendi nel tunnel dove si scontrano i protoni.'
'Go down the tunnel where protons collide.'

'Come è nato l’universo, dal primo istante a te.'
'How the universe was born, from the first instant to you.'

'Costruisci','Dai quark agli atomi, fino all’acqua e ai gatti.'
'Build','From quarks to atoms, all the way to water and cats.'

'Parole','Il dizionario dei fisici, con le figure che si muovono.'
'Words','The physicists’ dictionary, with pictures that move.'

'Numero 18','Inventa la particella che nessuno ha ancora trovato.'
'Number 18','Invent the particle nobody has found yet.'

R('Che cosa fa',p.fa)+R('Messaggero',p.mn)+R('Chi la sente',p.chi)+R('Fin dove arriva',p.lon)+R('Scoperta',p.sto)
R('What it does',p.fa)+R('Messenger',p.mn)+R('Who feels it',p.chi)+R('How far it reaches',p.lon)+R('Discovery',p.sto)

${nuova?F?'Svegliato!':'Portala allo zoo':'Chiudi'}
${nuova?F?'It’s awake!':'Take it to the zoo':'Close'}

'La numero 18 tocca a te':pr==='m1'?'Prima missione'
'Number 18 is up to you':pr==='m1'?'First mission'

', gigante da svegliare'
', a giant to wake up'

n:'Forza elettro
n:'Electro

magnetica',br:'Elettromagnetica'
magnetic force',br:'Electromagnetic'

['Leptone','Elettrone, muone, tau e i tre neutrini. Non sentono la forza forte.']
['Lepton','Electron, muon, tau and the three neutrinos. They do not feel the strong force.']

FIRME={e:['Elettrone'
FIRME={e:['Electron'

<span class="ig"></span>Gioca</h2><p>Qui fai tu: provi, sbagli, costruisci e inventi.</p>
<span class="ig"></span>Play</h2><p>Here it’s up to you: try, get it wrong, build and invent.</p>

<span class="is"></span>Scopri</h2><p>Qui guardi e leggi con calma, per capire come funziona il mondo.</p>
<span class="is"></span>Discover</h2><p>Here you look and read at your own pace, to see how the world works.</p>

${IGI}Gioca</span>
${IGI}Play</span>

${ISC}Scopri</span>
${ISC}Discover</span>

Le missioni sono ispirate a scoperte vere: il luogo e l’anno sono quelli giusti. Solo la sfida finale è inventata. Non sai che cos’è un acceleratore? <a href="#cern">Visita prima il CERN</a>.
The missions are inspired by real discoveries: the place and the year are the true ones. Only the final challenge is made up. Don’t know what an accelerator is? <a href="#cern">Visit CERN first</a>.

${tot} stelle su ${TUTTE}${su?`. A ${su[0]} diventi «${su[1]}»`:'. Le hai prese tutte!'}
${tot} of ${TUTTE} stars${su?`. At ${su[0]} you become “${su[1]}”`:'. You have them all!'}

<p class="nota">Vuoi metterti alla prova? I giganti ti aspettano nelle tappe del <a href="#missioni">sentiero</a>.</p>
<p class="nota">Want to test yourself? The giants are waiting for you along the <a href="#missioni">trail</a>.</p>

<dt>Chi la sente</dt>
<dt>Who feels it</dt>

<dt>Fin dove arriva</dt>
<dt>How far it reaches</dt>

<dt>Scoperta</dt>
<dt>Discovery</dt>

'La sfida dei giganti','Sotto il tuo zoo, adesso'
'The giants’ challenge','Under your zoo, right now'

'Gran finale'
'Grand finale'

<b>La forza elettromagnetica</b> pensa a cariche, calamite e luce.
<b>The electromagnetic force</b> looks after charges, magnets and light.

<b>La forza forte</b> tiene stretti i quark e i nuclei.
<b>The strong force</b> holds quarks and nuclei tight.

<b>La forza debole</b> trasforma una particella in un’altra.
<b>The weak force</b> turns one particle into another.

<b>La gravità</b> tira giù le cose e tiene in giro lune e pianeti.
<b>Gravity</b> pulls things down and keeps moons and planets going round.

Il prato non tiene più giù nessuno: <b>volano via tutti!</b>
Nobody stays on the grass any more: <b>they’re all floating away!</b>

La calamita <b>non si attacca più</b> al frigo!
The magnet <b>won’t stick</b> to the fridge any more!

Nel nucleo i protoni si spingono: <b>stanno scappando!</b>
In the nucleus the protons are pushing: <b>they’re getting away!</b>

Questo neutrone è solo: è ora che <b>diventi un protone!</b>
This neutron is all alone: it’s time it <b>became a proton!</b>

La <b>Luna scappa</b> dalla Terra!
The <b>Moon is running away</b> from the Earth!

Si è spenta la <b>luce!</b> Servono fotoni.
The <b>light went out!</b> We need photons.

I tre <b>quark scappano</b> dal protone!
The three <b>quarks are escaping</b> from the proton!

Un quark down vuole <b>diventare un up!</b>
A down quark wants to <b>become an up!</b>

La mela si è staccata dal ramo, ma <b>resta a mezz’aria!</b>
The apple came off the branch, but <b>it’s stuck in mid-air!</b>

L’<b>elettrone scappa</b> dal suo atomo!
The <b>electron is escaping</b> from its atom!

Il <b>nucleo dell’elio</b> si sta aprendo!
The <b>helium nucleus</b> is coming apart!

Nel Sole un protone deve <b>diventare un neutrone!</b>
In the Sun a proton has to <b>become a neutron!</b>

'Comincia'
'Start'

' <b>Chi chiami?</b>'
' <b>Who do you call?</b>'

' di fila!'
' in a row!'

'<b>Preso!</b> '
'<b>Got it!</b> '

'Evviva!'
'Hooray!'

Si chiama… <b>forza debole</b>! Forza + debole: ormai conosci il trucco.
It’s called… the <b>weak force</b>! Weak + force: you know the trick by now.

'Indovinato! ':'Bel nome, ma è molto più facile! '
'You got it! ':'Great name, but it’s much simpler! '

'Ah ah, avanti!'
'Ha ha, next!'

<h2>Il Modello Standard</h2><p>È la tabella dei fisici. A sinistra la materia, in tre generazioni: la seconda e la terza sono copie più pesanti della prima. A destra i bosoni.</p>
<h2>The Standard Model</h2><p>This is the physicists’ table. On the left, matter, in three generations: the second and the third are heavier copies of the first. On the right, the bosons.</p>

'Forza forte',BUFFI.forte
'Strong force',BUFFI.forte

'Forza debole',BUFFI.debole
'Weak force',BUFFI.debole

['Megaforza Galattica','Supercolla Cosmica','Forza Dinosauro','Muscolone Spaziale','Turbo Gorilla','Abbraccio Atomico','Nonna Quantica','Forza Spaccatutto','Capitan Calamaro','Forza Non Mi Stacco','Ultra Mega Super','Forza Spinaci']
['Galactic Megaforce','Cosmic Superglue','Dinosaur Force','Space Muscles','Turbo Gorilla','Atomic Hug','Quantum Grandma','Smash-it-all Force','Captain Squid','Never-let-go Force','Ultra Mega Super','Spinach Force']

['Forza Pigrona','Forza Budino','Forza Uffa','Forza Pisolino','Spaghetto Scotto','Calzino Bucato','Forza Medusa','Cinque Minuti Ancora','Gelato Sciolto','Forza Lumaca','Forza Oggi No','Soffio di Moscerino']
['Lazybones Force','Pudding Force','Meh Force','Nap Force','Soggy Noodle','Holey Sock','Jellyfish Force','Five More Minutes','Melted Ice Cream','Snail Force','Not-Today Force','Gnat’s Sneeze']

'Dentro l’oro','Un anello, oggi','u'
'Inside the gold','A ring, today','u'

'La ricetta dell’atomo','La cucina dell’universo'
'The atom recipe','The kitchen of the universe'

'Tira la molla','Amburgo, 1979'
'Pull the spring','Hamburg, 1979'

'La gara dei muri'
'The wall race'

'Il muro di ferro'
'The iron wall'

'Trova la foto'
'Find the photo'

'Il gomito'
'The elbow'

'Tiro alla fune','CERN, gennaio 1983'
'Tug of war','CERN, January 1983'

'Il memory dei gemelli','CERN, aprile 1983'
'The twins memory game','CERN, April 1983'

'Acqua, fuochino, fuoco'
'Cold, warm, hot!'

'Un mattone alla volta'
'One brick at a time'

'La bilancia'
'The scales'

'Il fiocco di Higgs'
'The Higgs snowflake'

aria-label="Leggi ad alta voce" hidden>Leggi</button>
aria-label="Read aloud" hidden>Read</button>

Ventidue tappe per trovare le 17 particelle elementari e i quattro giganti, le forze: ogni particella è una creatura, ogni missione è una scoperta vera.
Twenty-two stops to find the 17 elementary particles and the four giants, the forces: every particle is a creature, every mission is a real discovery.

<summary>Carta d’identità</summary>
<summary>Identity card</summary>

(/e/.test(m)?'Nel gioco: missioni ':'Nel gioco: missione ')+m
(/a/.test(m)?'In the game: missions ':'In the game: mission ')+m

'4 e 17'
'4 and 17'

'5, 6, 10 e 17'
'5, 6, 10 and 17'

Ognuno è lungo 15 metri, più di un autobus. Nel gioco li accendi tu, nella missione 17.'
Each one is 15 metres long, longer than a bus. In the game you switch them on, in mission 17.'

'Ecco, ora curva! Lungo l’anello ci sono <b>1.232 magneti</b> così, i [[dip|dipoli]].
'There, now it bends! Around the ring there are <b>1,232 magnets</b> like this one, the [[dip|dipoles]].

'Si chiama LHC ed è il più grande del mondo. Nel gioco trovi anche anelli più piccoli.'
'It is called the LHC and it is the biggest in the world. In the game you will find smaller rings too.'

'Più freddo dello spazio'
'Colder than space'

'I magneti lavorano a 271 gradi sotto zero, e così diventano fortissimi.'
'The magnets work at 271 degrees below zero, and that makes them super strong.'

'Macchine fotografiche alte come palazzi, fatte a strati come una cipolla.'
'Cameras as tall as buildings, made in layers like an onion.'

'Sotto lo zoo dorme un <b>gigante</b>. È nelle calamite, nella corrente e nella luce. Svegliamolo!'
'A <b>giant</b> sleeps under the zoo. It lives in magnets, electricity and light. Let’s wake it up!'

'Ha una regola sola. <b>Opposti si attirano</b>, uguali si spingono via.'
'It has just one rule. <b>Opposites attract</b>, and twins push each other away.'

'Voglio provare'
'Let me try'

'L’elettrone è <b>−</b>. Tu hai un <b>+</b> sotto il dito: tocca il prato e portalo sulle stelle!'
'The electron is <b>−</b>. You have a <b>+</b> under your finger: touch the field and lead it to the stars!'

'Ti segue come un cagnolino! Ora però prendi un <b>−</b>. Che cosa succede?'
'It follows you like a puppy! Now take a <b>−</b> instead. What happens?'

'Dammi il meno'
'Give me the minus'

'Scappa! <b>Spingilo da dietro</b> e fallo arrivare sulle stelle.'
'It runs away! <b>Push it from behind</b> and get it to the stars.'

'Opposti si attirano, uguali si respingono. Così ogni elettrone resta <b>vicino al suo nucleo</b>.'
'Opposites attract, twins repel. That is how every electron stays <b>close to its nucleus</b>.'

'E le calamite?'
'What about magnets?'

'Una <b>bussola</b> sente le calamite. E un filo con la corrente? <b>Tieni premuto</b> e guarda l’ago!'
'A <b>compass</b> feels magnets. What about a wire with a current? <b>Hold down</b> and watch the needle!'

'L’ago si gira! La corrente fa da <b>calamita</b>. È lo stesso gigante: la forza <b>elettromagnetica</b>.'
'The needle turns! The current acts like a <b>magnet</b>. It is the same giant: the <b>electromagnetic</b> force.'

'È forte?'
'Is it strong?'

'In giù tira <b>tutta la Terra</b>. In su, una calamita piccola. Chi vince? <b>Abbassa la calamita!</b>'
'The <b>whole Earth</b> pulls down. A small magnet pulls up. Who wins? <b>Lower the magnet!</b>'

'Vince la <b>calamita</b>, contro un pianeta intero! Questo gigante è molto più forte della gravità.'
'The <b>magnet</b> wins, against a whole planet! This giant is much stronger than gravity.'

'Al centro di ogni atomo c’è il <b>nucleo</b>: protoni e neutroni stretti in un abbraccio. Ma chi li abbraccia?'
'At the centre of every atom is the <b>nucleus</b>: protons and neutrons in a tight hug. But who is hugging them?'

'Scopriamolo'
'Let’s find out'

'Due <b>protoni</b>, tutti e due +. Si spingono via! Ma nel nucleo stanno vicinissimi. Come fanno? <b>Tieni premuto</b> e non mollare!'
'Two <b>protons</b>, both +. They push apart! Yet in the nucleus they sit very close. How? <b>Hold down</b> and don’t let go!'

'<b>Clac!</b> Un altro gigante li ha afferrati. È <b>la forza più forte dell’universo!</b> Secondo te, come si chiama?'
'<b>Clack!</b> Another giant has grabbed them. It is <b>the strongest force in the universe!</b> What do you think it is called?'

'Si chiama… <b>forza forte</b>! Forza + forte, tutto qui.'
'It is called… the <b>strong force</b>! Strong + force, that’s all.'

'Da soli però tremano: serve altra colla. <b>Chi aggiungi</b> per tenerli fermi?'
'On their own they still shake: more glue is needed. <b>Who do you add</b> to keep them still?'

'Meglio! Il <b>neutrone</b> porta colla e non spinge nessuno. <b>Ancora uno!</b>'
'Better! The <b>neutron</b> brings glue and pushes nobody. <b>One more!</b>'

'Fermissimo! È il nucleo dell’<b>elio</b>, quello dei palloncini che volano.'
'Rock steady! It is the nucleus of <b>helium</b>, the gas in floating balloons.'

'<b>Boing!</b> Un altro + spinge via tutti. Ci vuole qualcuno <b>senza carica</b>.'
'<b>Boing!</b> Another + pushes everyone away. You need someone with <b>no charge</b>.'

'È la più forte di tutte, eppure non la senti mai. <b>Fin dove arriva</b>, secondo te?'
'It is the strongest of all, yet you never feel it. <b>How far does it reach</b>, do you think?'

'Allora si incollerebbe tutto! <b>Pensa più piccolo.</b>'
'Then everything would stick together! <b>Think smaller.</b>'

'Giusto! È fortissima, ma ha le <b>braccia cortissime</b>.'
'Right! It is super strong, but it has <b>very short arms</b>.'

'Questo è un <b>up</b>, ed è tranquillo. Tocca <b>uno che trema</b>.'
'This is an <b>up</b>, and it is calm. Tap <b>one that is shaking</b>.'

'Questo è un <b>neutrone</b>: un up e due down. Lasciato solo, dopo <b>un quarto d’ora</b> circa gli succede una magia.'
'This is a <b>neutron</b>: one up and two downs. Left alone, after about <b>a quarter of an hour</b>, something magic happens.'

'Che magia?'
'What magic?'

'Uno dei due <b>down</b> trema: sta per cambiare! <b>Toccalo!</b>'
'One of the two <b>downs</b> is shaking: it is about to change! <b>Tap it!</b>'

'Puf! Il down è diventato un <b>up</b>. È uscito un <b>W</b>, e poi un elettrone e un antineutrino.'
'Poof! The down has become an <b>up</b>. Out came a <b>W</b>, then an electron and an antineutrino.'

'Ora ci sono <b>due up e un down</b>. Ti ricordi la ricetta? <b>Chi è diventato?</b>'
'Now there are <b>two ups and one down</b>. Remember the recipe? <b>Who has it become?</b>'

'Il neutrone ha <b>due down</b>. Qui ce n’è uno solo: <b>chi è?</b>'
'The neutron has <b>two downs</b>. Here there is only one: <b>who is it?</b>'

'Un <b>protone</b>! Lo ha trasformato un gigante molto più debole di quello forte. Secondo te, <b>come si chiama?</b>'
'A <b>proton</b>! It was changed by a giant much weaker than the strong one. What do you think <b>it is called?</b>'

'È l’unica che trasforma un quark in un altro. E senza di lei <b>niente Sole</b>!'
'It is the only one that turns one quark into another. And without it, <b>no Sun</b>!'

'Qui i protoni si scontrano e <b>rimbalzano</b>. <b>Tieni premuto</b> e aspetta il trasformista!'
'Here protons crash and <b>bounce off</b>. <b>Hold down</b> and wait for the shape-shifter!'

'Eccolo! Un protone è diventato <b>neutrone</b>, e ora stanno attaccati.'
'There it is! One proton has become a <b>neutron</b>, and now they stick together.'

'Così si accende il <b>Sole</b>! Succede di rado: un protone aspetta in media <b>miliardi di anni</b>.'
'That is how the <b>Sun</b> lights up! It is rare: on average a proton waits <b>billions of years</b>.'

'<b>Troppo piano:</b> la palla ricade. Aspetta il <b>verde</b>.'
'<b>Too slow:</b> the ball falls back. Wait for the <b>green</b>.'

'<b>Troppo forte:</b> la palla scappa via. Aspetta il <b>verde</b>.'
'<b>Too fast:</b> the ball flies away. Wait for the <b>green</b>.'

'Siamo sulla <b>Luna</b>, senz’aria. Un astronauta lascia cadere un martello e una piuma. <b>Chi arriva prima?</b>'
'We are on the <b>Moon</b>, with no air. An astronaut drops a hammer and a feather. <b>Which lands first?</b>'

'Lo provò davvero David Scott, nel 1971. Da noi la piuma è lenta solo perché la frena l’aria.'
'David Scott really tried it, in 1971. Down here the feather is slow only because air holds it back.'

'Proprio così, <b>insieme</b>! '
'That’s right, <b>together</b>! '

'Newton immaginò un cannone su una montagna altissima. <b>Premi «Spara» quando la freccia è nel verde!</b>'
'Newton imagined a cannon on a very tall mountain. <b>Press “Fire” when the arrow is in the green!</b>'

'<b>In orbita!</b> La palla cade, ma la Terra è rotonda e le scappa da sotto: <b>la manca sempre</b>.'
'<b>In orbit!</b> The ball falls, but the Earth is round and curves away below it: <b>it always misses</b>.'

'La <b>Luna</b> fa proprio così! Il gigante è la <b>gravità</b>. Ma chi è il suo messaggero?'
'That is just what the <b>Moon</b> does! The giant is <b>gravity</b>. But who is its messenger?'

'Il fotone lavora già per la forza elettromagnetica. <b>Allora chi?</b>'
'The photon already works for the electromagnetic force. <b>Who, then?</b>'

'Il gluone lavora già per la forza forte. <b>Allora chi?</b>'
'The gluon already works for the strong force. <b>Who, then?</b>'

'Esatto: <b>è ancora un mistero</b>! Ha già un nome, gravitone, ma nessuno l’ha mai trovato.'
'Exactly: <b>it is still a mystery</b>! It already has a name, graviton, but nobody has ever found it.'

'Di che cosa è fatto un anello d’oro? <b>Tieni premuto</b> ed entra!'
'What is a gold ring made of? <b>Hold down</b> and go inside!'

'Ancora oro liscio. Continua!'
'Still smooth gold. Keep going!'

'Ecco gli <b>atomi</b>: palline tutte uguali.'
'Here are the <b>atoms</b>: little balls, all the same.'

'Dentro un atomo c’è tanto vuoto. I puntini che girano sono <b>elettroni</b>.'
'Inside an atom there is lots of empty space. The whirling dots are <b>electrons</b>.'

'In mezzo c’è il <b>nucleo</b>: protoni arancioni e neutroni lilla.'
'In the middle is the <b>nucleus</b>: orange protons and lilac neutrons.'

'Dentro un protone ci sono tre creature: i [[qua|quark]]!'
'Inside a proton there are three creatures: the [[qua|quarks]]!'

'Con due soli quark si cucina il cuore di ogni atomo. <b>Up</b> ha la punta in su, <b>down</b> in giù.'
'With just two quarks you can cook the heart of every atom. <b>Up</b> points up, <b>down</b> points down.'

'La ricetta del <b>protone</b>: due up e un down. Muovi la <b>pentola</b> e prendili al volo!'
'The <b>proton</b> recipe: two ups and one down. Move the <b>pot</b> and catch them as they fall!'

'Cucina!'
'Cook!'

'Di up ne hai abbastanza. Ti serve un <b>down</b>, punta in giù!'
'You have enough ups. You need a <b>down</b>, pointing down!'

'Di down ne hai abbastanza. Ti serve un <b>up</b>, punta in su!'
'You have enough downs. You need an <b>up</b>, pointing up!'

'Un <b>protone</b>! I fisici dicono che ha carica +1.'
'A <b>proton</b>! Physicists say it has charge +1.'

'Un <b>neutrone</b>! Lui ha carica zero.'
'A <b>neutron</b>! This one has zero charge.'

'Serve la ricetta in alto: <b>due up e un down</b>.'
'Follow the recipe at the top: <b>two ups and one down</b>.'

'Ora il <b>neutrone</b>. La ricetta cambia: <b>due down e un up</b>.'
'Now the <b>neutron</b>. The recipe changes: <b>two downs and one up</b>.'

'E poi?':'Il prossimo piatto'
'And then?':'The next dish'

'Protoni, neutroni ed elettroni: con questi si fanno <b>tutti i 118 elementi</b>, dall’oro all’ossigeno.'
'Protons, neutrons and electrons: they make <b>all 118 elements</b>, from gold to oxygen.'

'Conosci down'
'Meet down'

'Dentro un tubo di vetro quasi vuoto corre un <b>raggio misterioso</b>. Di che cosa è fatto?'
'A <b>mystery ray</b> runs inside an almost empty glass tube. What is it made of?'

'Thomson mette due piastre, una <b>+</b> e una <b>−</b>. Magia: il raggio <b>si piega</b>!'
'Thomson adds two plates, one <b>+</b> and one <b>−</b>. Magic: the ray <b>bends</b>!'

'Fammi provare'
'Let me have a go'

'Un’altra stella!'
'Another star!'

'<b>Trascina il dito su e giù:</b> porta il raggio sulla stella.'
'<b>Drag your finger up and down:</b> bring the ray to the star.'

'Il raggio corre sempre verso il <b>+</b>. Gli opposti si attirano: allora il raggio che segno ha?'
'The ray always runs towards the <b>+</b>. Opposites attract: so what sign does the ray have?'

'Due + si respingono: scapperebbe via. <b>Allora che segno ha?</b>'
'Two + signs repel: it would run away. <b>So what sign does it have?</b>'

'Giusto, <b>meno</b>! Guarda chi c’è nel raggio: tantissimi <b>elettroni</b>.'
'Right, <b>minus</b>! Look who is in the ray: lots and lots of <b>electrons</b>.'

'Quanto sono piccoli?'
'How small are they?'

'Ci vogliono circa <b>1.836 elettroni</b> per pesare come un solo protone!'
'It takes about <b>1,836 electrons</b> to weigh as much as a single proton!'

'L’elettrone ha un gemello al contrario: il <b>positrone</b>. Uno è −, l’altro è +. È [[ant|antimateria]]!'
'The electron has an opposite twin: the <b>positron</b>. One is −, the other is +. It is [[ant|antimatter]]!'

'Elettrone −'
'Electron −'

'Positrone +'
'Positron +'

'Vogliamo farli scontrare fortissimo. Come sull’altalena: <b>una spinta al momento giusto</b>, e vai più veloce.'
'We want them to crash super hard. Like on a swing: <b>one push at the right moment</b>, and you go faster.'

'Al volante'
'Take the wheel'

'Girano in un [[acc|anello]] e in alto c’è la spinta. <b>Premi quando vedi «Ora!»</b>'
'They race round a [[acc|ring]] and the push is at the top. <b>Press when you see “Now!”</b>'

'Corrono fortissimo. Guarda al rallentatore…'
'They are super fast. Watch in slow motion…'

'Spariti! Sono diventati luce: <b>due fotoni</b>. I fisici dicono che si sono [[ann|annichilati]].'
'Gone! They have turned into light: <b>two photons</b>. Physicists say they have [[ann|annihilated]].'

'<b>Crac!</b> L’energia della molla è diventata due quark nuovi. Un quark <b>non resta mai solo</b>!'
'<b>Crack!</b> The spring’s energy has become two new quarks. A quark is <b>never left alone</b>!'

'E se tiri fortissimo?'
'What if you pull super hard?'

'Tre quark, legati da molle. <b>Tieni premuto «Tira»</b> e prova a portarne via uno!'
'Three quarks, tied with springs. <b>Hold down “Pull”</b> and try to take one away!'

'Se un quark scappa velocissimo, la molla si rompe <b>tante volte</b>. Nasce uno spruzzo di particelle!'
'If a quark shoots off super fast, the spring breaks <b>many times</b>. Out comes a spray of particles!'

'Visto dal rivelatore lo spruzzo si chiama [[jet|getto]]. Due quark che scappano fanno <b>due getti</b>.'
'In the detector the spray is called a [[jet|jet]]. Two quarks shooting off make <b>two jets</b>.'

'Qui è vuoto. Tocca <b>uno spruzzo</b> di righe.'
'It’s empty here. Tap <b>a spray</b> of lines.'

'Quanti spruzzi ci sono adesso? <b>Toccali tutti!</b>'
'How many sprays are there now? <b>Tap them all!</b>'

'<b>Tocca ogni spruzzo</b> di righe. Quanti ne trovi?'
'<b>Tap every spray</b> of lines. How many can you find?'

'<b>Due getti:</b> un quark e un antiquark. Succede quasi sempre così.'
'<b>Two jets:</b> a quark and an antiquark. That is what happens almost every time.'

'<b>Tre getti?!</b> C’è un intruso, e di solito è il più debole. <b>Tocca la colonna più corta.</b>'
'<b>Three jets?!</b> There is an intruder, and it is usually the weakest. <b>Tap the shortest column.</b>'

'Di nuovo tre! <b>Tocca la colonna più corta.</b>'
'Three again! <b>Tap the shortest column.</b>'

'Eccolo: il <b>gluone</b>! È la molla di prima, la colla dei quark.'
'There it is: the <b>gluon</b>! It is the spring from before, the quarks’ glue.'

'Preso! I tre getti furono la <b>prima prova diretta</b> che il gluone esiste.'
'Got it! The three jets were the <b>first direct proof</b> that the gluon exists.'

'Le particelle sono troppo piccole per vederle. Ma lasciano <b>impronte</b>, come un gatto sulla neve!'
'Particles are too small to see. But they leave <b>footprints</b>, like a cat in the snow!'

'Il [[riv|rivelatore]] è fatto di <b>muri colorati</b>. Ognuno ferma creature diverse.'
'The [[riv|detector]] is made of <b>coloured walls</b>. Each one stops different creatures.'

'Facciamo una gara!'
'Let’s have a race!'

'Chi arriverà <b>più lontano</b>? Scommetti su uno!'
'Who will get <b>the furthest</b>? Pick your champion!'

'Hai vinto! '
'You win! '

'Il <b>muone</b> attraversa tutto. Elettrone e fotone si fermano nel <b>giallo</b>, il protone nell’<b>arancione</b>.'
'The <b>muon</b> goes through everything. Electron and photon stop in the <b>yellow</b>, the proton in the <b>orange</b>.'

'Primo!'
'First!'

'Ora indovina'
'Now guess'

'Chi c’è sotto il lenzuolo? Guarda <b>dove si ferma</b>.'
'Who is under the sheet? Watch <b>where it stops</b>.'

'Lascia le impronte e si ferma nel <b>giallo</b>.'
'It leaves footprints and stops in the <b>yellow</b>.'

'<b>Niente impronte</b>, e si ferma nel <b>giallo</b>.'
'<b>No footprints</b>, and it stops in the <b>yellow</b>.'

'Lascia le impronte e si ferma nell’<b>arancione</b>.'
'It leaves footprints and stops in the <b>orange</b>.'

'Attraversa tutto, <b>fino al viola</b>.'
'It goes through everything, <b>all the way to the purple</b>.'

'Niente impronte, e si è fermato nel giallo. <b>Chi è?</b>'
'No footprints, and it stopped in the yellow. <b>Who is it?</b>'

'È arrivato fino al viola! <b>Chi è?</b>'
'It made it to the purple! <b>Who is it?</b>'

'Ha lasciato le impronte e si è fermato nel giallo. <b>Chi è?</b>'
'It left footprints and stopped in the yellow. <b>Who is it?</b>'

'Si è fermato nell’arancione. <b>Chi è?</b>'
'It stopped in the orange. <b>Who is it?</b>'

'Rivediamolo'
'Watch it again'

'Il prossimo':'Fatto'
'Next one':'Done'

'Il prossimo'
'Next one'

'I muoni piovono dal cielo: uno attraversa la tua mano <b>circa ogni secondo</b>. E non senti niente!'
'Muons rain from the sky: one goes through your hand <b>about every second</b>. And you feel nothing!'

'Conosci il muone'
'Meet the muon'

'Un aereo lontano non si vede, ma <b>la scia sì</b>! Anche le particelle fanno la scia, in una [[neb|scatola di vapore]].'
'You can’t see a faraway plane, but <b>you can see its trail</b>! Particles leave trails too, in a [[neb|box of vapour]].'

'Chi non ha carica però <b>non lascia scia</b>. Se si rompe in due, spuntano due scie dal nulla: una <b>V</b>!'
'Particles with no charge <b>leave no trail</b>. If one breaks in two, two trails pop up from nowhere: a <b>V</b>!'

'Cerca la V'
'Find the V'

'Qui no. Le righe lunghe non contano: cerca dove <b>due scie nascono insieme</b>.'
'Not here. The long lines don’t count: look where <b>two trails start together</b>.'

'Ora ci sono anche scie normali. <b>Dov’è la punta della V?</b>'
'Now there are ordinary trails too. <b>Where is the tip of the V?</b>'

'<b>Tocca la punta della V</b>, dove nascono le due scie.'
'<b>Tap the tip of the V</b>, where the two trails start.'

'<b>Trovata!</b> Arrivava un invisibile, e lì si è rotto in due.'
'<b>Found it!</b> Something invisible was coming, and there it broke in two.'

'Ancora! Una scia curva in su e l’altra in giù: hanno <b>cariche opposte</b>.'
'Again! One trail bends up and the other down: they have <b>opposite charges</b>.'

'Tre su tre! Vive un attimo, ma <b>molto più del previsto</b>.'
'Three out of three! It lives for an instant, but <b>much longer than expected</b>.'

'Un’altra foto':'Ma chi era?'
'Another photo':'But who was it?'

'«Che <b>strana</b>!» dissero i fisici. Dentro si nascondeva un quark nuovo. Indovina il nome: <b>strange</b>!'
'“How <b>strange</b>!” said the physicists. A new quark was hiding inside. Guess its name: <b>strange</b>!'

'Strano!'
'Weird!'

'Ecco un <b>fantasma</b> vero: il neutrino. Attraversa i muri, la Terra e anche te. Non lo ferma quasi niente!'
'Here is a real <b>ghost</b>: the neutrino. It goes through walls, the Earth and even you. Almost nothing stops it!'

'Ogni tanto, per caso, <b>urta un protone</b>. Allora si vedono <b>due lampi</b>: prima giallo, poi azzurro.'
'Now and then, by chance, it <b>hits a proton</b>. Then you see <b>two flashes</b>: first yellow, then blue.'

'Guarda la vasca'
'Watch the tank'

'Qui il lampo è <b>uno solo</b>. Cerca dove fa giallo e poi azzurro.'
'There is <b>only one</b> flash here. Look for yellow and then blue.'

'Più lampi! <b>Dove sono doppi?</b>'
'More flashes! <b>Where are the double ones?</b>'

'<b>Tocca il punto con due lampi:</b> prima giallo, poi azzurro.'
'<b>Tap the spot with two flashes:</b> first yellow, then blue.'

'<b>Preso un fantasma!</b> Nell’urto sono nati un <b>neutrone</b> e un <b>positrone</b>.'
'<b>You caught a ghost!</b> The crash made a <b>neutron</b> and a <b>positron</b>.'

'Un altro! Il lampo giallo è del positrone, quello azzurro del neutrone.'
'Another one! The yellow flash comes from the positron, the blue one from the neutron.'

'Tre su tre! Nell’esperimento vero ne vedevano solo <b>circa tre all’ora</b>.'
'Three out of three! In the real experiment they saw only <b>about three an hour</b>.'

'Dall’acceleratore esce una folla: elettroni, protoni, muoni… e in mezzo i <b>fantasmi</b>.'
'A crowd pours out of the accelerator: electrons, protons, muons… and <b>ghosts</b> among them.'

'Vogliamo studiare <b>solo i fantasmi</b>. Loro attraversano tutto, gli altri no. Idea: un muro!'
'We want to study <b>only the ghosts</b>. They go through everything, the others don’t. Idea: a wall!'

'Costruisci il muro'
'Build the wall'

'Se a destra arriva qualcuno che non è un fantasma, suona l’allarme rosso. <b>Aggiungi ferro!</b>'
'If anyone who isn’t a ghost reaches the right side, the red alarm goes off. <b>Add iron!</b>'

'Aggiungi ferro'
'Add iron'

'Gli <b>elettroni</b> sono fermi! Protoni e muoni passano ancora.'
'The <b>electrons</b> are stopped! Protons and muons still get through.'

'Fermi anche i <b>protoni</b>! Restano i muoni, che sono tosti.'
'The <b>protons</b> are stopped too! Only the muons are left, and they are tough.'

'Fermi tutti! Passano <b>solo i fantasmi</b>.'
'All stopped! <b>Only the ghosts</b> get through.'

'Ancora ferro!'
'More iron!'

'Quello vero era spesso <b>13 metri</b>, fatto con le corazze di vecchie navi da guerra. Dietro si aspettano le <b>scintille</b>.'
'The real one was <b>13 metres</b> thick, made from the armour of old warships. Behind it, you wait for <b>sparks</b>.'

'Spegni la luce'
'Lights off'

'Ogni tanto un fantasma urta e nasce una fila di scintille. <b>Toccala prima che sparisca!</b>'
'Now and then a ghost hits something and makes a row of sparks. <b>Tap it before it fades!</b>'

'Prendi la scintilla'
'Catch the spark'

'Sempre <b>muoni</b>, mai elettroni! Allora questo fantasma non è quello di prima: i fantasmi sono di <b>tipi diversi</b>.'
'Always <b>muons</b>, never electrons! So this is not the same ghost as before: there are <b>different kinds</b> of ghost.'

'Conosci il secondo'
'Meet the second one'

`Qui ci sono <b>${conta(F[j][0])}</b>.
`Here you have <b>${conta(F[j][0])}</b>.

'Foto '+
'Photo '+

'Altre foto':'Avanti'
'More photos':'Next'

'Il tau si rompe subito in pezzi più piccoli. Per trovarlo si cercano <b>i pezzi</b> nelle foto.'
'The tau breaks into smaller pieces at once. To find it, you look for <b>the pieces</b> in the photos.'

'Questa è una foto vista di fronte. Una <b>riga corta</b> con la macchia arancione è un <b>elettrone</b>.'
'This is a photo seen from the front. A <b>short line</b> with an orange spot is an <b>electron</b>.'

'Una <b>riga lunga</b>, che arriva fino al viola, è un <b>muone</b>.'
'A <b>long line</b>, reaching all the way to the purple, is a <b>muon</b>.'

'Ho capito'
'Got it'

'Trova la foto con <b>una riga corta e una lunga</b>.'
'Find the photo with <b>one short line and one long line</b>.'

'Eccola! Un elettrone e un muone, e nient’altro.'
'There it is! An electron and a muon, and nothing else.'

'Presa! Al CERN un computer sceglie così le foto da salvare: è il [[tri|trigger]].'
'Got it! At CERN a computer picks the photos to save just like this: it is the [[tri|trigger]].'

'Tre su tre! Che occhio.'
'Three out of three! Sharp eyes.'

'Sai chi c’era dietro? <b>Due tau!</b> Uno è diventato un elettrone, l’altro un muone.'
'Guess who was behind it? <b>Two taus!</b> One became an electron, the other a muon.'

'Il terzo fantasma è il più difficile. Se urta qualcosa, si trasforma in un <b>tau</b>.'
'The third ghost is the hardest. If it hits something, it turns into a <b>tau</b>.'

'Il tau corre <b>circa un millimetro</b>, poi si rompe. Così la sua riga fa un <b>gomito</b>!'
'The tau runs for <b>about a millimetre</b>, then breaks. So its line has an <b>elbow</b>!'

'Dammi la lente'
'Give me the lens'

'Qui le righe vanno dritte. Cerca quella che <b>si piega</b>.'
'The lines are straight here. Look for the one that <b>bends</b>.'

'Più righe, un solo gomito. <b>Portaci sopra la lente.</b>'
'More lines, only one elbow. <b>Put the lens over it.</b>'

'È buio: serve la lente. <b>Trascinala</b> e cerca la riga che si piega di colpo.'
'It’s dark: you need the lens. <b>Drag it</b> and look for the line that bends sharply.'

'Guarda qui'
'Look here'

'<b>Trovato!</b> In quel punto il tau si è rotto.'
'<b>Found it!</b> That is where the tau broke.'

'Un altro! La riga cambia strada all’improvviso.'
'Another one! The line suddenly changes direction.'

'Tre su tre! Nei primi dati veri, nel 2000, ne trovarono <b>solo quattro</b>.'
'Three out of three! In the first real data, in 2000, they found <b>only four</b>.'

'La prossima lastra':'Conosci il terzo'
'The next plate':'Meet the third one'

'Il <b>W</b> è pesante e dura un attimo. Poi si rompe: un <b>elettrone</b> da una parte, un <b>fantasma</b> dall’altra.'
'The <b>W</b> is heavy and lasts an instant. Then it breaks: an <b>electron</b> on one side, a <b>ghost</b> on the other.'

'È come un <b>tiro alla fune</b> finito pari. Se l’anello resta fermo ma di là non vedi nessuno… c’è qualcuno di invisibile!'
'It is like a <b>tug of war</b> that ends in a draw. The ring is still, but one side looks empty… someone invisible is there!'

'Trova chi manca'
'Find who’s missing'

'L’anello va storto. Metti il fantasma <b>dalla parte opposta</b>.'
'The ring is off centre. Put the ghost <b>on the opposite side</b>.'

'L’elettrone tira e l’anello scappa verso di lui. <b>Metti il fantasma</b> dall’altra parte!'
'The electron pulls and the ring slides towards it. <b>Put the ghost</b> on the other side!'

'Ora tira un muone. <b>Dov’è il suo fantasma?</b>'
'Now a muon is pulling. <b>Where is its ghost?</b>'

'Tirano in due! <b>Dove si mette</b> il fantasma per tenere l’anello al centro?'
'Two of them are pulling! <b>Where does the ghost go</b> to keep the ring in the centre?'

'Mettilo qui'
'Put it here'

'<b>Pari!</b> Non lo vedi, ma sai che c’è.'
'<b>It’s a draw!</b> You can’t see it, but you know it’s there.'

'<b>Pari!</b> Ogni creatura ha il suo fantasma.'
'<b>It’s a draw!</b> Every creature has its own ghost.'

'<b>Pari!</b> I fisici la chiamano [[mis|energia mancante]]. Così nel 1983 trovarono il W.'
'<b>It’s a draw!</b> Physicists call it [[mis|missing energy]]. That is how they found the W in 1983.'

'Un altro W':'Conosci il W'
'Another W':'Meet the W'

'Lo <b>Z</b> ha carica zero. Quando si rompe, i pezzi devono ancora fare <b>zero</b>: un + e un −.'
'The <b>Z</b> has zero charge. When it breaks, the pieces must still make <b>zero</b>: one + and one −.'

'Perciò nascono sempre <b>gemelli</b>: una particella e la sua [[ant|antiparticella]]. Stessa forma, colore diverso.'
'So the pieces are always <b>twins</b>: a particle and its [[ant|antiparticle]]. Same shape, different colour.'

'Gioca a memory'
'Play memory'

'<b>Gemelli!</b> Uno più, uno meno: fa zero.'
'<b>Twins!</b> One plus, one minus: that makes zero.'

'Un’altra coppia! Stessa forma, colore opposto.'
'Another pair! Same shape, opposite colour.'

'Tutti accoppiati!'
'All paired up!'

'Guarda bene dove sono…'
'Look carefully where they are…'

'<b>Gira due carte</b> e trova i gemelli.'
'<b>Flip two cards</b> and find the twins.'

'Gira la carta'
'Flip the card'

'Nel 1983, al CERN, il primo Z visto da UA1 si era rotto proprio in un <b>elettrone e un positrone</b>.'
'In 1983, at CERN, the first Z seen by UA1 had broken into exactly that: an <b>electron and a positron</b>.'

'Conosci lo Z'
'Meet the Z'

'Stanford, 1974. Elettroni e positroni girano in un anello, e una <b>manopola</b> cambia la loro energia.'
'Stanford, 1974. Electrons and positrons race round a ring, and a <b>dial</b> changes their energy.'

'Con l’energia sbagliata non succede quasi niente. Con quella <b>giusta</b>… esplode una festa!'
'With the wrong energy almost nothing happens. With the <b>right</b> one… it’s party time!'

'Alla manopola'
'To the dial'

'<b>Acqua!</b> Non succede quasi niente.'
'<b>Cold!</b> Almost nothing is happening.'

'<b>Acqua acqua…</b> ma qualcosa si muove.'
'<b>Still cold…</b> but something is stirring.'

'<b>Fuochino!</b> Ci sei vicino.'
'<b>Warm!</b> You’re close.'

'<b>Fuoco!</b> Fermo lì!'
'<b>Hot!</b> Stop right there!'

'Acqua','Acqua','Fuochino','Fuoco!'
'Cold','Cold','Warm','Hot!'

'Energia, in GeV'
'Energy, in GeV'

'Dieci giorni dopo ne trovarono un’altra. <b>Cercala!</b>'
'Ten days later they found another one. <b>Look for it!</b>'

'<b>Trascina il pallino viola</b> e cerca l’energia giusta. Come a «acqua, fuochino»!'
'<b>Drag the purple dot</b> and look for the right energy. Just like playing “hot and cold”!'

'Trovata anche lei! Sono due coppie di <b>charm</b> e anticharm, una più agitata dell’altra.'
'Found that one too! They are two pairs of <b>charm</b> and anticharm, one more jittery than the other.'

'<b>Fuoco!</b> A 3,1 è nata una coppia: un quark nuovo, il <b>charm</b>, con il suo antigemello.'
'<b>Hot!</b> At 3.1 a pair is born: a new quark, <b>charm</b>, with its antitwin.'

'Che giornata!':'Ce n’è un’altra?'
'What a day!':'Is there another one?'

'L’11 novembre 1974 <b>due laboratori</b> lontani lo annunciarono insieme. Ognuno gli aveva dato un nome: oggi si chiama J/ψ.'
'On 11 November 1974 <b>two labs</b> far apart announced it together. Each had given it a name: today it is called J/ψ.'

'Conosci charm'
'Meet charm'

'Una creatura sconosciuta si rompe in <b>due muoni</b>. Dai pezzi si calcola <b>quanto pesava</b>.'
'An unknown creature breaks into <b>two muons</b>. From the pieces you can work out <b>how heavy it was</b>.'

'Pesava 9'
'It weighed 9'

'Ogni volta si mette un <b>mattone</b> sopra quel numero. Se una torre cresce più delle altre, lì c’è qualcuno!'
'Each time you put a <b>brick</b> above that number. If one tower grows taller than the others, someone is there!'

'Costruisci']
'Build']

`Il mattone dice <b>${Q[i]}</b>. Cerca la colonna ${Q[i]}.`
`The brick says <b>${Q[i]}</b>. Find column ${Q[i]}.`

'Leggi il numero sul mattone rosso e <b>tocca la sua colonna</b>.'
'Read the number on the red brick and <b>tap its column</b>.'

'Colonna '+
'Column '+

'La torre del <b>9</b> è la più alta! Ma con sette mattoni potrebbe essere un caso.'
'The <b>9</b> tower is the tallest! But with seven bricks it could be just luck.'

'Servono più scontri'
'We need more collisions'

'Accendiamo la macchina veloce. <b>Tieni premuto</b>: quando spunta una montagnola, toccala!'
'Let’s switch on the fast machine. <b>Hold down</b>: when a little hill pops up, tap it!'

'Qui c’è il quark <b>bottom</b>, in coppia con il suo antigemello.'
'This is the <b>bottom</b> quark, paired with its antitwin.'

'Il <b>top</b> è il più pesante di tutti, e il più fragile. Si rompe subito in <b>tre pezzi</b>.'
'The <b>top</b> is the heaviest of all, and the most fragile. It breaks at once into <b>three pieces</b>.'

'Rimetti insieme i pezzi, come un vaso rotto. Ma attento: qui ce ne sono <b>quattro</b>. Uno è un intruso!'
'Put the pieces back together, like a broken vase. But careful: there are <b>four</b> here. One is an intruder!'

'Alla bilancia'
'To the scales'

'Così i pezzi <b>pesano troppo</b>. Non era lui: provane un altro.'
'Now the pieces <b>weigh too much</b>. It wasn’t that one: try another.'

'Così i pezzi <b>pesano poco</b>. Non era lui: provane un altro.'
'Now the pieces <b>weigh too little</b>. It wasn’t that one: try another.'

'Togli '+
'Remove '+

'<b>Pari!</b>'
'<b>Balanced!</b>'

'Altri quattro pezzi. <b>Chi è l’intruso?</b>'
'Four more pieces. <b>Which one is the intruder?</b>'

'A sinistra c’è il top, a destra i pezzi: pesano troppo! <b>Togli l’intruso</b> e la bilancia va in pari.'
'The top is on the left, the pieces on the right: they weigh too much! <b>Remove the intruder</b> to balance the scales.'

'<b>Pari!</b> Tre pezzi giusti e il top è di nuovo intero.'
'<b>Balanced!</b> Three right pieces and the top is whole again.'

'Un altro! Da solo pesa quasi come un <b>atomo d’oro</b>.'
'Another one! On its own it weighs almost as much as a <b>gold atom</b>.'

'Tre su tre! Nel 1995 bastarono <b>poche decine</b> di top per annunciare la scoperta.'
'Three out of three! In 1995 <b>a few dozen</b> tops were enough to announce the discovery.'

'Conosci il top'
'Meet the top'

'Tutto lo spazio è pieno di una <b>neve invisibile</b>: il [[cam|campo di Higgs]]. Chi affonda tanto, <b>pesa tanto</b>.'
'All of space is full of <b>invisible snow</b>: the [[cam|Higgs field]]. Whoever sinks a lot <b>weighs a lot</b>.'

'La luce scivola, il top affonda'
'Light glides, the top sinks'

'Se colpisci la neve fortissimo, salta su un <b>fiocco</b>. Quel fiocco è il <b>bosone di Higgs</b>!'
'If you hit the snow super hard, a <b>snowflake</b> jumps out. That flake is the <b>Higgs boson</b>!'

'Per colpirla così forte serve l’<b>LHC</b>: un anello di 27 chilometri sotto terra.'
'To hit it that hard you need the <b>LHC</b>: a ring 27 kilometres long, underground.'

'Accendi l’LHC'
'Switch on the LHC'

'<b>1. Falli correre.</b> Premi quando vedi «Ora!»'
'<b>1. Get them running.</b> Press when you see “Now!”'

'<b>2. Tienili in pista.</b> Più corrono, più scappano fuori, come su una giostra. <b>Tieni premuto</b> e i [[dip|magneti]] li tirano dentro.'
'<b>2. Keep them on track.</b> Faster means they slip out, like on a merry-go-round. <b>Hold down</b> and the [[dip|magnets]] pull them in.'

'<b>3. Falli scontrare.</b> Premi quando sono uno sopra l’altro!'
'<b>3. Make them crash.</b> Press when they are on top of each other!'

'Il fiocco si scioglie subito. A volte diventa <b>due fotoni</b>: due macchie arancioni, senza righe.'
'The flake melts at once. Sometimes it becomes <b>two photons</b>: two orange spots, with no lines.'

'Cercali'
'Find them'

'<b>4. Cerca gli indizi.</b> Quale foto ha <b>solo due macchie</b>, senza righe?'
'<b>4. Look for clues.</b> Which photo has <b>only two spots</b>, with no lines?'

'Due fotoni! Un mattone per la nostra torre.'
'Two photons! One brick for our tower.'

'Un altro! Ma due fotoni possono nascere anche per caso. Servono tanti scontri.'
'Another one! But two photons can also appear by chance. We need lots of collisions.'

'<b>5. Trova l’Higgs!</b> Tieni premuto. Quando cresce una montagnola, <b>toccala</b>.'
'<b>5. Find the Higgs!</b> Hold down. When a little hill grows, <b>tap it</b>.'

con ventidue giochi diversi
with twenty-two different games

e:['Elettrone','e'
e:['Electron','e'

f:['Fotone','y'
f:['Photon','y'

p:['Protone','p'
p:['Proton','p'

m:['Muone','m'
m:['Muon','m'

'Sorpresa: arrivano <b>insieme</b>! '
'Surprise: they land <b>together</b>! '

'Un anello di 27 chilometri'
'A ring 27 kilometres long'

1fc017a7f104d34841175a71e5d175b24b5d17567945d105e46f411fd55557f001017e0017c2cb77c11b0db26d18f1f9496158c9c19c04e553fb80193a4947034ef1cde1225e0eec06c2a87b91a36c7a6f094cb59f6063593f3f0e6a449bb1b8af174515e80ecc21416d78bf13f64e5f9001bdf3151fc7b87541059af31e175213dfa17532cb9d175bb9d64104764cdc1fd968322
1fcf9f27f1043f8441175abda5d17527135d17562c25d105875c411fd55557f001d24c0017c1e957c1f8f5326d06d235496130750d9c055406bb8152af1a470cf082cde139e93eec1ed44a7b90d884f26f0ced795f6023c9f33f1dc151dbb108ba4345174dbdcc21221648bd17ff2c5fb001917b151fc6f4b54105ca3f1e175d069fa1754f9f9d17500ad641049d7cdc1fd04a322

Da stampare, per la classe
To print, for the classroom

Schede da ritagliare e un poster da appendere in aula o in cameretta. Sono gratis, per insegnanti e genitori.
Cards to cut out and a poster to hang in the classroom or a bedroom. They are free, for teachers and parents.

Versione da colorare, con poco inchiostro
Colouring version, using little ink

Per tenere il file, nella finestra di stampa scegli «Salva come PDF». Se i colori non escono, attiva «Grafica in background».
To keep the file, choose “Save as PDF” in the print window. If the colours are missing, turn on “Background graphics”.

Tre giochi da fare in classe
Three games for the classroom

Cerca i compagni
Find your partners

Ognuno pesca una carta di up o down. Chi trova per primo due compagni giusti per fare un protone?
Everyone draws an up or down card. Who is first to find the two right partners to make a proton?

In fila per massa
Line up by mass

Ogni bambino tiene una scheda. Mettetevi in fila, dalla più leggera alla più pesante.
Each child holds a card. Line up, from the lightest to the heaviest.

<h3>Chi sono?</h3>
<h3>Who am I?</h3>

Uno guarda la sua scheda in segreto. Gli altri fanno domande: «Hai carica? Stai negli atomi?»
One child looks at a card in secret. The others ask questions: “Do you have a charge? Do you live in atoms?”

'Stampa','Schede e poster per la classe o la cameretta.'
'Print','Cards and posters for the classroom or a bedroom.'

Comincia a costruire
Start building

Costruisci ancora
Build again

Continua a costruire
Keep building

Guarda il tuo mondo
See your world

'Un gatto','È caldo, fa le fusa ed è fatto in gran parte di acqua.'
'A cat','It is warm, it purrs and it is mostly made of water.'

'Tu','Più di metà del tuo corpo è acqua.'
'You','More than half of your body is water.'

'Un fiore','Petali, foglie e radici sono pieni di acqua.'
'A flower','Petals, leaves and roots are full of water.'

'Il mare','Tantissima acqua, con un po’ di sale.'
'The sea','Lots and lots of water, with a little salt.'

'Una bibita frizzante','Acqua e bollicine di anidride carbonica.'
'A fizzy drink','Water and bubbles of carbon dioxide.'

'Un castello di sabbia','Granelli di sabbia tenuti vicini da un po’ d’acqua.'
'A sandcastle','Grains of sand held together by a little water.'

'Acqua','Due atomi di idrogeno e uno di ossigeno.'
'Water','Two hydrogen atoms and one oxygen atom.'

'Un granello di sabbia','Un atomo di silicio ogni due di ossigeno.'
'A grain of sand','One silicon atom for every two oxygen atoms.'

'Sale','Un atomo di sodio per ogni atomo di cloro.'
'Salt','One sodium atom for every chlorine atom.'

'Metano','Un atomo di carbonio e quattro di idrogeno.'
'Methane','One carbon atom and four hydrogen atoms.'

'Un atomo di ossigeno','Fuori ci sono gli elettroni, in mezzo c’è il nucleo.'
'An oxygen atom','The electrons are on the outside, the nucleus is in the middle.'

'Un atomo di carbonio','Fuori ci sono gli elettroni, in mezzo c’è il nucleo.'
'A carbon atom','The electrons are on the outside, the nucleus is in the middle.'

'Un atomo di sodio','Fuori ci sono gli elettroni, in mezzo c’è il nucleo.'
'A sodium atom','The electrons are on the outside, the nucleus is in the middle.'

'Il nucleo','Otto protoni e otto neutroni, stretti stretti.'
'The nucleus','Eight protons and eight neutrons, packed tight.'

'Il nucleo','Sei protoni e sei neutroni, stretti stretti.'
'The nucleus','Six protons and six neutrons, packed tight.'

'Il nucleo','Undici protoni e dodici neutroni, stretti stretti.'
'The nucleus','Eleven protons and twelve neutrons, packed tight.'

'Un protone','Due quark up e un down, incollati dai gluoni.'
'A proton','Two up quarks and a down, glued by gluons.'

'Un quark up','Il viaggio finisce qui: per quanto ne sappiamo, dentro non c’è altro.'
'An up quark','The journey ends here: as far as we know, there is nothing else inside.'

Nel tuo mondo ci sono ${n} cose su ${COSE.length}. Toccale e guarda dentro!
Your world has ${n} things out of ${COSE.length}. Tap them and look inside!

Il tuo mondo è ancora vuoto. Comincia dai quark e riempilo!
Your world is still empty. Start with the quarks and fill it up!

`${NOC[k]}: guarda dentro`
`${NOC[k]}: look inside`

`${NOC[k]}, da costruire`
`${NOC[k]}, still to build`

'Guarda dentro'
'Look inside'

tasto('Chiudi','btn alt'
tasto('Close','btn alt'

aria-label="QR del gioco"
aria-label="QR code of the game"

['p','Due quark up e un down, incollati dai gluoni.']
['p','Two up quarks and a down, glued by gluons.']

'Due quark down e un up, incollati dai gluoni.'
'Two down quarks and an up, glued by gluons.'

'Un protone e un elettrone: l’atomo più semplice.'
'A proton and an electron: the simplest atom.'

['aHe','Due protoni, due neutroni e due elettroni.']
['aHe','Two protons, two neutrons and two electrons.']

['acq','Due atomi di idrogeno e uno di ossigeno.']
['acq','Two hydrogen atoms and one oxygen atom.']

Lo zoo delle particelle, di Mario Mele. mariomele.github.io/edu/particelle
The Particle Zoo, by Mario Mele. mariomele.github.io/edu/particelle/en

voceS('Che cosa fa',F.fa)+voceS('Messaggero',F.mn)+voceS('Chi la sente',F.chi)+voceS('Fin dove arriva',F.lon)+voceS('Scoperta',F.sto)
voceS('What it does',F.fa)+voceS('Messenger',F.mn)+voceS('Who feels it',F.chi)+voceS('How far it goes',F.lon)+voceS('Discovery',F.sto)

voceS('Nella materia',p.mat)+voceS('Famiglia',FAM[p.g])+voceS('Generazione',p.ge)+voceS('Forza',p.fo)+voceS('Carica elettrica',p.ca)+voceS('Massa',p.ma)+voceS('Vita media',p.vi)+voceS('Scoperta',p.st)
voceS('In matter',p.mat)+voceS('Family',FAM[p.g])+voceS('Generation',p.ge)+voceS('Force',p.fo)+voceS('Electric charge',p.ca)+voceS('Mass',p.ma)+voceS('Lifetime',p.vi)+voceS('Discovery',p.st)

<span>Disegnala qui</span>
<span>Draw it here</span>

<h3>La particella 18</h3><p class="d">Nessuno l’ha ancora trovata. Inventala tu!</p>
<h3>Particle 18</h3><p class="d">Nobody has found it yet. Invent it yourself!</p>

['Nome','Carica elettrica','Massa','Superpotere','Scoperta da']
['Name','Electric charge','Mass','Superpower','Discovered by']

p.ma.replace('Meno di 1 eV, ma non zero','Meno di 1 eV')
p.ma.replace('Less than 1 eV, but not zero','Less than 1 eV')

<dt>Carica</dt>
<dt>Charge</dt>

<dt>Massa</dt>
<dt>Mass</dt>

<h3>Inventala tu</h3>
<h3>Invent it</h3>

p.n.replace('Bosone di Higgs','Higgs')
p.n.replace('Higgs boson','Higgs')

<h2>Lo zoo delle particelle</h2><p>Tutto quello che tocchi è fatto di queste creature</p>
<h2>The Particle Zoo</h2><p>Everything you touch is made of these creatures</p>

['Prima','Seconda','Terza'].map(t=>`<i>${t} generazione</i>`)
['First','Second','Third'].map(t=>`<i>${t} generation</i>`)

<i>Portano le forze</i><i>Dà la massa</i>
<i>Carry the forces</i><i>Gives mass</i>

<h3>Come si legge</h3>
<h3>How to read it</h3>

'Bosoni':g==='l'?'Leptoni':'Quark'
'Bosons':g==='l'?'Leptons':'Quarks'

Sotto ogni nome c’è la <b>massa</b>.
Under each name is the <b>mass</b>.

<h3>Con tre si fa tutto</h3>
<h3>Three make it all</h3>

Up, down ed elettrone costruiscono <b>ogni atomo</b>: i tuoi, quelli del mare e quelli dei gatti.
Up, down and electron build <b>every atom</b>: yours, the sea’s and the cats’ too.

I quattro giganti che reggono il mondo: le forze
The four giants holding up the world: the forces

ge:'Calamite, corrente e luce',gf:'Incolla i quark e i nuclei',gd:'Trasforma le particelle',gg:'Ti tiene per terra'
ge:'Magnets, electricity and light',gf:'Glues quarks and nuclei',gd:'Transforms particles',gg:'Keeps you on the ground'

<b>Vai a trovarle!</b> Inquadra il codice e gioca gratis.<br>Un progetto di Mario Mele, mariomele.github.io/edu/particelle
<b>Come and meet them!</b> Scan the code and play for free.<br>A project by Mario Mele, mariomele.github.io/edu/particelle/en

'Schede grandi','Due per foglio A4, con tutti i dati. Sono 22: le 17 particelle, le 4 forze e una da inventare.'
'Big cards','Two per A4 sheet, with all the facts. There are 22: the 17 particles, the 4 forces and one to invent.'

'Carte da gioco','Nove per foglio A4, della misura delle carte vere. Con protone, neutrone, due atomi e l’acqua sono 27.'
'Playing cards','Nine per A4 sheet, the size of real cards. With proton, neutron, two atoms and water there are 27.'

Tutte le creature in un colpo d’occhio, con le quattro forze in basso e il codice per giocare.
All the creatures at a glance, with the four forces at the bottom and the code to play.

<span>Formato</span>
<span>Size</span>

['A4','A4, un foglio'],['A3','A3, un foglio'],['4','Grande: 4 fogli A4 da unire']
['A4','A4, one sheet'],['A3','A3, one sheet'],['4','Large: 4 A4 sheets to join']

tasto('Stampa: '
tasto('Print: '

Una frazione di secondo dopo il Big Bang
A split second after the Big Bang

Tre quark fanno un <b>protone</b> o un <b>neutrone</b>. Li tiene insieme la <b>forza forte</b>, con i suoi gluoni.
Three quarks make a <b>proton</b> or a <b>neutron</b>. The <b>strong force</b> holds them together, with its gluons.

Ecco il nucleo dell’<b>elio</b>! I protoni si respingono, ma da vicinissimo la <b>forza forte</b> vince e li incolla.
Here is the <b>helium</b> nucleus! Protons push each other away, but up close the <b>strong force</b> wins and glues them.

'Nei primi minuti'
'In the first minutes'

Nucleo più elettroni: ecco un <b>atomo</b>! Li tiene insieme la <b>forza elettrica</b>: il più attira il meno.
Nucleus plus electrons: that is an <b>atom</b>! The <b>electric force</b> holds them together: plus attracts minus.

Più di 100 milioni di anni dopo
More than 100 million years later

La <b>gravità</b> accende le stelle. Lì dentro tre nuclei di elio fanno il <b>carbonio</b>, e poi nascono ossigeno e ferro.
<b>Gravity</b> lights the stars. Inside, three helium nuclei make <b>carbon</b>, and then come oxygen and iron.

Nello spazio e sulla Terra
In space and on Earth

Atomi che si tengono stretti: sono le <b>molecole</b>. Anche qui lavora la <b>forza elettrica</b>.
Atoms holding on tight: these are <b>molecules</b>. The <b>electric force</b> is at work here too.

Hai già costruito il mondo! 
You have already built the world! 

Il record è <b>${orol(sv.mr)}</b>: riesci a batterlo?
The record is <b>${orol(sv.mr)}</b>: can you beat it?

Rifallo <b>a tempo</b>, oppure scegli una tappa.
Do it again <b>against the clock</b>, or pick a stage.

Contro il tempo
Beat the clock

Fai un nucleo
Make a nucleus

Fai un atomo
Make an atom

Accendi una stella
Light a star

Unisci gli atomi
Join the atoms

Fai la Terra
Make the Earth

Ed ecco <b>tu</b>! Dentro hai acqua, atomi, nuclei e quark: <b>tutto quello che hai costruito</b>.
And here <b>you</b> are! Inside you are water, atoms, nuclei and quarks: <b>everything you built</b>.

 Tempo: <b>
 Time: <b>

Il tuo record: <b>
Your record: <b>

Un <b>protone</b>! Si raffredda: i lampi rallentano. Ora serve un <b>neutrone</b>, un up e due down.
A <b>proton</b>! It is cooling: the flashes slow down. Now make a <b>neutron</b>, one up and two downs.

Un <b>neutrone</b>! Ancora un <b>protone</b>, più veloce!
A <b>neutron</b>! One more <b>proton</b>, faster!

Ci sei quasi: l’ultimo <b>neutrone</b>.
Almost there: the last <b>neutron</b>.

Quattro pezzi pronti!
Four pieces ready!

<b>Zap!</b> Un lampo di calore ha staccato un quark. <b>Schiva i lampi!</b>
<b>Zap!</b> A flash of heat knocked a quark off. <b>Dodge the flashes!</b>

Sei un <b>gluone</b>, la colla dei quark! <b>Muoviti</b> e prendi due up e un down. Schiva i lampi!
You are a <b>gluon</b>, the glue of quarks! <b>Move</b> and catch two ups and a down. Dodge the flashes!

<b>Boing!</b> Due protoni si respingono. <b>Tieni premuto più a lungo</b> e lancia fortissimo!
<b>Boing!</b> Two protons push each other away. <b>Hold for longer</b> and launch really hard!

Un nucleo di <b>elio</b>! Adesso un altro, ma si muove più veloce.
A <b>helium</b> nucleus! Now another one, but it moves faster.

Ora un <b>protone</b>: si respingono! Tieni premuto finché la barra è <b>verde</b>, poi lascia.
Now a <b>proton</b>: they push apart! Hold until the bar is <b>green</b>, then let go.

<b>Incollato!</b> La forza forte ha vinto. Ora un altro <b>neutrone</b>.
<b>Glued!</b> The strong force won. Now another <b>neutron</b>.

scritta(c,'Forza',
scritta(c,'Power',

Il protone cerca amici. <b>Tieni premuto</b> verso di lui per caricare la fionda, poi <b>lascia</b>!
The proton wants friends. <b>Press and hold</b> towards it to load the slingshot, then <b>let go</b>!

tastiera('Lancia',
tastiera('Launch',

Adesso l’elio: gli servono <b>due elettroni</b>.
Now helium: it needs <b>two electrons</b>.

Forza, fai girare il prossimo <b>elettrone</b>!
Come on, spin the next <b>electron</b>!

<b>Idrogeno</b>, l’atomo più semplice! Adesso i lampi gli passano accanto.
<b>Hydrogen</b>, the simplest atom! Now the flashes go right past it.

Un altro! Quasi tutti gli atomi dell’universo sono di <b>idrogeno</b>.
Another! Almost all atoms in the universe are <b>hydrogen</b>.

<b>Elio!</b> Ora la luce è libera di correre.
<b>Helium!</b> Now light is free to run.

Uno è agganciato. <b>Ancora uno!</b>
One is hooked. <b>One more!</b>

<b>Zap!</b> Un lampo lo ha fatto scappare. Continua a girare e <b>schivali</b>!
<b>Zap!</b> A flash scared it off. Keep spinning and <b>dodge them</b>!

`${H} su ${m}`
`${H} of ${m}`

Ora fa più fresco. <b>Fai girare l’elettrone</b> attorno al protone, come su una giostra, finché si aggancia!
It is cooler now. <b>Spin the electron</b> around the proton, like a merry-go-round, until it hooks on!

Buio e gas dappertutto. Ora sei la <b>gravità</b>: <b>tieni premuto</b> e raduna il gas!
Dark, and gas everywhere. Now you are <b>gravity</b>: <b>press and hold</b> to gather the gas!

<b>Carbonio!</b> Per l’ossigeno serve ancora più caldo: <b>stringi di più</b>.
<b>Carbon!</b> Oxygen needs even more heat: <b>squeeze harder</b>.

<b>Ossigeno!</b> Ultimo sforzo: il <b>ferro</b>. Stringi fortissimo!
<b>Oxygen!</b> One last effort: <b>iron</b>. Squeeze really hard!

La gravità stringe
Gravity squeezes

Il calore spinge
Heat pushes back

Si accende! <b>Premi</b> per stringere, <b>lascia</b> per allargare. Tieni il bordo della stella nella <b>fascia verde</b>!
It lights up! <b>Press</b> to squeeze, <b>let go</b> to swell. Keep the star’s edge in the <b>green band</b>!

pulsante('Stringi')
pulsante('Squeeze')

<b>BUM!</b> La stella esplode e sparge i suoi atomi nello spazio.
<b>BOOM!</b> The star explodes and scatters its atoms through space.

Con il ferro il fuoco si spegne e la gravità vince. <b>Tocca, tocca, tocca</b>: la stella crolla!
With iron the fire goes out and gravity wins. <b>Tap, tap, tap</b>: the star collapses!

Schiaccia!
Crush!

<b>Acqua!</b> Due idrogeni per mano a un ossigeno.
<b>Water!</b> Two hydrogens holding hands with an oxygen.

<b>Sale!</b> Il sodio regala un elettrone al cloro, e si attirano.
<b>Salt!</b> Sodium gives chlorine an electron, and they attract.

<b>Ossigeno da respirare!</b> Si danno tutte e due le mani.
<b>Oxygen to breathe!</b> They hold both hands.

<b>Bollicine!</b> È l’anidride carbonica delle bibite.
<b>Bubbles!</b> It is the carbon dioxide in fizzy drinks.

<b>Metano!</b> Il carbonio ha ben quattro mani.
<b>Methane!</b> Carbon has four whole hands.

di('Ora '+['','il <b>sale</b>: una mano sola.'
di('Now '+['','<b>salt</b>: just one hand.'

l’<b>ossigeno dell’aria</b>: mani doppie!
the <b>oxygen in the air</b>: double hands!

le <b>bollicine</b>: due volte mani doppie.
<b>bubbles</b>: double hands, twice.

il <b>metano</b>: quattro mani da riempire!
<b>methane</b>: four hands to fill!

<b>Boing!</b> Lì non c’è una mano libera. Aspetta che arrivi <b>in basso</b>.
<b>Boing!</b> No free hand there. Wait until one is <b>at the bottom</b>.

Gli atomi hanno le <b>mani</b>! <b>Tocca</b> per lanciare l’idrogeno quando una mano dell’ossigeno arriva in basso.
Atoms have <b>hands</b>! <b>Tap</b> to launch the hydrogen when one of oxygen’s hands reaches the bottom.

tasto('Lancia!'
tasto('Launch!'

È arrivato qualcuno! Anche il <b>gatto</b> è fatto degli stessi atomi: ossigeno, carbonio, idrogeno.
Someone is here! The <b>cat</b> is made of the same atoms too: oxygen, carbon, hydrogen.

Fai piovere
Make it rain

Aria da respirare
Air to breathe

Due atomi di ossigeno che si tengono per mano.
Two oxygen atoms holding hands.

Costruisci il mondo
Build the world

Magnete!
Magnet!

La tua carica è ${q}: ti spinge. Correggi!
Your charge is ${q}: it pushes you. Steer back!

Magnete?
Magnet?

Non ti fa niente: hai carica zero.
It does nothing to you: zero charge.

['Carica',
['Charge',

Muro di piombo!
Lead wall!

Tu ci passi attraverso. Entra!
You go straight through it. Go in!

Ti ferma: passa dal buco.
It stops you: use the gap.

['Muri','Li attraversa']
['Walls','Goes through']

['Muri','Lo fermano']
['Walls','Stopped']

Rete della forza forte!
Strong force net!

Ti incolla: passa dal buco.
It glues you: use the gap.

['Forza forte','La sente']
['Strong force','Feels it']

Non ti vede: passaci in mezzo!
It can’t see you: go right through!

['Forza forte','Non la sente']
['Strong force','Ignores it']

Campo di Higgs!
Higgs field!

Non ti frena: non hai massa.
It can’t slow you: you have no mass.

Ti frena poco: sei leggero.
It slows you a little: you are light.

Ti frena tanto: sei pesante.
It slows you a lot: you are heavy.

Ti frena tantissimo: pesi un’enormità.
It slows you hugely: you weigh a ton.

['Massa',i.n===1?'Zero':i.n>.7?'Leggera':i.n>.45?'Pesante':'Enorme']
['Mass',i.n===1?'Zero':i.n>.7?'Light':i.n>.45?'Heavy':'Huge']

Antimateria!
Antimatter!

Schivala: se vi toccate, sparite.
Dodge it: if you touch, you both vanish.

['Se la tocca','Diventa luce']
['Touching it','Turns to light']

Hai poco tempo!
You are short of time!

Prendi le frecce: chi corre vive di più.
Grab the arrows: runners live longer.

['Vita','Un attimo']
['Lifetime','An instant']

V.set('Vita','Un attimo')
V.set('Lifetime','An instant')

Trasformazione!
Transformation!

Ora sei ${NOR[to]}!
Now you are ${NOR[to]}!

Colpisci un atomo!
Hit an atom!

Quasi sempre ci passi in mezzo.
You almost always slip right through.

['Urti','Rarissimi']
['Hits','Very rare']

Bivio!
Fork!

Quale strada fa per te?
Which way is right for you?

u:'un up',d:'un down',s:'uno strange',c:'un charm',b:'un bottom',t:'un top',e:'un elettrone',m:'un muone',ta:'un tau',y:'luce',g:'un gluone',W:'un W',Z:'uno Z',H:'un Higgs',ne:'un neutrino',nm:'un neutrino',nt:'un neutrino'
u:'an up',d:'a down',s:'a strange',c:'a charm',b:'a bottom',t:'a top',e:'an electron',m:'a muon',ta:'a tau',y:'light',g:'a gluon',W:'a W',Z:'a Z',H:'a Higgs',ne:'a neutrino',nm:'a neutrino',nt:'a neutrino'

Carica +2/3, leggero, e sente la forza forte. Per questo sta sempre <b>incollato ad altri quark</b>, dentro protoni e neutroni.
Charge +2/3, light, and it feels the strong force. That is why it is always <b>glued to other quarks</b>, inside protons and neutrons.

Carica −1/3. Due down e un up fanno <b>zero</b>: ecco perché il neutrone è neutro!
Charge −1/3. Two downs and an up make <b>zero</b>: that is why the neutron is neutral!

Carica −1, leggerissimo, e la forza forte non lo vede. Per questo sta <b>fuori dal nucleo</b>, e non dentro.
Charge −1, very light, and the strong force can’t see it. That is why it stays <b>outside the nucleus</b>.

Niente massa e niente carica: i magneti non lo piegano e corre <b>sempre al massimo</b>. Nessuno può superarlo!
No mass and no charge: magnets can’t bend it and it runs <b>always at top speed</b>. Nobody can overtake it!

Niente massa, come la luce. Ma sente la forza forte, che porta lui stesso: per questo <b>non può mai scappare</b> da solo.
No mass, like light. But it feels the strong force, which it carries itself: so it <b>can never escape</b> alone.

È un <b>elettrone più pesante</b>. Attraversa i muri e vive due milionesimi di secondo: correndo fortissimo, dura di più!
It is a <b>heavier electron</b>. It goes through walls and lives two millionths of a second: running very fast, it lasts longer!

È un <b>down più pesante</b>. Dopo un attimo si trasforma, e solo la forza debole sa farlo.
It is a <b>heavier down</b>. After an instant it transforms, and only the weak force can do that.

Niente carica, niente forza forte: attraversa tutto. Le rare volte che urta può far nascere un <b>elettrone</b>.
No charge, no strong force: it goes through everything. On the rare times it hits, it can make an <b>electron</b>.

Un altro fantasma! Però quando urta fa nascere un <b>muone</b>. Così i fisici capiscono chi è.
Another ghost! But when it hits, it makes a <b>muon</b>. That is how physicists know who it is.

È il fratellone dell’elettrone: pesa quasi <b>3.500 volte di più</b>. Dopo un attimo si trasforma.
It is the electron’s big brother: almost <b>3,500 times heavier</b>. After an instant it transforms.

È il fantasma del tau: quando urta fa nascere un <b>tau</b>, che sparisce subito. Ecco perché è così difficile da vedere!
It is the tau’s ghost: when it hits, it makes a <b>tau</b>, which vanishes at once. So it is really hard to see!

Pesa come <b>86 protoni</b> e ha carica. È lui che trasforma un quark in un altro. Poi sparisce subito.
It weighs as much as <b>86 protons</b> and has charge. It is the one that turns a quark into another. Then it vanishes.

Pesa come <b>97 protoni</b> e ha carica zero. Perciò si rompe in coppie: un più e un meno insieme.
It weighs as much as <b>97 protons</b> and has zero charge. So it breaks into pairs: a plus and a minus together.

È un <b>up quasi 600 volte più pesante</b>. Dura un attimo, poi di solito diventa uno strange.
It is an <b>up almost 600 times heavier</b>. It lasts an instant, then usually becomes a strange.

È un <b>down quasi 900 volte più pesante</b>. Dura un attimo, poi di solito diventa un charm.
It is a <b>down almost 900 times heavier</b>. It lasts an instant, then usually becomes a charm.

Pesa come <b>184 protoni</b>! Sparisce così in fretta che corre da solo: gli altri quark non fanno in tempo ad attaccarsi.
It weighs as much as <b>184 protons</b>! It vanishes so fast that it runs alone: other quarks have no time to stick to it.

Pesa come <b>133 protoni</b> e ha carica zero. Dura un attimo, e qualche volta diventa due lampi di luce.
It weighs as much as <b>133 protons</b> and has zero charge. It lasts an instant, and sometimes becomes two flashes of light.

Ora <b>diventi ${NOR[k]}</b>! Muovi il dito <b>su e giù</b>, anche sulla levetta, e prendi le gemme.
Now <b>you become ${NOR[k]}</b>! Move your finger <b>up and down</b>, or use the lever, and grab the gems.

'Corri!'
'Run!'

Muovi il dito <b>su e giù</b>: va bene anche sulla <b>levetta</b> a destra.
Move your finger <b>up and down</b>: the <b>lever</b> on the right works too.

<b>Ahi!</b> Il magnete ti ha spinto sul bordo. Vai dalla parte opposta!
<b>Ouch!</b> The magnet pushed you into the edge. Steer the opposite way!

<b>Sbam!</b> Il piombo ti ferma. Aspetta il buco e infilati.
<b>Bang!</b> Lead stops you. Wait for the gap and slip in.

<b>Appiccicato!</b> La forza forte tiene stretti i quark e i gluoni. Cerca il buco.
<b>Stuck!</b> The strong force grips quarks and gluons. Look for the gap.

<b>Ahi!</b> Il magnete ti ha portato sulle spine. Tieniti dalla parte opposta!
<b>Ouch!</b> The magnet took you onto the spikes. Keep to the opposite side!

<b>Ahi!</b> Chi pesa tanto gira piano: <b>muoviti prima</b>!
<b>Ouch!</b> Heavy ones turn slowly: <b>move sooner</b>!

<b>Ahi!</b> Spine! Segui le <b>gemme</b>.
<b>Ouch!</b> Spikes! Follow the <b>gems</b>.

<b>Andavano bene tutte e due!</b> Un neutrino passa quasi dappertutto.
<b>Both were fine!</b> A neutrino gets through almost anything.

<b>Strada giusta!</b> 
<b>Right way!</b> 

Il piombo non ti ferma.
Lead can’t stop you.

La forza forte non ti vede.
The strong force can’t see you.

Il magnete ti lascia passare.
The magnet lets you through.

<b>Da qui no!</b> 
<b>Not this way!</b> 

'Il piombo ti ferma.'
'Lead stops you.'

La forza forte ti incolla.
The strong force glues you.

L’antimateria ti farebbe sparire.
Antimatter would make you vanish.

 Prova l’altra strada.
 Try the other way.

['Ora sei',
['Now you are',

<b>Tempo scaduto!</b> Il muone si è trasformato. Riprova: prendi più <b>frecce</b>!
<b>Time’s up!</b> The muon has transformed. Try again: grab more <b>arrows</b>!

<b>Attraversato tutto!</b> Succede quasi sempre. Riprova: punta al <b>centro</b> dell’atomo.
<b>Straight through!</b> That is what usually happens. Try again: aim for the <b>centre</b> of the atom.

<b>Colpito!</b> Dall’urto è nato ${NOR[q.to]}: è la firma di questo neutrino.
<b>Hit!</b> The crash made ${NOR[q.to]}: it is this neutrino’s signature.

<b>Lampo!</b> Materia e antimateria si toccano e diventano <b>luce</b>. Schivale!
<b>Flash!</b> Matter and antimatter touch and turn into <b>light</b>. Dodge them!

{cam:'Magnete',muro:'Piombo',rete:'Rete forte',anti:'Antimateria'}
{cam:'Magnet',muro:'Lead',rete:'Strong net',anti:'Antimatter'}

Gemme: ${prese} su ${tot}
Gems: ${prese} of ${tot}

Portala allo zoo
Bring it to the zoo

La sentono <b>tutti i quark e tutti i leptoni</b>, perfino i neutrini. Per loro è quasi l’unica!
<b>All quarks and all leptons</b> feel it, even neutrinos. For them it is almost the only one!

La gravità la sentono <b>tutti</b>, anche la luce! Ma tra particelle così piccole è debolissima.
<b>Everyone</b> feels gravity, even light! But between such tiny particles it is extremely weak.

'Chi lo sente?'
'Who feels it?'

Diventa un up
Become an up

'Ecco il nucleo dell’<b>elio</b>! I protoni si respingono, ma da vicinissimo la <b>forza forte</b> vince e li incolla.'
'Here is the <b>helium</b> nucleus! Protons push each other away, but up close the <b>strong force</b> wins and glues them.'

'Gravità'
'Gravity'

'Tieni premuto'
'Press and hold'

'380.000 anni dopo'
'380,000 years later'

'Dai quark al gatto'
'From quarks to the cat'

{gf:'Forza forte',ge:'Forza elettrica',
{gf:'Strong force',ge:'Electric force',

{n:'Quark',f
{n:'Quarks',f

{n:'Atomi',f
{n:'Atoms',f

{n:'Stelle',f
{n:'Stars',f

{n:'Molecole',f
{n:'Molecules',f

{n:'Terra',f
{n:'Earth',f

{corsa:'La corsa',corda:'La molla',fanta:'Il fantasma',luce:'Gli specchi',urto:'Lo scontro'}
{corsa:'The run',corda:'The spring',fanta:'The ghost',luce:'The mirrors',urto:'The crash'}

{d:'Il tuo quark è legato al compagno da una <b>molla di gluoni</b>. Trascinalo piano verso le gemme: se la molla diventa <b>rossa</b>, rallenta!',
{d:'Your quark is tied to its partner by a <b>gluon spring</b>. Drag it gently to the gems: if it turns <b>red</b>, slow down!',

g:'Ora i quark sono tre, come in un <b>protone</b>. Le molle sono i <b>gluoni</b>: trascina il gruppo piano, senza spezzarle.',
g:'Now there are three quarks, like in a <b>proton</b>. The springs are <b>gluons</b>: drag the group gently, without snapping them.',

s:'Lo strange pesa di più e risponde piano. E le gemme si muovono: trascina con calma!',
s:'The strange is heavier and responds slowly. And the gems move: drag calmly!',

c:'Il charm pesa tantissimo e le gemme scappano veloci. Tira piano: la molla non perdona!'}
c:'The charm is very heavy and the gems run away fast. Pull gently: the spring won’t forgive you!'}

'<b>Crac!</b> L’energia della molla è diventata <b>due quark nuovi</b>. Un quark non resta mai solo: è il [[cnf|confinamento]]!'
'<b>Snap!</b> The spring’s energy turned into <b>two new quarks</b>. A quark is never left alone: that’s [[cnf|confinement]]!'

'<b>Crac!</b> Altri due quark nuovi. Tira più piano: guarda il <b>colore</b> della molla.'
'<b>Snap!</b> Two more new quarks. Pull more gently: watch the spring’s <b>colour</b>.'

etic(c,'Piano!',
etic(c,'Gently!',

`Gemme ${n} su ${D.n}`
`Gems ${n} of ${D.n}`

'Trascina il quark verso la <b>gemma</b>. Piano piano: il compagno ti segue.'
'Drag the quark to the <b>gem</b>. Nice and slow: its partner follows you.'

[['Massa','Zero'],['Carica','Zero'],['Porta','La forza forte']]:[['Forza forte','La sente'],['Carica',CAR[k]],['Da solo','Mai']],`Molle spezzate: ${rotte}`
[['Mass','Zero'],['Charge','Zero'],['Carries','The strong force']]:[['Strong force','Feels it'],['Charge',CAR[k]],['Alone','Never']],`Springs snapped: ${rotte}`

{ne:'Sei un <b>neutrino</b>: attraversi quasi tutto. Tocca un <b>nucleo</b>, il puntino rosso, per sparare. Riuscirai a colpirne due?',
{ne:'You are a <b>neutrino</b>: you pass through almost everything. Tap a <b>nucleus</b>, the red dot, to shoot. Can you hit two?',

nm:'I nuclei ora <b>ballano</b>. Ti servono <b>tre urti</b>, e ognuno farà nascere un <b>muone</b>.',
nm:'Now the nuclei <b>dance</b>. You need <b>three hits</b>, and each one will make a <b>muon</b>.',

nt:'La prova più difficile: nuclei piccoli e veloci, e il fascio un po’ ballerino. Servono <b>tre urti</b>!'}
nt:'The hardest test: small, fast nuclei and a wobbly beam. You need <b>three hits</b>!'}

di('Il <b>piombo</b> non lo ferma…')
di('The <b>lead</b> doesn’t stop it…')

di('…e il <b>magnete</b> non lo piega: carica zero!')
di('…and the <b>magnet</b> doesn’t bend it: zero charge!')

{ne:'<b>Colpito!</b> Dall’urto è nato un <b>elettrone</b>: è la firma del neutrino elettronico.',nm:'<b>Colpito!</b> È nato un <b>muone</b>: è la firma del neutrino muonico.',nt:'<b>Colpito!</b> È nato un <b>tau</b>, che si trasforma subito: guarda il <b>gomito</b>!'}[k]:h<D.K?'<b>Un altro!</b> Che fortuna: succede di rado.':'<b>Ce l’hai fatta!</b> Per i fisici veri servono anni per vederne qualcuno.'
{ne:'<b>Hit!</b> The crash made an <b>electron</b>: that’s the electron neutrino’s signature.',nm:'<b>Hit!</b> Out came a <b>muon</b>: that’s the muon neutrino’s signature.',nt:'<b>Hit!</b> Out came a <b>tau</b>, which changes at once: look at the <b>elbow</b>!'}[k]:h<D.K?'<b>Another one!</b> Lucky you: it rarely happens.':'<b>You did it!</b> Real physicists need years to see a few.'

'<b>Passato tutto!</b> L’atomo è quasi tutto <b>vuoto</b>: devi centrare il nucleo.':pick(['Passato! Il neutrino non ha toccato niente.','Niente urto: punta proprio al <b>puntino rosso</b>.','Ancora niente. È normale: i neutrini urtano di rado!'])
'<b>Straight through!</b> An atom is almost all <b>empty</b>: you must hit the nucleus.':pick(['Through! The neutrino touched nothing.','No hit: aim right at the <b>red dot</b>.','Nothing yet. That’s normal: neutrinos rarely hit anything!'])

di('Neutrini finiti! Te ne do altri: mira al <b>centro</b> del nucleo.')
di('Out of neutrinos! Here are more: aim at the <b>centre</b> of the nucleus.')

etic(c,'Piombo',.33,.95,{d:.03});etic(c,'Magnete',.47,.17,{d:.03});
etic(c,'Lead',.33,.95,{d:.03});etic(c,'Magnet',.47,.17,{d:.03});

`Urti ${h} su ${D.K}`
`Hits ${h} of ${D.K}`

di('Tocca un <b>nucleo</b> rosso: il neutrino parte verso il punto che tocchi.')
di('Tap a red <b>nucleus</b>: the neutrino flies towards the spot you tap.')

tastiera('Spara al nucleo scelto',
tastiera('Shoot at the chosen nucleus',

[['Carica','Zero'],['Muri','Li attraversa'],['Urti','Rarissimi']],`Neutrini sparati: ${sp}`
[['Charge','Zero'],['Walls','Goes through'],['Hits','Very rare']],`Neutrinos fired: ${sp}`

a:'Sei <b>luce</b>: vai sempre dritta, alla velocità più alta. Tocca lo <b>specchio</b> per girarlo e porta il raggio al <b>rivelatore</b>.',f:'Visto? Il <b>magnete</b> non ti ha piegata: la luce non ha carica.'
a:'You are <b>light</b>: you always go straight, at top speed. Tap the <b>mirror</b> to turn it and bring the beam to the <b>detector</b>.',f:'See? The <b>magnet</b> didn’t bend you: light has no charge.'

a:'Ora tre specchi. Attenta al <b>piombo</b>: ti ferma!',f:'E il <b>campo di Higgs</b> non ti ha frenata: niente massa!'
a:'Now three mirrors. Watch out for the <b>lead</b>: it stops you!',f:'And the <b>Higgs field</b> didn’t slow you down: no mass!'

a:'L’Higgs dura un attimo, e a volte diventa <b>due lampi di luce</b> in direzioni opposte. Portali tutti e due ai rivelatori!',f:'Due lampi presi insieme: proprio così i fisici videro l’Higgs nel 2012.'
a:'The Higgs lasts an instant, and sometimes becomes <b>two flashes of light</b> going opposite ways. Bring both to the detectors!',f:'Two flashes caught together: that’s just how physicists saw the Higgs in 2012.'

a:'Ultima prova: cinque specchi, e uno non serve. Trova la strada per tutti e due i lampi!',f:'Perfetto! Hai portato la luce dell’Higgs fino ai rivelatori.'
a:'Last test: five mirrors, and one isn’t needed. Find the way for both flashes!',f:'Perfect! You brought the Higgs’s light all the way to the detectors.'

`Rivelatori accesi ${hit.size} su ${B.T.length}`
`Detectors lit ${hit.size} of ${B.T.length}`

tastiera('Gira lo specchio scelto',
tastiera('Turn the chosen mirror',

await avanti(n<L.length-1?'Avanti':'Fatto!')
await avanti(n<L.length-1?'Next':'Done!')

k==='y'?[['Massa','Zero'],['Carica','Zero'],['Velocità','La più alta']]:[['Massa','Enorme'],['Carica','Zero'],['Vita','Un attimo']],`Specchi girati: ${gir}`
k==='y'?[['Mass','Zero'],['Charge','Zero'],['Speed','The fastest']]:[['Mass','Huge'],['Charge','Zero'],['Lifetime','An instant']],`Mirrors turned: ${gir}`

{W:'Un <b>W</b> ha bisogno di almeno <b>80 GeV</b>. Tocca quando il fascio passa nella <b>cavità</b> gialla: ogni spinta a tempo dà energia.',
{W:'A <b>W</b> needs at least <b>80 GeV</b>. Tap when the beam passes the yellow <b>cavity</b>: every push on time gives energy.',

Z:'Lo <b>Z</b> pesa di più: servono <b>91 GeV</b>. La cavità è più stretta e il fascio gira più in fretta!',
Z:'The <b>Z</b> is heavier: it needs <b>91 GeV</b>. The cavity is narrower and the beam spins faster!',

t:'Il gigante: il <b>top</b> chiede <b>173 GeV</b>! Cavità strettissima, e poi il top si rompe due volte.'}
t:'The giant: the <b>top</b> asks for <b>173 GeV</b>! A very narrow cavity, and then the top breaks up twice.'}

'Una spinta per giro! Aspetta il <b>prossimo</b> passaggio.':'Fuori tempo! Tocca quando il fascio è <b>dentro</b> la cavità gialla.'
'One push per lap! Wait for the <b>next</b> pass.':'Off beat! Tap when the beam is <b>inside</b> the yellow cavity.'

tastiera('Prendi un pezzo giusto',
tastiera('Take a right piece',

di(`<b>Scontro!</b> È nato ${NOR[k]}… e già si rompe! ${{W:'Tocca il suo pezzo che si vede: l’<b>elettrone</b>.',Z:'Tocca i suoi due pezzi: <b>muone</b> e <b>antimuone</b>.',t:'Tocca il <b>bottom</b>, poi l’<b>elettrone</b> che nasce dal W.'}[k]}`)
di(`<b>Crash!</b> Out came ${NOR[k]}… and it’s already breaking up! ${{W:'Tap the piece you can see: the <b>electron</b>.',Z:'Tap its two pieces: <b>muon</b> and <b>antimuon</b>.',t:'Tap the <b>bottom</b>, then the <b>electron</b> born from the W.'}[k]}`)

di(`<b>Scappato!</b> ${MA(NOR[fuga.k])} è uscito dal rivelatore. Ecco un altro scontro: sii più svelto!`)
di(`<b>Got away!</b> ${MA(NOR[fuga.k])} left the detector. Here’s another crash: be quicker!`)

'Preso! E il <b>neutrino</b>? È scappato senza farsi vedere: i fisici lo trovano perché <b>manca un po’ di energia</b>.':'Presi! Ecco un altro scontro.'
'Got it! And the <b>neutrino</b>? It slipped away unseen: physicists find it because <b>some energy is missing</b>.':'Got them! Here’s another crash.'

etic(c,'Cavità',
etic(c,'Cavity',

`Spinte ${ok} su ${D.N}`
`Pushes ${ok} of ${D.N}`

`Trova: ${
`Find: ${

di(`<b>No!</b> Quello è ${NOR[q.k]}, un pezzo dello scontro. Cerca solo i pezzi ${k==='Z'?'dello Z':k==='W'?'del W':'del top'}.`)
di(`<b>No!</b> That’s ${NOR[q.k]}, a piece of the crash. Look only for the pieces ${k==='Z'?'of the Z':k==='W'?'of the W':'of the top'}.`)

di('Tocca lo schermo quando il fascio passa nella <b>cavità</b> gialla. Una spinta per giro!')
di('Tap the screen when the beam passes the yellow <b>cavity</b>. One push per lap!')

tasto('Spingi!',
tasto('Push!',

{W:[['Massa','86 protoni'],['Carica','+1 o −1'],['Vita','Un attimo']],Z:[['Massa','97 protoni'],['Carica','Zero'],['Vita','Un attimo']],t:[['Massa','184 protoni'],['Carica','+2/3'],['Vita','Un attimo']]}[k],`Spinte a tempo: ${ok} su ${prove}`
{W:[['Mass','86 protons'],['Charge','+1 or −1'],['Lifetime','An instant']],Z:[['Mass','97 protons'],['Charge','Zero'],['Lifetime','An instant']],t:[['Mass','184 protons'],['Charge','+2/3'],['Lifetime','An instant']]}[k],`Pushes on time: ${ok} of ${prove}`

(q==='am'?'Antimuone':PZ[q].n)
(q==='am'?'Antimuon':PZ[q].n)

<b>${nomeC(q.k)}</b> tira dritto: ha carica zero, la calamita non lo sente.
<b>${nomeC(q.k)}</b> goes straight on: it has zero charge, so the magnet can’t feel it.

`Preso! ${CAR[q.k][0]==='+'?'Un <b>+</b>':'Un <b>−</b>'} gira da una parte, il segno opposto dall’altra.`
`Got it! ${CAR[q.k][0]==='+'?'A <b>+</b>':'A <b>−</b>'} turns one way, the opposite sign turns the other.`

Dalla parte sbagliata! <b>${nomeC(q.k)}</b> ha carica ${CAR[q.k]}: gira la calamita <b>prima</b> che entri.
Wrong side! <b>${nomeC(q.k)}</b> has charge ${CAR[q.k]}: turn the magnet <b>before</b> it comes in.

'Il + sale':'Il − sale'
'The + goes up':'The − goes up'

'Gira la calamita'
'Turn the magnet'

<b>Chi sente la forza elettrica?</b> Chi ha una carica gira nel campo. <b>Tocca</b> per girare la calamita e manda le cariche nella <b>stella</b>!
<b>Who feels the electric force?</b> Anything with a charge turns in the field. <b>Tap</b> to turn the magnet and send the charges to the <b>star</b>!

La forza elettrica parla solo con chi ha una <b>carica</b>, e il <b>+</b> e il <b>−</b> girano al contrario. Fotoni e neutrini tirano dritto.
The electric force only talks to things with a <b>charge</b>, and <b>+</b> and <b>−</b> turn opposite ways. Photons and neutrinos go straight on.

Incollato! Chi la sente si attacca, ma solo <b>da vicinissimo</b>.
Stuck! Whoever feels it sticks, but only <b>up very close</b>.

<b>Boing!</b> ${MA(NOR[q.k]||nomeC(q.k))} non sente la forza forte: scivola via.
<b>Boing!</b> ${MA(NOR[q.k]||nomeC(q.k))} doesn’t feel the strong force: it slides away.

`Nel nucleo ${n} su ${META}`
`In the nucleus ${n} of ${META}`

<b>Chi sente la forza forte?</b> <b>Tocca</b> o trascina le creature nel nucleo: resta solo chi la sente. Riempilo!
<b>Who feels the strong force?</b> <b>Tap</b> or drag the creatures into the nucleus: only those who feel it stay. Fill it up!

'Porta nel nucleo la creatura scelta'
'Bring the chosen creature to the nucleus'

La forza forte parla solo con <b>quark e gluoni</b>, e solo da vicinissimo. Elettroni e neutrini le passano accanto.
The strong force only talks to <b>quarks and gluons</b>, and only up very close. Electrons and neutrinos just pass it by.

<b>Crac!</b> ${MA(NOR[q.k])} non sente la forza debole: la catena si spezza.
<b>Crack!</b> ${MA(NOR[q.k])} doesn’t feel the weak force: the chain breaks.

Anche il <b>neutrino</b> la sente: per lui è quasi l’unica forza!
The <b>neutrino</b> feels it too: for the neutrino it’s almost the only force!

`Catena da <b>${m}</b>! Più è lunga, più ne prendi.`
`A chain of <b>${m}</b>! The longer it is, the more you catch.`

Servono almeno <b>tre anelli</b>: tocca altre creature, poi ritocca l’ultima.
You need at least <b>three links</b>: tap more creatures, then tap the last one again.

`Presi ${Math.min(n,META)} su ${META}`
`Caught ${Math.min(n,META)} of ${META}`

`Presi ${n} su ${META}`
`Caught ${n} of ${META}`

<b>Chi sente la forza debole?</b> Quasi tutti! <b>Unisci</b> almeno tre creature col dito, senza toccare <b>luce</b> e <b>gluoni</b>.
<b>Who feels the weak force?</b> Almost everyone! <b>Link</b> at least three creatures with your finger, without touching <b>light</b> or <b>gluons</b>.

'Chiudi la catena'
'Close the chain'

Anche la <b>luce</b> sente la gravità!
<b>Light</b> feels gravity too!

Pesanti o leggerissime, cadono <b>tutte allo stesso modo</b>: la gravità accelera tutti uguale.
Heavy or super light, they all fall <b>the same way</b>: gravity speeds everyone up equally.

Caduto! Anche <b>${nomeC(q.k)}</b> sente la gravità: prendilo con la <b>rete</b>.
It fell! <b>${nomeC(q.k)}</b> feels gravity too: catch it with the <b>net</b>.

<b>Chi sente la gravità?</b> Tutti! <b>Muovi la rete</b> e prendi le creature che cadono: leggere o pesanti.
<b>Who feels gravity?</b> Everyone! <b>Move the net</b> and catch the falling creatures, light or heavy.

Il nucleo cresce! La forza forte tiene tutti <b>stretti stretti</b>.
The nucleus is growing! The strong force holds them all <b>really tight</b>.

Ancora! Il nucleo si riempie.
More! The nucleus is filling up.

'Aggiungi la creatura scelta'
'Add the chosen creature'

Primo passo: il gas del Sole deve <b>stringersi</b> al centro. Chi lo tira giù?
First step: the Sun’s gas must <b>squeeze</b> into the middle. Who pulls it in?

Al centro un protone deve <b>diventare un neutrone</b>. Chi lo trasforma?
In the middle a proton must <b>become a neutron</b>. Who changes it?

Ora protoni e neutroni devono <b>incollarsi</b> in un nucleo di elio. Chi li tiene?
Now protons and neutrons must <b>stick together</b> into a helium nucleus. Who holds them?

Il Sole è acceso dentro: la <b>luce</b> deve uscire fino a noi. Chi la porta?
The Sun is lit inside: the <b>light</b> must travel out to us. Who carries it?

`${MANO[k]} <b>Non è il suo guaio!</b>`
`${MANO[k]} <b>That’s not its trouble!</b>`

`<b>${fila} di fila!</b> I giganti spingono lo zoo su di <b>due</b> gradini.`
`<b>${fila} in a row!</b> The giants push the zoo up <b>two</b> steps.`

`<b>Patatrac!</b> Il guaio è caduto e lo zoo scende. ${MANO[q.g[0]]}`
`<b>Crash!</b> The trouble landed and the zoo goes down. ${MANO[q.g[0]]}`

`<b>Non ancora!</b> ${t}`
`<b>Not yet!</b> ${t}`

Dal cielo cadono i <b>guai</b>! Chiama <b>il gigante giusto</b> prima che tocchino terra, e lo zoo sale fino in cima!
<b>Trouble</b> is falling from the sky! Call <b>the right giant</b> before it lands, and the zoo climbs to the top!

Lo zoo è in cima! Ma ecco l’ultimo guaio: <b>il Sole si sta spegnendo</b>. Riaccendilo un passo alla volta!
The zoo is at the top! But here’s the last trouble: <b>the Sun is going out</b>. Light it again, one step at a time!

'Al Sole!'
'To the Sun!'

Il Sole <b>brilla</b> e lo zoo è in cima! I quattro giganti lavorano così, <b>sempre insieme</b>. Anche dentro di te.
The Sun <b>shines</b> and the zoo is at the top! The four giants always work like this, <b>together</b>. Inside you too.

`Le tue stelle: <b>${J.st} su 3</b>.`
`Your stars: <b>${J.st} of 3</b>.`

', record!'
', a record!'

 Stelle: <b>${J.tot} su ${3*(6-da0)}</b>.`
 Stars: <b>${J.tot} of ${3*(6-da0)}</b>.`

Il <b>vento</b> sposta la pioggia: metti la nuvola un po’ <b>controvento</b>!
The <b>wind</b> pushes the rain: move the cloud a little <b>into the wind</b>!

'Fai sbocciare il germoglio'
'Make the sprout bloom'

Ecco il <b>mare</b>! Acqua, aria e luce del Sole: tocca i <b>germogli</b> appena spuntano e diventano fiori.
Here is the <b>sea</b>! Water, air and sunlight: tap the <b>sprouts</b> as soon as they pop up and they turn into flowers.

Troppo tardi: il germoglio si è <b>seccato</b>. Prendi il prossimo appena spunta!
Too late: the sprout has <b>dried up</b>. Catch the next one as soon as it pops up!

Dalla polvere di stelle è nata la <b>Terra</b>, ma è asciutta. <b>Tieni premuto</b> sul cielo e fai piovere nella <b>conca</b>. Occhio al vento!
Star dust made the <b>Earth</b>, but it is dry. <b>Hold</b> on the sky and rain into the <b>hollow</b>. Watch the wind!

await spiega(J,'Fatto!')
await spiega(J,'Done!')

await avanti('Fatto!')}return}
await avanti('Done!')}return}

Non ancora! Tocca quando il protone passa dalla <b>porta verde</b>.
Not yet! Tap when the proton goes past the <b>green gate</b>.

'Salta al prossimo anello'
'Jump to the next ring'

I protoni vengono da un gas, l’<b>idrogeno</b>. Prima prendono la rincorsa negli anelli piccoli. <b>Tocca</b> quando il protone passa dalla <b>porta verde</b>!
Protons come from a gas, <b>hydrogen</b>. First they get a running start in the small rings. <b>Tap</b> when the proton goes past the <b>green gate</b>!

<b>Sbam!</b> Il magnete era spento e il protone è andato dritto. Accendili <b>prima</b> che arrivi!
<b>Bang!</b> The magnet was off and the proton went straight. Switch them on <b>before</b> it gets there!

Senza magneti il protone va dritto e sbatte contro il tubo. <b>Tocca ogni magnete</b> per accenderlo prima che arrivi il protone!
Without magnets the proton goes straight and hits the pipe. <b>Tap each magnet</b> to switch it on before the proton arrives!

'Accendi il prossimo magnete'
'Switch on the next magnet'

Ora mettilo alla prova! Escono quattro creature: <b>tocca lo strato</b> dove ciascuna si ferma.
Now test it! Four creatures fly out: <b>tap the layer</b> where each one stops.

'Prova il rivelatore'
'Test the detector'

Esce un <b>elettrone</b>. Dove si ferma?
An <b>electron</b> flies out. Where does it stop?

Esce un <b>fotone</b>, un lampo di luce. Dove si ferma?
A <b>photon</b> flies out, a flash of light. Where does it stop?

Esce un <b>protone</b>, fatto di quark. Dove si ferma?
A <b>proton</b> flies out, made of quarks. Where does it stop?

Esce un <b>muone</b>, il cugino pesante dell’elettrone. Dove si ferma?
A <b>muon</b> flies out, the electron’s heavy cousin. Where does it stop?

Il <b>tracciatore</b> vede passare chi ha carica, ma non ferma nessuno. Più fuori!
The <b>tracker</b> sees charged creatures go by, but stops none of them. Further out!

Passa oltre: questa creatura va <b>più lontano</b>.
It goes past: this creature travels <b>further</b>.

Troppo lontano: si ferma <b>prima</b>.
Too far: it stops <b>sooner</b>.

Giusto: il <b>giallo</b> ferma gli elettroni e misura la loro energia.
Right: the <b>yellow</b> layer stops electrons and measures their energy.

Sì: anche i <b>fotoni</b> si fermano nel giallo. E nel tracciatore non lasciano strada, perché non hanno carica.
Yes: <b>photons</b> stop in the yellow too. And they leave no trail in the tracker, because they have no charge.

Esatto: i protoni e le altre creature fatte di quark si fermano nell’<b>arancione</b>.
Exactly: protons and the other creatures made of quarks stop in the <b>orange</b> layer.

Il <b>muone</b> attraversa tutto: lo vedono solo le camere <b>viola</b>, e poi scappa via.
The <b>muon</b> goes through everything: only the <b>purple</b> chambers see it, and then it escapes.

Non abbastanza caldo! Tocca quando il centro della stella <b>brilla di più</b>.
Not hot enough! Tap when the middle of the star <b>shines brightest</b>.

'Calore'
'Heat'

Per tanto tempo l’universo è una <b>nebbia</b>: la luce sbatte contro gli elettroni liberi. <b>Tocca ogni elettrone</b> per fermarlo su un nucleo.
For a long time the universe is a <b>fog</b>: light bumps into the free electrons. <b>Tap each electron</b> to stop it on a nucleus.

'Ferma un elettrone'
'Stop an electron'

<b>Tocca</b> quando il centro è <b>caldissimo</b>!
<b>Tap</b> when the middle is <b>at its hottest</b>!

tasto('Fondi'
tasto('Fuse'

Una stella grande è una <b>fabbrica di elementi</b>: unisce nuclei piccoli e ne fa di più grandi. 
A big star is an <b>element factory</b>: it joins small nuclei and makes bigger ones. 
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
        if re.search(r"[àèéìòù]|\b(il|lo|la|gli|una|uno|di(?= [a-z])|del|della|dei|delle|che|con|sono|questo|questa|premuto|scontri|missione|peso|carica)\b", l, re.I) and '=>' not in l]
if left:
    raise SystemExit('still in Italian:\n' + '\n'.join(left))

(ROOT / 'particelle/en').mkdir(exist_ok=True)
(ROOT / 'particelle/en/index.html').write_text(s)
print('particelle/en/index.html', len(s))
