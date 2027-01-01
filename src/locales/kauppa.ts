import type { CategoryGuide } from '../data/guideI18n';
import type { Lang } from '../i18n/useLang';
import type { KauppaLaji, KauppaPaikka } from '../data/kauppa';
import type { Lisasana } from '../data/retkiTiedot';
import type { Jarjestys, KestoValinta, Luovuttu } from '../lib/kauppa';
import { KUMPPANILINKKI } from '../i18n/kumppanilinkki';
import PAIKAT_FI from './kauppa/paikatFi';
import { TANAAN_FI, type TanaanTekstit } from '../shared/tanaan/tekstit';

/**
 * Retkikaupan tekstit. Suomi on tässä, muut kielet tiedostoissa locales/kauppa/<kieli>.ts, ja ne ladataan vain lukijan kielellä (App.tsx, CopyGate).
 * {n} on määrä, {x} luettelo, {pvm} päivä ja {nimi} retken nimi.
 */
export interface KauppaCopy {
  /** Alku näkyy vain tabletista ylöspäin, jotta puhelimella on yksi rivi. */
  mita: string; missa: string; milloin: string; hinta: string;
  kaikkiLajit: string; kokoLappi: string; milloinVain: string; eiRajaa: string;
  nayta: { yksi: string; monta: string };
  retkia: { yksi: string; monta: string };
  jarjestys: string; jarj: Record<Jarjestys, string>;
  kesto: string; kestot: Record<KestoValinta | 'all', string>;
  /** Tuloksen otsikko: laji sanana, kuukausi lauseessa ({kk}) sekä kesto ja hinta rajana ({x}). */
  lajinRetkia: Record<KauppaLaji, { yksi: string; monta: string }>; kuussa: string; kestoRajana: string; hintaRajana: string;
  tyhjenna: string; lajit: string;
  /** Valintapaneelit (shared/valitsin): otsikot kysymyksinä, sulkeminen ja nappi, jossa {x} on tulos. */
  kysy: { mita: string; missa: string; milloin: string; kesto: string; hinta: string }; sulje: string; naytaX: string; naytaLahimmat: string;
  /** Kun tarkkoja osumia ei ole. */
  lahin: string; luovuttu: Record<Luovuttu, string>; ja: string;
  hintarajasta: string;
  /** Kortin toinen tietoruutu (data/retkiTiedot.ts). Enintään noin 14 merkkiä, jotta se mahtuu puhelimen kapeaan korttiin. */
  lisatieto: Record<Lisasana, string>; ikaraja: string;
  alkaen: string; henkilo: string; valitseKesto: string;
  varaa: string; katsoHinta: string; varaaNimi: string; kumppanilinkki: string;
  /** Omat retket ensin, muut listana, järjestyksen peruste ja kutsu yritykselle (Vesa 1.1.2027). */
  omatJohdanto: string; vastaa24: string; muutOtsikko: string; muutJohdanto: string; katso: string; omatEnsin: string; kutsu: string; kutsuLinkki: string;
  lisaa: string; kaikki: string;
  /** Napit muilta sivuilta kauppaan. Teksti sanoo, mitä avautuu. */
  katsoRetket: string; katsoPaikanRetket: string; yovy: string; kohde: { johdanto: string; kesalla: string; talvella: string; loputTalvella: { yksi: string; monta: string }; loputKesalla: { yksi: string; monta: string }; nahtavaa: string; nahtavaaJohdanto: string; sivulle: string; ennenMatkaa: string; milloin: string; perille: string; yot: string; vinkit: string }; muitaAktiviteetteja: string; joistaValita: string;
  alaviite: string;
  laji: Record<KauppaLaji, string>;
  paikka: Record<KauppaPaikka, string>;
  /** Paikan nimi lauseessa: missä, minne ja kenen. Avain lappi on koko alue. */
  sijat: Record<KauppaPaikka | 'lappi', { missa: string; minne: string; kenen: string }>;
  /** Otsikon sanajärjestys kielen mukaan: {x} on määrä, {missa} paikka ja {kk} kuukausi lauseessa. */
  otsikko: string; otsikkoKk: string;
  /** Lähtöpaikka kortissa ({p}) ja luettelon välimerkki. */
  lahto: string; pilkku: string;
  /** Muut kuin suomi: retken nimi tuotenumerolla ja data/kauppa.ts:n `missa` käännettynä. Suomenkieliset ovat datassa. */
  nimet?: Record<string, string>; missat?: Record<string, string>;
  /** Muut kuin suomi: kategoriasivun ryhmät (data/lajiKauppa.ts) ja paikkaosion otsikko. Suomenkieliset ovat data/guides.fi.ts:ssä. */
  ryhmat?: Record<string, NonNullable<CategoryGuide['kortit']>>; paikatTeksti?: Record<string, { otsikko: string; johdanto: string }>;
  /** Kohdesivun neljä riviä: talvi, kesä, perille ja kesto. Tiedot ovat data/guides-oppaista. */
  rivit: Record<string, readonly [string, string, string, string]>;
  /** Nähtävyyden nimi ja yksi lause: mitä ja kenelle (data/kohdeNahtavaa.ts). */
  nahtavat: Record<string, { nimi: string; tieto: string }>; maksuton: string;
  lista: { title: string; description: string; h1: string; lead: string };
  oppaat: { otsikko: string; johdanto: string };
  /** Kategoriasivun oppaan kolme kohtaa. */
  opas: { valinta: string; milloin: string; mukaan: string; kalastus: string };
  tanaan: TanaanTekstit;
  /** Mitä tänään -osion otsikko, kun vapaat lähdöt ovat huomenna tai myöhemmin, ja lause paikasta, josta lähtöjä ei lueta. */
  mitaHuomenna: string; seuraavatVapaat: string; vapaana: { yksi: string; monta: string }; eiLahtoja: string;
  /** Tuisku eläinten sivulla: kehote omaan listaan. */
  tuisku: { teksti: string; nappi: string; huom: string };
}

