/**
 * MITÄ TÄNÄÄN? Retket, joiden vapaat lähdöt voi lukea järjestäjän omalta sivulta: sivulle upotettu julkinen varauskalenteri
 * (widgets.bokun.io/widgets, robots.txt sallii). Tunnus on sama kuin retkikaupassa. Palvelin (functions/api/tanaan.js) lukee
 * kalenterit ja selain valitsee retket säännöillä (saannot.ts). Tietoa, jota ei ole luettu, ei ole täällä.
 *
 * ika = ikäraja vuosina: järjestäjän kalenterin ja varaussivun rajoista korkeampi. null = rajaa ei kerrota, joten retkeä ei suositella
 * lapsille. kesto on varaussivun ilmoittama lyhin kesto (katsottu 25.12.2026).
 * saa = mihin säähän retki sopii: taivas (revontulet), avoin (järven jää, tunturi, pitkä kelkkaretki), metsa (suojaisa) tai sisalla.
 * lat ja lng ovat lähtöpaikka.
 */
export interface TanaanRetki {
  id: string;
  kanava: string;
  tuote: number;
  /** Kalenterin hintaluokat. */
  aikuinen: number;
  lapsi?: number;
  /** Pienin varaus, jos se on enemmän kuin yksi: kalenteri näyttää lähdön vapaana vasta näin monelle. */
  vahintaan?: number;
  ika: number | null;
  /** Minuuttia. */
  kesto: number;
  saa: 'taivas' | 'avoin' | 'metsa' | 'sisalla';
  paikka: TanaanPaikka;
  lat: number;
  lng: number;
  /** Pidemmän retken tunnus, kun sama retki on eri mittaisina. Kolmessa kortissa ei ole samaa retkeä kahdesti. */
  sama?: string;
}

export const TANAAN_PAIKAT = {
  rovaniemi: { lat: 66.5030, lng: 25.7294 },
  levi: { lat: 67.8040, lng: 24.8025 },
  yllas: { lat: 67.6037, lng: 24.1500 },
  ruka: { lat: 66.1652, lng: 29.1500 },
  pyha: { lat: 67.0200, lng: 27.2200 },
} as const;
export type TanaanPaikka = keyof typeof TANAAN_PAIKAT;

const SAFARTICA = '2233f6de-7f6c-4e06-b6a2-ead623d9e81f';
const WILD = '742e39de-bff2-46aa-a66c-d762ab3b0b85';
const LAMMINTUPA = '67ca850f-b2dc-462e-9ec5-a301e6c9b2c7';

