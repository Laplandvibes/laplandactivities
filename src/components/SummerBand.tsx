import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AffiliateCTA from './AffiliateCTA';
import Kuvalaatta, { LAATTA } from './Kuvalaatta';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { WINTER_BAND } from '../i18n/winterBand';
import { currentSeasonBucket } from '../i18n/seasonWords';

// Kortin valokuva, paikat 1:1 tekstien kanssa (copy.summerBand.highlights ja WINTER_BAND.highlights). Ennen kortissa oli viivaikoni;
// Vesa 18.12.2026: "täällä on tekoälykuvakkeet vielä laatikoihin piirretty".
const SUMMER_PHOTOS = ['/images/activities/summer/pallas-fells.webp', '/images/activities/summer/kayak-inari.webp', '/images/activities/fishing/kukkolankoski.webp', '/images/categories/summer.webp'];
const WINTER_PHOTOS = ['/images/activities/winter/husky-ride-ruka.webp', '/images/activities/winter/snowmobile-saariselka.webp', '/images/activities/northern-lights/aurora-inari-bands.webp', '/images/activities/fishing/fishing-ice.webp'];

export const KAUSIKAISTAN_KUVAT = [...SUMMER_PHOTOS, ...WINTER_PHOTOS];

// GYG-polku per kortti (paikat 1:1 kuten ikonit). 🔴 8.10.2026 asti nämä olivat hakusanoja
// ("salmon fishing lapland"), joita GYG:n /s?q= ei ole totellut 23.8. jälkeen; Worker taittoi
// ne aihekategoriaan turvaverkkona. Nyt polku suoraan. Kaikki Lapin tason kategoriat on
// mitattu (hubin gygCategories.ts 10.8./23.8.: vaellus 147, melonta 24, kalastus 103,
// husky 134, moottorikelkka 186, revontulet 307). Keskiyön auringolle GYG:ssä ei ole
// kategoriaa ⇒ Lapin sijaintisivu. Kortit ovat aihekortteja, eivät varausnappeja.
const LAPLAND_CAT = 'lapland-finland-l2652';
const SUMMER_PATHS = [
  `${LAPLAND_CAT}/hiking-tc71`,
  `${LAPLAND_CAT}/canoe-kayak-tours-tc61`,
  `${LAPLAND_CAT}/fishing-tours-tc62`,
  'lappi-suomi-l2652',
];
const WINTER_PATHS = [
  `${LAPLAND_CAT}/dog-sledding-husky-tours-tc118`,
  `${LAPLAND_CAT}/snowmobile-tours-tc119`,
  `${LAPLAND_CAT}/northern-lights-tc310`,
  `${LAPLAND_CAT}/fishing-tours-tc62`,
];

/**
 * Seasonal hero band on Home. Owner finding #3: a summer hero must not sit above
 * winter content. This band flips its WHOLE payload (copy, image, GYG paths,
 * accent icon) to match the live season — currentSeasonBucket(): spring+summer (May–Aug)
 * show summer, autumn+winter (Sep–Apr) show the coming winter — so the
 * page a visitor lands on is internally consistent.
 */
export default function SummerBand() {
  const lang = useLang();
  const to = useLocalePath();
  const isSummer = currentSeasonBucket() === 'summer';

  const c = isSummer ? COPY[lang].summerBand : WINTER_BAND[lang];
  const photos = isSummer ? SUMMER_PHOTOS : WINTER_PHOTOS;
  const gygPaths = isSummer ? SUMMER_PATHS : WINTER_PATHS;
  const sids = isSummer
    ? ['summer_hiking', 'summer_kayak', 'summer_fishing', 'summer_midnight']
    : ['winter_husky', 'winter_snowmobile', 'winter_aurora', 'winter_icefishing'];
  const browseTo = isSummer ? '/categories/summer' : '/categories/northern-lights';
  // Pääpainike on selausnappi ("Selaa retkiä", 8.10.2026) ⇒ oma sid. Kesä: Lapin lista;
  // talvi: Lapin talvilajien kategoria (648 tuotetta, picks.ts CATEGORY_LINKS).
  const sectionSid = isSummer ? 'summer_band_browse' : 'winter_band_browse';
  const sectionPath = isSummer ? 'lappi-suomi-l2652' : `${LAPLAND_CAT}/snow-winter-sports-tc113`;

  return (
    <section className="border-y border-white/5 bg-deep-night px-4 py-7 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 text-center sm:mb-8 lg:text-left">
          <p className="mb-2 text-vibe-pink text-xs font-semibold tracking-[0.2em] uppercase max-sm:hidden">{c.eyebrow}</p>
          <h2 className="font-heading text-[28px] leading-[1.06] sm:text-5xl lv-head text-balance">{c.h2}</h2>
          <p className="mt-3 max-w-3xl text-left text-base leading-relaxed text-snow/90 text-pretty max-lg:mx-auto sm:text-lg">{c.lead}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {c.highlights.map((h, i) => (
            <AffiliateCTA key={sids[i]} partner="activities" sid={sids[i]} destination={gygPaths[i]} className={`${LAATTA} flex-col`}>
              <Kuvalaatta kuva={photos[i]} alt="" nimi={h.title} taso="p">
                <p className="mt-1 text-base leading-snug max-sm:hidden">{h.body}</p>
              </Kuvalaatta>
            </AffiliateCTA>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center gap-1 sm:mt-8 sm:flex-row sm:justify-center sm:gap-7 lg:justify-start">
          <AffiliateCTA partner="activities" sid={sectionSid} destination={sectionPath} className="lvy-nappi max-sm:w-full">{c.bookCta}</AffiliateCTA>
          <Link to={to(browseTo)} className="inline-flex min-h-[48px] items-center gap-2 text-base font-semibold text-[#002F6C] underline decoration-[#9DB4D2] decoration-2 underline-offset-[6px] hover:decoration-[#002F6C]">
            {c.browseCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Ei GetYourGuiden upotusta tänne: etusivulla on jo yksi (Vesa 2026-07-07: samat tuotteet kahdesti samalla sivulla). */}
    </section>
  );
}