const fi: KauppaCopy = {
  mita: 'Mitä', missa: 'Missä', milloin: 'Milloin', hinta: 'Hinta enintään',
  kaikkiLajit: 'Kaikki retket', kokoLappi: 'Koko Lappi', milloinVain: 'Milloin vain', eiRajaa: 'Ei ylärajaa',
  nayta: { yksi: 'Näytä {n} retki', monta: 'Näytä {n} retkeä' },
  retkia: { yksi: '{n} retki', monta: '{n} retkeä' },
  jarjestys: 'Järjestys', jarj: { best: 'Suositellut', popular: 'Suosituimmat', price: 'Halvin ensin', time: 'Lyhin ensin' },
  kesto: 'Kesto', kestot: { all: 'Kaikki kestot', short: 'Enintään 2 h', half: '2–5 h', day: 'Yli 5 h' },
  lajinRetkia: {
    husky: { yksi: '{n} huskyretki', monta: '{n} huskyretkeä' }, reindeer: { yksi: '{n} pororetki', monta: '{n} pororetkeä' }, snowmobile: { yksi: '{n} kelkkaretki', monta: '{n} kelkkaretkeä' },
    aurora: { yksi: '{n} revontuliretki', monta: '{n} revontuliretkeä' }, snowshoe: { yksi: '{n} lumikenkäretki', monta: '{n} lumikenkäretkeä' }, skiing: { yksi: '{n} hiihtoretki', monta: '{n} hiihtoretkeä' },
    fishing: { yksi: '{n} kalastusretki', monta: '{n} kalastusretkeä' }, sauna: { yksi: '{n} saunaretki', monta: '{n} saunaretkeä' }, food: { yksi: '{n} ruokaretki', monta: '{n} ruokaretkeä' },
    culture: { yksi: '{n} kulttuuriretki', monta: '{n} kulttuuriretkeä' }, ice: { yksi: '{n} retki jäälle tai lumelle', monta: '{n} retkeä jäälle ja lumelle' }, nature: { yksi: '{n} luontoretki', monta: '{n} luontoretkeä' },
  },
  kuussa: '{kk}ssa', kestoRajana: 'kesto {x}', hintaRajana: 'hinta enintään {x}\u00A0€',
  tyhjenna: 'Tyhjennä valinnat', lajit: 'Valitse retken laji',
  kysy: { mita: 'Mitä haluat tehdä?', missa: 'Minne olet menossa?', milloin: 'Milloin tulet?', kesto: 'Kuinka pitkä retki?', hinta: 'Mihin hintaan?' },
  sulje: 'Sulje', naytaX: 'Näytä {x}', naytaLahimmat: 'Näytä lähimmät retket',
  lahin: 'Näillä valinnoilla ei löytynyt retkeä. Tässä ovat lähimmät, kun {x} jätetään pois.',
  luovuttu: { max: 'hintaraja', time: 'kesto', month: 'kuukausi', place: 'paikka', kind: 'laji' }, ja: 'ja',
  hintarajasta: 'Mukana ovat vain retket, joiden hinnan olemme lukeneet.',
  lisatieto: { ajat: 'Ajat itse', lounas: 'Lounas mukana', juoma: 'Kuuma juoma', grilli: 'Grilliruoka', aamiainen: 'Aamiainen', maistiaiset: 'Neljä maistiaista', ryhma8: 'Enintään 8 henkeä', kuljetus: 'Kuljetus mukana', alle7: 'Alle 7 v ilmaiseksi', paiva: 'Koko päivä' }, ikaraja: 'Ikäraja {n} v',
  alkaen: 'alkaen', henkilo: 'henkilö', valitseKesto: 'Valitse kesto',
  varaa: 'Varaa', katsoHinta: 'Katso hinta ja\u00A0varaa', varaaNimi: 'Varaa GetYourGuidessa, {nimi}', kumppanilinkki: 'Mainoslinkki',
  omatJohdanto: 'Yritys myy ja järjestää retken itse.', vastaa24: 'Vastaus 24 tunnissa.', muutOtsikko: 'Muita retkiä', muutJohdanto: 'Varaus GetYourGuidessa. Mainoslinkkejä.', katso: 'Katso',
  omatEnsin: 'Suoraan yritykseltä varattavat näkyvät ensin.', kutsu: 'Järjestätkö retkiä täällä?', kutsuLinkki: 'Tuo retkesi listan alkuun',
  lisaa: 'Näytä lisää retkiä', kaikki: 'Näytä kaikki {n} retkeä',
  katsoRetket: 'Katso retket {missa}', katsoPaikanRetket: 'Katso {kenen} retket', yovy: 'Yövy {missa}',
  kohde: {
    johdanto: 'Valitse laji, niin näet vain ne retket.', kesalla: 'Kesällä', talvella: 'Talvella', loputTalvella: { yksi: 'Näytä vielä yksi talviretki', monta: 'Näytä loput {n} talviretkeä' }, loputKesalla: { yksi: 'Näytä vielä yksi kesäretki', monta: 'Näytä loput {n} kesäretkeä' },
    nahtavaa: 'Nähtävää {missa}', nahtavaaJohdanto: '{kenen} nähtävyydet, joihin pääset ilman retkeä.', sivulle: 'Avaa paikan oma sivu',
    ennenMatkaa: 'Mitä tehdä {missa} ja milloin', milloin: 'Talvi ja kesä', perille: 'Perille ja liikkumaan', yot: 'Montako yötä riittää?', vinkit: 'Vinkit paikan päälle',
  }, muitaAktiviteetteja: 'Selaa muita aktiviteetteja', joistaValita: '{x}, joista valita',
  alaviite: 'Hinnat on katsottu GetYourGuidesta {pvm}, eikä niissä ole mukana tarjouksia. Varaat retken siellä ja näet lopullisen hinnan ja vapaat ajat ennen maksua. Kuva näyttää retken lajin, ei aina samaa retkeä.',
  laji: {
    husky: 'Husky', reindeer: 'Porot', snowmobile: 'Kelkat', aurora: 'Revontulet', snowshoe: 'Lumikengät', skiing: 'Hiihto', fishing: 'Kalastus',
    sauna: 'Sauna', food: 'Ruoka', culture: 'Kulttuuri', ice: 'Jää ja lumi', nature: 'Luonto',
  },
  paikka: {
    rovaniemi: 'Rovaniemi', levi: 'Levi', yllas: 'Ylläs', saariselka: 'Saariselkä', inari: 'Inari', ruka: 'Ruka', posio: 'Posio', tornio: 'Tornio ja Kemi',
    'pyha-luosto': 'Pyhä ja Luosto', kilpisjarvi: 'Kilpisjärvi', kirkkoniemi: 'Kirkkoniemi',
  },
  sijat: {
    lappi: { missa: 'Lapissa', minne: 'Lappiin', kenen: 'Lapin' },
    rovaniemi: { missa: 'Rovaniemellä', minne: 'Rovaniemelle', kenen: 'Rovaniemen' },
    levi: { missa: 'Levillä', minne: 'Leville', kenen: 'Levin' },
    yllas: { missa: 'Ylläksellä', minne: 'Ylläkselle', kenen: 'Ylläksen' },
    saariselka: { missa: 'Saariselällä', minne: 'Saariselälle', kenen: 'Saariselän' },
    inari: { missa: 'Inarissa', minne: 'Inariin', kenen: 'Inarin' },
    ruka: { missa: 'Rukalla', minne: 'Rukalle', kenen: 'Rukan' },
    posio: { missa: 'Posiolla', minne: 'Posiolle', kenen: 'Posion' },
    tornio: { missa: 'Torniossa ja Kemissä', minne: 'Tornioon ja Kemiin', kenen: 'Tornion ja Kemin' },
    'pyha-luosto': { missa: 'Pyhällä ja Luostolla', minne: 'Pyhälle ja Luostolle', kenen: 'Pyhän ja Luoston' },
    kilpisjarvi: { missa: 'Kilpisjärvellä', minne: 'Kilpisjärvelle', kenen: 'Kilpisjärven' },
    kirkkoniemi: { missa: 'Kirkkoniemessä', minne: 'Kirkkoniemeen', kenen: 'Kirkkoniemen' },
  },
  otsikko: '{x} {missa}', otsikkoKk: '{x} {missa} {kk}', lahto: 'lähtö {p}', pilkku: ', ',
  ...PAIKAT_FI,
  lista: {
    title: 'Retket Lapissa. Vertaa husky-, poro- ja revontuliretkiä',
    description: 'Selaa Lapin retkiä ja rajaa ne lajin, paikan, kuukauden ja hinnan mukaan. Huskyt, porot, moottorikelkat, revontulet ja kalastus samassa listassa.',
    h1: 'Retket Lapissa',
    lead: 'Rajaa retket lajin, paikan, kuukauden ja hinnan mukaan.',
  },
  opas: { valinta: 'Näin valitset', milloin: 'Milloin kannattaa lähteä?', mukaan: 'Ota mukaan', kalastus: 'Katso kalastusluvat ja säännöt' },
  oppaat: { otsikko: 'Oppaat lajeittain', johdanto: 'Lue ennen varausta, mitä retkellä tapahtuu ja milloin sinne kannattaa lähteä.' },
  tanaan: TANAAN_FI,
  mitaHuomenna: 'Mitä huomenna?', seuraavatVapaat: 'Seuraavat vapaat retket',
  vapaana: { yksi: '{paikka} {n}\u00A0vapaa lähtö, hinta\u00A0{x}', monta: '{paikka} {n}\u00A0vapaata lähtöä alkaen\u00A0{x}' },
  eiLahtoja: 'Emme näe vapaita lähtöjä {missa}. Lähin paikka, josta näemme ne, on {lahin}.',
  tuisku: { teksti: 'Vertaa huskyretkien hintoja ja varaa heti.', nappi: 'Katso huskyretket', huom: 'Tuisku on LaplandVibesin tekoälyhahmo.' },
};

