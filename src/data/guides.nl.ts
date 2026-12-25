// Nederlandstalige seizoens- en planningsgids voor bestemmings- en categoriepagina's.
// In het Nederlands geschreven, niet machinaal vertaald. Feiten komen uit
// src/data/destinations.ts, categories.ts en activities.ts — geen verzonnen
// prijzen, bezoekersaantallen of temperaturen. Aanspreekvorm: u, zoals in copy.nl.ts.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi per seizoen',
      seasonWinter: "Van november tot en met maart kunt u sneeuwscooter rijden, een sledetocht maken met husky’s of rendieren, ijsvissen en op zoek gaan naar het noorderlicht. In december zijn de dagen heel kort, dus het is lang donker. Kerst en oud en nieuw zijn de drukste weken van het jaar.",
      seasonSummer: "In de zomer is het de hele nacht licht. Op de huskyfarms kunt u honden en puppy’s ontmoeten. Arktikum is het hele jaar open. SantaPark is in de zomer open van begin juli tot half augustus. In september zijn er herfstkleuren en kunt u het noorderlicht weer zien.",
      planTitle: 'Een reis naar Rovaniemi plannen',
      planGetting: "De vlucht vanaf Helsinki duurt ruim een uur. De nachttrein komt in de ochtend aan. Veel husky- en rendierbedrijven liggen op ongeveer 20 minuten rijden en halen u op bij uw hotel. U hebt dus niet per se een auto nodig.",
      planStay: "Twee of drie nachten is genoeg. U hebt dan tijd voor het Kerstmandorp, één lange tocht en een avond op zoek naar het noorderlicht. Boek tochten in december, februari en maart op tijd. De poolcirkel oversteken is gratis. Een certificaat ervan kost een paar euro.",
    },
    levi: {
      seasonsTitle: 'Levi per seizoen',
      seasonWinter: "Levi heeft 44 pistes en 26 liften, waarvan twee gondels. In november vindt hier de wereldbeker slalom plaats. U kunt ook met husky’s of een sneeuwscooter op pad, een rendierboerderij bezoeken en op zoek gaan naar het noorderlicht.",
      seasonSummer: "In de zomer brengt de gondel fietsers en wandelaars het fjäll op. U kunt midden in de nacht golfen, want de zon gaat niet onder. De loipes van de winter zijn in de zomer wandel- en hardlooproutes.",
      planTitle: 'Een reis naar Levi plannen',
      planGetting: 'Van luchthaven Kittilä is het ongeveer 15 minuten naar Levi. In het dorp kunt u overal te voet komen. Een auto hebt u alleen nodig als u bijvoorbeeld naar Ylläs wilt.',
      planStay: "Boek drie tot vijf nachten als u wilt skiën en ook een tocht wilt maken. Kamers naast de piste en huskytochten zijn het eerst vol met Kerst en in de skivakanties van maart. Een skipas en ski’s regelt u makkelijk ter plaatse.",
    },
    yllas: {
      seasonsTitle: 'Ylläs per seizoen',
      seasonWinter: "Ylläs heeft 63 pistes, en de langste is drie kilometer lang. Er is ongeveer 300 kilometer aan loipes. De dorpen zijn klein, dus de hemel is donker en het noorderlicht is goed te zien.",
      seasonSummer: "In de zomer kunt u wandelen in Nationaal Park Pallas-Yllästunturi. De routes lopen over het fjäll, door het bos en via vlonderpaden over het veen. In de nazomer vindt u in het bos bessen en paddenstoelen, en in september zijn er herfstkleuren.",
      planTitle: 'Een reis naar Ylläs plannen',
      planGetting: "Van luchthaven Kittilä is het ongeveer 35 minuten naar Ylläsjärvi en 50 minuten naar Äkäslompolo. De dorpen liggen aan verschillende kanten van het fjäll, dus kies een dorp voordat u boekt. Äkäslompolo is rustiger. Met een auto komt u makkelijker rond.",
      planStay: 'Kies Ylläs als u rust, een donkere hemel en lange loipes wilt. Boek minstens drie nachten. In maart ligt er veel sneeuw en zijn de dagen licht.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä per seizoen',
      seasonWinter: "Van september tot en met april kunt u het noorderlicht zien. Midden in de winter zijn de dagen kort. U kunt met een sneeuwscooter door de wildernis rijden, skiën en naar de rooksauna van Kiilopää gaan. Naast de sauna is een wak.",
      seasonSummer: 'Nationaal Park Urho Kekkonen begint aan de rand van het dorp. De routes en de wildernishutten zijn gratis. In Tankavaara kunt u goud wassen en mag u houden wat u vindt. Vanuit Kirkenes in Noorwegen kunt u mee om koningskrab te vangen.',
      planTitle: 'Een reis naar Saariselkä plannen',
      planGetting: "Vlieg naar Ivalo. Vandaar is het 25 kilometer. In het dorp kunt u overal te voet komen. Voor Tankavaara en Kiilopää hebt u een auto nodig of een tour met vervoer. Naar Inari kunt u een dagtocht maken.",
      planStay: 'In drie nachten hebt u tijd voor een lange wandeling of een sneeuwscootertocht, het noorderlicht en de rooksauna. Trek voor een koningskrabtocht een hele dag uit. Een wildernishut kunt u niet reserveren. Wie het eerst komt, heeft een plek.',
    },
    inari: {
      seasonsTitle: 'Inari per seizoen',
      seasonWinter: "In de winter is het stil en donker, dus het noorderlicht is goed te zien. Voor het Samische museum Siida hebt u een halve dag nodig. U kunt op bezoek gaan bij een familie die rendieren houdt en meer horen over hun werk.",
      seasonSummer: "In de zomer kunt u met een boot het Inarimeer op en Ukonsaari zien, een heilige plek van de Sami. U kunt ook ’s nachts kanoën, want de zon gaat niet onder. Naar de wilderniskerk van Pielpajärvi loopt u door oud bos. Kruipbramen zijn eind juli rijp.",
      planTitle: 'Een reis naar Inari plannen',
      planGetting: 'Van luchthaven Ivalo is het ongeveer 45 minuten. In het dorp kunt u lopen, maar veel plekken liggen verder weg aan het meer. Een auto is handig. Veel reizigers gaan tijdens dezelfde reis ook naar Saariselkä.',
      planStay: 'Trek voor Siida minstens een halve dag uit. Van oktober tot en met mei is het museum op zondag gesloten. Boottochten zijn er alleen van juni tot en met september. Inari past bij u als u de Samische cultuur wilt leren kennen en rust zoekt. Een skigebied is hier niet.',
    },
    ruka: {
      seasonsTitle: 'Ruka per seizoen',
      seasonWinter: 'In Ruka kunt u meestal van oktober tot en met mei skiën, want sneeuw wordt hier de hele zomer bewaard. Er zijn 41 pistes en 22 liften, en het dorp ligt naast de pistes. U kunt ook met een sneeuwscooter of met husky’s op pad. In Korouoma worden bevroren watervallen beklommen.',
      seasonSummer: 'In de zomer kunt u beren kijken vanuit een hut en raften op de Kitkajoki. De Karhunkierros is een wandelroute van 81 kilometer in Nationaal Park Oulanka. Op de pistes kunt u mountainbiken.',
      planTitle: 'Een reis naar Ruka plannen',
      planGetting: 'Van luchthaven Kuusamo naar Ruka is het 27 kilometer, ongeveer een half uur met de auto. Ruka ligt in Kuusamo, net ten zuiden van de grens van Lapland. Huur een auto als u naar Oulanka, Korouoma of de berenkijkhutten wilt.',
      planStay: 'Gaat u skiën, verblijf dan naast de piste. Dan hebt u geen auto nodig. Boek een berenkijkhut maanden van tevoren. De Karhunkierros heeft ook een route van 12 kilometer, die u in één dag loopt.',
    },
    posio: {
      seasonsTitle: 'Posio per seizoen',
      seasonWinter: 'Van januari tot en met maart zijn de bomen op de Riisitunturi bedekt met een dikke laag sneeuw. In de kloof van Korouoma hangen bevroren watervallen, waarvan de hoogste ongeveer 40 meter zijn. Beide plekken bezoekt u te voet in een dag. Vertrek in de ochtend, want de dagen zijn kort.',
      seasonSummer: 'In de zomer kunt u in Korouoma wandelen en de Riisitunturi op lopen om de meren te zien. Bij regen kunt u naar de galerie en de fabriekswinkel van Pentik.',
      planTitle: 'Een reis naar Posio plannen',
      planGetting: 'U hebt een auto nodig. Vanaf Rovaniemi is het ongeveer twee uur en vanaf Ruka ongeveer een uur. Vanuit beide plaatsen kunt u een dagtocht maken.',
      planStay: "Eén dag is genoeg voor het nationale park of de kloof en de winkel van Pentik. Neem eten en water mee, want er zijn weinig cafés. De besneeuwde bomen ziet u het best van januari tot en met maart.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda en Kemi per seizoen',
      seasonWinter: 'In Kemi kunt u aan boord van de ijsbreker Sampo. In zee kunt u in een overlevingspak drijven als u minstens 140 cm lang bent. Op het terrein van het SnowCastle is een sneeuwhal die het hele jaar open is, en in de winter een sneeuwpark. Het sneeuwkasteel zelf wordt niet meer gebouwd.',
      seasonSummer: "Bij Kukkolankoski ziet u hoe marene met een schepnet met een lange steel uit het water wordt gehaald. In de rivier de Tornio wordt op zalm gevist. Bij Green Zone Golf speelt u tijdens één ronde in Finland en in Zweden.",
      planTitle: 'Een reis naar Tornio plannen',
      planGetting: "Van luchthaven Kemi-Tornio is het ongeveer 10 minuten naar Kemi en ongeveer 25 minuten naar Tornio. Vanuit Tornio loopt u de grens over naar Haparanda in Zweden.",
      planStay: 'Eén of twee nachten is genoeg. In de winter hebt u tijd voor de ijsbreker en het sneeuwpark. In de zomer kunt u naar de rivier en golf spelen. De IKEA in Haparanda ligt vlak bij de grens.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto per seizoen',
      seasonWinter: 'Pyhä heeft steile pistes en flauwe hellingen voor kinderen. Vanuit Luosto brengt een sneeuwtrein u naar de amethistmijn Lampivaara. Tussen de dorpen ligt een nationaal park waar u kunt langlaufen.',
      seasonSummer: "In de zomer kunt u naar de kloof Isokuru lopen, die ongeveer 220 meter diep is. De route heeft vlonderpaden en trappen. In de amethistmijn mag u zelf graven en één steen houden.",
      planTitle: 'Een reis naar Pyhä-Luosto plannen',
      planGetting: "Van luchthaven Rovaniemi is het ongeveer 1,5 uur. Pyhä en Luosto zijn twee aparte dorpen, met ongeveer een halfuur rijden ertussen. Kies een dorp voordat u boekt.",
      planStay: 'Kies Pyhä als u wilt skiën. Kies Luosto als u wilt wandelen en amethisten wilt opgraven. Twee of drie nachten is genoeg. Vanuit beide dorpen lopen gemarkeerde routes het nationale park in.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi per seizoen',
      seasonWinter: 'U kunt vlak bij het centrum ijsvissen op het meer en zelf een huskyslee besturen. In het Kerstmandorpje ontmoet u de Kerstman. De pistes van Suomu liggen op ongeveer 40 minuten rijden.',
      seasonSummer: "In de straten staan grote houten beelden. Ze worden sinds 1985 gemaakt tijdens de internationale houtsnijweek. Op het meer kunt u varen en vissen.",
      planTitle: 'Een reis naar Kemijärvi plannen',
      planGetting: "Eén nachttrein per dag rijdt van Helsinki helemaal door naar Kemijärvi. Vanaf Rovaniemi is het ongeveer een uur met de auto. Naar Pyhä is het 50 kilometer.",
      planStay: 'Kemijärvi past bij u als u met de trein komt en rust zoekt. Pyhä en Suomu liggen op korte rijafstand. Eén of twee nachten is genoeg.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Wat arctisch avontuur hier betekent',
      covers: "U kunt een sneeuwscootertocht maken van een paar uur tot een hele dag. U kunt ijskarten op een bevroren meer, een bevroren waterval beklimmen in Korouoma of slapen in een sneeuwhotel. In Kemi kunt u aan boord van een ijsbreker. In de zomer kunt u raften op de Kitkajoki.",
      whenToGo: 'De meeste tochten zijn er van november tot en met maart, als er genoeg sneeuw en ijs ligt. Raften kan van het voorjaar tot in de herfst. Sneeuwhotels zijn alleen in de winter open.',
      chooseTitle: 'De juiste avontuurtocht kiezen',
      choosing: 'Kies eerst de lengte. Een korte tocht is geschikt als u nog nooit een sneeuwscooter hebt bestuurd. Op een lange tocht komt u verder. De bestuurder van de sneeuwscooter heeft een rijbewijs nodig. Kinderen zitten vaak in de slee van de gids. Bij ijsklimmen gaat er een gids mee en is de uitrusting bij de prijs inbegrepen, maar u hebt een goede conditie nodig.',
      bring: "U krijgt een thermopak, laarzen, handschoenen en een helm. Draag daaronder onderkleding van wol of technische stof en een warme trui. Neem een dunne muts mee die onder de helm past. Vergeet uw rijbewijs niet als u zelf rijdt. Houd uw telefoon in een binnenzak, want in de kou is de accu snel leeg.",
    },
    animals: {
      coversTitle: 'De dieren van het Noordpoolgebied ontmoeten',
      covers: 'U kunt met husky’s op pad, een huskyfarm of een rendierboerderij bezoeken of in Kuusamo beren kijken vanuit een hut. In dierenpark Ranua ziet u ijsberen, lynxen en veelvraten. In Inari kunt u op bezoek gaan bij een Samische familie die rendieren houdt.',
      whenToGo: "Sledetochten zijn er van november tot en met april, als er sneeuw ligt. Huskyfarms zijn ook in de zomer open. Beren kijken kan van het voorjaar tot het begin van de herfst.",
      chooseTitle: 'De juiste dierenbeleving kiezen',
      choosing: 'Bepaal eerst of u zelf wilt sturen of wilt meerijden. Als u zelf stuurt, deelt u de slee meestal met z’n tweeën en wisselt u onderweg van plaats. Een korte rit en een bezoek aan een boerderij zijn geschikt voor kleine kinderen. Een rit met rendieren gaat langzaam en rustig.',
      bring: 'Voor een sledetocht krijgt u een thermopak. Neem handschoenen mee waarmee u een camera kunt bedienen. In een berenkijkhut zit u urenlang stil, dus kleed u warm aan. Flitsen is verboden.',
    },
    'northern-lights': {
      coversTitle: 'Hoe noorderlichtjacht in Lapland werkt',
      covers: "De gids bekijkt de voorspelling en brengt u naar een plek met een heldere hemel. U kunt met de bus, met een sneeuwscooter of op sneeuwschoenen gaan. Op een fototocht helpt de gids u met de camera.",
      whenToGo: "Van september tot en met april kunt u het noorderlicht zien. De hemel moet donker en helder zijn. Op één avond is het niet altijd te zien, dus trek er twee of drie avonden voor uit.",
      chooseTitle: 'De juiste noorderlichttocht kiezen',
      choosing: "Kies een bus als het weer onzeker is. Met een bus kan de gids ver rijden om een heldere hemel te vinden. Kies een fototocht als u goede foto’s wilt. Op sneeuwschoenen of met een sneeuwscooter komt u op een stille plek, maar niet zo ver weg.",
      bring: "U staat lang buiten, dus trek meer aan dan overdag. Vraag of u een thermopak krijgt. Neem wollen sokken, warme handschoenen en een reserveaccu mee. Voor een camera hebt u een statief nodig. Gebruik geen felle lamp, want die stoort anderen.",
    },
    'winter-sports': {
      coversTitle: 'Skiën en sneeuwsport in Lapland',
      covers: "U kunt skiën in Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto en Suomu en op de Ounasvaara in Rovaniemi. U kunt ook langlaufen, sneeuwschoenwandelen en fatbiken.",
      whenToGo: 'Ruka en Levi openen meestal al in oktober pistes. In de meeste gebieden kunt u skiën van november of december tot en met april. In maart en april ligt er veel sneeuw en zijn de dagen licht.',
      chooseTitle: 'Het juiste skigebied kiezen',
      choosing: 'Levi ligt op een kwartier van de luchthaven en heeft het meeste uitgaansleven. Ylläs heeft lange pistes en veel loipes. In Ruka verblijft u naast de pistes. Pyhä is geschikt voor gezinnen. De Ounasvaara bereikt u vanuit het centrum van Rovaniemi, en in Suomu is het rustig.',
      bring: "Ski’s en een snowboard kunt u in elk skigebied huren. Neem een skibril en gezichtsbescherming mee, want op het fjäll waait het. Kijk voor vertrek hoe de loipes erbij liggen.",
    },
    wellness: {
      coversTitle: 'Sauna en arctische wellness',
      covers: 'De rooksauna van Kiilopää wordt urenlang gestookt, en de stoom is zacht. Na de sauna kunt u het wak in. Bij ijsdrijven krijgt u een overlevingspak en drijft u droog tussen het ijs.',
      whenToGo: "Naar de sauna kunt u het hele jaar. Het wak en het ijsdrijven zijn er in de winter. De rooksauna is alleen op bepaalde tijden open, dus controleer die voor vertrek.",
      chooseTitle: 'De juiste saunabeleving kiezen',
      choosing: 'Kies de rooksauna als u de oude manier van saunabaden wilt proberen. U hoeft het wak niet in. Kies ijsdrijven als u wel het ijskoude water in wilt, maar niet nat wilt worden.',
      bring: 'Neem badkleding en een handdoek mee. Vaak kunt u die ook huren. Vraag of er in de sauna badkleding wordt gedragen. Plan genoeg tijd in om rustig af te koelen.',
    },
    culture: {
      coversTitle: 'Samisch erfgoed, de Kerstman en het arctische verhaal',
      covers: "In Inari kunt u naar het Samische museum Siida en in Levi naar Samiland. In Rovaniemi vindt u het Kerstmandorp, SantaPark en Arktikum. In de winter kunt u een sneeuwdorp bezoeken.",
      whenToGo: 'De musea zijn het hele jaar open, maar Siida is van oktober tot en met mei op zondag gesloten. SantaPark is open tot en met 23 januari 2027 en opnieuw van 2 juli tot en met 14 augustus 2027. De sneeuwdorpen zijn open van december tot en met april. In Tankavaara kunt u goud wassen, en de amethistmijn Lampivaara kunt u in de zomer en in de winter bezoeken.',
      chooseTitle: 'Het juiste cultuurbezoek kiezen',
      choosing: 'Wilt u meer leren over de Sami, ga dan in Inari naar Siida en naar een familie die rendieren houdt. Met kinderen gaat u naar het Kerstmandorp of SantaPark. Arktikum vertelt over het noorderlicht en het leven in het noorden.',
      bring: 'Trek voor Siida minstens een halve dag uit. In een sneeuwdorp vriest het ook binnen, dus houd uw buitenkleding aan. In Tankavaara mag u het goud houden dat u vindt. In Lampivaara mag u één amethist houden.',
    },
    summer: {
      coversTitle: 'Lapland in de lichte maanden',
      covers: 'U kunt in nationale parken wandelen, van korte routes tot de Karhunkierros van 81 kilometer. U kunt ’s nachts kanoën op het Inarimeer, mountainbiken in Levi en golfen als de zon niet ondergaat.',
      whenToGo: 'De zomer loopt van juni tot en met augustus. Met midzomer gaat de zon niet onder. Kruipbramen zijn eind juli rijp. In september zijn er herfstkleuren en weinig muggen, en kunt u het noorderlicht weer zien.',
      chooseTitle: 'De juiste zomerreis kiezen',
      choosing: 'Voor een dagwandeling kunt u zonder vergunning vanuit het dorp vertrekken. Voor een lange trektocht hebt u een kaart en een plan nodig. Wildernishutten zijn gratis, maar u kunt ze niet reserveren. Neem voor het raften en voor uw eerste kanotocht liefst een gids.',
      bring: 'In juli zijn er de meeste muggen. Neem muggenspray en een hoofdnet mee. Neem ook een slaapmasker mee, want ’s nachts is het licht. Uw schoenen moeten waterdicht zijn, want vlonderpaden kunnen nat zijn.',
    },
    food: {
      coversTitle: 'Eten in het noorden',
      covers: "In een kota-hut wordt het eten op open vuur bereid. Vaak is er rendier, vis en brood. U kunt ook met een gids bessen en paddenstoelen plukken. Bij Kukkolankoski eet u marene die uit de stroomversnelling is gehaald.",
      whenToGo: "Bij het kampvuur eten kan het hele jaar. Bessen zijn er vanaf juli en paddenstoelen vanaf augustus. Marene wordt bij Kukkolankoski in de zomer gevangen.",
      chooseTitle: 'De juiste eetbeleving kiezen',
      choosing: 'Bij een diner in een kota eet iedereen meestal hetzelfde, en de avond duurt een paar uur. Op een bessentocht vertelt de gids wat u veilig kunt eten. Voor geen van beide hebt u een goede conditie nodig.',
      bring: "Geef allergieën door als u boekt. Kleed u warm aan, want in een kota is het koud als u ver van het vuur zit. Bessen en paddenstoelen mag u zonder vergunning in het bos plukken.",
    },
    fishing: {
      coversTitle: 'Vissen in drie soorten water',
      covers: "In de winter kunt u ijsvissen op een bevroren meer. In de zomer kunt u in de Tornio op zalm vissen, maar daarvoor hebt u een vergunning nodig. In Kirkenes in Noorwegen kunt u mee om koningskrab te vangen. De vergunningen en regels vindt u in onze visgids.",
      whenToGo: "IJsvissen kan van december tot en met april. Op zalm mag u alleen in een deel van de zomer vissen, en de data worden elk jaar vastgesteld. Koningskrabtochten zijn er in de zomer en in de winter.",
      chooseTitle: 'De juiste vistocht kiezen',
      choosing: "Een ijsvistocht is het makkelijkst. De gids maakt een gat in het ijs, brengt de uitrusting mee en serveert vaak eten bij het vuur. Voor zalmvissen hebt u een vergunning en ervaring nodig. Op een koningskrabtocht gaat u met een boot of een sneeuwscooter op pad en eet u aan het eind de krab.",
      bring: 'Op een tocht met gids krijgt u de uitrusting. Vist u zelf, controleer dan voor vertrek de regels. Die veranderen elk jaar. Ga zonder gids alleen het ijs op als u weet dat het sterk genoeg is.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'Waarin de tien bestemmingen verschillen',
      lead: 'Rovaniemi heeft de meeste tours, en u komt er met het vliegtuig of de nachttrein. In Levi en Ruka verblijft u dicht bij de pistes. Ylläs en Saariselkä zijn rustiger. In Inari kunt u de Samische cultuur leren kennen. Posio, Tornio en Kemijärvi zijn geschikt als u drukte wilt vermijden.',
      note: "De afstanden zijn groot. Tussen twee plaatsen kan het twee uur rijden zijn. Kies bij een korte vakantie één plaats. In een week hebt u tijd voor twee.",
    },
    catList: {
      leadTitle: 'Kiezen op activiteit in plaats van op plaats',
      lead: 'Kies eerst de activiteit en dan de plaats. Op elke pagina leest u wanneer er tours zijn, waarin ze verschillen en wat u meeneemt.',
      note: 'Sneeuw en ijs zijn er van november tot en met april. Wandelen en kanoën kan van juni tot en met augustus. Het noorderlicht kunt u zien van september tot en met april. Beren kijken doet u in de zomer.',
    },
  },
};

export default guides;
