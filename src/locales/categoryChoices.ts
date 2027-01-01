import type { Lang } from '../i18n/useLang';

/** Words of the choice on each category page (data/categoryChoices.ts). `c`: [label, what is in it], keyed by category and choice. */
export interface ChoiceCopy {
  q: Record<string, string>;
  c: Record<string, Record<string, readonly [string, string]>>;
  /** "{n}" tours or options to choose from, by plural form. */
  tours: { one: string; other: string };
  options: { one: string; other: string };
  all: string;
}

/** Categories whose cards are all tours; elsewhere the cards include resorts and museums, so the count says "options". */
export const TOUR_CATEGORIES = new Set(['adventure', 'animals', 'northern-lights', 'fishing']);

export const CHOICES: Record<Lang, ChoiceCopy> = {
  fi: {
    q: {
      adventure: 'Mitä haluat kokeilla?', animals: 'Minkä eläimen haluat tavata?', 'northern-lights': 'Miten haluat lähteä revontulia katsomaan?',
      'winter-sports': 'Mitä haluat tehdä lumella?', wellness: 'Kumpaa haluat kokeilla?', culture: 'Mitä haluat nähdä?', food: 'Mitä tekisi mieli?',
      summer: 'Miten haluat viettää kesäpäivän?', fishing: 'Mitä haluat kalastaa?',
    },
    c: {
      adventure: { snowmobile: ['Moottorikelkat', 'Safarit metsään ja tunturiin'], karting: ['Jääkarting', 'Vauhtia jäisellä radalla'], pilkki: ['Pilkkiminen', 'Oppaan kanssa järven jäälle'], ice: ['Jää, lumi ja koski', 'Jäänmurtaja, jääputoukset, lumihotelli ja koskenlasku'] },
      animals: { husky: ['Huskyt', 'Valjakkoajelut ja kennelvierailut'], reindeer: ['Porot', 'Porotilat ja rekiajelut'], bear: ['Karhut', 'Ranuan eläinpuisto ja karhujen katselu'] },
      'northern-lights': { bus: ['Autolla tai bussilla', 'Opas etsii illan parhaan paikan'], snowshoes: ['Lumikengillä', 'Hiljaisessa metsässä, lopuksi nuotio'], sled: ['Moottorikelkalla', 'Iltasafari metsäreittejä pitkin'], camera: ['Kameran kanssa', 'Opas neuvoo kuvaamisessa tai kuvaa sinut'] },
      'winter-sports': { downhill: ['Laskettelu', 'Lapin hiihtokeskukset'], xc: ['Hiihto', 'Ladut Pallaksen maisemissa'], snowshoe: ['Lumikenkäily', 'Vanhan metsän hiljaisuudessa'], fatbike: ['Läskipyöräily', 'Leveillä renkailla lumisessa metsässä'] },
      wellness: { sauna: ['Savusauna ja avanto', 'Kiilopään savusauna'], float: ['Jääkellunta', 'Kuivapuvussa jäiden keskellä'] },
      culture: { santa: ['Joulupukki', 'Pajakylä, SantaPark ja Kemijärven joulukylä'], snow: ['Lumesta rakennettua', 'Lumikylät ja Kemin lumihalli'], museum: ['Museot ja käsityö', 'Siida, Arktikum ja Pentik'], mine: ['Kulta ja ametisti', 'Huuhdo kultaa tai kaiva ametisti'] },
      food: { fire: ['Illallinen tulen äärellä', 'Nuotiolla metsässä tai kammissa'], forage: ['Marjat ja sienet', 'Opas näyttää, mitä metsästä saa'], whitefish: ['Siikaa koskelta', 'Kukkolankoskella Torniossa'] },
      summer: { hike: ['Vaellus', 'Kansallispuistot ja erämaapolut'], water: ['Vesillä', 'Melonta, risteily ja lohenkalastus'], golf: ['Golf', 'Keskiyön auringossa'], bike: ['Pyöräily', 'Levin alamäkiradat'] },
      fishing: { icefishing: ['Pilkkiminen', 'Opas ja välineet mukana'], crab: ['Kuningasrapu', 'Kirkkoniemessä Norjan rannikolla'] },
    },
    tours: { one: '{n} retki', other: '{n} retkeä' }, options: { one: '{n} vaihtoehto', other: '{n} vaihtoehtoa' }, all: 'Kaikki',
  },
  en: {
    q: {
      adventure: 'What would you like to try?', animals: 'Which animal would you like to meet?', 'northern-lights': 'How would you like to see the northern lights?',
      'winter-sports': 'What would you like to do in the snow?', wellness: 'Which one would you like to try?', culture: 'What would you like to see?', food: 'What are you in the mood for?',
      summer: 'How would you like to spend a summer day?', fishing: 'What would you like to catch?',
    },
    c: {
      adventure: { snowmobile: ['Snowmobiles', 'Safaris into forests and fells'], karting: ['Ice karting', 'Speed on a frozen track'], pilkki: ['Ice fishing', 'Out on a frozen lake with a guide'], ice: ['Ice, snow and rapids', 'Icebreaker, icefalls, a snow hotel and rafting'] },
      animals: { husky: ['Huskies', 'Sled rides and kennel visits'], reindeer: ['Reindeer', 'Reindeer farms and sleigh rides'], bear: ['Bears', 'Ranua Wildlife Park and bear watching'] },
      'northern-lights': { bus: ['By car or bus', 'The guide looks for the best spot of the night'], snowshoes: ['On snowshoes', 'Through a silent forest to a campfire'], sled: ['By snowmobile', 'An evening safari on forest trails'], camera: ['With a camera', 'The guide helps you shoot or takes your photo'] },
      'winter-sports': { downhill: ['Downhill skiing', 'Lapland’s ski resorts'], xc: ['Cross-country skiing', 'Trails in the Pallas landscape'], snowshoe: ['Snowshoeing', 'In the quiet of an old forest'], fatbike: ['Fat biking', 'Wide tyres on a snowy forest trail'] },
      wellness: { sauna: ['Smoke sauna and ice swim', 'The smoke sauna at Kiilopää'], float: ['Ice floating', 'In a dry suit among the ice'] },
      culture: { santa: ['Santa Claus', 'Santa Claus Village, SantaPark and Kemijärvi'], snow: ['Built from snow', 'Snow villages and the indoor snow hall in Kemi'], museum: ['Museums and crafts', 'Siida, Arktikum and Pentik'], mine: ['Gold and amethyst', 'Pan for gold or dig an amethyst'] },
      food: { fire: ['Dinner by the fire', 'By a campfire or in a turf hut'], forage: ['Berries and mushrooms', 'A guide shows what the forest gives'], whitefish: ['Whitefish by the rapids', 'At Kukkolankoski in Tornio'] },
      summer: { hike: ['Hiking', 'National parks and wilderness trails'], water: ['On the water', 'Kayaking, cruises and salmon fishing'], golf: ['Golf', 'Under the midnight sun'], bike: ['Biking', 'Downhill trails in Levi'] },
      fishing: { icefishing: ['Ice fishing', 'Guide and gear included'], crab: ['King crab', 'In Kirkenes on the Norwegian coast'] },
    },
    tours: { one: '{n} tour', other: '{n} tours' }, options: { one: '{n} option', other: '{n} options' }, all: 'All',
  },
  sv: {
    q: {
      adventure: 'Vad vill du prova?', animals: 'Vilket djur vill du träffa?', 'northern-lights': 'Hur vill du se norrskenet?',
      'winter-sports': 'Vad vill du göra i snön?', wellness: 'Vilket vill du prova?', culture: 'Vad vill du se?', food: 'Vad är du sugen på?',
      summer: 'Hur vill du tillbringa en sommardag?', fishing: 'Vad vill du fiska?',
    },
    c: {
      adventure: { snowmobile: ['Snöskoter', 'Safarier i skog och på fjäll'], karting: ['Iskarting', 'Fart på en isbana'], pilkki: ['Pimpelfiske', 'Med guide ut på sjöisen'], ice: ['Is, snö och fors', 'Isbrytare, isfall, snöhotell och forsränning'] },
      animals: { husky: ['Huskyer', 'Slädturer och besök på hundgård'], reindeer: ['Renar', 'Rengårdar och slädturer'], bear: ['Björnar', 'Ranua djurpark och björnskådning'] },
      'northern-lights': { bus: ['Med bil eller buss', 'Guiden letar upp kvällens bästa plats'], snowshoes: ['På snöskor', 'Genom tyst skog till en lägereld'], sled: ['Med snöskoter', 'Kvällssafari längs skogsleder'], camera: ['Med kamera', 'Guiden hjälper dig att fota eller tar en bild på dig'] },
      'winter-sports': { downhill: ['Utförsåkning', 'Lapplands skidorter'], xc: ['Längdskidåkning', 'Spår i Pallaslandskapet'], snowshoe: ['Snöskovandring', 'I den gamla skogens tystnad'], fatbike: ['Fatbike', 'Breda däck i snöig skog'] },
      wellness: { sauna: ['Rökbastu och vak', 'Rökbastun i Kiilopää'], float: ['Isflytning', 'I torrdräkt bland isen'] },
      culture: { santa: ['Jultomten', 'Jultomtens by, SantaPark och Kemijärvi'], snow: ['Byggt av snö', 'Snöbyar och snöhallen i Kemi'], museum: ['Museer och hantverk', 'Siida, Arktikum och Pentik'], mine: ['Guld och ametist', 'Vaska guld eller gräv fram en ametist'] },
      food: { fire: ['Middag vid elden', 'Vid lägereld eller i torvkåta'], forage: ['Bär och svamp', 'Guiden visar vad skogen ger'], whitefish: ['Sik vid forsen', 'Vid Kukkolaforsen i Torneå'] },
      summer: { hike: ['Vandring', 'Nationalparker och vildmarksleder'], water: ['På vattnet', 'Paddling, kryssning och laxfiske'], golf: ['Golf', 'I midnattssol'], bike: ['Cykling', 'Utförsbanor i Levi'] },
      fishing: { icefishing: ['Pimpelfiske', 'Guide och utrustning ingår'], crab: ['Kungskrabba', 'I Kirkenes vid den norska kusten'] },
    },
    tours: { one: '{n} tur', other: '{n} turer' }, options: { one: '{n} alternativ', other: '{n} alternativ' }, all: 'Alla',
  },
  de: {
    q: {
      adventure: 'Was möchten Sie ausprobieren?', animals: 'Welches Tier möchten Sie treffen?', 'northern-lights': 'Wie möchten Sie die Polarlichter sehen?',
      'winter-sports': 'Was möchten Sie im Schnee machen?', wellness: 'Was möchten Sie ausprobieren?', culture: 'Was möchten Sie sehen?', food: 'Worauf haben Sie Lust?',
      summer: 'Wie möchten Sie einen Sommertag verbringen?', fishing: 'Was möchten Sie fangen?',
    },
    c: {
      adventure: { snowmobile: ['Schneemobile', 'Safaris in Wald und Fjäll'], karting: ['Eiskarting', 'Tempo auf der Eisbahn'], pilkki: ['Eisangeln', 'Mit Guide auf den zugefrorenen See'], ice: ['Eis, Schnee und Stromschnellen', 'Eisbrecher, Eisfälle, Schneehotel und Rafting'] },
      animals: { husky: ['Huskys', 'Schlittenfahrten und Besuche im Kennel'], reindeer: ['Rentiere', 'Rentierfarmen und Schlittenfahrten'], bear: ['Bären', 'Wildpark Ranua und Bärenbeobachtung'] },
      'northern-lights': { bus: ['Mit Auto oder Bus', 'Der Guide sucht den besten Platz des Abends'], snowshoes: ['Auf Schneeschuhen', 'Durch stillen Wald ans Lagerfeuer'], sled: ['Mit dem Schneemobil', 'Abendsafari auf Waldwegen'], camera: ['Mit Kamera', 'Der Guide hilft beim Fotografieren oder fotografiert Sie'] },
      'winter-sports': { downhill: ['Skifahren', 'Die Skigebiete Lapplands'], xc: ['Langlauf', 'Loipen in der Pallas-Landschaft'], snowshoe: ['Schneeschuhwandern', 'In der Stille eines alten Waldes'], fatbike: ['Fatbike', 'Mit breiten Reifen durch den Schneewald'] },
      wellness: { sauna: ['Rauchsauna und Eisloch', 'Die Rauchsauna in Kiilopää'], float: ['Eisfloating', 'Im Trockenanzug mitten im Eis'] },
      culture: { santa: ['Weihnachtsmann', 'Weihnachtsmanndorf, SantaPark und Kemijärvi'], snow: ['Aus Schnee gebaut', 'Schneedörfer und die Schneehalle in Kemi'], museum: ['Museen und Handwerk', 'Siida, Arktikum und Pentik'], mine: ['Gold und Amethyst', 'Gold waschen oder einen Amethyst ausgraben'] },
      food: { fire: ['Abendessen am Feuer', 'Am Lagerfeuer oder in der Torfhütte'], forage: ['Beeren und Pilze', 'Der Guide zeigt, was der Wald hergibt'], whitefish: ['Felchen an der Stromschnelle', 'In Kukkolankoski bei Tornio'] },
      summer: { hike: ['Wandern', 'Nationalparks und Wildnispfade'], water: ['Auf dem Wasser', 'Kajak, Bootstour und Lachsangeln'], golf: ['Golf', 'Unter der Mitternachtssonne'], bike: ['Radfahren', 'Downhill-Strecken in Levi'] },
      fishing: { icefishing: ['Eisangeln', 'Guide und Ausrüstung inklusive'], crab: ['Königskrabbe', 'In Kirkenes an der norwegischen Küste'] },
    },
    tours: { one: '{n} Tour', other: '{n} Touren' }, options: { one: '{n} Angebot', other: '{n} Angebote' }, all: 'Alle',
  },
  fr: {
    q: {
      adventure: 'Que souhaitez-vous essayer ?', animals: 'Quel animal souhaitez-vous rencontrer ?', 'northern-lights': 'Comment souhaitez-vous voir les aurores ?',
      'winter-sports': 'Que souhaitez-vous faire dans la neige ?', wellness: 'Que souhaitez-vous essayer ?', culture: 'Que souhaitez-vous voir ?', food: 'De quoi avez-vous envie ?',
      summer: 'Comment souhaitez-vous passer une journée d’été ?', fishing: 'Que souhaitez-vous pêcher ?',
    },
    c: {
      adventure: { snowmobile: ['Motoneige', 'Safaris en forêt et sur les fjälls'], karting: ['Karting sur glace', 'De la vitesse sur une piste gelée'], pilkki: ['Pêche sur glace', 'Sur un lac gelé avec un guide'], ice: ['Glace, neige et rapides', 'Brise-glace, cascades gelées, hôtel de neige et rafting'] },
      animals: { husky: ['Huskies', 'Balades en traîneau et visites de chenil'], reindeer: ['Rennes', 'Fermes de rennes et balades en traîneau'], bear: ['Ours', 'Parc animalier de Ranua et observation des ours'] },
      'northern-lights': { bus: ['En voiture ou en bus', 'Le guide cherche le meilleur endroit du soir'], snowshoes: ['En raquettes', 'Dans la forêt silencieuse, puis un feu de camp'], sled: ['En motoneige', 'Safari du soir sur les pistes forestières'], camera: ['Avec un appareil photo', 'Le guide vous conseille ou vous photographie'] },
      'winter-sports': { downhill: ['Ski alpin', 'Les stations de ski de Laponie'], xc: ['Ski de fond', 'Des pistes dans le paysage de Pallas'], snowshoe: ['Raquettes', 'Dans le silence d’une forêt ancienne'], fatbike: ['Fatbike', 'Pneus larges dans la forêt enneigée'] },
      wellness: { sauna: ['Sauna à fumée et bain glacé', 'Le sauna à fumée de Kiilopää'], float: ['Flottaison dans la glace', 'En combinaison étanche au milieu des glaces'] },
      culture: { santa: ['Père Noël', 'Village du Père Noël, SantaPark et Kemijärvi'], snow: ['Constructions de neige', 'Villages de neige et salle de neige à Kemi'], museum: ['Musées et artisanat', 'Siida, Arktikum et Pentik'], mine: ['Or et améthyste', 'Cherchez de l’or ou une améthyste'] },
      food: { fire: ['Dîner au coin du feu', 'Au feu de camp ou dans une hutte de tourbe'], forage: ['Baies et champignons', 'Un guide montre ce qu’offre la forêt'], whitefish: ['Corégone au bord des rapides', 'À Kukkolankoski, à Tornio'] },
      summer: { hike: ['Randonnée', 'Parcs nationaux et sentiers sauvages'], water: ['Sur l’eau', 'Kayak, croisière et pêche au saumon'], golf: ['Golf', 'Sous le soleil de minuit'], bike: ['Vélo', 'Pistes de descente à Levi'] },
      fishing: { icefishing: ['Pêche sur glace', 'Guide et matériel compris'], crab: ['Crabe royal', 'À Kirkenes, sur la côte norvégienne'] },
    },
    tours: { one: '{n} excursion', other: '{n} excursions' }, options: { one: '{n} choix', other: '{n} choix' }, all: 'Tout',
  },
  es: {
    q: {
      adventure: '¿Qué quiere probar?', animals: '¿Qué animal quiere conocer?', 'northern-lights': '¿Cómo quiere ver las auroras boreales?',
      'winter-sports': '¿Qué quiere hacer en la nieve?', wellness: '¿Cuál quiere probar?', culture: '¿Qué quiere ver?', food: '¿Qué le apetece?',
      summer: '¿Cómo quiere pasar un día de verano?', fishing: '¿Qué quiere pescar?',
    },
    c: {
      adventure: { snowmobile: ['Motos de nieve', 'Safaris por bosques y montes'], karting: ['Karting sobre hielo', 'Velocidad en una pista helada'], pilkki: ['Pesca en hielo', 'Con guía sobre un lago helado'], ice: ['Hielo, nieve y rápidos', 'Rompehielos, cascadas heladas, hotel de nieve y rafting'] },
      animals: { husky: ['Huskies', 'Paseos en trineo y visitas al criadero'], reindeer: ['Renos', 'Granjas de renos y paseos en trineo'], bear: ['Osos', 'Parque de Ranua y observación de osos'] },
      'northern-lights': { bus: ['En coche o autobús', 'El guía busca el mejor lugar de la noche'], snowshoes: ['Con raquetas', 'Por el bosque en silencio hasta la hoguera'], sled: ['En moto de nieve', 'Safari nocturno por pistas forestales'], camera: ['Con cámara', 'El guía le ayuda a fotografiar o le hace la foto'] },
      'winter-sports': { downhill: ['Esquí alpino', 'Las estaciones de esquí de Laponia'], xc: ['Esquí de fondo', 'Pistas en el paisaje de Pallas'], snowshoe: ['Raquetas de nieve', 'En el silencio de un bosque antiguo'], fatbike: ['Fatbike', 'Ruedas anchas por el bosque nevado'] },
      wellness: { sauna: ['Sauna de humo y baño helado', 'La sauna de humo de Kiilopää'], float: ['Flotación en hielo', 'Con traje seco entre el hielo'] },
      culture: { santa: ['Papá Noel', 'Pueblo de Papá Noel, SantaPark y Kemijärvi'], snow: ['Construcciones de nieve', 'Aldeas de nieve y la sala de nieve de Kemi'], museum: ['Museos y artesanía', 'Siida, Arktikum y Pentik'], mine: ['Oro y amatista', 'Busque oro o extraiga una amatista'] },
      food: { fire: ['Cena junto al fuego', 'Junto a una hoguera o en una cabaña de turba'], forage: ['Bayas y setas', 'El guía muestra lo que da el bosque'], whitefish: ['Corégono junto al rápido', 'En Kukkolankoski, Tornio'] },
      summer: { hike: ['Senderismo', 'Parques nacionales y rutas salvajes'], water: ['En el agua', 'Kayak, crucero y pesca del salmón'], golf: ['Golf', 'Bajo el sol de medianoche'], bike: ['Bicicleta', 'Pistas de descenso en Levi'] },
      fishing: { icefishing: ['Pesca en hielo', 'Guía y equipo incluidos'], crab: ['Cangrejo real', 'En Kirkenes, en la costa noruega'] },
    },
    tours: { one: '{n} excursión', other: '{n} excursiones' }, options: { one: '{n} opción', other: '{n} opciones' }, all: 'Todo',
  },
  it: {
    q: {
      adventure: 'Che cosa vuole provare?', animals: 'Quale animale vuole incontrare?', 'northern-lights': 'Come vuole vedere l’aurora boreale?',
      'winter-sports': 'Che cosa vuole fare sulla neve?', wellness: 'Quale vuole provare?', culture: 'Che cosa vuole vedere?', food: 'Di che cosa ha voglia?',
      summer: 'Come vuole passare una giornata d’estate?', fishing: 'Che cosa vuole pescare?',
    },
    c: {
      adventure: { snowmobile: ['Motoslitte', 'Safari nei boschi e sui fjell'], karting: ['Karting su ghiaccio', 'Velocità su una pista ghiacciata'], pilkki: ['Pesca sul ghiaccio', 'Con la guida sul lago ghiacciato'], ice: ['Ghiaccio, neve e rapide', 'Rompighiaccio, cascate ghiacciate, hotel di neve e rafting'] },
      animals: { husky: ['Husky', 'Gite in slitta e visite al canile'], reindeer: ['Renne', 'Fattorie di renne e gite in slitta'], bear: ['Orsi', 'Parco di Ranua e osservazione degli orsi'] },
      'northern-lights': { bus: ['In auto o in autobus', 'La guida cerca il posto migliore della serata'], snowshoes: ['Con le ciaspole', 'Nel bosco silenzioso fino al falò'], sled: ['In motoslitta', 'Safari serale sui sentieri del bosco'], camera: ['Con la macchina fotografica', 'La guida la aiuta a fotografare o la ritrae'] },
      'winter-sports': { downhill: ['Sci alpino', 'Le stazioni sciistiche della Lapponia'], xc: ['Sci di fondo', 'Piste nel paesaggio di Pallas'], snowshoe: ['Ciaspole', 'Nel silenzio di un bosco antico'], fatbike: ['Fatbike', 'Ruote larghe nel bosco innevato'] },
      wellness: { sauna: ['Sauna a fumo e bagno nel ghiaccio', 'La sauna a fumo di Kiilopää'], float: ['Galleggiamento nel ghiaccio', 'In muta stagna tra i ghiacci'] },
      culture: { santa: ['Babbo Natale', 'Villaggio di Babbo Natale, SantaPark e Kemijärvi'], snow: ['Costruzioni di neve', 'Villaggi di neve e la sala di neve di Kemi'], museum: ['Musei e artigianato', 'Siida, Arktikum e Pentik'], mine: ['Oro e ametista', 'Cerchi l’oro o estragga un’ametista'] },
      food: { fire: ['Cena accanto al fuoco', 'Al falò o in una capanna di torba'], forage: ['Bacche e funghi', 'La guida mostra che cosa offre il bosco'], whitefish: ['Coregone sulle rapide', 'A Kukkolankoski, Tornio'] },
      summer: { hike: ['Escursioni a piedi', 'Parchi nazionali e sentieri nella natura selvaggia'], water: ['Sull’acqua', 'Kayak, crociere e pesca al salmone'], golf: ['Golf', 'Sotto il sole di mezzanotte'], bike: ['Bicicletta', 'Piste da discesa a Levi'] },
      fishing: { icefishing: ['Pesca sul ghiaccio', 'Guida e attrezzatura incluse'], crab: ['Granchio reale', 'A Kirkenes, sulla costa norvegese'] },
    },
    tours: { one: '{n} escursione', other: '{n} escursioni' }, options: { one: '{n} opzione', other: '{n} opzioni' }, all: 'Tutto',
  },
  nl: {
    q: {
      adventure: 'Wat wilt u proberen?', animals: 'Welk dier wilt u ontmoeten?', 'northern-lights': 'Hoe wilt u het noorderlicht zien?',
      'winter-sports': 'Wat wilt u in de sneeuw doen?', wellness: 'Wat wilt u proberen?', culture: 'Wat wilt u zien?', food: 'Waar hebt u zin in?',
      summer: 'Hoe wilt u een zomerdag doorbrengen?', fishing: 'Wat wilt u vangen?',
    },
    c: {
      adventure: { snowmobile: ['Sneeuwscooters', 'Safari’s door bos en fjäll'], karting: ['IJskarten', 'Snelheid op een ijsbaan'], pilkki: ['IJsvissen', 'Met een gids op het bevroren meer'], ice: ['IJs, sneeuw en wildwater', 'IJsbreker, bevroren watervallen, sneeuwhotel en raften'] },
      animals: { husky: ['Husky’s', 'Sledetochten en kennelbezoeken'], reindeer: ['Rendieren', 'Rendierboerderijen en sledetochten'], bear: ['Beren', 'Dierenpark Ranua en beren kijken'] },
      'northern-lights': { bus: ['Met auto of bus', 'De gids zoekt de beste plek van de avond'], snowshoes: ['Op sneeuwschoenen', 'Door stil bos naar een kampvuur'], sled: ['Met de sneeuwscooter', 'Avondsafari over bospaden'], camera: ['Met een camera', 'De gids helpt u fotograferen of maakt uw foto'] },
      'winter-sports': { downhill: ['Alpineskiën', 'De skigebieden van Lapland'], xc: ['Langlaufen', 'Loipes in het landschap van Pallas'], snowshoe: ['Sneeuwschoenwandelen', 'In de stilte van een oud bos'], fatbike: ['Fatbiken', 'Met brede banden door een besneeuwd bos'] },
      wellness: { sauna: ['Rooksauna en wak', 'De rooksauna in Kiilopää'], float: ['IJsdrijven', 'In een droogpak tussen het ijs'] },
      culture: { santa: ['Kerstman', 'Kerstmandorp, SantaPark en Kemijärvi'], snow: ['Gebouwd van sneeuw', 'Sneeuwdorpen en de sneeuwhal in Kemi'], museum: ['Musea en ambacht', 'Siida, Arktikum en Pentik'], mine: ['Goud en amethist', 'Was goud of graaf een amethist op'] },
      food: { fire: ['Diner bij het vuur', 'Bij een kampvuur of in een plaggenhut'], forage: ['Bessen en paddenstoelen', 'De gids laat zien wat het bos geeft'], whitefish: ['Marene bij de stroomversnelling', 'Bij Kukkolankoski in Tornio'] },
      summer: { hike: ['Wandelen', 'Nationale parken en wildernispaden'], water: ['Op het water', 'Kajakken, boottocht en zalmvissen'], golf: ['Golf', 'Onder de middernachtzon'], bike: ['Fietsen', 'Downhillparcoursen in Levi'] },
      fishing: { icefishing: ['IJsvissen', 'Gids en uitrusting inbegrepen'], crab: ['Koningskrab', 'In Kirkenes aan de Noorse kust'] },
    },
    tours: { one: '{n} tocht', other: '{n} tochten' }, options: { one: '{n} optie', other: '{n} opties' }, all: 'Alles',
  },
  'pt-BR': {
    q: {
      adventure: 'O que você quer experimentar?', animals: 'Qual animal você quer conhecer?', 'northern-lights': 'Como você quer ver a aurora boreal?',
      'winter-sports': 'O que você quer fazer na neve?', wellness: 'Qual você quer experimentar?', culture: 'O que você quer ver?', food: 'O que você tem vontade de comer?',
      summer: 'Como você quer passar um dia de verão?', fishing: 'O que você quer pescar?',
    },
    c: {
      adventure: { snowmobile: ['Motos de neve', 'Safáris por florestas e montes'], karting: ['Kart no gelo', 'Velocidade em uma pista congelada'], pilkki: ['Pesca no gelo', 'Com guia sobre um lago congelado'], ice: ['Gelo, neve e corredeiras', 'Quebra-gelo, cachoeiras congeladas, hotel de neve e rafting'] },
      animals: { husky: ['Huskies', 'Passeios de trenó e visitas ao canil'], reindeer: ['Renas', 'Fazendas de renas e passeios de trenó'], bear: ['Ursos', 'Parque de Ranua e observação de ursos'] },
      'northern-lights': { bus: ['De carro ou ônibus', 'O guia procura o melhor lugar da noite'], snowshoes: ['Com raquetes de neve', 'Pela floresta silenciosa até a fogueira'], sled: ['De moto de neve', 'Safári noturno por trilhas na floresta'], camera: ['Com câmera', 'O guia ajuda você a fotografar ou tira sua foto'] },
      'winter-sports': { downhill: ['Esqui alpino', 'As estações de esqui da Lapônia'], xc: ['Esqui cross-country', 'Pistas na paisagem de Pallas'], snowshoe: ['Raquetes de neve', 'No silêncio de uma floresta antiga'], fatbike: ['Fatbike', 'Pneus largos na floresta nevada'] },
      wellness: { sauna: ['Sauna de fumaça e banho gelado', 'A sauna de fumaça de Kiilopää'], float: ['Flutuação no gelo', 'Com roupa estanque no meio do gelo'] },
      culture: { santa: ['Papai Noel', 'Vila do Papai Noel, SantaPark e Kemijärvi'], snow: ['Construções de neve', 'Vilas de neve e o salão de neve de Kemi'], museum: ['Museus e artesanato', 'Siida, Arktikum e Pentik'], mine: ['Ouro e ametista', 'Garimpe ouro ou extraia uma ametista'] },
      food: { fire: ['Jantar junto ao fogo', 'Na fogueira ou em uma cabana de turfa'], forage: ['Frutas silvestres e cogumelos', 'O guia mostra o que a floresta dá'], whitefish: ['Coregono nas corredeiras', 'Em Kukkolankoski, Tornio'] },
      summer: { hike: ['Caminhada', 'Parques nacionais e trilhas selvagens'], water: ['Na água', 'Caiaque, cruzeiro e pesca do salmão'], golf: ['Golfe', 'Sob o sol da meia-noite'], bike: ['Bicicleta', 'Pistas de descida em Levi'] },
      fishing: { icefishing: ['Pesca no gelo', 'Guia e equipamento incluídos'], crab: ['Caranguejo-real', 'Em Kirkenes, na costa norueguesa'] },
    },
    tours: { one: '{n} passeio', other: '{n} passeios' }, options: { one: '{n} opção', other: '{n} opções' }, all: 'Tudo',
  },
  ja: {
    q: {
      adventure: '何を体験したいですか？', animals: 'どの動物に会いたいですか？', 'northern-lights': 'オーロラをどのように見に行きますか？',
      'winter-sports': '雪の上で何をしたいですか？', wellness: 'どちらを体験したいですか？', culture: '何を見たいですか？', food: '何を食べたいですか？',
      summer: '夏の一日をどう過ごしますか？', fishing: '何を釣りたいですか？',
    },
    c: {
      adventure: { snowmobile: ['スノーモービル', '森とフェルを走るサファリ'], karting: ['アイスカート', '氷のコースを疾走'], pilkki: ['氷上釣り', 'ガイドと凍った湖の上へ'], ice: ['氷と雪と急流', '砕氷船、氷瀑、スノーホテル、ラフティング'] },
      animals: { husky: ['ハスキー', '犬ぞりと犬舎の見学'], reindeer: ['トナカイ', 'トナカイ牧場とそり'], bear: ['クマ', 'ラヌア動物園とクマの観察'] },
      'northern-lights': { bus: ['車やバスで', 'ガイドがその夜の最適な場所を探します'], snowshoes: ['スノーシューで', '静かな森を歩き、最後は焚き火'], sled: ['スノーモービルで', '森の道を走る夜のサファリ'], camera: ['カメラと一緒に', 'ガイドが撮影を手伝うか、記念写真を撮ります'] },
      'winter-sports': { downhill: ['スキー、スノーボード', 'ラップランドのスキー場'], xc: ['クロスカントリースキー', 'パッラスの景色の中のコース'], snowshoe: ['スノーシュー', '古い森の静けさの中へ'], fatbike: ['ファットバイク', '太いタイヤで雪の森へ'] },
      wellness: { sauna: ['スモークサウナとアイススイミング', 'キーロパーのスモークサウナ'], float: ['アイスフローティング', 'ドライスーツで氷の間に浮かぶ'] },
      culture: { santa: ['サンタクロース', 'サンタ村、サンタパーク、ケミヤルヴィ'], snow: ['雪でできた建物', 'スノービレッジとケミの屋内雪ホール'], museum: ['博物館と工芸', 'シーダ、アルクティクム、Pentik'], mine: ['金とアメジスト', '砂金採りやアメジスト掘り'] },
      food: { fire: ['火を囲む夕食', '森の焚き火や芝土の小屋で'], forage: ['ベリーときのこ', 'ガイドと森の恵みを探す'], whitefish: ['急流のホワイトフィッシュ', 'トルニオのククコランコスキで'] },
      summer: { hike: ['ハイキング', '国立公園と原野の道'], water: ['水の上で', 'カヤック、クルーズ、サーモン釣り'], golf: ['ゴルフ', '白夜の太陽の下で'], bike: ['自転車', 'レヴィのダウンヒルコース'] },
      fishing: { icefishing: ['氷上釣り', 'ガイドと道具つき'], crab: ['タラバガニ', 'ノルウェー沿岸のキルケネスで'] },
    },
    tours: { one: '{n}件のツアー', other: '{n}件のツアー' }, options: { one: '{n}件', other: '{n}件' }, all: 'すべて',
  },
  ko: {
    q: {
      adventure: '무엇을 해보고 싶으신가요?', animals: '어떤 동물을 만나고 싶으신가요?', 'northern-lights': '오로라를 어떻게 보고 싶으신가요?',
      'winter-sports': '눈 위에서 무엇을 하고 싶으신가요?', wellness: '어떤 것을 해보고 싶으신가요?', culture: '무엇을 보고 싶으신가요?', food: '무엇을 드시고 싶으신가요?',
      summer: '여름날을 어떻게 보내고 싶으신가요?', fishing: '무엇을 낚고 싶으신가요?',
    },
    c: {
      adventure: { snowmobile: ['스노모빌', '숲과 산을 달리는 사파리'], karting: ['아이스 카트', '얼음 트랙에서 즐기는 속도'], pilkki: ['얼음낚시', '가이드와 함께 얼어붙은 호수로'], ice: ['얼음, 눈, 급류', '쇄빙선, 얼음 폭포, 스노 호텔, 래프팅'] },
      animals: { husky: ['허스키', '썰매 타기와 견사 방문'], reindeer: ['순록', '순록 농장과 썰매'], bear: ['곰', '라누아 동물원과 곰 관찰'] },
      'northern-lights': { bus: ['차나 버스로', '가이드가 그날 밤 가장 좋은 곳을 찾습니다'], snowshoes: ['스노슈로', '고요한 숲을 지나 모닥불까지'], sled: ['스노모빌로', '숲길을 달리는 저녁 사파리'], camera: ['카메라와 함께', '가이드가 촬영을 돕거나 사진을 찍어 줍니다'] },
      'winter-sports': { downhill: ['알파인 스키', '라플란드의 스키장'], xc: ['크로스컨트리 스키', '팔라스 풍경 속 코스'], snowshoe: ['스노슈잉', '오래된 숲의 고요 속으로'], fatbike: ['팻바이크', '넓은 타이어로 눈 덮인 숲을'] },
      wellness: { sauna: ['스모크 사우나와 얼음 수영', '킬로패의 스모크 사우나'], float: ['얼음 플로팅', '드라이슈트를 입고 얼음 사이에서'] },
      culture: { santa: ['산타클로스', '산타 마을, 산타파크, 케미야르비'], snow: ['눈으로 지은 곳', '눈 마을과 케미 실내 눈 전시장'], museum: ['박물관과 공예', '시이다, 아르크티쿰, 펜티크'], mine: ['금과 자수정', '사금을 캐거나 자수정을 파내세요'] },
      food: { fire: ['불가에서의 저녁', '숲속 모닥불이나 잔디 오두막에서'], forage: ['베리와 버섯', '가이드가 숲이 주는 것을 알려 줍니다'], whitefish: ['급류의 화이트피시', '토르니오 쿠콜란코스키에서'] },
      summer: { hike: ['하이킹', '국립공원과 야생 트레일'], water: ['물 위에서', '카약, 크루즈, 연어 낚시'], golf: ['골프', '백야의 태양 아래에서'], bike: ['자전거', '레비의 다운힐 코스'] },
      fishing: { icefishing: ['얼음낚시', '가이드와 장비 포함'], crab: ['킹크랩', '노르웨이 해안의 키르케네스에서'] },
    },
    tours: { one: '투어 {n}개', other: '투어 {n}개' }, options: { one: '{n}개', other: '{n}개' }, all: '전체',
  },
  'zh-CN': {
    q: {
      adventure: '您想体验什么？', animals: '您想见哪种动物？', 'northern-lights': '您想怎样去看极光？',
      'winter-sports': '您想在雪地里做什么？', wellness: '您想体验哪一种？', culture: '您想看什么？', food: '您想吃点什么？',
      summer: '您想怎样度过夏日？', fishing: '您想钓什么？',
    },
    c: {
      adventure: { snowmobile: ['雪地摩托', '穿越森林和山丘的旅程'], karting: ['冰上卡丁车', '在冰面赛道上飞驰'], pilkki: ['冰钓', '随向导走上结冰的湖面'], ice: ['冰、雪与急流', '破冰船、冰瀑、雪屋酒店和漂流'] },
      animals: { husky: ['哈士奇', '狗拉雪橇和犬舍参观'], reindeer: ['驯鹿', '驯鹿农场和雪橇'], bear: ['熊', '拉努阿野生动物园和观熊'] },
      'northern-lights': { bus: ['乘车或巴士', '向导寻找当晚最佳地点'], snowshoes: ['穿雪鞋', '穿过寂静森林，围坐篝火'], sled: ['骑雪地摩托', '沿林间小道的夜间旅程'], camera: ['带上相机', '向导指导拍摄或为您拍照'] },
      'winter-sports': { downhill: ['高山滑雪', '拉普兰的滑雪场'], xc: ['越野滑雪', 'Pallas风光中的雪道'], snowshoe: ['雪鞋徒步', '走进古老森林的寂静'], fatbike: ['胖胎自行车', '宽胎穿行雪林'] },
      wellness: { sauna: ['烟熏桑拿和冰泳', 'Kiilopää的烟熏桑拿'], float: ['冰上漂浮', '身穿干式潜水服漂在冰间'] },
      culture: { santa: ['圣诞老人', '圣诞老人村、SantaPark和凯米耶尔维'], snow: ['用雪建造的建筑', '雪村和凯米室内冰雪厅'], museum: ['博物馆和手工艺', 'Siida、Arktikum和Pentik'], mine: ['黄金和紫水晶', '淘金或挖一块紫水晶'] },
      food: { fire: ['火边晚餐', '林间篝火旁或草皮屋里'], forage: ['浆果和蘑菇', '向导带您认识森林的馈赠'], whitefish: ['急流边的白鲑', '在托尔尼奥的Kukkolankoski'] },
      summer: { hike: ['徒步', '国家公园和荒野小径'], water: ['水上活动', '皮划艇、游船和钓三文鱼'], golf: ['高尔夫', '在午夜阳光下'], bike: ['骑行', '莱维的速降赛道'] },
      fishing: { icefishing: ['冰钓', '含向导和装备'], crab: ['帝王蟹', '在挪威海岸的希尔克内斯'] },
    },
    tours: { one: '{n}个行程', other: '{n}个行程' }, options: { one: '{n}个选择', other: '{n}个选择' }, all: '全部',
  },
};

/** The count with its word in the reader's plural form. */
export function countWord(form: { one: string; other: string }, n: number, lang: Lang): string {
  return (new Intl.PluralRules(lang).select(n) === 'one' ? form.one : form.other).replace('{n}', String(n));
}
