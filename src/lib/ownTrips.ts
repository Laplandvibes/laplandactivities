/**
 * [LV-OMAT-RETKET] The trips local companies sell through LaplandVibes, as this site lists them (17.12.2026).
 *
 * A company adds its trip in the entrepreneur portal and LaplandVibes approves it; the portal then publishes it at
 * `/api/public/activities`. The site reads that list in the visitor's browser, so an approved trip shows here without a new
 * release, and while nothing is approved not a word of this shows anywhere. Only a trip that can be booked is listed.
 * The answer is read defensively: what is malformed is left out, never shown half.
 *
 * Plain functions with one relative import, so `node --test scripts/own-trips.test.mjs` reads this file as it is.
 */
import { PORTAL_LANG, PORTAL_ORIGIN, childPrice, fromPrice, pricesOf, type ChildPrice } from "./externalBooking.ts";

export const TRIPS_URL = `${PORTAL_ORIGIN}/api/public/activities`;

export const TRIP_CATEGORIES = [
  "husky", "reindeer", "snowmobile", "aurora", "snowshoe", "skiing", "fishing", "sauna", "food", "culture", "hiking", "paddling", "other",
] as const;
export type TripCategory = (typeof TRIP_CATEGORIES)[number];

/** The portal's places that have a page of their own here. A trip elsewhere (Kilpisjärvi, Muonio…) is on the trips page. */
const PLACE_PAGE: Record<string, string> = {
  Rovaniemi: "rovaniemi", Levi: "levi", "Ylläs": "yllas", "Saariselkä": "saariselka", Inari: "inari", Ruka: "ruka", Kuusamo: "ruka",
  Posio: "posio", Tornio: "tornio", Kemi: "tornio", Keminmaa: "tornio", Ivalo: "inari", Kolari: "yllas", "Kittilä": "levi", "Pyhä": "pyha-luosto", Luosto: "pyha-luosto", "Kemijärvi": "kemijarvi",
};

/** The site's category page of a trip's kind; a kind without one (`other`) is on the trips page only. */
const CATEGORY_PAGE: Partial<Record<TripCategory, string>> = {
  husky: "animals", reindeer: "animals", snowmobile: "adventure", aurora: "northern-lights", snowshoe: "winter-sports", skiing: "winter-sports",
  fishing: "fishing", sauna: "wellness", food: "food", culture: "culture", hiking: "summer", paddling: "summer",
};

export interface OwnTrip {
  id: string;
  category: TripCategory;
  dest: string;
  /** In the reader's language when the portal has a checked translation, else the company's own. */
  title: string;
  summary: string | null;
  /** The language of the two above. */
  textLang: string;
  durationMinutes: number | null;
  /** The youngest who may come; null when the company has given none. */
  minAge: number | null;
  seasonFrom: number | null;
  seasonTo: number | null;
  /** The lowest price an adult pays, in cents; null when the company has given none. The booking page's own rule (fromPrice). */
  fromCents: number | null;
  /** Whose price it is; null when the company's label does not say it surely. */
  per: "person" | "group" | null;
  /** The child's own price; null when the company has given none or the price is the group's. */
  child: ChildPrice | null;
  image: string;
  company: string;
  booking: "instant" | "confirm" | "request" | "external";
}

const str = (v: unknown, max: number): string | null => (typeof v === "string" && v.trim() !== "" ? v.trim().slice(0, max) : null);
const int = (v: unknown, lo: number, hi: number): number | null => (typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi ? v : null);