/** Kielitiedoston muoto: mainoslinkin sana tulee verkoston yhteisestä luettelosta (i18n/kumppanilinkki.ts). */
export type KauppaTekstit = Omit<KauppaCopy, 'kumppanilinkki' | 'tanaan'> & { tanaan: Omit<TanaanTekstit, 'kumppanilinkki'> };
const KAUPPA: Partial<Record<Lang, KauppaCopy>> = { fi };
const loaders: Record<Exclude<Lang, 'fi'>, () => Promise<{ default: KauppaTekstit }>> = {
  en: () => import('./kauppa/en'), de: () => import('./kauppa/de'), ja: () => import('./kauppa/ja'), es: () => import('./kauppa/es'), 'pt-BR': () => import('./kauppa/ptBR'), 'zh-CN': () => import('./kauppa/zhCN'),
  ko: () => import('./kauppa/ko'), fr: () => import('./kauppa/fr'), it: () => import('./kauppa/it'), nl: () => import('./kauppa/nl'), sv: () => import('./kauppa/sv'),
};
/**
 * Kielet, joilla kauppa on julki (Vesa 1.1.2027 "kauppa kyllä", Hero: kaikki 12 kerralla). Luettelosta poistettu kieli palaa entisiin
 * sivuihin. Silloin reitille /tours tarvitaan luettelo `locales` (scripts/routes.json), jotta tyhjää sivua ei rakenneta.
 */
export const KAUPAN_KIELET: readonly Lang[] = ['fi', 'en', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];
export const isKauppaLoaded = (lang: Lang): boolean => KAUPPA[lang] !== undefined || !KAUPAN_KIELET.includes(lang);
export async function loadKauppa(lang: Lang): Promise<void> {
  if (lang === 'fi' || KAUPPA[lang] || !KAUPAN_KIELET.includes(lang)) return;
  const t = (await loaders[lang]()).default;
  KAUPPA[lang] = { ...t, kumppanilinkki: KUMPPANILINKKI[lang], tanaan: { ...t.tanaan, kumppanilinkki: KUMPPANILINKKI[lang] } };
}
export const kauppaCopy = (lang: Lang): KauppaCopy | null => KAUPPA[lang] ?? null;
