// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosKuva, MainosLogo, MainosTiedot, MainosTuote } from '../Mainos';
import type { Kieli, Kielilla } from '../sanat';

export type MajoitusKumppani = 'sembo' | 'trip' | 'lomarengas';
const LOGO: Record<MajoitusKumppani, MainosLogo> = {
  sembo: { src: '/images/partners/sembo.webp', nimi: 'Sembo', w: 590, h: 156, k: 22 },
  trip: { nimi: 'Trip.com', w: 1, h: 1, k: 22 },
  lomarengas: { src: '/images/partners/lomarengas.png', nimi: 'Lomarengas', w: 472, h: 150, k: 34 },
};
export const majoitusKumppanit = (lang: Kieli, mokkeja: boolean, hotelleja = true): MajoitusKumppani[] => [
  ...(hotelleja ? ((lang === 'en' ? ['sembo', 'trip'] : ['fi', 'sv', 'de'].includes(lang) ? ['sembo'] : ['trip']) as MajoitusKumppani[]) : []), ...(mokkeja ? (['lomarengas'] as const) : []),
];

interface Teksti { otsikko: string; lause: string; ja: string; alue: string; tyypit: readonly [string, string]; varaus: readonly [string, string]; alt: string }
const TEKSTI: Kielilla<Teksti> = {
  fi: { otsikko: 'Missä haluat yöpyä?', lause: 'Lasi-iglu, hotelli tai oma mökki läheltä retkiä.', ja: 'ja', alue: 'Alue', tyypit: ['Yöpaikat', 'Hotelli, mökki'], varaus: ['Varaus', 'Verkossa'], alt: 'Lumisia mökkejä metsässä iltahämärässä' },
  en: { otsikko: 'Where would you like to stay?', lause: 'A glass igloo, a hotel or your own cabin near the tours.', ja: 'and', alue: 'Area', tyypit: ['Stays', 'Hotels, cabins'], varaus: ['Booking', 'Online'], alt: 'Snowy cabins in the forest at dusk' },
  sv: { otsikko: 'Var vill du bo?', lause: 'En glasiglo, ett hotell eller en egen stuga nära turerna.', ja: 'och', alue: 'Område', tyypit: ['Boenden', 'Hotell, stuga'], varaus: ['Bokning', 'Online'], alt: 'Snöiga stugor i skogen i skymningen' },
  de: { otsikko: 'Wo möchten Sie übernachten?', lause: 'Glas-Iglu, Hotel oder eine eigene Hütte in der Nähe der Touren.', ja: 'und', alue: 'Region', tyypit: ['Unterkünfte', 'Hotel, Hütte'], varaus: ['Buchung', 'Online'], alt: 'Verschneite Hütten im Wald in der Abenddämmerung' },
  nl: { otsikko: 'Waar wilt u overnachten?', lause: 'Een glazen iglo, een hotel of een eigen hut dicht bij de tours.', ja: 'en', alue: 'Regio', tyypit: ['Verblijven', 'Hotel, hut'], varaus: ['Boeking', 'Online'], alt: 'Besneeuwde hutten in het bos in de schemering' },
  fr: { otsikko: 'Où souhaitez-vous dormir ?', lause: 'Un igloo de verre, un hôtel ou votre propre chalet près des excursions.', ja: 'et', alue: 'Région', tyypit: ['Logements', 'Hôtel, chalet'], varaus: ['Réservation', 'En ligne'], alt: 'Chalets enneigés dans la forêt au crépuscule' },
  it: { otsikko: 'Dove vuole dormire?', lause: 'Un igloo di vetro, un hotel o una baita tutta Sua vicino alle escursioni.', ja: 'e', alue: 'Zona', tyypit: ['Alloggi', 'Hotel, baita'], varaus: ['Prenotazione', 'Online'], alt: 'Baite innevate nel bosco al crepuscolo' },
  es: { otsikko: '¿Dónde quiere alojarse?', lause: 'Un iglú de cristal, un hotel o una cabaña propia cerca de las excursiones.', ja: 'y', alue: 'Zona', tyypit: ['Alojamientos', 'Hotel, cabaña'], varaus: ['Reserva', 'En línea'], alt: 'Cabañas nevadas en el bosque al anochecer' },
  'pt-BR': { otsikko: 'Onde você quer se hospedar?', lause: 'Um iglu de vidro, um hotel ou uma cabana só sua perto dos passeios.', ja: 'e', alue: 'Região', tyypit: ['Hospedagens', 'Hotel, cabana'], varaus: ['Reserva', 'On-line'], alt: 'Cabanas com neve na floresta ao anoitecer' },
  ja: { otsikko: 'どこに泊まりますか？', lause: 'ガラスイグルー、ホテル、一棟貸しのコテージをツアーの近くで。', ja: 'と', alue: '地域', tyypit: ['宿', 'ホテル・小屋'], varaus: ['予約', 'オンライン'], alt: '夕暮れの森に建つ雪のコテージ' },
  ko: { otsikko: '어디에서 묵으시겠어요?', lause: '투어와 가까운 유리 이글루, 호텔, 독채 오두막입니다.', ja: '및', alue: '지역', tyypit: ['숙소', '호텔, 오두막'], varaus: ['예약', '온라인'], alt: '해 질 녘 숲속의 눈 덮인 오두막' },
  'zh-CN': { otsikko: '您想住在哪里？', lause: '离行程近的玻璃冰屋、酒店或独栋小屋。', ja: '和', alue: '地区', tyypit: ['住宿', '酒店、小屋'], varaus: ['预订', '在线'], alt: '暮色中森林里的积雪小屋' },
};
export const MAJOITUSKUVA = { src: '/images/hotels/winter-cabins-forest-768.webp', srcSet: '/images/hotels/winter-cabins-forest-768.webp 768w, /images/hotels/winter-cabins-forest.webp 1200w', w: 1200, h: 800, avain: '/images/hotels/winter-cabins-forest.webp' };

export interface MajoitusOsat {
  lang: Kieli;
  kumppanit: readonly MajoitusKumppani[];
  nappi: { teksti: string; href: string; sid: string };
  kohteet?: readonly (MainosTuote | null)[];
  alue?: string;
  otsikko?: string;
}
export function majoitus({ lang, kumppanit, nappi, kohteet, alue, otsikko }: MajoitusOsat): MainosTiedot {
  const t = TEKSTI[lang], k: MainosKuva = { src: MAJOITUSKUVA.src, srcSet: MAJOITUSKUVA.srcSet, w: MAJOITUSKUVA.w, h: MAJOITUSKUVA.h, alt: t.alt, kohta: '40% 50%' };
  const nimet = kumppanit.map((x) => LOGO[x].nimi);
  const asia = lang === 'ja' || lang === 'zh-CN';
  return {
    nimi: nimet.length < 2 ? nimet[0] : `${nimet.slice(0, -1).join(asia ? '、' : ', ')}${asia ? '' : ' '}${t.ja}${asia ? '' : ' '}${nimet[nimet.length - 1]}`,
    kuva: k, otsikko: otsikko ?? t.otsikko, lause: t.lause,
    ...(kohteet ? { kohteet } : { tiedot: [alue ? [t.alue, alue] : null, t.tyypit, t.varaus] as const }),
    nappi: { ...nappi, avain: 'hotels' },
    // Kolmas nimi lukee merkinnässä, mutta napin viereen mahtuu kaksi.
    logot: kumppanit.filter((x) => kumppanit.length < 3 || x !== 'trip').map((x) => LOGO[x]),
  };
}
