import { HINNAT } from './hinnat';
import { hintaTuore, lahtoPaivaKielella, lukupaivaKielella } from './luottamus';

/**
 * [LV-HINNAT] Faktapaneelin hintarivi luvuista (8.12.2026, Vesa: "A: viikkoluku").
 *
 * Luvut: src/data/hinnat.ts (scripts/lue-hinnat.mjs, viikoittain). Teksti: copy.<kieli>.ts
 * trust.prices[<retki>] ({price}, {from}, {to} Bókun-retkille; {base}, {extra} sivulta luetuille).
 * Palauttaa null, kun hintaa ei ole luettu, se on yli 7 päivää vanha tai pohjasta jäisi täyttämätön
 * paikka: silloin paneeli näyttää "katso ajantasainen hinta järjestäjän sivulta".
 */

/** Euro lukijan kielen tavalla, sama muoto kuin sivuston muissa hintateksteissä (en "€159", nl "€ 159", ja "159ユーロ"). */
const EURO: Record<string, { yksi: (n: string) => string; vali: (a: string, b: string) => string }> = {
  en: { yksi: (n) => `€${n}`, vali: (a, b) => `€${a}–${b}` },
  nl: { yksi: (n) => `€ ${n}`, vali: (a, b) => `€ ${a}–${b}` },
  ja: { yksi: (n) => `${n}ユーロ`, vali: (a, b) => `${a}〜${b}ユーロ` },
  'zh-CN': { yksi: (n) => `${n} 欧元`, vali: (a, b) => `${a}–${b} 欧元` },
  ko: { yksi: (n) => `${n}유로`, vali: (a, b) => `${a}~${b}유로` },
};
const EURO_OLETUS = { yksi: (n: string) => `${n} €`, vali: (a: string, b: string) => `${a}–${b} €` };

/** Luku: desimaalit vain tarvittaessa, desimaalimerkki kielen mukaan (fi "336,92", en "336.92"). */
function luku(n: number, lang: string): string {
  const pilkku = !['en', 'ja', 'zh-CN', 'ko'].includes(lang);
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return pilkku ? s.replace('.', ',') : s;
}

export function euro(n: number, lang: string): string {
  return (EURO[lang] ?? EURO_OLETUS).yksi(luku(n, lang));
}

export function euroVali(a: number, b: number, lang: string): string {
  return a === b ? euro(a, lang) : (EURO[lang] ?? EURO_OLETUS).vali(luku(a, lang), luku(b, lang));
}

export interface HintaRivi {
  /** Hintarivin teksti lukijan kielellä. */
  teksti: string;
  /** Hinnan lukupäivä lukijan kielellä (toinen rivi, trust.priceRead). */
  luettu: string;
}

export function hintaRivi(
  id: string,
  lang: string,
  pohjat: Record<string, { one: string; range?: string }>,
  nyt: Date = new Date(),
): HintaRivi | null {
  const h = HINNAT[id];
  const pohja = pohjat[id];
  if (!h || !pohja || !hintaTuore(h.luettu, nyt)) return null;
  let teksti: string;
  if (h.lahde === 'bokun') {
    // Yksi lähtöpäivä: pohja sanoisi "lähdöillä 24.12.–24.12.", joten silloin ohjataan järjestäjän sivulle.
    if (h.min == null || h.max == null || !h.alku || !h.loppu || h.alku === h.loppu) return null;
    teksti = (h.min === h.max ? pohja.one : pohja.range ?? pohja.one)
      .replace('{price}', euroVali(h.min, h.max, lang))
      .replace('{from}', lahtoPaivaKielella(h.alku, lang))
      .replace('{to}', lahtoPaivaKielella(h.loppu, lang));
  } else {
    if (h.perus == null) return null;
    teksti = pohja.one.replace('{base}', euro(h.perus, lang));
    if (teksti.includes('{extra}')) {
      if (h.lisa == null) return null;
      teksti = teksti.replace('{extra}', euro(h.lisa, lang));
    }
  }
  if (/\{[a-z]+\}/.test(teksti)) return null;
  return { teksti, luettu: lukupaivaKielella(h.luettu, lang) };
}
