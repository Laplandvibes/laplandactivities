/**
 * Retkikaupan haku: mitä valinnat tarkoittavat, missä järjestyksessä retket ovat ja mitä näytetään, kun osumia ei ole.
 * Pelkkiä funktioita, joten sama testi (scripts/kauppa.test.mjs) lukee tiedoston sellaisenaan. Valinnat ovat osoitteessa
 * (?kind=husky&place=levi&month=2&time=short&max=150&sort=price), joten takaisin-nappi, linkki ja kirjanmerkki säilyttävät ne.
 */
import { GYG_TARKISTETTU } from '../shared/tanaan/gygHinnat.ts';
import { KAUPPA_LAJIT, KAUPPA_PAIKAT, type KauppaLaji, type KauppaPaikka, type KauppaRetki } from '../data/kauppa.ts';
import type { OwnTrip } from './ownTrips.ts';
import { samatRetket } from './samaRetki.ts';

export const KESTOT = ['short', 'half', 'day'] as const;
export type KestoValinta = (typeof KESTOT)[number];
export const HINTARAJAT = [50, 100, 150, 200, 300] as const;
export const JARJESTYKSET = ['best', 'popular', 'price', 'time'] as const;
export type Jarjestys = (typeof JARJESTYKSET)[number];

export interface Valinnat {
  kind: KauppaLaji | null;
  place: KauppaPaikka | null;
  /** 1–12 */
  month: number | null;
  time: KestoValinta | null;
  /** Hinta enintään, euroa aikuiselta. */
  max: number | null;
  sort: Jarjestys;
}
export const EI_VALINTOJA: Valinnat = { kind: null, place: null, month: null, time: null, max: null, sort: 'best' };
/** Osoitteen avaimet. Vierailujen laskuri ei pidä valinnan vaihtoa uutena sivuna (App.tsx). */
export const VALINTA_AVAIMET = ['kind', 'place', 'month', 'time', 'max', 'sort'] as const;

const kuuluu = <T extends string>(lista: readonly T[], v: string | null): T | null => (v !== null && (lista as readonly string[]).includes(v) ? (v as T) : null);

/** Valinnat osoitteesta. Tuntematon arvo on sama kuin ei valintaa. */
export function lueValinnat(p: URLSearchParams): Valinnat {
  const kk = Number(p.get('month'));
  const max = Number(p.get('max'));
  return {
    kind: kuuluu(KAUPPA_LAJIT, p.get('kind')),
    place: kuuluu(KAUPPA_PAIKAT, p.get('place')),
    month: Number.isInteger(kk) && kk >= 1 && kk <= 12 ? kk : null,
    time: kuuluu(KESTOT, p.get('time')),
    max: (HINTARAJAT as readonly number[]).includes(max) ? max : null,
    sort: kuuluu(JARJESTYKSET, p.get('sort')) ?? 'best',
  };
}
/** Osoitteen kyselyosa valinnoista. Muut avaimet (esimerkiksi mainoksen utm_source) säilyvät. */
export function kirjoitaValinnat(v: Valinnat, pohja: URLSearchParams = new URLSearchParams()): URLSearchParams {
  const p = new URLSearchParams(pohja);
  for (const k of VALINTA_AVAIMET) p.delete(k);
  if (v.kind) p.set('kind', v.kind);
  if (v.place) p.set('place', v.place);
  if (v.month) p.set('month', String(v.month));
  if (v.time) p.set('time', v.time);
  if (v.max) p.set('max', String(v.max));
  if (v.sort !== 'best') p.set('sort', v.sort);
  return p;
}
export const rajattu = (v: Valinnat): boolean => v.kind !== null || v.place !== null || v.month !== null || v.time !== null || v.max !== null;

/** Yksi kortti: paikallisen yrityksen oma retki tai kumppanin tuote. Haku ja järjestys kysyvät vain näitä. */
export interface Kauppakortti {
  avain: string;
  lajit: readonly KauppaLaji[];
  paikat: readonly KauppaPaikka[];
  /** Lyhin ja pisin kesto minuutteina, null = ei kerrottu. */
  kesto: readonly [number, number] | null;
  /** Jokainen kesto, kun sama retki on eri mittaisina. Muuten null. */
  kestot: readonly number[] | null;
  kk: readonly [number, number] | null;
  /** Aikuisen hinta euroina, null = ei tiedossa juuri nyt. Eri mittaisista alin. */
  hinta: number | null;
  /** Pienempi on suositumpi. */
  sija: number;
  oma: OwnTrip | null;
  /** Oma retki eri mittaisina, lyhin ensin. Tyhjä, kun mittoja on yksi. */
  omat: readonly OwnTrip[];
  tuote: KauppaRetki | null;
}

