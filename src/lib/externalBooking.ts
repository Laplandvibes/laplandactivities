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
  /** The cover picture, only from the portal's own /media path. */
  image: string | null;
  /** The company's price list as it wrote it (label and whole cents); empty when it has given none. */
  prices: { label: string; cents: number }[];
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

/** The price rows that are whole: a label and a sum in cents. */
const pricesOf = (v: unknown): { label: string; cents: number }[] =>
  (Array.isArray(v) ? v : []).flatMap((x) => {
    const r = x as { label?: unknown; cents?: unknown } | null;
    const label = text(r?.label, 60);
    return label && typeof r?.cents === "number" && Number.isInteger(r.cents) && r.cents >= 0 ? [{ label, cents: r.cents }] : [];
  }).slice(0, 8);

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
  // The company's checked translation in the reader's language, else the company's own text.
  const own = PORTAL_LANG[siteLang] ?? "en";
  const tr = own !== p.lang ? r?.texts?.[own] : undefined;
  const field = (key: string, trKey: string, max: number): string | null => text(tr?.[trKey], max) ?? text(p[key], max);
  const images = Array.isArray(p.images) ? p.images : [];
  const cover = images.find((u): u is string => typeof u === "string" && u.startsWith(`${portal}/media/`)) ?? null;
  const minutes = typeof p.durationMinutes === "number" && Number.isInteger(p.durationMinutes) && p.durationMinutes > 0 ? p.durationMinutes : null;
  // The price rows' names in the reader's language, one to a line in the rows' order; only when every row has its name.
  const rows = pricesOf(p.prices);
  const labels = (text(tr?.price_labels, 1000) ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const named = rows.length > 0 && labels.length === rows.length;
  const title = field("title", "title", 200);
  if (!title) return null;
  return {
    id: p.id,
    title,
    summary: field("summary", "summary", 600),
    durationMinutes: minutes,
    meetingPlace: field("meetingPlace", "meeting_place", 200),
    image: cover,
    prices: named ? rows.map((r, i) => ({ ...r, label: labels[i] })) : rows,
    paymentNote: field("paymentNote", "payment_note", 300),
    cancellation: field("cancellation", "cancellation", 600),
    priceLang: named ? own : p.lang === "fi" ? "fi" : "en",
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

/** "2 h 30 min" in the reader's language. */
export function durationText(minutes: number, locale: string): string {
  const unit = (value: number, u: "hour" | "minute") => new Intl.NumberFormat(locale, { style: "unit", unit: u, unitDisplay: "short" }).format(value);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return unit(m, "minute");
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