/** The bookable trips of the portal's answer in the reader's language; the company and its business ID are always named by the booking page. */
export function parseTrips(body: unknown, siteLang: string, portal: string = PORTAL_ORIGIN): OwnTrip[] {
  const list = (body as { activities?: unknown } | null)?.activities;
  if (!Array.isArray(list)) return [];
  const own = PORTAL_LANG[siteLang] ?? "en";
  const out: OwnTrip[] = [];
  for (const raw of list) {
    if (!raw || typeof raw !== "object") continue;
    const r = raw as Record<string, unknown>;
    const id = typeof r.id === "string" && /^[A-Za-z0-9-]{8,64}$/.test(r.id) ? r.id : null;
    const title = str(r.title, 100);
    const dest = str(r.dest, 40);
    const category = (TRIP_CATEGORIES as readonly unknown[]).includes(r.category) ? (r.category as TripCategory) : null;
    const booking = r.booking === "instant" || r.booking === "confirm" || r.booking === "request" || r.booking === "external" ? r.booking : null;
    const c = r.company as { name?: unknown; businessId?: unknown } | null | undefined;
    const company = str(c?.name, 120);
    const image = (Array.isArray(r.images) ? r.images : []).find(
      (u): u is string => typeof u === "string" && u.startsWith(`${portal}/media/products/`) && /^[\w:/.-]+$/.test(u) && !u.includes(".."),
    );
    if (!id || !title || !dest || !category || !booking || !company || !str(c?.businessId, 20) || !image) continue;
    // The reader's language, else English, else the company's own words (the booking page's rule).
    const texts = r.texts as Record<string, Record<string, unknown>> | null | undefined;
    const en = r.lang === "en" ? undefined : texts?.en;
    const trLang = own === r.lang ? null : str(texts?.[own]?.title, 200) ? own : str(en?.title, 200) ? "en" : null;
    const tr = trLang ? texts?.[trLang] : undefined;
    const trTitle = str(tr?.title, 200);
    const rows = pricesOf(r.prices);
    const from = fromPrice(rows, r.pricing);
    out.push({
      id, category, dest,
      title: trTitle ?? title,
      summary: trTitle ? str(tr?.summary, 600) ?? str(en?.summary, 600) : str(r.summary, 300),
      textLang: trTitle ? (trLang as string) : r.lang === "en" ? "en" : "fi",
      durationMinutes: int(r.durationMinutes, 1, 10080),
      minAge: int(r.minAge, 1, 99),
      seasonFrom: int(r.seasonFrom, 1, 12),
      seasonTo: int(r.seasonTo, 1, 12),
      fromCents: from?.cents ?? null,
      per: from?.per ?? null,
      child: from?.per === "person" ? childPrice(rows) : null,
      image, company, booking,
    });
  }
  return out;
}

/** Is the month inside the trip's season? A season may run over the new year; no season is always. */
export function tripInSeason(t: Pick<OwnTrip, "seasonFrom" | "seasonTo">, month: number): boolean {
  const { seasonFrom: f, seasonTo: to } = t;
  if (f === null || to === null) return true;
  return f <= to ? month >= f && month <= to : month >= f || month <= to;
}

/** What can be done now first, otherwise the portal's order. */
export const inOrder = (trips: readonly OwnTrip[], month: number): OwnTrip[] =>
  [...trips].sort((a, b) => Number(tripInSeason(b, month)) - Number(tripInSeason(a, month)));

export const tripsOfDestination = (trips: readonly OwnTrip[], slug: string): OwnTrip[] =>
  trips.filter((t) => Object.prototype.hasOwnProperty.call(PLACE_PAGE, t.dest) && PLACE_PAGE[t.dest] === slug);
export const tripsOfCategory = (trips: readonly OwnTrip[], slug: string): OwnTrip[] => trips.filter((t) => CATEGORY_PAGE[t.category] === slug);

/**
 * Where a card's button goes. A trip sold in the company's own system opens this site's booking page (a full page load: that page has
 * a security policy of its own); any other opens the portal's booking window. `src` is `hub`, the portal's word for a LaplandVibes
 * site, and `site` says which one, so the company's report tells where the booking came from.
 */
export function tripHref(t: Pick<OwnTrip, "id" | "booking">, siteLang: string, localePath: (p: string) => string, placement: string): string {
  const query = `src=hub&site=laplandactivities.fi&sid=${encodeURIComponent(`act_${placement}`.toLowerCase().replace(/[^a-z0-9_]/g, "_").slice(0, 60))}`;
  if (t.booking === "external") return `${localePath(`/varaa/${t.id}`)}?${query}`;
  return `${PORTAL_ORIGIN}/varaa/${encodeURIComponent(t.id)}?lang=${PORTAL_LANG[siteLang] ?? "en"}&${query}`;
}
