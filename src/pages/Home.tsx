import { respImg } from '../lib/respImg';
import { tavuta } from '../lib/tavut';
import { TAYSI_RUUDUKKO, taysiRivi } from '../lib/taysiRivi';
import { ScandinavianOutdoorKortti } from '../shared/ads/KampanjaKortti'
import type { SoTuote } from '../shared/ads/KampanjaKortti'
import { Fragment, useState, type ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Hero from '../components/Hero';
import ActivityCard from '../components/ActivityCard';
import BookingCTA from '../components/BookingCTA';
import Newsletter from '../components/Newsletter';
import AffiliateCTA from '../components/AffiliateCTA';
import { KAUSIKAISTAN_KUVAT } from '../data/kausikuvat';
import HotelsStrip from '../components/HotelsStrip';
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots';
import { AD_SLOTS } from '../data/adSlots';
import { categories } from '../data/categories';
import { destinations } from '../data/destinations';
import { activities, getFeaturedActivities, getActivitiesByCategory, getActivitiesByDestination } from '../data/activities';
import { imageForActivity, imageForCategory, imageForDestination, assignActivityImages, SLIDERIN_KUVAT, focalFor } from '../data/images';
import PhotoCredit from '../components/PhotoCredit';
import Kuvalaatta, { LAATTA } from '../components/Kuvalaatta';
import HakemistoKortti from '../components/HakemistoKortti';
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
/** Neljä ensimmäistä ovat kuvakortteja (Vesa 18.12.2026: "on jäänyt vähän mietintä kesken että mitä ja miksi"), kuvaton linkki on niiden alla. */
const RELATED_SITES: { host: string; url: string; kuva?: string }[] = [
  { host: 'laplandhuskysafaris', url: 'https://laplandhuskysafaris.com', kuva: '/images/heroes/slider-01-husky-aurora.webp' },
  { host: 'laplandsnowmobile', url: 'https://laplandsnowmobile.com', kuva: '/images/activities/winter/snowmobile-ruka-lake.webp' },
  { host: 'laplandskiresorts', url: 'https://laplandskiresorts.com', kuva: '/images/heroes/ski-resort-winter.webp' },
  { host: 'laplandnature', url: 'https://laplandnature.com' },
  { host: 'laplandstays', url: 'https://laplandstays.com', kuva: '/images/hotels/winter-cabin.webp' },
];
/** Oppaan avaava nappi: sama teksti kuin hubin etusivulla (laplandvibes locales home.json browseLabel). */
const AVAA_OPAS: Record<Lang, string> = {
  en: 'Explore the guide', fi: 'Avaa opas', de: 'Zum Guide', ja: 'ガイドを見る', es: 'Ver la guía', 'pt-BR': 'Ver o guia',
  'zh-CN': '查看指南', ko: '가이드 보기', fr: 'Voir le guide', it: 'Apri la guida', nl: 'Bekijk de gids', sv: 'Utforska guiden',
};
const isolla = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);

