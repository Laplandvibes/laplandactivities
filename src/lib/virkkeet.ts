/** Teksti virkkeiksi. */
export function virkkeiksi(arvo: string): string[] {
  // Ei takaperin katsovaa lauseketta: vanhat Safarit (< 16.4) kaatavat koko paketin jäsennysvirheeseen.
  // Virke vaihtuu, kun pistettä edeltää muu kuin numero (ei "€336.92", "4.1.2027", "4. Januar") ja seuraa iso kirjain.
  return arvo
    .replace(/([^\d\s][.!?])\s+(?=\p{Lu})/gu, '$1\u0000')
    .replace(/([。！？])(?=[^\s)）])/g, '$1\u0000')
    // Korealaisessa tekstissä ei ole isoja kirjaimia: virke loppuu päätteeseen "다." tai "요.".
    .replace(/([다요]\.)\s+(?=\S)/g, '$1\u0000')
    .split('\u0000')
    .map((v) => v.trim())
    .filter(Boolean);
}

/** Merkkien leveys: japanin, kiinan ja korean merkki vie noin kahden latinalaisen tilan. */
const leveys = (s: string) => [...s].reduce((n, m) => n + (/[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(m) ? 2 : 1), 0);

/**
 * Kortin kuvaus kahteen osaan: näkyvä osa loppuu aina kokonaiseen virkkeeseen, ja loput aukeavat kortista (Hero 18.12.2026:
 * "Tekstiä ei poisteta sivulta haun takia"). `raja` on noin viisi riviä kolmen kortin ruudukossa.
 */
export function kortinTeksti(teksti: string, raja = 210): { alku: string; loput: string } {
  const osat = virkkeiksi(teksti);
  let n = 1;
  while (n < osat.length && leveys(osat.slice(0, n + 1).join(' ')) <= raja) n++;
  const vali = /[。！？]$/.test(osat[0] ?? '') ? '' : ' ';
  return { alku: osat.slice(0, n).join(vali), loput: osat.slice(n).join(vali) };
}
