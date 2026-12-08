import type { SectionCopy } from './types'

const sv: SectionCopy = {
  nav: {
    home: 'Hem',
    destinations: 'Resmål',
    categories: 'Kategorier',
    about: 'Om oss',
    fishing: 'Fiskeguide',
    bookCta: 'Utforska turer',
    bookCtaShort: 'Utforska turer',
    allDestinations: 'Alla resmål →',
    allCategories: 'Alla kategorier →',
  },
  hero: {
    eyebrow: 'Finska Lappland · Norrsken till midnattssol',
    lead: 'Snöskotersafarier, hundspann, norrskensjakt, rökbastu och forsränning under midnattssolen. Boka direkt hos noggrant utvalda researrangörer i Rovaniemi, Levi, Ylläs, Saariselkä och andra orter.',
    primaryCta: 'Utforska turer',
    secondaryCta: 'Utforska resmål',
    stayNearby: 'Boende i närheten',
    stayNearbyDesc: 'Sembo, bästa priser',
    rentCar: 'Hyr bil',
    rentCarDesc: 'Från Rovaniemi flygplats',
    auroraTours: 'Norrskensturer',
    auroraToursDesc: 'Noggrant utvalda researrangörer',
    allCategories: 'Alla kategorier',
    allCategoriesDesc: '9 sätt att uppleva Arktis',
    huskyReindeer: "Husky och ren",
    huskyReindeerDesc: "Slädturer och gårdsbesök",
    snowmobileTours: "Skotersafarin",
    snowmobileToursDesc: "Guidade safarin",
    summerAdventures: "Sommaräventyr",
    summerAdventuresDesc: "Vandringar, älvar, midnattssol",
    scrollAria: 'Skrolla till kategorier',
  },
  summerBand: {
    eyebrow: "Sommarsäsongen · boka nu",
    h2: 'Lappland på sommaren är den bäst bevarade hemligheten.',
    lead: 'Midnattssolen går aldrig ner. Skogarna öppnar sig. Laxen vandrar och fjällen färgas röda av ruska från augusti. De flesta researrangörer har fortfarande gott om lediga platser i juni. I juli är de bästa tiderna redan bokade.',
    bookCta: 'Utforska turer',
    browseCta: 'Utforska sommarguiden',
    imageKicker: 'Sommarkategori',
    imageH3: '8 sätt att uppleva midnattssolen',
    highlights: [
      { title: 'Fjällvandring', body: 'Pallas-Yllästunturi, Karhunkierros, Hetta-Pallas. Långa dagar, inga folkmassor.' },
      { title: 'Kajak & SUP', body: 'Öarna i Enare träsk och sjöar under midnattssolen, spegelblankt vatten fram till klockan 01.' },
      { title: 'Flugfiske efter lax', body: 'Lax vandrar upp i Tornionjoki med topp i juni–juli.' },
      { title: 'Midnattssolsturer', body: 'Fotografering, svampplockning, fjällcykling. Allt i dygnet-runt-ljus.' },
    ],
    gygTitle: 'Lapplands mest bokade turer just nu',
    gygEyebrow: 'Bokningsbart nu · Fri avbokning',
  },
  destPicks: {
    kicker: "Våra val",
    h2: (n, place) => `${['', '', '', 'Tre', 'Fyra', 'Fem', 'Sex'][n] || n} kontrollerade utflykter i ${place}`,
    lede: (date) => `Handplockade, och vi öppnade var och en den ${date} för att se att den fortfarande säljs. Pris och tillgänglighet finns på partnerns sida, därför trycker vi dem inte här.`,
    cta: "Se tillgänglighet",
    disclosure: "Partnerlänkar: en bokning ger oss provision, priset för dig är detsamma.",
  },
  hotelsStrip: {
    kicker: 'Var du kan bo',
    h2: 'Boka sängen först.',
    lead: 'Aktiviteter är enkelt, eftersom de flesta researrangörer utökar kapaciteten. Boendet du egentligen vill ha blir slutbokat månader i förväg. Säkra rummet först och boka sedan turerna.',
    compareCta: 'Jämför hotell i Lappland',
    lodging: [
      { name: 'Glasigloo', blurb: 'Sov under norrskenet genom ett välvt glastak. Lapplands mest bokade nätter.' },
      { name: 'Timmerstugor vid sjön', blurb: 'Rökbastu, vedeldad badtunna, egen brygga. Året runt.' },
      { name: 'Fjällorter', blurb: 'Levi · Ylläs · Saariselkä · Ruka (Kuusamo, strax söder om Lapplands gräns). Ski-in/ski-out samt sommaraktiviteter.' },
      { name: 'Boutiquehotell i stan', blurb: 'Rovaniemi, Kemi, Ivalo. Designhotell med kök och nära till stadslivet.' },
      { name: 'Rökbastustugor', blurb: 'Den äkta savusaunan: liten, mörk och absurt varm.' },
    ],
    comparePrices: 'Jämför priser',
  },
  bookingCta: {
    eyebrow: 'Planera hela resan',
    heading: 'Boka aktiviteter, boende och bilhyra på ett ställe',
    blurb: 'Tre klick så är din Lapplandsresa klar: noggrant utvalda researrangörer via GetYourGuide, de bästa boendeerbjudandena via Sembo och en bil som väntar på flygplatsen.',
    activities: 'Aktiviteter',
    activitiesDesc: 'Hundspannssafarier, snöskoter, norrskensturer och pilkfiske, med omedelbar bekräftelse via GetYourGuide.',
    browseTours: 'Utforska turer',
    stayNearby: 'Boende i närheten',
    stayNearbyDesc: 'Glasiglo, timmerstugor, ski-in-hotell. Boka sängen först, för de bästa blir snabbt slutbokade.',
    compareHotels: 'Jämför hotell',
    rentCar: 'Hyr bil',
    rentCarDesc: 'Jämför biluthyrare vid flygplatserna i Rovaniemi, Kittilä, Ivalo och Kemi. Vinterdäck ingår.',
    findBestPrice: 'Hitta bästa pris',
    disclaimer: 'ⓘ Den här sidan innehåller affiliatelänkar. LaplandVibes kan få provision när du bokar, utan extra kostnad för dig.',
  },
  newsletter: {
    eyebrow: 'Nyhetsbrevet från #LaplandVibes',
    h2: 'Få koll på bokningsfönstren som alltid blir slutbokade.',
    lead: 'Ett kort mejl när något är värt att flagga för: hur norrskenssäsongen ser ut, vilka arrangörer som håller öppet under smältsäsongen och vilka turer som tar slut först.',
    benefits: [
      { title: 'Norrskenskunskap', body: 'När säsongen är som bäst, hur du läser Kp-index och vilka månader som har mörkast himmel.' },
      { title: 'Vad som är öppet just nu', body: 'Verkliga säsongsfönster för hundspann, snöskoter och bastu.' },
      { title: 'Lokala tips', body: 'Säsongens turer och när de går att boka.' },
    ],
    emailPlaceholder: 'Din e-postadress',
    subscribeBtn: 'Prenumerera',
    subscribingBtn: 'Prenumererar …',
    successTitle: 'Nästan klart.',
    successBody: 'Bekräfta din prenumeration i mejlet vi just skickade.',
    alreadyTitle: 'Redan på listan!',
    alreadyBody: 'Det ser ut som att du redan prenumererar. Vi hörs snart.',
    footnote: 'Avsluta prenumerationen när du vill.',
    errorFallback: 'Prenumerationen misslyckades. Försök igen.',
  },
  activityCard: {
    findBook: 'Hitta & boka',
    browseTours: 'Utforska turer',
    planVisit: 'Planera ditt besök',
  },
  home: {
    metaTitle: 'Aktiviteter i Lappland: 79 upplevelser på 10 orter',
    metaDescription: 'Skotersafari, hundspann, norrskensturer och rökbastu i Rovaniemi, Levi, Ylläs, Saariselkä och sex orter till. Priser direkt från arrangörerna.',
    ogTitle: 'LaplandActivities · Noggrant utvalda arktiska upplevelser',
    categoriesKicker: 'Vad du kan göra',
    categoriesH2: 'Välj ditt äventyr',
    categoriesLead: 'Nio sätt att uppleva Arktis. Välj en kategori så guidar vi dig till noggrant utvalda researrangörer.',
    activitiesLabel: 'aktiviteter',
    viewAllCategories: 'Visa alla kategorier',
    gygTitle: 'Veckans högst rankade turer i Lappland',
    gygEyebrow: 'Bokningsbart nu',
    featuredKicker: 'Utvalt',
    featuredH2: 'Bästa upplevelserna',
    seeAllTours: 'Se alla bokningsbara turer',
    seasonsKicker: 'Året runt',
    seasonsH2: 'Fyra årstider av äventyr',
    seasonsLead: 'Varje årstid förvandlar Lappland till ett annat land.',
    seasons: [
      { name: 'Vinter', months: 'nov – mar', blurb: 'Djup snö, polarnätter, norrsken på topp. Snöskoter, hundspann, rökbastu.', temp: '−15 till −5 °C' },
      { name: 'Vår', months: 'apr – maj', blurb: 'Snö kombinerat med dagsljus. Vårskidåkning, renkalvning, norrsken fram till mitten av april.', temp: '−5 till +5 °C' },
      { name: 'Sommar', months: 'jun – aug', blurb: 'Midnattssolen går aldrig ner. Vandring, kajak, laxfiske, mountainbike.', temp: '+10 till +25 °C' },
      { name: 'Höst', months: 'sep – okt', blurb: 'Ruska färgar fjällen. Norrskenet återvänder. Svamp- och bärsäsong.', temp: '+5 till −5 °C' },
    ],
    destinationsKicker: 'Vart du ska åka',
    destinationsH2: 'Resmål',
    viewAll: 'Visa alla',
    activitiesShort: 'aktiviteter',
  },
  relatedSites: {
    kicker: 'Mer från #LaplandVibes',
    h2: 'Planera resten av din arktiska resa',
    lead: 'Aktiviteter är bara halva resan. Våra systerguider i Lapplandsnätverket går djupare in på resten.',
    links: [
      { pre: 'Ska du åka hundspann? Vår', anchor: 'dedikerade guide till hundspannssafari', post: 'jämför hundgårdar, sträckor och priser.' },
      { pre: 'Föredrar du att köra själv? Se de bästa', anchor: 'snöskotersafari-rutterna och priserna', post: 'i hela Lappland.' },
      { pre: 'Jagar du färsk pudersnö? Ta reda på', anchor: 'var du kan åka skidor i Lappland', post: 'med jämförelser ort för ort.' },
      { pre: 'För den lugna sidan av Arktis, läs om', anchor: 'norrsken och nationalparker', post: 'och de bästa himlarna för norrskensskådning.' },
      { pre: 'Och innan du bokar turerna, ordna', anchor: 'var du ska bo i Lappland', post: ': iglo, stugor och fjällorter.' },
    ],
  },
  faq: {
    kicker: 'Bra att veta',
    h2: 'Aktiviteter i Lappland: svar på dina frågor',
    lead: 'De vanligaste frågorna resenärer ställer innan de bokar en arktisk upplevelse.',
    items: [
      {
        q: 'Vilka aktiviteter kan man göra i Lappland?',
        a: 'På vintern är klassikerna hundspann och rensläde, snöskotersafarier, norrskensjakt, snöskovandring, längd- och utförsåkning, pimpelfiske och isflytning. På sommaren förvandlas samma vildmark till vandring, kajak och kanot, forsränning, mountainbike, laxfiske och guldvaskning. Året runt erbjuder rökbastun och samiska kulturupplevelser en annan, lugnare sida av Arktis.',
      },
      {
        q: 'Vilka är de bästa aktiviteterna på vintern jämfört med sommaren?',
        a: 'Vintern (november till mars) är säsongen för snö och mörker: snöskoter, hundspann och norrskensturer kräver alla det. Sommaren (juni till augusti) byter ut snön mot midnattssolen, då ljuset aldrig helt försvinner och vandring, paddling och fiske pågår nästan dygnet runt. Våren har fortfarande snö men mycket mer dagsljus, och hösten bjuder på ruskans färger och de första norrskenen. Båda är lugnare mellansäsonger.',
      },
      {
        q: 'Vad kostar aktiviteter i Lappland?',
        a: 'Det varierar mycket beroende på aktivitet, längd och gruppstorlek. En kort gruppaktivitet som en renslädetur eller en norrskensutflykt med buss ligger i den lägre prisklassen; turer på flera timmar eller privata turer, som en lång hundspannssafari eller en guidad snöskoterexpedition kostar mer, delvis eftersom de inkluderar varma overaller, kängor, säkerhetsutrustning och en guide. För aktuella och exakta priser: öppna vilken tur som helst via vår bokningspartner. Det aktuella priset visas innan du bokar.',
      },
      {
        q: 'Passar aktiviteterna i Lappland för små barn?',
        a: 'Många gör det, med rätt val. Renslädturer, besök på huskygårdar, lugna snöskovandringar, pulkaåkning och att träffa jultomten fungerar bra för små barn. Snöskoterkörning har oftast en åldersgräns för att köra själv (barn åker med i en släde eller vagn), och sena norrskensjakter kan bli långa och kalla för de minsta. De flesta researrangörer anger åldersgränser och familjealternativ på aktivitetssidan, så kontrollera innan du bokar.',
      },
      {
        q: 'Behöver man boka aktiviteter i Lappland i förväg?',
        a: 'Under de mest hektiska veckorna, jul och nyår samt norrskens- och skidhögsäsongen i februari–mars, ja: boka i god tid, eftersom populära hundspanns- och snöskoterturer blir fullbokade. Under lugnare perioder har du mer flexibilitet, men de bäst rankade researrangörerna och avgångarna med små grupper blir ändå slutbokade först. Att boka i förväg gör det också lättare att bygga in flexibilitet för klar himmel i norrskensplanerna i stället för att tävla om de sista platserna.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Aktivitetskategorier',
    metaDescription: 'Utforska arktiska aktiviteter efter kategori: äventyr, djurupplevelser, norrsken, vintersport, wellness, kultur, sommaräventyr och matupplevelser.',
    kicker: 'Vad du kan göra',
    h1: 'Aktivitetskategorier',
    lead: 'Nio sätt att uppleva Arktis. Välj ett spår så guidar vi dig till noggrant utvalda researrangörer.',
    activitiesLabel: 'aktiviteter',
    exploreAdventures: 'Utforska äventyr',
    explore: 'Utforska',
    gygTitle: 'Utforska de mest bokade turerna',
    gygEyebrow: 'I alla kategorier',
  },
  categoryPage: {
    notFoundH1: 'Kategorin hittades inte',
    backCategories: '← Tillbaka till kategorier',
    allCategoriesNav: 'Alla kategorier',
    activitiesCount: (n, name) => `${name}: ${n} aktiviteter`,
    comingSoon: 'Aktiviteter för den här kategorin kommer snart.',
    gygTitlePrefix: 'Mest bokade',
    gygEyebrow: 'Noggrant utvalda researrangörer',
    browseOthers: 'Utforska andra kategorier',
    allCategoriesLink: 'Alla kategorier →',
  },
  destinationsIndex: {
    metaTitle: 'Resmål i Lappland och Kuusamo',
    metaDescription: 'Tio ikoniska resmål i finska Lappland och Kuusamo: Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio och Torneå.',
    kicker: 'Vart du ska åka',
    h1: 'Resmål',
    lead: 'Tio ikoniska resmål i Lappland och grannstaden Kuusamo, var och en med sin egen karaktär och sitt eget nätverk av researrangörer.',
    activitiesLabel: 'aktiviteter',
    explore: 'Utforska',
    gygTitle: 'Lapplands mest bokade turer',
    gygEyebrow: 'På alla resmål',
  },
  destinationPage: {
    notFoundH1: 'Resmålet hittades inte',
    backDestinations: '← Tillbaka till resmål',
    allDestinationsNav: 'Alla resmål',
    bookActivitiesIn: 'Utforska turer i {dest}',
    stayIn: 'Bo i',
    activitiesShort: 'aktiviteter',
    mustDoKicker: 'Måste göra',
    mustDoH2: "Vårt val på orten",
    localKicker: 'Lokal kunskap',
    localH2: 'Insidertips',
    operatorsLabel: 'Pålitliga researrangörer i',
    gygTitlePrefix: 'Noggrant utvalda',
    gygTitleSuffix: 'turer',
    gygEyebrow: 'Bokningsbart nu',
    allActivitiesKicker: 'Alla aktiviteter',
    thingsToDoIn: 'Saker att göra i',
    moreSoon: 'Fler aktiviteter kommer snart för',
    sleepInPrefix: 'Sov i',
    sleepInBlurb: 'Glasiglo, timmerstugor, ski-in-hotell. Jämför priser på Sembo.',
    compareHotels: 'Jämför hotell',
    driveYourself: 'Kör själv',
    driveYourselfBlurb: 'Lappland är vidöppet och hyrbilarna kommer redan utrustade med vinterdäck. Jämför biluthyrare på närmaste flygplats.',
    findBestPrice: 'Hitta bästa pris',
    keepExploringKicker: 'Fortsätt utforska',
    otherDestinationsH2: 'Andra resmål',
    allDestinations: 'Alla resmål',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Besök Jultomtens by tidigt på morgonen för att slippa bussgrupperna.', icon: '🎅' },
        { tip: 'Att korsa polcirkeln är gratis, men diplomet är en souvenir som kostar och köps på turistinformationen vid polcirkeln.', icon: '📜' },
        { tip: 'Arktikum har Finlands mest omfattande norrskensutställning.', icon: '🏛️' },
      ],
      levi: [
        { tip: 'Hullu Poro är Lapplands mest högljudda après-ski. Gå dit en fredag.', icon: '🍺' },
        { tip: 'Bearhill Husky blir fullbokat veckor i förväg under högsäsong.', icon: '🐕' },
        { tip: 'Nattskidåkning under norrsken är unikt för Levi, bara i dec/jan.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Ylläs har några av Finlands mörkaste och klaraste norrskenshimlar.', icon: '✨' },
        { tip: 'Äkäslompolo-sidan är lugnare; Ylläsjärvi har barerna.', icon: '🏔️' },
        { tip: 'Det 300 km långa längdskidspåret är ett av Finlands bästa; mitten av mars är perfekt.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Kiilopääs rökbastu är öppen året runt. Boka eftermiddagspasset.', icon: '🧖' },
        { tip: 'Guldvaskning i Tankavaara: allt du hittar får du behålla.', icon: '🥇' },
        { tip: 'UKK-nationalparkens ödestugor är gratis och först till kvarn.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Siida-museet kräver minst tre timmar. Läs den samiskspråkiga avdelningen.', icon: '🏛️' },
        { tip: 'Båtturer på Enare träsk går bara juni–september.', icon: '⛵' },
        { tip: 'Hjortronsäsongen toppar i slutet av juli längs Pielpajärvi-leden.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Björnskådningsgömslena blir fullbokade månader i förväg.', icon: '🐻' },
        { tip: 'Karhunkierros har en 12 km lång "Lilla björnen"-slinga för dig som inte vandrar flera dagar.', icon: '🥾' },
        { tip: 'Ruka öppnar för skidåkning redan i oktober, Finlands tidigaste.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Riisitunturis tykky-snöträd är som bäst jan–mar.', icon: '🌲' },
        { tip: 'Korouomas frusna vattenfall nås efter en 3 km lång skogspromenad.', icon: '🧊' },
        { tip: 'Pentiks outletbutik har 30–50 % rabatt året runt.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Isbrytaren Sampo går bara dec–apr. Boka så fort datumen släpps.', icon: '🚢' },
        { tip: 'Snöslottet byggs om varje år med ett nytt tema.', icon: '🏰' },
        { tip: 'Green Zone Golf korsar gränsen mellan Finland och Sverige mitt i rundan.', icon: '⛳' },
        { tip: 'Sverige ligger en timme efter Finland: butikerna i Haparanda öppnar och stänger "sent".', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'Snötåget till ametistgruvan går på vintern; på sommaren promenerar du upp på Lampivaara.', icon: '💎' },
        { tip: 'Isokurus trappor är öppna bara under den snöfria säsongen; på vintern rundar du via Uhriharju.', icon: '🥾' },
        { tip: 'Luosto är den lugnare byn; Pyhä har de större pisterna och fler restauranger.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'En avgång per dag med Santa Claus Express fortsätter från Rovaniemi ända till Kemijärvi.', icon: '🚂' },
        { tip: 'Träskulpturveckans stora verk står kvar runt om i staden året om.', icon: '🪵' },
        { tip: 'Pyhä ligger 50 km bort, så du kan göra fjälldagen från en bas vid sjön.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Om LaplandActivities: vilka vi är och hur vi väljer turer",
    metaDescription: "LaplandActivities drivs av finska LaPeso Oy. Vi listar turer i Lappland som vi själva skulle boka, länkar till arrangören eller GetYourGuide och får provision.",
    eyebrow: "Om oss",
    h1: "Vem som står bakom LaplandActivities",
    lead: "En finsk guide till turer i Lappland, skriven och uppdaterad av samma lilla team som driver de övriga #LaplandVibes-sajterna.",
    whoH2: "Vilka vi är",
    whoBody: "LaplandActivities ges ut av LaPeso Oy, ett finskt företag grundat av Vesa Pesola. Webbplatsen ingår i nätverket #LaplandVibes, där varje sajt täcker ett ämne; den här handlar om vad man kan göra i Lappland. Varje bild anger sin källa i själva bilden och hela listan finns längst ned på sidan: några är våra egna, andra kommer från Wikimedia Commons eller från en partner.",
    howH2: "Så hamnar en aktivitet på sajten",
    howItems: [
      "Den finns som en riktig, bokningsbar produkt hos en namngiven arrangör eller som en fri plats, till exempel en nationalpark.",
      "Vi kontrollerar säsong, längd och vad som ingår mot arrangörens eller GetYourGuides sida innan vi listar den.",
      "Vi listar inget som vi inte kan beskriva med egna ord.",
      "När en tur visar ett pris har vi läst det på arrangörens egen sida, och vi visar det i sju dagar; därefter hänvisar vi dig till det aktuella priset.",
    ],
    earnH2: "Så tjänar vi pengar",
    earnBody: "När du bokar via en länk på sajten betalar partnern (GetYourGuide, Sembo, Trip.com eller DiscoverCars) oss en provision. Du betalar samma pris som på partnerns egen sida. Några partnerkort är betalda placeringar och är märkta som sådana. Provisionen avgör aldrig vad vi rekommenderar: en aktivitet som gör besviken tas bort.",
    notH2: "Det här gör vi inte",
    notItems: [
      "Vi tar inte emot bokningar eller betalningar själva; ditt avtal är med arrangören eller bokningsplattformen.",
      "Vi kan inte ändra, avboka eller återbetala en bokning. Kontakta plattformen du bokade hos.",
      "Vi säljer inte din e-postadress. Nyhetsbrevet är vårt eget och du lämnar det med ett klick.",
    ],
    factsH2: "Företagsuppgifter",
    facts: [
      { label: "Utgivare", value: "LaPeso Oy" },
      { label: "FO-nummer", value: "3309136-7" },
      { label: "Land", value: "Finland" },
      { label: "E-post", value: "info@laplandvibes.com" },
    ],
    contactH2: "Kontakt",
    contactBody: "Arrangörer, partner och läsare når oss på samma adress. Vi läser varje meddelande och svarar på finska eller engelska.",
    termsLead: "Hela redovisningen av partnerlänkar och våra redaktionella principer finns i våra",
    termsLink: "användarvillkor",
    termsAfter: ".",
    backHome: "Tillbaka till startsidan",
    methodLink: "Så jämför vi turer",
  },
  trust: {
    "toggle": "Fakta och vem den inte passar",
    "operator": "Arrangör",
    "price": "Pris",
    "duration": "Längd",
    "age": "Ålder",
    "group": "Gruppstorlek",
    "notFor": "Passar inte för",
    "notStated": "anges inte",
    "priceAged": "se aktuellt pris på arrangörens sida",
    "priceRead": "Priset hämtat {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} per vuxen (13–99 år) för avgångar mellan {from} och {to}", "range": "{price} per vuxen (13–99 år) beroende på datum, för avgångar mellan {from} och {to}" },
      "ruk-husky": { "one": "{price} per person för avgångar mellan {from} och {to}", "range": "{price} per person beroende på datum, för avgångar mellan {from} och {to}" },
      "yll-snowmobile": { "one": "Grundpris {base}, 2 personer per snöskoter; att köra ensam kostar {extra} mer per person" },
      "yll-aurora-hunt": { "one": "Grundpris {base}" }
    },
    "source": "Läst på arrangörens egen sida {host} den {date}.",
    "bookingNote": "Bokningsknappen öppnar GetYourGuide, där priset kan vara ett annat.",
    "methodLink": "Så jämför vi",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 timmar totalt, varav cirka 2 timmar på snöskotern",
        "age": "Från 6 år. Föraren måste vara minst 18 år och ha körkort för bil (behörighet B). Barn under 15 åker i en släde som guiden drar; från 15 år och minst 140 cm långa åker de med som passagerare på snöskotern.",
        "group": "Högst 8 gäster: 4 snöskotrar per guide, 2 personer per snöskoter",
        "notFor": [
          "Barn under 6 år",
          "Gravida och personer med besvär i rygg, nacke eller andra delar av rörelseapparaten",
          "Att köra utan körkort med behörighet B eller om du är under 18 år",
          "Att säkert få se norrsken: arrangören garanterar det inte",
          "Den som inte vill stå för skador: föraren ansvarar för upp till 950 € per snöskoter (en frivillig självriskeliminering sänker det till 0 €)"
        ]
      },
      "lev-husky-safari": {
        "duration": "Cirka 3 timmar. Upphämtning och avlämning i Levi centrum (Hissitie 11)",
        "age": "Från 4 år. Vuxenpris från 13 år.",
        "group": null,
        "notFor": [
          "Barn under 4 år",
          "Eget spann till det delade priset: två personer delar ett spann och byter förare halvvägs, och att köra ensam kostar mer",
          "Bokning samma dag: bokningen ska i regel göras och bekräftas senast kl. 18.00 dagen innan"
        ]
      },
      "ruk-husky": {
        "duration": "2 timmar, varav cirka 1 timme i släden",
        "age": "Föraren måste vara över 15 år; yngre barn åker med som passagerare (barnbiljett för 1–14 år)",
        "group": "4–10 personer",
        "notFor": [
          "Den som fysiskt inte klarar att styra och kontrollera en hundsläde enligt instruktionerna",
          "Att köra släden om du inte är över 15 år",
          "En garanterad avgång: om färre än 4 personer totalt har bokat senast kl. 16.00 dagen innan ställs turen in och du får tillbaka dina pengar",
          "Den som saknar vinterkläder: varma vinterkläder ingår inte"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 timmar, varav cirka 4–5 timmars körning",
        "age": "Inte för barn under 13 år. Föraren måste vara minst 18 år och ha körkort för bil (behörighet B). Passagerare som är minst 140 cm långa betalar vuxenpris.",
        "group": "Minst 2 vuxna som betalar fullt pris; inget maxantal anges",
        "notFor": [
          "Barn under 13 år",
          "Gravida och personer med skör rörelseapparat (arrangören rekommenderar det inte)",
          "Att köra utan körkort med behörighet B eller om du är under 18 år",
          "Den som inte vill stå för skador: upp till 990 € per person och snöskoter, eller 150 € med en försäkring för 20 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 timmar, cirka 200 km med buss",
        "age": null,
        "group": null,
        "notFor": [
          "Att säkert få se norrsken: arrangören kan inte garantera det",
          "Små barn, enligt föräldrarnas bedömning: turen innebär tid utomhus och slutar sent"
        ]
      }
    },
    "page": {
      "metaTitle": "Så jämför vi turer i Lappland: källor och datum",
      "metaDescription": "Varje uppgift om en kontrollerad tur kommer från arrangörens egen sida, med läsdatum. Vad ”anges inte” betyder, hur ordningen bestäms och hur vi tjänar pengar.",
      "breadcrumb": "Så jämför vi",
      "eyebrow": "Metod",
      "h1": "Så jämför vi turer",
      "lead": "En uppgift som inte går att kontrollera är en gissning. På kontrollerade turer visar varje uppgift var och när vi läste den.",
      "sections": [
        {
          "q": "Var kommer uppgifterna ifrån?",
          "a": "Från arrangörens egen webbplats, lästa det datum som visas.",
          "body": [
            "Vi öppnar turen bakom bokningsknappen och kontrollerar vem som faktiskt arrangerar den. Sedan läser vi samma tur på arrangörens egen webbplats: pris, längd, åldersgränser, gruppstorlek och de villkor arrangören ställer.",
            "Webbplatsen och datumet står bredvid uppgifterna. Vi fyller inte i luckor med uppgifter från bokningsplattformar, recensioner eller minnet."
          ]
        },
        {
          "q": "Vad betyder ”anges inte”?",
          "a": "Arrangören anger det inte på sin egen sida.",
          "body": [
            "Om arrangörens sida inte anger någon gruppstorlek står det ”anges inte” på kortet. Vi gissar inte fram en typisk siffra åt arrangören.",
            "Om uppgiften är viktig för dig, fråga arrangören innan du bokar."
          ]
        },
        {
          "q": "Varför försvinner priset ibland?",
          "a": "Vi visar ett pris i sju dagar efter att vi har läst det.",
          "body": [
            "Priser ändras med säsong och datum. Efter sju dagar hänvisar prisraden till arrangörens sida i stället för att visa en gammal siffra.",
            "Bokningsknappen öppnar GetYourGuide. Priset där kan skilja sig från det på arrangörens egen webbplats, och det är priset på bokningssidan du betalar."
          ]
        },
        {
          "q": "Hur avgör vi vem en tur inte passar för?",
          "a": "Bara utifrån arrangörens egna villkor.",
          "body": [
            "Åldersgränser, körkort, graviditet, hälsa och minsta gruppstorlek hämtar vi från det arrangören skriver. Om arrangören bara avråder från något skriver vi just det.",
            "Vi lägger inte till egna begränsningar. Om ett villkor saknas har arrangören inte angett det."
          ]
        },
        {
          "q": "Hur bestäms ordningen?",
          "a": "Först efter säsong, sedan av vår redaktion. Aldrig efter provision.",
          "body": [
            "På sidan för ett resmål kommer turerna för den aktuella säsongen först, och inom dem väljer vår redaktion ordningen.",
            "Om sidan för ett resmål har ett betalt partnerkort är det märkt som partner och har en fast plats efter den första turen. Provisionen flyttar ingen tur uppåt eller nedåt i listan."
          ]
        },
        {
          "q": "Hur tjänar vi pengar?",
          "a": "På provision när du bokar via vår länk.",
          "body": [
            "När du bokar via vår länk betalar GetYourGuide oss en provision. Du betalar samma pris som på GetYourGuides egen webbplats.",
            "Provisionen ändrar varken uppgifterna vi visar eller vad vi skriver under ”Passar inte för”."
          ]
        }
      ],
      "correctionH2": "Är en uppgift om din tur fel?",
      "correctionA": "Säg till, så kontrollerar vi den mot din egen sida.",
      "correctionPre": "Skicka turens namn, den rätta uppgiften och en länk till din sida till ",
      "correctionPost": ". Vi läser din sida igen och uppdaterar kortet med det nya läsdatumet.",
      "correctionForm": "Du kan också använda formuläret ”Hittade du ett fel?” längst ned på varje sida.",
      "checkedH2": "Turer med kontrollerade uppgifter",
      "checkedLead": "De här korten visar uppgifter som vi läst på arrangörens egen sida, med datum. Övriga kort har vår redaktionella beskrivning utan källa för varje enskild uppgift.",
      "backHome": "Tillbaka till startsidan"
    }
  },
  fishing: {
    chooser: { kicker: 'Välj ditt sätt', ice: 'Pimpelfiske', iceSub: 'Gratis, inget tillstånd. Isborr, kort spö och en frusen sjö.', rivers: 'Lax- och harrälvar', riversSub: 'Tillstånd krävs. Torne älv öppen, Tana stängd 2026.', norway: 'Hav och kungskrabba', norwaySub: 'På norska sidan: havsfiske är fritt, kungskrabba bara med guide.' },
    metaTitle: 'Fiske i Lappland och Norra ishavet',
    metaDescription: 'Gratis pilkfiske, licensbelagda laxälvar som Torneälven och norska kungskrabbsafarier, med 2026 års regler, avgifter och officiella tillståndslänkar.',
    verifyBanner: 'Reglerna ändras varje år. Kontrollera de officiella tillståndsvillkoren innan du fiskar. Varje uppgift nedan namnger och länkar till sin källa.',
    readMore: "Läs mer",
    hero: {
      eyebrow: 'Finska Lappland · Nordnorge',
      title: 'Fiske i Lappland och Norra ishavet',
      sub: 'Tre fiskevatten, en resa: gratis pilkfiske på tillfrusna sjöar, licensbelagda sommarlaxälvar och kungskrabbsafarier över den norska gränsen. Så här ser 2026 ut, och reglerna som gör att fisken kommer tillbaka.',
      ctaBook: 'Boka en guidad pilkfisketur',
      ctaRules: 'Tillstånd och regler →',
      trustLine: 'Kontrollerat mot officiella finska (eräluvat.fi, MMM) och norska (fiskeridir.no) källor. Reglerna ändras varje år. Kontrollera reglerna för ditt fiskevatten innan du fiskar.',
    },
    eyebrows: {
      eco: 'Naturen först',
      freshwater: 'Sötvatten',
      legal: 'Juridiska kärnan',
      liability: "Regler 2026",
      explore: 'Fortsätt utforska',
    },
    imageAlts: {
      river: 'En bred subarktisk laxälv i Lappland med grusbankar och grunda forsar under den gyllene midnattssolen',
      ice: 'En tillfrusen sjö i Lappland med ett borrat pilkhål och en isborr under en låg vintersol',
      kingCrab: 'En snötäckt fjordstrand i Nordnorge med krabbtinor staplade på en väderbiten träbrygga',
    },
    eco: {
      title: 'Fisken kommer först',
      lead: 'Lapplands vatten är under verkligt tryck, och reglerna speglar det. Fyra korta berättelser förklarar varför vissa älvar är vidöppna och andra stängda, och varför fångst-och-utsättning dyker upp i nästan varje kort nedan.',
      stories: [
        {
          title: 'Tenos laxkollaps',
          body: 'Teno (Tenojoki / Tana) var en av världens stora atlantlaxälvar. Beståndet sjönk så kraftigt att Finland och Norge förbjöd laxfiske i huvudfåran från 2021, och förbudet gäller fortfarande för 2026 fram till 31 december enligt de två ländernas Tenoavtal. Harr och sik går att fiska med rätt tillstånd; lax går inte.',
        },
        {
          title: 'Puckellax, en oinbjuden gäst',
          body: 'Puckellax (Oncorhynchus gorbuscha) hör hemma i norra Stilla havet. Utsatt i nordvästra Ryssland från slutet av 1950-talet strömmar den nu in i Teno, Näätämö och norra Norge under udda år, och Finlands register över invasiva arter (vieraslajit.fi) listar den som skadlig. Antalet svänger kraftigt från år till år, så fiskare ombeds behålla och rapportera varje puckellax de fångar i stället för att släppa tillbaka den.',
        },
        {
          title: 'Kungskrabba: eftertraktad och invasiv',
          body: 'Rödkungskrabban flyttades in i Barents hav från Stilla havet och spreds västerut längs Finnmarkskusten. Den är värdefull nog att bära upp en hel safariindustri, men samtidigt invasiv nog att Norge kör ett tvåzonssystem: kvotreglerat fiske i öst och en fri utrotningszon i väst för att bromsa spridningen.',
        },
        {
          title: 'Torneälvens tysta comeback',
          body: 'Torne–Muonio-systemet är, tillsammans med svenska Kalix älv, ett av bara två stora oreglerade älvsystem som finns kvar i Finland och EU, enligt Finlands miljömyndighet (ymparisto.fi). Den vilda laxen har återhämtat sig så pass att ett strikt begränsat fiske, två laxar per fiskare för hela säsongen, förblir öppet 2026. Det är spegelbilden av Teno, och ett bevis på att reglerna kan fungera.',
        },
      ],
    },
    firstThings: {
      title: 'Två saker att reda ut först',
      body1: 'Finland har ett tvåskiktat system. Första skiktet är den statliga fiskevårdsavgiften (kalastonhoitomaksu), som betalas av alla mellan 18 och 69 år som fiskar med drag, spinnare eller trolling: 47 € för kalenderåret, 16 € för sju dygn eller 6 € för ett dygn 2026, enligt eräluvat.fi. Under 18 år och alla från 70 år fiskar utan den. Andra skiktet är ett vattenspecifikt tillstånd för just den sjö eller älv du fiskar i.',
      body2: 'Det stora undantaget: enkelt metspö- och pilkfiske är en fri allemansrätt för alla, oavsett ålder, utan avgift och utan tillstånd, på vanliga vatten. Breddgraden spelar också roll: större delen av Lappland ligger norr om 67°N-linjen, där flera minimimått är lägre. Kontrollera alltid din exakta plats på den officiella begränsningskartan innan du åker.',
      feeLink: 'Statlig avgift: eräluvat.fi',
      mapLink: 'Begränsningskarta: kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Älvarna',
      lead: 'Sex vatten värda bilresan, med 2026 års status direkt. Säsong-, mått- och kvotsiffror ändras varje år. Varje kort namnger sin officiella källa, så kontrollera innan du fiskar.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Lax öppet 2026',
          body: 'Den realistiska atlantlaxälven att planera en resa kring medan Teno är stängd. Ett fritt strömmande gränsvattensystem delat med Sverige, med klassiska fiskeplatser vid Pello, Kolari, Muonio och Enontekiö. Laxsäsongen 2026 löper 8 juni–15 augusti med strikta begränsningar. Fullständiga detaljer i rutan nedan. Säsong- och måttuppgifter enligt eräluvat.fi område 2502 och valtioneuvosto.fi.',
          crNote: 'Fångst och utsättning: all öring måste släppas tillbaka (havsöring är fridlyst), och när du har tagit två laxar är säsongen slut för dig.',
          officialLabel: 'Tillstånd: eräluvat.fi område 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Lax stängt 2026',
          body: 'Atlantlaxfiske i Tenos huvudfåra är förbjudet för 2026, i kraft till 31 december enligt Finlands och Norges Tenoavtal. Planera ingen laxresa hit. Du kan fortfarande fiska andra arter (harr, sik, öring) med tillståndet för “andra arter” på 20 €/dag, endast lätt flugutrustning, som säljs enbart via den officiella butiken tenonkalaluvat.fi. Status enligt valtioneuvosto.fi och tenonkalatalousalue.fi.',
          crNote: 'Lax och havsröding omfattas inte av tillståndet för andra arter: att släppa tillbaka en oavsiktligt fångad lax är obligatoriskt, inte valfritt.',
          officialLabel: 'Tillstånd: tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Harr och öring',
          body: 'En cirka 300 km lång skyddad, fritt strömmande biflod till Kemijoki, som rinner från Enontekiö ner till Rovaniemi. Här går ingen lax; det här är en harr- och öringälv. Met- och pilkfiske är fritt i stillastående vatten men förbjudet i de strömmande sträckorna (en regel för vandringsfiskvatten), så du behöver Metsähallitus spöfisketillstånd plus den statliga avgiften. Tillstånd via eräluvat.fi och Ounasjoki fiskeområde.',
          crNote: 'Älvöring är fridlyst 1 september–30 november; harrens vårfredning (1 april–31 maj) gäller söder om 67°N. Kontrollera din sträcka.',
          officialLabel: 'Tillstånd: eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Harr och öring · Stängt på måndagar',
          body: 'Guldvaskningsland som rinner ut i Enare träsk, och den viktigaste lekälven för den vilda Inari-insjööringen. Säsongen 2026 på sträckan Toloskoski–Appisjokisuu löper 17 juni–31 augusti, med allt fiske stängt varje måndag (00.00–23.59) från och med 15 juni. Datum enligt eräluvat.fi område 1581.',
          crNote: 'Inari-stammens insjööring är fridlyst: öring med kvarsittande fettfena under 50 cm (norr om 67°N) släpps direkt tillbaka, och älven stängs för öring 1 september–30 november.',
          officialLabel: 'Tillstånd: eräluvat.fi område 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Lax öppet 2026',
          body: 'En vild atlantlaxälv i södra kanten av Lappland, som mynnar ut i Bottenviken. De officiella reglerna tillåter en lax per dygn som en del av en daglig kvot på tre laxfiskar, med veckovis stängning från måndag 19.00 till tisdag 19.00 (15 juni–31 augusti) och en höststängning av älven 1 september–30 november. Kontrollera det aktuella tillståndet för eventuellt säsongstak. Regler enligt simojoki.com.',
          crNote: 'Fiska den dagliga kvoten och inte mer: det här är en älv med vild lax under återhämtning, så släpp tillbaka allt du inte tänker äta.',
          officialLabel: 'Regler: simojoki.com',
        },
        {
          name: 'Vildmarkens flugvatten',
          badge: 'Avlägsen harr och öring',
          body: 'För fiskare som är beredda att vandra in: Lutto och Suomujoki i Urho Kekkonen-nationalparkens område, samt Käkkälö och Pöyris i övre Ounasjoki-systemet. Endast flugfiske efter harr och öring i Metsähallitus tillståndsområden: avlägset, lätt befiskat, och värt att bekräfta exakt tillståndsområde på eräluvat.fi innan du ger dig av.',
          crNote: 'Vildmarksbestånden är tunna och långsamväxande; ett lätt handlag och att mest släppa tillbaka håller dem fiskbara.',
          officialLabel: 'Tillstånd: eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Sjöarna',
      body: 'Enare träsk, Finlands tredje största med sina cirka 1 040 km², är höjdpunkten: harr, abborre och sik inom räckhåll, plus den eftertraktade fjällrödingen (minimimått 45 cm i Inari, och en sällsynt fångst). Det är ett stort, exponerat vatten, så gå med en lokal guide. Mindre vatten som Ounasjärvi och sjöarna kring Levi ger lättfångad abborre, sik och harr. Enkelt pilkfiske på alla dessa är gratis; guidade turer säljs brett. Minimimått och tillstånd enligt eräluvat.fi.',
    },
    tornioBox: {
      title: 'Torneälvens lax 2026: innan du kastar',
      facts: [
        { value: "8/6–15/8", label: "Laxsäsong 2026, start kl. 19.00" },
        { value: "1", label: "lax per 24 timmar" },
        { value: "2", label: "laxar under hela säsongen" },
        { value: "50 cm", label: "minimimått för lax" },
      ],
      items: [
        { label: "Kvoten fylld", text: "Efter din andra lax är laxfisket slut för året." },
        { label: "Veckostopp", text: "Söndag kl. 19.00 till måndag kl. 19.00, finsk tid." },
        { label: "16–25/8", text: "Endast fluga eller drag, hullingfria krokar. Lax över 65 cm släpps genast tillbaka." },
        { label: "Öring", text: "All öring släpps tillbaka, död eller levande. Havsöringen är fridlyst." },
        { label: "Harr", text: "Minimimått 30 cm norr om 67°N, 35 cm söder därom." },
        { label: "Från båt", text: "Högst 4 spön eller flugor samtidigt. Ingen huggkrok, ingen hullingförsedd landningskrok." },
        { label: "Fångstrapport", text: "Inom 14 dagar, även för fisk du har släppt tillbaka." },
        { label: "Tillstånd", text: "Tillståndet för Eräluvat område 2502 och den statliga fiskevårdsavgiften. Du behöver båda." },
      ],
      verifyLine: 'Uppgifterna kontrollerade mot eräluvat.fi område 2502 och valtioneuvosto.fi för 2026, men reglerna för Torneälvens lax beslutas på nytt varje vår. Kontrollera båda igen innan du reser.',
      ctaStay: 'Jämför boenden i Pello',
    },
    iceFishing: {
      title: 'Pilkfiske: den enkla vägen in',
      body: 'Pilkfiske, ett kort spö och ett pilkbete, är det mest nybörjarvänliga fisket i Lappland: gratis, utan tillstånd, oavsett ålder, på vanliga sjöar under Finlands allemansrätt för fiske (enligt eräluvat.fi). Undantagen är laxälvarnas forsar, förbjudna områden och vissa specialplatser, samt allt utöver ett enda spö (sax, nät, långrevar) som kräver avgiften och ett tillstånd. Bästa vattnen: Enare träsk, Ounasjärvi och sjöarna kring Levi för abborre, sik och harr.',
      safetyTitle: 'Issäkerhet',
      safetyBody: 'Sjöis är opålitlig nära inlopp, utlopp, forsar och zoner där vattenmagasin regleras. Kontrollera tjockleken, håll dig borta från strömmande vatten, och ta med en lokal guide på stora öppna vatten som Inari. Det här är säkerhetsråd, inte en föreskrift, men sjöarna gör inga undantag.',
      cta: 'Boka en guidad pilkfisketur',
    },
    licenses: {
      title: 'Licenser och tillstånd',
      fee: 'Statlig fiskevårdsavgift (2026): 47 € för kalenderåret, 16 € för sju dygn, eller 6 € för ett dygn, enligt eräluvat.fi. Obligatorisk för drag-, spinn- och trollingfiskare mellan 18 och 69 år; gratis för under 18 år och alla från 70 år (samt de som fyllde 65 år senast 31 december 2023). Ha kvittot med dig.',
      freeRights: 'Fria allemansrättigheter: metspöfiske, pilkfiske och strömmingsrigg är gratis för alla: ingen avgift, inget tillstånd. Dragfiske med ett spö är också en allemansrätt, men gruppen 18–69 år behöver ändå betala den statliga avgiften för det. Inget av detta gäller i vandringsfiskens forsar eller på förbjudna/särskilda platser.',
      waterPermits: 'Vattenspecifika tillstånd: utöver avgiften kräver drag- eller flerspöfiske ett tillstånd för just det vattnet, Metsähallitus tillstånd för statens vatten via eräluvat.fi, lokala tillstånd från osakaskunta / fiskeriområden på gemensamma vatten, eller de särskilda gränsälvstillstånden för Teno och Torneälven. Villkoren per tillstånd är ofta strängare än de statliga miniminivåerna.',
      sizesTitle: 'Statliga minimimått (golv: lokala regler kan vara strängare)',
      sizes: [
        'Lax: 60 cm generellt, 50 cm i Bottenviken norr om 63°30′N. Älvstängning 1 september–30 november.',
        'Öring (med kvarsittande fettfena): 50 cm norr om 67°N, 60 cm mellan 64° och 67°N. Helt fridlyst i alla havsområden sedan 2019.',
        'Harr: 30 cm norr om 67°N, 35 cm söder därom; vårfredning 1 april–31 maj inåt landet söder om 67°N.',
        'Gös (kuha): 42 cm. Gädda och abborre: inget statligt minimimått.',
        'Fjällröding: 45 cm i Enare träsk. Sik: inget statligt minimimått.',
        'Det här är statliga golv från fiskeriförordningen (1360/2015); ELY-centralerna kan justera dem med ±20 %, och älvspecifika regler går före, enligt eräluvat.fi och mmm.fi.',
      ],
      alwaysCheck: 'Kontrollera alltid kalastusrajoitus.fi för ditt exakta vatten innan du fiskar. Den visar varje begränsning enligt fiskerilagen, ELY-beslut och skyddade områden.',
    },
    teno: {
      title: 'Teno, i detalj',
      body: 'Teno (Tenojoki / Tana) är en gränsälv mellan Finland och Norge med ett eget bilateralt kvotsystem. Atlantlaxfiske är förbjudet för säsongen 2026, i kraft till 31 december enligt protokollet till Tenoavtalet, ett förbud som gällt sedan 2021 och beslutas på nytt varje år. (En sidovattenförordning för 2026, 367/2026, reglerar biflödena från och med 1 juni.) Status enligt valtioneuvosto.fi och tenonkalatalousalue.fi.',
      whatYouCan: 'Vad du kan göra: köpa “fisketillstånd för andra arter”, 20 €/dag för vuxna, 10 €/dag för under 18 år, för harr, sik och öring, endast lätt flugutrustning, giltigt 10 juni–20 augusti 2026, plus den statliga avgiften. Lax och havsröding ingår inte.',
      warnThirdParty: 'Köp det bara från den officiella butiken, tenonkalaluvat.fi. Boka inte tillståndet via tredjepartssajter: ett felaktigt eller ogiltigt tillstånd på en gränsälv innebär olagligt fiske.',
    },
    norway: {
      title: 'Över till Norge: havsfiske och kungskrabba',
      seaBody: 'Havsfiske i Norge är gratis för alla, men utlänningar får bara använda handhållna redskap: spö, handlina eller pilk; nät, tinor och långrevar är förbjudna (vilket är precis varför du inte kan fånga kungskrabba själv). Att sälja din fångst är olagligt. Vintertorsk utanför Finnmark är lockelsen, med hälleflundra och sej också. Norge publicerar sina minimimått på lovdata.no (Høstingsforskriften §47): torsk 44 cm till havs norr om 62°N (55 cm nära land), kolja 40 cm, hälleflundra 84 cm och 7,2 kg, sej 45 cm på spö och lina. En separat, strikt regel: släpp tillbaka all hälleflundra över 2 meter. Håll 100 meters avstånd från fiskodlingar, bär flytväst, och notera att båtförarbevis krävs för alla födda 1980 eller senare på större båtar.',
      exportTitle: 'Ta med fisken hem: exportregeln',
      exportBody: 'Att äta på plats, eller en dags fritt fiske, är helt okej. För att ta med fisk över gränsen är du begränsad till 15 kg per person, två gånger per kalenderår 2026, sjunker till 10 kg från 1 januari 2027, och bara om fångsten kommer från en turistfiskeverksamhet registrerad hos Fiskeridirektoratet, som måste lämna dagliga fångstrapporter och utfärda ditt exportdokument. Lägsta ålder 12 år; troféfiskar räknas inte in i gränsen. Att köra hem en kylbox med torsk från ett slumpmässigt fiskeskär är inte tillåtet. Enligt fiskeridir.no och toll.no.',
      crabTitle: 'Kungskrabba: bara med en licensierad researrangör',
      crabBody: 'Turister får inte fånga kungskrabba själva: det är bara lagligt via en licensierad researrangör med en tilldelad turistkvot, koncentrerad kring Kirkenes och Varanger. Norges kvotreglerade område ligger öster om 26°E (ungefär Nordkapp), där minsta skalbredd är 13 cm och turistkvoten för 2026 är 10 ton hankrabbor; väster om den linjen är en fri utrotningszon. Fråga din researrangör om aktuella storleks- och könsregler. De har tillståndsvillkoren. Enligt fiskeridir.no.',
      cta: 'Boka en kungskrabbesafari i Kirkenes',
      ribLabel: 'Sommarens RIB-safari',
      carNote: 'Att ta sig dit innebär att köra in i Norge. Se biluthyrningsnoteringen nedan, eftersom de flesta förmedlade hyrbilar kräver förhandsgodkännande och en gränsövergångsavgift innan du får korsa gränsen.',
    },
    gettingThere: {
      title: 'Ta sig dit och hyra bil',
      body: 'Älvarna ligger långt från flygplatserna, så en bil är i praktiken ett krav. Rovaniemi (RVN) öppnar upp de västra älvarna; Kittilä (KTT) passar Ylläs, Kolari och Muonio; Ivalo (IVL) når Inari, Utsjoki, Nuorgam och den fortsatta körningen till Kirkenes. En varning värd att upprepa: många förmedlade hyrbilar kräver förhandsgodkännande och en gränsövergångsavgift (omkring 60 € har förekommit) för att köra in i Norge. Deklarera gränspassagen vid upphämtningen, annars blir avtalet ogiltigt. Vissa lokala uthyrare inkluderar nordisk gränsövergångstäckning som standard.',
      cta: 'Hyr bil från Rovaniemi (RVN)',
    },
    gear: {
      title: 'Vad du ska packa',
      body: 'Sommarälvarna kräver andningsbara waders, lager på lager och myggskydd; vattnet förblir kallt även under midnattssolen. Vinterns pilkfiske kräver riktigt isolerad utrustning, en isborr och något varmt att sitta på. Du behöver inte mycket för att börja: ett kort spö, en handfull pilkar och en varm termos räcker för en första dag på isen. Köp eller hyr lokalt om du reser lätt.',
    },
    season: {
      title: 'Säsongen i korthet',
      rows: [
        { period: 'jan–apr', what: 'Bästa pilkfisket på tillfrusna sjöar: gratis, familjevänligt, oavsett ålder.' },
        { period: 'apr–maj', what: 'Harrens vårfredning inåt landet söder om 67°N (1 april–31 maj).' },
        { period: 'juni', what: 'Älvarna öppnar; Torneälvens lax öppnar 8 juni; Teno förblir stängd för lax; Ivalojoki stängs varje måndag från 15 juni.' },
        { period: 'jul–mitten av aug', what: 'Sommarens laxtopp i Torneälven och Simojoki.' },
        { period: '16–25 aug', what: 'Begränsad slutperiod i Torneälven: fluga eller drag, hullingfria krokar, släpp all lax över 65 cm.' },
        { period: '1 sep–30 nov', what: 'Höststängning av älvar och bäckar för öring och lax.' },
        { period: 'Källor', what: 'Datum enligt eräluvat.fi, valtioneuvosto.fi och simojoki.com. Kontrollera igen varje säsong.' },
      ],
    },
    faq: {
      title: 'Fiske i Lappland: vanliga frågor',
      items: [
        {
          q: 'Behöver jag tillstånd för att pilka?',
          a: 'Nej. Enkelt pilkfiske med ett spö är en fri allemansrätt i Finland för alla, oavsett ålder, ingen avgift och inget tillstånd, på vanliga sjöar. Det skiljer sig bara vid laxälvarnas forsar, förbjudna områden och specialplatser, eller om du använder sax, nät eller långrevar, som kräver den statliga avgiften och ett vattentillstånd (eräluvat.fi).',
        },
        {
          q: 'Kan jag fiska lax i Teno 2026?',
          a: 'Nej. Atlantlaxfiske i Tenos huvudfåra är förbjudet för 2026, i kraft till 31 december enligt Finlands och Norges Tenoavtal. Du kan fiska andra arter (harr, sik, öring) med tillståndet för “andra arter” på 20 €/dag från tenonkalaluvat.fi, men lax ingår inte.',
        },
        {
          q: 'Hur många laxar får jag behålla i Torneälven?',
          a: '2026 gäller högst 1 lax per 24 timmar och högst 2 laxar för hela säsongen: båda gränserna gäller samtidigt. Efter din andra lax måste du sluta fiska lax för året. Minimimåttet är 50 cm (enligt eräluvat.fi område 2502 och valtioneuvosto.fi).',
        },
        {
          q: 'Kan jag ta med min fångst hem från Norge?',
          a: 'Bara via en registrerad turistfiskeanläggning. Exportgränsen är 15 kg per person, två gånger per kalenderår 2026 (sjunker till 10 kg från 1 januari 2027), fångsten måste komma från en verksamhet registrerad hos Fiskeridirektoratet, och lägsta åldern är 12 år. En dags fritt fiske för att äta på plats är okej; att exportera fisk du fångat på egen hand är det inte (fiskeridir.no).',
        },
        {
          q: 'Kan jag fånga kungskrabba själv?',
          a: 'Nej. Turister får inte fånga kungskrabba direkt: det är bara lagligt via en licensierad researrangör med en tilldelad turistkvot, koncentrerad kring Kirkenes och Varanger. Att sätta ut din egen krabbtina som besökare är olagligt (fiskeridir.no).',
        },
        {
          q: 'Vad kostar fiskeavgiften och vem är undantagen?',
          a: 'Den statliga fiskevårdsavgiften för 2026 är 47 € för kalenderåret, 16 € för sju dygn eller 6 € för ett dygn (eräluvat.fi). Den krävs för drag-, spinn- och trollingfiskare mellan 18 och 69 år; under 18 år och alla från 70 år är undantagna, liksom de som fyllde 65 år senast 31 december 2023.',
        },
        {
          q: 'Vilken älv i Lappland är bäst för lax 2026?',
          a: 'Torne–Muonio-systemet: det är det realistiska öppna atlantlaxfisket medan Teno är stängd, med en säsong 2026 från 8 juni till 15 augusti. Simojoki i södra Lappland är också öppen. Båda har begränsningar och är noga reglerade, så kontrollera eräluvat.fi innan du åker.',
        },
        {
          q: 'Ändras minimimåtten verkligen med breddgraden?',
          a: 'Ja. Större delen av Lappland ligger norr om 67°N, där flera golv är lägre: harr är 30 cm norr om linjen jämfört med 35 cm söder om den, och öring med intakt fettfena är 50 cm norr om 67°N. Bekräfta alltid din exakta sträcka, eftersom reglerna per tillstånd kan vara strängare (eräluvat.fi).',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Alla fisketurer',
        blurb: 'Guidat pilkfiske, lax- och kungskrabbeupplevelser att boka.',
      },
      {
        title: 'Lapplands sötvattensnatur',
        blurb: 'Älvarna och sjöarna bakom fisket, på LaplandNature.',
      },
      {
        title: 'Nordnorge',
        blurb: 'Resan till Kirkenes och Varangerkusten, på LaplandVisit.',
      },
    ],
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo: etisk björnskådning vid Lapplands gräns",
    metaDescription: "Bear Kuusamo tar dig till gömslen för att se vilda brunbjörnar i gränsskogarna öster om Kuusamo, vid kanten av Lappland.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Kommersiellt samarbete: Bear Kuusamo",
    anchorWatching: "björnskådning i Finland",
    anchorTour: "björntur i Finland",
    hero: {
      eyebrow: "Vilda djur · Vid kanten av Lappland",
      title: "Bear Kuusamo: björnskådning i Finland, vid kanten av Lappland",
    },
    intro: {
      para1: "I gränsskogarna öster om Kuusamo, där den boreala skogen löper obruten mot gränsen, kliver brunbjörnar ut ur trädlinjen i den långa nordliga skymningen. Bear Kuusamo har guidat resenärer in i den stillheten i mer än tjugo år. Det är den äldsta björnskådningsverksamheten i Ruka–Kuusamo-regionen och den nordligaste i landet.",
      para2Pre: "Det här är riktig ",
      para2Post: ", ingen djurpark och ingen show. Gömslena ligger i ett skyddat skogsparti som gränsar till Paanajärvi nationalpark, alldeles på andra sidan den ryska gränsen. Grundaren Pekka Veteläinen och hans guider samarbetar med Metsähallitus och forskare och gömmer maten på växlande platser, så att björnarna letar och födosöker som de naturligt skulle göra. Björnarna förblir vilda och ovana vid människor; du får helt enkelt en lugn, välplacerad plats att se dem från.",
    },
    hide: {
      title: "En natt i ett gömsle",
      body: "Sju timmergömslen står i skogsbrynet, byggda för att hålla mänskligt ljud och lukt inne. Panoramafönster ger den som skådar fri sikt över gläntan, och fotografer har egna kameraöppningar med bönpåsar och videohuvuden, så att ingen fotograferar genom glas. Huvudgömslet är tillgängligt för rullstol, och toaletterna ligger i egna separata rum. Från fönstren kan du se brunbjörnar och, på våren, en järv som smiter förbi, havsörnar ovanför och korparna vars läten talar om för guiderna att en björn är nära.",
    },
    treeCaption: "En ung brunbjörn klättrar i en tall nära gömslena.",
    treeCredit: "Foto: Piritta Paija / Bear Kuusamo",
    ways: {
      title: "Två sätt att åka",
      eveningLabel: "Kvällstur (cirka 4 timmar, 18–22)",
      eveningBody: "En guidad vandring till gömslet och den nordliga kvällens bäst upplysta timmar.",
      overnightLabel: "Nattur",
      overnightBody: "Kvällen förlängd till morgonen, och ofta det rikare skådespelet. Nattens timmar brukar locka fram betydligt fler björnar, från stora hannar till, även vid midsommar, en hona med sina ungar, och sommarnätter går björnarna och simmar.",
      season: "Guidning och försäkring ingår, och säsongen pågår 1 maj till 30 september. Våren för med sig honor med ungar, och vid midsommar går solen inte ner alls här, så du kan se och fotografera björnar genom hela den ljusa natten. Om skogen förblir tom tar björngarantin (Original Bear Guarantee) tillbaka dig en kväll till utan kostnad.",
      bookingPre: "Aktuella priser, datum och tillgänglighet finns på ",
      bookingLink: "Bear Kuusamos egen bokningssida",
      bookingPost: ".",
    },
    where: {
      title: "Var det ligger",
      pre: "Kuusamo ligger i nordöstra Finland, tätt intill gränsen till Lappland, bland fjällen och urskogarna kring Oulanka nationalpark. Det är den naturliga basen när du planerar din egen ",
      post: ": flyg till Kuusamo, eller kör över från Ruka, så är du vid gömslena inom en timme.",
    },
    cta: "Boka direkt med Bear Kuusamo",
    imageAlts: {
      hero: "En vild brunbjörnshona med två ungar i skogsbrynet nära Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
      tree: "En ung vild brunbjörn som klättrar i en tall nära Bear Kuusamos gömslen. Foto: Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "Läs mer om Bear Kuusamo",
    photoCredit: "Foto: Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Kommersiellt samarbete",
      title: "Vild björnskådning med Bear Kuusamo",
      blurb: "De äldsta björngömslena i Ruka–Kuusamo-regionen, vid kanten av Lappland. Kvälls- och nattturer, 1 maj till 30 september.",
      cta: "Läs guiden",
    },
  },
  privacy: {
    metaTitle: 'Integritetspolicy',
    metaDescription: 'Så behandlar LaPeso Oy (LaplandActivities) personuppgifter: nyhetsbrevsanmälningar, analys och affiliatecookies. Följer GDPR och ePrivacy.',
  },
  terms: {
    metaTitle: 'Användarvillkor',
    metaDescription: 'Användarvillkor för laplandactivities.fi: innehåll och licenser, information om affiliatelänkar, ansvar och redaktionella principer.',
  },
  cookie: {
    metaTitle: 'Cookiepolicy',
    metaDescription: 'Vilka cookies laplandactivities.fi använder, varför de används och hur du ändrar ditt samtycke. LaPeso Oys cookieinformation enligt GDPR och ePrivacy.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Vilse i Arktis?',
    body: 'Den här sidan finns inte. Kanske norrskenet flyttade den.',
    backCta: 'Tillbaka till startsidan',
  },
};

// ---------- SWEDISH ----------

export default sv