/** Onko kuukausi kaudella? Kausi voi jatkua vuodenvaihteen yli. */
export function kaudella(kk: readonly [number, number] | null, kuu: number): boolean {
  if (!kk) return true;
  const [a, b] = kk;
  return a <= b ? kuu >= a && kuu <= b : kuu >= a || kuu <= b;
}
/** short = enintään 2 tuntia, half = yli 2 ja enintään 5 tuntia, day = yli 5 tuntia. Lyhin tarjolla oleva kesto ratkaisee. */
export function kestoluokka(kesto: readonly [number, number] | null): KestoValinta | null {
  if (!kesto) return null;
  return kesto[0] <= 120 ? 'short' : kesto[0] <= 300 ? 'half' : 'day';
}

/** Eri mittaisina myytävä retki löytyy jokaisella kestollaan. */
const kestoOsuu = (k: Kauppakortti, time: KestoValinta): boolean => (k.kestot ? k.kestot.some((m) => kestoluokka([m, m]) === time) : kestoluokka(k.kesto) === time);

const osuu = (k: Kauppakortti, v: Valinnat): boolean =>
  (!v.kind || k.lajit.includes(v.kind)) &&
  (!v.place || k.paikat.includes(v.place)) &&
  (!v.month || kaudella(k.kk, v.month)) &&
  (!v.time || kestoOsuu(k, v.time)) &&
  // Hintarajalla mukana ovat vain retket, joiden hinta tiedetään: tuntematon hinta ei ole halpa.
  (!v.max || (k.hinta !== null && k.hinta <= v.max));

export const suodata = (kortit: readonly Kauppakortti[], v: Valinnat): Kauppakortti[] => kortit.filter((k) => osuu(k, v));

/**
 * Omat retket ovat aina ensin. Niiden perässä kumppanien retket valitussa järjestyksessä:
 *   best    = retket, joiden hinnan voi sanoa, eniten avatut edellä ja lajit vuorotellen, kun lajia ei ole valittu
 *   popular = eniten avatut
 *   price   = halvin ensin, ilman hintaa olevat lopussa
 *   time    = lyhin ensin, ilman kestoa olevat lopussa
 * Kun haettu laji on valittu, pelkät huskyretket ovat huskyhaussa ennen yhdistelmiä. Tasatilanteen ratkaisee suosio.
 */
export function jarjesta(kortit: readonly Kauppakortti[], sort: Jarjestys, laji: KauppaLaji | null = null): Kauppakortti[] {
  const paa = (k: Kauppakortti) => (laji && k.lajit[0] !== laji ? 1 : 0);
  const luku = (n: number | null | undefined) => n ?? Number.POSITIVE_INFINITY;
  const ero = (a: number, b: number) => (a === b ? 0 : a < b ? -1 : 1);
  const j = [...kortit].sort((a, b) =>
    Number(b.oma !== null) - Number(a.oma !== null) ||
    (sort === 'price' ? ero(luku(a.hinta), luku(b.hinta)) : 0) ||
    (sort === 'time' ? ero(luku(a.kesto?.[0]), luku(b.kesto?.[0])) : 0) ||
    (sort === 'best' ? paa(a) - paa(b) || Number(b.hinta !== null) - Number(a.hinta !== null) : 0) ||
    a.sija - b.sija);
  return sort === 'best' && laji === null ? vuorottele(j) : j;
}
/** Listan ensimmäinen rivi: neljä lajia, joiden takia Lappiin tullaan. Kustakin nousee sen suosituin retki, jonka hinta tiedetään. */
export const ETURIVI: readonly KauppaLaji[] = ['husky', 'reindeer', 'aurora', 'snowmobile'];
/** Lajit vuorotellen: sama päälaji ei ole neljän peräkkäisen kortin joukossa kahdesti, jos muuta on jäljellä samassa ryhmässä. */
function vuorottele(j: readonly Kauppakortti[]): Kauppakortti[] {
  const ryhma = (k: Kauppakortti) => `${k.oma !== null}${k.hinta !== null}`;
  const jaljella = [...j];
  const ulos: Kauppakortti[] = [];
  while (jaljella.length > 0) {
    const r = ryhma(jaljella[0]);
    const viimeiset = ulos.slice(-3).map((k) => k.lajit[0]);
    const eturivi = jaljella[0].oma === null ? ETURIVI[ulos.filter((k) => k.oma === null).length] : undefined;
    const nosto = eturivi === undefined ? -1 : jaljella.findIndex((k) => ryhma(k) === r && k.lajit[0] === eturivi);
    const i = nosto >= 0 ? nosto : jaljella.findIndex((k) => ryhma(k) === r && !viimeiset.includes(k.lajit[0]));
    ulos.push(...jaljella.splice(Math.max(i, 0), 1));
  }
  return ulos;
}

/** Mistä valinnasta luovuttiin, jotta osumia löytyi. */
export type Luovuttu = 'max' | 'month' | 'time' | 'place' | 'kind';
/**
 * Tyhjää listaa ei näytetä. Jos valinnoilla ei löydy mitään, niistä luovutaan yksi kerrallaan tässä järjestyksessä: hinta, kesto,
 * kuukausi, paikka ja viimeisenä laji. Palauttaa myös, mistä luovuttiin, jotta sivu kertoo sen.
 */
