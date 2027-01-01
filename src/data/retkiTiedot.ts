import type { RetkiTieto } from '../shared/retkikortti/Retkikortti';

/**
 * Kortin toinen tietoruutu keston vieressä: yksi asia, joka auttaa päättämään (Hero 1.1.2027). Vain tieto, jonka järjestäjä sanoo omalla
 * sivullaan samasta retkestä. Jos sitä ei ole, ruutu jää pois. Luettu 1.1.2027, sitaatit ja osoitteet
 * Shared/aktiviteettikauppa-20261225/lahteet-k/osa1.json ja osa2.json.
 *   ajat   matkailija ohjaa itse valjakkoa, kelkkaa tai autoa
 *   lounas ja juoma   sisältyvät hintaan
 *   haku   nouto majoituksesta tai yrityksen luettelemista hotelleista
 *   kuljetus   kyyti kokoontumispaikalta sisältyy
 *   alle7   alle 7-vuotiaat ilmaiseksi,  paiva   lippu käy koko päivän
 *   ika    alaikäraja vuosina
 * Ilmaista perumista ei merkitä: järjestäjien ja varaussivun ehdot ovat erilaiset, eikä varaussivun ehtoa ole tarkistettu.
 */
export type Lisasana = 'ajat' | 'lounas' | 'juoma' | 'grilli' | 'aamiainen' | 'haku' | 'kuljetus' | 'alle7' | 'paiva';
export type Lisatieto = Lisasana | number;
export const RETKI_LISATIETO: Record<string, Lisatieto> = {
  '462526': 'juoma', '462648': 'juoma', '437502': 'ajat', '331216': 'ajat', '320613': 'ajat', '300556': 'juoma', '301148': 'lounas', '301248': 'ajat',
  '509765': 'lounas', '527869': 18, '195392': 4, '349531': 'lounas', '439000': 8, '388479': 10, '699161': 'ajat', '1120706': 'ajat', '492901': 'juoma', '495118': 'haku',
  '330931': 'lounas', '54455': 4, '1385664': 18, '192594': 'haku', '183797': 'haku', '539112': 'grilli', '540471': 5, '454802': 'kuljetus', '302863': 'kuljetus', '1074394': 'aamiainen',
  '1101825': 'haku', '404948': 'paiva', '833435': 'alle7', '833481': 'alle7', '434430': 'lounas', '486232': 14, '311913': 10, '462678': 'lounas', '1231030': 'haku', '1391700': 'haku',
};
export const LISATIETO_IKONI: Record<Lisasana | 'ika', NonNullable<RetkiTieto['ikoni']>> = { ajat: 'ohjaa', lounas: 'ruoka', juoma: 'juoma', grilli: 'ruoka', aamiainen: 'ruoka', haku: 'haku', kuljetus: 'haku', alle7: 'ika', paiva: 'kausi', ika: 'ika' };
