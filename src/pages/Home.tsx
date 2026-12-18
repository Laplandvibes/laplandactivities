import ProductRail from '../shared/ads/ProductRail'
import { respImg } from '../lib/respImg';
import { TAYSI_RUUDUKKO, taysiRivi } from '../lib/taysiRivi';
import scandinavianoutdoorRail from '../shared/ads/rails/scandinavianoutdoor'
import scandinavianoutdoorPicks from '../shared/ads/data/scandinavianoutdoorPicks'
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Snowflake, Leaf, Sun, Trees, Sparkles } from 'lucide-react';
import Hero from '../components/Hero';
import ActivityCard from '../components/ActivityCard';
import BookingCTA from '../components/BookingCTA';
import Newsletter from '../components/Newsletter';
import AffiliateCTA from '../components/AffiliateCTA';
import SummerBand from '../components/SummerBand';
import HotelsStrip from '../components/HotelsStrip';
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots';
import { AD_SLOTS } from '../data/adSlots';
import { categories } from '../data/categories';
import { destinations } from '../data/destinations';
import { activities, getFeaturedActivities, getActivitiesByCategory, getActivitiesByDestination } from '../data/activities';
import { imageForActivity, imageForCategory, imageForDestination, assignActivityImages, SLIDERIN_KUVAT, focalFor } from '../data/images';
import PhotoCredit from '../components/PhotoCredit';
import { hotelsQueryForDestination } from '../data/affiliate';
import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { localizeCategory, localizeDestination } from '../locales/data';
import { trackEvent } from '../lib/analytics';
import GygPicks from '../components/GygPicks';
import { AppPromoHero } from '../components/AppPromo';
import OwnTrips from '../components/OwnTrips';
import { useOwnTrips } from '../lib/useOwnTrips';
import { RETKET } from '../locales/retket';

// Sibling LaplandVibes ecosystem sites linked from the home page, index-aligned
// to COPY[lang].relatedSites.links. These are OUR OWN sites — plain in-content
// links with rel="noopener" (NOT affiliate rel attributes).
const RELATED_SITES: { host: string; url: string }[] = [
  { host: 'laplandhuskysafaris', url: 'https://laplandhuskysafaris.com' },
  { host: 'laplandsnowmobile', url: 'https://laplandsnowmobile.com' },
  { host: 'laplandskiresorts', url: 'https://laplandskiresorts.com' },
  { host: 'laplandnature', url: 'https://laplandnature.com' },
  { host: 'laplandstays', url: 'https://laplandstays.com' },
];

