import type { Lang } from '../i18n/useLang';

// Meta descriptions for the destination and category pages, with ONE composer for both sides:
// scripts/generate-prerender-meta.mjs loads this module through Vite SSR and writes the
// prerendered HTML with it, and DestinationPage / CategoryPage call the same functions in
// <Helmet>. Search results and the browser tab therefore show the same text.
//
// The window is the prerenderer's own (ensureDescriptionLength and clampDescription in
// scripts/_prerender_routes.mjs): at most 160 characters and 200 width units, and at least
// 70 characters or 100 width units, a CJK character counting as two. Text inside the window
// passes the prerenderer untouched. Outside it the served text would be cut or extended
// while the browser kept the original.

const WIDE = /[\u1100-\u11FF\u2E80-\uA4CF\uA960-\uA97F\uAC00-\uD7FF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/;

/** Width units: a CJK character counts as two. */
export function descriptionWidth(s: string): number {
  let n = 0;
  for (const c of s) n += WIDE.test(c) ? 2 : 1;
  return n;
}

const fits = (s: string) => s.length <= 160 && descriptionWidth(s) <= 200;
const longEnough = (s: string) => s.length >= 70 || descriptionWidth(s) >= 100;

/** True when the prerenderer leaves the description as it is. */
export function inDescriptionWindow(s: string): boolean {
  return fits(s) && longEnough(s);
}

const tidy = (s: string | undefined) => String(s ?? '').replace(/\s+/g, ' ').trim();

/** ja and zh-CN end a sentence with 。！？ and start the next one without a space. */
const NO_SPACE = new Set<string>(['ja', 'zh-CN']);

function sentences(text: string, lang: string): string[] {
  const parts = NO_SPACE.has(lang) ? text.split(/(?<=[。！？])/u) : text.split(/(?<=[.!?。！？])\s+/u);
  return parts.map((s) => s.trim()).filter(Boolean);
}

/**
 * The description both sides show. Inside the window it is returned as it is. A longer text
 * is cut to its leading whole sentences when they reach the floor. Anything else comes back
 * unchanged, and the build lists it: give that page its own description below.
 */
export function fitMetaDescription(text: string | undefined, lang: string): string {
  const t = tidy(text);
  if (inDescriptionWindow(t)) return t;
  let out = '';
  for (const s of sentences(t, lang)) {
    const next = !out ? s : NO_SPACE.has(lang) ? out + s : `${out} ${s}`;
    if (!fits(next)) break;
    out = next;
  }
  return inDescriptionWindow(out) ? out : t;
}

// Own descriptions for pages whose visible description cannot be cut to the window: the first
// sentence alone is too short while the whole text is too long, or the whole text is too short
// (the shorter ja, ko and zh-CN category leads). The visible description stays as it is.

const DESTINATION_META: Record<string, Partial<Record<Lang, string>>> = {
  rovaniemi: {
    en: "The capital of Lapland and gateway to arctic adventures. Home to Santa Claus Village, great transport links, and a huge range of winter and summer activities.",
    de: "Lapplands Hauptstadt und das Tor zu arktischen Abenteuern, mit dem Weihnachtsmanndorf, hervorragenden Verbindungen und vielen Winter- und Sommeraktivitäten.",
    es: "La capital de Laponia y puerta de acceso a las aventuras árticas, con el Pueblo de Papá Noel, excelentes conexiones y mucho que hacer en invierno y verano.",
    'pt-BR': "A capital da Lapônia e porta de entrada para as aventuras árticas. Abriga a Vila do Papai Noel, ótimas conexões e muitas atividades de inverno e verão.",
    fr: "Capitale de la Laponie et porte d'entrée des aventures arctiques, avec le Village du Père Noël, d’excellentes liaisons et des activités d'hiver comme d'été.",
    it: "La capitale della Lapponia e porta d'accesso alle avventure artiche. Ospita il Villaggio di Babbo Natale, ottimi collegamenti e attività invernali ed estive.",
    nl: "Hoofdstad van Lapland en toegangspoort tot arctische avonturen. Hier vindt u het Kerstmandorp, uitstekende verbindingen en volop winter- en zomeractiviteiten.",
    sv: "Lapplands huvudstad och porten till arktiska äventyr. Här finns Jultomtens by, utmärkta förbindelser och ett stort utbud av vinter- och sommaraktiviteter.",
  },
  saariselka: {
    fi: "Suomen pohjoisin hiihtokeskus Urho Kekkosen kansallispuiston reunalla. Moottorikelkkasafarit, revontuliretket, Kiilopään savusauna ja kullanhuuhdonta.",
    en: "Finland’s northernmost ski resort, on the edge of Urho Kekkonen National Park. Snowmobile safaris, aurora tours, the Kiilopää smoke sauna and gold panning.",
    sv: "Finlands nordligaste skidort vid kanten av Urho Kekkonens nationalpark. Skotersafari, norrskensturer, rökbastun i Kiilopää och guldvaskning.",
    de: "Finnlands nördlichstes Skigebiet am Rand des Urho-Kekkonen-Nationalparks. Schneemobil-Safaris, Polarlicht-Touren, die Rauchsauna Kiilopää und Goldwaschen.",
    es: "La estación de esquí más al norte de Finlandia, junto al parque nacional Urho Kekkonen. Motos de nieve, auroras boreales, sauna de humo y búsqueda de oro.",
    fr: "La station de ski la plus au nord de Finlande, au bord du parc national Urho Kekkonen. Motoneige, aurores boréales, sauna à fumée de Kiilopää et orpaillage.",
    it: "La stazione sciistica più a nord della Finlandia, vicino al parco nazionale Urho Kekkonen. Motoslitte, aurora boreale, sauna a fumo e ricerca dell’oro.",
    nl: "Het noordelijkste skigebied van Finland, aan de rand van nationaal park Urho Kekkonen. Sneeuwscooters, noorderlicht, de rooksauna van Kiilopää en goudpannen.",
    'pt-BR': "A estação de esqui mais ao norte da Finlândia, junto ao Parque Nacional Urho Kekkonen. Motos de neve, aurora boreal, sauna a fumaça e garimpo de ouro.",
  },
  yllas: {
    fi: "Ylläksellä on 63 rinnettä tunturin kahdella puolella, ja pisin lasku on 3 km. Vieressä on Pallas-Yllästunturin kansallispuisto. Retket ja aktiviteetit.",
    en: "Ylläs has 63 slopes on two sides of the fell, and the longest run is 3 km. Pallas-Yllästunturi National Park is next door. Tours and activities in one place.",
    sv: "Ylläs har 63 pister på två sidor av fjället, och den längsta nedfarten är 3 km. Intill ligger Pallas-Yllästunturi nationalpark. Turer och aktiviteter.",
    de: "Ylläs hat 63 Pisten auf zwei Seiten des Fjälls, die längste Abfahrt misst 3 km. Daneben liegt der Nationalpark Pallas-Yllästunturi. Touren und Aktivitäten.",
    es: "Ylläs tiene 63 pistas en los dos lados del monte, y la bajada más larga mide 3 km. Al lado está el parque nacional Pallas-Yllästunturi. Excursiones y más.",
    fr: "Ylläs compte 63 pistes sur les deux versants du mont, et la plus longue descente fait 3 km. Le parc national Pallas-Yllästunturi est à côté. Excursions.",
    it: "Ylläs ha 63 piste sui due versanti del monte, e la discesa più lunga misura 3 km. Accanto c’è il parco nazionale Pallas-Yllästunturi. Escursioni e attività.",
    nl: "Ylläs heeft 63 pistes aan twee kanten van de berg, en de langste afdaling is 3 km. Ernaast ligt het nationale park Pallas-Yllästunturi. Tours en activiteiten.",
    'pt-BR': "Ylläs tem 63 pistas nos dois lados do monte, e a descida mais longa tem 3 km. Ao lado fica o Parque Nacional Pallas-Yllästunturi. Passeios e atividades.",
  },
  tornio: {
    fi: "Jäänmurtaja Sampo ja SnowCastle-alue Kemissä talvella, Tornionjoen lohi ja Kukkolankoski kesällä. Retket ja aktiviteetit Suomen ja Ruotsin rajalla.",
    en: "The icebreaker Sampo and the SnowCastle area in Kemi in winter, Tornio River salmon and the Kukkolankoski rapids in summer. Tours on the Swedish border.",
    sv: "Isbrytaren Sampo och SnowCastle-området i Kemi på vintern, Torneälvens lax och Kukkolaforsen på sommaren. Turer och aktiviteter vid gränsen.",
    de: "Der Eisbrecher Sampo und das SnowCastle-Gelände in Kemi im Winter, Lachs im Tornio und die Stromschnellen Kukkolankoski im Sommer. Touren an der Grenze.",
    es: "El rompehielos Sampo y la zona SnowCastle de Kemi en invierno, el salmón del río Tornio y los rápidos de Kukkolankoski en verano. Excursiones en la frontera.",
    fr: "Le brise-glace Sampo et le site SnowCastle à Kemi en hiver, le saumon du Tornio et les rapides de Kukkolankoski en été. Excursions à la frontière suédoise.",
    it: "Il rompighiaccio Sampo e l’area SnowCastle a Kemi in inverno, il salmone del Tornio e le rapide di Kukkolankoski in estate. Escursioni al confine svedese.",
    nl: "De ijsbreker Sampo en het SnowCastle-gebied in Kemi in de winter, zalm in de Tornio en de stroomversnelling Kukkolankoski in de zomer. Tours aan de grens.",
    'pt-BR': "O quebra-gelo Sampo e a área SnowCastle em Kemi no inverno, o salmão do rio Tornio e as corredeiras de Kukkolankoski no verão. Passeios na fronteira.",
  },
  ruka: {
    fi: "Rukalla on 41 rinnettä, ja vieressä ovat Oulangan kansallispuisto ja Karhunkierros. Moottorikelkkasafarit, huskyretket, karhunkatselu ja koskenlasku Kuusamossa.",
    en: "Ruka has 41 slopes, with Oulanka National Park and the Karhunkierros trail next door. Snowmobile safaris, husky trips, bear watching and rafting in Kuusamo.",
    sv: "Ruka har 41 pister, och intill ligger Oulanka nationalpark och leden Karhunkierros. Skotersafari, huskyturer, björnskådning och forsränning i Kuusamo.",
    de: "Ruka hat 41 Pisten, daneben liegen der Nationalpark Oulanka und der Wanderweg Karhunkierros. Schneemobil, Huskys, Bärenbeobachtung und Rafting in Kuusamo.",
    es: "Ruka tiene 41 pistas, junto al parque nacional de Oulanka y el sendero Karhunkierros. Motos de nieve, huskies, observación de osos y rafting en Kuusamo.",
    fr: "Ruka compte 41 pistes, à côté du parc national d’Oulanka et du sentier Karhunkierros. Motoneige, huskies, observation des ours et rafting à Kuusamo.",
    it: "Ruka ha 41 piste, accanto al parco nazionale di Oulanka e al sentiero Karhunkierros. Motoslitte, husky, osservazione degli orsi e rafting a Kuusamo.",
    nl: "Ruka heeft 41 pistes, met het nationale park Oulanka en de Karhunkierros-route ernaast. Sneeuwscooters, huskytochten, beren kijken en raften in Kuusamo.",
    'pt-BR': "Ruka tem 41 pistas, ao lado do Parque Nacional de Oulanka e da trilha Karhunkierros. Motos de neve, huskies, observação de ursos e rafting em Kuusamo.",
    ja: "ルカには41本のコースがあり、すぐそばにオウランカ国立公園とカルフンキエッロスの道があります。クーサモのスノーモービル、ハスキー、クマ観察、ラフティングを紹介します。",
    ko: "루카에는 슬로프 41개가 있고 바로 옆에 오울란카 국립공원과 카르훈키에로스 트레일이 있습니다. 쿠사모의 스노모빌, 허스키, 곰 관찰, 래프팅을 소개합니다.",
    'zh-CN': "鲁卡有41条雪道，旁边就是奥兰卡国家公园和Karhunkierros徒步路线。在库萨莫可以体验雪地摩托、哈士奇雪橇、观熊和漂流。",
  },
  posio: {
    'zh-CN': "以 Riisitunturi 国家公园壮观的雪冠树木和 Korouoma 峡谷的冰封瀑布闻名。远离人迹，纯粹荒野。从罗瓦涅米或 Ruka 出发，当天往返最方便。",
  },
};

const CATEGORY_META: Record<string, Partial<Record<Lang, string>>> = {
  adventure: {
    'zh-CN': "雪地摩托探险之旅、冰上卡丁车、攀冰、河流漂流和野外生存课程。在北极荒野中点燃肾上腺素。拉普兰的探险多半靠引擎，或者离不开冰。",
  },
  animals: {
    'zh-CN': "哈士奇雪橇、参观驯鹿农场、观赏野生棕熊以及 Ranua 动物园的北极熊。与北极令人惊叹的动物近距离相遇。棕熊观察屋位于 Kuusamo 以东的森林里。",
  },
  culture: {
    'zh-CN': "萨米博物馆、圣诞老人村、冰雪酒店、淘金、紫水晶矿，以及迷人的北极遗产。萨米文化最好的入口是 Inari 的 Siida 和 Levi 的 Samiland。",
    ko: "사미 박물관, 산타클로스 마을, 아이스 호텔, 사금 채취, 자수정 광산, 북극의 매혹적인 유산. 사미 문화는 이나리의 시이다와 레비의 사미란드가 가장 좋은 입구입니다.",
  },
  'northern-lights': {
    'zh-CN': "专人带领的极光追逐、摄影之旅、雪地摩托追光，以及在舞动光幕下的雪鞋探险。这里的极光行程是追，而不是找个观景台。向导盯着云量预报和活动指数，把车开向当晚看起来最有戏的那片天空缺口。",
    ko: "가이드 오로라 헌트, 사진 투어, 스노모빌 오로라 추적, 춤추는 빛 아래의 스노슈 원정. 이곳의 오로라 투어는 전망대가 아니라 사냥입니다.",
  },
  wellness: {
    'zh-CN': "拉普兰的烟熏桑拿、冰泳、北极漂浮和水疗护理。这里介绍在哪里可以蒸桑拿、下冰水，以及怎样提前预订时段。",
    ko: "라플란드의 스모크 사우나, 얼음물 수영, 북극 플로팅, 스파 트리트먼트. 사우나와 얼음물을 체험할 수 있는 곳과 예약 방법을 안내합니다.",
  },
  summer: {
    'zh-CN': "午夜阳光下的徒步、皮划艇、漂流、山地自行车、垂钓、采摘浆果，以及在无尽北极日光下的高尔夫。夏天把同一片风景变成徒步、划桨和骑行的场地。",
    ko: "백야 트레킹, 카약, 강 래프팅, 산악 자전거, 낚시, 베리 따기, 끝없는 북극 일광 아래의 골프. 여름이 되면 같은 풍경이 트레킹과 패들링, 자전거의 무대로 바뀝니다.",
  },
  food: {
    ja: "コタの炉を囲む夕食、ガイドと行くベリーやキノコ摘み、クッコランコスキのホワイトフィッシュ。ラップランドの食の体験を季節ごとに紹介します。",
    'zh-CN': "在kota小屋的炉火旁用晚餐，跟随向导采摘浆果和蘑菇，品尝Kukkolankoski激流的白鲑。按季节介绍拉普兰的美食体验。",
    ko: "코타의 모닥불 옆 저녁 식사, 가이드와 함께하는 베리와 버섯 채집, 쿠콜란코스키의 화이트피시. 라플란드의 음식 체험을 계절별로 소개합니다.",
  },
  'winter-sports': {
    'zh-CN': "高山滑雪、越野滑雪、单板滑雪、雪地胖胎车、雪鞋徒步和滑冰。Ounasvaara、莱维、于拉斯、鲁卡、皮哈和Suomu都有缆车运行。",
  },
};

/** Meta description of /destinations/<slug> in `lang`. */
export function destinationMetaDescription(slug: string, description: string, lang: Lang): string {
  return fitMetaDescription(DESTINATION_META[slug]?.[lang] ?? description, lang);
}

/** Meta description of /categories/<slug> in `lang`. */
export function categoryMetaDescription(slug: string, description: string, lang: Lang): string {
  return fitMetaDescription(CATEGORY_META[slug]?.[lang] ?? description, lang);
}
