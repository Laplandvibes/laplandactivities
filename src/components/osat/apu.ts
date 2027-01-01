/** Luku ja sen yksikkö sekä tuhansien väli pysyvät samalla rivillä. */
export const sidoLuvut = (t: string): string => t
  .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
  .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
  .replace(/(\d) (?=(?:€|Std|Min|km|cm|mm|min|h|m²|%|°C)(?![\p{L}\d]))/gu, '$1\u00a0');

/**
 * Sama kuin sidoLuvut, ja lisäksi viimeinen sana tulee samalle riville edellisen kanssa, kun pari on lyhyt. Kiinan, japanin ja
 * korean otsikot rivittää shared/cjk fraaseittain, joten niihin ei lisätä sitovaa väliä.
 */
export const sido = (t: string): string => (/[\u3000-\u9fff\uac00-\ud7af]/.test(t) ? sidoLuvut(t) : sidoLuvut(t)
  .replace(/(\S+) (\S+)$/, (koko, a: string, b: string) => (a.length + b.length <= 15 ? `${a}\u00a0${b}` : koko)));
