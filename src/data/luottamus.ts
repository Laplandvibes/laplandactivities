/**
 * [LV-LUOTTAMUS] Pilotti 5.12.2026: luottamus näkyväksi lukijalle viidellä retkellä.
 *
 * Vesa 5.12.2026 kilpailijakartoituksen jälkeen: "aloita ideoiden toteuttaminen myös nro 1
 * ainakin" (muistin KILPAILIJAT-UUDET-20261203.md, idea 2). Jokainen luku luetaan sen
 * järjestäjän OMALTA sivulta, jonka retken kortin varausnappi oikeasti avaa, ja luku näkyy
 * lähteen ja lukupäivän kanssa. Puuttuva tieto näkyy sanoilla "ei kerrottu", ei arvauksena.
 * Menetelmä lukijalle: sivu /how-we-compare (HowWeComparePage.tsx).
 *
 * Tämä tiedosto on kieletön osa: kuka järjestää, mistä luettiin ja milloin. Lukijalle näkyvät
 * arvot (hinta, kesto, ikäraja, ryhmäkoko, kenelle ei sovi) ovat kielitiedostoissa
 * copy.<kieli>.ts `trust.facts[<id>]`, koska ne ovat käännettävää tekstiä.
 *
 * 🔴🔴 Järjestäjä luetaan VARAUSNAPIN TAKANA OLEVASTA TUOTTEESTA, ei activities.ts:n
 * `operator`-kentästä. Mitattu 5.12.2026: seitsemän eniten klikatun tuotekortin
 * GetYourGuide-tuotteen järjestäjä oli jokaisessa eri kuin `operator`-kentässä (esim.
 * kortti "Lapland Safaris", tuote Arctic GM Experiences Oy). Kenttää ei näytetä kortilla.
 * Tapa: GYG-tuotesivu suoraan ilman partner_id:tä selaimessa ("Aktiviteetin tarjoaja:"),
 * sitten saman retken sivu järjestäjän omalla sivustolla.
 * 8.12.2026: kaikkien 79 kortin `operator` korjattu samalla tavalla, lähteet ja lukupäivät
 * src/data/jarjestajat.json. Portti scripts/assert-jarjestajat.mjs vaatii, että tämän tiedoston
 * `jarjestaja` = kortin `operator` (54/79 korttia oli väärin ennen korjausta).
 *
 * 🔴 Hinta näkyy vain HINTA_TUORE_PV päivää lukupäivästä (sama sääntö kuin GetYourGuide-
 * hinnoissa, lv_permanent_rules §40). Sen jälkeen rivi ohjaa järjestäjän sivulle. Tarkistus
 * tehdään selaimessa piirrettäessä (createRoot, ei hydraatiota), joten vanha build ei näytä
 * vanhaa hintaa. Uusi luku = päivitä `hinnatLuettu` ja hinnat 12 kielitiedostoon samalla kertaa.
 */

export const HINTA_TUORE_PV = 7;

export interface Jarjestajatieto {
  /** Järjestäjän nimi sellaisena kuin se esiintyy sen omalla sivulla. */
  jarjestaja: string;
  /** Järjestäjän oma sivu, jolta luvut luettiin (ei varauspalvelun sivu). */
  lahde: string;
  /** Lähteen näkyvä nimi kortissa. */
  lahdeNimi: string;
  /** Päivä, jolloin muut luvut kuin hinta luettiin (ISO). */
  luettu: string;
  /** Päivä, jolloin hinta luettiin (ISO). Hinta piilotetaan HINTA_TUORE_PV päivän jälkeen. */
  hinnatLuettu: string;
  /** GetYourGuide-tuote, jonka järjestäjäksi tämä nimi luettiin GYG:n tuotesivulta. */
  gygTuote: string;
}

export const LUOTTAMUS: Record<string, Jarjestajatieto> = {
  // Rovaniemi. Hinta järjestäjän oman Bókun-varauskalenterin joulukuun päivistä (sama kaikilla).
  'rov-aurora-snowmobile': {
    jarjestaja: 'Arctic GM',
    lahde: 'https://www.arcticgm.com/tour/rovaniemi-snowmobile-evening-safari-northern-lights-opportunity-small-group',
    lahdeNimi: 'arcticgm.com',
    luettu: '2026-12-05',
    hinnatLuettu: '2026-12-05',
    gygTuote: 't1120706',
  },
  // Levi. Hinnat järjestäjän FareHarbor-varauksesta 4.1.2027 lähdölle (joulukuussa lähtöjä vain 28.12.).
  'lev-husky-safari': {
    jarjestaja: 'Polar Lights Tours',
    lahde: 'https://polarlightstours.fi/husky-experiences/',
    lahdeNimi: 'polarlightstours.fi',
    luettu: '2026-12-05',
    hinnatLuettu: '2026-12-05',
    gygTuote: 't510769',
  },
  // Ruka. Hinta järjestäjän Bókun-kalenterista 24.–26.12.2026 (kausi alkaa 23.12.).
  'ruk-husky': {
    jarjestaja: 'Lammintupa',
    lahde: 'https://lammintupa.fi/huskysafari-10km/',
    lahdeNimi: 'lammintupa.fi',
    luettu: '2026-12-05',
    hinnatLuettu: '2026-12-05',
    gygTuote: 't1107156',
  },
  // Ylläs. Perushinta suoraan järjestäjän sivulta.
  'yll-snowmobile': {
    jarjestaja: 'Safartica',
    lahde: 'https://www.safartica.com/experience/escape-to-wilderness-full-day-snowmobile-safari-in-yllas/',
    lahdeNimi: 'safartica.com',
    luettu: '2026-12-05',
    hinnatLuettu: '2026-12-05',
    gygTuote: 't96006',
  },
  'yll-aurora-hunt': {
    jarjestaja: 'Safartica',
    lahde: 'https://www.safartica.com/experience/seeking-northern-lights-photo-tour-yllas/',
    lahdeNimi: 'safartica.com',
    luettu: '2026-12-05',
    hinnatLuettu: '2026-12-05',
    gygTuote: 't672280',
  },
};

/** ISO-päivä (YYYY-MM-DD) keskipäivänä UTC:ssä, ettei aikavyöhyke siirrä päivää. */
function paiva(iso: string): number {
  const [v, k, p] = iso.split('-').map(Number);
  return Date.UTC(v, k - 1, p, 12);
}

/** Onko hinta yhä näytettävä: enintään HINTA_TUORE_PV päivää lukupäivästä. */
export function hintaTuore(hinnatLuettu: string, nyt: Date = new Date()): boolean {
  const ika = (nyt.getTime() - paiva(hinnatLuettu)) / 86_400_000;
  return ika >= -1 && ika <= HINTA_TUORE_PV + 0.5;
}

/** Sivuston kielikoodi → päivämäärän muotoilun kieli (en = brittiläinen järjestys päivä–kuukausi). */
const PAIVAKIELI: Record<string, string> = {
  en: 'en-GB', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR',
  'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

/** Lukupäivä lukijan kielellä, esim. "5.12.2026" / "5 Dec 2026" / "2026年12月5日". */
export function lukupaivaKielella(iso: string, lang: string): string {
  return new Intl.DateTimeFormat(PAIVAKIELI[lang] ?? 'en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
    .format(new Date(paiva(iso)));
}

export function luottamusTieto(id: string): Jarjestajatieto | undefined {
  return LUOTTAMUS[id];
}