const BCP47: Record<Lang, string> = {
  en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES',
  'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};
const URL_SEG: Record<Lang, string> = {
  en: '', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'br', 'zh-CN': 'cn',
  ko: 'kr', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
};
// Localized one-liner descriptions for the WebSite + TouristTrip schemas.
const HOME_DESC: Record<Lang, string> = {
  en: 'Husky rides, reindeer sleighs, snowmobile safaris, aurora hunts and summer hikes across Finnish Lapland.',
  fi: 'Huskyajelut, porokyydit, moottorikelkkasafarit, revontuliretket ja kesävaellukset Suomen Lapissa.',
  de: 'Huskyfahrten, Rentierschlitten, Schneemobil-Safaris, Polarlichtjagden und Sommerwanderungen in Finnisch-Lappland.',
  ja: 'フィンランド・ラップランドのハスキー犬ぞり、トナカイそり、スノーモービル、オーロラハント、夏のハイキング。',
  es: 'Paseos en husky, trineos de renos, safaris en moto de nieve, cazas de auroras y excursiones de verano en la Laponia finlandesa.',
  'pt-BR': 'Passeios de husky, trenós de renas, safáris de moto de neve, caça à aurora e trilhas de verão na Lapônia finlandesa.',
  'zh-CN': '芬兰拉普兰的哈士奇雪橇、驯鹿雪橇、雪地摩托、极光之旅与夏季徒步。',
  ko: '핀란드 라플란드의 허스키 라이드, 순록 썰매, 스노모빌 사파리, 오로라 헌팅, 여름 하이킹.',
  fr: 'Safaris en traîneau de huskies, balades en traîneau de rennes, safaris en motoneige, chasses aux aurores et randonnées d\'été en Laponie finlandaise.',
  it: 'Giri in husky, slitte trainate da renne, safari in motoslitta, caccia all\'aurora ed escursioni estive nella Lapponia finlandese.',
  nl: 'Husky-tochten, rendiersleeën, sneeuwscootersafari\'s, noorderlichtjachten en zomerwandelingen in Fins Lapland.',
  sv: 'Huskyturer, renslädar, snöskotersafarier, norrskensjakter och sommarvandringar i finska Lappland.',
};

const SEASON_ICONS = [Snowflake, Trees, Sun, Leaf];
const SEASON_ACCENTS = ['arctic-cyan', 'aurora-green', 'vibe-pink', 'vibe-pink'];
/** Kuluva kausi samassa järjestyksessä kuin COPY.home.seasons: talvi 11–3, kevät 4–5, kesä 6–8, syksy 9–10. */
const kausiNyt = (): number => { const k = new Date().getMonth() + 1; return k >= 11 || k <= 3 ? 0 : k <= 5 ? 1 : k <= 8 ? 2 : 3; };
/** Puhelimella pitkästä listasta näkyy näin monta, ja nappi avaa loput samaan kohtaan (SAANNOT.md kohta 53). */
const PUHELIMELLA = 4;

// Per-question links to the pages that back each FAQ answer (Vesa 2026-07-07:
// FAQ answers must point to our own supporting content). Labels reuse the
// existing nav translations — no new keys, works in all 11 languages.
const FAQ_LINKS: { route: string; label: 'categories' | 'destinations' | 'about' }[][] = [
  [{ route: '/categories', label: 'categories' }],                                              // 1 what activities
  [{ route: '/categories', label: 'categories' }],                                              // 2 winter vs summer
  [{ route: '/categories', label: 'categories' }, { route: '/about', label: 'about' }],         // 3 costs → browse + how we list
  [{ route: '/categories', label: 'categories' }],                                              // 4 kids
  [{ route: '/destinations', label: 'destinations' }, { route: '/categories', label: 'categories' }], // 5 booking ahead
];

export default function Home() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].home;
  const rs = COPY[lang].relatedSites;
  const faq = COPY[lang].faq;
  const own = useOwnTrips(lang).trips;
  const featured = getFeaturedActivities();
  const featuredImgs = assignActivityImages(featured, SLIDERIN_KUVAT);  // list-aware: alternates multi-image themes, no adjacent repeats
  const [kaikkiPoiminnat, setKaikkiPoiminnat] = useState(false);
  const [kausi, setKausi] = useState(kausiNyt);
  const totalActivities = activities.length;
  const totalDestinations = destinations.length;

  return (
    <>
      <Helmet>
        <title>{c.metaTitle}</title>
        <meta name="description" content={c.metaDescription} />
        <link rel="canonical" href={URL_SEG[lang] ? `https://laplandactivities.fi/${URL_SEG[lang]}/` : 'https://laplandactivities.fi/'} />
        <meta property="og:description" content={c.metaDescription} />
        <meta property="og:url" content={URL_SEG[lang] ? `https://laplandactivities.fi/${URL_SEG[lang]}/` : 'https://laplandactivities.fi/'} />
        {(Object.keys(URL_SEG) as Lang[]).map((l) => (
          <link key={l} rel="alternate" hrefLang={l} href={URL_SEG[l] ? `https://laplandactivities.fi/${URL_SEG[l]}/` : 'https://laplandactivities.fi/'} />
        ))}
        <link rel="alternate" hrefLang="x-default" href="https://laplandactivities.fi/" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': 'https://laplandactivities.fi/#org',
              name: 'LaplandActivities',
              url: 'https://laplandactivities.fi',
              logo: 'https://laplandactivities.fi/favicon.svg',
              inLanguage: BCP47[lang],
              parentOrganization: { '@type': 'Organization', name: 'LaplandVibes', url: 'https://laplandvibes.com' },
              sameAs: [
                'https://youtube.com/@laplandvibes',
                'https://facebook.com/laplandvibes',
                'https://instagram.com/laplandvibesofficial',
                'https://tiktok.com/@laplandvibes',
              ],
            },
            {
              '@type': 'WebSite',
              '@id': 'https://laplandactivities.fi/#site',
              url: 'https://laplandactivities.fi',
              name: 'LaplandActivities',
              description: HOME_DESC[lang],
              inLanguage: BCP47[lang],
              publisher: { '@id': 'https://laplandactivities.fi/#org' },
            },
            {
              '@type': 'TouristTrip',
              '@id': 'https://laplandactivities.fi/#trip',
              name: 'Lapland Activities & Tours',
              description: HOME_DESC[lang],
              inLanguage: BCP47[lang],
              touristType: ['Adventure tourism', 'Winter sports', 'Nature tourism'],
              provider: { '@id': 'https://laplandactivities.fi/#org' },
            },
            {
              '@type': 'FAQPage',
              '@id': 'https://laplandactivities.fi/#faq',
              inLanguage: BCP47[lang],
              mainEntity: faq.items.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ],
        })}</script>
      </Helmet>

      <Hero />

      {/* Heron alle se mitä lukija tuli hakemaan: kategoriat kuvakortteina.
          Ei mainosta eikä talon omaa puhetta ensimmäiseksi (Vesa 18.9.2026
          etusivusääntö, 19.9. tälle sivustolle: "heti action"). */}
      {/* CATEGORIES bento */}
      <section id="categories" className="pt-8 pb-9 sm:py-24 px-4 bg-deep-night">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6 sm:mb-14">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.categoriesKicker}</span>
            <h2 className="font-heading text-4xl sm:text-6xl text-snow mt-2 tracking-wide">{c.categoriesH2}</h2>
            <p className="text-snow/65 mt-3 max-w-xl mx-auto text-sm sm:text-base max-lg:text-left">
              {c.categoriesLead}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {categories.map((rawCat, i) => {
              const cat = localizeCategory(rawCat, lang);
              const isBig = i === 0 || i === 5;
              // 9 kategoriaa + 2 isoa korttia jätti ruudukkoon tyhjän paikan (lg: 15/16 ruutua,
              // puhelin 11/12). Viimeinen kortti kahden levyiseksi täyttää sen molemmissa.
              const isWide = i === categories.length - 1;
              const count = getActivitiesByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={to(`/categories/${cat.slug}`)}
                  className={`group relative rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-vibe-pink/10 transition-all border border-white/10 hover:border-vibe-pink/30 ${
                    // Pienet kortit 184 → 216 px (sm+): valokuvasta näkyi alle puolet tekstipohjan yläpuolella.
                    // Puhelimella kaikki laatat ovat yhtä matalia kahdessa palstassa (SAANNOT.md 49): nimi ja kuva, lukumäärä tabletista ylöspäin.
                    isBig ? 'h-28 sm:col-span-2 sm:row-span-2 sm:h-[28rem]' : isWide ? 'col-span-2 h-28 sm:h-[13.5rem]' : 'h-28 sm:h-[13.5rem]'
                  }`}
                >
                  {/* 17.10.2026 (Vesa: "kuvat näyttää pixelöidyltä"): leveä kortti on puolet ruudukosta,
                      mutta sizes kertoi selaimelle kolmanneksen. 1440 px:n näytöllä 150 %:n skaalauksella
                      630 px:n korttiin tuli 768 px:n kuva, eli se venyi 1,2-kertaiseksi. */}
                  <img
                    src={imageForCategory(cat.slug)}
                    {...respImg(imageForCategory(cat.slug), isBig || isWide ? 'half' : 'card')}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    style={{ objectPosition: focalFor(imageForCategory(cat.slug)) }}
                    loading="lazy"
                    decoding="async" width="1920" height="1080"/>
                  {/* TUMMENNUS ANKKUROIDAAN TEKSTIIN, ei kortin korkeuteen.
                      Kortin kokoinen liukuvari on aina vaara jollekin korttikoolle: iso
                      otsikko on korkea laatikko, ja sen ylaosa yltaa peitteen kevyeen
                      kohtaan. Kun liukuvari on tekstilohkon OMA ja lohkolla on ylapehmuste,
                      se osuu oikeaan kohtaan korttikoosta riippumatta — ja kortin oma peite
                      saa jaada kevyeksi, jolloin valokuva nakyy (Vesa 20.9.: "onko overlayta
                      liikaa"). */}
                  {/* 17.10.2026 (Vesa: "ihan kuin olisi jotain päällä"): koko kortin liukuväri pois ja
                      tekstipohja matalammaksi. Ennen pienessä kortissa tekstipohja peitti 75 %
                      korkeudesta ja sen alaosa oli 92–100 % tumma, joten kuvasta näkyi yläreuna. */}
                  <PhotoCredit src={imageForCategory(cat.slug)} />
                  {/* 15.11.2026: .lv-scrim-kortti (index.css) pitää 75 %:n tason kahdelle riville rivittyvän
                      otsikon yläriville asti; häivytys vain yläpehmusteessa (pt-10 / sm:pt-12). */}
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6 pt-8 sm:pt-12 lv-scrim-kortti">
                    <h3 className={`font-heading text-snow tracking-wide group-hover:text-vibe-pink transition-colors ${
                      isBig ? 'text-base leading-tight sm:text-4xl' : 'text-base leading-tight sm:text-xl'
                    }`}>{cat.name}</h3>
                    <p className="max-sm:hidden text-snow/80 text-xs mt-1">{count} {c.activitiesLabel}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-5 sm:mt-10">
            <Link to={to('/categories')} className="lv-tap inline-flex items-center gap-2 text-vibe-pink hover:text-pink-300 font-semibold transition-colors">
              {c.viewAllCategories} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* [LV-OMAT-RETKET] Paikallisten yritysten omat retket kategorioiden jälkeen; mitään ei piirry, kun niitä ei ole. */}
      {own.length > 0 && (
        <div className="bg-deep-night px-4 pb-9 sm:px-6 sm:pb-16">
          <OwnTrips trips={own} total={own.length} placement="home" max={3} phone={2} className="mx-auto max-w-7xl" />
        </div>
      )}

      {/* Varattavat GYG-tuotteet — korkealla sivulla mutta myytyjen mainospaikkojen ALAPUOLELLA.
          Vain YKSI varaustuoteosio etusivulla (Vesa 2026-08-03: kaksi samanlaista
          peräkkäin) — GYG-auto-widget elää alasivuilla (kohde- ja kategoriaindeksit). */}
      <GygPicks />

      {/* Scandinavian Outdoor: varusteet juuri katsottuihin retkiin.
          🔴 Vesa 21.9.2026: *"nostaisin myös scandinavian outdoorisin mainosta etusivulla
          hieman ylemmäksi niin ihmiset näkee sen"* — oli uutiskirjeen ylapuolella, eli
          kaukana. Paikka on nyt heti varattavien retkien perassa: lukija on juuri
          katsonut kelkkasafareita ja huskyajeluita, ja seuraava kysymys on mita palle.
          Eri tuote kuin GYG-retket, joten ne eivat syo toisiaan.
          Different product than the GYG activity CTAs, so no cannibalisation;
          disclosure lives in the shared Footer bottom strip. */}
      <section className="px-4 pb-9 sm:pb-16 bg-deep-night">
        <div className="max-w-5xl mx-auto">
          <ProductRail
            partner={scandinavianoutdoorRail}
            snapshot={scandinavianoutdoorPicks}
            lang={lang}
            sid="home_activities_gear"
            variant="light"
            onCtaClick={(specKey, sid, url) => trackEvent('affiliate_click', { event_category: 'monetisation', event_label: specKey, affiliate_type: `ad_unit:${sid}`, outbound_url: url })}
          />
        </div>
      </section>

      {/* Varausosio (aktiviteetit, majoitus, auto) varattavien retkien ja varusteiden perään (Vesa 13.11.2026: "nosta ylemmäksi").
          Oli sivun lopussa ennen verkoston sivuja: klikkiloki 18.10.–12.11. näki sen 3 sivulatauksessa. */}
      <BookingCTA
        sidTag="home"
        destinationSlug="lapland"
        hotelsQuery={hotelsQueryForDestination('lapland')}
        pickupIata="RVN"
      />

      <section id="experiences" className="py-9 sm:py-24 px-4 bg-deep-night border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center gap-4 mb-10 lg:flex-row lg:items-end lg:justify-between lg:text-left max-sm:mb-5">
            <div>
              <span className="text-arctic-cyan text-xs font-semibold tracking-[0.25em] uppercase">{c.featuredKicker}</span>
              <h2 className="font-heading text-3xl sm:text-5xl text-snow mt-1 tracking-wide">{c.featuredH2}</h2>
            </div>
            <AffiliateCTA
              partner="activities"
              sid="featured_browse_all"
              destination="lappi-suomi-l2652"
              className="inline-flex items-center gap-2 text-vibe-pink hover:text-pink-300 text-sm font-semibold"
            >
              {c.seeAllTours} <ArrowRight className="w-4 h-4" />
            </AffiliateCTA>
          </div>

          <div className={`${TAYSI_RUUDUKKO} gap-6`}>
            {featured.map((act, i) => {
              const { luokka, levea } = taysiRivi(i, featured.length);
              return <div key={act.id} className={`${luokka} ${!kaikkiPoiminnat && i >= PUHELIMELLA ? 'max-md:hidden' : ''}`}><ActivityCard activity={act} image={featuredImgs[i]} levea={levea} lyhyt /></div>;
            })}
          </div>
          {!kaikkiPoiminnat && featured.length > PUHELIMELLA && (
            <p className="mt-5 text-center md:hidden">
              <button
                type="button"
                onClick={() => setKaikkiPoiminnat(true)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-base font-semibold text-snow"
              >
                {RETKET[lang].all.replace('{n}', String(featured.length))} <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </p>
          )}
        </div>
      </section>

      <SummerBand />

      <section id="seasons" className="py-9 sm:py-24 px-4 aurora-bg relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 shimmer pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-5 sm:mb-10">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.seasonsKicker}</span>
            <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl text-snow mt-2 tracking-wide">{c.seasonsH2}</h2>
            <p className="text-snow/65 mt-3 max-w-xl mx-auto max-lg:text-left">{c.seasonsLead}</p>
          </div>

          {/* Puhelimella yksi kortti, jonka yläpuolelta valitaan kausi. Kaikki neljä tekstiä ovat sivun koodissa. */}
          <div className="mb-3 grid grid-cols-4 gap-1 rounded-full border border-[#9DB4D2] bg-white p-1 sm:hidden">
            {c.seasons.map((s, i) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={i === kausi}
                onClick={() => setKausi(i)}
                className={`min-h-[44px] rounded-full px-1 text-[14px] font-semibold ${i === kausi ? 'bg-[#002F6C] text-white' : 'text-[#0F172A]'}`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {c.seasons.map((s, i) => {
              const Icon = SEASON_ICONS[i] ?? Sun;
              const accent = SEASON_ACCENTS[i] ?? 'vibe-pink';
              return (
                <div key={s.name} className={`bg-white border border-[#9DB4D2] rounded-2xl p-5 sm:p-6 shadow-[0_24px_48px_-34px_rgba(15,23,42,0.45)] ${i === kausi ? '' : 'max-sm:hidden'}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className={`w-5 h-5 text-${accent}`} />
                    <h3 className="font-heading text-2xl text-deep-night tracking-wide">{s.name}</h3>
                  </div>
                  <p className="text-deep-night/65 text-xs mb-2">{s.months} · {s.temp}</p>
                  <p className="text-deep-night/85 text-sm leading-relaxed">{s.blurb}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="destinations" className="py-9 sm:py-24 px-4 bg-deep-night">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center gap-4 mb-10 lg:flex-row lg:items-end lg:justify-between lg:text-left max-sm:mb-5 max-sm:gap-2">
            <div>
              <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.destinationsKicker}</span>
              <h2 className="font-heading text-3xl sm:text-5xl text-snow mt-1 tracking-wide">{totalDestinations} {c.destinationsH2}</h2>
            </div>
            <Link to={to('/destinations')} className="lv-tap inline-flex items-center gap-2 text-vibe-pink hover:text-pink-300 text-sm font-semibold">
              {c.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Puhelimella kaikki kohteet ovat samanlaisia pieniä laattoja alla, joten kahta isoa ei näytetä siellä. */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 max-sm:hidden">
            {destinations.slice(0, 2).map((rawDest) => {
              const dest = localizeDestination(rawDest, lang);
              return (
              <Link
                key={dest.slug}
                to={to(`/destinations/${dest.slug}`)}
                className="group relative rounded-2xl overflow-hidden h-72 sm:h-80 border border-white/10 hover:border-vibe-pink/30 hover:shadow-2xl hover:shadow-vibe-pink/10 transition-all"
              >
                <img src={imageForDestination(dest.slug)} {...respImg(imageForDestination(dest.slug), 'half')} alt={dest.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ objectPosition: focalFor(imageForDestination(dest.slug)) }} loading="lazy"  decoding="async" width="800" height="600"/>
                <div className="absolute inset-0 bg-gradient-to-t from-deep-night/95 via-deep-night/55 via-30% to-transparent to-60%" />
                <PhotoCredit src={imageForDestination(dest.slug)} />
                <div className="lv-night absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="font-heading text-3xl text-snow tracking-wide group-hover:text-vibe-pink transition-colors">{dest.name}</h3>
                  <p className="text-arctic-cyan-light text-xs font-medium mt-0.5">{dest.tagline}</p>
                  <div className="flex items-center justify-between gap-2 mt-3 text-snow/80 text-xs">
                    <span>{getActivitiesByDestination(dest.slug).length} {c.activitiesShort}</span>
                    <Sparkles className="w-3.5 h-3.5 text-vibe-pink" />
                  </div>
                </div>
              </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {destinations.map((rawDest, i) => {
              const dest = localizeDestination(rawDest, lang);
              return (
              <Link
                key={dest.slug}
                to={to(`/destinations/${dest.slug}`)}
                // 18.10.2026 (Vesa: "ihan päin vittua tekstit kohdennettu"): alle lg kuva ylhäällä puhtaana ja teksti
                // sen alla vasemmalla. Ennen nimi, katkeava kuvaus ja kuvateksti oli ahdettu 176 px:n laatan alareunaan,
                // ja pitkä nimi ("Tornio, Haaparanta ja Kemi") nosti tekstin eri korkeudelle kuin naapurissa.
                className={`group relative flex flex-col rounded-xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-vibe-pink/30 transition-all lg:block lg:h-52 lg:bg-transparent ${i < 2 ? 'sm:hidden' : ''}`}
              >
                <div className="relative h-[72px] sm:h-32 overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
                  <img src={imageForDestination(dest.slug)} {...respImg(imageForDestination(dest.slug), 'card')} alt={dest.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ objectPosition: focalFor(imageForDestination(dest.slug)) }} loading="lazy"  decoding="async" width="800" height="600"/>
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-deep-night/95 via-deep-night/55 via-30% to-transparent to-60%" />
                  <PhotoCredit src={imageForDestination(dest.slug)} />
                </div>
                {/* lg+: pb-5 (20 px), koska kuvakuitti ulottuu laatan alareunasta 17 px:iin. */}
                <div className="lg:lv-night flex-1 px-3 py-2.5 sm:p-3 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:pb-5">
                  <h3 className="font-heading text-base sm:text-lg text-snow tracking-wide leading-tight group-hover:text-vibe-pink transition-colors">{dest.name}</h3>
                  <p className="max-sm:hidden text-snow/80 text-xs leading-snug mt-0.5 line-clamp-2 lg:line-clamp-1 lg:text-[13px]">{dest.tagline}</p>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Kumppanikortit (Bear Kuusamo) sisällön jälkeen, ei ennen sitä. */}
      <HomeAdSlots config={AD_SLOTS} locale={lang} surface="light" className="bg-deep-night border-t border-white/5" />

      {/* Sovellusmainos. 18.10.2026 (Vesa: "appi mainos tällä sivulla on oltava hieman ylempänä"): siirretty
          FAQ:n edestä kohdeosion ja kumppanikorttien perään, majoituksen, varauskorttien ja verkoston
          yläpuolelle. Sivun pohjalla se mitattiin 81 %:n syvyydellä 33 000 px:n etusivulla, eikä ilmoitusta,
          jonne kukaan ei vieritä, ole ilmoitettu. Kumppanikortit pysyvät heti sisällön jälkeen. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AppPromoHero />
      </div>

      {/* Majoitus ja auto ovat puhelimella kerran, ylempänä (BookingCTA). Tabletista ylöspäin majoitus näkyy myös kuvina. */}
      <div className="max-sm:hidden">
        <HotelsStrip />
      </div>

      {/* RELATED ECOSYSTEM SITES — in-content internal links to topically-relevant
          LaplandVibes spokes. Keyword-rich anchors, rel="noopener" (NOT affiliate). */}
      <section id="related-sites" className="py-9 sm:py-24 px-4 bg-deep-night border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-5 sm:mb-14">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{rs.kicker}</span>
            <h2 className="font-heading text-3xl sm:text-5xl text-snow mt-2 tracking-wide">{rs.h2}</h2>
            <p className="max-sm:hidden text-snow/65 mt-3 max-w-2xl mx-auto text-sm sm:text-base max-lg:text-left">{rs.lead}</p>
          </div>

          {/* Puhelimella yksi luettelo, tabletista ylöspäin omat laatikot. */}
          <ul className="grid grid-cols-1 md:grid-cols-2 sm:gap-4 md:[&>*:last-child:nth-child(odd)]:col-span-2 max-sm:border max-sm:border-[#9DB4D2] max-sm:bg-white max-sm:shadow-[0_2px_4px_rgb(0_47_108/0.07),0_22px_34px_-22px_rgb(0_47_108/0.5)] max-sm:rounded-2xl max-sm:px-4 max-sm:divide-y max-sm:divide-[#D5E2F0]">
            {rs.links.map((link, i) => {
              const site = RELATED_SITES[i];
              if (!site) return null;
              return (
                <li key={site.host}>
                  <p className="group flex items-start gap-3 py-3 sm:rounded-2xl sm:border sm:border-white/10 sm:bg-white/[0.03] sm:p-6 sm:hover:border-vibe-pink/30 sm:hover:bg-white/[0.05] transition-colors">
                    <Sparkles className="w-4 h-4 text-vibe-pink shrink-0 mt-1" aria-hidden="true" />
                    <span className="text-snow/80 text-sm sm:text-base leading-relaxed">
                      {link.pre}{' '}
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener"
                        onClick={() => trackEvent('hub_click', { destination: site.host, placement: 'home_related_sites' })}
                        className="font-semibold text-vibe-pink underline decoration-vibe-pink/40 underline-offset-4 hover:decoration-vibe-pink transition-colors"
                      >
                        {link.anchor}
                      </a>{/^[\p{P}]/u.test(link.post) ? '' : ' '}
                      {link.post}
                    </span>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ — visible Q&A that mirrors the FAQPage JSON-LD above */}
      <section id="faq" className="py-9 sm:py-24 px-4 bg-deep-night border-t border-white/5" aria-labelledby="faq-h2">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-5 sm:mb-14">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{faq.kicker}</span>
            <h2 id="faq-h2" className="font-heading text-3xl sm:text-5xl text-snow mt-2 tracking-wide">{faq.h2}</h2>
            <p className="max-sm:hidden text-snow/65 mt-3 max-w-2xl mx-auto text-sm sm:text-base max-lg:text-left">{faq.lead}</p>
          </div>

          <div className="space-y-3">
            {faq.items.map((item, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] open:bg-white/[0.05] transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-4 py-3.5 sm:p-6">
                  <span className="font-heading text-[17px] leading-snug sm:text-2xl text-snow tracking-wide">{item.q}</span>
                  <ArrowRight className="w-5 h-5 text-vibe-pink shrink-0 transition-transform duration-200 group-open:rotate-90" aria-hidden="true" />
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
                  <p className="text-snow/75 text-sm sm:text-base leading-relaxed">{item.a}</p>
                  {(FAQ_LINKS[i] ?? []).length > 0 && (
                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
                      {FAQ_LINKS[i].map(({ route, label }) => (
                        <Link
                          key={route}
                          to={to(route)}
                          className="lv-tap inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-arctic-cyan hover:text-vibe-pink transition-colors"
                        >
                          {COPY[lang].nav[label]} <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>



      {/* Yksi myyntikyltti koko sivulla (verkostosääntö 4.9.2026), ja se on
          sivun lopussa, ei heron alla (Vesa 19.9.2026). */}
      <MainPartnerBanner config={AD_SLOTS} locale={lang} surface="light" houseAdTone="subtle" className="bg-deep-night border-t border-white/5" />

      <Newsletter />

      {/* keep imageForActivity used */}
      <div hidden aria-hidden="true">{imageForActivity('decor')}{totalActivities}</div>
    </>
  );
}
