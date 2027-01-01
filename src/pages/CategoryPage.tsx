import ProductRail from '../shared/ads/ProductRail'
import { respImg } from '../lib/respImg';
import { tavuta } from '../lib/tavut';
import { TAYSI_RUUDUKKO, taysiRivi } from '../lib/taysiRivi';
import { topicRailFor } from '../data/topicRails'
import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { getCategoryBySlug, categories } from '../data/categories';
import { getActivitiesByCategory } from '../data/activities';
import ActivityCard from '../components/ActivityCard';
import SelaaRetkia from '../components/SelaaRetkia';
import LajiKauppa from '../components/LajiKauppa';
import { LAJI_RYHMAT } from '../data/lajiKauppa';
import { kauppaCopy } from '../locales/kauppa';
import AdUnit from '../shared/ads/AdUnit';
import TuiskuMainos from '../components/HahmoMainos';
import { AppPromoAurora } from '../components/AppPromo';
import bearKuusamoAd from '../shared/ads/advertisers/bearkuusamo';
import { trackAffiliateClick, trackPartnerClick } from '../lib/analytics';
import { imageForCategory, assignActivityImages } from '../data/images';
import SplitHero from '../components/SplitHero';
import { ChoiceBar, ChoiceList } from '../components/CategoryChoice';
import { CATEGORY_CHOICES } from '../data/categoryChoices';
import { CHOICES, TOUR_CATEGORIES, countWord } from '../locales/categoryChoices';
import { useLang, useLocalePath } from '../i18n/useLang';
import { categoryH1, categoryTitle } from '../lib/pageTitles';
import { categoryMetaDescription } from '../lib/pageMeta';
import { COPY } from '../locales/copy';
import { localizeCategory } from '../locales/data';
import { categoryGuide } from '../data/guideI18n';
import { CATEGORY_VIDEO } from '../data/heroVideo';
import { SEASON_WORD, SEASON_SECTIONS, currentSeason, inSeason as isInSeason, counterpartSeason } from '../i18n/seasonWords';
import GiftsGearLink, { type GearLabel } from '../components/GiftsGearLink';
import OwnTrips from '../components/OwnTrips';
import { useOwnTrips } from '../lib/useOwnTrips';
import { tripsOfCategory } from '../lib/ownTrips';

// Categories that are inherently single-season — no split, no season chrome.
const SINGLE_SEASON = new Set(['northern-lights', 'winter-sports', 'summer']);

// Varusteet Lappiin -hylly (laplandgifts.com/gear/, 29.11.2026) niille luokille, joiden
// "ota mukaan" -kappale puhuu vaatteista. Hylly valitaan kappaleen tilanteesta: kelkka ja
// eläinsafari = haalari lainataan, kerrokset tuodaan; revontulet = paikallaan seisominen
// pakkasessa (lämmittimet, termospullo, punavalolamppu); laskettelu = laskettelulasit.
const GEAR_BY_CATEGORY: Record<string, GearLabel> = {
  adventure: 'layersOverall',
  animals: 'layersGloves',
  'northern-lights': 'cold',
  'winter-sports': 'slopes',
};

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const lang = useLang();
  // Kaupan kielellä kategorian lista on kaupan varattavista retkistä, kun ryhmät on tehty (data/lajiKauppa.ts).
  return slug && LAJI_RYHMAT[slug] && kauppaCopy(lang) ? <LajiKauppa key={slug} slug={slug} /> : <YleinenKategoria />;
}

