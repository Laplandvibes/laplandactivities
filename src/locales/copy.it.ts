import type { SectionCopy } from './types'
import uusi from './kalastus/it'

const it: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: 'Scelga come pescare', ice: 'Pesca sul ghiaccio', iceSub: 'È gratis e non serve un permesso. Porti una trivella e una canna corta.', rivers: 'Fiumi di salmone e temolo', riversSub: 'Serve un permesso. Nell’estate 2026 si poteva pescare il salmone sul Tornio, ma non sul Teno.', norway: 'Mare e granchio reale', norwaySub: 'In mare può pescare per conto Suo. Il granchio reale si pesca solo con una guida.' },
    metaTitle: 'Pesca in Lapponia e nell\'oceano Artico',
    metaDescription: "La pesca sul ghiaccio è gratuita, i fiumi da salmone come il Tornio richiedono un permesso e il granchio reale si pesca in Norvegia con guida. Regole e costi.",
    verifyBanner: 'Le regole cambiano ogni anno. Controlli le condizioni del Suo permesso prima di pescare. Le fonti sono accanto ai testi.',
    readMore: "Continua a leggere",
    hero: {
      eyebrow: 'Lapponia finlandese, Norvegia artica',
      title: 'Pesca in Lapponia e nell\'oceano Artico',
      sub: 'La pesca sul ghiaccio è gratuita e senza permesso. Per i fiumi da salmone serve un permesso. Il granchio reale si pesca in Norvegia con una guida. Qui trova i fiumi, i costi e le regole.',
      ctaBook: 'Prenota un\'uscita guidata di pesca sul ghiaccio',
      ctaRules: 'Permessi e regole →',
      trustLine: 'I dati vengono da eräluvat.fi, da fiskeridir.no e dal ministero finlandese dell’Agricoltura e delle Foreste. Controlli le regole del Suo luogo di pesca prima di partire.',
    },
    eyebrows: {
      eco: 'Popolazioni ittiche',
      freshwater: 'Fiumi e laghi',
      legal: 'Permessi',
      liability: "Regole 2026",
      explore: 'Leggi di più',
    },
    imageAlts: {
      river: 'Largo fiume da salmone in Lapponia sotto il sole di mezzanotte',
      ice: 'Foro di pesca e trivella su un lago ghiacciato in Lapponia',
      kingCrab: 'Nasse per granchi su un molo di legno in riva a un fiordo innevato in Norvegia',
    },
    eco: {
      title: 'Il pesce viene prima',
      lead: 'In alcuni fiumi ci sono troppo pochi salmoni. Per questo lì la pesca è vietata o strettamente limitata.',
      stories: [
        {
          title: 'Troppo pochi salmoni nel Teno',
          body: 'Un tempo il Teno era uno dei più grandi fiumi da salmone del mondo. I salmoni sono diminuiti così tanto che nel 2021 Finlandia e Norvegia ne hanno vietato la pesca. Il divieto è continuato nell’estate 2026. Le regole per l’estate 2027 non sono ancora state decise. Nell’estate 2026 temoli e coregoni si potevano pescare con un permesso.',
        },
        {
          title: 'Il salmone rosa non appartiene a queste acque',
          body: 'Il salmone rosa è un pesce del Pacifico. Fu portato in Russia negli anni 1950 e ora risale il Teno e il Näätämö negli anni dispari. In Finlandia è una specie aliena. Se prende un salmone rosa, non lo rilasci. Segnali la cattura.',
        },
        {
          title: 'Il granchio reale si è diffuso in Norvegia',
          body: 'Il granchio reale fu portato dal Pacifico nel mare di Barents e si diffuse lungo la costa norvegese. A est una quota ne limita la pesca. A ovest si può pescare liberamente, perché non si diffonda ancora di più.',
        },
        {
          title: 'I salmoni sono tornati nel Tornio',
          body: 'Il Tornio scorre libero, senza dighe. Per questo la popolazione di salmoni si è ripresa. Nell’estate 2026 ogni pescatore poteva trattenere al massimo due salmoni in tutta la stagione.',
        },
      ],
    },
    firstThings: {
      title: 'Due cose da sistemare prima',
      body1: "Chi pesca con esca artificiale, ha almeno 18 anni ed è nato nel 1959 o dopo deve pagare la tassa nazionale di pesca. Nel 2026 e nel 2027 costa 47 € all’anno, 16 € a settimana o 6 € al giorno. Gli altri non la pagano. Con la tassa può pescare con esca artificiale e una sola canna. Per le rapide, i siti speciali e più canne Le serve anche un permesso.",
      body2: 'La pesca con il galleggiante e la pesca sul ghiaccio si possono praticare senza tassa e senza permesso. Questo non vale per le rapide dei fiumi da salmone né per i luoghi vietati. Le misure minime sono diverse nel sud e nel nord della Lapponia. Controlli il Suo luogo di pesca sulla mappa.',
      feeLink: 'Paga la tassa nazionale di pesca, eräluvat.fi',
      mapLink: 'Vedi le limitazioni sulla mappa, kalastusrajoitus.fi',
    },
    rivers: {
      title: 'I fiumi',
      lead: 'Ecco sei luoghi. I dati sono dell’estate 2026 e vengono fissati di nuovo ogni anno. Prima di pescare li controlli dal link di ogni scheda.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Regole 2027 in arrivo',
          body: 'Nell’estate 2026 qui si poteva pescare il salmone, mentre sul Teno era vietato. Il fiume segna il confine tra Finlandia e Svezia. Ci sono buoni posti a Pello, Kolari, Muonio ed Enontekiö. Nell’estate 2026 si poteva pescare il salmone dall’8 giugno al 25 agosto, con regole più severe dal 16 agosto.',
          crNote: 'Rilasci tutte le trote. Quando ha preso due salmoni, smetta di pescare il salmone.',
          officialLabel: 'Compra il permesso, eräluvat.fi area 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Regole 2027 in arrivo',
          body: 'Le regole per l’estate 2027 non sono ancora state decise. Nell’estate 2026 la pesca al salmone era vietata, ma si potevano pescare a mosca temoli, coregoni e trote. Il permesso costava 20 € al giorno. Lo acquisti solo su tenonkalaluvat.fi.',
          crNote: 'È vietato trattenere salmoni e salmerini. Se prende un salmone per sbaglio, lo rilasci subito.',
          officialLabel: 'Compra il permesso, tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Temolo e trota',
          body: 'Il fiume scorre per circa 300 km da Enontekiö a Rovaniemi. Qui può prendere temoli e trote, ma non salmoni. Nelle rapide è vietato pescare con la canna o sul ghiaccio senza permesso. Deve pagare la tassa nazionale di pesca e avere un permesso di Metsähallitus.',
          crNote: 'La trota è protetta dal 1º settembre al 30 novembre. Il temolo è protetto dal 1º aprile al 31 maggio nella parte sud del fiume, a sud del 67º parallelo.',
          officialLabel: 'Compra il permesso, eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Temolo e trota, lunedì chiuso',
          body: 'Il fiume sfocia nel lago Inari, e qui si cerca anche l’oro. Nell’estate 2026 si poteva pescare tra Toloskoski e Appisjokisuu dal 17 giugno al 31 agosto. Il lunedì la pesca era vietata.',
          crNote: 'Se una trota ha la pinna adiposa e misura meno di 50 cm, la rilasci. La trota è protetta dal 1º settembre al 30 novembre.',
          officialLabel: 'Compra il permesso, eräluvat.fi area 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Salmone e trota',
          body: 'Un fiume da salmone nel sud della Lapponia. Ogni giorno può trattenere un salmone e al massimo tre salmonidi in tutto. In estate la pesca è vietata dalle 19:00 del lunedì alle 19:00 del martedì. In autunno il fiume è chiuso dal 1º settembre al 30 novembre.',
          crNote: 'Tenga solo quello che mangia. Rilasci il resto.',
          officialLabel: 'Leggi le regole, simojoki.com',
        },
        {
          name: 'Fiumi nella natura selvaggia',
          badge: 'Temolo e trota',
          body: 'Il Lutto e il Suomujoki sono nella zona del parco nazionale Urho Kekkonen. Il Käkkälö e il Pöyris sono nella parte alta dell’Ounasjoki. Bisogna arrivarci a piedi. È permessa solo la pesca a mosca, con un permesso di Metsähallitus. Controlli l’area del permesso prima di partire.',
          crNote: 'I pesci sono pochi e crescono lentamente. Ne rilasci la maggior parte.',
          officialLabel: 'Compra il permesso, eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'I laghi',
      body: 'Il lago Inari è il terzo lago più grande della Finlandia. Qui può prendere temoli, persici e coregoni. Il salmerino deve misurare almeno 45 cm. Il lago è grande e ventoso, quindi ci vada con una guida. L’Ounasjärvi e i laghi di Levi sono più facili. Su tutti questi laghi la pesca sul ghiaccio è gratuita.',
    },
    tornioBox: {
      title: 'Salmone del Tornio, prima di lanciare',
      facts: [
        { value: "8 giu–25 ago", label: "Pesca al salmone nell’estate 2026, inizio alle 19:00" },
        { value: "1", label: "salmone al giorno" },
        { value: "2", label: "salmoni in tutta l’estate" },
        { value: "50 cm", label: "misura minima del salmone" },
      ],
      items: [
        { label: "Due salmoni presi", text: "La pesca al salmone finisce per quest’anno." },
        { label: "Chiusura settimanale", text: "Dalle 19:00 della domenica alle 19:00 del lunedì." },
        { label: "16–25 ago", text: "Usi solo mosca o esca artificiale e un amo senza ardiglione. Rilasci subito i salmoni oltre i 65 cm." },
        { label: "Trota", text: "Rilasci tutte le trote, vive o morte." },
        { label: "Temolo", text: "Almeno 35 cm in tutto il fiume. Pesca vietata dal 1º aprile al 31 maggio." },
        { label: "Dalla barca", text: "Al massimo quattro canne. Il raffio è vietato." },
        { label: "Segnalazione di cattura", text: "Invii la segnalazione entro 14 giorni. Indichi anche i pesci che ha rilasciato." },
        { label: "Permessi", text: "Le servono il permesso dell’area 2502 e la tassa nazionale di pesca." },
      ],
      verifyLine: 'Queste regole sono state stabilite per l’estate 2026 e valgono fino al 31 maggio 2027. Le regole per l’estate 2027 vengono decise in primavera. Le controlli su eräluvat.fi prima del viaggio.',
      ctaStay: 'Vedi gli alloggi a Pello',
    },
    iceFishing: {
      title: 'Pesca sul ghiaccio, la via d\'ingresso facile',
      body: 'La pesca sul ghiaccio è facile. Le serve una sola canna corta e non paga nulla. È adatta a tutte le età. Nelle rapide e nelle zone vietate non si può pescare sul ghiaccio. Se usa più canne o una rete, Le serve un permesso. Nel lago Inari, nell’Ounasjärvi e nei laghi di Levi può prendere persici, coregoni e temoli.',
      safetyTitle: 'Capire se il ghiaccio è sicuro',
      safetyBody: 'Il ghiaccio è debole alla foce dei fiumi, vicino alle rapide e sui laghi artificiali. Misuri lo spessore del ghiaccio prima di camminarci sopra. Su un lago grande vada con una guida. Non vada sul ghiaccio da solo.',
      cta: 'Prenota un\'uscita guidata di pesca sul ghiaccio',
    },
    licenses: {
      title: 'Licenze e permessi',
      fee: "Nel 2026 e nel 2027 la tassa nazionale di pesca costa 47 € all’anno, 16 € a settimana o 6 € al giorno. La paga chi ha almeno 18 anni e pesca con esca artificiale. Chi è nato nel 1958 o prima non la paga. Porti con sé la ricevuta.",
      freeRights: 'La pesca con il galleggiante, la pesca sul ghiaccio e la pesca a jigging dell’aringa sono gratuite per tutti. Nelle rapide e nei luoghi vietati non si possono praticare senza permesso.',
      waterPermits: 'Con la tassa nazionale di pesca può pescare con esca artificiale e una sola canna. Per le rapide, i siti speciali e più canne Le serve un permesso a parte. I permessi per le acque dello Stato sono su eräluvat.fi. Altrove il permesso lo vende l’associazione di pesca locale. Il Teno e il Tornio hanno ciascuno il proprio permesso.',
      sizesTitle: 'Misura minima dei pesci',
      sizes: [
        'Salmone 60 cm, 50 cm nel nord della baia di Botnia. Protetto nei fiumi dal 1º settembre al 30 novembre.',
        'Trota con la pinna adiposa 50 cm a nord del 67º parallelo e 60 cm a sud. In mare completamente protetta.',
        'Temolo 30 cm a nord del 67º parallelo e 35 cm a sud. Al sud protetto dal 1º aprile al 31 maggio.',
        'Lucioperca 42 cm. Per luccio e persico non c’è una misura minima.',
        'Salmerino 45 cm nel lago Inari. Per il coregone non c’è una misura minima.',
        'L’autorità regionale (elinvoimakeskus) può fissare un limite più severo per un fiume o un lago. In quel caso vale quello.',
      ],
      alwaysCheck: 'Controlli tutte le limitazioni e le decisioni delle autorità regionali sulla mappa del sito kalastusrajoitus.fi.',
    },
    teno: {
      title: 'Il Teno, in dettaglio',
      body: 'Il Teno segna il confine tra Finlandia e Norvegia. La pesca al salmone è vietata dal 2021, e la decisione viene presa ogni anno. Per l’estate 2027 non c’è ancora una decisione. Controlli tenonkalatalousalue.fi prima del viaggio.',
      whatYouCan: 'Nell’estate 2026 si potevano pescare a mosca temoli, coregoni e trote dal 10 giugno al 10 agosto, e fino al 20 agosto in zone indicate a parte. Il permesso costava 20 € al giorno per gli adulti e 10 € per chi aveva meno di 18 anni. Serviva anche la tassa nazionale di pesca.',
      warnThirdParty: 'Compri il permesso solo su tenonkalaluvat.fi. Un permesso comprato altrove non è valido.',
    },
    norway: {
      title: 'Pesca in mare e granchio reale in Norvegia',
      seaBody: 'In Norvegia può pescare gratis in mare con la canna o con la lenza a mano. Non può usare reti e nasse. È vietato vendere il pescato. Il merluzzo deve misurare almeno 44 cm in mare aperto e 55 cm vicino alla costa. L’halibut deve misurare almeno 84 cm, e un halibut di oltre 2 metri va rilasciato. Resti a 100 metri dagli allevamenti di pesce e indossi il giubbotto di salvataggio.',
      exportTitle: 'Portare il pesce a casa',
      exportBody: "Può mangiare il pesce in Norvegia. Può portarlo a casa solo se ha pescato con un’impresa registrata. Il limite è di 10 kg due volte all’anno. Un pesce trofeo non si può portare via in aggiunta al limite. L’impresa Le dà un documento per la frontiera. Per pescare bisogna avere almeno 12 anni.",
      crabTitle: 'Granchio reale solo con una guida',
      crabBody: 'I turisti non possono pescare il granchio reale per conto proprio. Prenoti un’uscita con un’impresa autorizzata. Ce ne sono a Kirkenes e nel Varanger. La guida spiega di quale misura si possono prendere i granchi.',
      cta: 'Vedi le uscite al granchio reale',
      ribLabel: 'Uscita in barca in estate',
      carNote: 'Se va in Norvegia con un’auto a noleggio, chieda prima il permesso all’autonoleggio. Potrebbe doverlo pagare.',
    },
    gettingThere: {
      title: 'Come arrivare e noleggiare un\'auto',
      body: 'Le serve un’auto, perché i fiumi sono lontani dagli aeroporti. Voli a Rovaniemi se va sul Tornio. Voli a Kittilä se va a Kolari o a Muonio. Da Ivalo può andare in auto a Inari, Utsjoki e Kirkenes. Avvisi l’autonoleggio se va in Norvegia.',
      cta: 'Noleggia un’auto a Rovaniemi',
    },
    gear: {
      title: 'Cosa mettere in valigia',
      body: 'In estate Le servono i waders, perché l’acqua è fredda per tutta l’estate, e un repellente per le zanzare. In inverno Le servono abiti caldi, una trivella e qualcosa su cui sedersi. Per la pesca sul ghiaccio bastano una canna corta, qualche esca e un thermos.',
    },
    season: {
      title: 'La stagione in breve',
      rows: [
        { period: 'gen–apr', what: 'Il periodo migliore per la pesca sul ghiaccio.' },
        { period: 'apr–mag', what: 'Il temolo è protetto nel sud della Lapponia dal 1º aprile al 31 maggio.' },
        { period: 'giugno', what: 'I fiumi aprono. Nel 2026 la pesca al salmone sul Tornio è iniziata l’8 giugno. Il Teno è rimasto chiuso alla pesca al salmone.' },
        { period: 'lug–metà ago', what: 'Il periodo migliore per il salmone sul Tornio e sul Simojoki.' },
        { period: '16–25 ago', what: 'Sul Tornio solo mosca o esca artificiale e amo senza ardiglione. I salmoni oltre i 65 cm vanno rilasciati.' },
        { period: '1 set–30 nov', what: 'Trota e salmone sono protetti nei fiumi.' },
        { period: 'Fonti', what: 'Le date sono dell’estate 2026 e vengono da eräluvat.fi, valtioneuvosto.fi e simojoki.com.' },
      ],
    },
    faq: {
      title: 'Domande frequenti sulla pesca in Lapponia',
      items: [
        {
          q: 'Serve un permesso per la pesca sul ghiaccio?',
          a: 'No, se pesca con una sola canna su un lago normale. Nelle rapide e nelle zone vietate non si può pescare sul ghiaccio. Per una rete o più canne serve un permesso.',
        },
        {
          q: 'Posso pescare il salmone nel Teno nel 2027?',
          a: 'Non è ancora deciso. Nell’estate 2026 la pesca al salmone era vietata, e Finlandia e Norvegia lo avevano deciso in primavera. Controlli le regole del 2027 su tenonkalatalousalue.fi prima del viaggio.',
        },
        {
          q: 'Quanti salmoni posso trattenere sul Tornio?',
          a: 'Nell’estate 2026 poteva trattenere un salmone al giorno e due in tutta l’estate. Il salmone doveva misurare almeno 50 cm. Controlli le regole del 2027 su eräluvat.fi.',
        },
        {
          q: 'Posso portare a casa il mio pescato dalla Norvegia?',
          a: "Sì, se ha pescato con un’impresa registrata. Il limite è di 10 kg due volte all’anno. Non può portare oltre confine il pesce di mare che ha pescato per conto Suo.",
        },
        {
          q: 'Posso catturare il granchio reale da solo?',
          a: 'No. Prenoti un’uscita con un’impresa autorizzata. Ce ne sono a Kirkenes e nel Varanger.',
        },
        {
          q: 'Chi paga la tassa nazionale di pesca?',
          a: "Chi ha almeno 18 anni e pesca con esca artificiale. Nel 2026 e nel 2027 la tassa costa 47 € all’anno, 16 € a settimana o 6 € al giorno. Chi è nato nel 1958 o prima non la paga.",
        },
        {
          q: 'Dove posso pescare il salmone in Lapponia?',
          a: 'Sul Tornio e sul Simojoki. Nell’estate 2026 si poteva pescare il salmone sul Tornio dall’8 giugno al 25 agosto, con regole più severe dal 16 agosto. Il Teno era allora chiuso alla pesca al salmone. Controlli le nuove regole prima del viaggio.',
        },
        {
          q: 'Perché la misura minima cambia da un posto all’altro?',
          a: 'Al nord i pesci crescono più lentamente. Il temolo deve misurare almeno 30 cm a nord del 67º parallelo e almeno 35 cm a sud. Una trota con la pinna adiposa deve misurare almeno 50 cm al nord.',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Tutti i tour di pesca',
        blurb: 'Uscite per la pesca sul ghiaccio, il salmone e il granchio reale.',
      },
      {
        title: 'Fiumi e laghi della Lapponia',
        blurb: 'La natura, da leggere su LaplandNature.',
      },
      {
        title: 'Norvegia settentrionale',
        blurb: 'Come arrivare a Kirkenes.',
      },
    ],
  },
  nav: {
    home: 'Home', destinations: 'Destinazioni', categories: 'Categorie', about: 'Chi siamo', fishing: 'Pesca',
    bookCta: 'Sfogli i tour', bookCtaShort: 'Sfogli i tour', allDestinations: 'Tutte le destinazioni →', allCategories: 'Tutte le categorie →',
  },
  hero: {
    h1: "Prenoti escursioni e attività in Lapponia.",
    sledLine: "Guidi Lei la slitta.",
    eyebrowWinter: "L’inverno nella Lapponia finlandese",
    leadWinter: "Husky, motoslitte, aurora boreale e saune. L’escursione è organizzata da un’azienda locale.",
    eyebrow: 'L’estate nella Lapponia finlandese',
    lead: "Cammini, vada in canoa e provi la sauna a fumo quando il sole non tramonta. L’escursione è organizzata da un’azienda locale.",
    primaryCta: 'Sfogli i tour', secondaryCta: 'Scelga la destinazione',
    stayNearby: 'Alloggio vicino', stayNearbyDesc: 'Hotel e baite',
    rentCar: 'Noleggi un\'auto', rentCarDesc: 'Dall\'aeroporto di Rovaniemi',
    auroraTours: 'Tour aurora boreale', auroraToursDesc: 'In autobus, in motoslitta o a piedi',
    allCategories: 'Tutte le categorie', allCategoriesDesc: 'Nove temi',
    huskyReindeer: "Husky e renne",
    huskyReindeerDesc: "Giro in slitta o visita alla fattoria",
    snowmobileTours: "Safari in motoslitta",
    snowmobileToursDesc: "Davanti c’è la guida",
    summerAdventures: "Avventure estive",
    summerAdventuresDesc: "Camminate, canoa e pesca",
    scrollAria: 'Scorri fino alle categorie',


  },
  summerBand: {
    eyebrow: "Escursioni estive",
    h2: "Che cosa fare in Lapponia in estate",
    lead: "A giugno e a luglio c’è luce tutta la notte. Può camminare, andare in canoa e pescare. A settembre ci sono i colori dell’autunno. Prenoti presto le escursioni di luglio.",
    bookCta: 'Sfogli i tour', browseCta: 'Leggi la guida all’estate',
    imageKicker: 'Estate', imageH3: 'Vedi le escursioni estive',
    highlights: [
      { title: 'Escursioni in fjell', body: 'Pallas-Yllästunturi, Karhunkierros e il percorso tra Hetta e Pallas.' },
      { title: 'Canoa', body: 'Sul lago Inari può andare in canoa anche di notte.' },
      { title: 'Pesca al salmone', body: 'Sul Tornio a giugno e a luglio. Serve un permesso.' },
      { title: 'Escursioni di notte', body: 'Fotografi, cammini o vada in bicicletta quando il sole non tramonta.' },
    ],
    gygTitle: 'Escursioni popolari in questo momento', gygEyebrow: 'Prenotabili subito',
  },
  destPicks: {
    kicker: "La nostra selezione",
    h2: (n, place) => `${['', '', '', 'Tre', 'Quattro', 'Cinque', 'Sei'][n] || n} escursioni verificate a ${place}`,
    lede: (date) => `Il ${date} abbiamo aperto la pagina di ogni escursione per controllare che sia ancora in vendita. Prezzo e date libere sono sulla pagina del partner, perciò non li riportiamo qui.`,
    cta: "Vedi la disponibilità",
    disclosure: "Riceviamo una commissione se prenota dal link. Per Lei il prezzo è lo stesso.",
  },
  hotelsStrip: {
    kicker: 'Dove soggiornare', h2: "Alloggio in Lapponia",
    lead: "Guardi iglù di vetro, baite e hotel. Confronti i prezzi per le Sue date.",
    compareCta: 'Confronta gli hotel in Lapponia',
    lodging: [
      { name: 'Iglù di vetro', blurb: 'Vede il cielo dal letto.' },
      { name: 'Baite in riva al lago', blurb: 'Molte hanno una sauna privata e un pontile.' },
      { name: 'Accanto alle piste', blurb: 'Levi, Ylläs, Saariselkä, Pyhä e Ruka.' },
      { name: 'Hotel in città', blurb: 'A Rovaniemi, a Kemi e a Ivalo.' },
      { name: 'Baite con sauna a fumo', blurb: 'La sauna è buia e calda, e il vapore è morbido.' },
    ],
    comparePrices: 'Confronta i prezzi',
  },
  bookingCta: {
    eyebrow: "Servizi di aziende diverse", heading: "Alloggio e auto a noleggio in Lapponia",
    blurb: "La baita si prenota da Lomarengas e l’auto da DiscoverCars. LaplandVibes non organizza viaggi. Lei conclude il contratto direttamente con l’azienda.",
    activities: 'Attività', activitiesDesc: 'Husky, motoslitte, aurora boreale e pesca sul ghiaccio. Riceve subito la conferma da GetYourGuide.',
    browseTours: 'Sfogli i tour',
    stayNearby: 'Alloggio vicino', stayNearbyDesc: "Iglù di vetro, baite e hotel.",
    compareHotels: "Confronta gli alloggi",
    rentCar: 'Noleggi un\'auto', rentCarDesc: 'Dagli aeroporti di Rovaniemi, Kittilä, Ivalo e Kemi. Le gomme invernali sono incluse nel prezzo.',
    findBestPrice: 'Confronta i prezzi',
    disclaimer: 'In questa pagina ci sono link di partner. Riceviamo una commissione se prenota da questi link. Per Lei il prezzo è lo stesso.',
  },
  newsletter: {
    eyebrow: 'La newsletter #LaplandVibes', h2: 'Scopra quando prenotare le escursioni',
    lead: "Le diciamo quando si vede l’aurora boreale e quali escursioni si riempiono per prime. Inviamo la newsletter quando ci sono novità.",
    benefits: [
      { title: "Aurora boreale", body: "Quali mesi sono buoni e come si leggono le previsioni." },
      { title: 'Cosa è aperto ora', body: 'La stagione di husky, motoslitte e saune.' },
      { title: 'Nuove escursioni', body: 'Che cosa c’è di nuovo e quando si può prenotare.' },
    ],
    emailPlaceholder: 'Il Suo indirizzo e-mail', subscribeBtn: 'Iscriviti', subscribingBtn: 'Iscrizione…',
    successTitle: 'Ora confermi l’iscrizione.', successBody: 'Le abbiamo inviato un’e-mail. La apra e clicchi sul link.',
    alreadyTitle: 'Iscrizione già registrata', alreadyBody: 'Riceve la newsletter quando ci sono novità.',
    footnote: 'Può disiscriversi in qualsiasi momento.', errorFallback: 'L’iscrizione non è riuscita. Riprovi.',
  },
  activityCard: { findBook: 'Vedi e prenota', browseTours: 'Sfogli i tour', planVisit: 'Leggi di più' },
  home: {
    metaTitle: "Escursioni e attività in Lapponia",
    metaDescription: "Safari in motoslitta, slitte trainate dagli husky, caccia all'aurora boreale e saune a fumo a Rovaniemi, Levi, Ylläs, Saariselkä e altre sei destinazioni.",
    ogTitle: 'LaplandActivities · Esperienze artiche scelte con cura',
    categoriesKicker: 'Cosa fare', categoriesH2: 'Scelga la sua avventura',
    categoriesLead: "Scelga un tema per vedere escursioni e consigli.",
    activitiesLabel: 'attività', viewAllCategories: 'Vedi tutte le categorie',
    gygTitle: 'Escursioni con buone recensioni', gygEyebrow: 'Prenotabili ora',
    featuredKicker: 'I nostri consigli', featuredH2: 'Esperienze top', seeAllTours: 'Vedi tutte le escursioni',
    seasonsKicker: 'Stagioni', seasonsH2: 'Quattro stagioni di avventura', seasonsLead: 'In mesi diversi si possono fare cose diverse.',
    seasons: [
      { name: 'Inverno', months: 'nov – mar', blurb: 'Molta neve e serate buie. Vada in motoslitta e in slitta con gli husky e cerchi l’aurora boreale.', temp: '-15 a -5 °C' },
      { name: 'Primavera', months: 'apr – mag', blurb: 'Ancora neve, ma giornate luminose. Faccia sci alpino e sci di fondo e veda i piccoli delle renne a maggio.', temp: '-5 a +5 °C' },
      { name: 'Estate', months: 'giu – ago', blurb: 'Il sole non tramonta. Cammini, peschi e vada in canoa e in bicicletta.', temp: '+10 a +25 °C' },
      { name: 'Autunno', months: 'set – ott', blurb: 'I colori dell’autunno a settembre. Raccolga bacche e funghi e cerchi le prime aurore boreali.', temp: '+5 a -5 °C' },
    ],
    destinationsKicker: 'Dove andare', destinationsH2: 'Destinazioni', viewAll: 'Vedi tutto', activitiesShort: 'attività',
  },
  relatedSites: {
    kicker: 'I nostri altri siti',
    h2: 'Che altro serve per il viaggio?',
    lead: 'Su questi siti trova un alloggio e altre informazioni.',
    links: [
      { pre: 'Se vuole andare in slitta con gli husky, legga la', anchor: "guida ai safari con gli husky", post: '. Mette a confronto fattorie e prezzi.' },
      { pre: 'Se vuole andare in motoslitta, guardi', anchor: 'itinerari e prezzi dei safari in motoslitta', post: 'in Lapponia.' },
      { pre: 'Se vuole fare sci alpino, guardi', anchor: 'dove sciare in Lapponia', post: '.' },
      { pre: 'Se vuole stare nella natura, legga la pagina su', anchor: 'aurora boreale e parchi nazionali', post: '.' },
      { pre: 'Prima di prenotare le escursioni, guardi', anchor: 'dove alloggiare in Lapponia', post: '. Può scegliere tra iglù, baite e hotel.' },
    ],
  },
  faq: {
    kicker: 'Da sapere',
    h2: 'Attività in Lapponia, le risposte',
    lead: 'Ecco le domande più comuni dei viaggiatori.',
    items: [
      {
        q: 'Quali attività si possono fare in Lapponia?',
        a: 'In inverno può andare in slitta con gli husky o con le renne e in motoslitta, sciare, pescare sul ghiaccio e cercare l’aurora boreale. In estate può camminare, andare in canoa, pescare e cercare l’oro. Saune e musei sono aperti tutto l’anno.',
      },
      {
        q: 'Quando conviene venire in Lapponia?',
        a: 'Venga da novembre a marzo se vuole la neve e l’aurora boreale. Venga da giugno ad agosto se vuole camminare e andare in canoa. Ad aprile ci sono neve e molta luce. A settembre ci sono i colori dell’autunno e l’aurora boreale.',
      },
      {
        q: 'Quanto costano le attività in Lapponia?',
        a: 'Dipende dall’escursione e dalla sua durata. Le più economiche sono un giro breve in slitta con le renne o un’escursione in autobus. Una lunga uscita con gli husky o in motoslitta costa di più, ma spesso tuta, stivali e guida sono inclusi nel prezzo. Vede il prezzo prima di pagare.',
      },
      {
        q: 'Le attività in Lapponia sono adatte ai bambini piccoli?',
        a: 'Sì, molte. Per i più piccoli vanno bene un giro breve in slitta con le renne, una fattoria di husky, lo slittino e Babbo Natale. Nelle uscite in motoslitta i bambini stanno seduti in una slitta, e per chi guida c’è un’età minima. Un’uscita per l’aurora boreale può essere lunga e fredda. Controlli l’età minima prima di prenotare.',
      },
      {
        q: 'È necessario prenotare in anticipo le attività in Lapponia?',
        a: 'Sì, conviene. A Natale, a Capodanno, a febbraio e a marzo le uscite con gli husky e in motoslitta si riempiono. Negli altri periodi trova spesso posto qualche giorno prima.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Attività in Lapponia per tipo',
    metaDescription: 'Sfogli le attività artiche per categoria, tra avventura, animali, aurora boreale, sport invernali, benessere, cultura, estate e gastronomia.',
    kicker: 'Cosa fare', h1: 'Attività in Lapponia per tipo',
    lead: "Scelga un tema per vedere escursioni e consigli.",
    activitiesLabel: 'attività', exploreAdventures: 'Vedi le escursioni', explore: 'Vedi',
    gygTitle: 'Scopra i tour in Lapponia', gygEyebrow: 'Tutte le categorie',
  },
  categoryPage: {
    notFoundH1: 'Categoria non trovata', backCategories: '← Torni alle categorie',
    allCategoriesNav: 'Tutte le categorie',
    activitiesCount: (n) => `${n} attività`,
    comingSoon: 'Per questo tema non ci sono ancora escursioni.',
    gygTitlePrefix: 'Escursioni popolari,', gygEyebrow: 'Prenota su GetYourGuide',
    browseOthers: 'Sfogli altre categorie', allCategoriesLink: 'Tutte le categorie →',
  },
  destinationsIndex: {
    metaTitle: 'Destinazioni di Lapponia e Kuusamo',
    metaDescription: 'Escursioni e attività per destinazione. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio e Tornio. Scelga dove andare.',
    kicker: 'Dove andare', h1: 'Destinazioni',
    lead: 'Scelga un luogo per vedere che cosa si può fare e come arrivarci.',
    activitiesLabel: 'attività', explore: 'Vedi',
    gygTitle: 'Tour prenotabili in tutta la Lapponia', gygEyebrow: 'Tutte le destinazioni',
  },
  destinationPage: {
    notFoundH1: 'Destinazione non trovata', backDestinations: '← Torni alle destinazioni',
    allDestinationsNav: 'Tutte le destinazioni', bookActivitiesIn: 'Sfogli i tour a {dest}',
    stayIn: 'Soggiorni a', activitiesShort: 'attività',
    mustDoKicker: 'I nostri consigli', mustDoH2: "La nostra scelta in zona",
    localKicker: 'Da sapere', localH2: 'Consigli locali',
    operatorsLabel: 'Aziende che organizzano escursioni',
    gygTitlePrefix: 'Escursioni prenotabili a', gygTitleSuffix: 'selezionati', gygEyebrow: 'Prenotabili ora',
    allActivitiesKicker: 'Tutte le attività',
    thingsToDoIn: 'cose da fare a', moreSoon: 'Altre escursioni in arrivo a',
    sleepInPrefix: 'Dormire a', sleepInBlurb: 'Iglù di vetro, baite e hotel. Confronti i prezzi su Trip.com.',
    compareHotels: "Confronta gli alloggi",
    driveYourself: 'Noleggia un’auto', driveYourselfBlurb: 'Le distanze sono lunghe, e in auto è più facile spostarsi. Confronti gli autonoleggi all’aeroporto più vicino.',
    findBestPrice: 'Confronta i prezzi',
    keepExploringKicker: 'Leggi di più', otherDestinationsH2: 'Altre destinazioni', allDestinations: 'Tutte le destinazioni',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Vada al Villaggio di Babbo Natale al mattino. A quell’ora le code sono più brevi.', icon: '🎅' },
        { tip: 'Può attraversare gratis il Circolo Polare. Il certificato costa qualche euro all’ufficio turistico.', icon: '📜' },
      ],
      levi: [
        { tip: 'All’Hullu Poro ci sono concerti e molta gente nei fine settimana.', icon: '🍺' },
        { tip: 'Molte piste sono illuminate, quindi può sciare anche di sera.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'I paesi sono piccoli, quindi il cielo è buio. L’aurora boreale si vede bene.', icon: '✨' },
        { tip: 'Scelga Äkäslompolo se vuole tranquillità. A Ylläsjärvi c’è più vita notturna.', icon: '🏔️' },
        { tip: 'Ci sono circa 300 km di piste di fondo. Marzo è un buon mese per lo sci di fondo, perché le giornate sono lunghe.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'La sauna a fumo di Kiilopää è aperta in certi orari. Li controlli prima di partire.', icon: '🧖' },
        { tip: 'A Tankavaara può cercare l’oro. Può tenere tutto quello che trova.', icon: '🥇' },
        { tip: 'I rifugi aperti del parco nazionale sono gratuiti. Non si possono prenotare.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Per il museo sami Siida calcoli mezza giornata.', icon: '🏛️' },
        { tip: 'Le uscite in barca sul lago Inari ci sono solo da giugno a settembre.', icon: '⛵' },
        { tip: 'Le more artiche maturano a fine luglio. Si trovano lungo il sentiero di Pielpajärvi.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Prenoti il capanno di osservazione degli orsi con mesi di anticipo.', icon: '🐻' },
        { tip: 'Il piccolo Karhunkierros è lungo 12 km. Si fa a piedi in un giorno.', icon: '🥾' },
        { tip: 'A Ruka si può sciare già a ottobre.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Gli alberi di Riisitunturi sono coperti da uno spesso strato di neve da gennaio a marzo.', icon: '🌲' },
        { tip: 'Per arrivare alle cascate ghiacciate di Korouoma si cammina per circa 3 km.', icon: '🧊' },
        { tip: 'Nel negozio di fabbrica Pentik trova stoviglie a prezzi più bassi.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Il rompighiaccio Sampo naviga solo da dicembre ad aprile. Prenoti presto.', icon: '🚢' },
        { tip: 'Nell’area SnowCastle in inverno c’è un parco di neve. La sala di neve è aperta tutto l’anno.', icon: '❄️' },
        { tip: 'Al Green Zone Golf gioca in Finlandia e in Svezia durante lo stesso giro.', icon: '⛳' },
        { tip: 'In Svezia l’orologio segna un’ora in meno che in Finlandia. Controlli gli orari dei negozi.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'In inverno un trenino della neve porta alla miniera di ametista. In estate ci si va a piedi.', icon: '💎' },
        { tip: 'Le scale di Isokuru sono aperte solo in estate. In inverno il percorso passa da Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä ha piste più grandi e più ristoranti. Luosto è più tranquilla.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Un treno notturno al giorno arriva fino a Kemijärvi.', icon: '🚂' },
        { tip: 'Nelle strade ci sono grandi sculture di legno tutto l’anno.', icon: '🪵' },
        { tip: 'Le piste di Pyhä sono a 50 km.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Chi sono e come scelgo le escursioni in Lapponia",
    metaDescription: "Sono Vesa Pesola, di LaplandActivities. Spiego come le escursioni in Lapponia arrivano sul sito, come si prenotano e quando ricevo una commissione.",
    eyebrow: "Informazioni sul sito",
    h1: "Chi c'è dietro LaplandActivities",
    lead: "Su questo sito vede cosa si può fare in Lapponia e da chi prenotare ogni escursione.",
    whoH2: "Chi sono",
    whoBody: "Sono Vesa Pesola. La Lapponia merita di essere venduta al mondo tanto bene quanto merita di essere visitata, e per questo faccio questo sito. Vado al nord per vedere i luoghi con i miei occhi, le ultime volte a luglio e a ottobre. Il sito è pubblicato da LaPeso Oy, un'azienda che ho fondato io.",
    howH2: "Come un'escursione arriva sul sito",
    howItems: [
      "Ogni escursione ha un organizzatore indicato per nome e si può prenotare. Mostro anche luoghi pubblici gratuiti, come i parchi nazionali.",
      "Controllo stagione, durata e contenuto di ogni escursione sulla pagina dell'organizzatore o di GetYourGuide prima di aggiungerla qui.",
    ],
    earnH2: "Come guadagno",
    earnBody: "Quando prenota tramite il mio link su GetYourGuide, Sembo, Lomarengas, Trip.com o DiscoverCars, ricevo una commissione. Il prezzo per Lei è lo stesso che sul sito del partner. Un'azienda può anche acquistare uno spazio pubblicitario, e gli annunci sono segnalati. La commissione non decide l'ordine delle escursioni.",
    earnLocal: "Quando prenota tramite il mio sito l'escursione di un'azienda locale, è l'azienda a pagarmi una commissione.",
    notH2: "Cosa non faccio",
    notItems: [
      "Non organizzo né vendo escursioni. Le condizioni di prenotazione e cancellazione sono quelle dell'organizzatore o del servizio di prenotazione.",
      "Non decido su modifiche o rimborsi. Si rivolga a chi ha gestito la Sua prenotazione.",
      "Non vendo il Suo indirizzo email. Può disiscriversi dalla newsletter con un clic.",
    ],
    factsH2: "Dati societari",
    facts: [
      { label: "Editore", value: "LaPeso Oy" },
      { label: "Numero d'impresa (Y-tunnus)", value: "3309136-7" },
      { label: "Paese", value: "Finlandia" },
      { label: "E-mail", value: "info@laplandvibes.com" },
    ],
    contactH2: "Mi contatti",
    contactBody: "Che Lei viaggi, organizzi escursioni o voglia collaborare, scriva a info@laplandvibes.com. Rispondo in finlandese o in inglese.",
    termsLead: "L'informativa completa sui link di affiliazione e i nostri criteri editoriali sono nei",
    termsLink: "termini di utilizzo",
    termsAfter: ".",
    backHome: "Torna alla home",
    methodLink: "Come confronto le escursioni",
  },
  trust: {
    "toggle": "Dati e a chi l’escursione non è adatta",
    "operator": "Operatore",
    "price": "Prezzo",
    "duration": "Durata",
    "age": "Età",
    "group": "Dimensione del gruppo",
    "notFor": "Non adatto a",
    "notStated": "non indicato",
    "priceAged": "vedi il prezzo sul sito dell’operatore",
    "priceRead": "Prezzo rilevato in data {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} per adulto (13–99 anni) per le partenze nel periodo {from} – {to}", "range": "{price} per adulto (13–99 anni) in base alla data, per le partenze nel periodo {from} – {to}" },
      "ruk-husky": { "one": "{price} a persona per le partenze nel periodo {from} – {to}", "range": "{price} a persona in base alla data, per le partenze nel periodo {from} – {to}" },
      "yll-snowmobile": { "one": "{base} in due su una motoslitta. Guidare da soli costa {extra} in più" },
      "yll-aurora-hunt": { "one": "Prezzo base {base}" }
    },
    "source": "Dati rilevati sulla pagina dell'operatore, {host}, il {date}.",
    "bookingNote": "Il pulsante apre GetYourGuide. Lì il prezzo può essere diverso da quello sul sito dell’operatore.",
    "methodLink": "Come confrontiamo",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 ore in tutto, di cui circa 2 ore in motoslitta",
        "age": "Almeno 6 anni. Chi guida deve avere almeno 18 anni e la patente B. Chi ha meno di 15 anni sta seduto nella slitta della guida. Chi ha almeno 15 anni può salire sulla motoslitta come passeggero se è alto almeno 140 cm. Chi ha meno di 18 anni deve essere accompagnato da un adulto.",
        "group": "Al massimo 8 clienti. Due persone per motoslitta",
        "notFor": [
          "Bambini sotto i 6 anni",
          "Donne in gravidanza e chi ha dolori alla schiena o al collo",
          "Chi vuole guidare senza patente B o prima dei 18 anni",
          "Chi vuole vedere l’aurora boreale con certezza. L’operatore non la promette",
          "Chi non vuole pagare i danni. Chi guida paga al massimo 950 € per motoslitta. Una copertura aggiuntiva toglie questo costo"
        ]
      },
      "lev-husky-safari": {
        "duration": "Circa 3 ore. Il trasporto parte dal centro di Levi, Hissitie 11, e vi ritorna",
        "age": "Almeno 4 anni. Dai 13 anni si paga il prezzo adulti.",
        "group": null,
        "notFor": [
          "Bambini sotto i 4 anni",
          "Chi vuole una slitta tutta per sé allo stesso prezzo. Due persone condividono la slitta e si scambiano di posto. Guidare da soli costa di più",
          "Chi vuole prenotare per lo stesso giorno. Prenoti entro le 18:00 del giorno prima"
        ]
      },
      "ruk-husky": {
        "duration": "2 ore, di cui circa 1 ora in slitta",
        "age": "Guida un adulto. Bambini e ragazzi viaggiano come passeggeri. Il biglietto bambini è per chi ha da 1 a 14 anni",
        "group": "4–10 persone",
        "notFor": [
          "Chi non ha la forza di guidare i cani",
          "Bambini e ragazzi che vogliono guidare",
          "Chi vuole la certezza che l’escursione si faccia. Con meno di 4 partecipanti viene annullata e Lei riceve il rimborso",
          "Chi non ha abiti invernali. Gli abiti non sono inclusi nel prezzo"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 ore, di cui circa 4–5 ore di guida",
        "age": "Almeno 13 anni. Chi guida deve avere almeno 18 anni e la patente B. Chi è alto almeno 140 cm paga il prezzo adulti.",
        "group": "Almeno 2 adulti. Il numero massimo non è indicato",
        "notFor": [
          "Bambini sotto i 13 anni",
          "Donne in gravidanza e chi ha la schiena o le articolazioni deboli",
          "Chi vuole guidare senza patente B o prima dei 18 anni",
          "Chi non vuole pagare i danni. Si pagano al massimo 990 € per motoslitta. Con un’assicurazione da 20 € si pagano al massimo 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 ore, circa 200 km in autobus",
        "age": null,
        "group": null,
        "notFor": [
          "Chi vuole vedere l’aurora boreale con certezza. L’operatore non la promette",
          "Bambini piccoli, perché si sta fuori a lungo e l’escursione finisce tardi. Decidono i genitori"
        ]
      }
    },
    "page": {
      "metaTitle": "Come confrontiamo le escursioni in Lapponia, fonti e date",
      "metaDescription": "Ogni dato verificato viene dalla pagina dell'operatore, con la data di lettura. Cosa significa «non indicato», come nasce l'ordine e come guadagniamo.",
      "breadcrumb": "Come confrontiamo",
      "eyebrow": "Come lavoriamo",
      "h1": "Come confrontiamo le escursioni",
      "lead": "Accanto a ogni dato diciamo dove e quando lo abbiamo letto.",
      "sections": [
        {
          "q": "Da dove vengono i dati?",
          "a": "Dal sito dell'operatore stesso, consultato nella data indicata.",
          "body": [
            "Guardiamo chi organizza l’escursione. Sul sito dell’azienda leggiamo il prezzo, la durata, il limite di età e la dimensione del gruppo.",
            "L’indirizzo e la data sono accanto ai dati. Se un’informazione non si trova sul sito dell’azienda, la lasciamo fuori."
          ]
        },
        {
          "q": "Cosa significa «non indicato»?",
          "a": "L'operatore non lo dice sulla propria pagina.",
          "body": [
            "In quel caso la scheda riporta «non indicato». Non tiriamo a indovinare.",
            "Chieda all’azienda prima di prenotare."
          ]
        },
        {
          "q": "Perché a volte il prezzo scompare?",
          "a": "Mostriamo il prezzo solo per sette giorni.",
          "body": [
            "I prezzi cambiano spesso. Dopo una settimana togliamo la cifra e La mandiamo al sito dell’azienda.",
            "Paga il prezzo che vede su GetYourGuide. Può essere diverso da quello sul sito dell’azienda."
          ]
        },
        {
          "q": "Come decidiamo a chi non è adatta un'escursione?",
          "a": "Lo leggiamo nelle condizioni dell’operatore.",
          "body": [
            "Le condizioni indicano i limiti di età, la patente, la salute e la dimensione del gruppo. Se l’operatore dà solo un consiglio, lo riportiamo come consiglio.",
            "Non aggiungiamo limiti nostri."
          ]
        },
        {
          "q": "Come si decide l'ordine?",
          "a": "Prima vengono le escursioni della stagione in corso. La commissione non influisce sull’ordine.",
          "body": [
            "La redazione decide in quale ordine compaiono le escursioni.",
            "Una scheda a pagamento è contrassegnata come partner. Il suo posto è sempre dopo la prima escursione."
          ]
        },
        {
          "q": "Come guadagniamo?",
          "a": "Riceviamo una commissione quando prenota dal nostro link.",
          "body": [
            "La commissione la paga GetYourGuide. Lei paga lo stesso prezzo di tutti gli altri.",
            "La commissione non cambia i dati né quello che scriviamo."
          ]
        }
      ],
      "correctionH2": "Un dato della Sua escursione è sbagliato?",
      "correctionA": "Ce lo segnali e lo verificheremo sulla Sua pagina.",
      "correctionPre": "Invii il nome dell'escursione, il dato corretto e un link alla Sua pagina a ",
      "correctionPost": ". Verifichiamo il dato e correggiamo la scheda.",
      "correctionForm": "Può usare anche il modulo «Ha notato un errore?» in fondo alla pagina.",
      "checkedH2": "Escursioni con dati verificati",
      "checkedLead": "I dati di queste escursioni sono stati letti sul sito dell’operatore.",
      "backHome": "Torna alla home"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, osservazione degli orsi in Finlandia",
    metaDescription: "Bear Kuusamo porta in capanno a osservare orsi bruni selvatici nelle foreste a est di Kuusamo, ai margini della Lapponia.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Collaborazione commerciale: Bear Kuusamo",
    anchorWatching: "osservazione degli orsi in Finlandia",
    anchorTour: "tour di osservazione degli orsi in Finlandia",
    hero: {
      eyebrow: "Fauna selvatica, ai margini della Lapponia",
      title: "Bear Kuusamo, osservazione degli orsi in Finlandia ai margini della Lapponia",
    },
    intro: {
      para1: "Nelle foreste di confine a est di Kuusamo, dove la foresta boreale prosegue ininterrotta verso il confine, gli orsi bruni escono dal limitare del bosco nel lungo crepuscolo del nord. Bear Kuusamo guida i viaggiatori in quella quiete da più di vent'anni. Secondo l'azienda stessa, è il più antico operatore di osservazione degli orsi della regione di Ruka–Kuusamo e il più settentrionale del Paese.",
      para2Pre: "Questa è ",
      para2Post: ", non uno zoo né uno spettacolo. I capanni sorgono in un tratto di foresta protetta che confina con il Parco nazionale di Paanajärvi, appena oltre il confine russo. Il fondatore Pekka Veteläinen e le sue guide collaborano con Metsähallitus e con i ricercatori e nascondono il cibo in punti sempre diversi, così che gli orsi cerchino e si nutrano come farebbero in natura. Gli orsi restano selvatici e non si abituano all'uomo; Lei ottiene semplicemente un posto tranquillo e ben collocato per osservarli.",
    },
    hide: {
      title: "Una notte in un capanno",
      body: "Sette capanni di legno sorgono al limitare del bosco, costruiti per trattenere all'interno suoni e odori umani. Le vetrate panoramiche offrono a chi osserva una vista libera sulla radura, e i fotografi hanno aperture dedicate con bean bag e teste video, così nessuno scatta attraverso il vetro. Il capanno principale è accessibile in sedia a rotelle e i bagni si trovano in stanze separate. Dalle finestre può vedere orsi bruni e, in primavera, un ghiottone che passa di sfuggita, aquile di mare codabianca in alto e i corvi imperiali i cui richiami avvertono le guide che un orso è vicino.",
    },
    treeCaption: "Un giovane orso bruno si arrampica su un pino vicino ai capanni.",
    ways: {
      title: "Due modi per andarci",
      eveningLabel: "Uscita serale (circa 4 ore, dalle 18 alle 22)",
      eveningBody: "Una camminata guidata fino al capanno e le ore meglio illuminate della sera nordica.",
      overnightLabel: "Uscita notturna",
      overnightBody: "La sera prolungata fino al mattino e, spesso, lo spettacolo più ricco. Nelle ore notturne di solito escono molti più orsi, dai grandi maschi a una madre con i suoi cuccioli, anche in piena estate, e nelle notti d'estate gli orsi vanno a nuotare.",
      season: "Guida e assicurazione sono incluse e la stagione va dal 1° maggio al 30 settembre. La primavera porta madri con i cuccioli e, in piena estate, qui il sole non tramonta affatto, così può osservare e fotografare gli orsi per tutta la notte chiara. Se il bosco resta vuoto, la Garanzia Originale Bear Kuusamo La riporta gratis per un'altra sera.",
      bookingPre: "Prezzi aggiornati, date e disponibilità sono su ",
      bookingLink: "la pagina di prenotazione di Bear Kuusamo",
      bookingPost: ".",
    },
    where: {
      title: "Dove si trova",
      pre: "Kuusamo si trova nel nord-est della Finlandia, proprio a ridosso del confine della Lapponia, tra le alture e le foreste vetuste attorno al Parco nazionale di Oulanka. È la base naturale quando pianifica il Suo ",
      post: ". Voli a Kuusamo, oppure arrivi in auto da Ruka, e in meno di un'ora sarà ai capanni.",
    },
    cta: "Prenota direttamente con Bear Kuusamo",
    imageAlts: {
      hero: "Un'orsa bruna selvatica con due cuccioli al limitare del bosco vicino a Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
      tree: "Un giovane orso bruno selvatico che si arrampica su un pino vicino ai capanni di Bear Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "Scopri Bear Kuusamo",
    photoCredit: "Foto: Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Collaborazione commerciale",
      title: "Osservazione degli orsi selvatici con Bear Kuusamo",
      blurb: "I capanni per orsi più antichi della regione di Ruka–Kuusamo, ai margini della Lapponia. Uscite serali e notturne, dal 1° maggio al 30 settembre.",
      cta: "Leggi la guida",
    },
  },
  privacy: {
    metaTitle: 'Informativa sulla privacy',
    metaDescription: 'Come LaPeso Oy (LaplandActivities) tratta i dati personali per newsletter, statistiche e cookie di affiliazione. Conforme a GDPR ed ePrivacy.',
  },
  terms: {
    metaTitle: 'Condizioni d\'uso',
    metaDescription: 'Condizioni d\'uso di laplandactivities.fi, con contenuti, licenze, link di affiliazione, responsabilità e standard editoriali. Gestito da LaPeso Oy.',
  },
  cookie: {
    metaTitle: 'Informativa sui cookie',
    metaDescription: 'Quali cookie imposta laplandactivities.fi, a cosa servono e come modificare il consenso. Informativa cookie di LaPeso Oy conforme a GDPR ed ePrivacy.',
  },
  notFound: {
    metaTitle: '404', h2: 'Pagina non trovata',
    body: 'L’indirizzo è sbagliato oppure la pagina è stata rimossa. Cerchi le escursioni nella home.',
    backCta: 'Torna alla home',
  },
};

// ---------- DUTCH ----------

export default it
