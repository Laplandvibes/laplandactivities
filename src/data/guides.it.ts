// Guida stagionale e pratica in italiano per le pagine destinazione e categoria.
// Scritta in italiano, non tradotta automaticamente. Base fattuale:
// src/data/destinations.ts, categories.ts e activities.ts — nessun prezzo,
// numero di visitatori o temperatura inventati. Forma di cortesia: Lei, come in copy.it.ts.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi stagione per stagione',
      seasonWinter: "Da novembre a marzo può andare in motoslitta e in slitta con gli husky o con le renne, pescare sul ghiaccio e uscire a cercare l’aurora boreale. A dicembre le giornate sono molto corte, quindi è buio a lungo. Natale e Capodanno sono le settimane più affollate dell’anno.",
      seasonSummer: "In estate c’è luce tutta la notte. Nelle fattorie di husky può incontrare i cani e i cuccioli. L’Arktikum è aperto tutto l’anno. In estate SantaPark è aperto dall’inizio di luglio a metà agosto. A settembre ci sono i colori dell’autunno e si può vedere di nuovo l’aurora boreale.",
      planTitle: 'Organizzare un viaggio a Rovaniemi',
      planGetting: "Il volo da Helsinki dura poco più di un’ora. Il treno notturno arriva al mattino. Molte aziende di husky e di renne sono a circa 20 minuti d’auto e La vengono a prendere in hotel. Quindi non ha necessariamente bisogno di un’auto.",
      planStay: "Bastano due o tre notti. Ha tempo per il Villaggio di Babbo Natale, per una lunga escursione e per una sera alla ricerca dell’aurora boreale. Prenoti presto le escursioni di dicembre, febbraio e marzo. Può attraversare gratis il Circolo Polare. Il certificato costa qualche euro.",
    },
    levi: {
      seasonsTitle: 'Levi stagione per stagione',
      seasonWinter: "Levi ha 44 piste e 26 impianti di risalita, di cui due cabinovie. A novembre qui si corre lo slalom di Coppa del Mondo. Può anche andare in slitta con gli husky e in motoslitta, visitare una fattoria di renne e uscire a cercare l’aurora boreale.",
      seasonSummer: "In estate la cabinovia porta ciclisti ed escursionisti sul fjell. Si può giocare a golf in piena notte, perché il sole non tramonta. Le piste di fondo dell’inverno diventano percorsi per camminare e correre.",
      planTitle: 'Organizzare un viaggio a Levi',
      planGetting: "Levi dista circa 15 minuti dall’aeroporto di Kittilä. In paese può andare ovunque a piedi. L’auto Le serve solo se vuole andare, per esempio, a Ylläs.",
      planStay: "Prenoti da tre a cinque notti se vuole sciare e fare un’escursione. Le camere accanto alle piste e le uscite con gli husky si riempiono per prime a Natale e durante le vacanze sulla neve di marzo. Lo skipass e gli sci si trovano facilmente sul posto.",
    },
    yllas: {
      seasonsTitle: 'Ylläs stagione per stagione',
      seasonWinter: "Ylläs ha 63 piste, e la più lunga misura tre chilometri. Ci sono circa 300 chilometri di piste di fondo. I paesi sono piccoli, quindi il cielo è buio e l’aurora boreale si vede bene.",
      seasonSummer: "In estate può camminare nel parco nazionale di Pallas-Yllästunturi. I sentieri passano sul fjell, nel bosco e su passerelle di legno sopra le torbiere. A fine estate nel bosco ci sono bacche e funghi, e a settembre i colori dell’autunno.",
      planTitle: 'Organizzare un viaggio a Ylläs',
      planGetting: "Dall’aeroporto di Kittilä ci vogliono circa 35 minuti per Ylläsjärvi e 50 minuti per Äkäslompolo. I due paesi sono sui lati opposti del fjell, quindi scelga il paese prima di prenotare. Äkäslompolo è più tranquilla. Con l’auto è più facile spostarsi.",
      planStay: 'Scelga Ylläs se vuole tranquillità, cielo buio e lunghe piste di fondo. Prenoti almeno tre notti. A marzo c’è molta neve e le giornate sono luminose.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä stagione per stagione',
      seasonWinter: "L’aurora boreale si può vedere da settembre ad aprile. In pieno inverno le giornate sono corte. Può andare in motoslitta nella natura selvaggia, sciare e provare la sauna a fumo di Kiilopää. Accanto alla sauna c’è un buco nel ghiaccio per fare il bagno.",
      seasonSummer: 'Il parco nazionale Urho Kekkonen comincia ai margini del paese. I sentieri e i rifugi aperti sono gratuiti. A Tankavaara può cercare l’oro e tenere le pagliuzze che trova. Da Kirkenes, in Norvegia, può uscire a pescare il granchio reale.',
      planTitle: 'Organizzare un viaggio a Saariselkä',
      planGetting: "Voli a Ivalo. Da lì sono 25 chilometri. In paese può andare ovunque a piedi. Per Tankavaara e Kiilopää Le serve un’auto o un’escursione con trasporto incluso. Può visitare Inari in giornata.",
      planStay: 'In tre notti ha tempo per una lunga camminata o un’uscita in motoslitta, per cercare l’aurora boreale e per la sauna a fumo. Per l’uscita al granchio reale calcoli un giorno intero. I rifugi aperti non si possono prenotare. Chi arriva per primo trova posto.',
    },
    inari: {
      seasonsTitle: 'Inari stagione per stagione',
      seasonWinter: "L’inverno è silenzioso e buio, quindi l’aurora boreale si vede bene. Per il museo sami Siida ci vuole mezza giornata. Può far visita a una famiglia di allevatori di renne e ascoltare come lavora.",
      seasonSummer: "In estate può uscire in barca sul lago Inari e vedere Ukonsaari, un luogo sacro per i Sami. Può anche andare in canoa di notte, perché il sole non tramonta. Alla chiesa isolata di Pielpajärvi si arriva a piedi attraverso un bosco antico. Le more artiche maturano a fine luglio.",
      planTitle: 'Organizzare un viaggio a Inari',
      planGetting: 'Dall’aeroporto di Ivalo ci vogliono circa 45 minuti. In paese può muoversi a piedi, ma molti luoghi sono più lontani, in riva al lago. L’auto è utile. Molti visitano anche Saariselkä nello stesso viaggio.',
      planStay: 'Per Siida calcoli almeno mezza giornata. Da ottobre a maggio il museo è chiuso la domenica. Le uscite in barca ci sono solo da giugno a settembre. Inari fa per Lei se vuole conoscere la cultura sami e stare in tranquillità. Qui non c’è una stazione sciistica.',
    },
    ruka: {
      seasonsTitle: 'Ruka stagione per stagione',
      seasonWinter: 'A Ruka di solito si può sciare da ottobre a maggio, perché la neve viene conservata durante l’estate. Le piste sono 41 e gli impianti di risalita 22, e il paese è accanto alle piste. Può anche andare in motoslitta e in slitta con gli husky. A Korouoma ci si arrampica sulle cascate ghiacciate.',
      seasonSummer: 'In estate può osservare gli orsi da un capanno e fare rafting sul fiume Kitkajoki. Il Karhunkierros è un sentiero di 81 chilometri nel parco nazionale di Oulanka. Sulle piste si può andare in mountain bike.',
      planTitle: 'Organizzare un viaggio a Ruka',
      planGetting: 'Dall’aeroporto di Kuusamo a Ruka ci sono 27 chilometri, circa mezz’ora in auto. Ruka si trova a Kuusamo, appena a sud del confine della Lapponia. Noleggi un’auto se vuole visitare Oulanka, Korouoma o i capanni di osservazione degli orsi.',
      planStay: 'Se vuole sciare, alloggi accanto alle piste. Così non Le serve l’auto. Prenoti il capanno di osservazione degli orsi con mesi di anticipo. Il Karhunkierros ha anche un percorso di 12 chilometri, che si fa a piedi in un giorno.',
    },
    posio: {
      seasonsTitle: 'Posio stagione per stagione',
      seasonWinter: 'Da gennaio a marzo gli alberi di Riisitunturi sono coperti da uno spesso strato di neve. Nel canyon di Korouoma ci sono cascate ghiacciate, le più alte di circa 40 metri. Ognuno dei due luoghi si visita a piedi in un giorno. Parta al mattino, perché le giornate sono corte.',
      seasonSummer: 'In estate può camminare a Korouoma e salire a piedi a Riisitunturi per vedere i laghi. Se piove, può visitare la galleria e il negozio di fabbrica di Pentik.',
      planTitle: 'Organizzare un viaggio a Posio',
      planGetting: 'Le serve un’auto. Rovaniemi dista circa due ore e Ruka circa un’ora. Può venire in giornata da entrambe.',
      planStay: "Un giorno basta per il parco nazionale o il canyon e per il negozio di Pentik. Porti cibo e acqua, perché i caffè sono pochi. Gli alberi innevati si vedono meglio da gennaio a marzo.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda e Kemi stagione per stagione',
      seasonWinter: "A Kemi può salire a bordo del rompighiaccio Sampo. Si può galleggiare in mare in tuta di sopravvivenza, ma solo se si è alti almeno 140 cm. Nell’area SnowCastle c’è una sala di neve aperta tutto l’anno e, in inverno, un parco di neve. Il castello di neve non viene più costruito.",
      seasonSummer: "A Kukkolankoski vede come si tirano su i coregoni con un guadino dal manico lungo. Nel Tornio si pesca il salmone. Al Green Zone Golf gioca in Finlandia e in Svezia durante lo stesso giro.",
      planTitle: 'Organizzare un viaggio a Tornio',
      planGetting: "Dall’aeroporto di Kemi-Tornio ci vogliono circa 10 minuti per Kemi e circa 25 minuti per Tornio. Da Tornio passa il confine a piedi e arriva a Haparanda, in Svezia.",
      planStay: 'Bastano una o due notti. In inverno ha tempo per il rompighiaccio e il parco di neve. In estate può andare al fiume e giocare a golf. L’IKEA di Haparanda è proprio accanto al confine.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto stagione per stagione',
      seasonWinter: 'Pyhä ha piste ripide e piste dolci per i bambini. Da Luosto un trenino della neve porta alla miniera di ametista di Lampivaara. Tra i due paesi c’è un parco nazionale dove si può fare sci di fondo.',
      seasonSummer: "In estate può camminare fino alla gola di Isokuru, profonda circa 220 metri. Sul percorso ci sono passerelle di legno e scale. Alla miniera di ametista può scavare con le Sue mani e tenere una pietra.",
      planTitle: 'Organizzare un viaggio a Pyhä-Luosto',
      planGetting: "Dall’aeroporto di Rovaniemi ci vogliono circa 1,5 ore. Pyhä e Luosto sono due paesi diversi, a circa mezz’ora d’auto l’uno dall’altro. Scelga il paese prima di prenotare.",
      planStay: 'Scelga Pyhä se vuole sciare. Scelga Luosto se vuole camminare e cercare ametiste. Bastano due o tre notti. Da entrambi i paesi partono sentieri segnati verso il parco nazionale.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi stagione per stagione',
      seasonWinter: 'Può pescare sul ghiaccio sul lago, vicino al centro, e guidare Lei la slitta con gli husky. Nel piccolo villaggio di Babbo Natale incontra Babbo Natale. Le piste di Suomu sono a circa 40 minuti d’auto.',
      seasonSummer: "Nelle strade della città ci sono grandi sculture di legno. Vengono realizzate dal 1985 durante la settimana internazionale di scultura del legno. Sul lago può andare in barca e pescare.",
      planTitle: 'Organizzare un viaggio a Kemijärvi',
      planGetting: "Un treno notturno al giorno va da Helsinki fino a Kemijärvi. Da Rovaniemi ci vuole circa un’ora in auto. Pyhä dista 50 chilometri.",
      planStay: 'Kemijärvi fa per Lei se arriva in treno e cerca tranquillità. Pyhä e Suomu sono a breve distanza in auto. Bastano una o due notti.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Che cosa significa qui avventura artica',
      covers: "Le uscite in motoslitta durano da un paio d’ore a un giorno intero. Può guidare un kart su un lago ghiacciato, scalare una cascata ghiacciata a Korouoma o dormire in un hotel di neve. A Kemi può salire a bordo di un rompighiaccio. In estate può fare rafting sul fiume Kitkajoki.",
      whenToGo: 'La maggior parte delle escursioni si fa da novembre a marzo, quando ci sono abbastanza neve e ghiaccio. Il rafting si fa dalla primavera all’autunno. Gli hotel di neve sono aperti solo in inverno.',
      chooseTitle: 'Scegliere l\'escursione di avventura',
      choosing: 'Scelga prima la durata. Un’uscita breve va bene se non ha mai guidato una motoslitta. Un’uscita lunga La porta più lontano. Chi guida la motoslitta deve avere la patente. I bambini stanno spesso seduti nella slitta della guida. Per l’arrampicata su ghiaccio c’è una guida e l’attrezzatura è inclusa nel prezzo, ma serve una buona forma fisica.',
      bring: "Riceve una tuta, stivali, guanti e casco. Sotto indossi intimo di lana o tecnico e una maglia calda. Porti un berretto sottile che stia sotto il casco. Non dimentichi la patente se guida Lei. Tenga il telefono in una tasca interna, perché al freddo la batteria si scarica in fretta.",
    },
    animals: {
      coversTitle: 'Incontrare gli animali dell\'Artico',
      covers: 'Può andare in slitta con gli husky, visitare una fattoria di husky o di renne oppure osservare gli orsi da un capanno a Kuusamo. Nel parco faunistico di Ranua vede orsi polari, linci e ghiottoni. A Inari può far visita a una famiglia sami di allevatori di renne.',
      whenToGo: "Le gite in slitta si fanno da novembre ad aprile, quando a terra c’è la neve. Le fattorie di husky sono aperte anche in estate. Gli orsi si osservano dalla primavera all’inizio dell’autunno.",
      chooseTitle: 'Scegliere l\'esperienza con gli animali',
      choosing: 'Decida prima se vuole guidare Lei o farsi portare. Se guida Lei, di solito due persone condividono la slitta e ogni tanto si scambiano di posto. Un giro breve e una visita alla fattoria vanno bene per i bambini piccoli. La slitta con le renne va piano ed è tranquilla.',
      bring: 'Per il giro in slitta riceve una tuta. Porti guanti con cui può usare la macchina fotografica. Nel capanno di osservazione degli orsi si sta seduti e fermi per molte ore, quindi indossi abiti caldi. È vietato usare il flash.',
    },
    'northern-lights': {
      coversTitle: 'Come funziona la caccia all\'aurora boreale in Lapponia',
      covers: "La guida controlla le previsioni e La porta dove il cielo è sereno. Può andare in autobus, in motoslitta o con le ciaspole. Nelle uscite fotografiche la guida La aiuta con la macchina fotografica.",
      whenToGo: "L’aurora boreale si può vedere da settembre ad aprile. Il cielo deve essere buio e sereno. Non compare ogni sera, quindi metta in conto due o tre serate.",
      chooseTitle: 'Scegliere l\'uscita per l\'aurora boreale',
      choosing: "Scelga l’autobus se il tempo è incerto. In autobus la guida può andare lontano in cerca di cielo sereno. Scelga un’uscita fotografica se vuole belle foto. Con le ciaspole e in motoslitta arriva in un posto tranquillo, ma non altrettanto lontano.",
      bring: "Si sta fuori a lungo, quindi si copra più che di giorno. Chieda se Le danno una tuta. Porti calze di lana, guanti caldi e una batteria di riserva. Per la macchina fotografica serve un treppiede. Non usi una torcia forte, perché disturba gli altri.",
    },
    'winter-sports': {
      coversTitle: 'Sci e sport sulla neve in Lapponia',
      covers: "Può fare sci alpino a Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto e Suomu e sull’Ounasvaara, a Rovaniemi. Può anche fare sci di fondo, camminare con le ciaspole e andare in fatbike.",
      whenToGo: 'Ruka e Levi di solito aprono alcune piste già a ottobre. Nella maggior parte delle località si può sciare da novembre o dicembre ad aprile. A marzo e ad aprile c’è molta neve e le giornate sono luminose.',
      chooseTitle: 'Scegliere la stazione',
      choosing: "Levi è a un quarto d’ora dall’aeroporto ed è la stazione con più vita notturna. Ylläs ha discese lunghe e molte piste di fondo. A Ruka si alloggia accanto alle piste. Pyhä è adatta alle famiglie. Ounasvaara si raggiunge dal centro di Rovaniemi, e Suomu è tranquilla.",
      bring: "In ogni stazione può noleggiare gli sci o la tavola. Porti la maschera da sci e una protezione per il viso, perché sul fjell c’è vento. Controlli lo stato delle piste di fondo prima di partire.",
    },
    wellness: {
      coversTitle: 'Sauna e benessere artico',
      covers: 'La sauna a fumo di Kiilopää viene scaldata per ore, e il vapore è morbido. Dopo la sauna può fare il bagno nel buco nel ghiaccio. Per il galleggiamento riceve una tuta di sopravvivenza e galleggia all’asciutto in mezzo ai ghiacci.',
      whenToGo: "In sauna si può andare tutto l’anno. Il bagno nel ghiaccio e il galleggiamento si fanno in inverno. La sauna a fumo è aperta solo in certi orari, quindi li controlli prima di partire.",
      chooseTitle: 'Scegliere l\'esperienza di sauna',
      choosing: 'Scelga la sauna a fumo se vuole provare il modo antico di fare la sauna. Il bagno nel ghiaccio non è obbligatorio. Scelga il galleggiamento se vuole stare nell’acqua gelata senza bagnarsi.',
      bring: 'Porti il costume da bagno e un asciugamano. Spesso si possono anche noleggiare. Chieda se in sauna si usa il costume. Preveda il tempo per raffreddarsi con calma.',
    },
    culture: {
      coversTitle: 'Eredità sami, Babbo Natale e il racconto artico',
      covers: "Può visitare il museo sami Siida a Inari e Samiland a Levi. A Rovaniemi ci sono il Villaggio di Babbo Natale, SantaPark e l’Arktikum. In inverno può visitare un villaggio di neve.",
      whenToGo: 'I musei sono aperti tutto l’anno, ma Siida è chiuso la domenica da ottobre a maggio. SantaPark è aperto fino al 23 gennaio 2027 e di nuovo dal 2 luglio al 14 agosto 2027. I villaggi di neve sono aperti da dicembre ad aprile. A Tankavaara può cercare l’oro, e la miniera di ametista di Lampivaara si visita in estate e in inverno.',
      chooseTitle: 'Scegliere la visita culturale',
      choosing: "Se vuole saperne di più sui Sami, vada a Siida e da una famiglia di allevatori di renne a Inari. Con i bambini vada al Villaggio di Babbo Natale o a SantaPark. L’Arktikum parla dell’aurora boreale e della vita al nord.",
      bring: 'Per Siida calcoli almeno mezza giornata. In un villaggio di neve si gela anche all’interno, quindi tenga addosso gli abiti da esterno. A Tankavaara può tenere l’oro che trova. A Lampivaara può tenere un’ametista.',
    },
    summer: {
      coversTitle: 'La Lapponia nei mesi di luce',
      covers: 'Nei parchi nazionali può camminare su sentieri brevi o lungo gli 81 chilometri del Karhunkierros. Può andare in canoa di notte sul lago Inari, in mountain bike a Levi e giocare a golf quando il sole non tramonta.',
      whenToGo: 'L’estate va da giugno ad agosto. Alla festa di mezza estate il sole non tramonta. Le more artiche maturano a fine luglio. A settembre ci sono i colori dell’autunno e poche zanzare, e si può vedere di nuovo l’aurora boreale.',
      chooseTitle: 'Scegliere il viaggio estivo',
      choosing: 'Per una camminata in giornata può partire dal paese senza permesso. Per un trekking lungo Le servono una mappa e un programma. I rifugi aperti sono gratuiti, ma non si possono prenotare. Per le rapide e per la prima uscita in canoa conviene prendere una guida.',
      bring: 'Le zanzare sono più numerose a luglio. Porti un repellente e una retina per la testa. Porti una mascherina per dormire, perché di notte c’è luce. Le scarpe devono resistere all’acqua, perché le passerelle possono essere bagnate.',
    },
    food: {
      coversTitle: 'Mangiare nel nord',
      covers: "Nella capanna chiamata kota si cucina sul fuoco aperto. Spesso ci sono renna, pesce e pane. Può anche andare con una guida a raccogliere bacche e funghi. A Kukkolankoski può mangiare il coregone pescato nelle rapide.",
      whenToGo: "Si può mangiare accanto al falò tutto l’anno. Le bacche ci sono da luglio e i funghi da agosto. A Kukkolankoski i coregoni si pescano in estate.",
      chooseTitle: 'Scegliere l\'esperienza gastronomica',
      choosing: 'A una cena in kota di solito tutti mangiano la stessa cosa, e la serata dura qualche ora. Nell’uscita per le bacche la guida spiega che cosa si può mangiare senza rischi. Per nessuna delle due serve una buona forma fisica.',
      bring: "Segnali le allergie quando prenota. Indossi abiti caldi, perché nella kota fa freddo se ci si siede lontano dal fuoco. Bacche e funghi si possono raccogliere nel bosco senza permesso.",
    },
    fishing: {
      coversTitle: 'Pescare in tre tipi di acqua',
      covers: "In inverno può pescare sul ghiaccio di un lago. In estate può pescare il salmone nel Tornio, ma Le serve un permesso. A Kirkenes, in Norvegia, può uscire a pescare il granchio reale. Permessi e regole sono nella nostra guida alla pesca.",
      whenToGo: "Si può pescare sul ghiaccio da dicembre ad aprile. La pesca al salmone è permessa solo per una parte dell’estate, e le date vengono decise ogni anno. Le uscite al granchio reale ci sono in estate e in inverno.",
      chooseTitle: 'Scegliere l\'uscita di pesca',
      choosing: "L’uscita di pesca sul ghiaccio è la più facile. La guida fa il foro nel ghiaccio, porta l’attrezzatura e spesso offre da mangiare accanto al falò. La pesca al salmone richiede un permesso ed esperienza. Nell’uscita al granchio reale ci si sposta in barca o in motoslitta e alla fine si mangiano i granchi.",
      bring: 'Nelle uscite guidate riceve l’attrezzatura. Se pesca per conto Suo, controlli le regole prima di partire. Cambiano ogni anno. Senza guida vada sul ghiaccio solo se sa che regge.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'In che cosa differiscono le dieci destinazioni',
      lead: 'Rovaniemi ha il maggior numero di escursioni, e ci si arriva in aereo e con il treno notturno. A Levi e a Ruka si alloggia vicino alle piste. Ylläs e Saariselkä sono più tranquille. A Inari può conoscere la cultura sami. Posio, Tornio e Kemijärvi vanno bene se vuole evitare la folla.',
      note: "Le distanze sono lunghe. Tra due luoghi possono esserci due ore d’auto. Per una vacanza breve scelga un solo luogo. In una settimana ha tempo per due.",
    },
    catList: {
      leadTitle: 'Scegliere per attività invece che per luogo',
      lead: 'Scelga prima l’attività e poi il luogo. Ogni pagina spiega quando ci sono le escursioni, in che cosa sono diverse e che cosa portare.',
      note: "Neve e ghiaccio ci sono da novembre ad aprile. Si può camminare e andare in canoa da giugno ad agosto. L’aurora boreale si può vedere da settembre ad aprile. Gli orsi si osservano in estate.",
    },
  },
};

export default guides;
