import { KAUPPA_RETKET, type KauppaLaji, type KauppaRetki } from './kauppa.ts';

/**
 * Kategoriasivu kaupan retkilistalla (components/LajiKauppa.tsx). Sivun yläosan valinta, opaskortti ja lista käyttävät samaa ryhmää, joten
 * sama luku on joka kohdassa (Hero 1.1.2027: "samalla sivulla on kaksi eri lukua samasta asiasta"). Retki voi olla kahdessa ryhmässä,
 * esimerkiksi kelkkaretki, jolla pilkitään. Ryhmää, josta ei ole retkeä myynnissä, ei ole.
 * Tekstit ovat data/guides.fi.ts:n `kortit`-kentässä samalla avaimella.
 */
export interface LajiRyhma {
  avain: string;
  mukana?: (r: KauppaRetki) => boolean;
  /** Yrityksen oma retki kuuluu ryhmään, kun sen laji on tässä. */
  omat?: readonly KauppaLaji[];
  /** Ryhmä on paikkoja eikä retkiä (hiihtokeskukset, kansallispuistot): tunnukset data/activities.ts:stä. Valinta vie niihin samalla sivulla. */
  paikat?: readonly string[];
  kuva: string;
  /** Rajaus, jotta laji ja ihminen näkyvät isona: kohta ja suurennos. Kuvatiedostoa ei muuteta. */
  at: string;
  zoom?: number;
}

