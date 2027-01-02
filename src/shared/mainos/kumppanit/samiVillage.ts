// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosTiedot } from '../Mainos';
import { HUBIN_ALKU, LUE_JUTTU, kuva, type Kieli, type Kielilla } from '../sanat';

interface Teksti { otsikko: string; lause: string; kenelle: readonly [string, string]; paikka: string; varaus: readonly [string, string]; nappi: string; alt: string }
const TEKSTI: Kielilla<Teksti> = {
  fi: { otsikko: 'Kuuntele joikua kodassa Nellimissä', lause: 'Inarinsaamelainen Kessijärven Helmin Teija kertoo saamelaisuudesta ja joikaa Inarijärven rannalla.', paikka: 'Paikka', kenelle: ['Kenelle', 'Ryhmä tai pari'], varaus: ['Esitys', 'Tilauksesta'], nappi: 'Pyydä tarjous', alt: 'Kessijärven Helmin Teija ja rumpu, takana koivuja ja vettä' },
  en: { otsikko: 'Listen to yoik in a kota in Nellim', lause: 'Kessijärven Helmin Teija, an Inari Sámi, talks about Sámi culture and yoiks on the shore of Lake Inari.', paikka: 'Place', kenelle: ['For', 'Group, couple'], varaus: ['Performance', 'On request'], nappi: 'Request a quote', alt: 'Kessijärven Helmin Teija with a drum, birches and water behind' },
  sv: { otsikko: 'Lyssna på jojk i en kåta i Nellim', lause: 'Enaresamen Kessijärven Helmin Teija berättar om det samiska och jojkar vid Enare träsk.', paikka: 'Plats', kenelle: ['För', 'Grupp eller par'], varaus: ['Föreställning', 'På beställning'], nappi: 'Begär offert', alt: 'Kessijärven Helmin Teija med en trumma, björkar och vatten bakom' },
  de: { otsikko: 'Hören Sie Joik in einer Kota in Nellim', lause: 'Die Inarisamin Kessijärven Helmin Teija erzählt von der samischen Kultur und joikt am Ufer des Inarisees.', paikka: 'Ort', kenelle: ['Für', 'Gruppe, Paar'], varaus: ['Vorstellung', 'Auf Anfrage'], nappi: 'Angebot anfragen', alt: 'Kessijärven Helmin Teija mit Trommel, dahinter Birken und Wasser' },
  nl: { otsikko: 'Luister naar joik in een kota in Nellim', lause: 'De Inari-Samische Kessijärven Helmin Teija vertelt over de Samische cultuur en joikt aan het Inarimeer.', paikka: 'Plaats', kenelle: ['Voor', 'Groep of stel'], varaus: ['Voorstelling', 'Op aanvraag'], nappi: 'Offerte aanvragen', alt: 'Kessijärven Helmin Teija met een trommel, berken en water erachter' },
  fr: { otsikko: 'Écoutez le yoik dans une kota à Nellim', lause: 'Kessijärven Helmin Teija, Samie d’Inari, parle de la culture samie et chante le yoik au bord du lac Inari.', paikka: 'Lieu', kenelle: ['Pour', 'Groupe, couple'], varaus: ['Spectacle', 'Sur demande'], nappi: 'Demander un devis', alt: 'Kessijärven Helmin Teija avec un tambour, des bouleaux et de l’eau derrière' },
  it: { otsikko: 'Ascolti lo joik in una kota a Nellim', lause: 'Kessijärven Helmin Teija, sami di Inari, parla della cultura sami e canta lo joik sulla riva del lago Inari.', paikka: 'Luogo', kenelle: ['Per', 'Gruppi, coppie'], varaus: ['Spettacolo', 'Su richiesta'], nappi: 'Richiedi un preventivo', alt: 'Kessijärven Helmin Teija con un tamburo, dietro betulle e acqua' },
  es: { otsikko: 'Escuche yoik en una kota de Nellim', lause: 'Kessijärven Helmin Teija, sami de Inari, habla de la cultura sami y canta yoik a orillas del lago Inari.', paikka: 'Lugar', kenelle: ['Para', 'Grupo o pareja'], varaus: ['Espectáculo', 'Por encargo'], nappi: 'Solicitar presupuesto', alt: 'Kessijärven Helmin Teija con un tambor, detrás abedules y agua' },
  'pt-BR': { otsikko: 'Ouça yoik numa kota em Nellim', lause: 'Kessijärven Helmin Teija, sámi de Inari, fala sobre o que é ser sámi e canta yoik à beira do lago Inari.', paikka: 'Local', kenelle: ['Para', 'Grupo ou casal'], varaus: ['Apresentação', 'Sob pedido'], nappi: 'Pedir orçamento', alt: 'Kessijärven Helmin Teija com um tambor, bétulas e água ao fundo' },
  ja: { otsikko: 'ネッリムのコタで、ヨイクを聴いてみませんか', lause: 'イナリ・サーミの Kessijärven Helmin Teija さんが、イナリ湖のほとりでサーミのことを語り、ヨイクを歌います。', paikka: '場所', kenelle: ['対象', '団体・二人'], varaus: ['公演', '予約制'], nappi: '見積もりを依頼', alt: '太鼓を持つ Kessijärven Helmin Teija さん、後ろに白樺と水辺' },
  ko: { otsikko: '넬림의 코타에서 요이크를 들어 보세요', lause: '이나리 사미인 Kessijärven Helmin Teija 씨가 이나리 호숫가에서 사미에 대해 이야기하고 요이크를 부릅니다.', paikka: '장소', kenelle: ['대상', '단체, 두 사람'], varaus: ['공연', '주문 예약'], nappi: '견적 요청', alt: '북을 든 Kessijärven Helmin Teija 씨, 뒤로 자작나무와 물가' },
  'zh-CN': { otsikko: '来内利姆的科塔（kota）聆听约伊克', lause: '伊纳里萨米人 Kessijärven Helmin Teija 在伊纳里湖畔讲述萨米文化，并唱约伊克。', paikka: '地点', kenelle: ['对象', '团体或两人'], varaus: ['表演', '需预约'], nappi: '申请报价', alt: '手持鼓的 Kessijärven Helmin Teija，身后是白桦和水面' },
};

export function samiVillage(sid: string, lang: Kieli): MainosTiedot {
  const t = TEKSTI[lang];
  const nappi = { teksti: t.nappi, href: `https://go.laplandvibes.com/go/samivillage?sid=${encodeURIComponent(sid)}&dest=${encodeURIComponent(`https://www.samivillage.fi/${lang === 'fi' ? 'fi' : 'en'}/`)}`, avain: 'samivillage', sid };
  return {
    nimi: 'Sámi Village', premium: true, kuvaLinkkina: true,
    kuva: kuva('sami-village-teija', 925, t.alt, '45% 30%'),
    otsikko: t.otsikko, lause: t.lause,
    tiedot: [[t.paikka, 'Nellim'], t.kenelle, t.varaus],
    nappi,
    logot: [{ src: '/images/partners/samivillage.png', nimi: 'Sámi Village', w: 398, h: 374, k: 48 }],
    pienetLinkit: [{ teksti: LUE_JUTTU[lang], href: `https://laplandvibes.com/${HUBIN_ALKU[lang]}blog/sami-village-nellim/`, juttu: true }],
  };
}
