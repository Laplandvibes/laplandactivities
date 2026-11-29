import type { ReactNode, AnchorHTMLAttributes } from 'react';
import { GYG_LOCALE_PREFIX } from '../shared/gyg/picks';
import { useLang } from '../i18n/useLang';

/**
 * LaplandVibes affiliate CTA — every paid click is funnelled through
 * https://go.laplandvibes.com so the Cloudflare Worker can attach CJ tracking,
 * GYG partner_id, and per-domain Website ID attribution.
 *
 * See LaplandVibes Affiliate System (developer handoff, 2026-04-25), §7.
 */

export type AffiliatePartner =
  | 'hotels'
  | 'hotels-seasonal'
  | 'hotels-budget'
  /**
   * DiscoverCars car rental (Vesa 29.11.2026). `destination` = pickup airport
   * IATA. Built by discoverCarsUrl(): no dates, no language parameter.
   */
  | 'discovercars'
  /**
   * Lomarengas (Adtraction, flat fee per cabin booking) — the network's cabin
   * partner. `destination` is a FULL lomarengas.fi deep URL passed as `?dest=`
   * (the Worker forwards it into Adtraction's url= param). Programme term:
   * the Lomarengas NAME must be visible at the placement — pass a label.
   */
  | 'lomarengas'
  /**
   * GetYourGuide. `destination` is a GYG PATH, always one of three shapes:
   *   product   `<location-lNNN>/<slug-tNNNNN>`  → a "Varaa" / "Etsi ja varaa" button
   *   category  `<location-lNNN>/<name-tcNNN>`  → a browse button ("Selaa retkiä")
   *   location  `<name-lNNNN>`                  → a browse button
   * 🔴 There is no search variant any more. The old `activities-search` partner
   * sent a keyword to GYG's `/s?q=`, which stopped honouring the query on
   * 2026-08-23; the Worker has folded such words into a Lapland list (23.8.) and
   * a topic category (LV-GYG-TOPIC, 4.10.) since. That is the Worker's safety
   * net, not a link pattern: a "book" button that lands on a list breaks its
   * promise (removed 8.10.2026, every card now carries a product or browse path).
   */
  | 'activities';

export interface AffiliateCTAProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  partner: AffiliatePartner;
  /** Placement tag — a-z, 0-9, underscore. Max 50. e.g. 'hero_cta', 'card_book'. */
  sid: string;
  /**
   * For hotels: search query passed as `?ss=...`. For discovercars: pickup airport IATA.
   * For activities: GYG path appended to the Worker path — product (`…-tNNNNN`),
   * category (`…/…-tcNNN`) or location (`rovaniemi-l2653`). Never search words.
   */
  destination?: string;
  /** Extra query params (checkin, pickup_date, currency, …). Merged after sid + ss. */
  query?: Record<string, string>;
  children: ReactNode;
}

const REDIRECT_HOST = 'https://go.laplandvibes.com';

type _Lang = "en" | "fi" | "de" | "ja" | "es" | "pt-BR" | "zh-CN" | "ko" | "fr" | "it" | "nl" | "sv";
const HOTELS_LOCALE: Record<_Lang, string> = { en: "en_US", fi: "fi_FI", de: "de_DE", ja: "ja_JP", es: "es_ES", "pt-BR": "pt_BR", "zh-CN": "zh_CN", ko: "ko_KR", fr: "fr_FR", it: "it_IT", nl: "nl_NL", sv: "sv_SE" };
/**
 * Worker `?language=` codes (same table as shared/gyg/picks.ts). The Worker's
 * handleGyg turns the code into GetYourGuide's `<lang>-<country>/` PATH prefix
 * — the only localisation GYG honours. 🔴 A raw `?language=xx` appended to a
 * getyourguide.com URL does NOTHING (measured in a real browser 2026-08-02),
 * so never "simplify" back to passing it to GYG directly. `en` is GYG's
 * default and needs no param; `de` needs a code here even though the old raw
 * links didn't send one — they used the getyourguide.de domain instead.
 */
