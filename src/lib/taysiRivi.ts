/**
 * Ruudukon viimeinen rivi on aina täynnä (SAANNOT.md kohta 40: ei yksinäistä korttia, ei keskellä eikä reunassa). Kaksi korttia
 * riville pienellä ruudulla ja kolme 1024 px:stä: kaksi viimeistä ottaa puolikkaat, ja yksin jäävä kortti koko rivin.
 * Ruudukossa on silloin kuusi saraketta. Luokat ovat kokonaisina merkkijonoina, koska Tailwind lukee ne lähteestä.
 */
export const TAYSI_RUUDUKKO = 'grid grid-cols-1 md:grid-cols-6';
export const TAYSI_RUUDUKKO_SM = 'grid grid-cols-1 sm:grid-cols-6';

/** Retkilista, jonka vieressä on valintalaatikko: kaksi palstaa 768 px:stä ja kolme 1280 px:stä. Leveä kortti tunnistaa tilansa itse (rk-solu). */
export const listanSolu = (i: number, n: number): string =>
  `rk-solu ${n % 2 === 1 && i === n - 1 ? 'md:col-span-6' : 'md:col-span-3'} ${n % 3 === 1 && i === n - 1 ? 'xl:col-span-6' : n % 3 === 2 && i >= n - 2 ? 'xl:col-span-3' : 'xl:col-span-2'}`;

/** `pienella` = montako korttia näkyy alle 1024 px leveällä, jos osa on vielä piilossa. */
export function taysiRivi(i: number, n: number, pienella = n): { luokka: string; luokkaSm: string; levea?: { md: boolean; lg: boolean } } {
  const md = pienella % 2 === 1 && i === pienella - 1;
  const lg = n % 3 === 1 && i === n - 1;
  const iso = lg ? 'lg:col-span-6' : n % 3 === 2 && i >= n - 2 ? 'lg:col-span-3' : 'lg:col-span-2';
  return {
    luokka: `${md ? 'md:col-span-6' : 'md:col-span-3'} ${iso}`,
    luokkaSm: `${md ? 'sm:col-span-6' : 'sm:col-span-3'} ${iso}`,
    levea: md || lg ? { md, lg } : undefined,
  };
}
