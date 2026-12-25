/**
 * Retkikaupan retket (components/kauppa, sivut / ja /tours). Jokainen rivi on yksi varattava tuote, johon kortin nappi vie: listaan
 * ei koskaan lisätä yleislistaa eikä hakua. Tunnus on GetYourGuiden tuotenumero, ja linkki tehdään siitä (components/AffiliateCTA.tsx).
 *
 * - nimi, paikka, kesto ja kuka (järjestäjä) ovat tuotteen omat, katsottu tuotesivulta 25.12.2026. Tieto, jota ei ole,
 *   puuttuu myös kortista.
 * - kk on kausi kuukausina, jolloin retkeä voi tavallisesti ostaa. Tarkat päivät ovat varauskalenterissa.
 * - hinta on shared/tanaan/gygHinnat.ts:ssä päivän kanssa, ja kuva data/kauppaKuvat.ts:ssä.
 *
 * Tiedostossa ei ole tuonteja, joten testi lukee sen sellaisenaan (scripts/kauppa.test.mjs).
 */
export const KAUPPA_LAJIT = [
  'husky', 'reindeer', 'snowmobile', 'aurora', 'snowshoe', 'skiing', 'fishing', 'sauna', 'food', 'culture', 'ice', 'nature',
] as const;
export type KauppaLaji = (typeof KAUPPA_LAJIT)[number];

export const KAUPPA_PAIKAT = [
  'rovaniemi', 'levi', 'yllas', 'saariselka', 'inari', 'ruka', 'posio', 'tornio', 'pyha-luosto', 'kilpisjarvi', 'kirkkoniemi',
] as const;
export type KauppaPaikka = (typeof KAUPPA_PAIKAT)[number];

export interface KauppaRetki {
  /** GetYourGuiden tuotenumero. */
  id: string;
  nimi: string;
  /** Ensimmäinen laji lukee kortissa, kaikki löytyvät haulla. */
  lajit: readonly KauppaLaji[];
  /** Ensimmäinen on lähtöpaikka, seuraavat paikat, joissa käydään. */
  paikat: readonly KauppaPaikka[];
  /** Paikka kortissa, jos se on muu kuin lähtöpaikan nimi. */
  missa?: string;
  /** Kesto minuutteina, lyhin ja pisin. */
  kesto?: readonly [number, number];
  /**
   * Sama retki eri mittaisina, lyhin ensin: järjestäjän sivulla sisältö on sama ja vain pituus vaihtuu, mutta jokaisella on oma
   * tuotenumeronsa. Kortti on yksi, ja siinä näkyy jokainen kesto.
   */
  kestot?: readonly { id: string; min: number }[];
  kuka?: string;
  /** Kausi ensimmäisestä viimeiseen kuukauteen. Puuttuu = ympäri vuoden. */
  kk?: readonly [number, number];
}

const LUMI = [12, 3] as const;
const POHJOINEN = [11, 4] as const;
const REVONTULET = [9, 3] as const;
const KESA = [6, 9] as const;
const h = (a: number, b = a): readonly [number, number] => [a * 60, b * 60];

