/**
 * Kohdesivun "Nähtävää": paikat, joihin mennään ilman varattavaa retkeä ja joiden nappi vie paikan omalle sivulle. Ne eivät ole
 * varattavien retkien seassa (Hero 1.1.2027). Nimi, teksti ja kuva tulevat samasta rivistä kuin ennen (data/activities.ts ja
 * locales/data.gen.<kieli>.ts). `osoite` on paikan oma sivu lukijan kielellä, avattu 1.1.2027.
 */
export const NAHTAVAA: Record<string, readonly { id: string; osoite: string; kuva?: string }[]> = {
  rovaniemi: [
    { id: 'rov-santa-village', osoite: 'https://santaclausvillage.info/fi/' },
    { id: 'rov-arktikum', osoite: 'https://arktikum.fi/' },
    { id: 'rov-santapark', osoite: 'https://santapark.fi/' },
    { id: 'rov-ounasvaara-ski', osoite: 'https://ounasvaara.fi/' },
  ],
};
/** Kohteet, joiden sivu on jo uusi. Muut odottavat Heron kuittausta Rovaniemen mallista. */
export const UUDET_KOHDESIVUT: ReadonlySet<string> = new Set(['rovaniemi']);
/** Yläkuva talvella, kun sivun oma kuva on vaihdettu: porot Joulupukin Pajakylässä (Vesa 1.1.2027 sillasta: harmaa). */
export const TALVEN_YLAKUVA: Record<string, string> = { rovaniemi: '/images/heroes/rovaniemi-porot-pajakyla.webp' };