/** Scandinavian Outdoorin talvituotteet. Hinnat ja saatavuus luettu kaupan sivuilta 23.12.2026. */
const SCANDINAVIANOUTDOOR_TUOTTEET: readonly SoTuote[] = [
  {
    sku: '7028567100516',
    title: 'Merinopoolo',
    meta: 'Devold, naisten',
    price: 119.0,
    url: 'https://scandinavianoutdoor.fi/devold/vaatteet/alus-ja-valiasut/merinovilla-alusasut/expedition-poolo-lady/?currency=EUR&delivery_country=FI&select-color=black&select-size=l',
    image: '/images/ads/so-merinopoolo.jpg',
  },
  {
    sku: '7028567100165',
    title: 'Merinohousut',
    meta: 'Devold, naisten',
    price: 99.9,
    url: 'https://scandinavianoutdoor.fi/devold/vaatteet/alus-ja-valiasut/merinovilla-alusasut/expedition-housut-lady/?currency=EUR&delivery_country=FI&select-color=black&select-size=l',
    image: '/images/ads/so-merinohousut.jpg',
  },
  {
    sku: '7332540711997',
    title: 'Villalapaset',
    meta: 'Hestra Basic Wool',
    price: 44.9,
    url: 'https://scandinavianoutdoor.fi/hestra/vaatteet/kasineet/basic-wool-mitt/?currency=EUR&delivery_country=FI&select-color=white&select-size=6',
    image: '/images/ads/so-villalapaset.jpg',
  },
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

/** Vuodenaikojen valokuvat samassa järjestyksessä kuin COPY.home.seasons: talvi, kevät, kesä, syksy. */
const KAUSIKUVAT = [
  '/images/activities/summer/riisitunturi-tykky.webp', '/images/activities/winter/ounasvaara-slope-april.webp',
  '/images/heroes/levi-summer-fell.webp', '/images/activities/summer/reindeer-saytsjarvi.webp',
];
/** Kuluva kausi samassa järjestyksessä kuin COPY.home.seasons: talvi 11–3, kevät 4–5, kesä 6–8, syksy 9–10. */
const kausiNyt = (): number => { const k = new Date().getMonth() + 1; return k >= 11 || k <= 3 ? 0 : k <= 5 ? 1 : k <= 8 ? 2 : 3; };
/** Puhelimella pitkästä listasta näkyy näin monta, ja nappi avaa loput samaan kohtaan (SAANNOT.md kohta 53). */
const PUHELIMELLA = 4;
/** Poiminnoista näkyy kuusi ensimmäistä ja nappi, joka avaa loput kaikilla leveyskuvilla (Hero 20.12.2026, sääntö 53). */
const POIMINTOJA = 6;
/** Kuvat, jotka näkyvät jo muualla etusivulla (yläosa, talviosio, oppaat): aktiviteettikortti saa niistä eri kuvan. */
const MUUALLA_SIVULLA = [...SLIDERIN_KUVAT, ...KAUSIKUVAT, ...KAUSIKAISTAN_KUVAT, ...RELATED_SITES.flatMap((s) => s.kuva ?? []), ...destinations.map((d) => imageForDestination(d.slug))];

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

type Osa = 'kategoriat' | 'omat' | 'gyg' | 'varusteet' | 'varaus' | 'poiminnat' | 'kaudet' | 'kohteet' | 'kumppani' | 'appi' | 'hotellit' | 'muut' | 'faq';
/**
 * Etusivun järjestys. Heti heron alla on aina se, mitä lukija tuli hakemaan (Vesa 18.9.2026, "heti action"), eikä mainosta.
 * - Ilman omia retkiä: kategoriat ja niiden perässä varattavat GetYourGuide-retket ja varusteet (Vesa 3.8. ja 21.9.2026).
 * - Kun paikallisten yritysten retkiä on, ne ovat sivun tärkein osa ja GetYourGuide-kortit alempana, välissä muuta sisältöä
 *   (Vesa 18.12.2026: "omien varausten alla on GetYourGuide-mainokset, ei voi olla noin lähekkäin", SAANNOT.md kohta 58).
 * Varusteet (Scandinavian Outdoor) ja majoitus ja auto ovat yläpuoliskolla (Vesa 21.9. ja 13.11.2026), myyty kumppanikortti heti
 * sisällön perässä ja sovellusmainos sen jälkeen, ei sivun lopussa (Vesa 18.10.2026). Vain yksi GetYourGuide-upotus sivulla.
 */
const JARJESTYS: readonly Osa[] = ['kategoriat', 'gyg', 'varusteet', 'varaus', 'poiminnat', 'kaudet', 'kohteet', 'kumppani', 'appi', 'hotellit', 'muut', 'faq'];
const JARJESTYS_OMAT: readonly Osa[] = ['omat', 'kategoriat', 'varaus', 'varusteet', 'kaudet', 'kohteet', 'kumppani', 'appi', 'poiminnat', 'gyg', 'hotellit', 'muut', 'faq'];

export default function Home() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].home;
  const rs = COPY[lang].relatedSites;
  const faq = COPY[lang].faq;
  const own = useOwnTrips(lang).trips;
  const featured = getFeaturedActivities();
  const featuredImgs = assignActivityImages(featured, MUUALLA_SIVULLA);  // list-aware: alternates multi-image themes, no adjacent repeats
  const [kaikkiPoiminnat, setKaikkiPoiminnat] = useState(false);
  const [kausi, setKausi] = useState(kausiNyt);
  const totalActivities = activities.length;
  const totalDestinations = destinations.length;

  /** Kategorioiden otsikko. Isolla näytöllä yläosan kuva jatkuu sen taakse (components/ylaosa.css, yo-kaari). */
  const kategoriaotsikko = (
    <div id="categories" className="mx-auto max-w-7xl pt-8 pb-6 text-center max-sm:text-left sm:pt-24 sm:pb-14">
      <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase max-sm:hidden">{c.categoriesKicker}</span>
      <h2 id="categories-h2" className="font-heading text-4xl sm:text-6xl text-snow mt-2 tracking-wide">{c.categoriesH2}</h2>
      <p className="text-snow/65 mt-3 max-w-xl mx-auto text-sm sm:text-base max-sm:text-left">
        {c.categoriesLead}
      </p>
    </div>
  );

  /** Sivun osat nimettyinä. Järjestys on alla JARJESTYS-luetteloissa. */
  const osat: Record<Osa, ReactNode> = {
    kategoriat: (
      <section aria-labelledby="categories-h2" className="pb-9 sm:pb-24 px-4 bg-deep-night">
        <div className="max-w-7xl mx-auto">
          {/* Kun kategoriat ovat sivun ensimmäinen osio, otsikko on yläosan kääreessä (yo-kaari) eikä täällä. */}
          {own.length > 0 && kategoriaotsikko}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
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
                    isBig ? 'h-28 sm:h-[13.5rem] lg:col-span-2 lg:row-span-2 lg:h-[28rem]' : isWide ? 'col-span-2 h-28 sm:col-span-1 sm:h-[13.5rem] lg:col-span-2' : 'h-28 sm:h-[13.5rem]'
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
                      isBig ? 'text-base leading-tight sm:text-2xl lg:text-4xl' : 'text-base leading-tight sm:text-2xl'
                    }`}>{tavuta(cat.name, lang)}</h3>
                    <p className="max-sm:hidden text-snow/80 text-[0.875rem] mt-1">{count} {c.activitiesLabel}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center max-sm:text-left mt-5 sm:mt-10">
            <Link to={to('/categories')} className="lv-tap inline-flex items-center gap-2 text-vibe-pink hover:text-pink-300 font-semibold transition-colors">
              {c.viewAllCategories} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    ),
    omat: own.length > 0 && (
      <div className="relative z-[1] bg-deep-night px-4 pb-4 pt-7 sm:px-6 sm:pb-6 sm:pt-16">
        <OwnTrips trips={own} total={own.length} placement="home" max={3} phone={2} className="mx-auto max-w-7xl" />
      </div>
    ),
    gyg: <GygPicks />,
    varusteet: lang === 'fi' && (
      <section className="px-4 pb-9 sm:pb-16 bg-deep-night">
        <div className="max-w-5xl mx-auto">
          <ScandinavianOutdoorKortti
            lang={lang}
            sid="home_activities_gear"
            fetchedAt="2026-12-23"
            items={SCANDINAVIANOUTDOOR_TUOTTEET}
            onCtaClick={(specKey, sid, url) => trackEvent('affiliate_click', { event_category: 'monetisation', event_label: specKey, affiliate_type: `ad_unit:${sid}`, outbound_url: url })}
          />
        </div>
      </section>
    ),
    varaus: (
      <BookingCTA
        sidTag="home"
        destinationSlug="lapland"
        hotelsQuery={hotelsQueryForDestination('lapland')}
        pickupIata="RVN"
      />
    ),
    poiminnat: (
      <section id="experiences" className="py-7 sm:py-24 px-4 bg-deep-night border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center max-sm:items-start max-sm:text-left gap-4 mb-10 lg:flex-row lg:items-end lg:justify-between lg:text-left max-sm:mb-5">
            <div>
              <span className="text-arctic-cyan text-xs font-semibold tracking-[0.25em] uppercase max-sm:hidden">{c.featuredKicker}</span>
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

          <div className={`${TAYSI_RUUDUKKO} gap-3 max-md:grid-cols-2 md:gap-6`}>
            {featured.map((act, i) => {
              const { luokka, levea } = taysiRivi(i, featured.length, kaikkiPoiminnat ? featured.length : POIMINTOJA);
              return <div key={act.id} className={`${luokka} ${!kaikkiPoiminnat && i >= PUHELIMELLA ? 'max-md:hidden' : ''} ${!kaikkiPoiminnat && i >= POIMINTOJA ? 'hidden' : ''}`}><ActivityCard activity={act} image={featuredImgs[i]} levea={levea} lyhyt /></div>;
            })}
          </div>
          {!kaikkiPoiminnat && featured.length > POIMINTOJA && (
            <p className="mt-5 text-center">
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
    ),
    kaudet: (
      <section id="seasons" className="bg-deep-night px-4 py-7 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-sm:text-left mb-5 sm:mb-10">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase max-sm:hidden">{c.seasonsKicker}</span>
            <h2 className="font-heading text-3xl sm:text-5xl text-snow mt-2 tracking-wide">{c.seasonsH2}</h2>
            <p className="text-snow/65 mt-3 max-w-xl mx-auto max-sm:text-left">{c.seasonsLead}</p>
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
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.seasons.map((s, i) => (
              <li key={s.name} className={i === kausi ? '' : 'max-sm:hidden'}>
                <div className={`${LAATTA} flex-col`}>
                  <Kuvalaatta kuva={KAUSIKUVAT[i]} alt="" nimi={s.name}>
                    <p className="mt-0.5 text-[15px] font-semibold leading-snug text-[#002F6C]">{s.months}{lang === 'ja' ? '、' : lang === 'zh-CN' ? '，' : ', '}{s.temp}</p>
                    <p className="mt-1.5 text-base leading-snug text-pretty">{s.blurb}</p>
                  </Kuvalaatta>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    ),
    kohteet: (
      <section id="destinations" className="py-7 sm:py-24 px-4 bg-deep-night">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center max-sm:items-start max-sm:text-left gap-4 mb-10 lg:flex-row lg:items-end lg:justify-between lg:text-left max-sm:mb-5 max-sm:gap-2">
            <div>
              <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase max-sm:hidden">{c.destinationsKicker}</span>
              <h2 className="font-heading text-3xl sm:text-5xl text-snow mt-1 tracking-wide">{totalDestinations} {c.destinationsH2}</h2>
            </div>
            <Link to={to('/destinations')} className="lv-tap inline-flex items-center gap-2 text-vibe-pink hover:text-pink-300 text-sm font-semibold max-lg:hidden">
              {c.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Puhelimella kaikki kohteet ovat samanlaisia pieniä laattoja alla, joten kahta isoa ei näytetä siellä. */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 max-lg:hidden">
            {destinations.slice(0, 2).map((rawDest) => {
              const dest = localizeDestination(rawDest, lang);
              return (
              <HakemistoKortti
                key={dest.slug} koko="half" taso="h3"
                to={to(`/destinations/${dest.slug}`)} kuva={imageForDestination(dest.slug)} nimi={dest.name} lause={dest.tagline}
                maara={`${getActivitiesByDestination(dest.slug).length} ${c.activitiesShort}`}
              />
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
                className={`${LAATTA} flex-col ${i < 2 ? 'lg:!hidden' : ''} ${i >= 6 ? 'max-sm:!hidden' : ''} ${i >= 8 ? 'max-lg:!hidden' : ''}`}
              >
                <div className="relative h-[72px] shrink-0 overflow-hidden bg-[#DCE4EE] sm:h-32 lg:h-40">
                  <img src={imageForDestination(dest.slug)} {...respImg(imageForDestination(dest.slug), 'card')} alt={dest.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ objectPosition: focalFor(imageForDestination(dest.slug)) }} loading="lazy"  decoding="async" width="800" height="600"/>
                  <PhotoCredit src={imageForDestination(dest.slug)} />
                </div>
                <div className="flex-1 px-3 py-2.5 sm:p-3 lg:p-4">
                  <h3 className="font-body text-base sm:text-[17px] font-bold text-[#0F172A] leading-tight group-hover:text-vibe-pink transition-colors">{dest.name}</h3>
                  <p className="max-sm:hidden text-[0.9375rem] text-[#0F172A] leading-snug mt-0.5">{dest.tagline}</p>
                </div>
              </Link>
              );
            })}
          </div>
          {/* Puhelimella kuusi ensimmäistä ja nappi, joka avaa kaikki (sääntö 53). Kaikki linkit ovat HTML:ssä hakua varten. */}
          <p className="mt-4 lg:hidden">
            <Link to={to('/destinations')} className="lvy-nappi lvy-nappi--sini w-full">
              {c.viewAll} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>
    ),
    kumppani: <HomeAdSlots config={AD_SLOTS} locale={lang} surface="light" className="bg-deep-night border-t border-white/5" />,
    appi: (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 max-sm:[&_.lvap]:my-4">
        <AppPromoHero />
      </div>
    ),
    // Majoitus ja auto ovat alle 1024 px:n näytöllä kerran (varaus). Vasta työpöydällä majoitus näkyy myös isoina kuvina (Hero 20.12.2026).
    hotellit: <div className="max-lg:hidden"><HotelsStrip /></div>,
    muut: (
      <section id="related-sites" className="border-t border-white/5 bg-deep-night px-4 py-7 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 text-center max-sm:text-left sm:mb-10">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase max-sm:hidden">{rs.kicker}</span>
            <h2 className="mt-2 font-heading text-3xl text-snow sm:text-5xl">{rs.h2}</h2>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {rs.links.map((link, i) => {
              const site = RELATED_SITES[i];
              if (!site?.kuva) return null;
              return (
                <li key={site.host}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackEvent('hub_click', { destination: site.host, placement: 'home_related_sites' })}
                    className={`${LAATTA} flex-col`}
                  >
                    <Kuvalaatta kuva={site.kuva} alt="" nimi={isolla(link.anchor)}>
                      <span className="mt-auto pt-3"><span className="lvy-nappi lvy-nappi--sini w-full !min-h-[46px] !px-3 !py-2">{AVAA_OPAS[lang]}</span></span>
                    </Kuvalaatta>
                  </a>
                </li>
              );
            })}
          </ul>
          {rs.links.map((link, i) => {
            const site = RELATED_SITES[i];
            if (!site || site.kuva) return null;
            return (
              <p key={site.host} className="mt-4 text-center sm:mt-6">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener"
                  onClick={() => trackEvent('hub_click', { destination: site.host, placement: 'home_related_sites' })}
                  className="inline-flex min-h-[48px] items-center gap-2 text-base font-semibold text-[#002F6C] underline decoration-[#9DB4D2] decoration-2 underline-offset-[6px] hover:decoration-[#002F6C]"
                >
                  {isolla(link.anchor)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </p>
            );
          })}
        </div>
      </section>
    ),
    faq: (
      <section id="faq" className="py-7 sm:py-24 px-4 bg-deep-night border-t border-white/5" aria-labelledby="faq-h2">
        <div className="max-w-3xl mx-auto">
          <div className="text-center max-sm:text-left mb-5 sm:mb-14">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase max-sm:hidden">{faq.kicker}</span>
            <h2 id="faq-h2" className="font-heading text-3xl sm:text-5xl text-snow mt-2 tracking-wide">{faq.h2}</h2>
            <p className="max-sm:hidden text-snow/65 mt-3 max-w-2xl mx-auto text-sm sm:text-base max-sm:text-left">{faq.lead}</p>
          </div>

          <div className="space-y-3">
            {faq.items.map((item, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] open:bg-white/[0.05] transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-4 py-3.5 sm:p-6">
                  <span className="font-body text-[17px] font-bold leading-snug sm:text-xl text-snow">{item.q}</span>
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
    ),
  };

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

      {own.length > 0 ? <Hero omiaRetkia /> : (
        <div className="yo-kaari">
          <Hero />
          <div className="yo-jatko bg-deep-night px-4">{kategoriaotsikko}</div>
        </div>
      )}

      {(own.length > 0 ? JARJESTYS_OMAT : JARJESTYS).map((o) => <Fragment key={o}>{osat[o]}</Fragment>)}

      {/* Yksi myyntikyltti koko sivulla (verkostosääntö 4.9.2026), ja se on sivun lopussa, ei heron alla (Vesa 19.9.2026). */}
      <MainPartnerBanner config={AD_SLOTS} locale={lang} surface="light" houseAdTone="subtle" className="bg-deep-night border-t border-white/5" />

      <Newsletter />

      {/* keep imageForActivity used */}
      <div hidden aria-hidden="true">{imageForActivity('decor')}{totalActivities}</div>
    </>
  );
}