export const KAUPPA_RETKET: readonly KauppaRetki[] = [
  // ── Husky ──
  { id: '462526', nimi: 'Huskyajelu Joulupukin Pajakylässä', lajit: ['husky'], paikat: ['rovaniemi'], kesto: h(0.5), kuka: 'Bearhill Husky', kk: LUMI },
  { id: '462648', nimi: 'Huskyajelu 5 km ja kennelikierros', lajit: ['husky'], paikat: ['rovaniemi'], kesto: h(2.25), kuka: 'Bearhill Husky', kk: LUMI },
  { id: '437502', nimi: 'Huskysafari päivällä', lajit: ['husky'], paikat: ['rovaniemi'], kesto: h(1.5, 2), kuka: 'Safartica', kk: LUMI },
  { id: '654057', nimi: 'Huskyajelu 5 km Levillä', lajit: ['husky'], paikat: ['levi'], kesto: h(2), kuka: 'Keo Wilderness', kk: POHJOINEN },
  { id: '1107156', nimi: 'Huskysafari, välipala ja nuotio', lajit: ['husky'], paikat: ['ruka'], kesto: h(1.5, 2), kestot: [{ id: '1107170', min: 90 }, { id: '1107156', min: 120 }], kuka: 'Lammintupa', kk: POHJOINEN },
  { id: '1107191', nimi: 'Perheen huskyajelu 2,5 km', lajit: ['husky'], paikat: ['ruka'], kesto: h(0.5), kuka: 'Lammintupa', kk: POHJOINEN },
  { id: '331216', nimi: 'Huskyseikkailu 6 km, ohjaat itse', lajit: ['husky'], paikat: ['rovaniemi'], kesto: h(3.5), kuka: 'Apukka Resort', kk: LUMI },
  { id: '239642', nimi: 'Huskysafari 1–20 km, valitse matka', lajit: ['husky'], paikat: ['rovaniemi'], kesto: h(2.5, 4.5), kuka: 'NordicUnique Travels', kk: LUMI },
  { id: '404447', nimi: 'Huskysafari 7 km, ohjaat itse', lajit: ['husky'], paikat: ['levi'], kesto: h(2.5), kuka: 'Snowmobile Park Levi', kk: POHJOINEN },
  { id: '453311', nimi: 'Huskysafari oppaan kanssa, ohjaat itse', lajit: ['husky'], paikat: ['levi'], kesto: h(1, 2), kuka: 'Polar Lights Tours', kk: POHJOINEN },
  { id: '510769', nimi: 'Huskysafari Levin metsissä', lajit: ['husky'], paikat: ['levi'], kesto: h(3), kuka: 'Polar Lights Tours', kk: POHJOINEN },
  { id: '853272', nimi: 'Huskysafari 10 km ja vierailu huskytarhalla', lajit: ['husky'], paikat: ['saariselka'], kesto: h(4), kuka: 'Arctic Timetravels', kk: POHJOINEN },
  { id: '673126', nimi: 'Huskysafari 5 km ja tilavierailu', lajit: ['husky'], paikat: ['pyha-luosto'], kesto: h(1.5), kuka: 'Kairankutsu', kk: LUMI },
  { id: '901372', nimi: 'Huskyajelu ja kuuma juoma', lajit: ['husky'], paikat: ['tornio'], kesto: h(2.5), kuka: 'Sea Lapland Safaris', kk: LUMI },
  { id: '828814', nimi: 'Husky- ja poroajelu Joulupukin Pajakylässä', lajit: ['husky', 'reindeer'], paikat: ['rovaniemi'], kesto: h(4), kuka: 'RBK Travel', kk: LUMI },
  { id: '503967', nimi: 'Husky- ja poroajelu samalla retkellä', lajit: ['husky', 'reindeer'], paikat: ['levi'], kesto: h(2), kuka: 'Polar Lights Tours', kk: POHJOINEN },
  { id: '986260', nimi: 'Husky, poro ja moottorikelkka samalla retkellä', lajit: ['husky', 'reindeer', 'snowmobile'], paikat: ['levi'], kesto: h(2), kuka: 'Lovimainas', kk: POHJOINEN },
  { id: '320613', nimi: 'Huskyt, porot ja kelkka-ajelu', lajit: ['husky', 'reindeer', 'snowmobile'], paikat: ['rovaniemi'], kesto: h(5), kuka: 'Arctic Circle Snowmobile Park', kk: LUMI },
  { id: '1272707', nimi: 'Riisitunturi, huskyajelu 10 km ja lounas', lajit: ['husky', 'nature'], paikat: ['posio'], kesto: h(9), kuka: 'Into North', kk: LUMI },

  // ── Porot ──
  { id: '300556', nimi: 'Porotila ja rekiajelu', lajit: ['reindeer'], paikat: ['rovaniemi'], kesto: h(2.5), kuka: 'Arctic Circle Snowmobile Park', kk: LUMI },
  { id: '1106609', nimi: 'Poroajelu, välipala ja satuhetki', lajit: ['reindeer'], paikat: ['ruka'], kesto: h(2), kuka: 'Lammintupa', kk: POHJOINEN },
  { id: '908250', nimi: 'Vierailu porotilalla', lajit: ['reindeer'], paikat: ['tornio'], kesto: h(2), kuka: 'Sea Lapland Safaris' },
  { id: '1303463', nimi: 'Saamelaisperheen porotila ja lounas', lajit: ['reindeer', 'culture'], paikat: ['inari'], kesto: h(4), kuka: 'Finntation' },
  { id: '805244', nimi: 'Revontulet ja pororeki', lajit: ['reindeer', 'aurora'], paikat: ['saariselka'], kesto: h(2.5), kuka: 'Kuukkeli ja Lapponia Tours', kk: POHJOINEN },
  { id: '301148', nimi: 'Porot, huskyt ja Joulupukin Pajakylä', lajit: ['reindeer', 'husky', 'culture'], paikat: ['rovaniemi'], kesto: h(6), kuka: 'Arctic Circle Snowmobile Park', kk: LUMI },

  // ── Moottorikelkka ──
  { id: '509765', nimi: 'Koko päivän moottorikelkkaretki erämaahan', lajit: ['snowmobile'], paikat: ['rovaniemi'], kesto: h(8), kuka: 'Wild About Lapland', kk: LUMI },
  { id: '1107299', nimi: 'Kelkkasafari ja välipala nuotiolla', lajit: ['snowmobile'], paikat: ['ruka'], kesto: h(2, 4), kestot: [{ id: '1103626', min: 120 }, { id: '1107299', min: 240 }], kuka: 'Lammintupa', kk: POHJOINEN },
  { id: '790865', nimi: 'Moottorikelkkasafari tunturissa', lajit: ['snowmobile'], paikat: ['saariselka'], kesto: h(3.5), kuka: 'Lapland Welcome', kk: POHJOINEN },
  { id: '96006', nimi: 'Kelkkasafari Ylläksellä, koko päivä', lajit: ['snowmobile'], paikat: ['yllas'], kesto: h(6), kuka: 'Safartica', kk: POHJOINEN },
  { id: '699161', nimi: 'Moottorikelkkasafari uusilla kelkoilla', lajit: ['snowmobile'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'Arctic GM', kk: LUMI },
  { id: '330931', nimi: 'Moottorikelkkasafari erämaahan, koko päivä', lajit: ['snowmobile'], paikat: ['rovaniemi'], kesto: h(6), kuka: 'Safartica', kk: LUMI },
  { id: '54455', nimi: 'Helppo moottorikelkkasafari Rovaniemellä', lajit: ['snowmobile'], paikat: ['rovaniemi'], kesto: h(2.5, 3.5), kuka: 'Wild Nordic', kk: LUMI },
  { id: '527869', nimi: 'Opastettu moottorikelkkaseikkailu erämaassa', lajit: ['snowmobile'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'Wild About Lapland', kk: LUMI },
  { id: '404705', nimi: 'Moottorikelkkasafari, pilkkiminen ja lounas', lajit: ['snowmobile', 'fishing'], paikat: ['levi'], kesto: h(5), kuka: 'Safartica', kk: POHJOINEN },
  { id: '404689', nimi: 'Helppo moottorikelkkasafari luontoon', lajit: ['snowmobile'], paikat: ['levi'], kesto: h(2), kuka: 'Safartica', kk: POHJOINEN },
  { id: '478499', nimi: 'Moottorikelkkasafari Levin luontoon', lajit: ['snowmobile'], paikat: ['levi'], kesto: h(2, 3), kuka: 'Wild Nordic Levi', kk: POHJOINEN },
  { id: '593867', nimi: 'Moottorikelkkasafari Levin tuntureille', lajit: ['snowmobile'], paikat: ['levi'], kesto: h(4), kuka: 'Wild Nordic Levi', kk: POHJOINEN },
  { id: '997691', nimi: 'Moottorikelkkasafari Lapin kyliin', lajit: ['snowmobile'], paikat: ['levi'], kesto: h(6), kuka: 'Wild Nordic Levi', kk: POHJOINEN },
  { id: '1289642', nimi: 'Perheen moottorikelkkasafari ja pilkkiminen', lajit: ['snowmobile', 'fishing'], paikat: ['yllas'], kesto: h(3), kuka: 'Northwind Lapland', kk: POHJOINEN },
  { id: '476219', nimi: 'Moottorikelkkaseikkailu ja pilkkiminen', lajit: ['snowmobile', 'fishing'], paikat: ['yllas'], kesto: h(5), kuka: 'Safartica', kk: POHJOINEN },
  { id: '1163689', nimi: 'Moottorikelkkaretki metsään pienessä ryhmässä', lajit: ['snowmobile'], paikat: ['yllas'], kesto: h(3), kuka: 'Kylmämaa', kk: POHJOINEN },
  { id: '514130', nimi: 'Moottorikelkka-ajelu ja kuumat juomat', lajit: ['snowmobile'], paikat: ['saariselka'], kesto: h(2), kuka: 'Safartica', kk: POHJOINEN },
  { id: '516799', nimi: 'Iltaretki moottorikelkalla, nuotio ja eväät', lajit: ['snowmobile'], paikat: ['saariselka'], kesto: h(3), kuka: 'Safartica', kk: POHJOINEN },
  { id: '1139451', nimi: 'Moottorikelkalla Inarijärvelle pilkille', lajit: ['snowmobile', 'fishing'], paikat: ['inari'], missa: 'Ivalo', kesto: h(4), kuka: 'Arctic Guides', kk: POHJOINEN },
  { id: '788580', nimi: 'Moottorikelkkasafari kolmen valtakunnan rajalle', lajit: ['snowmobile'], paikat: ['kilpisjarvi'], kesto: h(3), kk: POHJOINEN },
  { id: '606672', nimi: 'Maisemasafari moottorikelkalla', lajit: ['snowmobile'], paikat: ['ruka'], kesto: h(2.5), kuka: 'Ruka Adventures', kk: POHJOINEN },
  { id: '1385664', nimi: 'Kahden päivän kelkkaretki ja yö tunturimajassa', lajit: ['snowmobile'], paikat: ['rovaniemi'], kesto: h(48), kuka: 'Arctic Attitude', kk: LUMI },

  // ── Revontulet ──
  { id: '1120706', nimi: 'Revontulia etsimässä moottorikelkalla', lajit: ['aurora', 'snowmobile'], paikat: ['rovaniemi'], kesto: h(4), kuka: 'Arctic GM', kk: LUMI },
  { id: '672280', nimi: 'Revontulien valokuvausretki Ylläksellä', lajit: ['aurora'], paikat: ['yllas'], kesto: h(4), kuka: 'Safartica', kk: REVONTULET },
  { id: '1134130', nimi: 'Revontulia lumikengillä', lajit: ['aurora', 'snowshoe'], paikat: ['ruka'], kesto: h(3), kuka: 'Ruka Adventures', kk: POHJOINEN },
  { id: '492901', nimi: 'Revontuliretki Rovaniemeltä', lajit: ['aurora'], paikat: ['rovaniemi'], kesto: h(6, 8), kuka: 'Arctic GM', kk: REVONTULET },
  { id: '693623', nimi: 'Revontuliretki Leviltä', lajit: ['aurora'], paikat: ['levi'], kesto: h(8), kuka: 'Arctic GM', kk: REVONTULET },
  { id: '600186', nimi: 'Revontulet ja tähtitaivas kaukoputkella', lajit: ['aurora'], paikat: ['levi'], kesto: h(3), kuka: 'Keo Wilderness', kk: REVONTULET },
  { id: '1220978', nimi: 'Revontulien valokuvausretki Levillä', lajit: ['aurora'], paikat: ['levi'], kesto: h(8), kuka: 'Wonderlapland', kk: REVONTULET },
  { id: '762238', nimi: 'Revontulien katselu ja välipala nuotiolla', lajit: ['aurora'], paikat: ['saariselka'], kesto: h(4), kuka: 'Lapland Welcome', kk: REVONTULET },
  { id: '826892', nimi: 'Revontulien valokuvausretki Saariselällä', lajit: ['aurora'], paikat: ['saariselka'], kesto: h(3), kuka: 'Arctic Timetravels', kk: REVONTULET },
  { id: '820274', nimi: 'Revontulijahti moottorikelkoilla', lajit: ['aurora', 'snowmobile'], paikat: ['saariselka'], kesto: h(4), kuka: 'Lapland Welcome', kk: POHJOINEN },
  { id: '863793', nimi: 'Revontuliretki Inarista', lajit: ['aurora'], paikat: ['inari'], kesto: h(4), kuka: 'Arctic Guides', kk: REVONTULET },
  { id: '407158', nimi: 'Revontuliretki moottorikelkalla', lajit: ['aurora', 'snowmobile'], paikat: ['levi'], kesto: h(3), kuka: 'Snowmobile Park Levi', kk: POHJOINEN },
  { id: '301248', nimi: 'Revontulisafari moottorikelkalla ja nuotiohetki', lajit: ['aurora', 'snowmobile'], paikat: ['rovaniemi'], kesto: h(4), kuka: 'Arctic Circle Snowmobile Park', kk: LUMI },
  { id: '192594', nimi: 'Revontulet, sauna ja grilliateria', lajit: ['aurora', 'sauna'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'NordicUnique Travels', kk: REVONTULET },

  // ── Lumikengät ──
  { id: '97047', nimi: 'Lumikengillä vanhaan metsään', lajit: ['snowshoe'], paikat: ['yllas'], kesto: h(2.5), kuka: 'Safartica', kk: POHJOINEN },
  { id: '183797', nimi: 'Lumikenkäretki luontoon Rovaniemellä', lajit: ['snowshoe', 'nature'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'NordicUnique Travels', kk: LUMI },
  { id: '1100044', nimi: 'Lumikengillä Kellostapulille ja lounas', lajit: ['snowshoe', 'food'], paikat: ['yllas'], kesto: h(5), kuka: 'Northwind Lapland', kk: POHJOINEN },
  { id: '800450', nimi: 'Lumikenkäretki UKK-puistossa', lajit: ['snowshoe', 'nature'], paikat: ['saariselka'], kesto: h(2, 4), kuka: 'Outdoor Expert', kk: POHJOINEN },
  { id: '1167711', nimi: 'Lumikengillä Muotkatunturissa', lajit: ['snowshoe', 'nature'], paikat: ['inari'], kesto: h(3), kuka: 'Muotkan Ruoktu', kk: POHJOINEN },

  // ── Hiihto ──
  { id: '521039', nimi: 'Maastohiihtoa aloittelijoille', lajit: ['skiing'], paikat: ['levi'], kesto: h(2), kuka: 'Polar Star Travel', kk: POHJOINEN },
  { id: '97059', nimi: 'Opastettu hiihtoretki erämaahan ja lounas', lajit: ['skiing', 'food'], paikat: ['yllas'], kesto: h(6), kuka: 'Safartica', kk: POHJOINEN },

  // ── Kalastus ──
  { id: '195392', nimi: 'Pilkkiretki Rovaniemellä', lajit: ['fishing'], paikat: ['rovaniemi'], kesto: h(3, 4), kuka: 'Wild About Lapland', kk: LUMI },
  { id: '468799', nimi: 'Pilkkiretki jäätyneelle järvelle', lajit: ['fishing'], paikat: ['levi'], kesto: h(3.5), kuka: 'Beyond Arctic', kk: POHJOINEN },
  { id: '539112', nimi: 'Pilkkiretki järven jäälle', lajit: ['fishing'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'Sunny Safari', kk: LUMI },
  { id: '865688', nimi: 'Pilkkiretki Saariselällä', lajit: ['fishing'], paikat: ['saariselka'], kesto: h(4), kuka: 'Arctic Tours', kk: POHJOINEN },
  { id: '1187391', nimi: 'Pilkkimään Rukalla', lajit: ['fishing'], paikat: ['ruka'], kesto: h(2.5), kuka: 'Ruka Adventures', kk: POHJOINEN },
  { id: '896901', nimi: 'Pilkkiretki moottorikelkoilla', lajit: ['fishing', 'snowmobile'], paikat: ['tornio'], kesto: h(2), kuka: 'Sea Lapland Safaris', kk: LUMI },
  { id: '1158887', nimi: 'Kuningasrapusafari Kirkkoniemeen', lajit: ['fishing', 'food'], paikat: ['saariselka', 'kirkkoniemi'], missa: 'Kirkkoniemi, lähtö Saariselältä', kesto: h(11), kuka: 'Strange World Tour' },
  { id: '1200620', nimi: 'Kuningasrapua veneellä Kirkkoniemessä', lajit: ['fishing', 'food'], paikat: ['kirkkoniemi'], missa: 'Kirkkoniemi, Norja', kesto: h(3), kuka: 'Arctic Resorts', kk: KESA },

  // ── Sauna ──
  { id: '540471', nimi: 'Perinteinen sauna ja avanto', lajit: ['sauna'], paikat: ['rovaniemi'], kesto: h(1.5), kuka: 'Pajasauna' },
  { id: '1167518', nimi: 'Savusauna ja jääsauna', lajit: ['sauna'], paikat: ['ruka'], kesto: h(2), kuka: 'Salonki Travels', kk: LUMI },
  { id: '675809', nimi: 'Oma sauna, avanto ja illallinen erämaassa', lajit: ['sauna', 'food'], paikat: ['levi'], kesto: h(4), kuka: 'Soma Adventures', kk: POHJOINEN },
  { id: '454802', nimi: 'Arctic SnowHotel ja lumisauna', lajit: ['sauna', 'culture'], paikat: ['rovaniemi'], kesto: h(5, 6), kuka: 'Arctic SnowHotel', kk: LUMI },

  // ── Ruoka ──
  { id: '1101825', nimi: 'Rovaniemen ruokakierros, neljä maistiaista', lajit: ['food'], paikat: ['rovaniemi'], kesto: h(3.5), kuka: 'Rovaniemi Insider' },
  { id: '834694', nimi: 'Keittiömestarin illallinen erämaassa', lajit: ['food'], paikat: ['saariselka'], kesto: h(3), kuka: 'Star Arctic' },
  { id: '823102', nimi: 'Maistiaisia nuotiolla kodassa', lajit: ['food'], paikat: ['yllas'], kesto: h(1.5), kuka: 'Finnomenal' },
  { id: '1205230', nimi: 'Kolmen ruokalajin illallinen Kuusamon villiruoasta', lajit: ['food'], paikat: ['ruka'], kesto: h(2.5), kuka: 'Salonki Travels' },
  { id: '672688', nimi: 'Illallinen lasi-iglussa', lajit: ['food', 'aurora'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'The Guide Father', kk: REVONTULET },

  // ── Kulttuuri ──
  { id: '404948', nimi: 'Snowman World, pääsylippu', lajit: ['culture'], paikat: ['rovaniemi'], kuka: 'Snowman World', kk: LUMI },
  { id: '302863', nimi: 'Vierailu Arctic SnowHotelissa', lajit: ['culture'], paikat: ['rovaniemi'], kesto: h(3.5), kuka: 'Arctic SnowHotel', kk: LUMI },
  { id: '833435', nimi: 'Arktikumin pääsylippu', lajit: ['culture'], paikat: ['rovaniemi'], kuka: 'Arktikum' },
  { id: '434430', nimi: 'Joulupukin Pajakylä oppaan kanssa ja lounas', lajit: ['culture'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'Wonderlapland' },
  { id: '1074394', nimi: 'Yö Arctic SnowHotelissa', lajit: ['culture'], paikat: ['rovaniemi'], kesto: h(16), kuka: 'Arctic SnowHotel', kk: LUMI },
  { id: '833481', nimi: 'Korundin taidemuseon pääsylippu', lajit: ['culture'], paikat: ['rovaniemi'], kuka: 'Korundi' },
  { id: '1205565', nimi: 'Alvar Aallon Rovaniemi oppaan kanssa', lajit: ['culture'], paikat: ['rovaniemi'], kesto: h(2.5), kuka: 'Arctic Lapland Tours' },
  { id: '1391922', nimi: 'Saamelaismuseo Siida ja Inarin kylä', lajit: ['culture'], paikat: ['saariselka', 'inari'], missa: 'Inari, lähtö Saariselältä', kesto: h(6), kuka: 'Lapland Welcome' },
  { id: '1073428', nimi: 'Retki Luoston ametistikaivokselle', lajit: ['culture', 'nature'], paikat: ['saariselka', 'pyha-luosto'], missa: 'Luosto, lähtö Saariselältä', kesto: h(3), kuka: 'UniQ Lapland' },

  // ── Jää ja lumi ──
  { id: '486232', nimi: 'Jääkellunta Rovaniemellä', lajit: ['ice'], paikat: ['rovaniemi'], kesto: h(3), kuka: 'Nordic Adventures', kk: LUMI },
  { id: '311913', nimi: 'Jääkarting Rovaniemellä', lajit: ['ice'], paikat: ['rovaniemi'], kesto: h(1.5), kuka: 'Access Lapland', kk: LUMI },
  { id: '495459', nimi: 'Jääkarting Levillä', lajit: ['ice'], paikat: ['levi'], kesto: h(1, 1.5), kuka: 'Ice Karting Levi', kk: POHJOINEN },
  { id: '97086', nimi: 'Jääkellunta Ylläsjärvellä', lajit: ['ice'], paikat: ['yllas'], kesto: h(2.5), kuka: 'Safartica', kk: LUMI },
  { id: '504004', nimi: 'Jäänmurtaja Sampo ja jääkellunta', lajit: ['ice'], paikat: ['tornio'], missa: 'Kemi', kesto: h(6.5, 7), kuka: 'The Icebreaking Company', kk: [12, 4] },
  { id: '727868', nimi: 'Jäänmurtaja Sampo Torniosta tai Haaparannalta', lajit: ['ice'], paikat: ['tornio'], missa: 'Tornio ja Haaparanta', kesto: h(8, 8.5), kuka: 'Icebreaking Company', kk: [12, 4] },
  { id: '727384', nimi: 'Jäänmurtaja Arktis ja jääkellunta', lajit: ['ice'], paikat: ['tornio'], missa: 'Kemi', kesto: h(6), kuka: 'Icebreaking Company', kk: [12, 4] },

  // ── Luonto ──
  { id: '349531', nimi: 'Korouoman kanjoni ja jääputoukset', lajit: ['nature'], paikat: ['rovaniemi', 'posio'], missa: 'Posio, lähtö Rovaniemeltä', kesto: h(7), kuka: 'Wild About Lapland', kk: LUMI },
  { id: '495118', nimi: 'Korouoman jääputoukset ja grillaus', lajit: ['nature'], paikat: ['rovaniemi', 'posio'], missa: 'Posio, lähtö Rovaniemeltä', kesto: h(7), kuka: 'Arctic GM', kk: LUMI },
  { id: '462678', nimi: 'Korouoman jääputoukset ja ammattilaisen kuvat', lajit: ['nature'], paikat: ['rovaniemi', 'posio'], missa: 'Posio, lähtö Rovaniemeltä', kesto: h(6.5), kuka: 'Beyond Arctic', kk: LUMI },
  { id: '830206', nimi: 'Korouoman jääputoukset ja lounas nuotiolla', lajit: ['nature'], paikat: ['posio'], kesto: h(6), kuka: 'Uncle Alex Travel', kk: LUMI },
  { id: '439000', nimi: 'Päivä Riisitunturilla ja lounas', lajit: ['nature'], paikat: ['rovaniemi', 'posio'], missa: 'Posio, lähtö Rovaniemeltä', kesto: h(8), kuka: 'Wild About Lapland' },
  { id: '786889', nimi: 'Ranuan eläinpuisto kuljetuksineen', lajit: ['nature'], paikat: ['rovaniemi'], missa: 'Ranua, lähtö Rovaniemeltä', kesto: h(5), kuka: 'SV Travel Rovaniemi' },
  { id: '515201', nimi: 'Fatbike-retki lumisessa metsässä', lajit: ['nature'], paikat: ['levi'], kesto: h(2.5), kuka: 'Polar Star Travel', kk: POHJOINEN },
  { id: '388479', nimi: 'Koko päivän melontaretki', lajit: ['nature'], paikat: ['rovaniemi'], kesto: h(6), kuka: 'Wild About Lapland', kk: KESA },
  { id: '1231030', nimi: 'Patikkaretki Korouomaan ja Auttikönkäälle', lajit: ['nature'], paikat: ['rovaniemi', 'posio'], missa: 'Posio, lähtö Rovaniemeltä', kesto: h(7), kuka: 'The Treasure of Lapland', kk: KESA },
  { id: '1391700', nimi: 'Kajakkiretki, Auttiköngäs ja Korouoma', lajit: ['nature'], paikat: ['rovaniemi', 'posio'], missa: 'Posio, lähtö Rovaniemeltä', kesto: h(10), kuka: 'Highland Lapland', kk: KESA },
];
