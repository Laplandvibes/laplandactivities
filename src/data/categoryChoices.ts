import type { TripCategory } from '../lib/ownTrips';

/**
 * The one choice of each category page (the owner 18.12.2026): "Minkä eläimen haluat tavata?" instead of a bare "Browse" button.
 * A choice narrows the list below and scrolls to it. The counts are counted from the cards at render time, never written here.
 *
 * `ids` are ids of data/activities.ts; a card that fits no choice stays in "All". `trips` are the kinds of the local
 * companies' own trips that belong to the choice. Words: src/locales/categoryChoices.ts (scripts/category-choices.test.mjs checks both).
 */
export interface Choice {
  key: string;
  ids: readonly string[];
  trips?: readonly TripCategory[];
  /** The small photo: object-position, a zoom towards the same point, in the narrower copy of the file. */
  img: string;
  at: string;
  zoom?: number;
}

export const CATEGORY_CHOICES: Record<string, readonly Choice[]> = {
  adventure: [
    { key: 'snowmobile', ids: ['rov-snowmobile-full', 'lev-snowmobile', 'yll-snowmobile', 'saa-snowmobile', 'ruk-snowmobile'], trips: ['snowmobile'], img: '/images/activities/winter/snowmobile-saariselka-768.webp', at: '40% 50%', zoom: 1.5 },
    { key: 'karting', ids: ['lev-ice-karting', 'rov-ice-karting'], img: '/images/heroes/inari-winter-lake-768.webp', at: '50% 50%' },
    { key: 'pilkki', ids: ['lev-ice-fishing', 'saa-ice-fishing'], img: '/images/activities/fishing/ice-fishing-drill-768.webp', at: '50% 10%' },
    { key: 'ice', ids: ['tor-icebreaker', 'ruk-ice-climbing', 'pos-korouoma', 'rov-arctic-snow-hotel', 'ruk-river-rafting'], img: '/images/activities/winter/icebreaker-sampo-768.webp', at: '75% 70%', zoom: 1.1 },
  ],
  animals: [
    { key: 'husky', ids: ['rov-husky-safari', 'rov-husky-summer', 'lev-husky-safari', 'yll-husky', 'ruk-husky', 'kem-husky-safari'], trips: ['husky'], img: '/images/heroes/slider-10-husky-team-768.webp', at: '41% 18%', zoom: 2.1 },
    { key: 'reindeer', ids: ['rov-reindeer-farm', 'lev-samiland', 'yll-reindeer', 'ina-sami-experience'], trips: ['reindeer'], img: '/images/activities/winter/reindeer-snowfall.webp', at: '27% 27%', zoom: 2.1 },
    { key: 'bear', ids: ['ruk-bear-watching', 'rov-ranua-zoo'], img: '/images/choices/bear.webp', at: '45% 30%', zoom: 1.25 },
  ],
  'northern-lights': [
    { key: 'bus', ids: ['saa-aurora-hunt', 'ina-aurora', 'yll-aurora-hunt'], img: '/images/activities/northern-lights/aurora-kemijarvi-cabin-768.webp', at: '50% 76%' },
    { key: 'snowshoes', ids: ['ruk-aurora', 'pyh-aurora-snowshoe'], img: '/images/activities/winter/snowshoe-forest-768.webp', at: '50% 50%' },
    { key: 'sled', ids: ['rov-aurora-snowmobile'], img: '/images/activities/northern-lights/aurora-enontekio-hetta-768.webp', at: '50% 60%' },
    { key: 'camera', ids: ['lev-aurora-photo', 'yll-aurora-hunt'], img: '/images/activities/northern-lights/aurora-levi-bands-768.webp', at: '50% 50%' },
  ],
  'winter-sports': [
    { key: 'downhill', ids: ['lev-ski-resort', 'rov-ounasvaara-ski', 'yll-ski-resort', 'ruk-ski-resort', 'pyh-ski-resort', 'kem-suomu-ski'], img: '/images/activities/winter/downhill-skiers-768.webp', at: '50% 55%' },
    { key: 'xc', ids: ['yll-cross-country'], trips: ['skiing'], img: '/images/activities/winter/cross-country-768.webp', at: '50% 50%' },
    { key: 'snowshoe', ids: ['yll-snowshoe'], trips: ['snowshoe'], img: '/images/activities/winter/snowshoe-forest-768.webp', at: '50% 50%' },
    { key: 'fatbike', ids: ['lev-fatbike'], img: '/images/activities/winter/fatbike-snow-768.webp', at: '50% 70%' },
  ],
  wellness: [
    { key: 'sauna', ids: ['saa-kiilopaa-sauna'], trips: ['sauna'], img: '/images/activities/wellness/smoke-sauna-siida-inari-768.webp', at: '50% 50%' },
    { key: 'float', ids: ['rov-ice-floating'], img: '/images/activities/wellness/ice-floating-768.webp', at: '52% 66%', zoom: 1.9 },
  ],
  culture: [
    { key: 'santa', ids: ['rov-santa-village', 'rov-santapark', 'kem-santas-village'], img: '/images/activities/culture/santa-village-winter-768.webp', at: '50% 50%' },
    { key: 'snow', ids: ['lev-snowvillage', 'yll-lainio-snow', 'tor-snowcastle'], img: '/images/activities/culture/snow-village-768.webp', at: '50% 50%' },
    { key: 'museum', ids: ['ina-siida-museum', 'rov-arktikum', 'pos-pentik'], img: '/images/activities/culture/ceramics-768.webp', at: '50% 50%' },
    { key: 'mine', ids: ['saa-gold-panning', 'saa-amethyst-mine', 'pyh-amethyst-mine'], img: '/images/activities/culture/amethyst-768.webp', at: '50% 50%', zoom: 1.2 },
  ],
  food: [
    { key: 'fire', ids: ['rov-campfire-dinner', 'lev-kota-dinner'], img: '/images/activities/food/campfire-salmon-768.webp', at: '50% 50%' },
    { key: 'forage', ids: ['ina-berry-foraging'], img: '/images/activities/summer/foraging-768.webp', at: '97% 62%', zoom: 2 },
    { key: 'whitefish', ids: ['tor-whitefish-festival'], img: '/images/activities/fishing/kukkolankoski-768.webp', at: '50% 50%' },
  ],
  summer: [
    { key: 'hike', ids: ['yll-pallas-hike', 'saa-uk-national-park', 'ina-pielpajärvi', 'ruk-karhunkierros', 'pos-riisitunturi', 'pyh-national-park'], trips: ['hiking'], img: '/images/activities/summer/pallas-fells-768.webp', at: '50% 50%' },
    { key: 'water', ids: ['ina-midnight-kayak', 'ina-lake-cruise', 'tor-salmon-fishing'], trips: ['paddling'], img: '/images/activities/summer/kayak-inari-768.webp', at: '50% 50%' },
    { key: 'golf', ids: ['lev-midnight-sun-golf', 'tor-green-zone'], img: '/images/activities/summer/golf-tornio.webp', at: '50% 50%' },
    { key: 'bike', ids: ['lev-bike-park'], img: '/images/activities/summer/mtb-bikepark-768.webp', at: '50% 50%' },
  ],
  fishing: [
    { key: 'icefishing', ids: ['kem-ice-fishing', 'act-ice-fishing-great', 'act-ice-fishing-rovaniemi', 'act-ice-fishing-smallgroup'], img: '/images/activities/fishing/ice-fishing-hole-768.webp', at: '50% 50%' },
    { key: 'crab', ids: ['act-kingcrab-kirkenes-saariselka', 'act-kingcrab-rib-kirkenes'], img: '/images/activities/fishing/fishing-kingcrab-768.webp', at: '50% 42%' },
  ],
};
