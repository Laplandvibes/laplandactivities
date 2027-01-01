import type { SectionCopy } from './types'
import uusi from './kalastus/nl'

const nl: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: 'Kies uw manier', ice: 'IJsvissen', iceSub: 'Het kost niets en u hebt geen vergunning nodig. Neem een ijsboor en een korte hengel mee.', rivers: 'Zalm- en vlagzalmrivieren', riversSub: 'U hebt een vergunning nodig. In de zomer van 2026 mocht u in de Tornio op zalm vissen, in de Teno niet.', norway: 'Zee en koningskrab', norwaySub: 'Op zee mag u zelf vissen. Koningskrab vangt u alleen met een gids.' },
    metaTitle: "IJsvissen en zalmvissen in Fins Lapland",
    metaDescription: "IJsvissen is gratis, voor zalmrivieren zoals de Tornio is een vergunning nodig en koningskrab vangt u in Noorwegen met gids. Regels, tarieven en links.",
    verifyBanner: "De regels veranderen elk jaar. Controleer de voorwaarden van uw eigen vergunning voordat u gaat vissen. De bronnen staan naast de teksten.",
    readMore: "Lees verder",
    hero: {
      eyebrow: "Fins Lapland, Arctisch Noorwegen",
      title: "Vissen in Lapland en de Noordelijke IJszee",
      sub: "IJsvissen is gratis en mag zonder vergunning. Voor zalmrivieren hebt u een vergunning nodig. Koningskrab vangt u in Noorwegen met een gids. Hier ziet u de rivieren, de kosten en de regels.",
      ctaBook: "Boek een begeleide ijsvistocht",
      ctaRules: 'Vergunningen en regels →',
      trustLine: "De gegevens komen van eräluvat.fi en fiskeridir.no en van het Finse ministerie van Land- en Bosbouw. Controleer voor vertrek de regels voor uw eigen plek.",
    },
    eyebrows: {
      eco: "Visbestanden",
      freshwater: "Rivieren en meren",
      legal: "Vergunningen",
      liability: "Regels 2026",
      explore: "Lees verder",
    },
    imageAlts: {
      river: 'Brede zalmrivier in Lapland onder de middernachtzon',
      ice: 'Visgat en ijsboor op een bevroren meer in Lapland',
      kingCrab: 'Krabkorven op een houten steiger aan een besneeuwde fjord in Noorwegen',
    },
    eco: {
      title: "De vis gaat voor",
      lead: "In sommige rivieren zit te weinig zalm. Daarom is vissen daar verboden of streng beperkt.",
      stories: [
        {
          title: "Te weinig zalm in de Teno",
          body: "De Teno was vroeger een van de grootste zalmrivieren ter wereld. De zalm ging zo sterk achteruit dat Finland en Noorwegen het vissen op zalm in 2021 verboden. Het verbod gold ook in de zomer van 2026. De regels voor de zomer van 2027 zijn nog niet vastgesteld. Op vlagzalm en marene mocht u in de zomer van 2026 met een vergunning vissen.",
        },
        {
          title: "Roze zalm hoort hier niet thuis",
          body: "De roze zalm is een vis uit de Stille Oceaan. Hij is in de jaren 1950 naar Rusland gebracht en zwemt nu in oneven jaren de Teno en de Näätämö op. In Finland is het een uitheemse soort. Vangt u een roze zalm, zet hem dan niet terug. Meld uw vangst.",
        },
        {
          title: "Koningskrab verspreidde zich naar Noorwegen",
          body: "De koningskrab is vanuit de Stille Oceaan naar de Barentszzee gebracht en verspreidde zich langs de Noorse kust. In het oosten beperkt een quotum de vangst. In het westen mag de krab vrij worden gevangen, zodat hij zich niet verder verspreidt.",
        },
        {
          title: "De zalm is terug in de Tornio",
          body: "De Tornio stroomt vrij, zonder dammen. Daardoor heeft de zalmstand zich hersteld. In de zomer van 2026 mocht elke visser in het hele seizoen hoogstens twee zalmen houden.",
        },
      ],
    },
    firstThings: {
      title: "Twee dingen om eerst te regelen",
      body1: "Als u met kunstaas vist, 18 jaar of ouder bent en in 1959 of later bent geboren, betaalt u de nationale visheffing. In 2026 en 2027 kost die € 47 per jaar, € 16 per week of € 6 per dag. Anderen hoeven die niet te betalen. Met de heffing mag u met kunstaas en één hengel vissen. Voor stroomversnellingen, speciale locaties en meerdere hengels hebt u daarnaast een vergunning nodig.",
      body2: "Vissen met een dobber en ijsvissen mag u zonder heffing en zonder vergunning. Dit geldt niet in stroomversnellingen van zalmrivieren en op verboden plekken. De minimummaten zijn in het zuiden van Lapland anders dan in het noorden. Controleer uw eigen plek op de kaart.",
      feeLink: "Nationale visheffing betalen, eräluvat.fi",
      mapLink: "Beperkingen op de kaart bekijken, kalastusrajoitus.fi",
    },
    rivers: {
      title: "De rivieren",
      lead: "Hier vindt u zes plekken. De cijfers komen uit de zomer van 2026 en worden elk jaar opnieuw vastgesteld. Controleer ze voordat u gaat vissen via de link op het kaartje.",
      cards: [
        {
          name: "Tornio–Muonio–Könkämäeno",
          badge: "Regels voor 2027 volgen",
          body: "In de zomer van 2026 mocht u hier op zalm vissen, terwijl dat in de Teno verboden was. De rivier ligt op de grens tussen Finland en Zweden. Goede plekken vindt u in Pello, Kolari, Muonio en Enontekiö. In de zomer van 2026 mocht u van 8 juni tot en met 25 augustus op zalm vissen, met strengere regels vanaf 16 augustus.",
          crNote: "Zet elke forel terug. Hebt u twee zalmen gevangen, stop dan met vissen op zalm.",
          officialLabel: "Vergunning kopen, eräluvat.fi gebied 2502",
        },
        {
          name: "Teno / Tana",
          badge: "Regels voor 2027 volgen",
          body: "De regels voor de zomer van 2027 zijn nog niet vastgesteld. In de zomer van 2026 was vissen op zalm verboden, maar met de vlieg mocht u op vlagzalm, marene en forel vissen. De vergunning kostte € 20 per dag. Koop die alleen op tenonkalaluvat.fi.",
          crNote: "U mag geen zalm of riddervis houden. Vangt u per ongeluk een zalm, zet die dan meteen terug.",
          officialLabel: "Vergunning kopen, tenonkalaluvat.fi",
        },
        {
          name: "Ounasjoki",
          badge: "Vlagzalm en forel",
          body: "De rivier stroomt ongeveer 300 km van Enontekiö naar Rovaniemi. U vangt hier vlagzalm en forel, maar geen zalm. In de stroomversnellingen mag u zonder vergunning niet hengelen of ijsvissen. U moet de nationale visheffing betalen en een vergunning van Metsähallitus hebben.",
          crNote: "Forel is beschermd van 1 september tot en met 30 november. Vlagzalm is beschermd van 1 april tot en met 31 mei in het zuidelijke deel van de rivier, ten zuiden van de 67e breedtegraad.",
          officialLabel: "Vergunning kopen, eräluvat.fi (Ounasjoki)",
        },
        {
          name: "Ivalojoki",
          badge: "Vlagzalm en forel, 's maandags gesloten",
          body: "De rivier mondt uit in het Inarimeer, en hier wordt ook goud gewassen. In de zomer van 2026 mocht u tussen Toloskoski en Appisjokisuu vissen van 17 juni tot en met 31 augustus. Op maandag was vissen verboden.",
          crNote: "Heeft een forel een vetvin en is hij kleiner dan 50 cm, zet hem dan terug. Forel is beschermd van 1 september tot en met 30 november.",
          officialLabel: "Vergunning kopen, eräluvat.fi gebied 1581",
        },
        {
          name: "Simojoki",
          badge: "Zalm en forel",
          body: "Een zalmrivier in het zuiden van Lapland. Per dag mag u één zalm en in totaal hoogstens drie zalmachtigen houden. In de zomer is vissen verboden van maandag 19.00 uur tot dinsdag 19.00 uur. In de herfst is de rivier gesloten van 1 september tot en met 30 november.",
          crNote: "Houd alleen wat u opeet. Zet de rest terug.",
          officialLabel: "Regels lezen, simojoki.com",
        },
        {
          name: "Rivieren in de wildernis",
          badge: "Vlagzalm en forel",
          body: "De Lutto en de Suomujoki liggen in het gebied van Nationaal Park Urho Kekkonen. De Käkkälö en de Pöyris liggen in de bovenloop van de Ounasjoki. U moet er te voet naartoe. U mag alleen met de vlieg vissen en met een vergunning van Metsähallitus. Controleer het vergunningsgebied voordat u vertrekt.",
          crNote: "Er zit weinig vis en die groeit langzaam. Zet de meeste terug.",
          officialLabel: "Vergunning kopen, eräluvat.fi",
        },
      ],
    },
    lakes: {
      title: "De meren",
      body: "Het Inarimeer is het op twee na grootste meer van Finland. U vangt er vlagzalm, baars en marene. Een riddervis moet minstens 45 cm lang zijn. Het meer is groot en winderig, dus ga met een gids. Makkelijker zijn de Ounasjärvi en de meren van Levi. Op al deze meren mag u gratis ijsvissen.",
    },
    tornioBox: {
      title: "Tornio-zalm, voordat u uitwerpt",
      facts: [
        { value: "8 jun–25 aug", label: "Zalmvissen in de zomer van 2026, start 19.00 uur" },
        { value: "1", label: "zalm per dag" },
        { value: "2", label: "zalmen in de hele zomer" },
        { value: "50 cm", label: "minimummaat zalm" },
      ],
      items: [
        { label: "Twee zalmen gevangen", text: "Vissen op zalm is dan voor dit jaar voorbij." },
        { label: "Wekelijkse sluiting", text: "Van zondag 19.00 uur tot maandag 19.00 uur." },
        { label: "16–25 aug", text: "Gebruik alleen een vlieg of kunstaas en een haak zonder weerhaak. Zet een zalm van meer dan 65 cm meteen terug." },
        { label: "Forel", text: "Zet elke forel terug, levend of dood." },
        { label: "Vlagzalm", text: "Op de hele rivier minstens 35 cm. Beschermd van 1 april tot en met 31 mei." },
        { label: "Vanuit een boot", text: "Hoogstens vier hengels. Een landingshaak is verboden." },
        { label: "Vangstmelding", text: "Doe de melding binnen 14 dagen. Meld ook de vissen die u hebt teruggezet." },
        { label: "Vergunningen", text: "U hebt de vergunning voor gebied 2502 nodig en moet de nationale visheffing betalen." },
      ],
      verifyLine: "Deze regels zijn gemaakt voor de zomer van 2026 en gelden tot en met 31 mei 2027. De regels voor de zomer van 2027 worden in het voorjaar vastgesteld. Controleer ze voor uw reis op eräluvat.fi.",
      ctaStay: "Bekijk verblijven in Pello",
    },
    iceFishing: {
      title: "IJsvissen, de makkelijkste manier om te beginnen",
      body: "IJsvissen is makkelijk. U hebt één korte hengel nodig en betaalt niets. Het is geschikt voor alle leeftijden. In stroomversnellingen en in verboden gebieden mag u niet ijsvissen. Gebruikt u meerdere hengels of een net, dan hebt u een vergunning nodig. In het Inarimeer, de Ounasjärvi en de meren van Levi vangt u baars, marene en vlagzalm.",
      safetyTitle: "Veiligheid op het ijs",
      safetyBody: "Het ijs is zwak bij riviermondingen, in de buurt van stroomversnellingen en op stuwmeren. Meet de dikte van het ijs voordat u erop loopt. Neem op een groot meer een gids mee. Ga niet alleen het ijs op.",
      cta: "Boek een begeleide ijsvistocht",
    },
    licenses: {
      title: "Vergunningen en heffingen",
      fee: "In 2026 en 2027 kost de nationale visheffing € 47 per jaar, € 16 per week of € 6 per dag. Iedereen van 18 jaar of ouder die met kunstaas vist, moet die betalen. Bent u in 1958 of eerder geboren, dan betaalt u niet. Houd het betaalbewijs bij u.",
      freeRights: "Vissen met een dobber, ijsvissen en haring vangen met een haringtuig zijn voor iedereen gratis. In stroomversnellingen en op verboden plekken mag dit niet zonder vergunning.",
      waterPermits: "Met de nationale visheffing mag u met kunstaas en één hengel vissen. Voor stroomversnellingen, speciale locaties en meerdere hengels hebt u een aparte vergunning nodig. Vergunningen voor staatswateren vindt u op eräluvat.fi. Op andere plekken verkoopt de plaatselijke visvereniging de vergunning. De Teno en de Tornio hebben elk een eigen vergunning.",
      sizesTitle: "Hoe groot de vis moet zijn",
      sizes: [
        "Zalm 60 cm, in het noorden van de Botnische Baai 50 cm. In rivieren beschermd van 1 september tot en met 30 november.",
        "Forel met een vetvin 50 cm ten noorden van de 67e breedtegraad en 60 cm ten zuiden ervan. Op zee volledig beschermd.",
        "Vlagzalm 30 cm ten noorden van de 67e breedtegraad en 35 cm ten zuiden ervan. In het zuiden beschermd van 1 april tot en met 31 mei.",
        "Snoekbaars 42 cm. Voor snoek en baars geldt geen minimummaat.",
        "Riddervis 45 cm in het Inarimeer. Voor marene geldt geen minimummaat.",
        "De regionale autoriteit (elinvoimakeskus) kan voor een rivier of meer een strengere grens vaststellen. Dan geldt die strengere grens.",
      ],
      alwaysCheck: "Bekijk alle beperkingen en de besluiten van de regionale autoriteiten op de kaart op kalastusrajoitus.fi.",
    },
    teno: {
      title: "De Teno, in detail",
      body: "De Teno vormt de grens tussen Finland en Noorwegen. Vissen op zalm is sinds 2021 verboden, en daarover wordt elk jaar opnieuw besloten. Voor de zomer van 2027 is er nog geen besluit. Kijk voor uw reis op tenonkalatalousalue.fi.",
      whatYouCan: "In de zomer van 2026 mocht u van 10 juni tot en met 10 augustus met de vlieg vissen op vlagzalm, marene en forel, en in apart aangegeven gebieden tot en met 20 augustus. De vergunning kostte € 20 per dag voor volwassenen en € 10 per dag voor jongeren onder 18 jaar. Daarnaast was de nationale visheffing nodig.",
      warnThirdParty: "Koop de vergunning alleen op tenonkalaluvat.fi. Een vergunning die u ergens anders koopt, is niet geldig.",
    },
    norway: {
      title: "Zeevissen en koningskrab in Noorwegen",
      seaBody: "In Noorwegen mag u op zee gratis vissen met een hengel of een handlijn. Netten en korven mag u niet gebruiken. Uw vangst mag u niet verkopen. Kabeljauw moet op open zee minstens 44 cm zijn en dicht bij de kust minstens 55 cm. Heilbot moet minstens 84 cm zijn, en een heilbot van meer dan 2 meter moet u terugzetten. Blijf 100 meter uit de buurt van viskwekerijen en draag een reddingsvest.",
      exportTitle: "Vis mee naar huis nemen",
      exportBody: "U mag de vis in Noorwegen opeten. U mag hem alleen mee naar huis nemen als u met een geregistreerd bedrijf hebt gevist. De limiet is 10 kg, twee keer per jaar. Een trofeevis mag niet boven op de limiet mee. Het bedrijf geeft u een document voor de grens. Wie vist, moet minstens 12 jaar oud zijn.",
      crabTitle: "Koningskrab alleen met een gids",
      crabBody: "Als reiziger mag u niet zelf koningskrab vangen. Boek een tocht bij een bedrijf met een vergunning. Die vindt u in Kirkenes en Varanger. De gids vertelt welk formaat krabben u mag meenemen.",
      cta: "Bekijk koningskrabtochten",
      ribLabel: "Boottocht in de zomer",
      carNote: "Rijdt u met een huurauto naar Noorwegen, vraag het verhuurbedrijf dan vooraf om toestemming. Mogelijk moet u daarvoor betalen.",
    },
    gettingThere: {
      title: "Erheen reizen en een auto huren",
      body: "U hebt een auto nodig, want de rivieren liggen ver van de luchthavens. Vlieg naar Rovaniemi als u naar de Tornio gaat. Vlieg naar Kittilä als u naar Kolari of Muonio gaat. Vanaf Ivalo rijdt u naar Inari, Utsjoki en Kirkenes. Meld het aan het verhuurbedrijf als u naar Noorwegen rijdt.",
      cta: "Auto huren in Rovaniemi",
    },
    gear: {
      title: "Wat mee te nemen",
      body: "In de zomer hebt u muggenspray nodig en een waadpak, want het water is de hele zomer koud. In de winter hebt u warme kleding nodig, een ijsboor en iets om op te zitten. Voor ijsvissen zijn een korte hengel, een paar stuks kunstaas en een thermosfles genoeg.",
    },
    season: {
      title: "Het seizoen in één oogopslag",
      rows: [
        { period: "jan–apr", what: "De beste tijd om te ijsvissen." },
        { period: "apr–mei", what: "Vlagzalm is in het zuiden van Lapland beschermd van 1 april tot en met 31 mei." },
        { period: "juni", what: "De rivieren gaan open. In 2026 begon het zalmvissen in de Tornio op 8 juni. De Teno bleef gesloten voor zalmvissers." },
        { period: "jul–half aug", what: "De beste tijd voor zalm in de Tornio en de Simojoki." },
        { period: "16–25 aug", what: "In de Tornio alleen met een vlieg of kunstaas en een haak zonder weerhaak. Een zalm van meer dan 65 cm moet u terugzetten." },
        { period: "1 sep–30 nov", what: "Forel en zalm zijn in de rivieren beschermd." },
        { period: "Bronnen", what: "De data gelden voor de zomer van 2026 en komen van eräluvat.fi, valtioneuvosto.fi en simojoki.com." },
      ],
    },
    faq: {
      title: "Veelgestelde vragen over vissen in Lapland",
      items: [
        {
          q: "Heb ik een vergunning nodig om te ijsvissen?",
          a: "Nee, niet als u met één hengel op een gewoon meer vist. In stroomversnellingen en in gesloten gebieden mag u niet ijsvissen. Voor een net of meer hengels hebt u een vergunning nodig.",
        },
        {
          q: "Mag ik in 2027 op zalm vissen in de Teno?",
          a: "Dat is nog niet besloten. In de zomer van 2026 was vissen op zalm verboden, en Finland en Noorwegen besloten dat in het voorjaar. Kijk voor uw reis naar de regels voor 2027 op tenonkalatalousalue.fi.",
        },
        {
          q: "Hoeveel zalm mag ik meenemen uit de Tornio?",
          a: "In de zomer van 2026 mocht u één zalm per dag houden en twee in de hele zomer. De zalm moest minstens 50 cm lang zijn. Controleer de regels voor 2027 op eräluvat.fi.",
        },
        {
          q: "Mag ik mijn vangst meenemen naar huis vanuit Noorwegen?",
          a: "Ja, als u met een geregistreerd bedrijf hebt gevist. De limiet is 10 kg, twee keer per jaar. Zeevis die u op eigen houtje hebt gevangen, mag u niet mee over de grens nemen.",
        },
        {
          q: "Mag ik zelf koningskrab vangen?",
          a: "Nee. Boek een tocht bij een bedrijf met een vergunning. Die vindt u in Kirkenes en Varanger.",
        },
        {
          q: "Wie betaalt de nationale visheffing?",
          a: "Iedereen van 18 jaar of ouder die met kunstaas vist. In 2026 en 2027 kost de heffing € 47 per jaar, € 16 per week of € 6 per dag. Bent u in 1958 of eerder geboren, dan betaalt u niet.",
        },
        {
          q: "Waar kan ik in Lapland op zalm vissen?",
          a: "Op de Tornio en de Simojoki. In de zomer van 2026 mocht u op de Tornio op zalm vissen van 8 juni tot en met 25 augustus, met strengere regels vanaf 16 augustus. De Teno was toen gesloten voor zalmvissers. Controleer de nieuwe regels voor uw reis.",
        },
        {
          q: "Waarom is de minimummaat niet overal gelijk?",
          a: "In het noorden groeien de vissen langzamer. Een vlagzalm moet ten noorden van de 67e breedtegraad minstens 30 cm lang zijn en ten zuiden ervan minstens 35 cm. Een forel met een vetvin moet in het noorden minstens 50 cm lang zijn.",
        },
      ],
    },
    crossLinks: [
      {
        title: "Alle vistochten",
        blurb: "Tochten voor ijsvissen, zalm en koningskrab.",
      },
      {
        title: "Rivieren en meren in Lapland",
        blurb: "Lees over de natuur op LaplandNature.",
      },
      {
        title: "Noord-Noorwegen",
        blurb: "Zo komt u in Kirkenes.",
      },
    ],
  },
  nav: {
    home: 'Home', destinations: 'Bestemmingen', categories: 'Categorieën', about: 'Over ons', fishing: 'Vissen',
    bookCta: 'Bekijk tours', bookCtaShort: 'Bekijk tours', allDestinations: 'Alle bestemmingen →', allCategories: 'Alle categorieën →',
  },
  hero: {
    h1: "Boek activiteiten en excursies in Lapland.",
    sledLine: "Bestuur zelf de slee.",
    eyebrowWinter: "Winter in Fins Lapland",
    leadWinter: "Husky’s, sneeuwscooters, noorderlicht en sauna’s. Een lokaal bedrijf organiseert de tour.",
    eyebrow: 'Zomer in Fins Lapland',
    lead: "Wandel, ga kanoën en bezoek een rooksauna als de zon niet ondergaat. Een lokaal bedrijf organiseert de tour.",
    primaryCta: 'Bekijk tours', secondaryCta: 'Kies een bestemming',
    stayNearby: 'Overnachten in de buurt', stayNearbyDesc: 'Hotels en hutten',
    rentCar: 'Auto huren', rentCarDesc: 'Vanaf luchthaven Rovaniemi',
    auroraTours: 'Noorderlichttours', auroraToursDesc: 'Met de bus, met de sneeuwscooter of te voet',
    allCategories: 'Alle categorieën', allCategoriesDesc: 'Negen thema’s',
    huskyReindeer: "Husky en rendier",
    huskyReindeerDesc: "Maak een sledetocht of bezoek een boerderij",
    snowmobileTours: "Sneeuwscootersafari's",
    snowmobileToursDesc: "De gids rijdt voorop",
    summerAdventures: "Zomeravonturen",
    summerAdventuresDesc: "Wandelen, kanoën en vissen",
    scrollAria: 'Scroll naar categorieën',


  },
  summerBand: {
    eyebrow: "Zomertours",
    h2: 'Wat u in de zomer in Lapland kunt doen',
    lead: 'In juni en juli is het de hele nacht licht. U kunt wandelen, kanoën en vissen. In september zijn er herfstkleuren. Boek de tours in juli op tijd.',
    bookCta: 'Bekijk tours', browseCta: 'Lees de zomergids',
    imageKicker: 'Zomer', imageH3: 'Bekijk zomertours',
    highlights: [
      { title: 'Fjällwandelen', body: 'Pallas-Yllästunturi, de Karhunkierros en de route tussen Hetta en Pallas.' },
      { title: 'Kanoën', body: 'Op het Inarimeer kunt u ook ’s nachts kanoën.' },
      { title: 'Zalmvissen', body: 'In de Tornio in juni en juli. U hebt een vergunning nodig.' },
      { title: 'Tours in de nacht', body: 'Fotografeer, wandel of fiets als de zon niet ondergaat.' },
    ],
    gygTitle: 'Populaire tours nu', gygEyebrow: 'Direct te boeken',
  },
  destPicks: {
    kicker: "Onze keuze",
    h2: (n, place) => `${['', '', '', 'Drie', 'Vier', 'Vijf', 'Zes'][n] || n} gecontroleerde excursies in ${place}`,
    lede: (date) => `Op ${date} hebben we de pagina van elke tour geopend om te controleren of die nog wordt aangeboten. Prijs en vrije data staan op de pagina van de partner, dus noemen we ze hier niet.`,
    cta: "Bekijk beschikbaarheid",
    disclosure: "Wij ontvangen een commissie als u via de link boekt. Voor u blijft de prijs gelijk.",
  },
  hotelsStrip: {
    kicker: 'Waar overnachten', h2: "Overnachten in Lapland",
    lead: "Bekijk glazen iglo’s, hutten en hotels. Vergelijk de prijzen voor uw eigen data.",
    compareCta: 'Vergelijk hotels in Lapland',
    lodging: [
      { name: 'Glazen iglo\'s', blurb: 'U ziet de hemel vanuit uw bed.' },
      { name: 'Hutten aan het meer', blurb: 'Veel hutten hebben een eigen sauna en steiger.' },
      { name: 'Naast de pistes', blurb: 'Levi, Ylläs, Saariselkä, Pyhä en Ruka.' },
      { name: 'Hotels in de stad', blurb: 'In Rovaniemi, Kemi en Ivalo.' },
      { name: 'Hutten met een rooksauna', blurb: 'De sauna is donker en heet, en de stoom is zacht.' },
    ],
    comparePrices: 'Prijzen vergelijken',
  },
  bookingCta: {
    eyebrow: "Diensten van aparte bedrijven", heading: "Verblijf en huurauto in Lapland",
    blurb: "U boekt de hut bij Lomarengas en de auto bij DiscoverCars. LaplandVibes organiseert geen reizen. U sluit de overeenkomst rechtstreeks met het bedrijf.",
    activities: 'Activiteiten', activitiesDesc: 'Husky’s, sneeuwscooters, noorderlicht en ijsvissen. U krijgt meteen een bevestiging van GetYourGuide.',
    browseTours: 'Bekijk tours',
    stayNearby: 'Overnachten in de buurt', stayNearbyDesc: "Glazen iglo’s, hutten en hotels.",
    compareHotels: "Accommodaties vergelijken",
    rentCar: 'Auto huren', rentCarDesc: 'Vanaf de luchthavens van Rovaniemi, Kittilä, Ivalo en Kemi. Winterbanden zijn bij de prijs inbegrepen.',
    findBestPrice: 'Prijzen vergelijken',
    disclaimer: 'Op deze pagina staan partnerlinks. Wij ontvangen een commissie als u via zo’n link boekt. Voor u blijft de prijs gelijk.',
  },
  newsletter: {
    eyebrow: 'De #LaplandVibes-nieuwsbrief', h2: 'U hoort wanneer u tours het best kunt boeken',
    lead: 'Wij vertellen wanneer het noorderlicht te zien is en welke tours het eerst vol zijn. Wij sturen een nieuwsbrief als er iets te melden is.',
    benefits: [
      { title: 'Noorderlicht', body: 'Welke maanden goed zijn en hoe u de voorspelling leest.' },
      { title: 'Wat nu open is', body: 'Wanneer u terechtkunt voor husky’s, sneeuwscooters en sauna’s.' },
      { title: 'Nieuwe tours', body: 'Wat er nieuw is en wanneer u het kunt boeken.' },
    ],
    emailPlaceholder: 'Uw e-mailadres', subscribeBtn: 'Abonneren', subscribingBtn: 'Aanmelden…',
    successTitle: 'Bevestig nu nog uw aanmelding.', successBody: 'Wij hebben u een e-mail gestuurd. Open die en klik op de link.',
    alreadyTitle: 'U bent al aangemeld', alreadyBody: 'U krijgt een nieuwsbrief als er iets te melden is.',
    footnote: 'U kunt zich op elk moment afmelden.', errorFallback: 'Het aanmelden is niet gelukt. Probeer het opnieuw.',
  },
  activityCard: { findBook: 'Bekijk en boek', browseTours: 'Bekijk tours', planVisit: 'Lees verder' },
  home: {
    metaTitle: "Activiteiten en excursies in Lapland",
    metaDescription: "Sneeuwscootersafari's, huskysledetochten, noorderlichtexcursies en rooksauna's in Rovaniemi, Levi, Ylläs, Saariselkä en zes andere bestemmingen.",
    ogTitle: 'LaplandActivities · Zorgvuldig gekozen arctische ervaringen',
    categoriesKicker: 'Wat te doen', categoriesH2: 'Kies uw avontuur',
    categoriesLead: "Kies een thema en bekijk de tours en tips.",
    activitiesLabel: 'activiteiten', viewAllCategories: 'Bekijk alle categorieën',
    gygTitle: 'Goed beoordeelde tours', gygEyebrow: 'Nu boekbaar',
    featuredKicker: 'Onze aanraders', featuredH2: 'Topervaringen', seeAllTours: 'Bekijk alle tours',
    seasonsKicker: 'Seizoenen', seasonsH2: 'Vier seizoenen avontuur', seasonsLead: 'Elke maand kunt u andere dingen doen.',
    seasons: [
      { name: 'Winter', months: 'nov – mrt', blurb: 'Veel sneeuw en donkere avonden. Ga op pad met een sneeuwscooter of met husky’s en ga op zoek naar het noorderlicht.', temp: '-15 tot -5 °C' },
      { name: 'Lente', months: 'apr – mei', blurb: 'Nog steeds sneeuw, maar lichte dagen. Ga skiën of langlaufen en bekijk in mei de rendierkalfjes.', temp: '-5 tot +5 °C' },
      { name: 'Zomer', months: 'jun – aug', blurb: 'De zon gaat niet onder. Ga wandelen, kanoën, vissen en fietsen.', temp: '+10 tot +25 °C' },
      { name: 'Herfst', months: 'sep – okt', blurb: 'Herfstkleuren in september. Pluk bessen en paddenstoelen en kijk naar het eerste noorderlicht.', temp: '+5 tot -5 °C' },
    ],
    destinationsKicker: 'Waarheen', destinationsH2: 'Bestemmingen', viewAll: 'Alles bekijken', activitiesShort: 'activiteiten',
  },
  relatedSites: {
    kicker: 'Onze andere sites',
    h2: 'Wat hebt u nog nodig voor uw reis?',
    lead: 'Op deze sites vindt u een verblijf en meer informatie.',
    links: [
      { pre: 'Als u met husky’s op pad wilt, lees dan de', anchor: "gids voor huskysafari's", post: '. Daarin worden huskyfarms en prijzen vergeleken.' },
      { pre: 'Als u sneeuwscooter wilt rijden, bekijk dan de', anchor: 'sneeuwscooterroutes en prijzen', post: 'in Lapland.' },
      { pre: 'Als u wilt skiën, kijk dan', anchor: 'waar u kunt skiën in Lapland', post: '.' },
      { pre: 'Als u de natuur in wilt, lees dan over het', anchor: 'noorderlicht en nationale parken', post: '.' },
      { pre: 'Kijk, voordat u tours boekt,', anchor: 'waar u in Lapland verblijft', post: '. U kunt kiezen uit iglo’s, hutten en hotels.' },
    ],
  },
  faq: {
    kicker: 'Goed om te weten',
    h2: 'Vragen over activiteiten in Lapland',
    lead: 'Dit zijn de vragen die reizigers het vaakst stellen.',
    items: [
      {
        q: 'Welke activiteiten kunt u in Lapland doen?',
        a: 'In de winter kunt u met husky’s, rendieren en sneeuwscooters op pad, skiën, ijsvissen en naar het noorderlicht kijken. In de zomer kunt u wandelen, kanoën, vissen en goud wassen. Sauna’s en musea kunt u het hele jaar bezoeken.',
      },
      {
        q: 'Wanneer kunt u het best naar Lapland komen?',
        a: 'Kom van november tot en met maart als u sneeuw en noorderlicht wilt. Kom van juni tot en met augustus als u wilt wandelen en kanoën. In april is er sneeuw en veel licht. In september zijn er herfstkleuren en noorderlicht.',
      },
      {
        q: 'Hoeveel kosten activiteiten in Lapland?',
        a: 'Dat hangt af van de tour en van de duur. Een korte rendierrit of een bustour is het goedkoopst. Een lange husky- of sneeuwscootertocht kost meer, maar vaak zijn thermopakken, laarzen en een gids bij de prijs inbegrepen. U ziet de prijs voordat u betaalt.',
      },
      {
        q: 'Zijn activiteiten in Lapland geschikt voor jonge kinderen?',
        a: 'Ja, veel activiteiten wel. Voor kleine kinderen zijn een korte rendierrit, een huskyfarm, sleeën en de Kerstman geschikt. Op een sneeuwscootertocht zitten kinderen in een slee, en voor de bestuurder geldt een leeftijdsgrens. Een noorderlichttocht kan lang en koud zijn. Controleer de leeftijdsgrens voordat u boekt.',
      },
      {
        q: 'Moet u activiteiten in Lapland vooraf boeken?',
        a: 'Ja, dat is verstandig. Met Kerst, met oud en nieuw en in februari en maart raken husky- en sneeuwscootertochten vol. In andere perioden vindt u vaak een paar dagen van tevoren nog een plaats.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Activiteiten in Lapland per soort',
    metaDescription: 'Blader door arctische activiteiten per categorie, van avontuur, dieren en noorderlicht tot wintersport, wellness, cultuur, zomer en eten en drinken.',
    kicker: 'Wat te doen', h1: 'Activiteiten in Lapland per soort',
    lead: "Kies een thema en bekijk de tours en tips.",
    activitiesLabel: 'activiteiten', exploreAdventures: 'Bekijk tours', explore: 'Bekijk',
    gygTitle: 'Bekijk tours in Lapland', gygEyebrow: 'Alle categorieën',
  },
  categoryPage: {
    notFoundH1: 'Categorie niet gevonden', backCategories: '← Terug naar categorieën',
    allCategoriesNav: 'Alle categorieën',
    activitiesCount: (n) => `${n} activiteiten`,
    comingSoon: 'Voor dit thema zijn er nog geen tours.',
    gygTitlePrefix: 'Populaire tours,', gygEyebrow: 'Boek op GetYourGuide',
    browseOthers: 'Bekijk andere categorieën', allCategoriesLink: 'Alle categorieën →',
  },
  destinationsIndex: {
    metaTitle: 'Bestemmingen in Lapland & Kuusamo',
    metaDescription: 'Tours en activiteiten per bestemming. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio en Tornio. Kies waar u naartoe gaat.',
    kicker: 'Waarheen', h1: 'Bestemmingen',
    lead: 'Kies een plaats en zie wat u daar kunt doen en hoe u er komt.',
    activitiesLabel: 'activiteiten', explore: 'Bekijk',
    gygTitle: 'Boekbare tours in heel Lapland', gygEyebrow: 'Alle bestemmingen',
  },
  destinationPage: {
    notFoundH1: 'Bestemming niet gevonden', backDestinations: '← Terug naar bestemmingen',
    allDestinationsNav: 'Alle bestemmingen', bookActivitiesIn: 'Bekijk tours',
    stayIn: 'Verblijf in', activitiesShort: 'activiteiten',
    mustDoKicker: 'Onze aanraders', mustDoH2: "Onze keuze ter plaatse",
    localKicker: 'Goed om te weten', localH2: 'Insidertips',
    operatorsLabel: 'Bedrijven die tours organiseren',
    gygTitlePrefix: 'Te boeken in', gygTitleSuffix: 'tours', gygEyebrow: 'Nu boekbaar',
    allActivitiesKicker: 'Alle activiteiten',
    thingsToDoIn: 'activiteiten in', moreSoon: 'Binnenkort meer tours in',
    sleepInPrefix: 'Slaap in', sleepInBlurb: 'Glazen iglo’s, hutten en hotels. Vergelijk de prijzen op Trip.com.',
    compareHotels: "Accommodaties vergelijken",
    driveYourself: 'Auto huren', driveYourselfBlurb: 'De afstanden zijn groot, en met een auto komt u het makkelijkst rond. Vergelijk verhuurbedrijven op de dichtstbijzijnde luchthaven.',
    findBestPrice: 'Prijzen vergelijken',
    keepExploringKicker: 'Lees verder', otherDestinationsH2: 'Andere bestemmingen', allDestinations: 'Alle bestemmingen',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Ga in de ochtend naar het Kerstmandorp. Dan zijn de rijen korter.', icon: '🎅' },
        { tip: 'De poolcirkel oversteken is gratis. Een certificaat kost een paar euro bij de toeristeninformatie.', icon: '📜' },
      ],
      levi: [
        { tip: 'In Hullu Poro zijn er concerten, en in het weekend is het er druk.', icon: '🍺' },
        { tip: 'Veel pistes zijn verlicht, dus u kunt ook in de avond skiën.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'De dorpen zijn klein, dus de hemel is donker. Het noorderlicht is goed te zien.', icon: '✨' },
        { tip: 'Kies Äkäslompolo als u rust zoekt. In Ylläsjärvi is er meer uitgaansleven.', icon: '🏔️' },
        { tip: 'Er is ongeveer 300 km aan loipes. Maart is een goede tijd om te langlaufen, want de dagen zijn lang.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'De rooksauna van Kiilopää is op bepaalde tijden open. Controleer die voor vertrek.', icon: '🧖' },
        { tip: 'In Tankavaara kunt u goud wassen. U mag alles houden wat u vindt.', icon: '🥇' },
        { tip: 'De wildernishutten in het nationale park zijn gratis. U kunt ze niet reserveren.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Trek een halve dag uit voor het Samische museum Siida.', icon: '🏛️' },
        { tip: 'Boottochten op het Inarimeer zijn er alleen van juni tot en met september.', icon: '⛵' },
        { tip: 'Kruipbramen zijn eind juli rijp. U vindt ze langs het pad naar Pielpajärvi.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Boek een berenkijkhut maanden van tevoren.', icon: '🐻' },
        { tip: 'De Pieni Karhunkierros is 12 km lang. U loopt die route in één dag.', icon: '🥾' },
        { tip: 'In Ruka kunt u al in oktober skiën.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'De bomen op de Riisitunturi zijn van januari tot en met maart bedekt met een dikke laag sneeuw.', icon: '🌲' },
        { tip: 'Naar de bevroren watervallen van Korouoma is het ongeveer 3 km lopen.', icon: '🧊' },
        { tip: 'In de fabriekswinkel van Pentik koopt u servies voor minder geld.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'De ijsbreker Sampo vaart alleen van december tot en met april. Boek op tijd.', icon: '🚢' },
        { tip: 'Op het terrein van het SnowCastle is er in de winter een sneeuwpark. De sneeuwhal is het hele jaar open.', icon: '❄️' },
        { tip: 'Bij Green Zone Golf speelt u tijdens één ronde in Finland en in Zweden.', icon: '⛳' },
        { tip: 'In Zweden is het een uur vroeger dan in Finland. Controleer de openingstijden van de winkels.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'In de winter rijdt er een sneeuwtrein naar de amethistmijn. In de zomer gaat u te voet.', icon: '💎' },
        { tip: 'De trappen van Isokuru zijn alleen in de zomer open. In de winter loopt de route om via Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä heeft grotere pistes en meer restaurants. Luosto is rustiger.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Eén nachttrein per dag rijdt helemaal door naar Kemijärvi.', icon: '🚂' },
        { tip: 'In de straten staan het hele jaar grote houten beelden.', icon: '🪵' },
        { tip: 'Naar de pistes van Pyhä is het 50 km.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Wie ik ben en hoe ik tours in Lapland kies",
    metaDescription: "Ik ben Vesa Pesola en ik maak LaplandActivities. Ik leg uit hoe tours in Lapland op de site komen, hoe u boekt en wanneer ik commissie krijg.",
    eyebrow: "Over de website",
    h1: "Wie er achter LaplandActivities zit",
    lead: "Op deze site ziet u wat er in Lapland te doen is en bij wie u een tour kunt boeken.",
    whoH2: "Wie ik ben",
    whoBody: "Ik ben Vesa Pesola. Lapland verdient het om net zo goed aan de wereld verkocht te worden als het een bezoek waard is, en daarom maak ik deze site. Ik reis naar het noorden om de plekken met eigen ogen te zien, het laatst in juli en in oktober. De website wordt uitgegeven door LaPeso Oy, een bedrijf dat ik zelf heb opgericht.",
    howH2: "Hoe een tour op de site komt",
    howItems: [
      "Elke tour heeft een bij naam genoemde organisator en is te boeken. Daarnaast toon ik gratis openbare plekken, zoals nationale parken.",
      "Ik controleer van elke tour het seizoen, de duur en de inhoud op de pagina van de organisator of van GetYourGuide voordat ik die hier plaats.",
    ],
    earnH2: "Waar ik aan verdien",
    earnBody: "Als u via mijn link boekt bij GetYourGuide, Sembo, Lomarengas, Trip.com of DiscoverCars, krijg ik commissie. U betaalt dezelfde prijs als op de eigen site van de partner. Een bedrijf kan ook advertentieruimte kopen, en advertenties zijn als zodanig gemarkeerd. De commissie bepaalt niet de volgorde van de tours.",
    earnLocal: "Als u via mijn site de tour van een lokaal bedrijf boekt, betaalt dat bedrijf mij commissie.",
    notH2: "Wat ik niet doe",
    notItems: [
      "Ik organiseer en verkoop zelf geen tours. De boekings- en annuleringsvoorwaarden komen van de organisator of de boekingsdienst.",
      "Over wijzigingen en terugbetalingen beslis ik niet. Neem contact op met degene bij wie u hebt geboekt.",
      "Uw e-mailadres verkoop ik niet. U kunt de nieuwsbrief met één klik opzeggen.",
    ],
    factsH2: "Bedrijfsgegevens",
    facts: [
      { label: "Uitgever", value: "LaPeso Oy" },
      { label: "Bedrijfsnummer (Y-tunnus)", value: "3309136-7" },
      { label: "Land", value: "Finland" },
      { label: "E-mail", value: "info@laplandvibes.com" },
    ],
    contactH2: "Neem contact op",
    contactBody: "Of u nu reiziger, organisator van tours of partner bent, schrijf naar info@laplandvibes.com. Ik antwoord in het Fins of Engels.",
    termsLead: "De volledige toelichting op partnerlinks en onze redactionele uitgangspunten staan in onze",
    termsLink: "gebruiksvoorwaarden",
    termsAfter: ".",
    backHome: "Terug naar home",
    methodLink: "Zo vergelijk ik tours",
  },
  trust: {
    "toggle": "Gegevens en voor wie de tour niet geschikt is",
    "operator": "Aanbieder",
    "price": "Prijs",
    "duration": "Duur",
    "age": "Leeftijd",
    "group": "Groepsgrootte",
    "notFor": "Niet geschikt voor",
    "notStated": "niet vermeld",
    "priceAged": "bekijk de prijs op de site van de aanbieder",
    "priceRead": "Prijs gecontroleerd op {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} per volwassene (13–99 jaar) voor tochten tussen {from} en {to}", "range": "{price} per volwassene (13–99 jaar), afhankelijk van de vertrekdatum tussen {from} en {to}" },
      "ruk-husky": { "one": "{price} per persoon voor tochten tussen {from} en {to}", "range": "{price} per persoon, afhankelijk van de vertrekdatum tussen {from} en {to}" },
      "yll-snowmobile": { "one": "{base} met twee personen op de sneeuwscooter. Alleen rijden kost {extra} meer" },
      "yll-aurora-hunt": { "one": "Basisprijs {base}" }
    },
    "source": "Op {date} gelezen op {host}, de eigen site van de aanbieder.",
    "bookingNote": "De knop opent GetYourGuide. De prijs kan daar anders zijn dan op de site van de aanbieder.",
    "methodLink": "Zo vergelijken wij",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 uur in totaal, waarvan ongeveer 2 uur op de sneeuwscooter",
        "age": "Minstens 6 jaar. De bestuurder moet 18 jaar zijn en rijbewijs B hebben. Kinderen onder 15 jaar zitten in de slee van de gids. Wie 15 jaar of ouder is, mag als passagier op de sneeuwscooter meerijden als hij of zij minstens 140 cm lang is. Wie jonger is dan 18 jaar, moet met een volwassene mee.",
        "group": "Maximaal 8 gasten. Er zitten twee personen op één sneeuwscooter",
        "notFor": [
          "Kinderen onder 6 jaar",
          "Zwangere reizigers en mensen met pijn in de rug of nek",
          "Zelf rijden zonder rijbewijs B of onder 18 jaar",
          "Wie zeker het noorderlicht wil zien. De aanbieder belooft dat niet",
          "Wie niet voor schade wil betalen. De bestuurder betaalt maximaal € 950 per sneeuwscooter. Met extra dekking vervalt dat bedrag"
        ]
      },
      "lev-husky-safari": {
        "duration": "Ongeveer 3 uur. Het vervoer vertrekt vanuit het centrum van Levi, Hissitie 11, en keert daar terug",
        "age": "Minstens 4 jaar. Vanaf 13 jaar betaalt u de volwassenenprijs.",
        "group": null,
        "notFor": [
          "Kinderen onder 4 jaar",
          "Wie een eigen slee wil voor dezelfde prijs. Twee personen delen een slee en wisselen van plaats. Alleen rijden kost meer",
          "Wie voor dezelfde dag wil boeken. Boek uiterlijk de dag ervoor om 18.00 uur"
        ]
      },
      "ruk-husky": {
        "duration": "2 uur, waarvan ongeveer 1 uur op de slee",
        "age": "Een volwassene bestuurt het span. Kinderen en jongeren zitten in de slee. Het kinderticket is voor 1 tot en met 14 jaar",
        "group": "4–10 personen",
        "notFor": [
          "Wie niet fit genoeg is om de honden te sturen",
          "Kinderen en jongeren die zelf willen sturen",
          "Wie zeker wil zijn dat de tour doorgaat. Bij minder dan 4 deelnemers wordt de tour geannuleerd en krijgt u uw geld terug",
          "Wie geen winterkleding heeft. Kleding is niet bij de prijs inbegrepen"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 uur, waarvan ongeveer 4–5 uur rijden",
        "age": "Minstens 13 jaar. De bestuurder moet 18 jaar zijn en rijbewijs B hebben. Wie minstens 140 cm lang is, betaalt de volwassenenprijs.",
        "group": "Minstens 2 volwassenen. Een maximum wordt niet vermeld",
        "notFor": [
          "Kinderen onder 13 jaar",
          "Zwangere reizigers en mensen met een zwakke rug of zwakke gewrichten",
          "Zelf rijden zonder rijbewijs B of onder 18 jaar",
          "Wie niet voor schade wil betalen. U betaalt maximaal € 990 per sneeuwscooter. Met een verzekering van € 20 betaalt u maximaal € 150"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 uur, ongeveer 200 km met de bus",
        "age": null,
        "group": null,
        "notFor": [
          "Wie zeker het noorderlicht wil zien. De aanbieder belooft dat niet",
          "Kleine kinderen, want u bent lang buiten en de tour eindigt laat. De ouders beslissen"
        ]
      }
    },
    "page": {
      "metaTitle": "Zo vergelijken wij tours in Lapland, bronnen en datums",
      "metaDescription": "Elk gegeven bij een gecontroleerde tour komt van de site van de aanbieder zelf, met datum. Wat ‘niet vermeld’ betekent, hoe wij sorteren en hoe wij verdienen.",
      "breadcrumb": "Zo vergelijken wij",
      "eyebrow": "Zo doen wij het",
      "h1": "Zo vergelijken wij tours",
      "lead": "Bij elk cijfer staat waar en wanneer wij het hebben gelezen.",
      "sections": [
        {
          "q": "Waar komen de gegevens vandaan?",
          "a": "Van de eigen website van de aanbieder, gelezen op de vermelde datum.",
          "body": [
            "Wij kijken wie de tour organiseert. Op de eigen site van het bedrijf lezen wij de prijs, de duur, de leeftijdsgrens en de groepsgrootte.",
            "Het adres en de datum staan naast de cijfers. Staat een gegeven niet op de site van het bedrijf, dan laten wij het weg."
          ]
        },
        {
          "q": "Wat betekent ‘niet vermeld’?",
          "a": "De aanbieder vermeldt het niet op de eigen pagina.",
          "body": [
            "Op de kaart staat dan ‘niet vermeld’. Wij gokken niet.",
            "Vraag het aan het bedrijf voordat u boekt."
          ]
        },
        {
          "q": "Waarom verdwijnt de prijs soms?",
          "a": "Omdat wij een prijs maar zeven dagen tonen.",
          "body": [
            "Prijzen veranderen vaak. Na een week halen wij het bedrag weg en verwijzen wij u naar de site van het bedrijf.",
            "U betaalt de prijs die u op GetYourGuide ziet. Die kan anders zijn dan op de eigen site van het bedrijf."
          ]
        },
        {
          "q": "Hoe bepalen wij voor wie een tour niet geschikt is?",
          "a": "Dat lezen wij in de voorwaarden van de aanbieder.",
          "body": [
            "In de voorwaarden staan de regels voor leeftijd, rijbewijs, gezondheid en groepsgrootte. Als de aanbieder alleen advies geeft, vermelden wij het als advies.",
            "Wij voegen geen eigen grenzen toe."
          ]
        },
        {
          "q": "Hoe komt de volgorde tot stand?",
          "a": "Eerst komen de tours van dit seizoen. De commissie heeft geen invloed op de volgorde.",
          "body": [
            "De redactie bepaalt in welke volgorde de tours staan.",
            "Een betaalde kaart is gemarkeerd als partner. Die staat altijd na de eerste tour."
          ]
        },
        {
          "q": "Hoe verdienen wij geld?",
          "a": "Wij ontvangen een commissie als u via onze link boekt.",
          "body": [
            "GetYourGuide betaalt de commissie. U betaalt dezelfde prijs als ieder ander.",
            "De commissie verandert niets aan de cijfers en ook niet aan wat wij schrijven."
          ]
        }
      ],
      "correctionH2": "Klopt een gegeven over uw tour niet?",
      "correctionA": "Laat het ons weten, dan controleren wij het aan de hand van uw eigen pagina.",
      "correctionPre": "Stuur de naam van de tour, het juiste gegeven en een link naar uw pagina naar ",
      "correctionPost": ". Wij controleren het en corrigeren de kaart.",
      "correctionForm": "U kunt ook het formulier ‘Een fout gevonden?’ onderaan de pagina gebruiken.",
      "checkedH2": "Tours met gecontroleerde gegevens",
      "checkedLead": "De cijfers van deze tours komen van de eigen site van de aanbieder.",
      "backHome": "Terug naar home"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, ethisch beren kijken in Finland",
    metaDescription: "Bear Kuusamo brengt u naar hutten om wilde bruine beren te zien in de grensbossen ten oosten van Kuusamo, aan de rand van Lapland.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Commercieel partnerschap: Bear Kuusamo",
    anchorWatching: "beren spotten in Finland",
    anchorTour: "berentour in Finland",
    hero: {
      eyebrow: "Wilde dieren, aan de rand van Lapland",
      title: "Bear Kuusamo, ethisch beren kijken in Finland aan de rand van Lapland",
    },
    intro: {
      para1: "In de grensbossen ten oosten van Kuusamo, waar het boreale bos ononderbroken naar de grens loopt, stappen bruine beren in de lange noordelijke schemering uit de bosrand. Bear Kuusamo begeleidt reizigers al meer dan twintig jaar naar die stilte. Naar eigen zeggen is het het oudste bedrijf voor berenobservatie in de regio Ruka–Kuusamo en de noordelijkste van het land.",
      para2Pre: "Dit is de vrije natuur ",
      para2Post: ", geen dierentuin en geen show. De hutten staan in een beschermd stuk bos dat grenst aan Nationaal Park Paanajärvi, net over de Russische grens. Oprichter Pekka Veteläinen en zijn gidsen werken samen met Metsähallitus en onderzoekers en verstoppen het voer op steeds wisselende plekken, zodat de beren op hun natuurlijke manier zoeken en foerageren. De beren blijven wild en raken niet gewend aan mensen; u krijgt gewoon een rustige, goed geplaatste plek om ze te bekijken.",
    },
    hide: {
      title: "Een nacht in een hut",
      body: "Zeven houten hutten staan aan de bosrand, gebouwd om menselijk geluid en geur binnen te houden. Panoramaramen geven kijkers een vrij zicht op de open plek, en fotografen hebben eigen cameraopeningen met beanbags en videokoppen, zodat niemand door glas hoeft te fotograferen. De hoofdhut is rolstoeltoegankelijk en de toiletten zitten in eigen, aparte ruimtes. Vanuit de ramen ziet u misschien bruine beren en, in de lente, een veelvraat die voorbijglipt, zeearenden boven u en de raven wier geroep de gidsen vertelt dat een beer dichtbij is.",
    },
    treeCaption: "Een jonge bruine beer klimt in een den bij de hutten.",
    ways: {
      title: "Twee manieren om te gaan",
      eveningLabel: "Avondtocht (ongeveer 4 uur, 18–22 uur)",
      eveningBody: "Een begeleide wandeling naar de hut en de best verlichte uren van de noordelijke avond.",
      overnightLabel: "Nachttocht",
      overnightBody: "De avond verlengd tot de ochtend, en vaak het rijkere schouwspel. In de nachtelijke uren komen er doorgaans veel meer beren, van grote mannetjes tot, zelfs rond midzomer, een moeder met haar jongen, en in zomernachten gaan de beren zwemmen.",
      season: "Begeleiding en verzekering zijn inbegrepen, en het seizoen loopt van 1 mei tot 30 september. De lente brengt moeders met jongen, en rond midzomer gaat de zon hier helemaal niet onder, zodat u de hele lichte nacht door beren kunt bekijken en fotograferen. Blijft het bos leeg, dan brengt de Originele Berengarantie u gratis terug voor nog een avond.",
      bookingPre: "Actuele prijzen, data en beschikbaarheid staan op ",
      bookingLink: "de eigen boekingspagina van Bear Kuusamo",
      bookingPost: ".",
    },
    where: {
      title: "Waar het ligt",
      pre: "Kuusamo ligt in het noordoosten van Finland, pal tegen de grens van Lapland, tussen de heuvels en oerbossen rond Nationaal Park Oulanka. Het is de natuurlijke uitvalsbasis wanneer u uw eigen ",
      post: " plant. Vlieg naar Kuusamo of rijd erheen vanuit Ruka, en u bent binnen een uur bij de hutten.",
    },
    cta: "Boek rechtstreeks bij Bear Kuusamo",
    imageAlts: {
      hero: "Een wilde bruine berin met twee jongen aan de bosrand bij Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
      tree: "Een jonge wilde bruine beer die in een den klimt bij de hutten van Bear Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "Meer over Bear Kuusamo",
    photoCredit: "Foto's: Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Commercieel partnerschap",
      title: "Wilde beren kijken met Bear Kuusamo",
      blurb: "De oudste berenhutten in de regio Ruka–Kuusamo, aan de rand van Lapland. Avond- en nachttochten, 1 mei tot 30 september.",
      cta: "Lees de gids",
    },
  },
  privacy: {
    metaTitle: 'Privacybeleid',
    metaDescription: 'Hoe LaPeso Oy (LaplandActivities) persoonsgegevens verwerkt, van nieuwsbriefaanmeldingen en statistieken tot affiliatecookies. AVG- en ePrivacy-conform.',
  },
  terms: {
    metaTitle: 'Gebruiksvoorwaarden',
    metaDescription: "Gebruiksvoorwaarden van laplandactivities.fi over inhoud, licenties, affiliate-informatie, aansprakelijkheid en redactionele normen.",
  },
  cookie: {
    metaTitle: 'Cookiebeleid',
    metaDescription: 'Welke cookies laplandactivities.fi plaatst, waarvoor ze dienen en hoe u uw toestemming wijzigt. AVG- en ePrivacy-conforme cookieverklaring van LaPeso Oy.',
  },
  notFound: {
    metaTitle: '404', h2: 'Pagina niet gevonden',
    body: 'Het adres klopt niet of de pagina is verwijderd. Zoek tours op de startpagina.',
    backCta: 'Terug naar home',
  },
};

export default nl
