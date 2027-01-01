/**
 * Kohdesivun "Nähtävää": paikat, joihin mennään ilman varattavaa retkeä ja joiden nappi vie paikan omalle sivulle. Ne eivät ole
 * varattavien retkien seassa (Hero 1.1.2027). Nimi, teksti ja kuva tulevat samasta rivistä kuin ennen (data/activities.ts ja
 * locales/data.gen.<kieli>.ts). `osoite` on paikan oma sivu lukijan kielellä, avattu 1.1.2027.
 */
export const NAHTAVAA: Record<string, readonly { id: string; osoite: string; en?: string; kuva?: string }[]> = {
  rovaniemi: [
    { id: 'rov-santa-village', osoite: 'https://santaclausvillage.info/fi/', en: 'https://santaclausvillage.info/' },
    { id: 'rov-arktikum', osoite: 'https://arktikum.fi/' },
    { id: 'rov-santapark', osoite: 'https://santapark.fi/' },
    { id: 'rov-ounasvaara-ski', osoite: 'https://ounasvaara.fi/' },
  ],
  levi: [
    { id: 'lev-ski-resort', osoite: 'https://www.levi.fi/' },
    { id: 'lev-bike-park', osoite: 'https://www.levi.fi/pyoraily/bike-park/' },
  ],
  yllas: [
    { id: 'yll-ski-resort', osoite: 'https://yllas.fi/', kuva: '/images/heroes/yllas-slopes-summer.webp' },
    { id: 'yll-pallas-hike', osoite: 'https://www.luontoon.fi/fi/kohteet/pallas-yllastunturin-kansallispuisto' },
  ],
  saariselka: [
    { id: 'saa-gold-panning', osoite: 'https://www.kultamuseo.fi/', en: 'https://www.kultamuseo.fi/en/' },
    { id: 'saa-uk-national-park', osoite: 'https://www.luontoon.fi/fi/kohteet/urho-kekkosen-kansallispuisto' },
  ],
  inari: [
    { id: 'ina-siida-museum', osoite: 'https://siida.fi/', kuva: '/images/activities/wellness/smoke-sauna-siida-inari.webp' },
    { id: 'ina-pielpajärvi', osoite: 'https://www.luontoon.fi/fi/reitit/pielpajarvi-eramaakirkko-polku-inari-pielpajarvi-inari-10637' },
  ],
  ruka: [
    { id: 'ruk-ski-resort', osoite: 'https://www.ruka.fi/fi', kuva: '/images/heroes/ruka-fell.webp' },
    { id: 'ruk-karhunkierros', osoite: 'https://www.luontoon.fi/fi/reitit/karhunkierros-kuusamo-10791' },
  ],
  posio: [
    { id: 'pos-riisitunturi', osoite: 'https://www.luontoon.fi/fi/kohteet/riisitunturin-kansallispuisto' },
    { id: 'pos-korouoma', osoite: 'https://www.luontoon.fi/fi/kohteet/korouoma', en: 'https://www.luontoon.fi/en/destinations/korouoma' },
    { id: 'pos-pentik', osoite: 'https://www.pentik.com/' },
  ],
  tornio: [
    { id: 'tor-snowcastle', osoite: 'https://www.icebreaking.com/fi/kemin-lumilinna/' },
    { id: 'tor-whitefish-festival', osoite: 'https://kukkolankoski.fi/' },
    { id: 'tor-green-zone', osoite: 'https://greenzonegolf.com/' },
  ],
  'pyha-luosto': [
    { id: 'pyh-amethyst-mine', osoite: 'https://www.amethystmine.fi/', kuva: '/images/activities/culture/amethyst-2.webp' },
    { id: 'pyh-national-park', osoite: 'https://www.luontoon.fi/fi/kohteet/pyha-luoston-kansallispuisto' },
    { id: 'pyh-ski-resort', osoite: 'https://www.pyha.fi/fi', kuva: '/images/heroes/pyha-luosto-fells.webp' },
  ],
};
/** Kohteet, joiden sivu on kaupan mallia (Hero kuittasi Rovaniemen 1.1.2027). Kemijärvellä ei ole myynnissä retkiä, joten sen sivu on ennallaan. */
export const UUDET_KOHDESIVUT: ReadonlySet<string> = new Set(['rovaniemi', 'levi', 'yllas', 'saariselka', 'inari', 'ruka', 'posio', 'tornio', 'pyha-luosto']);
/**
 * Yläkuva talvella, kun sivun oma kuva on vaihdettu: porot Joulupukin Pajakylässä (Vesa 1.1.2027 sillasta: harmaa) ja Kemin jäänmurtaja,
 * koska lumilinnan kuva on saman sivun nähtävyyksissä.
 */
export const TALVEN_YLAKUVA: Record<string, string> = { rovaniemi: '/images/heroes/rovaniemi-porot-pajakyla.webp', tornio: '/images/retket/sampo-jaissa.webp' };