const GYG_WORKER_LANG: Record<_Lang, string | undefined> = {
  en: undefined, fi: "fi", de: "de", ja: "ja", es: "es", "pt-BR": "pt-br",
  "zh-CN": "zh", ko: "ko", fr: "fr", it: "it", nl: "nl", sv: "sv",
};

/**
 * Sid-spesifikaatio on a-z, 0-9 ja alaviiva — mutta kuusi kutsukohtaa
 * interpoloi slugin raakana (`bookcta_hotels_pyha-luosto`,
 * `hero_cat_northern-lights_book`), joten normalisointi kuuluu TÄNNE eikä
 * jokaiseen kutsukohtaan (auditti 2026-08-03). NFKD purkaa tarkkeet
 * (ä → a) ennen suodatusta, ettei ei-ASCII-id tuota alaviivasotkua.
 */
function cleanSid(sid: string): string {
  return sid
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '_');
}

export function buildAffiliateHref({
  partner,
  sid: rawSid,
  destination,
  query,
  lang = "en",
}: Pick<AffiliateCTAProps, 'partner' | 'sid' | 'destination' | 'query'> & { lang?: _Lang }): string {
  const sid = cleanSid(rawSid);
  if (partner === 'activities') {
    // Reitittää Workerin kautta 2026-08-03 alkaen. Tämän korvaama suora
    // GYG-linkitys oli toukokuun 2026 kiertotapa (/go/activities/<slug>
    // romahti silloin GYG:n etusivulle). Suora linkitys menettäisi
    // D1-klikkilokin ja veisi partner_id:n bundleen.
    //
    // 🔴 8.10.2026: hakusanoja (?q=) ei enää rakenneta. GYG:n `/s?q=` lakkasi
    // suodattamasta 23.8.2026 (Worker LV-GYG-SEARCH-DEAD), joten sijaintislugin ja
    // hakusanan yhdistelmä, jonka tämä haara ennen kokosi, avasi yleislistan.
    // `destination` on aina tuote-, kategoria- tai sijaintipolku (ks. AffiliatePartner).
    const params = new URLSearchParams({ sid });
    const gygLang = GYG_WORKER_LANG[lang];
    if (gygLang) params.set('language', gygLang);
    const dest = (destination ?? '').replace(/^\/+|\/+$/g, '');
    let path = dest;
    // 🔴🔴 Tuotelinkki ilman slugia: `-t<id>/`. GYG kaantaa tuotepolun molemmat
    // osat, ja englanninkielinen slugi ohjaa kaannetylla kielella HAKUSIVULLE
    // (mitattu 20.9.2026 kuningasrapusafarista: `/s?…&et=1158887&lc=97740`).
    // Vika ei nay englanniksi testattaessa — siksi se eli sivustolla nain kauan.
    // Kategoria- ja sijaintisivut (`-tcNNN`, `-lNNN`) jaavat ennalleen; Worker
    // hoitaa niiden kieliprefiksin `language`-parametrista.
    const tid = dest.match(/-t(\d+)$/);
    if (tid) {
      // 🔴 Kieliprefiksi rakennetaan itse: Worker ei lisaa sita id-polkuun
      // (mitattu 20.9.2026). Prefiksillinen polku menee lapi sellaisenaan ja
      // GYG avaa oikean kieliversion tuotesivusta.
      const prefix = GYG_LOCALE_PREFIX[lang];
      path = prefix ? `${prefix}/-t${tid[1]}/` : `-t${tid[1]}/`;
      if (prefix) params.delete('language');
    }
    // Muut lisäparametrit kulkevat Workerille sellaisenaan.
    if (query) for (const [k, v] of Object.entries(query)) if (v) params.set(k, v);
    return `${REDIRECT_HOST}/go/activities${path ? `/${path}` : ''}?${params.toString()}`;
  }
  if (partner === 'discovercars') {
    return discoverCarsUrl(destination || query?.pickup_location || 'RVN', lang, sid);
  }
  const params = new URLSearchParams({ sid, ...(query || {}) });
  if (destination) {
    // Lomarengas deep-links by URL, not by search text — ss would be dropped.
    if (partner === 'lomarengas') params.set('dest', destination);
    else params.set('ss', anchorHotelsSs(partner, destination));
  }
  if (partner === "hotels" || partner === "hotels-seasonal" || partner === "hotels-budget") {
    params.set("locale", HOTELS_LOCALE[lang]);
  }
  return `${REDIRECT_HOST}/go/${partner}?${params.toString()}`;
}

