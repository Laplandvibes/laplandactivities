// GENEROITU: scripts/lue-hinnat.mjs (viikkoajo "LV Activities Hinnat"). Älä muokkaa käsin.
// Faktapaneelin hinnat järjestäjien omista lähteistä; näytetään vain 7 pv lukupäivästä (luottamus.ts hintaTuore).
// Bókun-rivi: aikuisen halvin ja kallein hinta vapailla lähdöillä alku–loppu (tämä ja seuraava kuukausi).
// Sivu-rivi: perushinta (perus) ja yksinajon lisä (lisa) järjestäjän retkisivulta.
export interface LuettuHinta {
  luettu: string;
  lahde: 'bokun' | 'sivu';
  min?: number;
  max?: number;
  alku?: string;
  loppu?: string;
  lahtoja?: number;
  perus?: number;
  lisa?: number;
}

export const HINNAT: Record<string, LuettuHinta> = /*JSON*/{
  "rov-aurora-snowmobile": {
    "luettu": "2026-12-10",
    "lahde": "bokun",
    "min": 143,
    "max": 159,
    "alku": "2026-12-10",
    "loppu": "2027-01-31",
    "lahtoja": 53
  },
  "ruk-husky": {
    "luettu": "2026-12-10",
    "lahde": "bokun",
    "min": 170,
    "max": 170,
    "alku": "2026-12-24",
    "loppu": "2027-01-30",
    "lahtoja": 13
  },
  "yll-aurora-hunt": {
    "luettu": "2026-12-10",
    "lahde": "sivu",
    "perus": 119
  },
  "yll-snowmobile": {
    "luettu": "2026-12-10",
    "lahde": "sivu",
    "perus": 259,
    "lisa": 90
  }
}/*JSON*/;
