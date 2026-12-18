import type { Lang } from '../i18n/useLang';

/**
 * Missä retki oikeasti on, kun se on muualla kuin kohdesivu, jonka listalla kortti on (Hero 18.12.2026: Ranuan eläinpuiston
 * kortissa luki Rovaniemi). Kortti pysyy kohdesivunsa listalla (`destinationSlug`), koska retkelle lähdetään sieltä; vain paikan nimi
 * muuttuu. `slug` = sivuston oma kohdesivu samasta paikasta. Ilman sitä nimi on tekstiä, koska Ranualla, Lainiolla, Tankavaaralla,
 * Kuusamolla ja Kirkenesillä ei ole kohdesivua. Testi: scripts/kortin-paikka.test.mjs.
 */
export interface KortinPaikka { nimi: Partial<Record<Lang, string>> & { en: string }; slug?: string }

const RANUA: KortinPaikka = { nimi: { en: 'Ranua', ja: 'ラヌア', ko: '라누아', 'zh-CN': '拉努阿' } };
const LAINIO: KortinPaikka = { nimi: { en: 'Lainio', ja: 'ライニオ', ko: '라이니오' } };
const TANKAVAARA: KortinPaikka = { nimi: { en: 'Tankavaara', ja: 'タンカヴァーラ', ko: '탄카바라' } };
const KUUSAMO: KortinPaikka = { nimi: { en: 'Kuusamo', ja: 'クーサモ', ko: '쿠사모', 'zh-CN': '库萨莫' } };
const KIRKENES: KortinPaikka = { nimi: { en: 'Kirkenes', ja: 'キルケネス', ko: '키르케네스', 'zh-CN': '希尔克内斯' } };
/** Kohdesivun nimi on "Tornio, Haaparanta ja Kemi", joten linkki vie oikealle sivulle. */
const KEMI: KortinPaikka = { nimi: { en: 'Kemi', ja: 'ケミ', ko: '케미', 'zh-CN': '凯米' }, slug: 'tornio' };

export const KORTIN_PAIKKA: Record<string, KortinPaikka | { slug: string }> = {
  'rov-ranua-zoo': RANUA,
  'lev-snowvillage': LAINIO,
  'yll-lainio-snow': LAINIO,
  'saa-gold-panning': TANKAVAARA,
  'ruk-bear-watching': KUUSAMO,
  'tor-icebreaker': KEMI,
  'tor-snowcastle': KEMI,
  'act-kingcrab-kirkenes-saariselka': KIRKENES,
  'act-kingcrab-rib-kirkenes': KIRKENES,
  // Kohdesivu on olemassa: nimi tulee siltä lukijan kielellä.
  'saa-amethyst-mine': { slug: 'pyha-luosto' },
  'ruk-ice-climbing': { slug: 'posio' },
};
