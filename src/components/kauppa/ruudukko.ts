/**
 * Kortin paikka ruudukossa. Neljä riville 1280 px:stä, kolme 1024 px:stä ja kaksi sitä pienemmillä. Viimeinen rivi on aina täynnä:
 * jos kortteja jää yli, ne jakavat rivin. Kortti vaihtaa leveään muotoon itse, kun solu on vähintään 600 px (retkikortti.css, rk-solu).
 * Luokat ovat kokonaisina, koska Tailwind lukee ne lähteestä.
 */
const XL = { 1: 'xl:col-span-12', 2: 'xl:col-span-6', 3: 'xl:col-span-4' } as const;
export function solu(i: number, n: number): { luokka: string; iso: boolean } {
  const j3 = n % 3;
  const j4 = n % 4;
  const pieni = n % 2 === 1 && i === n - 1;
  const lgYli = i >= n - j3;
  const xlYli = i >= n - j4;
  return {
    luokka: `rk-solu ${pieni ? 'col-span-12' : 'col-span-6'} ${lgYli ? (j3 === 1 ? 'lg:col-span-12' : 'lg:col-span-6') : 'lg:col-span-4'} ${xlYli ? XL[j4 as 1 | 2 | 3] : 'xl:col-span-3'}`,
    iso: pieni || lgYli || xlYli,
  };
}