// ─── Car rental: DiscoverCars ───────────────────────────────────────────
// Vesa 29.11.2026: every car button on the site goes to DiscoverCars;
// EconomyBookings (/go/cars) stays only on social posts. The Worker reads only
// pickup_location (IATA) or dest. Dates, a return place or lang= in the address
// would be dropped, so none are sent and no copy may promise pre-filled dates.
// Without an airport the reader would land on the DiscoverCars front page, so
// every link carries one. Non-English readers also get `dest` = the airport
// page in their own language (the Worker lets dest win and keeps the tracked
// Travelpayouts link); English has no prefix on discovercars.com.
// Same table as laplandvibes-app-new/src/data/carRentalCompare.ts.

/** Airport codes the Worker's DiscoverCars route serves → discovercars.com city slug. */
const DISCOVERCARS_CITY: Record<string, string> = {
  RVN: 'rovaniemi', KTT: 'kittila', IVL: 'ivalo', KEM: 'kemi', KAO: 'kuusamo',
  HEL: 'helsinki', OUL: 'oulu', TMP: 'tampere', TKU: 'turku', KUO: 'kuopio',
  VAA: 'vaasa', KOK: 'kokkola', POR: 'pori',
};

/** discovercars.com language prefixes (Swedish is /se/, Brazilian Portuguese /br/). */
const DISCOVERCARS_PREFIX: Partial<Record<_Lang, string>> = {
  fi: 'fi', sv: 'se', de: 'de', fr: 'fr', es: 'es', it: 'it', nl: 'nl',
  ja: 'ja', ko: 'ko', 'zh-CN': 'zh', 'pt-BR': 'br',
};

export function discoverCarsUrl(iata: string, lang: _Lang, sid: string): string {
  // Enontekiö has no DiscoverCars page; the Worker sends ENF to Kittilä too.
  let code = iata.toUpperCase();
  if (code === 'ENF') code = 'KTT';
  if (!DISCOVERCARS_CITY[code]) code = 'RVN';
  const base = `${REDIRECT_HOST}/go/discovercars?sid=${encodeURIComponent(cleanSid(sid))}&pickup_location=${code}`;
  const prefix = DISCOVERCARS_PREFIX[lang];
  if (!prefix) return base;
  const dest = `https://www.discovercars.com/${prefix}/finland/${DISCOVERCARS_CITY[code]}/${code.toLowerCase()}`;
  return `${base}&dest=${encodeURIComponent(dest)}`;
}

export default function AffiliateCTA({
  partner,
  sid,
  destination,
  query,
  children,
  ...rest
}: AffiliateCTAProps) {
  const lang = useLang();
  return (
    <a
      {...rest}
      href={buildAffiliateHref({ partner, sid, destination, query, lang })}
      target="_blank"
      rel="sponsored nofollow noopener"
    >
      {children}
    </a>
  );
}

/**
 * Anchor any lodging search to Finnish Lapland. A bare "Lapland"/"Levi"/etc.
 * makes the lodging partner geocode to *Lapland, Indiana, USA* — a real
 * revenue/trust bug (Vesa 2026-07-08). Still applies after the 2026-07 CJ exit:
 * the Worker now resolves /go/hotels to Sembo (fi) and Trip.com (other
 * locales), and both geocode from this same query string.
 * Force ", Finland" onto every lodging query that does
 * not already name the country; leave cars/activities queries untouched.
 * Callers cannot re-introduce the bug.
 */
function anchorHotelsSs(partner: string, destination: string): string {
  const isHotels = partner === "hotels" || partner === "hotels-seasonal" || partner === "hotels-budget";
  if (!isHotels) return destination;
  return /finland|suomi/i.test(destination) ? destination : `${destination.replace(/[\s,]+$/, "")}, Finland`;
}