export const TANAAN_RETKET: readonly TanaanRetki[] = [
  { id: '300556', kanava: 'bedb38ee-1783-4226-84a8-6654ca9b5705', tuote: 816111, aikuinen: 139769, lapsi: 139771, ika: 0, kesto: 150, saa: 'metsa', paikka: 'rovaniemi', lat: 66.5430, lng: 25.8503 },
  { id: '437502', kanava: SAFARTICA, tuote: 728402, aikuinen: 18733, lapsi: 18734, ika: 0, kesto: 90, saa: 'metsa', paikka: 'rovaniemi', lat: 66.5944, lng: 26.1192 },
  { id: '195392', kanava: WILD, tuote: 81868, aikuinen: 40356, lapsi: 1231049, ika: 4, kesto: 180, saa: 'avoin', paikka: 'rovaniemi', lat: 66.5017, lng: 25.7282 },
  { id: '349531', kanava: WILD, tuote: 275197, aikuinen: 750030, lapsi: 750036, ika: 8, kesto: 420, saa: 'metsa', paikka: 'rovaniemi', lat: 66.5017, lng: 25.7282 },
  { id: '509765', kanava: WILD, tuote: 788859, aikuinen: 1231081, ika: 18, kesto: 480, saa: 'avoin', paikka: 'rovaniemi', lat: 66.5017, lng: 25.7282 },
  { id: '486232', kanava: '357f9cd4-9d0c-4f0f-8521-f1df692ccc19', tuote: 51661, aikuinen: 19193, ika: 14, kesto: 180, saa: 'avoin', paikka: 'rovaniemi', lat: 66.5025, lng: 25.7330 },
  { id: '1120706', kanava: 'a49e5e42-748a-46dc-a9f3-faab670a5b7b', tuote: 1101809, aikuinen: 710791, lapsi: 710793, ika: 6, kesto: 240, saa: 'taivas', paikka: 'rovaniemi', lat: 66.5039, lng: 25.7294 },
  { id: '654057', kanava: '198ddfe4-c7d7-4f17-8b90-a6f3d96a2e70', tuote: 858545, aikuinen: 806744, lapsi: 772445, ika: 5, kesto: 120, saa: 'metsa', paikka: 'levi', lat: 67.8040, lng: 24.8034 },
  { id: '495459', kanava: '7a3c28f0-fda2-44e8-8d03-6961a0632e7b', tuote: 420949, aikuinen: 671961, ika: 10, kesto: 60, saa: 'avoin', paikka: 'levi', lat: 67.8437, lng: 24.7116 },
  { id: '672280', kanava: SAFARTICA, tuote: 733493, aikuinen: 18733, lapsi: 18734, ika: 0, kesto: 240, saa: 'taivas', paikka: 'yllas', lat: 67.6037, lng: 24.1500 },
  { id: '96006', kanava: SAFARTICA, tuote: 25990, aikuinen: 18733, ika: 13, kesto: 360, saa: 'avoin', paikka: 'yllas', lat: 67.6037, lng: 24.1500 },
  { id: '97047', kanava: SAFARTICA, tuote: 26004, aikuinen: 18733, lapsi: 18734, ika: 4, kesto: 150, saa: 'metsa', paikka: 'yllas', lat: 67.6037, lng: 24.1500 },
  { id: '1107156', kanava: LAMMINTUPA, tuote: 383949, aikuinen: 69746, lapsi: 319405, ika: 0, kesto: 120, saa: 'metsa', paikka: 'ruka', lat: 66.1533, lng: 29.2474 },
  { id: '1107170', kanava: LAMMINTUPA, tuote: 191568, aikuinen: 69746, lapsi: 319405, ika: 0, kesto: 90, saa: 'metsa', paikka: 'ruka', lat: 66.1533, lng: 29.2474, sama: '1107156' },
  { id: '1107191', kanava: LAMMINTUPA, tuote: 76333, aikuinen: 1183098, vahintaan: 2, ika: 0, kesto: 30, saa: 'metsa', paikka: 'ruka', lat: 66.1534, lng: 29.2476 },
  { id: '1106609', kanava: LAMMINTUPA, tuote: 76328, aikuinen: 50709, lapsi: 643347, ika: 0, kesto: 120, saa: 'metsa', paikka: 'ruka', lat: 66.1533, lng: 29.2470 },
  { id: '1103626', kanava: LAMMINTUPA, tuote: 672077, aikuinen: 662285, ika: null, kesto: 120, saa: 'metsa', paikka: 'ruka', lat: 66.1530, lng: 29.2480, sama: '1107299' },
  { id: '1107299', kanava: LAMMINTUPA, tuote: 958039, aikuinen: 662285, ika: null, kesto: 240, saa: 'avoin', paikka: 'ruka', lat: 66.1535, lng: 29.2476 },
  { id: '673126', kanava: 'fbc46fa5-f82b-49e6-84fb-037b497c4349', tuote: 73582, aikuinen: 1087222, lapsi: 178159, ika: 4, kesto: 90, saa: 'metsa', paikka: 'pyha', lat: 66.9991, lng: 27.3662 },
  { id: '1134130', kanava: '4773b1a5-f78a-46aa-80f6-043eea80b392', tuote: 153687, aikuinen: 15790, ika: 12, kesto: 180, saa: 'taivas', paikka: 'ruka', lat: 66.1634, lng: 29.1210 },
];

/** Yksi vapaa lähtö kalenterista. */
export interface Lahto {
  id: string;
  /** Lähtöpäivä ja kellonaika Suomen aikaa. */
  pv: string;
  klo: string;
  /** Vapaita paikkoja, null = kalenteri ei kerro määrää. */
  paikkoja: number | null;
  /** Euroa järjestäjän kalenterissa. Ei näytetä sellaisenaan: hinta on kortissa vain, kun se on sama myös varaussivulla (gygHinnat.ts). */
  aikuinen: number;
  lapsi: number | null;
}
export interface SaaTunti { t: string; temp: number | null; feels: number | null; wind: number | null; cloud: number | null; rain: number | null }
export interface TanaanVastaus {
  /** Milloin kalenterit luettiin. */
  luettu: string;
  lahdot: Lahto[];
  /** Retket, joiden kalenteri vastasi. */
  luetut: string[];
  saa: Partial<Record<TanaanPaikka, SaaTunti[]>>;
  /** Revontulien mahdollisuus prosentteina tunneittain (sovelluksen arvio Ilmatieteen laitoksen ja NOAA:n tiedoista). */
  revontulet: Partial<Record<TanaanPaikka, { t: string; pct: number | null }[]>>;
}
