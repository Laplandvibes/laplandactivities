import type { KauppaPaikka, KauppaRetki } from '../../data/kauppa';
import type { KauppaCopy } from '../../locales/kauppa';

/** "1 retki" tai "12 retkeä" kielen omalla monikolla. */
export const maaraTeksti = (m: { yksi: string; monta: string }, n: number, locale: string): string =>
  (new Intl.PluralRules(locale).select(n) === 'one' ? m.yksi : m.monta).replace('{n}', String(n));

/**
 * Paikka järjestäjän perään. Kohdesivulla oma paikka on jo otsikossa, joten siellä sanotaan vain muu paikka: mihin retki vie
 * ("Posio") tai mistä se lähtee ("lähtö Rovaniemeltä").
 */
export function paikkaTeksti(retki: KauppaRetki, t: KauppaCopy, kohde?: KauppaPaikka): string | null {
  const koti = t.paikka[retki.paikat[0]];
  if (!retki.missa) return retki.paikat[0] === kohde ? null : koti;
  const [paikka, lahtoFi] = retki.missa.split(/, (?=lähtö )/);
  const minne = t.missat?.[paikka] ?? paikka;
  const lahto = lahtoFi && (t.missat ? t.lahto.replace('{p}', koti) : lahtoFi);
  if (!lahto) return kohde && minne === t.paikka[kohde] ? null : minne;
  return kohde ? (retki.paikat[0] === kohde ? minne : lahto) : `${minne}${t.pilkku}${lahto}`;
}
/** Retken nimi lukijan kielellä. */
export const retkenNimi = (retki: KauppaRetki, t: KauppaCopy): string => t.nimet?.[retki.id] ?? retki.nimi;
/** Tuloksen otsikko kielen omassa sanajärjestyksessä: "12 huskyretkeä Levillä helmikuussa". */
export const tulosOtsikko = (t: KauppaCopy, maara: string, missa: string, kk = ''): string =>
  (kk ? t.otsikkoKk : t.otsikko).replace('{x}', maara).replace('{missa}', missa).replace('{kk}', kk);

/** Tunti ja minuutti: h ja min, paitsi kielissä, joissa yksikkö kirjoitetaan omalla sanalla. */
const YKSIKOT: Record<string, readonly [string, string]> = { ja: ['時間', '分'], zh: ['小时', '分钟'], ko: ['시간', '분'] };

/** Kesto lyhyesti: "30 min", "2 h", "2,5 h", "2–4 h", "2 päivää". */
export function kestoTeksti(kesto: readonly [number, number], locale: string): string {
  const [a, b] = kesto;
  const luku = (m: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(m / 60);
  const [h, min] = YKSIKOT[locale.slice(0, 2)] ?? ['\u00a0h', '\u00a0min'];
  if (a < 60) return `${a}${min}`;
  if (a >= 1440) return new Intl.NumberFormat(locale, { style: 'unit', unit: 'day', unitDisplay: 'long' }).format(Math.round(a / 1440));
  if (a !== b) return `${luku(a)}–${luku(b)}${h}`;
  return a % 60 !== 0 && a % 30 !== 0 ? `${Math.floor(a / 60)}${h}${h.startsWith('\u00a0') ? ' ' : ''}${a % 60}${min}` : `${luku(a)}${h}`;
}
/** Saman retken kestot samassa yksikössä: "15 min", "30 min", "60 min" tai "1,5 h", "2 h". */
export const kestotTeksti = (minuutit: readonly number[], locale: string): string[] => {
  const minuutteina = Math.min(...minuutit) < 60 && Math.max(...minuutit) <= 90;
  return minuutit.map((m) => (minuutteina ? `${m}${YKSIKOT[locale.slice(0, 2)]?.[1] ?? '\u00a0min'}` : kestoTeksti([m, m], locale)));
};
