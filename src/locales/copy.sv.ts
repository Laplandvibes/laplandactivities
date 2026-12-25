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
    h1: "Boka aktiviteter och safaris i Lappland.",
    sledLine: "Ta tag i släden, du kör.",
    eyebrowWinter: "Finska Lappland, norrsken och vinteräventyr",
    leadWinter: "Hundspann, snöskotrar, norrsken och bastu. Varje tur ordnas av ett lokalt företag.",
    eyebrow: 'Finska Lappland, från norrsken till midnattssol',
    lead: "Hundspann, rökbastu och forsränning under midnattssolen. Varje tur ordnas av ett lokalt företag.",
    primaryCta: 'Utforska turer',
    secondaryCta: 'Välj resmål',
    stayNearby: 'Boende i närheten',
    stayNearbyDesc: 'Priser på Sembo',
    rentCar: 'Hyr bil',
    rentCarDesc: 'Från Rovaniemi flygplats',
    auroraTours: 'Norrskensturer',
    auroraToursDesc: 'Noggrant utvalda arrangörer',
    allCategories: 'Alla kategorier',
    allCategoriesDesc: '9 sätt att uppleva Arktis',
    huskyReindeer: "Husky och ren",
    huskyReindeerDesc: "Slädturer och gårdsbesök",
    snowmobileTours: "Skotersafarier",
    snowmobileToursDesc: "Guidade safarier",
    summerAdventures: "Sommaräventyr",
    summerAdventuresDesc: "Vandringar, älvar, midnattssol",
    scrollAria: 'Skrolla till kategorier',


  },
  summerBand: {
    eyebrow: "Sommarsäsongen, boka nu",
    h2: 'Sommaren är Lapplands bäst bevarade hemlighet.',
    lead: 'Midnattssolen går aldrig ner. Skogarna öppnar sig. Laxen vandrar, och i september färgas fjällen röda av ruska. De flesta arrangörer har fortfarande gott om lediga platser i juni. I juli är de bästa tiderna redan bokade.',
    bookCta: 'Utforska turer',
    browseCta: 'Utforska sommarguiden',
    imageKicker: 'Sommarkategori',
    imageH3: 'Upplev midnattssolen',
    highlights: [
      { title: 'Fjällvandring', body: 'Pallas-Yllästunturi, Karhunkierros, Hetta-Pallas. Långa dagar, inga folkmassor.' },
      { title: 'Kajak & SUP', body: 'Öarna i Enare träsk och sjöar under midnattssolen, spegelblankt vatten fram till klockan 01.' },
      { title: 'Flugfiske efter lax', body: 'Laxen vandrar upp i Torne älv, med topp i juni–juli.' },
      { title: 'Midnattssolsturer', body: 'Fotografering, bär- och svampplockning, fjällcykling. Allt i dagsljus dygnet runt.' },
    ],
    gygTitle: 'Lapplands mest bokade turer just nu',
    gygEyebrow: 'Bokningsbart nu · Fri avbokning',
  },
  destPicks: {
    kicker: "Våra val",
    h2: (n, place) => `${['', '', '', 'Tre', 'Fyra', 'Fem', 'Sex'][n] || n} kontrollerade utflykter i ${place}`,
    lede: (date) => `Den ${date} öppnade vi sidan för varje tur för att se att den fortfarande säljs. Pris och lediga tider finns på partnerns sida, så vi anger dem inte här.`,
    cta: "Se tillgänglighet",
    disclosure: "Det här är partnerlänkar. En bokning ger oss provision, priset för dig är detsamma.",
  },
  hotelsStrip: {
    kicker: 'Var du kan bo',
    h2: "Boende i Lappland",
    lead: "Glasigloer, timmerstugor och hotell runt om i Lappland. Jämför boenden och välj var du ska sova.",
    compareCta: 'Jämför hotell i Lappland',
    lodging: [
      { name: 'Glasigloer', blurb: 'Sov under norrskenet genom ett välvt glastak.' },
      { name: 'Timmerstugor vid sjön', blurb: 'Rökbastu, vedeldad badtunna, egen brygga. Året runt.' },
      { name: 'Fjällorter', blurb: 'Levi, Ylläs, Saariselkä och Ruka (Kuusamo, strax söder om Lapplands gräns). Ski-in/ski-out samt sommaraktiviteter.' },
      { name: 'Boutiquehotell i stan', blurb: 'Rovaniemi, Kemi, Ivalo. Designhotell med kök och nära till stadslivet.' },
      { name: 'Rökbastustugor', blurb: 'Rökbastun, på finska savusauna, är liten, mörk och absurt varm.' },
    ],
    comparePrices: 'Jämför priser',
  },
  bookingCta: {
    eyebrow: "Tjänster från olika företag",
    heading: "Boende och hyrbil i Lappland",
    blurb: "Stugan bokar du hos Lomarengas och bilen hos DiscoverCars. LaplandVibes ordnar inga resor, du ingår avtalet direkt med företaget.",
    activities: 'Aktiviteter',
    activitiesDesc: 'Hundspannssafarier, snöskoter, norrskensturer och pimpelfiske, med omedelbar bekräftelse via GetYourGuide.',
    browseTours: 'Utforska turer',
    stayNearby: 'Boende i närheten',
    stayNearbyDesc: "Glasigloer, timmerstugor, ski-in-hotell.",
    compareHotels: "Jämför boenden",
    rentCar: 'Hyr bil',
    rentCarDesc: 'Jämför biluthyrare vid flygplatserna i Rovaniemi, Kittilä, Ivalo och Kemi. Vinterdäck ingår.',
    findBestPrice: 'Hitta bästa pris',
    disclaimer: 'ⓘ Den här sidan innehåller affiliatelänkar. LaplandVibes kan få provision när du bokar, utan extra kostnad för dig.',
  },
  newsletter: {
    eyebrow: 'Nyhetsbrevet från #LaplandVibes',
    h2: 'Få veta när du ska boka det som alltid blir fullbokat.',
    lead: 'Ett kort mejl när det finns något att berätta, till exempel hur norrskenssäsongen ser ut, vilka arrangörer som håller öppet under snösmältningen och vilka turer som tar slut först.',
    benefits: [
      { title: 'Norrskenskunskap', body: 'När säsongen är som bäst, hur du läser Kp-index och vilka månader som har mörkast himmel.' },
      { title: 'Vad som är öppet just nu', body: 'Säsongstider för hundspann, snöskoter och bastu.' },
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
    metaTitle: "Lappland resor och aktiviteter",
    metaDescription: "Skotersafari, hundspann, norrskensturer och rökbastu i Rovaniemi, Levi, Ylläs, Saariselkä och sex orter till.",
    ogTitle: 'LaplandActivities · Noggrant utvalda arktiska upplevelser',
    categoriesKicker: 'Vad du kan göra',
    categoriesH2: 'Välj ditt äventyr',
    categoriesLead: "Nio sätt att uppleva Arktis. Välj en kategori så ser du hur turerna är och var du bokar dem.",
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
      { name: 'Vinter', months: 'nov – mar', blurb: 'Djup snö, polarnatt, norrsken på topp. Snöskoter, hundspann, rökbastu.', temp: '−15 till −5 °C' },
      { name: 'Vår', months: 'apr – maj', blurb: 'Snö kombinerat med dagsljus. Vårskidåkning, renkalvning, norrsken fram till mitten av april.', temp: '−5 till +5 °C' },
      { name: 'Sommar', months: 'jun – aug', blurb: 'Midnattssolen går aldrig ner. Vandring, kajak, laxfiske, mountainbike.', temp: '+10 till +25 °C' },
      { name: 'Höst', months: 'sep – okt', blurb: 'Ruskan färgar fjällen. Norrskenet återvänder. Svamp- och bärsäsong.', temp: '+5 till −5 °C' },
    ],
    destinationsKicker: 'Vart ska du åka?',
    destinationsH2: 'Resmål',
    viewAll: 'Visa alla',
    activitiesShort: 'aktiviteter',
  },
  relatedSites: {
    kicker: 'Mer från #LaplandVibes',
    h2: 'Planera resten av din arktiska resa',
    lead: 'Aktiviteter är bara halva resan. Våra systerguider i Lapplandsnätverket går djupare in på resten.',
    links: [
      { pre: 'Ska du åka hundspann? Vår', anchor: "guide till hundspannssafari", post: 'jämför hundgårdar, sträckor och priser.' },
      { pre: 'Föredrar du att köra själv? Se de bästa', anchor: "rutterna och priserna för snöskotersafari", post: 'i hela Lappland.' },
      { pre: 'Jagar du nyfallen pudersnö? Ta reda på', anchor: 'var du kan åka skidor i Lappland', post: 'med jämförelser ort för ort.' },
      { pre: 'För den lugna sidan av Arktis, läs om', anchor: 'norrsken och nationalparker', post: 'och de bästa platserna för norrskensskådning.' },
      { pre: 'Och innan du bokar turerna, ordna', anchor: 'var du ska bo i Lappland', post: ', till exempel i en igloo, en stuga eller en fjällort.' },
    ],
  },
  faq: {
    kicker: 'Bra att veta',
    h2: 'Svar på dina frågor om aktiviteter i Lappland',
    lead: 'De vanligaste frågorna resenärer ställer innan de bokar en arktisk upplevelse.',
    items: [
      {
        q: 'Vilka aktiviteter kan man göra i Lappland?',
        a: 'På vintern är klassikerna hundspann och rensläde, snöskotersafarier, norrskensjakt, snöskovandring, längd- och utförsåkning, pimpelfiske och isflytning. På sommaren väntar vandring, kajak och kanot, forsränning, mountainbike, laxfiske och guldvaskning i samma vildmark. Året runt erbjuder rökbastun och samiska kulturupplevelser en annan, lugnare sida av Arktis.',
      },
      {
        q: 'Vilka är de bästa aktiviteterna på vintern jämfört med sommaren?',
        a: 'Vintern (november till mars) är säsongen för snö och mörker, och det är vad snöskoter, hundspann och norrskensturer kräver. Sommaren (juni till augusti) byter ut snön mot ljus. Midnattssolen lyser i juni och juli, och då pågår vandring, paddling och fiske nästan dygnet runt. Våren har fortfarande snö men mycket mer dagsljus, och hösten bjuder på ruskans färger och de första norrskenen. Båda är lugnare mellansäsonger.',
      },
      {
        q: 'Vad kostar aktiviteter i Lappland?',
        a: 'Det varierar mycket beroende på aktivitet, längd och gruppstorlek. En kort gruppaktivitet som en renslädetur eller en norrskensutflykt med buss ligger i den lägre prisklassen; längre eller privata turer, som en heldagssafari med hundspann eller en guidad snöskoterexpedition, kostar mer, delvis eftersom de inkluderar varma overaller, kängor, säkerhetsutrustning och en guide. Aktuella priser ser du genom att öppna en tur hos vår bokningspartner. Priset visas innan du bokar.',
      },
      {
        q: 'Passar aktiviteterna i Lappland för små barn?',
        a: 'Många gör det, om du väljer rätt. Renslädturer, besök på huskygårdar, lugna snöskovandringar, pulkaåkning och att träffa jultomten fungerar bra för små barn. För att köra snöskoter själv finns oftast en åldersgräns (barn åker med i en släde eller vagn), och sena norrskensjakter kan bli långa och kalla för de minsta. De flesta arrangörer anger åldersgränser och familjealternativ på aktivitetssidan, så kontrollera innan du bokar.',
      },
      {
        q: 'Behöver man boka aktiviteter i Lappland i förväg?',
        a: 'Ja, under de mest hektiska veckorna, alltså jul och nyår samt norrskens- och skidhögsäsongen i februari–mars, bör du boka i god tid, eftersom populära hundspanns- och snöskoterturer blir fullbokade. Under lugnare perioder har du mer flexibilitet, men de bäst rankade arrangörerna och avgångarna med små grupper blir ändå slutbokade först. Bokar du i förväg blir det också lättare att hålla norrskenskvällarna flexibla och vänta på klar himmel i stället för att tävla om de sista platserna.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Aktiviteter i Lappland efter typ',
    metaDescription: 'Utforska arktiska aktiviteter efter kategori. Äventyr, djurupplevelser, norrsken, vintersport, wellness, kultur, sommaräventyr och matupplevelser.',
    kicker: 'Vad du kan göra',
    h1: 'Aktiviteter i Lappland efter typ',
    lead: "Nio sätt att uppleva Arktis. Välj en kategori så ser du hur turerna är och var du bokar dem.",
    activitiesLabel: 'aktiviteter',
    exploreAdventures: 'Utforska äventyr',
    explore: 'Utforska',
    gygTitle: 'Utforska turer i Lappland',
    gygEyebrow: 'I alla kategorier',
  },
  categoryPage: {
    notFoundH1: 'Kategorin hittades inte',
    backCategories: '← Tillbaka till kategorier',
    allCategoriesNav: 'Alla kategorier',
    activitiesCount: (n) => `${n} aktiviteter`,
    comingSoon: 'Aktiviteter för den här kategorin kommer snart.',
    gygTitlePrefix: 'Mest bokade',
    gygEyebrow: 'Noggrant utvalda arrangörer',
    browseOthers: 'Utforska andra kategorier',
    allCategoriesLink: 'Alla kategorier →',
  },
  destinationsIndex: {
    metaTitle: 'Resmål i Lappland och Kuusamo',
    metaDescription: 'Turer och aktiviteter ort för ort. Rovaniemi, Levi, Ylläs, Saariselkä, Enare, Ruka, Pyhä-Luosto, Kemijärvi, Posio och Torneå. Välj vart du ska resa.',
    kicker: 'Vart ska du åka?',
    h1: 'Resmål',
    lead: 'Tio resmål i Lappland och grannstaden Kuusamo, vart och ett med sin egen karaktär och sina egna turer.',
    activitiesLabel: 'aktiviteter',
    explore: 'Utforska',
    gygTitle: 'Bokningsbara turer i hela Lappland',
    gygEyebrow: 'På alla resmål',
  },
  destinationPage: {
    notFoundH1: 'Resmålet hittades inte',
    backDestinations: '← Tillbaka till resmål',
    allDestinationsNav: 'Alla resmål',
    bookActivitiesIn: 'Utforska turer i {dest}',
    stayIn: 'Bo i',
    activitiesShort: 'aktiviteter',
    mustDoKicker: 'Missa inte',
    mustDoH2: "Vårt val på orten",
    localKicker: 'Lokal kunskap',
    localH2: 'Insidertips',
    operatorsLabel: 'Pålitliga arrangörer i',
    gygTitlePrefix: 'Noggrant utvalda',
    gygTitleSuffix: 'turer',
    gygEyebrow: 'Bokningsbart nu',
    allActivitiesKicker: 'Alla aktiviteter',
    thingsToDoIn: 'Saker att göra i',
    moreSoon: 'Fler aktiviteter kommer snart för',
    sleepInPrefix: 'Sov i',
    sleepInBlurb: 'Glasigloer, timmerstugor, ski-in-hotell. Jämför priser på Sembo.',
    compareHotels: "Jämför boenden",
    driveYourself: 'Kör själv',
    driveYourselfBlurb: 'Lappland är vidsträckt, och hyrbilarna har redan vinterdäck. Jämför biluthyrare på närmaste flygplats.',
    findBestPrice: 'Hitta bästa pris',
    keepExploringKicker: 'Fortsätt utforska',
    otherDestinationsH2: 'Andra resmål',
    allDestinations: 'Alla resmål',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Besök Jultomtens by tidigt på morgonen för att slippa bussgrupperna.', icon: '🎅' },
        { tip: 'Att korsa polcirkeln är gratis, men diplomet är en souvenir som kostar och köps på turistinformationen vid polcirkeln.', icon: '📜' },
      ],
      levi: [
        { tip: 'Hullu Poro är Lapplands mest högljudda après-ski. Gå dit en fredag.', icon: '🍺' },
        { tip: 'De flesta av Levis backar är belysta, så du kan åka från morgon till kväll även mitt i den mörka vintern.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Himlen över Ylläs hör till de mörkaste och klaraste i Finland för norrsken.', icon: '✨' },
        { tip: 'Äkäslompolo-sidan är lugnare; Ylläsjärvi har barerna.', icon: '🏔️' },
        { tip: 'Spårnätet på 300 km är ett av Finlands bästa; mitten av mars är extra fin.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Kiilopääs rökbastu är öppen året runt. Boka eftermiddagspasset.', icon: '🧖' },
        { tip: 'Vid guldvaskning i Tankavaara får du behålla allt du hittar.', icon: '🥇' },
        { tip: 'Ödestugorna i Urho Kekkonens nationalpark är gratis, och först till kvarn gäller.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Räkna med minst tre timmar på Siida-museet. Från oktober till maj är det stängt på söndagar.', icon: '🏛️' },
        { tip: 'Båtturer på Enare träsk går bara juni–september.', icon: '⛵' },
        { tip: 'Hjortronsäsongen toppar i slutet av juli längs Pielpajärvi-leden.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Björnskådningsgömslena blir fullbokade månader i förväg.', icon: '🐻' },
        { tip: 'Karhunkierros har en 12 km lång "Lilla björnen"-slinga för dig som inte vandrar flera dagar.', icon: '🥾' },
        { tip: 'Ruka öppnar skidsäsongen redan i oktober, tidigast i Finland.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'De snötyngda träden i Riisitunturi är som finast jan–mar.', icon: '🌲' },
        { tip: 'Korouomas frusna vattenfall nås efter en 3 km lång skogspromenad.', icon: '🧊' },
        { tip: 'Pentiks outletbutik har 30–50 % rabatt året runt.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Isbrytaren Sampo går bara dec–apr. Boka så fort datumen släpps.', icon: '🚢' },
        { tip: 'Snöparken vid SnowCastle-området byggs upp på nytt varje vinter; SnowExperience365 är öppet året runt.', icon: '🏰' },
        { tip: 'Green Zone Golf korsar gränsen mellan Finland och Sverige mitt i rundan.', icon: '⛳' },
        { tip: 'Sverige ligger en timme efter Finland, så räknat i finsk tid öppnar och stänger butikerna i Haparanda sent.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'Snötåget till ametistgruvan går på vintern; på sommaren promenerar du upp på Lampivaara.', icon: '💎' },
        { tip: 'Isokurus trappor är öppna bara under den snöfria säsongen; på vintern rundar du via Uhriharju.', icon: '🥾' },
        { tip: 'Luosto är den lugnare byn; Pyhä har de större pisterna och fler restauranger.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'En avgång per dag med Santa Claus Express fortsätter från Rovaniemi ända till Kemijärvi.', icon: '🚂' },
        { tip: 'Träskulpturveckans stora verk står kvar runt om i staden året om.', icon: '🪵' },
        { tip: 'Pyhä ligger 50 km bort, så du kan bo vid sjön och göra dagsturer till fjällen.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Vem jag är och hur jag väljer turer i Lappland",
    metaDescription: "Jag heter Vesa Pesola och driver LaplandActivities. Här berättar jag hur Lapplandsturer hamnar på sajten, hur de bokas och när jag får provision.",
    eyebrow: "Om webbplatsen",
    h1: "Vem ligger bakom LaplandActivities",
    lead: "Här ser du vad du kan göra i Lappland och hos vem du kan boka turen.",
    whoH2: "Vem jag är",
    whoBody: "Jag heter Vesa Pesola. Lappland är värt att besöka och förtjänar att säljas lika bra ute i världen, och därför gör jag den här sajten. Jag reser norrut för att se platserna med egna ögon, senast i juli och i oktober. Sajten ges ut av LaPeso Oy, ett företag som jag har grundat.",
    howH2: "Så hamnar en tur på sajten",
    howItems: [
      "Varje tur har en namngiven arrangör och går att boka. Dessutom visar jag kostnadsfria platser som är öppna för alla, till exempel nationalparker.",
      "Jag kontrollerar varje turs säsong, längd och innehåll på arrangörens eller GetYourGuides sida innan jag lägger in den här.",
    ],
    earnH2: "Så tjänar jag pengar",
    earnBody: "När du bokar via min länk hos GetYourGuide, Sembo, Lomarengas, Trip.com eller DiscoverCars får jag provision. Priset är detsamma för dig som på partnerns egen sida. Företag kan också köpa annonsplats, och annonserna är märkta. Provisionen avgör inte i vilken ordning turerna visas.",
    earnLocal: "När du bokar ett lokalt företags tur via min sajt betalar företaget provision till mig.",
    notH2: "Det här gör jag inte",
    notItems: [
      "Jag varken arrangerar eller säljer turer. Boknings- och avbokningsvillkoren kommer från arrangören eller bokningstjänsten.",
      "Jag beslutar inte om ändringar eller återbetalningar. Kontakta den du bokade hos.",
      "Jag säljer inte din e-postadress. Nyhetsbrevet kan du avsluta med ett klick.",
    ],
    factsH2: "Företagsuppgifter",
    facts: [
      { label: "Utgivare", value: "LaPeso Oy" },
      { label: "FO-nummer", value: "3309136-7" },
      { label: "Land", value: "Finland" },
      { label: "E-post", value: "info@laplandvibes.com" },
    ],
    contactH2: "Kontakta mig",
    contactBody: "Oavsett om du är resenär, arrangör eller partner kan du skriva till info@laplandvibes.com. Jag svarar på finska eller engelska.",
    termsLead: "Hela redovisningen av partnerlänkar och våra redaktionella principer finns i våra",
    termsLink: "användarvillkor",
    termsAfter: ".",
    backHome: "Tillbaka till startsidan",
    methodLink: "Så jämför jag turer",
  },
  trust: {
    "toggle": "Fakta och vem turen inte passar för",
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
        "age": "Från 6 år. Föraren måste vara minst 18 år och ha körkort för bil (behörighet B). Barn under 15 åker i en släde som guiden drar; den som är minst 15 år och minst 140 cm lång åker med som passagerare på snöskotern.",
        "group": "Högst 8 gäster, 4 snöskotrar per guide och 2 personer per snöskoter",
        "notFor": [
          "Barn under 6 år",
          "Gravida och personer med besvär i rygg, nacke eller andra delar av rörelseapparaten",
          "Att köra utan körkort med behörighet B eller om du är under 18 år",
          "Den som kräver att få se norrsken, eftersom arrangören inte garanterar det",
          "Den som inte vill stå för skador, eftersom föraren ansvarar för upp till 950 € per snöskoter (en frivillig självriskeliminering sänker det till 0 €)"
        ]
      },
      "lev-husky-safari": {
        "duration": "Cirka 3 timmar. Upphämtning och avlämning i Levi centrum (Hissitie 11)",
        "age": "Från 4 år. Vuxenpris från 13 år.",
        "group": null,
        "notFor": [
          "Barn under 4 år",
          "Den som vill ha eget spann till det delade priset, eftersom två personer delar ett spann och byter förare halvvägs och det kostar mer att köra ensam",
          "Bokning samma dag, eftersom bokningen i regel ska göras och bekräftas senast kl. 18.00 dagen innan"
        ]
      },
      "ruk-husky": {
        "duration": "2 timmar, varav cirka 1 timme i släden",
        "age": "Föraren måste vara över 15 år; yngre barn åker med som passagerare (barnbiljett för 1–14 år)",
        "group": "4–10 personer",
        "notFor": [
          "Den som fysiskt inte klarar att styra och kontrollera en hundsläde enligt instruktionerna",
          "Att köra släden om du inte är över 15 år",
          "Den som behöver en garanterad avgång, för om färre än 4 personer totalt har bokat senast kl. 16.00 dagen innan ställs turen in och du får tillbaka dina pengar",
          "Den som saknar vinterkläder, eftersom varma vinterkläder inte ingår"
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
          "Den som inte vill stå för skador, eftersom du ansvarar för upp till 990 € per person och snöskoter, eller 150 € med en försäkring för 20 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 timmar, cirka 200 km med buss",
        "age": null,
        "group": null,
        "notFor": [
          "Den som kräver att få se norrsken, eftersom arrangören inte kan garantera det",
          "Små barn, enligt föräldrarnas bedömning, eftersom turen innebär tid utomhus och slutar sent"
        ]
      }
    },
    "page": {
      "metaTitle": "Så jämför vi turer i Lappland, källor och datum",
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
            "Vi öppnar turen bakom bokningsknappen och kontrollerar vem som arrangerar den. Sedan söker vi upp samma tur på arrangörens egen webbplats och läser pris, längd, åldersgränser, gruppstorlek och de villkor arrangören ställer.",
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
    chooser: { kicker: 'Välj hur du vill fiska', ice: 'Pimpelfiske', iceSub: 'Gratis, inget tillstånd. Isborr, kort spö och en frusen sjö.', rivers: 'Lax- och harrälvar', riversSub: 'Tillstånd krävs. Torne älv öppen, Teno stängd 2026.', norway: 'Hav och kungskrabba', norwaySub: 'På norska sidan är havsfisket fritt, kungskrabba bara med guide.' },
    metaTitle: 'Fiske i Lappland och Norra ishavet',
    metaDescription: 'Pimpelfiske är gratis, laxälvar som Torneälven kräver tillstånd och kungskrabba fångas i Norge med guide. Regler, avgifter och officiella tillståndslänkar.',
    verifyBanner: 'Uppgifterna om älvar och lax gäller säsongen 2026. Reglerna för Torneälven och Teno 2027 beslutas våren 2027, så kontrollera de officiella tillståndsvillkoren innan du fiskar. Varje uppgift nedan namnger och länkar till sin källa.',
    readMore: "Läs mer",
    hero: {
      eyebrow: 'Finska Lappland, Nordnorge',
      title: 'Fiske i Lappland och Norra ishavet',
      sub: 'Tre sorters fiske på en och samma resa, gratis pimpelfiske på tillfrusna sjöar, licensbelagda laxälvar på sommaren och kungskrabbsafarier över den norska gränsen. Så här ser 2026 ut, och här är reglerna som gör att fisken kommer tillbaka.',
      ctaBook: 'Boka en guidad pimpelfisketur',
      ctaRules: 'Tillstånd och regler →',
      trustLine: 'Kontrollerat mot officiella finska (eräluvat.fi, MMM) och norska (fiskeridir.no) källor. Reglerna ändras varje år. Kontrollera reglerna för ditt fiskevatten innan du fiskar.',
    },
    eyebrows: {
      eco: 'Naturen först',
      freshwater: 'Sötvatten',
      legal: 'Det juridiska',
      liability: "Regler 2026",
      explore: 'Fortsätt utforska',
    },
    imageAlts: {
      river: 'En bred subarktisk laxälv i Lappland med grusbankar och grunda forsar under den gyllene midnattssolen',
      ice: 'En tillfrusen sjö i Lappland med ett borrat pimpelhål och en isborr under en låg vintersol',
      kingCrab: 'En snötäckt fjordstrand i Nordnorge med krabbtinor staplade på en väderbiten träbrygga',
    },
    eco: {
      title: 'Fisken kommer först',
      lead: 'Lapplands vatten är under hårt tryck, och reglerna speglar det. Fyra korta berättelser förklarar varför vissa älvar är vidöppna och andra stängda, och varför regeln om att släppa tillbaka fisken finns på nästan varje kort nedan.',
      stories: [
        {
          title: 'Tenos laxkollaps',
          body: 'Teno (Tenojoki / Tana) var en av världens stora atlantlaxälvar. Beståndet sjönk så kraftigt att Finland och Norge förbjöd laxfiske i huvudfåran från 2021, och förbudet gäller fortfarande för 2026 fram till 31 december enligt de två ländernas Tenoavtal. Harr och sik får du fiska med rätt tillstånd, men inte lax.',
        },
        {
          title: 'Puckellax, en oinbjuden gäst',
          body: 'Puckellax (Oncorhynchus gorbuscha) hör hemma i norra Stilla havet. Utsatt i nordvästra Ryssland från slutet av 1950-talet strömmar den nu in i Teno, Näätämö och norra Norge under udda år, och Finlands register över invasiva arter (vieraslajit.fi) listar den som skadlig. Antalet svänger kraftigt från år till år, så fiskare ombeds behålla och rapportera varje puckellax de fångar i stället för att släppa tillbaka den.',
        },
        {
          title: 'Kungskrabban är eftertraktad och invasiv',
          body: 'Den röda kungskrabban flyttades från Stilla havet till Barents hav och spred sig västerut längs Finnmarkskusten. Den är värdefull nog att bära upp en hel safariindustri, men samtidigt så invasiv att Norge har två zoner, med kvotreglerat fiske i öster och fritt fiske i väster för att bromsa spridningen.',
        },
        {
          title: 'Torneälvens tysta comeback',
          body: 'Torne–Muonio-systemet är, tillsammans med svenska Kalix älv, ett av bara två stora oreglerade älvsystem som finns kvar i Finland och EU, enligt Finlands miljömyndighet (ymparisto.fi). Den vilda laxen har återhämtat sig så pass att ett strikt begränsat fiske, två laxar per fiskare för hela säsongen, förblir öppet 2026. Det är spegelbilden av Teno, och ett bevis på att reglerna kan fungera.',
        },
      ],
    },
    firstThings: {
      title: 'Två saker att reda ut först',
      body1: 'I Finland behövs två saker. Den första är den statliga fiskevårdsavgiften (kalastonhoitomaksu), som betalas av alla mellan 18 och 69 år som fiskar med drag, spinnare eller trolling. År 2026 och 2027 är den 47 € för kalenderåret, 16 € för sju dygn eller 6 € för ett dygn, enligt eräluvat.fi. Den som är under 18 eller har fyllt 70 betalar ingen avgift. Den andra är ett tillstånd för just det vattnet. Du behöver det i forsar och strömmande partier av lax- och öringälvar, på specialvatten och alltid när du fiskar med flera spön.',
      body2: 'Det stora undantaget är enkelt mete och pimpelfiske, som är fritt för alla enligt allemansrätten, oavsett ålder, utan avgift och utan tillstånd, på vanliga vatten. Breddgraden spelar också roll, eftersom större delen av Lappland ligger norr om 67°N-linjen, där flera minimimått är lägre. Kontrollera alltid din exakta plats på den officiella begränsningskartan innan du åker.',
      feeLink: 'Statlig avgift: eräluvat.fi',
      mapLink: 'Begränsningskarta: kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Älvarna',
      lead: 'Sex vatten värda bilresan, med 2026 års status direkt. Säsong-, mått- och kvotsiffror ändras varje år. Varje kort namnger sin officiella källa, så kontrollera innan du fiskar.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Laxfiske öppet 2026',
          body: 'Det realistiska valet för en resa kring atlantlax medan Teno är stängd. Ett fritt strömmande gränsvattensystem som delas med Sverige, med klassiska fiskeplatser vid Pello, Kolari, Muonio och Enontekiö. Laxsäsongen 2026 löper 8 juni–15 augusti med strikta begränsningar. Fullständiga detaljer i rutan nedan. Säsong- och måttuppgifter enligt eräluvat.fi område 2502 och valtioneuvosto.fi.',
          crNote: 'All öring måste släppas tillbaka (havsöring är fridlyst), och när du har tagit två laxar är säsongen slut för dig.',
          officialLabel: 'Tillstånd: eräluvat.fi område 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Laxfiske stängt 2026',
          body: 'Atlantlaxfiske i Tenos huvudfåra är förbjudet under 2026, till och med 31 december, enligt Finlands och Norges Tenoavtal. Planera ingen laxresa hit. Du kan fortfarande fiska andra arter (harr, sik, öring) med tillståndet för ”andra arter” på 20 €/dag, endast lätt flugutrustning, som säljs enbart via den officiella butiken tenonkalaluvat.fi. Status enligt valtioneuvosto.fi och tenonkalatalousalue.fi.',
          crNote: 'Lax och havsröding omfattas inte av tillståndet för andra arter. Att släppa tillbaka en oavsiktligt fångad lax är obligatoriskt, inte valfritt.',
          officialLabel: 'Tillstånd: tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Harr och öring',
          body: 'En cirka 300 km lång skyddad, fritt strömmande biflod till Kemijoki, som rinner från Enontekiö ner till Rovaniemi. Här går ingen lax; det här är en harr- och öringälv. Mete och pimpelfiske är fritt i stillastående vatten men förbjudet i de strömmande sträckorna (en regel för vandringsfiskvatten), så du behöver Metsähallitus spöfisketillstånd plus den statliga avgiften. Tillstånd via eräluvat.fi och Ounasjoki fiskeområde.',
          crNote: 'Älvöring är fridlyst 1 september–30 november; harrens vårfredning (1 april–31 maj) gäller söder om 67°N. Kontrollera din sträcka.',
          officialLabel: 'Tillstånd: eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Harr och öring, stängt på måndagar',
          body: 'Guldvaskningsland som rinner ut i Enare träsk, och den viktigaste lekälven för den vilda Inari-insjööringen. Säsongen 2026 på sträckan Toloskoski–Appisjokisuu löper 17 juni–31 augusti, med allt fiske stängt varje måndag (00.00–23.59) från och med 15 juni. Datum enligt eräluvat.fi område 1581.',
          crNote: 'Inari-stammens insjööring är fridlyst. Öring med kvarsittande fettfena under 50 cm (norr om 67°N) släpps direkt tillbaka, och älven stängs för öring 1 september–30 november.',
          officialLabel: 'Tillstånd: eräluvat.fi område 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Laxfiske öppet 2026',
          body: 'En vild atlantlaxälv i södra kanten av Lappland, som mynnar ut i Bottenviken. De officiella reglerna tillåter en lax per dygn som en del av en daglig kvot på tre laxfiskar, med veckovis stängning från måndag 19.00 till tisdag 19.00 (15 juni–31 augusti) och en höststängning av älven 1 september–30 november. Kontrollera det aktuella tillståndet för eventuellt säsongstak. Regler enligt simojoki.com.',
          crNote: 'Fiska dagskvoten och inte mer. Det här är en älv där den vilda laxen återhämtar sig, så släpp tillbaka allt du inte tänker äta.',
          officialLabel: 'Regler: simojoki.com',
        },
        {
          name: 'Vildmarkens flugvatten',
          badge: 'Harr och öring i ödemarken',
          body: 'För dig som är beredd att vandra in. Lutto och Suomujoki i området kring Urho Kekkonens nationalpark, samt Käkkälö och Pöyris i Ounasjokis övre vattensystem. Endast flugfiske efter harr och öring i Metsähallitus tillståndsområden. Vattnen är avlägsna och lite fiskade, så kontrollera exakt tillståndsområde på eräluvat.fi innan du ger dig av.',
          crNote: 'Bestånden i ödemarken är glesa och växer långsamt. Fiska skonsamt och släpp tillbaka det mesta, så räcker fisken.',
          officialLabel: 'Tillstånd: eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Sjöarna',
      body: 'Enare träsk, Finlands tredje största med sina cirka 1 040 km², är höjdpunkten, med harr, abborre och sik inom räckhåll, plus den eftertraktade fjällrödingen (minimimått 45 cm i Inari, och en sällsynt fångst). Det är ett stort, exponerat vatten, så åk ut med en guide eller någon lokal. Mindre vatten som Ounasjärvi och sjöarna kring Levi ger lättfångad abborre, sik och harr. Enkelt pimpelfiske är gratis på alla dessa, och det finns gott om guidade turer. Minimimått och tillstånd enligt eräluvat.fi.',
    },
    tornioBox: {
      title: 'Torneälvens lax, innan du kastar',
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
      title: 'Pimpelfiske, det enklaste sättet att börja',
      body: 'Pimpelfiske med ett kort spö och en pimpel är det mest nybörjarvänliga fisket i Lappland. Det är gratis och kräver inget tillstånd, oavsett ålder, på vanliga sjöar under Finlands allemansrätt för fiske (enligt eräluvat.fi). Undantagen är laxälvarnas forsar, förbjudna områden och vissa specialplatser, samt allt utöver ett enda spö (angeldon, nät, långrevar), som kräver avgiften och ett tillstånd. De bästa vattnen för abborre, sik och harr är Enare träsk, Ounasjärvi och sjöarna kring Levi.',
      safetyTitle: 'Issäkerhet',
      safetyBody: 'Sjöis är opålitlig nära inlopp, utlopp, forsar och zoner där vattenmagasin regleras. Kontrollera tjockleken, håll dig borta från strömmande vatten, och ta med en lokal guide på stora öppna vatten som Enare träsk. Det här är säkerhetsråd, inte en föreskrift, men sjöarna gör inga undantag.',
      cta: 'Boka en guidad pimpelfisketur',
    },
    licenses: {
      title: 'Licenser och tillstånd',
      fee: 'Statlig fiskevårdsavgift (2026 och 2027): 47 € för kalenderåret, 16 € för sju dygn, eller 6 € för ett dygn, enligt eräluvat.fi. Obligatorisk för drag-, spinn- och trollingfiskare mellan 18 och 69 år; gratis för den som är under 18 eller har fyllt 70 (samt för den som fyllde 65 år senast 31 december 2023). Ha kvittot med dig.',
      freeRights: 'Mete, pimpelfiske och strömmingsfiske med häckla är fria för alla enligt allemansrätten, utan avgift och utan tillstånd. Fiske med drag och ett spö är också en allemansrätt, men den som är 18–69 år måste ändå betala den statliga avgiften. Inget av detta gäller i forsar med vandringsfisk eller på förbjudna eller särskilda platser.',
      waterPermits: 'Utöver avgiften behöver du ett tillstånd för just det vattnet när du fiskar i forsar eller strömmande partier av en lax- eller öringälv, på ett specialvatten eller med flera spön. Det kan vara Metsähallitus tillstånd för statens vatten via eräluvat.fi, lokala tillstånd från delägarlag (osakaskunta) eller fiskeriområden på gemensamma vatten, eller de särskilda gränsälvstillstånden för Teno och Torneälven. Villkoren i ett enskilt tillstånd är ofta strängare än de statliga minimireglerna.',
      sizesTitle: 'Statliga minimimått som lokala regler kan skärpa',
      sizes: [
        'Lax: 60 cm generellt, 50 cm i Bottenviken norr om 63°30′N. Fredad i älvarna 1 september–30 november.',
        'Öring (med kvarsittande fettfena): 50 cm norr om 67°N, 60 cm mellan 64° och 67°N. Helt fridlyst i alla havsområden sedan 2019.',
        'Harr: 30 cm norr om 67°N, 35 cm söder därom; vårfredning 1 april–31 maj inåt landet söder om 67°N.',
        'Gös (kuha): 42 cm. Gädda och abborre: inget statligt minimimått.',
        'Fjällröding: 45 cm i Enare träsk. Sik: inget statligt minimimått.',
        'Det här är statliga minimikrav från fiskeriförordningen (1360/2015); livskraftscentralerna (elinvoimakeskus) kan justera dem med ±20 %, och älvspecifika regler går före, enligt eräluvat.fi och mmm.fi.',
      ],
      alwaysCheck: 'Kontrollera alltid kalastusrajoitus.fi för ditt exakta vatten innan du fiskar. Den visar alla begränsningar enligt fiskerilagen, livskraftscentralernas beslut och i skyddade områden.',
    },
    teno: {
      title: 'Teno, i detalj',
      body: 'Teno (Tenojoki / Tana) är en gränsälv mellan Finland och Norge med ett eget bilateralt kvotsystem. Atlantlaxfiske är förbjudet säsongen 2026, till och med 31 december, enligt protokollet till Tenoavtalet. Förbudet har gällt sedan 2021 och beslutas på nytt varje år. (För biflödena gäller en egen förordning för 2026, 367/2026, från och med 1 juni.) Status enligt valtioneuvosto.fi och tenonkalatalousalue.fi.',
      whatYouCan: 'Du kan köpa ”fisketillstånd för andra arter”, 20 €/dag för vuxna och 10 €/dag för den som är under 18 år. Det gäller harr, sik och öring, endast med lätt flugutrustning, 10 juni–20 augusti 2026, och den statliga avgiften tillkommer. Lax och havsröding ingår inte.',
      warnThirdParty: 'Köp det bara från den officiella butiken, tenonkalaluvat.fi. Boka inte tillståndet via tredjepartssajter. Ett felaktigt eller ogiltigt tillstånd på en gränsälv innebär olagligt fiske.',
    },
    norway: {
      title: 'Havsfiske och kungskrabba i Norge',
      seaBody: 'Havsfiske i Norge är gratis för alla, men utlänningar får bara använda handhållna redskap, det vill säga spö, handlina eller pilk. Nät, tinor och långrevar är förbjudna (och därför kan du inte fånga kungskrabba själv). Att sälja din fångst är olagligt. Vintertorsken utanför Finnmark är det som lockar, men här finns också hälleflundra och sej. Norge publicerar sina minimimått på lovdata.no (Høstingsforskriften §47). Torsk 44 cm till havs norr om 62°N (55 cm nära land), kolja 40 cm, hälleflundra 84 cm och 7,2 kg, sej 45 cm på spö och lina. En separat, strikt regel är att all hälleflundra över 2 meter ska släppas tillbaka. Håll 100 meters avstånd från fiskodlingar, bär flytväst, och notera att båtförarbevis krävs på större båtar för alla som är födda 1980 eller senare.',
      exportTitle: 'Exportregeln för att ta med fisk hem',
      exportBody: 'Att äta fisken på plats, eller en dags fritt fiske, är helt okej. Över gränsen får du ta med högst 10 kg per person, två gånger per kalenderår (15 kg till och med slutet av 2026). Fångsten måste dessutom komma från en turistfiskeverksamhet som är registrerad hos Fiskeridirektoratet, lämnar dagliga fångstrapporter och utfärdar ditt exportdokument. Lägsta ålder är 12 år, och en troféfisk får inte tas med utöver gränsen. Att köra hem en kylbox med torsk från första bästa klippa är inte tillåtet. Enligt fiskeridir.no och toll.no.',
      crabTitle: 'Kungskrabba bara med en licensierad arrangör',
      crabBody: 'Turister får inte fånga kungskrabba själva. Det är bara lagligt via en licensierad arrangör med en tilldelad turistkvot, och de finns främst kring Kirkenes och Varanger. Norges kvotreglerade område ligger öster om 26°E (ungefär Nordkapp). Där måste ryggskölden vara minst 13 cm, och turistkvoten för 2026 är 10 ton hankrabbor. Väster om den linjen är fisket fritt för att hålla arten tillbaka. Fråga din arrangör, som känner till tillståndsvillkoren, om aktuella regler för storlek och kön. Enligt fiskeridir.no.',
      cta: 'Boka en kungskrabbsafari',
      ribLabel: 'Sommarens RIB-safari',
      carNote: 'Vägen dit går med bil in i Norge. Läs om hyrbil längre ned, eftersom de flesta hyrbilar via förmedlare kräver förhandsgodkännande och en avgift innan du får köra över gränsen.',
    },
    gettingThere: {
      title: 'Ta sig dit och hyra bil',
      body: 'Älvarna ligger långt från flygplatserna, så en bil är i praktiken ett krav. Rovaniemi (RVN) passar för de västra älvarna, Kittilä (KTT) för Ylläs, Kolari och Muonio och Ivalo (IVL) för Inari, Utsjoki, Nuorgam och vägen vidare till Kirkenes. En varning tål att upprepas. Många hyrbilar via förmedlare kräver förhandsgodkännande och en avgift (omkring 60 € har förekommit) för att du ska få köra in i Norge. Säg att du ska köra över gränsen när du hämtar bilen, annars blir avtalet ogiltigt. Hos vissa lokala uthyrare ingår rätten att köra i de nordiska länderna som standard.',
      cta: 'Hyr bil från Rovaniemi',
    },
    gear: {
      title: 'Vad du ska packa',
      body: 'Sommarälvarna kräver vadarbyxor som andas, lager på lager och myggskydd; vattnet förblir kallt även under midnattssolen. Vinterns pimpelfiske kräver ordentligt varma kläder, en isborr och något varmt att sitta på. Du behöver inte mycket för att börja. Ett kort spö, en handfull pimplar och en varm termos räcker för en första dag på isen. Köp eller hyr lokalt om du reser lätt.',
    },
    season: {
      title: 'Säsongen i korthet',
      rows: [
        { period: 'jan–apr', what: 'Bästa tiden för pimpelfiske på tillfrusna sjöar. Gratis, familjevänligt, oavsett ålder.' },
        { period: 'apr–maj', what: 'Harrens vårfredning inåt landet söder om 67°N (1 april–31 maj).' },
        { period: 'juni', what: 'Älvarna öppnar; Torneälvens lax öppnar 8 juni; Teno förblir stängd för lax; Ivalojoki stängs varje måndag från 15 juni.' },
        { period: 'juli–mitten av aug', what: 'Sommarens laxtopp i Torneälven och Simojoki.' },
        { period: '16–25 aug', what: 'Begränsad slutperiod i Torneälven. Fluga eller drag, hullingfria krokar, släpp all lax över 65 cm.' },
        { period: '1 sep–30 nov', what: 'Höststängning av älvar och bäckar för öring och lax.' },
        { period: 'Källor', what: 'Datum enligt eräluvat.fi, valtioneuvosto.fi och simojoki.com. Kontrollera igen varje säsong.' },
      ],
    },
    faq: {
      title: 'Vanliga frågor om fiske i Lappland',
      items: [
        {
          q: 'Behöver jag tillstånd för pimpelfiske?',
          a: 'Nej. Enkelt pimpelfiske med ett spö är en fri allemansrätt i Finland för alla, oavsett ålder, utan avgift och utan tillstånd, på vanliga sjöar. Annat gäller bara vid laxälvarnas forsar, förbjudna områden och specialplatser, eller om du använder angeldon, nät eller långrevar, som kräver den statliga avgiften och ett tillstånd för vattnet (eräluvat.fi).',
        },
        {
          q: 'Kan jag fiska lax i Teno 2026?',
          a: 'Nej. Atlantlaxfiske i Tenos huvudfåra är förbjudet under 2026, till och med 31 december, enligt Finlands och Norges Tenoavtal. Du kan fiska andra arter (harr, sik, öring) med tillståndet för ”andra arter” på 20 €/dag från tenonkalaluvat.fi, men lax ingår inte.',
        },
        {
          q: 'Hur många laxar får jag behålla i Torneälven?',
          a: '2026 gäller högst 1 lax per 24 timmar och högst 2 laxar för hela säsongen. Båda gränserna gäller samtidigt. Efter din andra lax måste du sluta fiska lax för året. Minimimåttet är 50 cm (enligt eräluvat.fi område 2502 och valtioneuvosto.fi).',
        },
        {
          q: 'Kan jag ta med min fångst hem från Norge?',
          a: 'Bara via en registrerad turistfiskeanläggning. Exportgränsen är 10 kg per person, två gånger per kalenderår (15 kg till och med slutet av 2026), fångsten måste komma från en verksamhet registrerad hos Fiskeridirektoratet, och lägsta åldern är 12 år. En dags fritt fiske för att äta på plats är okej; att exportera fisk du fångat på egen hand är det inte (fiskeridir.no).',
        },
        {
          q: 'Kan jag fånga kungskrabba själv?',
          a: 'Nej. Turister får inte fånga kungskrabba själva. Det är bara lagligt via en licensierad arrangör med en tilldelad turistkvot, och de finns främst kring Kirkenes och Varanger. Att sätta ut din egen krabbtina som besökare är olagligt (fiskeridir.no).',
        },
        {
          q: 'Vad kostar fiskeavgiften och vem är undantagen?',
          a: 'Den statliga fiskevårdsavgiften för 2026 och 2027 är 47 € för kalenderåret, 16 € för sju dygn eller 6 € för ett dygn (eräluvat.fi). Den krävs för drag-, spinn- och trollingfiskare mellan 18 och 69 år; den som är under 18 eller har fyllt 70 är undantagen, liksom den som fyllde 65 år senast 31 december 2023.',
        },
        {
          q: 'Vilken älv i Lappland är bäst för lax 2026?',
          a: 'Torne–Muonio-systemet. Det är det realistiska valet för atlantlax medan Teno är stängd, med en säsong 2026 från 8 juni till 15 augusti. Simojoki i södra Lappland är också öppen. Båda har begränsningar och är noga reglerade, så kontrollera eräluvat.fi innan du åker.',
        },
        {
          q: 'Ändras minimimåtten med breddgraden?',
          a: 'Ja. Större delen av Lappland ligger norr om 67°N, där flera minimimått är lägre. Harr är 30 cm norr om linjen jämfört med 35 cm söder om den, och öring med intakt fettfena är 50 cm norr om 67°N. Kontrollera alltid vad som gäller på din sträcka, eftersom reglerna per tillstånd kan vara strängare (eräluvat.fi).',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Alla fisketurer',
        blurb: 'Guidat pimpelfiske, lax- och kungskrabbupplevelser att boka.',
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
    metaTitle: "Bear Kuusamo, etisk björnskådning vid Lapplands gräns",
    metaDescription: "Bear Kuusamo tar dig till gömslen för att se vilda brunbjörnar i gränsskogarna öster om Kuusamo, vid kanten av Lappland.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Kommersiellt samarbete: Bear Kuusamo",
    anchorWatching: "björnskådning i Finland",
    anchorTour: "björntur i Finland",
    hero: {
      eyebrow: "Vilda djur, vid Lapplands gräns",
      title: "Bear Kuusamo, björnskådning i Finland vid kanten av Lappland",
    },
    intro: {
      para1: "I gränsskogarna öster om Kuusamo, där den boreala skogen löper obruten mot gränsen, kliver brunbjörnar ut ur skogsbrynet i den långa nordliga skymningen. Bear Kuusamo har guidat resenärer in i den stillheten i mer än tjugo år. Enligt företaget självt är det den äldsta björnskådningsverksamheten i Ruka–Kuusamo-regionen och den nordligaste i landet.",
      para2Pre: "Det här är ",
      para2Post: ", ingen djurpark och ingen show. Gömslena ligger i ett skyddat skogsparti som gränsar till Paanajärvi nationalpark, alldeles på andra sidan den ryska gränsen. Grundaren Pekka Veteläinen och hans guider samarbetar med Metsähallitus och forskare och gömmer maten på växlande platser, så att björnarna letar efter föda som de gör i naturen. Björnarna förblir vilda och ovana vid människor; du får helt enkelt en lugn, välplacerad plats att se dem från.",
    },
    hide: {
      title: "En natt i ett gömsle",
      body: "Sju timmergömslen står i skogsbrynet, byggda för att hålla mänskligt ljud och lukt inne. Panoramafönster ger den som skådar fri sikt över gläntan, och fotografer har egna kameraöppningar med bönpåsar och videohuvuden, så att ingen fotograferar genom glas. Huvudgömslet är tillgängligt för rullstol, och toaletterna ligger i egna separata rum. Från fönstren kan du se brunbjörnar och, på våren, en järv som smiter förbi, havsörnar ovanför och korparna vars läten talar om för guiderna att en björn är nära.",
    },
    treeCaption: "En ung brunbjörn klättrar i en tall nära gömslena.",
    ways: {
      title: "Två sätt att åka",
      eveningLabel: "Kvällstur (cirka 4 timmar, 18–22)",
      eveningBody: "En guidad vandring till gömslet och den nordliga kvällens ljusaste timmar.",
      overnightLabel: "Nattur",
      overnightBody: "Kvällen fortsätter till morgonen, och ofta får du se mer. Nattens timmar brukar locka fram betydligt fler björnar, från stora hannar till, även vid midsommar, en hona med sina ungar, och på sommarnätterna simmar björnarna.",
      season: "Guidning och försäkring ingår, och säsongen pågår 1 maj till 30 september. Våren för med sig honor med ungar, och vid midsommar går solen inte ner alls här, så du kan se och fotografera björnar genom hela den ljusa natten. Om inga björnar visar sig får du med björngarantin (Original Bear Guarantee) komma tillbaka en kväll till utan kostnad.",
      bookingPre: "Aktuella priser, datum och tillgänglighet finns på ",
      bookingLink: "Bear Kuusamos egen bokningssida",
      bookingPost: ".",
    },
    where: {
      title: "Var det ligger",
      pre: "Kuusamo ligger i nordöstra Finland, tätt intill gränsen till Lappland, bland fjällen och urskogarna kring Oulanka nationalpark. Det är den naturliga basen när du planerar din egen ",
      post: ". Flyg till Kuusamo, eller kör över från Ruka, så är du vid gömslena inom en timme.",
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
      title: "Skåda vilda björnar med Bear Kuusamo",
      blurb: "De äldsta björngömslena i Ruka–Kuusamo-regionen, vid Lapplands gräns. Kvälls- och natturer, 1 maj till 30 september.",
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