function YleinenKategoria() {
  const { slug } = useParams<{ slug: string }>();
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].categoryPage;
  const sec = SEASON_SECTIONS[lang];
  const words = SEASON_WORD[lang];
  const rawCategory = getCategoryBySlug(slug || '');
  const category = rawCategory ? localizeCategory(rawCategory, lang) : undefined;
  const acts = getActivitiesByCategory(slug || '');
  const guide = categoryGuide(slug || '', lang);
  const own = useOwnTrips(lang).trips;
  // The reader's choice in the hero ("Minkä eläimen haluat tavata?"), kept with its page: another category starts without one.
  const [picked, setPicked] = useState<{ slug: string; key: string } | null>(null);
  const pick = picked?.slug === slug ? picked?.key ?? null : null;
  const list = useRef<HTMLElement>(null);
  const goToList = useRef(false);
  useEffect(() => {
    if (!goToList.current || !list.current) return;
    goToList.current = false;
    list.current.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    list.current.querySelector<HTMLElement>('[data-valittu]')?.focus({ preventScroll: true });
  }, [picked]);

  if (!category) {
    return (
      <main className="min-h-screen pt-24 bg-deep-night flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-5xl text-snow mb-4">{c.notFoundH1}</h1>
          <Link to={to('/categories')} className="text-vibe-pink hover:text-pink-300">{c.backCategories}</Link>
        </div>
      </main>
    );
  }

  const heroImg = imageForCategory(slug || '');
  // Liikkuva hero vain niille kategorioille joille sellainen on; muut valokuva.
  const video = CATEGORY_VIDEO[slug || ''];
  const topicRail = topicRailFor(slug || '', lang);
  // Trailing-slash, locale-prefixed page URL (matches prerendered static HTML + sitemap).
  const pageUrl = `https://laplandactivities.fi${to(`/categories/${slug}`)}`.replace(/\/?$/, '/');
  // Same function as scripts/generate-prerender-meta.mjs, so the served HTML says the same.
  const metaDescription = categoryMetaDescription(category.slug, category.description, lang);

  // Season split — for year-round categories (adventure, animals, wellness, culture,
  // food) surface this-season activities first, then the other season. Single-season
  // categories (aurora, winter sports, summer) render as one plain grid.
  // Kausijako TODELLISEN vuodenajan mukaan, ei kahtiajaolla (Vesa 20.9.2026).
  const bucket = currentSeason();
  const otherBucket = counterpartSeason(bucket);
  // Vesa 19.9.2026 (seikkailu kesällä: 1 kortti "Juuri nyt parasta" + 13 talvikorttia): kausijako
  // vain kun MOLEMMISSA ryhmissä on vähintään kolme korttia, muuten yksi ruudukko kauden kortit edellä.
  const seasonNow = !SINGLE_SEASON.has(slug || '') ? acts.filter((a) => isInSeason(a, bucket)) : acts;
  const seasonOff = !SINGLE_SEASON.has(slug || '')
    ? acts.filter((a) => isInSeason(a, otherBucket) && !isInSeason(a, bucket)) : [];
  const splittable = seasonNow.length >= 3 && seasonOff.length >= 3;
  const inSeason = splittable ? seasonNow : [...seasonNow, ...seasonOff];
  const offSeason = splittable ? seasonOff : [];
  const seasonNowWord = words[bucket];
  const seasonOtherWord = words[otherBucket];
  // Single list-aware image pass over the displayed order.
  const ordered = [...inSeason, ...offSeason];
  // heroImg mukaan: sama valokuva ei saa olla seka sivun hero etta kortin kuva.
  const orderedImgs = assignActivityImages(ordered, heroImg);
  const imgFor = (id: string) => {
    const i = ordered.findIndex((a) => a.id === id);
    return i >= 0 ? orderedImgs[i] : undefined;
  };
  // The choice of this page: counts come from the cards and from the local companies' own trips, never from a written number.
  const ownHere = tripsOfCategory(own, slug || '');
  const choiceCopy = CHOICES[lang];
  const choices = (CATEGORY_CHOICES[slug || ''] ?? []).map((choice) => {
    const n = acts.filter((a) => choice.ids.includes(a.id)).length + ownHere.filter((t) => choice.trips?.includes(t.category)).length;
    const [label, sub] = choiceCopy.c[slug || ''][choice.key];
    return { choice, key: choice.key, label, sub, n, count: countWord(TOUR_CATEGORIES.has(slug || '') ? choiceCopy.tours : choiceCopy.options, n, lang) };
  }).filter((x) => x.n > 0);
  const chosen = choices.find((x) => x.key === pick);
  const sorted = new Set(choices.flatMap((x) => x.choice.trips ?? []));
  const ownShown = chosen ? ownHere.filter((t) => chosen.choice.trips?.includes(t.category)) : ownHere;
  // A company's trip whose kind no choice names (an aurora trip says only "aurora") stays on the page, under the chosen cards.
  const ownBelow = chosen ? ownHere.filter((t) => !sorted.has(t.category)) : [];
  /** Listan otsikko samalla sanalla kuin valintarivit, joten luvut ovat vertailtavissa (Hero 1.1.2027). */
  const kauppa = kauppaCopy(lang);
  const kaikkiaan = countWord(TOUR_CATEGORIES.has(slug || '') ? choiceCopy.tours : choiceCopy.options, acts.length + ownHere.length, lang);
  const listanOtsikko = kauppa ? kauppa.joistaValita.replace('{x}', kaikkiaan) : kaikkiaan;
  const choose = (key: string | null, go: boolean) => {
    goToList.current = go;
    setPicked(key && slug ? { slug, key } : null);
  };
  // Revontulikategoriassa appin revontuliyksikkö listan sisään (nappi avaa appin revontulinäkymän, tämän yön
  // todennäköisyys tunneittain). 🔴 Vesa 20.10.2026: "aivan liian alhaalla" — listan ja oppaan perässä se oli 7,3
  // näytöllistä alhaalla puhelimella. Kaksi kohtaa, joista kullakin leveydellä näkyy yksi, jotta yksikkö osuu rivin
  // rajalle: alle 1024 px kahden kortin jälkeen (1 tai 2 saraketta), 1024 px:stä kolmen jälkeen (3 saraketta).
  const auroraFeed = slug === 'northern-lights';
  const auroraUnit = (key: string, cls: string) => (
    <div key={key} className={`col-span-full ${cls}`}>
      <AppPromoAurora placement="category_northern_lights_feed" />
    </div>
  );
  const cards = (list: typeof ordered, first: boolean) => list.flatMap((act, i) => {
    const { luokka, levea } = taysiRivi(i, list.length);
    const out = [<div key={act.id} className={luokka}><ActivityCard activity={act} image={imgFor(act.id)} levea={levea} /></div>];
    if (auroraFeed && first) {
      if (i === Math.min(1, list.length - 1)) out.push(auroraUnit('lvap-s', 'lg:hidden'));
      if (i === Math.min(2, list.length - 1)) out.push(auroraUnit('lvap-l', 'hidden lg:block'));
    }
    return out;
  });

  return (
    <>
      <Helmet>
        <title>{categoryTitle(category.name, lang, category.slug)}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={categoryTitle(category.name, lang, category.slug)} />
        <meta property="og:description" content={metaDescription} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${category.name}, Finnish Lapland`,
          description: category.description,
          mainEntityOfPage: pageUrl,
          image: `https://laplandactivities.fi${heroImg}`,
          datePublished: '2025-01-01T00:00:00+02:00',
          dateModified: '2026-05-16T00:00:00+02:00',
          inLanguage: lang,
          author: { '@type': 'Organization', name: 'LaplandActivities', url: 'https://laplandactivities.fi' },
          publisher: { '@type': 'Organization', name: 'LaplandVibes', logo: { '@type': 'ImageObject', url: 'https://laplandactivities.fi/favicon.svg' } },
        })}</script>
      </Helmet>

      {/* 18.12.2026 (Vesa: tietokoneella näkyi pelkkää poron turkkia): jaettu yläosa ja sivun oma valinta, ks. SplitHero. */}
      <SplitHero
        image={heroImg}
        alt={category.name}
        video={video}
        title={tavuta(categoryH1(category.name, lang, category.slug), lang)}
        above={
          <Link to={to('/categories')} className="lv-tap mb-3 inline-flex items-center gap-1 text-sm text-snow/70 transition-colors hover:text-snow">
            <ArrowLeft className="h-4 w-4 text-vibe-pink" /> {c.allCategoriesNav}
          </Link>
        }
      >
        <p className="mt-3 max-w-[34em] text-base leading-relaxed text-snow text-pretty sm:text-lg sm:leading-normal">{category.description}</p>
        {choices.length > 0 && <ChoiceList question={choiceCopy.q[slug || '']} items={choices} onPick={(key) => choose(key, true)} />}
      </SplitHero>

      <section ref={list} className="scroll-mt-16 pt-8 pb-12 sm:pt-12 sm:pb-16 px-4 sm:px-6 xl:px-8 bg-deep-night lg:border-t lg:border-white/5">
        <div className="max-w-7xl mx-auto">
          {chosen && (
            <ChoiceBar
              question={choiceCopy.q[slug || '']} items={choices} all={choiceCopy.all} total={acts.length + ownHere.length}
              picked={chosen.key} onPick={(key) => choose(key, false)}
            />
          )}
          {/* [LV-OMAT-RETKET] Paikallisten yritysten omat retket tästä lajista ennen muita; mitään ei piirry, kun niitä ei ole. */}
          <OwnTrips trips={ownShown} total={own.length} placement={`cat_${slug}`} max={chosen ? ownShown.length : 3} className="mb-14" />
          {acts.length === 0 ? (
            <p className="text-snow/80">{c.comingSoon}</p>
          ) : kauppa && ownShown.length > 0 ? (
            // Vesa 1.1.2027: yritysten omat retket ovat isoina ensin, muut kevyenä listana niiden alla.
            <>
              <section className="mr">
                <h2 data-valittu={chosen ? true : undefined} tabIndex={-1} className="outline-none">{kauppa.muutOtsikko}</h2>
                <ol>{ordered.filter((a) => !chosen || chosen.choice.ids.includes(a.id)).map((a) => <ActivityCard key={a.id} activity={a} image={imgFor(a.id)} rivi />)}</ol>
              </section>
              <OwnTrips trips={ownBelow} total={own.length} placement={`cat_${slug}_muut`} max={3} className="mt-14" />
              {auroraFeed && <div className="mt-10">{auroraUnit('lvap-r', '')}</div>}
            </>
          ) : chosen ? (
            <>
              <h2 data-valittu tabIndex={-1} className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-8 text-center lg:text-left text-balance outline-none">{chosen.label}</h2>
              <div className={`${TAYSI_RUUDUKKO} gap-6 items-stretch`}>
                {ordered.filter((a) => chosen.choice.ids.includes(a.id)).map((a, i, l) => {
                  const { luokka, levea } = taysiRivi(i, l.length);
                  return <div key={a.id} className={luokka}><ActivityCard activity={a} image={imgFor(a.id)} levea={levea} /></div>;
                })}
              </div>
              <OwnTrips trips={ownBelow} total={own.length} placement={`cat_${slug}_muut`} max={3} className="mt-14" />
            </>
          ) : !splittable ? (
            <>
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-8 text-center lg:text-left text-balance">{listanOtsikko}</h2>
              <div className={`${TAYSI_RUUDUKKO} gap-6 items-stretch`}>
                {cards(ordered, true)}
              </div>
            </>
          ) : (
            <>
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-10 text-center lg:text-left text-balance">{listanOtsikko}</h2>
              {inSeason.length > 0 && (
                <div className="mb-12">
                  <div className="flex flex-col items-center text-center gap-2 mb-5 lg:flex-row lg:text-left lg:gap-2.5">
                    <div>
                      <p className="text-vibe-pink text-[11px] font-semibold tracking-[0.22em] uppercase">{sec.inSeasonKicker}</p>
                      <h3 className="font-body text-xl font-bold text-snow leading-tight">{sec.inSeasonNow(seasonNowWord)}</h3>
                    </div>
                  </div>
                  <div className={`${TAYSI_RUUDUKKO} gap-6 items-stretch`}>
                    {cards(inSeason, true)}
                  </div>
                </div>
              )}
              {offSeason.length > 0 && (
                <div>
                  <div className="flex flex-col items-center text-center gap-2 mb-5 lg:flex-row lg:text-left lg:gap-2.5">
                    <div>
                      <p className="text-arctic-cyan text-[11px] font-semibold tracking-[0.22em] uppercase">{sec.inSeasonKicker}</p>
                      <h3 className="font-body text-xl font-bold text-snow leading-tight">{sec.alsoGreat(seasonOtherWord)}</h3>
                    </div>
                  </div>
                  <div className={`${TAYSI_RUUDUKKO} gap-6 items-stretch`}>
                    {cards(offSeason, inSeason.length === 0)}
                  </div>
                </div>
              )}
            </>
          )}
          {/* Vesa 1.1.2027: "CTA pitäisi lukea vähintään selaa muita aktiviteetteja". Nappi on listan lopussa ja avaa kaiken. */}
          <p className="mt-10 text-center">
            <SelaaRetkia sid={`cat_${slug}_muut_retket`} destination="lappi-suomi-l2652" className="lvy-nappi lvy-nappi--sini">{kauppa?.muitaAktiviteetteja}</SelaaRetkia>
          </p>
        </div>
      </section>

      {/* Hahmomainos: huskyretket ja Tuisku heti retkilistan jälkeen. Sivun toinen mainos on Bear Kuusamo oppaan alla. */}
      {slug === 'animals' && (
        <section className="pb-12 sm:pb-16 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto"><TuiskuMainos /></div>
        </section>
      )}

      {/* WHAT THIS COVERS + HOW TO CHOOSE — the category page's own editorial.
          Written per language in src/data/guides.<lang>.ts; the prerenderer
          harvests the same record via routes.json, so crawler and reader get the
          same text in the same language. Before this the page carried only a
          20-word category description and read as thin in all 12 locales. */}
      {guide && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 xl:px-8 bg-deep-night border-b border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lv-surface rounded-3xl p-6 sm:p-8">
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-4">{guide.coversTitle}</h2>
              <div className="space-y-4">
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.covers}</p>
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.whenToGo}</p>
              </div>
            </div>
            <div className="lv-surface rounded-3xl p-6 sm:p-8">
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-4">{guide.chooseTitle}</h2>
              <div className="space-y-4">
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.choosing}</p>
                <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.bring}</p>
              </div>
              {slug && GEAR_BY_CATEGORY[slug] && (
                <div className="mt-6">
                  <GiftsGearLink lang={lang} label={GEAR_BY_CATEGORY[slug]} surface={`category_bring_${slug}`} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}


      {/* PAID PARTNER (Bear Kuusamo) — flat-fee placement, NOT a commission link.
          Wildlife/bear watching, so it runs on the animals category only; the same
          slug gate keeps it off every other category page. Shows on EVERY locale
          (Vesa 2026-07-30: a paid partner ad is visible on all 12 languages; the
          spec carries full translations), and partner clicks fire the distinct
          `partner_click` GA4 event, never affiliate_click.
          🔴 CONTRAST RULE (Vesa 2026-07-25): a paid ad must STAND OUT, not blend in.
          This page is deep-night, so the unit uses the `light` variant = a solid
          white card, which reads as a distinct paid object against the dark page
          (the `dark` variant is a 3% translucent glass card and disappears here).
          Do NOT "match" the ad to the page surface. */}
      {/* Maksettu kumppanimainos näkyy KAIKILLA 12 kielellä (Vesa 2026-07-30):
          speksi kantaa täydet käännökset, kieliportti poistettu. */}
      {slug === 'animals' && (
        <section className="pt-10 sm:pt-14 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto">
            <AdUnit
              spec={bearKuusamoAd}
              sid="animals_category_top"
              lang={lang}
              variant="light"
              imageSrc="/images/activities/bear-kuusamo/bear-hero.webp"
              articleHref={to('/bear-kuusamo/')}
              onArticleClick={(_k, adSid) => trackPartnerClick(`article:${adSid}`)}
              onCtaClick={(_specKey, adSid) => trackPartnerClick(adSid)}
            />
          </div>
        </section>
      )}

      {/* MAINOKSET SIVUN AIHEESTA KÄSIN (lv_permanent_rules §20, Vesa 14.9. + 19.9.2026).
          Otsikko on lukijan tilanne tällä sivulla, ei tuotteen kuvaus; kuvat ovat
          kumppanin omia tuotekuvia syötteestä; logo ja brändiväri tulevat mitatusta
          partnerBrand-taulusta. Onnipyörä poistettu 19.9.: syötteessä on vain lasten-
          pyöriä ja Jopoja, mutta mainos lupasi sähkömaastopyöriä ja fatbikeja, ja
          Vesa: "aivan helvetin ruma ja yrityksen logot ja mitkään ei näy". Bear Kuusamo
          (maksettu paikka) pysyy animals-sivulla, nyt ruudukon JÄLKEEN. */}
      {topicRail && (
        <section className="pt-10 sm:pt-14 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto">
            <ProductRail
              partner={topicRail.partner}
              snapshot={topicRail.snapshot}
              lang={lang}
              sid={topicRail.sid}
              variant="light"
              onCtaClick={(specKey, adSid, url) => trackAffiliateClick(specKey, `ad_unit:${adSid}`, url)}
            />
          </div>
        </section>
      )}

      {/* Featured partner — surfaced on the wildlife (animals) listing only.
          Direct partner deal, normal-follow internal link to the /bear-kuusamo guide. */}
      {slug === 'animals' && (() => {
        const bk = COPY[lang].bearKuusamo;
        return (
          <section className="py-6 sm:py-10 px-4 sm:px-6 xl:px-8 bg-deep-night">
            <div className="max-w-7xl mx-auto">
              <Link
                to={to('/bear-kuusamo')}
                className="group grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_1.1fr] rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] hover:border-vibe-pink/40 transition-colors"
              >
                <div className="relative min-h-[200px] md:min-h-[240px]">
                  {/* 17.10.2026: kumppanin toinen oma kuva (karhu männyssä). Yläreunan mainospaikka
                      näyttää jo emon ja pennut, eikä sama kuva toistu sivulla kahdesti. */}
                  <img
                    src="/images/activities/bear-kuusamo/bear-tree.webp"
                    {...respImg('/images/activities/bear-kuusamo/bear-tree.webp', 'half')}
                    alt={bk.imageAlts.tree}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="800"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: 'center 50%' }}
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <span className="inline-flex self-start items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-snow/70 mb-3">
                    <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: '#007E2E' }} aria-hidden="true" />
                    {bk.card.eyebrow}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl text-snow tracking-wide mb-2">{bk.card.title}</h3>
                  <p className="text-snow/70 text-sm leading-relaxed">{bk.card.blurb}</p>
                  <span className="inline-flex self-start items-center gap-1.5 text-vibe-pink text-sm font-semibold mt-4 group-hover:gap-2.5 transition-all">
                    {bk.card.cta}
                    <ArrowLeft className="w-4 h-4 rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        );
      })()}

      <section className="py-12 sm:py-16 px-4 sm:px-6 xl:px-8 bg-deep-night border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center gap-3 mb-8 lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <h2 className="font-heading text-2xl sm:text-3xl text-snow tracking-wide">{c.browseOthers}</h2>
            <Link to={to('/categories')} className="text-vibe-pink text-sm font-semibold">{c.allCategoriesLink}</Link>
          </div>
          {/* 18.10.2026 (Vesa: "tekemistä rovaniemellä ei ole optimoitu, edelleen näyttää tämä osio sekamelskalta"):
              kahden sarakkeen ruudukossa osa siruista oli yhdellä ja osa kahdella rivillä. Puhelimella nyt yksi
              samankorkuinen vieritettävä rivi, tabletilla keskitetyt rivit, tietokoneella vasemmalle. */}
          <div className="relative -mx-4 sm:mx-0 after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-10 after:bg-gradient-to-l after:from-[#E4EDF8] after:to-transparent sm:after:hidden">
          <div className="flex gap-2 overflow-x-auto snap-x scroll-px-4 px-4 pb-1 sm:px-0 sm:pb-0 sm:overflow-visible sm:flex-wrap sm:justify-center md:grid md:grid-cols-2 lg:grid-cols-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.filter((cat) => cat.slug !== slug).map((rawCat) => {
              const cat = localizeCategory(rawCat, lang);
              return (
                <Link
                  key={cat.slug}
                  to={to(`/categories/${cat.slug}`)}
                  className="inline-flex shrink-0 snap-start items-center justify-center gap-2 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full bg-white/5 border border-white/15 text-[13px] sm:text-sm text-snow/75 font-medium hover:border-vibe-pink/50 hover:text-snow transition-colors"
                >
                  <span>{cat.name}</span>
                </Link>
              );
            })}
          </div>
          </div>
        </div>
      </section>

    </>
  );
}