export function hae(kortit: readonly Kauppakortti[], v: Valinnat): { osumat: Kauppakortti[]; lahin: boolean; luovuttu: Luovuttu[] } {
  const tarkat = suodata(kortit, v);
  if (tarkat.length > 0 || !rajattu(v)) return { osumat: jarjesta(tarkat, v.sort, v.kind), lahin: false, luovuttu: [] };
  // Ensin yksi valinta pois, sitten kaksi: läheltä löytyvä retki on parempi kuin yleinen lista.
  const jarj: Luovuttu[] = (['max', 'time', 'month', 'place', 'kind'] as const).filter((k) => v[k] !== null);
  for (const k of jarj) {
    const t = suodata(kortit, { ...v, [k]: null });
    if (t.length > 0) return { osumat: jarjesta(t, v.sort, k === 'kind' ? null : v.kind), lahin: true, luovuttu: [k] };
  }
  let vv = v;
  const pois: Luovuttu[] = [];
  for (const k of jarj) {
    vv = { ...vv, [k]: null };
    pois.push(k);
    const t = suodata(kortit, vv);
    if (t.length > 0) return { osumat: jarjesta(t, v.sort, vv.kind), lahin: true, luovuttu: pois };
  }
  return { osumat: jarjesta(kortit, v.sort), lahin: true, luovuttu: jarj };
}

/** Portaalin paikat ja lajit samoiksi kuin kaupan valinnat. Paikka, jota kaupassa ei ole, löytyy ilman paikkavalintaa. */
const OMA_PAIKKA: Record<string, KauppaPaikka> = {
  Rovaniemi: 'rovaniemi', Levi: 'levi', 'Ylläs': 'yllas', 'Saariselkä': 'saariselka', Inari: 'inari', Ivalo: 'inari', Ruka: 'ruka', Kuusamo: 'ruka',
  Posio: 'posio', Tornio: 'tornio', Kemi: 'tornio', 'Pyhä': 'pyha-luosto', Luosto: 'pyha-luosto', 'Kilpisjärvi': 'kilpisjarvi',
};
export function omaKortti(t: OwnTrip, sija: number): Kauppakortti {
  const laji: KauppaLaji = t.category === 'hiking' || t.category === 'paddling' || t.category === 'other' ? 'nature' : t.category;
  const paikka = Object.prototype.hasOwnProperty.call(OMA_PAIKKA, t.dest) ? OMA_PAIKKA[t.dest] : null;
  return {
    avain: t.id, lajit: [laji], paikat: paikka ? [paikka] : [], kesto: t.durationMinutes === null ? null : [t.durationMinutes, t.durationMinutes], kestot: null,
    kk: t.seasonFrom === null || t.seasonTo === null ? null : [t.seasonFrom, t.seasonTo],
    hinta: t.fromCents === null ? null : t.fromCents / 100, sija, oma: t, omat: [], tuote: null,
  };
}
/** Paikallisten yritysten retket kortteina. Sama retki eri mittaisina on yksi kortti, jonka hinta on alin. */
export function omatKortit(trips: readonly OwnTrip[]): Kauppakortti[] {
  return samatRetket(trips).map((ryhma, i) => {
    if (ryhma.length === 1) return omaKortti(ryhma[0], i);
    const halvin = ryhma.reduce((a, b) => ((b.fromCents ?? Infinity) < (a.fromCents ?? Infinity) ? b : a));
    const kestot = ryhma.map((t) => t.durationMinutes!);
    return { ...omaKortti(halvin, i), kesto: [kestot[0], kestot[kestot.length - 1]], kestot, omat: ryhma };
  });
}
export function tuoteKortti(r: KauppaRetki, hinta: number | null, sija: number): Kauppakortti {
  return { avain: `t${r.id}`, lajit: r.lajit, paikat: r.paikat, kesto: r.kesto ?? null, kestot: r.kestot?.map((k) => k.min) ?? null, kk: r.kk ?? null, hinta, sija, oma: null, omat: [], tuote: r };
}

/** Kategoriasivun nappi avaa retkilistan näillä valinnoilla. */
export const KATEGORIAN_RETKET: Record<string, Partial<Valinnat>> = {
  adventure: { kind: 'snowmobile' }, animals: { kind: 'husky' }, 'northern-lights': { kind: 'aurora' }, 'winter-sports': { kind: 'snowshoe' }, wellness: { kind: 'sauna' },
  culture: { kind: 'culture' }, summer: { month: 7 }, food: { kind: 'food' }, fishing: { kind: 'fishing' },
};

/** Varaussivulta katsottu hinta näkyy vain näin monta päivää (shared/tanaan/gygHinnat.ts). */
export const HINTA_VOIMASSA_PV = 8;
export const hinnatVoimassa = (nyt: number): boolean => {
  const ika = (nyt - Date.parse(`${GYG_TARKISTETTU}T00:00:00Z`)) / 86_400_000;
  return ika >= -1 && ika < HINTA_VOIMASSA_PV;
};
