import type { KalastusTekstit } from '../components/kalastus/tekstit';
type Tip = { tip: string; icon: string };
type TipsMap = Record<string, Tip[]>;
type SeasonItem = { name: string; months: string; blurb: string; temp: string };
type SummerHighlight = { title: string; body: string };
type LodgingItem = { name: string; blurb: string };
type NewsletterBenefit = { title: string; body: string };

export type SectionCopy = {
  nav: {
    home: string;
    destinations: string;
    categories: string;
    about: string;
    fishing: string;
    /**
     * Nav CTA → GetYourGuide's Lapland list. 🔴 A BROWSE label since 8.10.2026
     * ("Selaa retkiä"): the link opens a list, not a product, so it must not say
     * "book" (the key name predates that rule).
     */
    bookCta: string;
    /** Short nav CTA shown at md (768-1023px) where the desktop nav is crowded. Browse label, as bookCta. */
    bookCtaShort: string;
    allDestinations: string;
    allCategories: string;
  };
  hero: {
    h1: string;
    /** Pääotsikon alla talvella, kun kuva on otettu rekikoirien ohjaajan paikalta. */
    sledLine: string;
    eyebrow: string;
    eyebrowWinter: string;
    lead: string;
    leadWinter: string;
    /** Hero CTA → GetYourGuide's Lapland list. Browse label since 8.10.2026 (a list, not a product). */
    primaryCta: string;
    secondaryCta: string;
    stayNearby: string;
    stayNearbyDesc: string;
    rentCar: string;
    rentCarDesc: string;
    auroraTours: string;
    auroraToursDesc: string;
    allCategories: string;
    allCategoriesDesc: string;
    huskyReindeer: string;
    huskyReindeerDesc: string;
    snowmobileTours: string;
    snowmobileToursDesc: string;
    summerAdventures: string;
    summerAdventuresDesc: string;
    scrollAria: string;
  };
  summerBand: {
    eyebrow: string;
    h2: string;
    lead: string;
    /** Band CTA → a GetYourGuide list. Browse label since 8.10.2026 (key name predates that rule). */
    bookCta: string;
    browseCta: string;
    imageKicker: string;
    imageH3: string;
    highlights: SummerHighlight[];
    gygTitle: string;
    gygEyebrow: string;
  };
  /** Kohdesivun poimintakaruselli (4 tarkistettua GYG-tuotetta per paikkakunta, 20.9.2026). */
  /** h2 saa korttien määrän ja paikkakunnan (fi paikallissijassa), lede tarkistuspäivän valmiiksi muotoiltuna. */
  destPicks: { kicker: string; h2: (n: number, place: string) => string; lede: (date: string) => string; cta: string; disclosure: string };
  hotelsStrip: {
    kicker: string;
    h2: string;
    lead: string;
    compareCta: string;
    lodging: LodgingItem[];
    comparePrices: string;
  };
  bookingCta: {
    eyebrow: string;
    heading: string;
    blurb: string;
    activities: string;
    activitiesDesc: string;
    browseTours: string;
    stayNearby: string;
    stayNearbyDesc: string;
    compareHotels: string;
    rentCar: string;
    rentCarDesc: string;
    findBestPrice: string;
    disclaimer: string;
  };
  newsletter: {
    eyebrow: string;
    h2: string;
    lead: string;
    benefits: NewsletterBenefit[];
    emailPlaceholder: string;
    subscribeBtn: string;
    subscribingBtn: string;
    successTitle: string;
    successBody: string;
    alreadyTitle: string;
    alreadyBody: string;
    footnote: string;
    errorFallback: string;
  };
  activityCard: {
    /** CTA for a card linked to ONE GetYourGuide product (GYG_PRODUCT). */
    findBook: string;
    /**
     * CTA for a bookable card with no matching product (GYG_BROWSE): it opens a
     * category or place list on GetYourGuide, so it says "browse", never "book".
     * Same wording as bookingCta.browseTours.
     */
    browseTours: string;
    /** CTA for non-bookable cards (museums, free parks) → destination page. */
    planVisit: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    ogTitle: string;
    categoriesKicker: string;
    categoriesH2: string;
    categoriesLead: string;
    activitiesLabel: string;
    viewAllCategories: string;
    gygTitle: string;
    gygEyebrow: string;
    featuredKicker: string;
    featuredH2: string;
    seeAllTours: string;
    seasonsKicker: string;
    seasonsH2: string;
    seasonsLead: string;
    seasons: SeasonItem[];
    destinationsKicker: string;
    destinationsH2: string;
    viewAll: string;
    activitiesShort: string;
  };
  relatedSites: {
    kicker: string;
    h2: string;
    lead: string;
    // Each card carries a localized sentence whose middle clause (`anchor`) is the
    // keyword-rich visible link text. URLs live in the component, not here.
    links: { pre: string; anchor: string; post: string }[];
  };
  faq: {
    kicker: string;
    h2: string;
    lead: string;
    items: { q: string; a: string }[];
  };
  categoriesIndex: {
    metaTitle: string;
    metaDescription: string;
    kicker: string;
    h1: string;
    lead: string;
    activitiesLabel: string;
    exploreAdventures: string;
    explore: string;
    gygTitle: string;
    gygEyebrow: string;
  };
  categoryPage: {
    notFoundH1: string;
    backCategories: string;
    allCategoriesNav: string;
    activitiesCount: (n: number) => string;
    comingSoon: string;
    gygTitlePrefix: string;
    gygEyebrow: string;
    browseOthers: string;
    allCategoriesLink: string;
  };
  destinationsIndex: {
    metaTitle: string;
    metaDescription: string;
    kicker: string;
    h1: string;
    lead: string;
    activitiesLabel: string;
    explore: string;
    gygTitle: string;
    gygEyebrow: string;
  };
  destinationPage: {
    notFoundH1: string;
    backDestinations: string;
    allDestinationsNav: string;
    /** Hero CTA → the destination's GetYourGuide list. Browse label since 8.10.2026 ({dest} = place name). */
    bookActivitiesIn: string;
    stayIn: string;
    activitiesShort: string;
    mustDoKicker: string;
    mustDoH2: string;
    localKicker: string;
    localH2: string;
    operatorsLabel: string;
    gygTitlePrefix: string;
    gygTitleSuffix: string;
    gygEyebrow: string;
    allActivitiesKicker: string;
    thingsToDoIn: string;
    /**
     * Kohdenimen paikallissijamuoto per slug (vain kielet joissa nimi taipuu —
     * FI: "Rukalla ja Kuusamossa"). Kun puuttuu, otsikot käyttävät nimeä
     * sellaisenaan ("Things to Do in Ruka & Kuusamo").
     */
    destLocative?: Record<string, string>;
    moreSoon: string;
    sleepInPrefix: string;
    sleepInBlurb: string;
    compareHotels: string;
    driveYourself: string;
    driveYourselfBlurb: string;
    findBestPrice: string;
    keepExploringKicker: string;
    otherDestinationsH2: string;
    allDestinations: string;
    tipsByDestination: TipsMap;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lead: string;
    whoH2: string;
    whoBody: string;
    howH2: string;
    howItems: string[];
    earnH2: string;
    earnBody: string;
    /** Shown after earnBody only while local companies have tours on the site (Hero 18.12.2026): nothing may hint at an open shop before that. */
    earnLocal: string;
    notH2: string;
    notItems: string[];
    factsH2: string;
    facts: { label: string; value: string }[];
    contactH2: string;
    contactBody: string;
    termsLead: string;
    termsLink: string;
    termsAfter: string;
    backHome: string;
    /** Linkki menetelmäsivulle /how-we-compare (5.12.2026). */
    methodLink: string;
  };
  /**
   * [LV-LUOTTAMUS] 5.12.2026: faktapaneeli tarkistetuissa korteissa + menetelmäsivu /how-we-compare.
   * Järjestäjä, lähde ja lukupäivä ovat kielettömiä (src/data/luottamus.ts); täällä vain teksti.
   */
  trust: {
    /** Kortin avattavan paneelin otsikko. */
    toggle: string;
    operator: string;
    price: string;
    duration: string;
    age: string;
    group: string;
    notFor: string;
    /** Arvo, kun järjestäjä ei kerro tietoa omalla sivullaan. */
    notStated: string;
    /** Hintarivin arvo, kun hinnan lukupäivästä on yli 7 päivää tai hintaa ei lueta koneella. */
    priceAged: string;
    /** Hintarivin toinen rivi: {date} = hinnan lukupäivä (viikkoajo, src/data/hinnat.ts). */
    priceRead: string;
    /**
     * Hintarivin pohjat retkittäin (8.12.2026 alkaen luvut tulevat viikkoajosta, eivät tekstistä).
     * Bókun-retki: {price} = hinta tai hintaväli lukijan kielen euromuodossa, {from}/{to} = ensimmäinen ja
     * viimeinen luettu vapaa lähtö; `one` kun kaikilla lähdöillä sama hinta, `range` kun hinta vaihtelee.
     * Sivulta luettu retki: {base} = perushinta, {extra} = yksinajon lisä; vain `one`.
     */
    prices: Record<string, { one: string; range?: string }>;
    /** Lähderivi: {host} = järjestäjän sivu (linkki), {date} = lukupäivä. */
    source: string;
    /** Varausnapin hintaero: nappi avaa GetYourGuiden. */
    bookingNote: string;
    methodLink: string;
    /** Retkikohtaiset arvot. null = järjestäjä ei kerro ⇒ näytetään notStated. */
    facts: Record<string, { duration: string; age: string | null; group: string | null; notFor: string[] }>;
    page: {
      metaTitle: string;
      metaDescription: string;
      breadcrumb: string;
      eyebrow: string;
      h1: string;
      lead: string;
      /** Kysymys, lyhyt vastaus, 1–3 kappaletta. */
      sections: { q: string; a: string; body: string[] }[];
      correctionH2: string;
      correctionA: string;
      /** Ennen ja jälkeen sähköpostiosoitteen. */
      correctionPre: string;
      correctionPost: string;
      /** Toinen kappale: alatunnisteen lomake. */
      correctionForm: string;
      checkedH2: string;
      checkedLead: string;
      backHome: string;
    };
  };
  fishing: {
    /** Uuden kalastussivun tekstit, src/locales/kalastus/<kieli>.ts. */
    uusi?: KalastusTekstit;
    metaTitle: string;
    metaDescription: string;
    /** Visible "regulations change yearly — verify before fishing" banner line. */
    verifyBanner: string;
    /** Pitkän kappaleen avausnappi (rivit katkaistu, koko teksti DOMissa). 17.10.2026 */
    readMore: string;
    hero: { eyebrow: string; title: string; sub: string; ctaBook: string; ctaRules: string; trustLine: string };
    /** 2.0 (19.9.2026): kolme valintalaattaa heti heron alla — pilkki / joet / meri ja rapu — ankkurilinkit sivun osioihin. */
    chooser: { kicker: string; ice: string; iceSub: string; rivers: string; riversSub: string; norway: string; norwaySub: string };
    /** Section eyebrows (uppercase kicker labels) used across the page's sections. */
    eyebrows: { eco: string; freshwater: string; legal: string; liability: string; explore: string };
    /** Alt text for the three section photos (screen-reader visible). */
    imageAlts: { river: string; ice: string; kingCrab: string };
    /** Eco red-thread: 4 stories — Teno collapse, pink salmon, king crab, Tornio recovery. */
    eco: { title: string; lead: string; stories: { title: string; body: string }[] };
    firstThings: { title: string; body1: string; body2: string; feeLink: string; mapLink: string };
    /** River cards: Tornio, Teno, Ounasjoki, Ivalojoki, Simojoki, wilderness. */
    rivers: { title: string; lead: string; cards: { name: string; badge: string; body: string; crNote: string; officialLabel: string }[] };
    lakes: { title: string; body: string };
    /** 17.10.2026: avainluvut isoina + säännöt lyhyinä riveinä (oli 9 pitkää virkettä). */
    tornioBox: { title: string; facts: { value: string; label: string }[]; items: { label: string; text: string }[]; verifyLine: string; ctaStay: string };
    iceFishing: { title: string; body: string; safetyTitle: string; safetyBody: string; cta: string };
    licenses: { title: string; fee: string; freeRights: string; waterPermits: string; sizesTitle: string; sizes: string[]; alwaysCheck: string };
    teno: { title: string; body: string; whatYouCan: string; warnThirdParty: string };
    norway: { title: string; seaBody: string; exportTitle: string; exportBody: string; crabTitle: string; crabBody: string; cta: string; ribLabel: string; carNote: string };
    gettingThere: { title: string; body: string; cta: string };
    gear: { title: string; body: string };
    season: { title: string; rows: { period: string; what: string }[] };
    faq: { title: string; items: { q: string; a: string }[] };
    /** "Keep exploring" cross-link cards at the page end — 3 items: all fishing tours, LaplandNature freshwater, LaplandVisit arctic Norway. */
    crossLinks: { title: string; blurb: string }[];
  };
  /**
   * Bear Kuusamo — paid partner feature (direct deal, NOT affiliate). All links go
   * straight to bearkuusamo.com as normal follow links, resolved to the partner's
   * own language version when one exists (fi/de/fr/es/it/nl; Niina 2026-07-30).
   * The two keyword anchors are localized (`anchorWatching` / `anchorTour`) and
   * injected by the page between the surrounding pre/post fragments.
   */
  bearKuusamo: {
    metaTitle: string;
    metaDescription: string;
    /** Short breadcrumb label (brand name, not translated). */
    breadcrumb: string;
    /** Small visible commercial-partnership disclosure near the top of the page. */
    partnershipLabel: string;
    hero: { eyebrow: string; title: string };
    /** Localized anchor text for the intro bearkuusamo.com link (partner keyword, official per-language term). */
    anchorWatching: string;
    /** Localized anchor text for the "where it is" bearkuusamo.com link (partner keyword, official per-language term). */
    anchorTour: string;
    /** Intro. para2 wraps the localized keyword anchor `anchorWatching` (injected by the page). */
    intro: { para1: string; para2Pre: string; para2Post: string };
    hide: { title: string; body: string };
    treeCaption: string;
    ways: {
      title: string;
      eveningLabel: string;
      eveningBody: string;
      overnightLabel: string;
      overnightBody: string;
      season: string;
      bookingPre: string;
      bookingLink: string;
      bookingPost: string;
    };
    /** "Where it is" wraps the localized keyword anchor `anchorTour` (injected by the page). */
    where: { title: string; pre: string; post: string };
    cta: string;
    imageAlts: { hero: string; tree: string };
    logoAlt: string;
    /** Aktiviteettikortin nappi, joka vie omalle kumppanisivulle (ei varausta, ei GYG-hakua). */
    activityCardCta: string;
    photoCredit: string;
    /** Discovery card surfaced on the /categories/animals listing. */
    card: { eyebrow: string; title: string; blurb: string; cta: string };
  };
  /** /privacy — localized <title> + <meta description> (all 12 locales). */
  privacy: { metaTitle: string; metaDescription: string };
  /** /terms — localized <title> + <meta description> (all 12 locales). */
  terms: { metaTitle: string; metaDescription: string };
  /** /cookie-policy — localized <title> + <meta description> (all 12 locales). */
  cookie: { metaTitle: string; metaDescription: string };
  notFound: {
    metaTitle: string;
    h2: string;
    body: string;
    backCta: string;
  };
};

// ---------- ENGLISH ----------
