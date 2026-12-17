import { Fragment, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { respImg } from '../lib/respImg';
import { Helmet } from 'react-helmet-async';
import { MapPin, Plane, Mountain, Compass, ArrowLeft, ArrowRight, Sparkles, Hotel, Car, ChevronDown } from 'lucide-react';
import { getDestinationBySlug, destinations } from '../data/destinations';
import { getActivitiesByDestination } from '../data/activities';
import { categories } from '../data/categories';
import ActivityCard from '../components/ActivityCard';
import AffiliateCTA from '../components/AffiliateCTA';
import { gygSlugForDestination, hotelsQueryForDestination, carsIataForDestination } from '../data/affiliate';
import { imageForDestination, assignActivityImages, focalFor, heroFrameClass, heroTextRight } from '../data/images';
import PhotoCredit from '../components/PhotoCredit';
import DestinationPicks from '../components/DestinationPicks';
import PartnerSlot from '../shared/PartnerSlot';
import { DESTINATION_PARTNERS } from '../data/adSlots';
import { useLang, useLocalePath } from '../i18n/useLang';
import { destinationTitle } from '../lib/pageTitles';
import { destinationMetaDescription } from '../lib/pageMeta';
import { COPY } from '../locales/copy';
import { localizeDestination, localizeCategory } from '../locales/data';
import { destinationGuide } from '../data/guideI18n';
import { SEASON_WORD, SEASON_SECTIONS, SEASON_ICON, currentSeason, inSeason as isInSeason, counterpartSeason } from '../i18n/seasonWords';
import OwnTrips from '../components/OwnTrips';
import { useOwnTrips } from '../lib/useOwnTrips';
import { tripsOfDestination } from '../lib/ownTrips';

export default function DestinationPage() {
  const { slug } = useParams<{ slug: string }>();
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].destinationPage;
  const sec = SEASON_SECTIONS[lang];
  const words = SEASON_WORD[lang];
  const rawDestination = getDestinationBySlug(slug || '');
  const destination = rawDestination ? localizeDestination(rawDestination, lang) : undefined;
  const acts = getActivitiesByDestination(slug || '');
  const guide = destinationGuide(slug || '', lang);
  const own = useOwnTrips(lang).trips;

  if (!destination) {
    return (
      <main className="min-h-screen pt-24 bg-deep-night flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-5xl text-snow mb-4">{c.notFoundH1}</h1>
          <Link to={to('/destinations')} className="text-vibe-pink hover:text-pink-300">{c.backDestinations}</Link>
        </div>
      </main>
    );
  }

  const gygSlug = gygSlugForDestination(slug || 'lapland');
  const hotelsQ = hotelsQueryForDestination(slug || 'lapland');
  const carsIata = carsIataForDestination(slug || 'lapland');
  // FI taipuu: "Tekemistä Rukalla ja Kuusamossa", ei "Tekemistä kohteessa Ruka
  // ja Kuusamo" (Vesa 2026-08-03). Lokaali antaa paikallissijamuodon
  // destLocative-kartassa; muut kielet käyttävät nimeä sellaisenaan.
  const destIn = c.destLocative?.[slug || ''] ?? destination.name;
  const tips = c.tipsByDestination[slug || ''] || [];
  const heroImg = imageForDestination(slug || '');
  // 18.10.2026: pääkohde kuvan vasemmalla (Rovaniemen pajakylän torni) ⇒ tietokoneella teksti ja tummennus oikealle.
  const textRight = heroTextRight(heroImg);
  // Trailing-slash, locale-prefixed page URL (matches prerendered static HTML + sitemap).
  const pageUrl = `https://laplandactivities.fi${to(`/destinations/${slug}`)}`.replace(/\/?$/, '/');
  // Same function as scripts/generate-prerender-meta.mjs, so the served HTML says the same.
  const metaDescription = destinationMetaDescription(destination.slug, destination.description, lang);

  const categoryGroups = categories
    .map((cat) => ({ ...localizeCategory(cat, lang), activities: acts.filter((a) => a.categorySlug === cat.slug) }))
    .filter((g) => g.activities.length > 0);

  const featured = acts.find((a) => a.featured) || acts[0];
  const restActivities = acts.filter((a) => a.id !== featured?.id);

  // --- Kausijako TODELLISEN vuodenajan mukaan (Vesa 20.9.2026: "parasta nyt kesä,
  // vaikka on jo syksy"). Aktiviteetit on merkitty neljälle kaudelle, ja otsikko
  // kertoo sen kauden joka oikeasti on menossa. ---
  const bucket = currentSeason();
  const otherBucket = counterpartSeason(bucket);
  const nowList = restActivities.filter((a) => isInSeason(a, bucket));
  const offList = restActivities.filter((a) => isInSeason(a, otherBucket) && !isInSeason(a, bucket));
  // 🔴 Jako vain kun molemmissa on kolme korttia. Yhden kortin "Juuri nyt parasta"
  // näyttää rikkinäiseltä, ei kausitietoiselta (sama sääntö kuin kategoriasivulla,
  // Vesa 19.9.). Muuten yksi ruudukko, kauden kortit edellä.
  const splittable = nowList.length >= 3 && offList.length >= 3;
  const inSeason = splittable ? nowList : [...nowList, ...restActivities.filter((a) => !isInSeason(a, bucket))];
  const offSeason = splittable ? offList : [];
  // 18.10.2026 (Vesa: "eikö tämä osio ole aivan liian alhaalla?"): puhelimella ja tabletilla Rovaniemen 16 korttia
  // veivät ~7 500 px ennen Miksi-osiota. Alle 1024 px näytetään ensin kuusi, loput napista; kortit ovat silti
  // HTML:ssä (piilotettu vain CSS:llä), joten hakukone ja esirenderöinti näkevät ne. Tietokoneella ennallaan.
  const [showAll, setShowAll] = useState(false);
  const FIRST = 6;
  // Myyty kumppanikortti koko leveydeltä ensimmäisen aktiviteetin jälkeen (Sámi Village 26.10.2026). DOM-järjestys
  // ratkaisee vain puhelimen: grid-flow-row-dense täyttää ylärivin muilla korteilla isommilla näytöillä, joten
  // tietokoneella kortti on yhä ensimmäisen rivin alla. Mitattu 23.10.: kahden kortin jälkeen 390 px = 2,57 näyttöä.
  const soldPartner = DESTINATION_PARTNERS[slug || ''];
  const PARTNER_AFTER = 1;
  const hiddenCount = Math.max(0, inSeason.length - FIRST) + offSeason.length;
  const seasonNowWord = words[bucket];
  const seasonOtherWord = words[otherBucket];
  const SeasonNowIcon = SEASON_ICON[bucket];
  const SeasonOtherIcon = SEASON_ICON[otherBucket];

  // Single list-aware image pass over [featured, in-season…, off-season…] so multi-image
  // themes (husky/reindeer) alternate and never repeat on adjacent cards across the grids.
  const ordered = featured ? [featured, ...inSeason, ...offSeason] : [...inSeason, ...offSeason];
  // 17.10.2026: hero varataan ensin (sama kuin kategoriasivulla), ettei kortti toista heroa: Tornion ostospäivä oli heron kuva.
  const orderedImgs = assignActivityImages(ordered, heroImg);
  const imgFor = (id: string) => {
    const i = ordered.findIndex((a) => a.id === id);
    return i >= 0 ? orderedImgs[i] : undefined;
  };
  const otherDestinations = destinations.filter((d) => d.slug !== slug).slice(0, 4).map((d) => localizeDestination(d, lang));

  return (
    <>
      <Helmet>
        <title>{destinationTitle(destination.name, lang)}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={destinationTitle(destination.name, lang)} />
        <meta property="og:description" content={metaDescription} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'TouristDestination',
          name: destination.name,
          description: destination.description,
          url: pageUrl,
          containedInPlace: { '@type': 'AdministrativeArea', name: 'Finnish Lapland' },
          touristType: destination.bestFor,
          inLanguage: lang,
          image: `https://laplandactivities.fi${heroImg}`,
        })}</script>
      </Helmet>

      {/* HERO — verkoston heromalli (skiresorts, transport, wellness; muisti
          feedback_hero_kuva_puhtaana_otsikko_alle). 17.10.2026 Vesa: "enkä pidä noiden h1 tekstien
          taustoista ollenkaan minkään alasivun hero osiossa". Tekstin takana oli sumennettu tumma
          laikku, ja puhelimessa teksti peitti kuvan alaosan, joten Rovaniemeltä näkyi vain tornin
          huippu. Nyt alle 1024 px kuva on oma puhdas kaistansa ja teksti sen alla sivun pohjalla;
          lg+:ssa teksti on kuvan päällä vasemmalla, ja lukukelpoisuus tulee vaakaliukumasta, joka
          jättää kuvan oikean puolen kirkkaaksi. */}
      <section className="relative bg-deep-night pt-16 lg:min-h-[64vh] lg:flex lg:items-center overflow-hidden">
        <div
          className="relative h-[42svh] min-h-[240px] sm:h-[380px] md:h-[440px] lg:absolute lg:inset-0 lg:h-auto lg:min-h-0 overflow-hidden"
          data-lv-tp-tausta="hero"
        >
          <img
            src={heroImg}
            {...respImg(heroImg, 'band')}
            alt={destination.name}
            className={`absolute inset-0 w-full h-full object-cover ${heroFrameClass(heroImg)}`}
            style={{ objectPosition: focalFor(heroImg) }}
            loading="eager" decoding="async" width="1920" height="1080" fetchPriority="high"
          />
          <div aria-hidden="true" className={`hidden lg:block absolute inset-0 ${textRight ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-[#0F172A]/85 via-[#0F172A]/70 via-55% to-transparent`} />
          <div aria-hidden="true" className="hidden lg:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F172A] to-transparent" />
          <PhotoCredit src={heroImg} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-8 lg:py-16 w-full">
          {/* 17.10.2026 (Vesa: "eikö tablet ja mobiilissa pitäisi olla keskitetty nämä tekstit?"): alle 1024 px
              koko sivu yhdellä keskiakselilla, lg+ sarakkeen vasen reuna. Listat ja kuvake-rivit jäävät vasemmalle. */}
          <div className={`max-w-2xl mx-auto ${textRight ? 'lg:ml-auto lg:mr-0' : 'lg:mx-0'} text-center lg:text-left`}>
            {/* 18.10.2026 (Vesa: "tekstit ja cta painikkeet ihan levällään"): puhelimella ja tabletilla paluulinkki
                tekstipalstan alkuun, ei yksinään heron ja osion väliin; lg+:ssa se on heron alla omassa kaistassaan. */}
            <div className="lg:hidden mb-3">
              <Link to={to('/destinations')} className="lv-tap inline-flex items-center gap-1 text-snow/70 text-sm hover:text-snow transition-colors">
                <ArrowLeft className="w-4 h-4 text-vibe-pink" /> {c.allDestinationsNav}
              </Link>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-deep-night/70 border border-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-snow/90 mb-3">
              <MapPin className="w-3.5 h-3.5 text-vibe-pink" /> {destination.access.split('(')[0].trim()}
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl md:text-8xl lv-head tracking-wide leading-[0.95] lg:drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              {destination.name}
            </h1>
            <p className="text-snow text-lg sm:text-2xl font-semibold mt-1 mb-3">{destination.tagline}</p>
            <p className="text-snow/90 max-w-2xl text-sm sm:text-base leading-relaxed text-left text-pretty">{destination.description}</p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start gap-3 mt-6 max-w-sm mx-auto sm:max-w-none lg:mx-0">
              <AffiliateCTA
                partner="activities"
                sid={`hero_${slug}_browse`}
                destination={gygSlug}
                className="inline-flex items-center justify-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-lg shadow-vibe-pink/30"
              >
                <Sparkles className="w-4 h-4" />
                {c.bookActivitiesIn.replace('{dest}', destination.name)}
              </AffiliateCTA>
              <AffiliateCTA
                partner="hotels"
                sid={`hero_${slug}_hotels`}
                destination={hotelsQ}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-snow border border-white/25 px-6 py-3 rounded-full text-sm font-semibold transition-all"
              >
                <Hotel className="w-4 h-4" />
                {c.stayIn} {destIn}
              </AffiliateCTA>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb — below the hero, not on the photo (Vesa 2026-07-07).
          1.10.2026 (Vesa: "siirtymä hero osiosta seuraavaan osioon on jotenkin outo"): heron tummennus
          päättyi 0,94:ään, joten kuvan alareuna jäi näkyviin kovana saumana, ja tämän kaistan border-b +
          seuraavan osion border-t piirsivät kaksi viivaa päällekkäin. Nyt tummennus = tausta reunassa,
          eikä viivoja: kuva liukuu murupolkuun ja aktiviteettiosioon. */}
      <div className="hidden lg:block bg-deep-night">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <Link to={to('/destinations')} className="lv-tap inline-flex items-center gap-1 text-snow/70 text-sm hover:text-snow transition-colors">
            <ArrowLeft className="w-4 h-4 text-vibe-pink" /> {c.allDestinationsNav}
          </Link>
        </div>
      </div>

      {/* Heron ja murupolun alle heti se mitä lukija tuli hakemaan: aktiviteetit
          (Vesa 19.9.2026 kategoriasivusta: "pitäisi alkaa tällä gridillä, heti action";
          sama sääntö tänne). "Miksi" ja "Hyvä tietää" tulevat ruudukon jälkeen. */}
      {/* EI GYG-auto-widgetiä kohdesivuilla (Vesa 2026-08-03): (1) widget +
          aktiviteettigrid oli kaksi varausosiota peräkkäin, ja (2) widgetin
          sisältöä ei voi suodattaa — Rukalla se nosti kilpailevan karhunkatselu-
          safarin, vaikka Bear Kuusamo on maksava kumppanimme. Auto-widget elää
          indeksisivuilla (Lappi-taso l2652, jossa Kuusamo-tuotteet eivät listaudu). */}

      {/* ALL ACTIVITIES — split by season (in-season first, then the other season) */}
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 px-4 sm:px-6 bg-deep-night">
        <div className="max-w-7xl mx-auto">
          {/* [LV-OMAT-RETKET] Paikallisen yrityksen oma retki ennen muita; mitään ei piirry, kun niitä ei ole. */}
          <OwnTrips trips={tripsOfDestination(own, slug || '')} total={own.length} placement={`dest_${slug}`} max={3} className="mb-14" />
          <div className="mb-8 text-center lg:text-left">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.allActivitiesKicker}</span>
            {/* Ei lukumäärää otsikkoon: featured-kortti renderöityy ylempänä
                Must-do-osiossa, joten "8 tekemistä" istui 7 kortin gridin päällä
                (Vesa 2026-08-03). Luku elää Good to know -paneelissa. */}
            <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide">{c.thingsToDoIn} {destIn}</h2>
          </div>

          {/* category jump chips */}
          {/* 18.10.2026 (Vesa: "tekemistä rovaniemellä ei ole optimoitu, edelleen näyttää tämä osio sekamelskalta"):
              kahden sarakkeen ruudukossa osa siruista oli yhdellä ja osa kahdella rivillä. Puhelimella nyt yksi
              samankorkuinen vieritettävä rivi, tabletilla keskitetyt rivit, tietokoneella vasemmalle. */}
          <div className="relative -mx-4 sm:mx-0 mb-10 after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-10 after:bg-gradient-to-l after:from-deep-night after:to-transparent sm:after:hidden">
          <div className="flex gap-2 overflow-x-auto snap-x px-4 pb-1 sm:px-0 sm:pb-0 sm:overflow-visible sm:flex-wrap sm:justify-center lg:justify-start [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categoryGroups.map((g) => (
              <Link
                key={g.slug}
                to={to(`/categories/${g.slug}`)}
                className="inline-flex shrink-0 snap-start items-center gap-1.5 whitespace-nowrap px-3.5 py-2 sm:py-1.5 rounded-full text-[13px] sm:text-sm font-medium border border-white/15 bg-white/5 text-snow/80 hover:bg-vibe-pink/15 hover:border-vibe-pink/40 hover:text-snow transition-colors"
              >
                <g.icon className="w-3.5 h-3.5 shrink-0" /> <span>{g.name}{'\u00A0'}({g.activities.length})</span>
              </Link>
            ))}
          </div>
          </div>

          {/* In-season block */}
          {inSeason.length > 0 && (
            <div className="mb-12">
              <div className="flex flex-col items-center text-center gap-2 mb-5 lg:flex-row lg:text-left lg:gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-vibe-pink/15 border border-vibe-pink/30">
                  <SeasonNowIcon className="w-5 h-5 text-vibe-pink" />
                </span>
                <div>
                  <p className="text-vibe-pink text-[11px] font-semibold tracking-[0.22em] uppercase">{sec.inSeasonKicker}</p>
                  <h3 className="font-body text-xl font-bold text-snow leading-tight">{sec.inSeasonNow(seasonNowWord)}</h3>
                </div>
              </div>
              {/* grid-flow-row-dense: myyty kortti vie oman rivinsä, ja seuraavat aktiviteetit täyttävät ylärivin tyhjät
                  paikat isommilla näytöillä. Puhelimella kortti on ensimmäisen aktiviteetin jälkeen eikä ruudukon alla
                  (Vesa 20.10.: oma mainos näkyvään kohtaan, 1–2,5 näyttöä). */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch grid-flow-row-dense">
                {inSeason.map((act, i) => (
                  <Fragment key={act.id}>
                    <div className={`flex [&>*]:w-full ${!showAll && i >= FIRST ? 'max-lg:hidden' : ''}`}>
                      <ActivityCard activity={act} image={imgFor(act.id)} />
                    </div>
                    {soldPartner && i === Math.min(PARTNER_AFTER, inSeason.length) - 1 && (
                      <div className="col-span-full" data-destination-partner>
                        {/* Vaalea kortti tummalla sivulla: maksettu paikka erottuu, eikä tumma paneeli tee siitä
                            raskasta (Vesa 23.10. Visit Inarin korteista: "liian tummaa … tunkkasen näköinen"). */}
                        <PartnerSlot partner={soldPartner} variant="card" layout="wide" surface="light" locale={lang} />
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
              {!showAll && hiddenCount > 0 && (
                <div className="lg:hidden mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="lv-tap inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-snow hover:bg-white/20 transition-colors"
                  >
                    {c.allActivitiesKicker} ({inSeason.length + offSeason.length}) <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Off-season block */}
          {offSeason.length > 0 && (
            <div className={showAll ? '' : 'max-lg:hidden'}>
              <div className="flex flex-col items-center text-center gap-2 mb-5 lg:flex-row lg:text-left lg:gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 border border-white/15">
                  <SeasonOtherIcon className="w-5 h-5 text-arctic-cyan" />
                </span>
                <div>
                  <p className="text-arctic-cyan text-[11px] font-semibold tracking-[0.22em] uppercase">{sec.inSeasonKicker}</p>
                  <h3 className="font-body text-xl font-bold text-snow leading-tight">{sec.alsoGreat(seasonOtherWord)}</h3>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {offSeason.map((act) => <ActivityCard key={act.id} activity={act} image={imgFor(act.id)} />)}
              </div>
            </div>
          )}

          {restActivities.length === 0 && (
            <p className="text-snow/80">{c.moreSoon} {destination.name}.</p>
          )}
        </div>
      </section>

      {/* Majoitus ja auto heti aktiviteettien jälkeen (Vesa 13.11.2026: "nosta ylemmäksi"). Klikkiloki 18.10.–12.11.: sivun
          lopun varausosion (BookingCTA) näki 10 sivulatausta 160:stä ja tämän osion 19, koska molemmat olivat neljän tekstiosion
          takana. Sivun lopun BookingCTA poistettu kohdesivulta: sen aktiviteettikortti toisti sivun pääsisällön ja majoitus- ja
          autokortit tätä osiota, mutta yleisellä tekstillä ("Majoitu lähellä") tämän kohteen nimen sijaan. */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-deep-night border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <AffiliateCTA
            partner="hotels"
            sid={`crossell_${slug}_hotels`}
            destination={hotelsQ}
            className="group rounded-2xl lv-surface hover:border-arctic-cyan/50 p-6 sm:p-8 transition-all"
          >
            <Hotel className="w-6 h-6 text-arctic-cyan mb-3" />
            <p className="font-heading text-2xl sm:text-3xl lv-head tracking-wide">{c.sleepInPrefix} {destIn}</p>
            <p className="text-snow/70 text-sm leading-relaxed mt-2 mb-4">{c.sleepInBlurb}</p>
            <span className="inline-flex items-center gap-1 text-arctic-cyan text-sm font-semibold group-hover:translate-x-1 transition-transform">{c.compareHotels} <ArrowRight className="w-4 h-4" /></span>
          </AffiliateCTA>
          <AffiliateCTA
            partner="discovercars"
            sid={`crossell_${slug}_cars`}
            destination={carsIata}
            className="group rounded-2xl lv-surface hover:border-aurora-green/50 p-6 sm:p-8 transition-all"
          >
            <Car className="w-6 h-6 text-aurora-green mb-3" />
            <p className="font-heading text-2xl sm:text-3xl lv-head tracking-wide">{c.driveYourself}</p>
            <p className="text-snow/70 text-sm leading-relaxed mt-2 mb-4">{c.driveYourselfBlurb}</p>
            <span className="inline-flex items-center gap-1 text-aurora-green text-sm font-semibold group-hover:translate-x-1 transition-transform">{c.findBestPrice} <ArrowRight className="w-4 h-4" /></span>
          </AffiliateCTA>
        </div>
      </section>

      {/* WHY VISIT + GOOD TO KNOW — premium combined intro panel (no flat void) */}
      <section className="lv-aurora-veil bg-deep-night py-12 sm:py-16 px-4 sm:px-6 border-b border-white/5">
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 lv-surface rounded-3xl p-6 sm:p-8">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{sec.whyKicker}</span>
            <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mt-1 mb-4">{sec.whyH2(destination.name)}</h2>
            {/* why ≠ hero lead (Vesa 2026-07-24: the two were verbatim identical on one screen) */}
            <p className="text-snow/80 text-[15px] sm:text-base leading-relaxed">{destination.why}</p>
            <div className="mt-5 pt-5 border-t border-white/10">
              <p className="text-snow/70 text-xs uppercase tracking-[0.18em] font-semibold mb-2">{sec.operatorsShort}</p>
              <div className="flex flex-wrap gap-2">
                {destination.operators.map((op) => (
                  <span key={op} className="text-xs text-snow/75 font-medium bg-white/5 border border-white/10 px-3 py-1 rounded-full">{op}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 lv-surface-pink rounded-3xl p-6 sm:p-8">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{sec.goodToKnowKicker}</span>
            <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mt-1 mb-5">{sec.goodToKnowH2}</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Plane className="w-5 h-5 text-vibe-pink shrink-0 mt-0.5" />
                <div>
                  <p className="text-snow/55 text-[11px] uppercase tracking-[0.15em] font-semibold">{sec.accessLabel}</p>
                  <p className="text-snow/90 text-sm leading-snug">{destination.access}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mountain className="w-5 h-5 text-arctic-cyan shrink-0 mt-0.5" />
                <div>
                  <p className="text-snow/55 text-[11px] uppercase tracking-[0.15em] font-semibold">{sec.elevationLabel}</p>
                  <p className="text-snow/90 text-sm leading-snug">{destination.elevation}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-aurora-green shrink-0 mt-0.5" />
                <div>
                  <p className="text-snow/55 text-[11px] uppercase tracking-[0.15em] font-semibold">{sec.bestForLabel}</p>
                  <p className="text-snow/90 text-sm leading-snug">{destination.bestFor}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-vibe-pink shrink-0 mt-0.5" />
                <div>
                  <p className="text-snow/55 text-[11px] uppercase tracking-[0.15em] font-semibold">{c.activitiesShort}</p>
                  <p className="text-snow/90 text-sm leading-snug">{acts.length}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SEASONS + PLANNING — the page's own editorial. Written per language in
          src/data/guides.<lang>.ts and harvested by the prerenderer from the SAME
          record (routes.json harvestRecord), so the crawlable body and the page a
          reader sees carry identical text in identical language. */}
      {guide && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 bg-deep-night border-b border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lv-surface rounded-3xl p-6 sm:p-8">
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-4">{guide.seasonsTitle}</h2>
              <div className="space-y-4">
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.seasonWinter}</p>
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.seasonSummer}</p>
              </div>
            </div>
            <div className="lv-surface rounded-3xl p-6 sm:p-8">
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-4">{guide.planTitle}</h2>
              <div className="space-y-4">
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.planGetting}</p>
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.planStay}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MUST-DO + LOCAL TIPS — premium surfaces */}
      <DestinationPicks slug={slug || ''} place={destIn} />

      {featured && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 bg-deep-night">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-3 text-center lg:text-left">
              <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.mustDoKicker}</span>
              <h2 className="font-heading text-2xl sm:text-3xl lv-head tracking-wide mt-1 mb-4">{c.mustDoH2}</h2>
              <ActivityCard activity={featured} image={imgFor(featured.id)} />
            </div>
            {tips.length > 0 && (
              <div className="lg:col-span-2 text-center lg:text-left">
                <span className="text-arctic-cyan text-xs font-semibold tracking-[0.25em] uppercase">{c.localKicker}</span>
                <h2 className="font-heading text-2xl sm:text-3xl lv-head tracking-wide mt-1 mb-4">{c.localH2}</h2>
                <div className="lv-surface rounded-2xl p-5 sm:p-6 space-y-4 text-left">
                  {tips.map((tip, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="text-2xl shrink-0">{tip.icon}</span>
                      <p className="text-snow/85 text-sm leading-relaxed">{tip.tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Other destinations */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-deep-night border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center gap-3 mb-8 lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div>
              <span className="text-arctic-cyan text-xs font-semibold tracking-[0.25em] uppercase">{c.keepExploringKicker}</span>
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mt-1">{c.otherDestinationsH2}</h2>
            </div>
            <Link to={to('/destinations')} className="lv-tap text-vibe-pink text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">
              {c.allDestinations} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {otherDestinations.map((d) => (
              // 18.10.2026 (Vesa: "muita matkakohteita on outo, teksti liian alhaalla ja kaikki ihan lytyssä"):
              // alle 1024 px kuva ylhäällä puhtaana ja teksti sen alla (sama malli kuin herot); ennen nimi,
              // katkeava kuvaus, määrä ja kuvateksti olivat ahdettuina 176 px:n laatan alareunaan.
              // lg+ ennallaan: teksti kuvan päällä alareunan liukuvärin varassa.
              <Link
                key={d.slug}
                to={to(`/destinations/${d.slug}`)}
                className="group relative flex flex-col rounded-xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-vibe-pink/30 transition-all lg:block lg:h-56 lg:bg-transparent"
              >
                <div className="relative h-28 sm:h-36 overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
                  <img src={imageForDestination(d.slug)} {...respImg(imageForDestination(d.slug), 'card')} alt={d.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ objectPosition: focalFor(imageForDestination(d.slug)) }} loading="lazy" decoding="async" width="800" height="600"/>
                  <PhotoCredit src={imageForDestination(d.slug)} links={false} full />
                </div>
                {/* lg+: pb-5 (20 px), koska kuvakuitti ulottuu laatan alareunasta 17 px:iin.
                    15.11.2026: lg+:n tummennus on tekstilohkon oma (.lv-scrim-text-lg + lg:pt-14), ei kuvan
                    liukuväri, joka hiipui nimen kohdalla: Ylläksen ja Inarin nimi kirkkaan taivaan päällä
                    3,3:1 (raja 4,5:1). Kuva näkyy yhä tekstin yläpuolella; alle lg ennallaan. */}
                <div className="flex-1 p-3 sm:p-4 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:pt-14 lg:pb-5 lg:text-left lv-scrim-text-lg">
                  <h3 className="font-heading text-xl lv-head tracking-wide group-hover:text-vibe-pink transition-colors">{d.name}</h3>
                  <p className="text-snow/80 text-xs leading-snug line-clamp-2 lg:line-clamp-1 lg:text-snow/90">{d.tagline}</p>
                  <div className="flex items-center gap-1 mt-1.5 text-arctic-cyan text-xs font-medium">
                    <MapPin className="w-3 h-3" /> {getActivitiesByDestination(d.slug).length} {c.activitiesShort}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