const on = (l: KauppaLaji) => (r: KauppaRetki) => r.lajit.includes(l);
const idt = (...ids: string[]) => (r: KauppaRetki) => ids.includes(r.id);
export const LAJI_RYHMAT: Record<string, readonly LajiRyhma[]> = {
  adventure: [
    { avain: 'kelkka', omat: ['snowmobile'], mukana: (r) => r.lajit.includes('snowmobile'), kuva: '/images/retket/kelkka-kodalla.webp', at: '50% 50%', zoom: 1.15 },
    { avain: 'pilkki', omat: ['fishing'], mukana: (r) => r.lajit.includes('fishing') && !r.lajit.includes('food'), kuva: '/images/retket/pilkkijat.webp', at: '80% 55%', zoom: 1.5 },
    { avain: 'murtaja', mukana: idt('504004', '727868', '727384', '486232', '97086'), kuva: '/images/retket/jaakellunta-kaksi.webp', at: '100% 74%', zoom: 2.1 },
    { avain: 'putous', mukana: idt('349531', '495118', '462678', '830206'), kuva: '/images/retket/korouoma-retkeilija.webp', at: '62% 62%', zoom: 1.7 },
    { avain: 'karting', mukana: idt('311913', '495459'), kuva: '/images/retket/jaakarting-radalla.webp', at: '45% 25%', zoom: 1.1 },
  ],
  animals: [
    { avain: 'husky', omat: ['husky'], mukana: on('husky'), kuva: '/images/heroes/slider-10-husky-team-768.webp', at: '41% 18%', zoom: 2.1 },
    { avain: 'poro', omat: ['reindeer'], mukana: on('reindeer'), kuva: '/images/activities/winter/reindeer-snowfall.webp', at: '27% 27%', zoom: 2.1 },
    { avain: 'elainpuisto', mukana: idt('786889'), kuva: '/images/activities/wildlife/polar-bears.webp', at: '50% 50%' },
  ],
  'northern-lights': [
    { avain: 'auto', omat: ['aurora'], mukana: idt('492901', '693623', '863793'), kuva: '/images/activities/northern-lights/aurora-kemijarvi-cabin-768.webp', at: '50% 76%' },
    { avain: 'kamera', mukana: idt('672280', '1220978', '826892'), kuva: '/images/activities/northern-lights/aurora-levi-bands-768.webp', at: '50% 50%' },
    { avain: 'kelkka', mukana: (r) => r.lajit.includes('aurora') && r.lajit.includes('snowmobile'), kuva: '/images/activities/northern-lights/aurora-enontekio-hetta-768.webp', at: '50% 60%' },
    { avain: 'rauhassa', mukana: idt('762238', '600186', '192594', '805244', '672688', '1134130'), kuva: '/images/activities/winter/snowshoe-forest-768.webp', at: '50% 50%' },
  ],
  'winter-sports': [
    { avain: 'rinteet', paikat: ['lev-ski-resort', 'rov-ounasvaara-ski', 'yll-ski-resort', 'ruk-ski-resort', 'pyh-ski-resort', 'kem-suomu-ski'], kuva: '/images/activities/winter/downhill-skiers-768.webp', at: '50% 55%' },
    { avain: 'lumikengat', omat: ['snowshoe'], mukana: on('snowshoe'), kuva: '/images/activities/winter/snowshoe-forest-768.webp', at: '50% 50%' },
    { avain: 'hiihto', omat: ['skiing'], mukana: on('skiing'), kuva: '/images/activities/winter/cross-country-768.webp', at: '50% 50%' },
    { avain: 'pyora', mukana: idt('515201'), kuva: '/images/activities/winter/fatbike-snow-768.webp', at: '50% 70%' },
  ],
  wellness: [
    { avain: 'sauna', omat: ['sauna'], mukana: on('sauna'), kuva: '/images/activities/wellness/smoke-sauna-siida-inari-768.webp', at: '50% 50%' },
    { avain: 'kellunta', mukana: idt('486232', '97086', '504004', '727384'), kuva: '/images/activities/wellness/ice-floating-768.webp', at: '52% 66%', zoom: 1.9 },
  ],
  culture: [
    { avain: 'joulupukki', mukana: idt('434430', '828814', '301148', '462526'), kuva: '/images/activities/culture/santa-village-winter-768.webp', at: '50% 50%' },
    { avain: 'lumi', mukana: idt('404948', '302863', '1074394', '454802'), kuva: '/images/activities/culture/snow-village-768.webp', at: '50% 50%' },
    { avain: 'museo', omat: ['culture'], mukana: idt('833435', '833481', '1205565', '1391922', '1073428'), kuva: '/images/activities/culture/amethyst-768.webp', at: '50% 50%', zoom: 1.2 },
    { avain: 'kohteet', paikat: ['rov-santa-village', 'rov-santapark', 'kem-santas-village', 'tor-snowcastle', 'ina-siida-museum', 'pos-pentik', 'saa-gold-panning', 'pyh-amethyst-mine'], kuva: '/images/activities/culture/ceramics-768.webp', at: '50% 50%' },
  ],
  food: [
    { avain: 'tuli', omat: ['food'], mukana: idt('834694', '823102', '675809'), kuva: '/images/activities/food/campfire-salmon-768.webp', at: '50% 50%' },
    { avain: 'poyta', mukana: idt('1205230', '672688', '1101825'), kuva: '/images/activities/food/salmon-plate-768.webp', at: '50% 50%' },
    { avain: 'rapu', mukana: idt('1158887', '1200620'), kuva: '/images/activities/fishing/fishing-kingcrab-768.webp', at: '50% 42%' },
  ],
  summer: [
    { avain: 'puistot', paikat: ['yll-pallas-hike', 'saa-uk-national-park', 'ina-pielpajärvi', 'ruk-karhunkierros', 'pos-riisitunturi', 'pyh-national-park', 'tor-green-zone', 'lev-bike-park'], kuva: '/images/activities/summer/pallas-fells-768.webp', at: '50% 50%' },
    { avain: 'vesi', omat: ['nature'], mukana: idt('388479', '1391700', '1200620'), kuva: '/images/activities/summer/kayak-inari-768.webp', at: '50% 50%' },
    { avain: 'patikka', mukana: idt('1231030', '1391700'), kuva: '/images/retket/vesiputous-kesalla.webp', at: '50% 50%' },
  ],
  fishing: [
    { avain: 'pilkki', omat: ['fishing'], mukana: (r) => r.lajit.includes('fishing') && !r.lajit.includes('food') && !r.lajit.includes('snowmobile'), kuva: '/images/activities/fishing/ice-fishing-hole-768.webp', at: '50% 50%' },
    { avain: 'kelkka', mukana: (r) => r.lajit.includes('fishing') && r.lajit.includes('snowmobile'), kuva: '/images/activities/winter/snowmobile-saariselka-768.webp', at: '40% 50%', zoom: 1.5 },
    { avain: 'rapu', mukana: idt('1158887', '1200620'), kuva: '/images/activities/fishing/fishing-kingcrab-768.webp', at: '50% 42%' },
  ],
};
/** Listan kärki kategorian omista lajeista: seikkailusivu ei ala huskyretkellä, jolla on myös kelkka-ajelu. */
export const LAJIN_ETURIVI: Record<string, readonly KauppaLaji[]> = { adventure: ['snowmobile', 'ice', 'fishing', 'nature', 'snowmobile', 'snowmobile', 'ice', 'snowmobile'], animals: ['husky', 'reindeer', 'husky', 'nature', 'husky', 'reindeer', 'husky', 'reindeer'] };
/** Sivun kaikki retket, kukin kerran. */
export const lajinRetket = (slug: string): KauppaRetki[] => KAUPPA_RETKET.filter((r) => (LAJI_RYHMAT[slug] ?? []).some((g) => g.mukana?.(r)));
