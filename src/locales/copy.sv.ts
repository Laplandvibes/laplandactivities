import type { SectionCopy } from './types'
import uusi from './kalastus/sv'

const sv: SectionCopy = {
  nav: {
    home: 'Hem',
    destinations: 'Resmål',
    categories: 'Kategorier',
    about: 'Om oss',
    fishing: 'Fiske',
    bookCta: 'Utforska turer',
    bookCtaShort: 'Utforska turer',
    allDestinations: 'Alla resmål →',
    allCategories: 'Alla kategorier →',
  },
  hero: {
    h1: "Boka aktiviteter och turer i Lappland.",
    sledLine: "Kör släden själv.",
    eyebrowWinter: "Vinter i finska Lappland",
    leadWinter: "Huskyer, snöskotrar, norrsken och bastu. Turen arrangeras av ett lokalt företag.",
    eyebrow: 'Sommar i finska Lappland',
    lead: "Vandra, paddla och besök en rökbastu när solen inte går ner. Turen arrangeras av ett lokalt företag.",
    primaryCta: 'Utforska turer',
    secondaryCta: 'Välj resmål',
    stayNearby: 'Boende i närheten',
    stayNearbyDesc: 'Hotell och stugor',
    rentCar: 'Hyr bil',
    rentCarDesc: 'Från Rovaniemi flygplats',
    auroraTours: 'Norrskensturer',
    auroraToursDesc: 'Med buss, snöskoter eller till fots',
    allCategories: 'Alla kategorier',
    allCategoriesDesc: 'Nio teman',
    huskyReindeer: "Husky och ren",
    huskyReindeerDesc: "Åk släde eller besök en gård",
    snowmobileTours: "Skotersafarier",
    snowmobileToursDesc: "Guiden kör före",
    summerAdventures: "Sommaräventyr",
    summerAdventuresDesc: "Vandring, paddling och fiske",
    scrollAria: 'Skrolla till kategorier',


  },
  summerBand: {
    eyebrow: "Sommarens turer",
    h2: 'Vad man kan göra i Lappland på sommaren',
    lead: 'I juni och juli är det ljust hela natten. Du kan vandra, paddla och fiska. I september kommer höstfärgerna. Boka turer för juli i god tid.',
    bookCta: 'Utforska turer',
    browseCta: 'Läs sommarguiden',
    imageKicker: 'Sommar',
    imageH3: 'Se sommarens turer',
    highlights: [
      { title: 'Fjällvandring', body: 'Pallas-Yllästunturi, Karhunkierros och leden mellan Hetta och Pallas.' },
      { title: 'Paddling', body: 'På Enare träsk kan du paddla också på natten.' },
      { title: 'Laxfiske', body: 'I Torneälven i juni och juli. Du behöver tillstånd.' },
      { title: 'Turer på natten', body: 'Fotografera, promenera eller cykla när solen inte går ner.' },
    ],
    gygTitle: 'Populära turer just nu',
    gygEyebrow: 'Kan bokas direkt',
  },
  destPicks: {
    kicker: "Vi valde de här",
    h2: (n, place) => `${['', '', '', 'Tre', 'Fyra', 'Fem', 'Sex'][n] || n} kontrollerade utflykter i ${place}`,
    lede: (date) => `Den ${date} öppnade vi sidan för varje tur för att se att den fortfarande säljs. Pris och lediga tider finns på partnerns sida, så vi anger dem inte här.`,
    cta: "Se tillgänglighet",
    disclosure: "Vi får provision om du bokar via länken. Priset är detsamma för dig.",
  },
  hotelsStrip: {
    kicker: 'Var du kan bo',
    h2: "Boende i Lappland",
    lead: "Se glasigloer, stugor och hotell. Jämför priser för dina egna datum.",
    compareCta: 'Jämför hotell i Lappland',
    lodging: [
      { name: 'Glasigloer', blurb: 'Du ser himlen från sängen.' },
      { name: 'Stugor vid sjön', blurb: 'Många har egen bastu och brygga.' },
      { name: 'Intill backarna', blurb: 'Levi, Ylläs, Saariselkä, Pyhä och Ruka.' },
      { name: 'Hotell i stan', blurb: 'I Rovaniemi, Kemi och Ivalo.' },
      { name: 'Stugor med rökbastu', blurb: 'Bastun är mörk och het, och ångan är mjuk.' },
    ],
    comparePrices: 'Jämför priser',
  },
  bookingCta: {
    eyebrow: "Tjänster från olika företag",
    heading: "Boende och hyrbil i Lappland",
    blurb: "Du bokar stugan hos Lomarengas och bilen hos DiscoverCars. LaplandVibes arrangerar inga resor. Avtalet ingår du direkt med företaget.",
    activities: 'Aktiviteter',
    activitiesDesc: 'Huskyer, snöskotrar, norrsken och pimpelfiske. Du får bekräftelse direkt från GetYourGuide.',
    browseTours: 'Utforska turer',
    stayNearby: 'Boende i närheten',
    stayNearbyDesc: "Glasigloer, stugor och hotell.",
    compareHotels: "Jämför boenden",
    rentCar: 'Hyr bil',
    rentCarDesc: 'Från flygplatserna i Rovaniemi, Kittilä, Ivalo och Kemi. Vinterdäck ingår i priset.',
    findBestPrice: 'Jämför priser',
    disclaimer: 'Den här sidan har partnerlänkar. Vi får provision om du bokar via dem. Priset är detsamma för dig.',
  },
  newsletter: {
    eyebrow: 'Nyhetsbrevet från #LaplandVibes',
    h2: 'Få veta när du bör boka turerna',
    lead: 'Vi berättar när man kan se norrsken och vilka turer som fylls först. Vi skickar nyhetsbrevet när det finns något att berätta.',
    benefits: [
      { title: 'Norrsken', body: 'Vilka månader som är bra och hur man läser prognosen.' },
      { title: 'Vad som är öppet just nu', body: 'När hundspann, snöskotrar och bastur är i gång.' },
      { title: 'Nya turer', body: 'Vad som är nytt och när det går att boka.' },
    ],
    emailPlaceholder: 'Din e-postadress',
    subscribeBtn: 'Prenumerera',
    subscribingBtn: 'Prenumererar …',
    successTitle: 'Bekräfta nu din prenumeration.',
    successBody: 'Vi har skickat ett mejl till dig. Öppna det och klicka på länken.',
    alreadyTitle: 'Du prenumererar redan',
    alreadyBody: 'Du får nyhetsbrevet när det finns något att berätta.',
    footnote: 'Du kan avsluta prenumerationen när som helst.',
    errorFallback: 'Prenumerationen misslyckades. Försök igen.',
  },
  activityCard: {
    findBook: 'Se och boka',
    browseTours: 'Utforska turer',
    planVisit: 'Läs mer',
  },
  home: {
    metaTitle: "Resor och aktiviteter i Lappland",
    metaDescription: "Skotersafari, hundspann, norrskensturer och rökbastu i Rovaniemi, Levi, Ylläs, Saariselkä och sex orter till.",
    ogTitle: 'LaplandActivities · Noggrant utvalda arktiska upplevelser',
    categoriesKicker: 'Vad du kan göra',
    categoriesH2: 'Välj ditt äventyr',
    categoriesLead: "Välj ett tema så ser du turer och tips.",
    activitiesLabel: 'aktiviteter',
    viewAllCategories: 'Visa alla kategorier',
    gygTitle: 'Turer med bra omdömen',
    gygEyebrow: 'Bokningsbart nu',
    featuredKicker: 'Vi rekommenderar',
    featuredH2: 'Bästa upplevelserna',
    seeAllTours: 'Se alla turer',
    seasonsKicker: 'Årstider',
    seasonsH2: 'Fyra årstider av äventyr',
    seasonsLead: 'Under olika månader kan du göra olika saker.',
    seasons: [
      { name: 'Vinter', months: 'nov – mar', blurb: 'Mycket snö och mörka kvällar. Kör snöskoter och hundspann och spana efter norrsken.', temp: '−15 till −5 °C' },
      { name: 'Vår', months: 'apr – maj', blurb: 'Fortfarande snö, men ljusa dagar. Åk utför, åk längdskidor och se renkalvar i maj.', temp: '−5 till +5 °C' },
      { name: 'Sommar', months: 'jun – aug', blurb: 'Solen går inte ner. Vandra, paddla, fiska och cykla.', temp: '+10 till +25 °C' },
      { name: 'Höst', months: 'sep – okt', blurb: 'Höstfärger i september. Plocka bär och svamp och spana efter det första norrskenet.', temp: '+5 till −5 °C' },
    ],
    destinationsKicker: 'Vart ska du åka?',
    destinationsH2: 'Resmål',
    viewAll: 'Visa alla',
    activitiesShort: 'aktiviteter',
  },
  relatedSites: {
    kicker: 'Våra andra webbplatser',
    h2: 'Vad behöver du mer till resan?',
    lead: 'På de här webbplatserna hittar du boende och mer information.',
    links: [
      { pre: 'Om du vill köra hundspann kan du läsa vår', anchor: "guide till hundspannssafari", post: '. Den jämför gårdar och priser.' },
      { pre: 'Om du vill köra snöskoter kan du se', anchor: "rutterna och priserna för snöskotersafari", post: 'i Lappland.' },
      { pre: 'Om du vill åka utför kan du se', anchor: 'var du kan åka skidor i Lappland', post: '.' },
      { pre: 'Om du vill ut i naturen kan du läsa om', anchor: 'norrsken och nationalparker', post: '.' },
      { pre: 'Innan du åker på tur kan du se', anchor: 'var du ska bo i Lappland', post: '. Du kan välja mellan igloer, stugor och hotell.' },
    ],
  },
  faq: {
    kicker: 'Bra att veta',
    h2: 'Svar på dina frågor om aktiviteter i Lappland',
    lead: 'Här är resenärernas vanligaste frågor.',
    items: [
      {
        q: 'Vilka aktiviteter kan man göra i Lappland?',
        a: 'På vintern kan du åka hundspann och rensläde, köra snöskoter, åka utför, pimpla och spana efter norrsken. På sommaren kan du vandra, paddla, fiska och vaska guld. Basta och gå på museum kan du göra året runt.',
      },
      {
        q: 'När är det bäst att resa till Lappland?',
        a: 'Kom mellan november och mars om du vill ha snö och norrsken. Kom mellan juni och augusti om du vill vandra och paddla. I april finns det snö och mycket ljus. I september finns det höstfärger och norrsken.',
      },
      {
        q: 'Vad kostar aktiviteter i Lappland?',
        a: 'Det beror på turen och hur lång den är. En kort åktur med ren eller en busstur är billigast. En lång hundspanns- eller snöskotertur kostar mer, men i priset ingår ofta overall, stövlar och guide. Du ser priset innan du betalar.',
      },
      {
        q: 'Passar aktiviteterna i Lappland för små barn?',
        a: 'Många gör det. För de små passar en kort åktur med ren, ett besök på en hundgård, pulkabacken och jultomten. På en snöskotertur sitter barnen i en släde, och det finns en åldersgräns för föraren. En norrskenstur kan vara lång och kall. Kontrollera åldersgränsen innan du bokar.',
      },
      {
        q: 'Behöver man boka aktiviteter i Lappland i förväg?',
        a: 'Ja. Vid jul och nyår och i februari och mars blir hundspanns- och snöskoterturerna fullbokade. Andra tider hittar du ofta en plats några dagar i förväg.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Aktiviteter i Lappland efter typ',
    metaDescription: 'Utforska arktiska aktiviteter efter kategori. Äventyr, djurupplevelser, norrsken, vintersport, wellness, kultur, sommaräventyr och matupplevelser.',
    kicker: 'Vad du kan göra',
    h1: 'Aktiviteter i Lappland efter typ',
    lead: "Välj ett tema så ser du turer och tips.",
    activitiesLabel: 'aktiviteter',
    exploreAdventures: 'Se turerna',
    explore: 'Se',
    gygTitle: 'Utforska turer i Lappland',
    gygEyebrow: 'I alla kategorier',
  },
  categoryPage: {
    notFoundH1: 'Kategorin hittades inte',
    backCategories: '← Tillbaka till kategorier',
    allCategoriesNav: 'Alla kategorier',
    activitiesCount: (n) => `${n} aktiviteter`,
    comingSoon: 'Det här temat har inga turer ännu.',
    gygTitlePrefix: 'Populära turer,',
    gygEyebrow: 'Boka på GetYourGuide',
    browseOthers: 'Utforska andra kategorier',
    allCategoriesLink: 'Alla kategorier →',
  },
  destinationsIndex: {
    metaTitle: 'Resmål i Lappland och Kuusamo',
    metaDescription: 'Turer och aktiviteter ort för ort. Rovaniemi, Levi, Ylläs, Saariselkä, Enare, Ruka, Pyhä-Luosto, Kemijärvi, Posio och Torneå. Välj vart du ska resa.',
    kicker: 'Vart ska du åka?',
    h1: 'Resmål',
    lead: 'Välj en plats så ser du vad man kan göra där och hur man tar sig dit.',
    activitiesLabel: 'aktiviteter',
    explore: 'Se',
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
    mustDoKicker: 'Vi rekommenderar',
    mustDoH2: "Vårt val på orten",
    localKicker: 'Bra att veta',
    localH2: 'Insidertips',
    operatorsLabel: 'Företag som arrangerar turer',
    gygTitlePrefix: 'Bokningsbart i',
    gygTitleSuffix: 'turer',
    gygEyebrow: 'Bokningsbart nu',
    allActivitiesKicker: 'Alla aktiviteter',
    thingsToDoIn: 'Saker att göra i',
    moreSoon: 'Fler turer kommer i',
    sleepInPrefix: 'Sov i',
    sleepInBlurb: 'Glasigloer, stugor och hotell. Jämför priser på Sembo.',
    compareHotels: "Jämför boenden",
    driveYourself: 'Hyr bil',
    driveYourselfBlurb: 'Avstånden är långa, och med bil tar du dig fram enklast. Jämför biluthyrare på närmaste flygplats.',
    findBestPrice: 'Jämför priser',
    keepExploringKicker: 'Läs mer',
    otherDestinationsH2: 'Andra resmål',
    allDestinations: 'Alla resmål',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Åk till Jultomtens by på morgonen. Då är köerna kortare.', icon: '🎅' },
        { tip: 'Att korsa polcirkeln är gratis. Ett diplom kostar några euro på turistinformationen.', icon: '📜' },
      ],
      levi: [
        { tip: 'På Hullu Poro är det konserter och mycket folk på helgerna.', icon: '🍺' },
        { tip: 'Många backar är upplysta, så du kan åka utför också på kvällen.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Byarna är små, så himlen är mörk. Norrskenet syns bra.', icon: '✨' },
        { tip: 'Välj Äkäslompolo om du vill ha lugn och ro. Ylläsjärvi har mer kvällsliv.', icon: '🏔️' },
        { tip: 'Det finns ungefär 300 km skidspår. Mars är en bra tid att åka längdskidor, för dagen är lång.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Rökbastun i Kiilopää är öppen vissa tider. Kontrollera dem innan du ger dig av.', icon: '🧖' },
        { tip: 'I Tankavaara kan du vaska guld. Du får behålla allt du hittar.', icon: '🥇' },
        { tip: 'Ödestugorna i nationalparken är gratis. De går inte att boka.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Avsätt en halv dag för det samiska museet Siida.', icon: '🏛️' },
        { tip: 'Båtturer på Enare träsk finns bara från juni till september.', icon: '⛵' },
        { tip: 'Hjortronen mognar i slutet av juli. De växer längs leden till Pielpajärvi.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Boka björngömslet flera månader i förväg.', icon: '🐻' },
        { tip: 'Lilla Karhunkierros är 12 km lång. Du går den på en dag.', icon: '🥾' },
        { tip: 'I Ruka kan man åka utför redan i oktober.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Träden på Riisitunturi är täckta av tjock snö från januari till mars.', icon: '🌲' },
        { tip: 'Till isfallen i Korouoma går du ungefär 3 km.', icon: '🧊' },
        { tip: 'I Pentiks fabriksbutik får du porslin billigare.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Isbrytaren Sampo gör turer bara från december till april. Boka i god tid.', icon: '🚢' },
        { tip: 'På SnowCastle-området finns en snöpark på vintern. Snöhallen är öppen hela året.', icon: '❄️' },
        { tip: 'På Green Zone Golf spelar du i Finland och Sverige under samma runda.', icon: '⛳' },
        { tip: 'I Sverige är klockan en timme mindre än i Finland. Kontrollera butikernas öppettider.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'På vintern går ett snötåg till ametistgruvan. På sommaren går man dit till fots.', icon: '💎' },
        { tip: 'Trapporna i Isokuru är öppna bara på sommaren. På vintern går leden via Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä har större backar och fler restauranger. Luosto är lugnare.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Ett nattåg om dagen går ända till Kemijärvi.', icon: '🚂' },
        { tip: 'På gatorna står stora träskulpturer året runt.', icon: '🪵' },
        { tip: 'Till backarna i Pyhä är det 50 km.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Vem jag är och hur jag väljer turer i Lappland",
    metaDescription: "Jag heter Vesa Pesola och driver LaplandActivities. Här berättar jag hur Lapplandsturer hamnar på sajten, hur de bokas och när jag får provision.",
    eyebrow: "Om webbplatsen",
    h1: "Vem som ligger bakom LaplandActivities",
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
    "priceAged": "se priset på arrangörens sida",
    "priceRead": "Priset hämtat {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} per vuxen (13–99 år) för avgångar mellan {from} och {to}", "range": "{price} per vuxen (13–99 år) beroende på datum, för avgångar mellan {from} och {to}" },
      "ruk-husky": { "one": "{price} per person för avgångar mellan {from} och {to}", "range": "{price} per person beroende på datum, för avgångar mellan {from} och {to}" },
      "yll-snowmobile": { "one": "{base} när två åker på samma snöskoter. Att köra ensam kostar {extra} mer" },
      "yll-aurora-hunt": { "one": "Grundpris {base}" }
    },
    "source": "Läst på arrangörens egen sida {host} den {date}.",
    "bookingNote": "Knappen öppnar GetYourGuide. Där kan priset vara ett annat än på arrangörens sida.",
    "methodLink": "Så jämför vi",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 timmar totalt, varav cirka 2 timmar på snöskotern",
        "age": "Minst 6 år. Föraren måste vara minst 18 år och ha B-körkort. Barn under 15 år sitter i guidens släde. Den som har fyllt 15 år och är minst 140 cm lång får åka med på snöskotern. Den som är under 18 år måste ha en vuxen med sig.",
        "group": "Högst 8 gäster. Två personer på varje snöskoter",
        "notFor": [
          "Barn under 6 år",
          "Gravida och personer som har ont i ryggen eller nacken",
          "Att köra utan körkort med behörighet B eller om du är under 18 år",
          "Dig som vill vara säker på att få se norrsken. Arrangören lovar inte det",
          "Dig som inte vill betala för skador. Föraren betalar högst 950 € per snöskoter. Ett tilläggsskydd tar bort kostnaden"
        ]
      },
      "lev-husky-safari": {
        "duration": "Cirka 3 timmar. Transporten går från Levi centrum, Hissitie 11, och tillbaka dit",
        "age": "Minst 4 år. Från 13 år betalar man vuxenpris.",
        "group": null,
        "notFor": [
          "Barn under 4 år",
          "Dig som vill ha en egen släde till samma pris. Två personer delar en släde och byter plats. Att köra ensam kostar mer",
          "Dig som vill boka till samma dag. Boka senast kl. 18 dagen innan"
        ]
      },
      "ruk-husky": {
        "duration": "2 timmar, varav cirka 1 timme i släden",
        "age": "En vuxen kör spannet. Barn och ungdomar åker med som passagerare. Barnbiljetten gäller för 1–14 år",
        "group": "4–10 personer",
        "notFor": [
          "Den som inte orkar styra hundarna",
          "Barn och ungdomar som vill köra själva",
          "Dig som måste vara säker på att turen blir av. Om färre än 4 deltar ställs turen in och du får pengarna tillbaka",
          "Den som saknar vinterkläder. Kläder ingår inte i priset"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 timmar, varav cirka 4–5 timmars körning",
        "age": "Minst 13 år. Föraren måste vara minst 18 år och ha B-körkort. Den som är minst 140 cm lång betalar vuxenpris.",
        "group": "Minst 2 vuxna. Maxantal anges inte",
        "notFor": [
          "Barn under 13 år",
          "Gravida och personer med svag rygg eller svaga leder",
          "Att köra utan körkort med behörighet B eller om du är under 18 år",
          "Dig som inte vill betala för skador. Du betalar högst 990 € per snöskoter. Med en försäkring för 20 € betalar du högst 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 timmar, cirka 200 km med buss",
        "age": null,
        "group": null,
        "notFor": [
          "Dig som vill vara säker på att få se norrsken. Arrangören lovar inte det",
          "Små barn, eftersom man är ute länge och turen slutar sent. Föräldrarna avgör"
        ]
      }
    },
    "page": {
      "metaTitle": "Så jämför vi turer i Lappland, källor och datum",
      "metaDescription": "Varje uppgift om en kontrollerad tur kommer från arrangörens egen sida, med läsdatum. Vad ”anges inte” betyder, hur ordningen bestäms och hur vi tjänar pengar.",
      "breadcrumb": "Så jämför vi",
      "eyebrow": "Så gör vi",
      "h1": "Så jämför vi turer",
      "lead": "Bredvid varje siffra står det var och när vi läste den.",
      "sections": [
        {
          "q": "Var kommer uppgifterna ifrån?",
          "a": "Från arrangörens egen webbplats, lästa det datum som visas.",
          "body": [
            "Vi kontrollerar vem som arrangerar turen. På företagets egen sida läser vi pris, längd, åldersgräns och gruppstorlek.",
            "Adressen och datumet står bredvid siffrorna. Om en uppgift inte finns på företagets sida utelämnar vi den."
          ]
        },
        {
          "q": "Vad betyder ”anges inte”?",
          "a": "Arrangören anger det inte på sin egen sida.",
          "body": [
            "Då står det ”anges inte” på kortet. Vi gissar inte.",
            "Fråga företaget innan du bokar."
          ]
        },
        {
          "q": "Varför försvinner priset ibland?",
          "a": "Vi visar ett pris bara i sju dagar.",
          "body": [
            "Priserna ändras ofta. Efter en vecka tar vi bort siffran och hänvisar dig till företagets sida.",
            "Du betalar det pris du ser på GetYourGuide. Det kan vara ett annat än på företagets egen sida."
          ]
        },
        {
          "q": "Hur avgör vi vem en tur inte passar för?",
          "a": "Vi läser det i arrangörens villkor.",
          "body": [
            "I villkoren står åldersgränser, körkort, hälsa och gruppstorlek. Om arrangören bara ger ett råd skriver vi att det är ett råd.",
            "Vi lägger inte till egna gränser."
          ]
        },
        {
          "q": "Hur bestäms ordningen?",
          "a": "Först kommer turerna för den här säsongen. Provisionen påverkar inte ordningen.",
          "body": [
            "Redaktionen bestämmer i vilken ordning turerna visas.",
            "Ett betalt kort är märkt som partner. Det ligger alltid efter den första turen."
          ]
        },
        {
          "q": "Hur tjänar vi pengar?",
          "a": "Vi får provision när du bokar via vår länk.",
          "body": [
            "GetYourGuide betalar provisionen. Du betalar samma pris som alla andra.",
            "Provisionen ändrar varken siffrorna eller det vi skriver."
          ]
        }
      ],
      "correctionH2": "Är en uppgift om din tur fel?",
      "correctionA": "Säg till, så kontrollerar vi den mot din egen sida.",
      "correctionPre": "Skicka turens namn, den rätta uppgiften och en länk till din sida till ",
      "correctionPost": ". Vi kontrollerar uppgiften och rättar kortet.",
      "correctionForm": "Du kan också använda formuläret ”Hittat ett fel?” längst ned på sidan.",
      "checkedH2": "Turer med kontrollerade uppgifter",
      "checkedLead": "Siffrorna för de här turerna är lästa på arrangörens egen sida.",
      "backHome": "Tillbaka till startsidan"
    }
  },
  fishing: {
    uusi,
    chooser: { kicker: 'Välj hur du vill fiska', ice: 'Pimpelfiske', iceSub: 'Det kostar ingenting och du behöver inget tillstånd. Ta med isborr och ett kort spö.', rivers: 'Lax- och harrälvar', riversSub: 'Du behöver tillstånd. Sommaren 2026 fick man fiska lax i Torneälven, men inte i Teno.', norway: 'Hav och kungskrabba', norwaySub: 'På havet får du fiska på egen hand. Kungskrabba fångar man bara med guide.' },
    metaTitle: 'Fiske i Lappland och Norra ishavet',
    metaDescription: 'Pimpelfiske är gratis, laxälvar som Torneälven kräver tillstånd och kungskrabba fångas i Norge med guide. Regler, avgifter och officiella tillståndslänkar.',
    verifyBanner: 'Reglerna ändras varje år. Kontrollera villkoren för ditt eget tillstånd innan du fiskar. Källorna står bredvid texterna.',
    readMore: "Läs mer",
    hero: {
      eyebrow: 'Finska Lappland, Nordnorge',
      title: 'Fiske i Lappland och Norra ishavet',
      sub: 'Pimpla får man gratis och utan tillstånd. För laxälvarna behöver du tillstånd. Kungskrabba fångar man i Norge med guide. Här ser du älvarna, avgifterna och reglerna.',
      ctaBook: 'Boka en guidad pimpelfisketur',
      ctaRules: 'Tillstånd och regler →',
      trustLine: 'Uppgifterna kommer från eräluvat.fi och fiskeridir.no och från Finlands jord- och skogsbruksministerium. Kontrollera reglerna för din egen plats innan du ger dig av.',
    },
    eyebrows: {
      eco: 'Fiskbestånd',
      freshwater: 'Älvar och sjöar',
      legal: 'Tillstånd',
      liability: "Regler 2026",
      explore: 'Läs mer',
    },
    imageAlts: {
      river: 'En bred laxälv i Lappland i midnattssol',
      ice: 'Ett pimpelhål och en isborr på en frusen sjö i Lappland',
      kingCrab: 'Krabbtinor på en träbrygga vid en snöig fjord i Norge',
    },
    eco: {
      title: 'Fisken kommer först',
      lead: 'I en del älvar finns det för lite lax. Därför är fisket där förbjudet eller strängt begränsat.',
      stories: [
        {
          title: 'För lite lax i Teno',
          body: 'Teno var tidigare en av världens största laxälvar. Laxen minskade så mycket att Finland och Norge förbjöd laxfisket år 2021. Förbudet fortsatte sommaren 2026. Reglerna för sommaren 2027 är inte beslutade än. Sommaren 2026 fick man fiska harr och sik med tillstånd.',
        },
        {
          title: 'Puckellaxen hör inte hemma här',
          body: 'Puckellaxen är en fisk från Stilla havet. Den fördes till Ryssland på 1950-talet och stiger nu upp i Teno och Näätämö under udda år. I Finland är den en främmande art. Om du får en puckellax får du inte släppa tillbaka den. Rapportera fångsten.',
        },
        {
          title: 'Kungskrabban spred sig till Norge',
          body: 'Kungskrabban fördes till Barents hav från Stilla havet och spred sig till Norges kust. I öster begränsas fångsten med en kvot. I väster får den fångas fritt, så att den inte sprider sig mer.',
        },
        {
          title: 'Laxen är tillbaka i Torneälven',
          body: 'Torneälven rinner fritt utan dammar. Därför har laxbeståndet återhämtat sig. Sommaren 2026 fick varje fiskare behålla högst två laxar under hela säsongen.',
        },
      ],
    },
    firstThings: {
      title: 'Två saker att reda ut först',
      body1: 'Om du fiskar med drag, har fyllt 18 år och är född 1959 eller senare betalar du fiskevårdsavgiften. Åren 2026 och 2027 är den 47 € per år, 16 € per vecka eller 6 € per dag. Andra betalar den inte. Med avgiften får du fiska med drag och ett spö. För forsar, specialvatten och flera spön behöver du dessutom tillstånd.',
      body2: 'Meta och pimpla får du utan avgift och tillstånd. Det gäller inte forsar i laxälvar eller förbjudna platser. Minimimåtten är olika i södra och norra Lappland. Kontrollera din plats på kartan.',
      feeLink: 'Betala fiskevårdsavgiften, eräluvat.fi',
      mapLink: 'Se begränsningarna på kartan, kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Älvarna',
      lead: 'Här är sex platser. Siffrorna gäller sommaren 2026, och de bestäms på nytt varje år. Kontrollera dem via länken på kortet innan du fiskar.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Reglerna för 2027 kommer',
          body: 'Sommaren 2026 fick man fiska lax här när Teno var stängd för laxfiske. Älven går längs gränsen mellan Finland och Sverige. Bra platser finns i Pello, Kolari, Muonio och Enontekiö. Sommaren 2026 fick man fiska lax 8 juni–25 augusti, med strängare regler från den 16 augusti.',
          crNote: 'Släpp tillbaka all öring. När du har fått två laxar slutar du fiska lax.',
          officialLabel: 'Köp tillstånd, eräluvat.fi område 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Reglerna för 2027 kommer',
          body: 'Reglerna för sommaren 2027 är inte beslutade än. Sommaren 2026 var laxfisket förbjudet, men man fick flugfiska efter harr, sik och öring. Tillståndet kostade 20 € per dag. Köp det bara på tenonkalaluvat.fi.',
          crNote: 'Du får inte behålla lax eller röding. Om du får en lax av misstag släpper du den genast.',
          officialLabel: 'Köp tillstånd, tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Harr och öring',
          body: 'Älven rinner omkring 300 km från Enontekiö till Rovaniemi. Här får du harr och öring, men ingen lax. I forsarna får du inte meta eller pimpla utan tillstånd. Du behöver betala fiskevårdsavgiften och ha ett tillstånd från Metsähallitus.',
          crNote: 'Öringen är fredad 1 september–30 november. Harren är fredad 1 april–31 maj i älvens södra del, söder om 67:e breddgraden.',
          officialLabel: 'Köp tillstånd, eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Harr och öring, stängt på måndagar',
          body: 'Älven rinner ut i Enare träsk, och här vaskar man också guld. Sommaren 2026 fick man fiska mellan Toloskoski och Appisjokisuu 17 juni–31 augusti. På måndagar var fisket förbjudet.',
          crNote: 'Om en öring har fettfena och är under 50 cm släpper du tillbaka den. Öringen är fredad 1 september–30 november.',
          officialLabel: 'Köp tillstånd, eräluvat.fi område 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Lax och öring',
          body: 'En laxälv i södra Lappland. Per dag får du behålla en lax och sammanlagt högst tre laxfiskar. På sommaren är fisket förbjudet från måndag kl. 19 till tisdag kl. 19. På hösten är älven stängd 1 september–30 november.',
          crNote: 'Ta bara det du äter upp. Släpp tillbaka resten.',
          officialLabel: 'Läs reglerna, simojoki.com',
        },
        {
          name: 'Älvar i vildmarken',
          badge: 'Harr och öring',
          body: 'Lutto och Suomujoki ligger i området kring Urho Kekkonens nationalpark. Käkkälö och Pöyris ligger i övre delen av Ounasjoki. Du måste ta dig dit till fots. Du får bara fiska med fluga och med tillstånd från Metsähallitus. Kontrollera tillståndsområdet innan du ger dig av.',
          crNote: 'Det finns få fiskar, och de växer långsamt. Släpp tillbaka de flesta.',
          officialLabel: 'Köp tillstånd, eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Sjöarna',
      body: 'Enare träsk är Finlands tredje största sjö. Där får du harr, abborre och sik. En röding måste vara minst 45 cm. Sjön är stor och blåsig, så åk ut med guide. Enklare platser är Ounasjärvi och sjöarna i Levi. På alla de här sjöarna får du pimpla gratis.',
    },
    tornioBox: {
      title: 'Torneälvens lax, innan du kastar',
      facts: [
        { value: "8/6–25/8", label: "Laxfisket sommaren 2026, start kl. 19" },
        { value: "1", label: "lax per dag" },
        { value: "2", label: "laxar under hela sommaren" },
        { value: "50 cm", label: "minimimått för lax" },
      ],
      items: [
        { label: "Två laxar fångade", text: "Laxfisket är slut för det året." },
        { label: "Veckostopp", text: "Från söndag kl. 19 till måndag kl. 19." },
        { label: "16–25/8", text: "Använd bara fluga eller drag och en krok utan hullingar. Släpp genast tillbaka lax över 65 cm." },
        { label: "Öring", text: "Släpp tillbaka all öring, levande eller död." },
        { label: "Harr", text: "Minst 35 cm i hela älven. Fredad 1 april–31 maj." },
        { label: "Från båt", text: "Högst fyra spön. Huggkrok är förbjuden." },
        { label: "Fångstrapport", text: "Lämna rapporten inom 14 dagar. Ta också med de fiskar du har släppt tillbaka." },
        { label: "Tillstånd", text: "Du behöver tillstånd för område 2502 och måste betala fiskevårdsavgiften." },
      ],
      verifyLine: 'De här reglerna togs fram för sommaren 2026 och gäller till och med den 31 maj 2027. Reglerna för sommaren 2027 bestäms på våren. Kontrollera dem på eräluvat.fi före resan.',
      ctaStay: 'Se boenden i Pello',
    },
    iceFishing: {
      title: 'Pimpelfiske, det enklaste sättet att börja',
      body: 'Pimpelfiske är enkelt. Du behöver ett kort spö och betalar ingenting. Det passar alla åldrar. I forsar och på förbjudna områden får du inte pimpla. Om du använder flera spön eller nät behöver du tillstånd. I Enare träsk, Ounasjärvi och sjöarna i Levi får du abborre, sik och harr.',
      safetyTitle: 'Är isen säker',
      safetyBody: 'Isen är svag vid älvmynningar, nära forsar och på vattenmagasin. Mät isens tjocklek innan du går ut. På en stor sjö ska du ha en guide med dig. Gå inte ut på isen ensam.',
      cta: 'Boka en guidad pimpelfisketur',
    },
    licenses: {
      title: 'Licenser och tillstånd',
      fee: 'Åren 2026 och 2027 är fiskevårdsavgiften 47 € per år, 16 € per vecka eller 6 € per dag. Den betalas av alla som har fyllt 18 år och fiskar med drag. Du som är född 1958 eller tidigare betalar inte. Ha kvittot med dig.',
      freeRights: 'Mete, pimpelfiske och fiske med strömmingshäckla är gratis för alla. I forsar och på förbjudna platser får du inte fiska så utan tillstånd.',
      waterPermits: 'Med fiskevårdsavgiften får du fiska med drag och ett spö. För forsar, specialvatten och flera spön behöver du ett eget tillstånd. Tillstånd för statens vatten finns på eräluvat.fi. På andra platser säljer det lokala delägarlaget tillstånd. Teno och Torneälven har egna tillstånd.',
      sizesTitle: 'Hur stor fisken måste vara',
      sizes: [
        'Lax 60 cm, i norra Bottenviken 50 cm. Fredad i älvarna 1 september–30 november.',
        'Öring med fettfena 50 cm norr om 67:e breddgraden och 60 cm söder om den. Helt fredad till havs.',
        'Harr 30 cm norr om 67:e breddgraden och 35 cm söder om den. I söder fredad 1 april–31 maj.',
        'Gös 42 cm. Gädda och abborre har inget minimimått.',
        'Röding 45 cm i Enare träsk. Sik har inget minimimått.',
        'Livskraftscentralen (elinvoimakeskus) kan sätta en strängare gräns för en älv eller sjö. Då gäller den.',
      ],
      alwaysCheck: 'Se alla begränsningar och livskraftscentralernas beslut på kartan på kalastusrajoitus.fi.',
    },
    teno: {
      title: 'Teno, i detalj',
      body: 'Teno är gränsen mellan Finland och Norge. Laxfisket har varit förbjudet sedan 2021, och frågan avgörs varje år. Något beslut för sommaren 2027 finns inte än. Kontrollera tenonkalatalousalue.fi före resan.',
      whatYouCan: 'Sommaren 2026 fick man flugfiska efter harr, sik och öring 10 juni–10 augusti och på särskilt utmärkta områden till den 20 augusti. Tillståndet kostade 20 € per dag för vuxna och 10 € per dag för den som var under 18 år. Dessutom måste man betala fiskevårdsavgiften.',
      warnThirdParty: 'Köp tillståndet bara på tenonkalaluvat.fi. Ett tillstånd från någon annan sida gäller inte.',
    },
    norway: {
      title: 'Havsfiske och kungskrabba i Norge',
      seaBody: 'I Norge får du fiska gratis på havet med spö eller handlina. Du får inte använda nät eller tinor. Fångsten får inte säljas. En torsk måste vara minst 44 cm på öppet hav och 55 cm nära kusten. En hälleflundra måste vara minst 84 cm, och en hälleflundra över 2 meter måste släppas tillbaka. Håll 100 meters avstånd till fiskodlingar och använd räddningsväst.',
      exportTitle: 'Får man ta hem fisken',
      exportBody: 'Du får äta fisken i Norge. Du får ta hem den bara om du fiskade med ett registrerat företag. Gränsen är 10 kg två gånger per år. En troféfisk får inte tas med utöver gränsen. Företaget ger dig ett dokument att visa vid gränsen. Den som fiskar måste vara minst 12 år.',
      crabTitle: 'Kungskrabba bara med guide',
      crabBody: 'Turister får inte fånga kungskrabba på egen hand. Boka en tur hos ett företag som har tillstånd. Sådana finns i Kirkenes och Varanger. Guiden berättar hur stora krabbor man får ta.',
      cta: 'Se kungskrabbsturer',
      ribLabel: 'Båttur på sommaren',
      carNote: 'Om du kör till Norge med hyrbil måste du be uthyraren om tillåtelse i förväg. Du kan behöva betala för det.',
    },
    gettingThere: {
      title: 'Ta sig dit och hyra bil',
      body: 'Du behöver bil, för älvarna ligger långt från flygplatserna. Flyg till Rovaniemi om du ska till Torneälven. Flyg till Kittilä om du ska till Kolari eller Muonio. Från Ivalo kör du till Enare, Utsjoki och Kirkenes. Berätta för biluthyraren om du kör till Norge.',
      cta: 'Hyr bil i Rovaniemi',
    },
    gear: {
      title: 'Vad du ska packa',
      body: 'På sommaren behöver du myggmedel och vadarbyxor, för vattnet är kallt hela sommaren. På vintern behöver du varma kläder, isborr och något att sitta på. För pimpelfiske räcker ett kort spö, några pimpeldrag och en termos.',
    },
    season: {
      title: 'Säsongen i korthet',
      rows: [
        { period: 'jan–apr', what: 'Bästa tiden för pimpelfiske.' },
        { period: 'apr–maj', what: 'Harren är fredad i södra Lappland 1 april–31 maj.' },
        { period: 'juni', what: 'Älvarna öppnar. År 2026 började laxfisket i Torneälven den 8 juni. Teno förblev stängd för laxfiske.' },
        { period: 'juli–mitten av aug', what: 'Bästa tiden för lax i Torneälven och Simojoki.' },
        { period: '16–25 aug', what: 'I Torneälven bara fluga eller drag och en krok utan hullingar. Lax över 65 cm måste släppas tillbaka.' },
        { period: '1 sep–30 nov', what: 'Öring och lax är fredade i älvarna.' },
        { period: 'Källor', what: 'Datumen gäller sommaren 2026 och kommer från eräluvat.fi, valtioneuvosto.fi och simojoki.com.' },
      ],
    },
    faq: {
      title: 'Vanliga frågor om fiske i Lappland',
      items: [
        {
          q: 'Behöver jag tillstånd för pimpelfiske?',
          a: 'Nej, inte om du pimplar med ett spö på en vanlig sjö. I forsar och på förbjudna områden får du inte pimpla. För nät och flera spön behöver du tillstånd.',
        },
        {
          q: 'Kan jag fiska lax i Teno 2027?',
          a: 'Det är inte beslutat än. Sommaren 2026 var laxfisket förbjudet, och det beslutet fattade Finland och Norge på våren. Kontrollera reglerna för 2027 på tenonkalatalousalue.fi före resan.',
        },
        {
          q: 'Hur många laxar får jag behålla i Torneälven?',
          a: 'Sommaren 2026 fick du behålla en lax per dag och två under hela sommaren. Laxen måste vara minst 50 cm. Kontrollera reglerna för 2027 på eräluvat.fi.',
        },
        {
          q: 'Kan jag ta med min fångst hem från Norge?',
          a: 'Ja, om du fiskade med ett registrerat företag. Gränsen är 10 kg två gånger per år. Havsfisk som du har fångat på egen hand får du inte ta med över gränsen.',
        },
        {
          q: 'Kan jag fånga kungskrabba själv?',
          a: 'Nej. Boka en tur hos ett företag som har tillstånd. Sådana finns i Kirkenes och Varanger.',
        },
        {
          q: 'Vem betalar fiskevårdsavgiften?',
          a: 'Alla som har fyllt 18 år och fiskar med drag. Åren 2026 och 2027 är avgiften 47 € per år, 16 € per vecka eller 6 € per dag. Du som är född 1958 eller tidigare betalar inte.',
        },
        {
          q: 'Var kan jag fiska lax i Lappland?',
          a: 'I Torneälven och Simojoki. Sommaren 2026 fick man fiska lax i Torneälven 8 juni–25 augusti, med strängare regler från den 16 augusti. Teno var då stängd för laxfiske. Kontrollera de nya reglerna före resan.',
        },
        {
          q: 'Varför är minimimåttet olika på olika platser?',
          a: 'I norr växer fiskarna långsammare. En harr måste vara minst 30 cm norr om 67:e breddgraden och minst 35 cm söder om den. En öring med fettfena måste vara minst 50 cm i norr.',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Alla fisketurer',
        blurb: 'Turer för pimpelfiske, lax och kungskrabba.',
      },
      {
        title: 'Älvar och sjöar i Lappland',
        blurb: 'Läs om naturen på LaplandNature.',
      },
      {
        title: 'Nordnorge',
        blurb: 'Så tar du dig till Kirkenes.',
      },
    ],
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, etisk björnskådning vid Lapplands gräns",
    metaDescription: "Bear Kuusamo tar dig till gömslen för att se vilda brunbjörnar i gränsskogarna öster om Kuusamo, vid Lapplands gräns.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Kommersiellt samarbete: Bear Kuusamo",
    anchorWatching: "björnskådning i Finland",
    anchorTour: "björntur i Finland",
    hero: {
      eyebrow: "Vilda djur, vid Lapplands gräns",
      title: "Bear Kuusamo, björnskådning i Finland vid Lapplands gräns",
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
    metaDescription: 'Så behandlar LaPeso Oy (LaplandActivities) personuppgifter, från nyhetsbrevsanmälningar och analys till affiliatecookies. Följer GDPR och ePrivacy.',
  },
  terms: {
    metaTitle: 'Användarvillkor',
    metaDescription: 'Användarvillkor för laplandactivities.fi. Innehåll och licenser, information om affiliatelänkar, ansvar och redaktionella principer.',
  },
  cookie: {
    metaTitle: 'Cookiepolicy',
    metaDescription: 'Vilka cookies laplandactivities.fi använder, varför de används och hur du ändrar ditt samtycke. LaPeso Oys cookieinformation enligt GDPR och ePrivacy.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Sidan hittades inte',
    body: 'Adressen är fel eller så har sidan tagits bort. Sök turer på startsidan.',
    backCta: 'Tillbaka till startsidan',
  },
};

// ---------- SWEDISH ----------

export default sv
