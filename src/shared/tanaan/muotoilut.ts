import type { TanaanTekstit } from './tekstit.ts';

/** Luvut, hinnat, kellonajat ja lämpötilat lukijan kielellä. */
export const maara = (m: { yksi: string; monta: string }, n: number, locale: string) => (new Intl.PluralRules(locale).select(n) === 'one' ? m.yksi : m.monta).replace('{n}', String(n));
export const euroa = (n: number, locale: string) => `${new Intl.NumberFormat(locale, Number.isInteger(n) ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} €`;
export const kello = (klo: string, locale: string) => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(`2026-01-01T${klo}:00Z`));
export function lampotila(t: TanaanTekstit, n: number, locale: string): string {
  const a = Math.round(n);
  return a === 0 ? t.nolla : maara(a < 0 ? t.pakkasta : t.lamminta, Math.abs(a), locale);
}
/** "30 min", "2 h" tai "2,5 h". */
const YKSIKOT: Record<string, readonly [string, string]> = { ja: ['時間', '分'], zh: ['小时', '分钟'], ko: ['시간', '분'] };
export const kesto = (min: number, locale: string) => {
  const [h, m] = YKSIKOT[locale.slice(0, 2)] ?? [' h', ' min'];
  return min < 60 ? `${min}${m}` : `${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(min / 60)}${h}`;
};
/** "12 km": luku lukijan kielellä, eikä se irtoa yksiköstään. */
export const kilometrit = (n: number, locale: string) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n) + '\u00a0km';
export const isolla = (s: string, locale: string) => s.charAt(0).toLocaleUpperCase(locale) + s.slice(1);
