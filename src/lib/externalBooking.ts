/**
 * [LV-ULKOINEN-VARAUS] The booking page of an activity booked in the company's own booking system (7.12.2026).
 *
 * A company that sells in its own booking system (Bókun first, FareHarbor 9.12.2026) makes LaplandVibes a sales channel there and gives its embed
 * code to the entrepreneur portal (yrittaja.laplandvibes.com). This site's page `/varaa/<id>` (and `/<lang>/varaa/<id>`)
 * embeds that booking engine, so the traveller books and pays here, on a LaplandVibes site, and is never sent to the
 * company's own pages (the owner 7.12.2026: "en halua että ohjataan heidän sivuilleen"). The app's and the hub's "Varaa"
 * button opens this page (lv-ops shared/varaus externalBookingUrl). The company is the seller and its system's checkout
 * takes the payment; LaplandVibes takes no booking and no money.
 *
 * Why here and not in the portal or the app: Bókun's cart and checkout open only with its loader script on the host page
 * (test of 5.12.2026: in a plain frame "Go to cart" does nothing), and a script on a page's own address could make requests
 * in a signed-in user's name. This site has no sign-in.
 *
 * Plain functions without imports, so `node --test scripts/external-booking.test.mjs` reads this file as it is.
 */

/** The portal that publishes the activity (`VITE_PORTAL_ORIGIN` only for a local test, where it is the test server). */
export const PORTAL_ORIGIN: string =
  ((import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_PORTAL_ORIGIN || "https://yrittaja.laplandvibes.com").replace(/\/+$/, "");

/** The site's languages and the portal's codes for them (the portal stores translations by these). */
export const PORTAL_LANG: Record<string, string> = {
  en: "en", fi: "fi", de: "de", ja: "ja", es: "es", "pt-BR": "pt", "zh-CN": "zh", ko: "ko", fr: "fr", it: "it", nl: "nl", sv: "sv",
};

/** The path of the booking page in any language: `/varaa/<id>` or `/<prefix>/varaa/<id>`. */
const BOOKING_PATH = /^\/(?:(?:fi|de|ja|es|br|cn|kr|fr|it|nl|sv)\/)?varaa(?:\/([^/]+))?\/?$/;

export const isBookingPath = (pathname: string): boolean => BOOKING_PATH.test(pathname);

export interface BookingEntry {
  src: "app" | "hub" | "own" | "link";
  site: string | null;
  sid: string | null;
}

/** Where the page was opened from (the app, the hub, a company's link), each part checked; what does not pass is dropped. */
export function entryOf(search: string): BookingEntry {
  const q = new URLSearchParams(search);
  const src = q.get("src") ?? "";
  const site = q.get("site") ?? "";
  const sid = q.get("sid") ?? "";
  return {
    src: src === "app" || src === "hub" || src === "own" ? src : "link",
    site: /^[a-z0-9]([a-z0-9.-]{0,78}[a-z0-9])?$/i.test(site) ? site.toLowerCase() : null,
    sid: /^[a-z0-9_]{1,60}$/.test(sid) ? sid : null,
  };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * FareHarbor's calendar of one item with LaplandVibes as the affiliate (`asn`), exactly as the portal builds it
 * (functions/_shared/externalBooking.ts fareharborUrl): the company's shortname, the item, the affiliate and, when the
 * company chose them for the affiliate, its booking flow and price sheet, in that order.
 */
const FAREHARBOR_WIDGET =
  /^https:\/\/fareharbor\.com\/embeds\/book\/[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?\/items\/[0-9]{1,12}\/calendar\/\?asn=([a-z0-9][a-z0-9_-]{2,62}[a-z0-9])(?:&flow=[0-9]{1,12})?(?:&sheet=[0-9]{1,12})?$/;

export interface ExternalBooking {
  id: string;
  title: string;
  summary: string | null;
  durationMinutes: number | null;
  meetingPlace: string | null;
  /** The company's pictures in its order, the cover first; only from the portal's own /media path. */
  images: string[];
  /** What is done on the tour, in paragraphs, and what the price includes, one thing to an item. Empty when not given. */
  description: string[];
  included: string[];
  /** The kind and the place of the tour, the guiding languages and the lowest age, as the portal gives them. */
  category: string | null;
  dest: string | null;
  languages: string[];
  minAge: number | null;
  /** The language of the texts above (the reader's, else English, else the company's own). */
  textLang: string;
  /** The company's price list as it wrote it (label and whole cents); `each` is one traveller's share when the row is a sum for several. */
  prices: PriceRow[];
  /** The lowest price on the page's card, see fromPrice. */
  from: FromPrice | null;
  /** Hours before the start up to which cancelling is free, only when the company's own rule begins by saying so. */
  freeCancelHours: number | null;
  /** The company's own words about payment and cancellation, shown before the calendar is opened. */
  paymentNote: string | null;
  cancellation: string | null;
  /** The language of the price labels (the company's own). */
  priceLang: string;
  company: { name: string; businessId: string | null };
  /**
   * The system, its name for the texts ("Bókun", "FareHarbor"), LaplandVibes' sales channel in it (Bókun: the channel's UUID,
   * FareHarbor: the affiliate's shortname) and the activity's widget address.
   */
  system: "bokun" | "fareharbor";
  systemName: string;
  channel: string;
  widget: string;
}

const text = (v: unknown, max: number): string | null => (typeof v === "string" && v.trim() !== "" ? v.trim().slice(0, max) : null);

export interface PriceRow {
  label: string;
  cents: number;
  /** One traveller's share of a row that is a sum for several ("Tuplakelkka kahdelle yhteensä", 360 € → 180 €). */
  each: number | null;
  /** One price for adults and children alike (samePriceForAll). */
  forAll: boolean;
}
/** `per`: the price is one traveller's, the whole group's, or not known which (then it is shown as it is, without "per person"). */
export interface FromPrice {
  cents: number;
  per: "person" | "group" | null;
}

const COUNT_WORDS: Record<string, number> = {
  yhdelle: 1, kahdelle: 2, kolmelle: 3, "neljälle": 4, viidelle: 5, kuudelle: 6,
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6,
};
const COUNT_FI = /(?:^|[^\p{L}])(yhdelle|kahdelle|kolmelle|neljälle|viidelle|kuudelle)(?![\p{L}])/iu;
const COUNT_EN = /(?:^|[^\p{L}])(one|two|three|four|five|six)\s+(?:riders?|people|persons?|adults?|guests?|travell?ers?)(?![\p{L}])/iu;
const COUNT_NUM = /(?:^|[^\p{L}\d])(\d{1,2})\s*(?:henkilölle|hengelle|hlölle|people|persons|adults|riders|guests)(?![\p{L}])/iu;
const SUM_WORD = /(?:^|[^\p{L}])(?:yhteensä|yht\.|in total|total|altogether)(?![\p{L}])/iu;
const EACH_WORD = /(?:\/\s*(?:hlö|henkilö|person|pers)|per\s+(?:person|hlö|henkilö)|(?:^|[^\p{L}])each(?![\p{L}]))/iu;
const GROUP_WORD = /(?:^|[^\p{L}])(?:ryhm\p{L}*|perhe\p{L}*|group|family|private|yksityis\p{L}*)(?![\p{L}])/iu;

/**
 * How many travellers a price row pays for, read from the company's own label: 1, a number, or null when the label does not
 * say it surely. A sum is divided only when the label has both the number and a word that says it is the sum ("kahdelle
 * yhteensä", "two riders, total"); "kahdelle" alone may be either, so that price is shown as it is.
 */
export function travellersOf(label: string): number | null {
  if (EACH_WORD.test(label)) return 1;
  const word = COUNT_FI.exec(label) ?? COUNT_EN.exec(label);
  const num = COUNT_NUM.exec(label);
  const count = word ? COUNT_WORDS[word[1].toLowerCase()] : num ? Number(num[1]) : null;
  const sum = SUM_WORD.test(label);
  if (count === 1) return 1;
  if (count !== null && count > 1) return sum ? count : null;
  return sum || GROUP_WORD.test(label) ? null : 1;
}

/** A child's or a young person's price row, by its words or an age range that stays under 18 (the app's rule, lib/showcase.ts). */
const YOUNG_WORD =
  /(?:^|[^\p{L}])(?:(?:pikku)?laps\p{L}*|lasten|lasta|nuor\p{L}*|juniori\p{L}*|vauva\p{L}*|taaper\p{L}*|child\p{L}*|kids?|infants?|toddlers?|baby|babies|youths?|teen\p{L}*|juniors?)(?![\p{L}])/iu;
const YOUNG_AGE = /\d{1,2}\s*\p{Pd}\s*(\d{1,2})\s*(?:-?\s*v(?:uot\p{L}*)?\.?|years?|yrs?)(?![\p{L}])/iu;
const isYoung = (label: string): boolean => {
  const age = YOUNG_AGE.exec(label);
  return YOUNG_WORD.test(label) || (!!age && Number(age[1]) < 18);
};
/** Whom a row is for: the company's own choice in the portal (`who`, 31.12.2026) before the words of its label. */
const YOUNG_WHO = ["infant", "child", "youth"];
const forYoung = (r: { label: string; who?: string }): boolean => (r.who ? YOUNG_WHO.includes(r.who) : isYoung(r.label));

/**
 * True when one price covers adults and children: the row is for one traveller, its age limit is under 18 ("8+") and the company
 * has no separate price row for children. Checked against the company's live calendar 18.12.2026.
 */
export function samePriceForAll(label: string, rows: readonly { label: string; who?: string }[]): boolean {
  const limit = /(\d{1,2})\s*\+/.exec(label);
  return !!limit && Number(limit[1]) < 18 && travellersOf(label) === 1 && !rows.some(forYoung);
}

/**
 * The lowest price an adult pays. `rows` carry the company's own labels, never the translated ones. A row the company picked as
 * a senior's or a student's is a reduced price and counts only when there is no adult's (the portal's rule).
 */
export function fromPrice(rows: readonly { label: string; cents: number; who?: string }[], pricing: unknown): FromPrice | null {
  const grown = rows.filter((r) => !forYoung(r));
  const adults = grown.filter((r) => r.who !== "senior" && r.who !== "student");
  const use = (adults.length > 0 ? adults : grown.length > 0 ? grown : rows).filter((r) => r.cents > 0);
  if (use.length === 0) return null;
  const least = (list: number[]) => Math.min(...list);
  if (pricing === "group") return { cents: least(use.map((r) => r.cents)), per: "group" };
  const shares = use.flatMap((r) => {
    const n = travellersOf(r.label);
    return n === null ? [] : [Math.ceil(r.cents / n)];
  });
  return shares.length > 0 ? { cents: least(shares), per: "person" } : { cents: least(use.map((r) => r.cents)), per: null };
}

/** `other`: no age group, such as a family's or a sled's price. */
const WHO = ["person", "adult", "senior", "student", "other", ...YOUNG_WHO];
/** The price rows that are whole: a label and a sum in cents, and whom it is for when the company picked it. */
export const pricesOf = (v: unknown): { label: string; cents: number; who?: string }[] =>
  (Array.isArray(v) ? v : []).flatMap((x) => {
    const r = x as { label?: unknown; cents?: unknown; who?: unknown } | null;
    const who = WHO.find((w) => w === r?.who);
    const label = text(r?.label, 60);
    return label && typeof r?.cents === "number" && Number.isInteger(r.cents) && r.cents >= 0 ? [{ label, cents: r.cents, ...(who ? { who } : {}) }] : [];
  }).slice(0, 8);

/** A child's price and the ages it covers ("4–11") as the company's own label says them; null when the label has no ages. */
export interface ChildPrice { cents: number; ages: string | null }
/** The card's second price: the company's row for a child, else its first young person's row. An infant's and a free row are not shown. */
export function childPrice(rows: readonly { label: string; cents: number; who?: string }[]): ChildPrice | null {
  const young = rows.filter((r) => forYoung(r) && r.who !== "infant" && r.cents > 0 && travellersOf(r.label) === 1);
  const row = young.find((r) => r.who === "child") ?? young[0];
  if (!row) return null;
  const ages = /(\d{1,2})\s*\p{Pd}\s*(\d{1,2})/u.exec(row.label);
  return { cents: row.cents, ages: ages ? `${ages[1]}–${ages[2]}` : null };
}

/** "Opastus, varustus (haalari, kintaat) ja kuvat." → its items: a comma inside brackets does not cut, nor does the end stop stay. */
export function includedItems(value: string | null): string[] {
  if (!value) return [];
  const out: string[] = [];
  let depth = 0;
  let item = "";
  for (const ch of value.replace(/\s+/g, " ").replace(/[.。]\s*$/, "")) {
    if (ch === "(" || ch === "（") depth += 1;
    if (ch === ")" || ch === "）") depth = Math.max(0, depth - 1);
    if (depth === 0 && (ch === "," || ch === "、" || ch === "，" || ch === ";")) {
      out.push(item);
      item = "";
    } else item += ch;
  }
  out.push(item);
  return out.map((x) => x.trim()).filter(Boolean).map((x) => x.charAt(0).toLocaleUpperCase() + x.slice(1));
}

/** The free-cancellation hours, only when the company's own rule begins with exactly that promise. */
export function freeCancelHoursOf(value: string | null): number | null {
  const m = value && /^(?:Maksuton peruutus(?: (?:vähintään|viimeistään))? (\d{1,3}) tuntia ennen|Free cancellation (?:up to |at least )?(\d{1,3}) hours before)(?![\p{L}])/iu.exec(value);
  const n = m ? Number(m[1] ?? m[2]) : 0;
  return n > 0 ? n : null;
}

/** "205 €", "€205", in the reader's language; cents only when there are some. */
export const euroText = (cents: number, locale: string): string =>
  new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);

/**
 * The portal's answer (GET <portal>/api/public/booking/<id>) as this page uses it, or null when it is not an activity booked
 * in the company's own system or does not pass. The widget must be the calendar of one item on the same channel, on Bókun's
 * own address: this page loads Bókun's script for it, so nothing else is taken from the answer as it is.
 */
export function parseBooking(raw: unknown, siteLang: string, portal: string = PORTAL_ORIGIN): ExternalBooking | null {
  const r = raw as { product?: Record<string, unknown>; texts?: Record<string, Record<string, unknown>>; company?: Record<string, unknown> } | null;
  const p = r?.product;
  if (!p || p.booking !== "external" || typeof p.id !== "string") return null;
  const x = p.external as { system?: unknown; name?: unknown; channel?: unknown; widget?: unknown } | null | undefined;
  if (!x || typeof x.channel !== "string") return null;
  const widget = typeof x.widget === "string" ? x.widget : "";
  let system: ExternalBooking["system"];
  if (x.system === "bokun") {
    if (!UUID.test(x.channel)) return null;
    const expected = new RegExp(`^https://widgets\\.bokun\\.io/online-sales/${x.channel}/experience-calendar/[0-9]{1,12}$`);
    if (!expected.test(widget)) return null;
    system = "bokun";
  } else if (x.system === "fareharbor") {
    // The calendar of one item with the affiliate the portal stored, and nothing else in the address.
    const m = FAREHARBOR_WIDGET.exec(widget);
    if (!m || m[1] !== x.channel) return null;
    system = "fareharbor";
  } else return null;
  const company = text(r?.company?.name, 120);
  if (!company) return null;
  const businessId = text(r?.company?.businessId, 20);
  // The company's checked translation in the reader's language, else the English one, else the company's own text. What a
  // translation lacks comes from the English one: a German name never stands above a Finnish description.
  const own = PORTAL_LANG[siteLang] ?? "en";
  const en = p.lang === "en" || own === p.lang ? undefined : r?.texts?.en;
  const trLang = own === p.lang ? null : text(r?.texts?.[own]?.title, 200) ? own : text(en?.title, 200) ? "en" : null;
  const tr = trLang ? r?.texts?.[trLang] : undefined;
  const field = (key: string, trKey: string, max: number): string | null => text(tr?.[trKey], max) ?? text(en?.[trKey], max) ?? text(p[key], max);
  const images = Array.isArray(p.images) ? p.images : [];
  const pictures = images.filter((u): u is string => typeof u === "string" && u.startsWith(`${portal}/media/`)).slice(0, 8);
  const minutes = typeof p.durationMinutes === "number" && Number.isInteger(p.durationMinutes) && p.durationMinutes > 0 ? p.durationMinutes : null;
  // The price rows' names in the reader's language, one to a line in the rows' order; only when every row has its name.
  const rows = pricesOf(p.prices);
  const labelsOf = (v: unknown) => (text(v, 1000) ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const trLabels = labelsOf(tr?.price_labels);
  const trNamed = trLabels.length === rows.length;
  const labels = trNamed ? trLabels : labelsOf(en?.price_labels);
  const named = rows.length > 0 && labels.length === rows.length;
  const title = field("title", "title", 200);
  if (!title) return null;
  const cancellation = field("cancellation", "cancellation", 600);
  const shareOf = (row: { label: string; cents: number }): number | null => {
    const n = travellersOf(row.label);
    return n !== null && n > 1 ? Math.ceil(row.cents / n) : null;
  };
  return {
    id: p.id,
    title,
    summary: field("summary", "summary", 600),
    durationMinutes: minutes,
    meetingPlace: field("meetingPlace", "meeting_place", 200),
    images: pictures,
    description: (field("description", "description", 8000) ?? "").split(/\n{1,}/).map((x) => x.trim()).filter(Boolean),
    included: includedItems(field("included", "included", 1200)),
    category: text(p.category, 40),
    dest: text(p.dest, 60),
    languages: (Array.isArray(p.languages) ? p.languages : []).filter((l): l is string => typeof l === "string" && /^[a-z]{2}$/.test(l)).slice(0, 12),
    minAge: typeof p.minAge === "number" && Number.isInteger(p.minAge) && p.minAge > 0 && p.minAge < 100 ? p.minAge : null,
    textLang: text(tr?.title, 200) ? (trLang as string) : p.lang === "en" ? "en" : "fi",
    prices: rows.map((r, i) => ({ label: named ? labels[i] : r.label, cents: r.cents, each: p.pricing === "group" ? null : shareOf(r), forAll: p.pricing !== "group" && samePriceForAll(r.label, rows) })),
    from: fromPrice(rows, p.pricing),
    freeCancelHours: freeCancelHoursOf(text(p.cancellation, 600)) ?? freeCancelHoursOf(cancellation),
    paymentNote: field("paymentNote", "payment_note", 300),
    cancellation,
    priceLang: named ? (trNamed ? (trLang as string) : "en") : p.lang === "fi" ? "fi" : "en",
    company: { name: company, businessId },
    system,
    systemName: text(x.name, 40) ?? (system === "bokun" ? "Bókun" : "FareHarbor"),
    channel: x.channel,
    widget,
  };
}

/** Bókun's loader for the channel: the one script the page loads from Bókun, built here, never taken from the answer. */
export const bokunLoaderUrl = (channel: string): string =>
  `https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=${encodeURIComponent(channel)}`;

/**
 * FareHarbor's language codes for the site's languages. Tried in a browser 9.12.2026: the frame tells the page the language
 * it uses (postMessage `fareharbor.storeLanguage`); it kept each of these and fell back to the company's own for an unknown code.
 */
const FAREHARBOR_LANG: Record<string, string> = {
  en: "en", fi: "fi", de: "de", ja: "ja", es: "es", "pt-BR": "pt-br", "zh-CN": "zh-hans", ko: "ko", fr: "fr", it: "it", nl: "nl", sv: "sv",
};

/**
 * The address of FareHarbor's frame on this page: the portal's widget address (the affiliate first, so nothing added here
 * can replace it), the booking's online reference (`ref`, how the company's Dashboard names the source), the entry as the
 * affiliate booking's reference (`asn-ref`: FareHarbor's report shows it for each booking, so LaplandVibes sees which of its
 * pages a booking came from) and the page's language. No script of FareHarbor's runs on this page.
 */
export function fareharborFrameUrl(widget: string, siteLang: string, entry: BookingEntry): string {
  const ref = [entry.src, entry.site, entry.sid].filter(Boolean).join(".").replace(/[^a-z0-9._-]/gi, "").slice(0, 60) || "link";
  const language = FAREHARBOR_LANG[siteLang];
  return `${widget}&ref=LaplandVibes&asn-ref=${ref}${language ? `&language=${language}` : ""}`;
}

/**
 * FareHarbor's own booking page of the same item for a tab of its own, offered when the calendar cannot run inside the frame.
 * Measured 10.12.2026: with Chrome's setting "block third-party cookies" the calendar's app stops at its first read of
 * localStorage and the frame stays empty; in a tab of its own FareHarbor is the first party and the same address works.
 * It is the frame's address (fareharborFrameUrl), so the affiliate, the references and the language are the same and the
 * booking is credited to LaplandVibes the same way. Null unless the widget is the portal's calendar address of one item
 * with an affiliate: nothing is linked from an address that was not checked.
 */
export function fareharborTabUrl(widget: string, siteLang: string, entry: BookingEntry): string | null {
  return FAREHARBOR_WIDGET.test(widget) ? fareharborFrameUrl(widget, siteLang, entry) : null;
}

/** A message of FareHarbor's frame (`{"type":"fareharbor.…"}`, as text or as an object), or null: only its own origin is heard. */
function fareharborMessage(origin: string, data: unknown): { type: string; embedId?: unknown } | null {
  if (origin !== "https://fareharbor.com") return null;
  let m: unknown = data;
  if (typeof data === "string") {
    try {
      m = JSON.parse(data);
    } catch {
      return null;
    }
  }
  if (typeof m !== "object" || m === null) return null;
  const type = (m as { type?: unknown }).type;
  return typeof type === "string" && type.startsWith("fareharbor.") ? (m as { type: string; embedId?: unknown }) : null;
}

/**
 * FareHarbor's frame says its document arrived (postMessage `{ "type": "fareharbor.ready" }`). The frame's first script sends
 * it before the calendar's own app starts, so it comes also when the app then fails (10.12.2026, third-party cookies blocked:
 * this message and nothing after it, and an empty frame). It does not say that the calendar opened: fareharborCalendarReady does.
 */
export function fareharborReady(origin: string, data: unknown): boolean {
  return fareharborMessage(origin, data)?.type === "fareharbor.ready";
}

/**
 * The calendar itself runs: a message that only FareHarbor's started app sends. Measured on this page 10.12.2026: the app
 * sends `{"type":"fareharbor.ready","embedId":""}` and then `fareharbor.storeLanguage` and `fareharbor.analytics.ready`, each
 * with an `embedId`, within a second of the frame's first, bare `{ "type": "fareharbor.ready" }`. With third-party cookies
 * blocked the bare one is the only message. So: any message of the frame other than the bare ready.
 */
export function fareharborCalendarReady(origin: string, data: unknown): boolean {
  const m = fareharborMessage(origin, data);
  return m !== null && (m.type !== "fareharbor.ready" || typeof m.embedId === "string");
}

/** The portal's count of openings (functions/api/public/external/[id].ts): a POST without a body or headers of its own. */
export function openingUrl(id: string, entry: BookingEntry, siteLang: string, portal: string = PORTAL_ORIGIN): string {
  const q = new URLSearchParams({ src: entry.src });
  if (entry.site) q.set("site", entry.site);
  if (entry.sid) q.set("sid", entry.sid);
  q.set("lang", PORTAL_LANG[siteLang] ?? "en");
  return `${portal}/api/public/external/${encodeURIComponent(id)}?${q.toString()}`;
}

/** "4 tuntia", "2,5 tuntia", "1 tunti 20 minuuttia" in the reader's language: whole words, half an hour as a decimal. */
export function durationText(minutes: number, locale: string): string {
  const unit = (value: number, u: "hour" | "minute") => new Intl.NumberFormat(locale, { style: "unit", unit: u, unitDisplay: "long" }).format(value);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return unit(m, "minute");
  if (m === 30) return unit(h + 0.5, "hour");
  return m === 0 ? unit(h, "hour") : `${unit(h, "hour")} ${unit(m, "minute")}`;
}

/**
 * Bókun's frames tell the host page their own GA4 shop events (postMessage `{"messageType":"GaEvent","args":["event",<name>,…]}`,
 * seen in a browser 7.12.2026: view_item when a time is chosen, add_to_cart, begin_checkout). The page counts them as the
 * funnel's steps in Umami, by name only: the item, the price and the cart that come with them are never read further.
 * `purchase` is Bókun's GA4 name for a finished booking; it was not seen in the test (no booking was made).
 */
const BOKUN_STEPS: Record<string, string> = {
  view_item: 'item',
  add_to_cart: 'cart',
  begin_checkout: 'checkout',
  add_payment_info: 'payment',
  purchase: 'purchase',
};

export function bokunFunnelStep(origin: string, data: unknown): string | null {
  if (origin !== 'https://widgets.bokun.io' || typeof data !== 'string' || !data.includes('GaEvent')) return null;
  try {
    const m = JSON.parse(data) as { messageType?: unknown; args?: unknown };
    if (m.messageType !== 'GaEvent' || !Array.isArray(m.args) || m.args[0] !== 'event' || typeof m.args[1] !== 'string') return null;
    return Object.prototype.hasOwnProperty.call(BOKUN_STEPS, m.args[1]) ? BOKUN_STEPS[m.args[1]] : null;
  } catch {
    return null;
  }
}

// ── A trip booked in the portal's own calendar, framed on this site's booking page (components/PortaalinVaraus.tsx) ──

const PORTAL_MODES = ["request", "confirm", "instant"];
/** The portal's answer is a trip that is booked in the portal's own calendar: its name for the page's title. */
export function parsePortalBooking(raw: unknown, siteLang: string): { id: string; title: string; mode: string } | null {
  const r = raw as { product?: Record<string, unknown>; texts?: Record<string, Record<string, unknown>> } | null;
  const p = r?.product;
  if (!p || typeof p.id !== "string" || typeof p.booking !== "string" || !PORTAL_MODES.includes(p.booking)) return null;
  const title = text(r?.texts?.[PORTAL_LANG[siteLang] ?? "en"]?.title, 200) ?? text(p.title, 200);
  return title ? { id: p.id, title, mode: p.booking } : null;
}

/** The framed page's address. `src=hub` tells the portal that the page around it has its own bar and way out. */
export function portalFrameUrl(id: string, entry: BookingEntry, siteLang: string, portal: string = PORTAL_ORIGIN): string {
  const q = [`lang=${PORTAL_LANG[siteLang] ?? "en"}`, `src=${entry.src === "app" ? "app" : "hub"}`, `site=${encodeURIComponent(entry.site ?? "laplandactivities.fi")}`];
  if (entry.sid) q.push(`sid=${entry.sid}`);
  return `${portal}/varaa/${encodeURIComponent(id)}?${q.join("&")}`;
}

export type PortalMessage = { type: "height"; height: number } | { type: "close" } | { type: "done"; status: string };
/** The portal's three messages (its src/booking/frame.ts), from its own origin only. Anything else is null. */
export function portalMessage(origin: string, data: unknown, portal: string = PORTAL_ORIGIN): PortalMessage | null {
  if (origin !== portal || typeof data !== "object" || data === null) return null;
  const m = data as { type?: unknown; height?: unknown; status?: unknown };
  if (m.type === "lv-varaus:height" && typeof m.height === "number" && Number.isFinite(m.height) && m.height > 0) return { type: "height", height: m.height };
  if (m.type === "lv-varaus:close") return { type: "close" };
  if (m.type === "lv-varaus:done") return { type: "done", status: typeof m.status === "string" && /^[a-z_]{1,40}$/.test(m.status) ? m.status : "unknown" };
  return null;
}
/** A height the page accepts: never so low that the form is cut, never endless. */
export const portalHeight = (height: number): number => Math.min(12_000, Math.max(480, Math.ceil(height)));
