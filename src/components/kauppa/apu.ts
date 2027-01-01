import type { KauppaPaikka, KauppaRetki } from '../../data/kauppa';

/** "1 retki" tai "12 retkeä" kielen omalla monikolla. */
export const maaraTeksti = (m: { yksi: string; monta: string }, n: number, locale: string): string =>
  (new Intl.PluralRules(locale).select(n) === 'one' ? m.yksi : m.monta).replace('{n}', String(n));

/**
 * Paikka järjestäjän perään. Kohdesivulla oma paikka on jo otsikossa, joten siellä sanotaan vain muu paikka: mihin retki vie
 * ("Posio") tai mistä se lähtee ("lähtö Rovaniemeltä").
 */
export function paikkaTeksti(retki: KauppaRetki, paikat: Record<KauppaPaikka, string>, kohde?: KauppaPaikka): string | null {
  const koko = retki.missa ?? paikat[retki.paikat[0]];
  if (!kohde) return koko;
  const [minne, lahto] = koko.split(/, (?=lähtö )/);
  if (lahto) return retki.paikat[0] === kohde ? minne : lahto;
  return koko === paikat[kohde] ? null : koko;
}

/** Kesto lyhyesti: "30 min", "2 h", "2,5 h", "2–4 h", "2 päivää". */
export function kestoTeksti(kesto: readonly [number, number], locale: string): string {
  const [a, b] = kesto;
  const luku = (m: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(m / 60);
  if (a < 60) return `${a} min`;
  if (a >= 1440) return new Intl.NumberFormat(locale, { style: 'unit', unit: 'day', unitDisplay: 'long' }).format(Math.round(a / 1440));
  if (a !== b) return `${luku(a)}–${luku(b)} h`;
  return a % 60 !== 0 && a % 30 !== 0 ? `${Math.floor(a / 60)} h ${a % 60} min` : `${luku(a)} h`;
}
/** Saman retken kestot samassa yksikössä: "15 min", "30 min", "60 min" tai "1,5 h", "2 h". */
export const kestotTeksti = (minuutit: readonly number[], locale: string): string[] => {
  const minuutteina = Math.min(...minuutit) < 60 && Math.max(...minuutit) <= 90;
  return minuutit.map((m) => (minuutteina ? `${m} min` : kestoTeksti([m, m], locale)));
};
