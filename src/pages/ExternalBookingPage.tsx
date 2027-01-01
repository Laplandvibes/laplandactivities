import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, MapPin, MessageCircle, UserRound, X } from 'lucide-react';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { MAINOSMERKINTA } from '../shared/mainosmerkinta';
import { VARAA, fill } from '../locales/varaa';
import {
  PORTAL_ORIGIN, bokunFunnelStep, bokunLoaderUrl, durationText, euroText, entryOf, fareharborCalendarReady, fareharborFrameUrl, fareharborTabUrl, isBookingPath,
  openingUrl, parseBooking, parsePortalBooking,
  type ExternalBooking, type PriceRow,
} from '../lib/externalBooking';
import { TRIP_CATEGORIES, type TripCategory } from '../lib/ownTrips';
import { RETKET } from '../locales/retket';
import PortaalinVaraus from '../components/PortaalinVaraus';
import '../styles/varaus.css';

/**
 * [LV-FUNNEL] Umami events of the page, a local helper as everywhere in the network (memory _jobs/06-mittaus.md); never
 * breaks the page. `ulkovaraus_view` when a bookable activity is shown, `ulkovaraus_submit` when the traveller opens the
 * booking engine (the same names as the portal's window), then Bókun's own steps as `ulkovaraus_step` (`step`: item, cart,
 * checkout, payment; once each) and a finished booking as `ulkovaraus_success` (src/lib/externalBooking.ts bokunFunnelStep).
 * FareHarbor's frame tells the page only that its calendar runs: `ulkovaraus_step` with `step: calendar`, once. What happens
 * inside its frame after that is not seen here; the bookings are read from FareHarbor's report. When the calendar does not
 * start in the frame (a browser that blocks third-party cookies), the page offers it in a tab of its own:
 * `ulkovaraus_blocked` with `reason: frame`, once, and `ulkovaraus_step` with `step: newtab` when that button is pressed.
 * The commission is still counted from the portal's log of openings and the company's own report, never from these.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

type Load = { kind: 'loading' } | { kind: 'ready'; booking: ExternalBooking } | { kind: 'portal'; id: string; title: string; mode: string } | { kind: 'missing' } | { kind: 'error' };

/** Bókun's loader keeps one channel per page: a second channel needs a page of its own (its own words: an alert). */
const activeChannel = (): string | undefined =>
  (window as unknown as { __BokunWidgetsLoader?: { bookingChannelUUID?: string } }).__BokunWidgetsLoader?.bookingChannelUUID;

/**
 * The document was loaded on a booking page: only that page's Content-Security-Policy (public/_headers, /varaa/*) lets
 * Bókun's script run. A page reached inside the app without a load of its own is loaded again before the script.
 */
function loadedOnBookingPage(): boolean {
  const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
  try {
    return isBookingPath(new URL(nav?.name ?? window.location.href).pathname);
  } catch {
    return false;
  }
}

/** How long the page waits for Bókun's frame before it says the calendar did not open. */
const OPEN_TIMEOUT_MS = 20_000;
/**
 * FareHarbor's frame gets longer: in the test of 9.12.2026 on a loaded machine its "ready" came 28 seconds after the click,
 * and the page says "loading" meanwhile. A calendar that opens after the wait takes the message away again.
 */
const FAREHARBOR_OPEN_TIMEOUT_MS = 45_000;
/**
 * The shorter wait, from the frame's `load`. The calendar's own app says that it runs within a second of the frame's
 * document (measured 10.12.2026: 0.3 s after it, before `load`). When it has said nothing this long after `load`, it did
 * not start: with third-party cookies blocked in the browser the frame loads and stays empty.
 */
const FAREHARBOR_AFTER_LOAD_MS = 8_000;

/** A phone's company photo is at most this high. When less than PHOTO_MIN is left for it, it gives its place to the booking card. */
const PHOTO_MAX = 180;
const PHOTO_MIN = 64;
/** The price rows over the button; the rest are under it, so the button is on the first screen with any price list. */
const ROWS_OVER_BUTTON = 3;

/** How much of the window's bottom the cookie notice covers (a bar over the whole width on phones and tablets). */
function useBottomCover(on: boolean): number {
  const [cover, setCover] = useState(0);
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      let most = 0;
      for (const el of document.querySelectorAll<HTMLElement>('[data-lv-cookie-prompt]')) {
        if (el.offsetHeight > 0 && el.offsetWidth > window.innerWidth * 0.9) most = Math.max(most, el.offsetHeight);
      }
      setCover(most);
    };
    const ask = () => { if (!frame) frame = window.requestAnimationFrame(read); };
    const seen = new MutationObserver(ask);
    seen.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', ask);
    ask();
    return () => { seen.disconnect(); window.removeEventListener('resize', ask); window.cancelAnimationFrame(frame); };
  }, [on]);
  return cover;
}

/** Is the card's own button whole on the screen, under the navigation and over the cookie notice? */
function useButtonSeen(ref: RefObject<HTMLButtonElement | null>, on: boolean, cover: number): boolean {
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio > 0.98), { rootMargin: `-64px 0px -${cover}px 0px`, threshold: [0, 0.98, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, on, cover]);
  return seen;
}

/**
 * The phone's first screen: the photo gets what is left when everything down to the button has its place. When a very long name
 * or long price rows leave nothing for it, the photo goes and, if that is not enough, the third price row moves under the button.
 */
function useFirstScreen(sheet: RefObject<HTMLDivElement | null>, button: RefObject<HTMLButtonElement | null>, on: boolean): { photo: number; rows: number } {
  const [photo, setPhoto] = useState(PHOTO_MAX);
  const [rows, setRows] = useState(ROWS_OVER_BUTTON);
  useLayoutEffect(() => {
    const top = sheet.current;
    const btn = button.current;
    if (!on || !top || !btn) return;
    const read = () => {
      const wide = window.innerWidth >= 600;
      const need = btn.getBoundingClientRect().bottom - top.getBoundingClientRect().top;
      // Under 64 px of navigation: the photo's frame, the gap to the sheet, the sheet down to the button, and air under it.
      const left = window.innerHeight - 64 - (wide ? 42 : 28) - need - 12;
      setPhoto(left < PHOTO_MIN ? 0 : Math.round(Math.min(wide ? 320 : PHOTO_MAX, left)));
      if (window.innerWidth < 900 && window.innerHeight - 64 - 14 - need < 6) setRows(ROWS_OVER_BUTTON - 1);
    };
    const again = () => { setRows(ROWS_OVER_BUTTON); read(); };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(top);
    window.addEventListener('resize', again);
    return () => { ro.disconnect(); window.removeEventListener('resize', again); };
    // `rows`: moving a row does not change the sheet's height, so the observer would not see it.
  }, [sheet, button, on, rows]);
  return { photo, rows };
}

/** The title's size step: a long name gets smaller letters, not more lines. A Chinese, Japanese or Korean character counts as two. */
function lengthStep(title: string): 1 | 2 | 3 | 4 {
  const n = [...title].reduce((sum, ch) => sum + (/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(ch) ? 2 : 1), 0);
  return n <= 26 ? 1 : n <= 44 ? 2 : n <= 70 ? 3 : 4;
}

/** A price line ("alkaen {price} / henkilö") with the price in bold. */
function PriceLine({ line, price }: { line: string; price: string }) {
  const [before, after = ''] = line.split('{price}');
  return <>{before}<b>{price}</b>{after}</>;
}

function PriceList({ rows, locale, each, forAll, lang }: { rows: readonly PriceRow[]; locale: string; each: string; forAll: string; lang: string }) {
  return (
    <ul className="vr-hinnat">
      {rows.map((r) => (
        <li key={r.label} className="vr-hinta">
          <span>
            <span lang={lang}>{r.label}</span>
            {r.each !== null && <small>{fill(each, { price: euroText(r.each, locale) })}</small>}
            {r.forAll && <small>{forAll}</small>}
          </span>
          <b>{euroText(r.cents, locale)}</b>
        </li>
      ))}
    </ul>
  );
}

/** The meeting place without the town at its end when the tag above the title already says the town. */
function startPlace(b: ExternalBooking): string {
  const place = b.meetingPlace ?? '';
  return b.dest && place.endsWith(`, ${b.dest}`) ? place.slice(0, -b.dest.length - 2) : place;
}

function IncludedFrame({ title, items, lang }: { title: string; items: readonly string[]; lang: string }) {
  return (
    <section className="vr-osa">
      <h2>{title}</h2>
      <ul className="vr-sisaltyy" lang={lang}>
        {items.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </section>
  );
}

/** "suomi ja englanti" in the reader's language. */
function languageNames(codes: readonly string[], locale: string): string {
  const names = new Intl.DisplayNames([locale], { type: 'language' });
  return new Intl.ListFormat(locale, { type: 'conjunction' }).format(codes.map((c) => names.of(c) ?? c));
}

/**
 * [LV-ULKOINEN-VARAUS] /varaa/<id>: the booking page of an activity booked in the company's own booking system (7.12.2026,
 * src/lib/externalBooking.ts). The page says who sells (the company, by name and business ID) and that the company is paid,
 * and embeds the company's Bókun booking engine on LaplandVibes' sales channel: calendar, cart and checkout open here, and
 * the traveller is never sent to the company's own pages. Bókun's script loads only when the traveller opens the calendar
 * (its session cookie `bokunSessionId` is set then, cookie policy), and the opening is counted in the portal's log.
 * A company in FareHarbor (9.12.2026): the same page and the same button, but the booking engine is a frame of FareHarbor's
 * own with LaplandVibes as the affiliate (fareharborFrameUrl), added only when the traveller opens the calendar. No script
 * of FareHarbor's runs on this page. When the calendar does not start in the frame, the page says so and offers the same
 * calendar in a tab of its own (fareharborTabUrl), with the same affiliate and references.
 * Not indexed (noindex): the page is reached from the app's and the hub's "Varaa" buttons.
 */
export default function ExternalBookingPage() {
  const { id = '' } = useParams();
  const lang = useLang();
  const htmlLang = useHtmlLang();
  const to = useLocalePath();
  const { search } = useLocation();
  const t = VARAA[lang];
  const [attempt, setAttempt] = useState(0);
  // The answer of the read for this activity, language and attempt; a newer read shows "loading" until its own answer.
  const readKey = `${id}|${lang}|${attempt}`;
  const [result, setResult] = useState<{ key: string; load: Load }>({ key: '', load: { kind: 'loading' } });
  const load: Load = result.key === readKey ? result.load : { kind: 'loading' };
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  // FareHarbor's calendar said that it runs (fareharborCalendarReady): the "loading" line goes away and the waits end.
  // The frame's `load` is not that: an empty frame fires it too.
  const [frameReady, setFrameReady] = useState(false);
  const [full, setFull] = useState(false);
  const openRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  // The button that opened the calendar: the focus returns to it.
  const returnRef = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const frameReadyRef = useRef(false);
  // FareHarbor's calendar did not start within the wait: the frame is put aside and the calendar is offered in a tab of its
  // own. The frame stays on the page, so a calendar that starts late takes the offer away again.
  const [blocked, setBlocked] = useState(false);
  const blockedCounted = useRef(false);
  const afterLoadTimer = useRef<number | null>(null);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const viewed = useRef(false);
  const entry = entryOf(search);

  useEffect(() => {
    // `alive` is false once this read is replaced (another language, a retry) or the page is left: its answer is dropped.
    let alive = true;
    const key = readKey;
    const done = (next: Load) => { if (alive) setResult({ key, load: next }); };
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 10_000);
    fetch(`${PORTAL_ORIGIN}/api/public/booking/${encodeURIComponent(id)}`, { signal: ctrl.signal, credentials: 'omit' })
      .then(async (res) => {
        if (res.status === 404) return done({ kind: 'missing' });
        if (!res.ok) return done({ kind: 'error' });
        const body: unknown = await res.json();
        const booking = parseBooking(body, lang);
        const portal = booking ? null : parsePortalBooking(body, lang);
        done(booking ? { kind: 'ready', booking } : portal ? { kind: 'portal', ...portal } : { kind: 'missing' });
      })
      .catch(() => done({ kind: 'error' }))
      .finally(() => window.clearTimeout(timer));
    return () => { alive = false; window.clearTimeout(timer); ctrl.abort(); };
  }, [id, lang, readKey]);

  const booking = load.kind === 'ready' ? load.booking : null;

  useEffect(() => {
    if (!booking || viewed.current) return;
    viewed.current = true;
    track('ulkovaraus_view', { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: 'external', system: booking.system });
  }, [booking, entry.src, entry.site]);

  const openCalendar = useCallback(() => {
    if (!booking) return;
    returnRef.current = document.activeElement as HTMLElement | null;
    setFull(true);
    // Opened again after it was closed: the calendar is still there, and the opening was counted already.
    if (open) return;
    track('ulkovaraus_submit', { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: 'external', system: booking.system });
    // The portal's count of openings: no body and no headers of its own, so no preflight; its answer is not needed.
    try {
      void fetch(openingUrl(booking.id, entry, lang), { method: 'POST', keepalive: true, credentials: 'omit' }).catch(() => {});
    } catch { /* ignore */ }
    setOpen(true);
  }, [booking, entry, lang, open]);

  // The calendar opens at once over the page: the whole screen on a phone, a panel on a wider one. Closing hides it, so a
  // started booking is still there when the traveller opens it again.
  const sheet = open && full;
  const closeSheet = useCallback(() => {
    setFull(false);
    window.setTimeout(() => (returnRef.current?.isConnected ? returnRef.current : openRef.current)?.focus(), 0);
  }, []);
  useEffect(() => {
    if (!sheet) return;
    const root = document.getElementById('root');
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    if (root) root.inert = true;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeSheet(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = before;
      if (root) root.inert = false;
      window.removeEventListener('keydown', onKey);
    };
  }, [sheet, closeSheet]);

  const cover = useBottomCover(!!booking);
  const buttonSeen = useButtonSeen(openRef, !!booking, cover);
  const { photo: photoHeight, rows: rowsOver } = useFirstScreen(sheetRef, openRef, !!booking);

  // Bókun's loader after the widget's element is on the page: the loader reads the elements that are there when it runs.
  useEffect(() => {
    if (!open || !booking || booking.system !== 'bokun') return;
    const active = activeChannel();
    if ((active && active !== booking.channel) || !loadedOnBookingPage()) {
      window.location.reload();
      return;
    }
    if (!document.querySelector('script[data-lv-bokun]')) {
      const s = document.createElement('script');
      s.src = bokunLoaderUrl(booking.channel);
      s.async = true;
      s.dataset.lvBokun = booking.channel;
      s.onerror = () => setFailed(true);
      document.body.appendChild(s);
    }
    const started = Date.now();
    const timer = window.setInterval(() => {
      if (widgetRef.current?.querySelector('iframe')) window.clearInterval(timer);
      else if (Date.now() - started > OPEN_TIMEOUT_MS) {
        window.clearInterval(timer);
        setFailed(true);
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [open, booking]);

  // FareHarbor: a wait ended and the calendar has not said that it runs. Counted once.
  const showFallback = useCallback(() => {
    if (frameReadyRef.current) return;
    setBlocked(true);
    if (blockedCounted.current) return;
    blockedCounted.current = true;
    track('ulkovaraus_blocked', { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: 'external', system: 'fareharbor', reason: 'frame' });
  }, [entry.src, entry.site]);

  // The frame's document has loaded: the shorter wait starts (once).
  const onFrameLoad = useCallback(() => {
    if (frameReadyRef.current || afterLoadTimer.current !== null) return;
    afterLoadTimer.current = window.setTimeout(showFallback, FAREHARBOR_AFTER_LOAD_MS);
  }, [showFallback]);

  // FareHarbor's frame: the page waits for the calendar's own message, counts the opened calendar once and, if the message
  // does not come in time (the whole wait from the press, or the shorter one from the frame's `load`), offers the calendar
  // in a tab of its own.
  useEffect(() => {
    if (!open || !booking || booking.system !== 'fareharbor') return;
    let counted = false;
    const base = { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: 'external', system: booking.system };
    const onMessage = (e: MessageEvent) => {
      if (!fareharborCalendarReady(e.origin, e.data)) return;
      frameReadyRef.current = true;
      setFrameReady(true);
      setBlocked(false);
      if (counted) return;
      counted = true;
      track('ulkovaraus_step', { ...base, step: 'calendar' });
    };
    window.addEventListener('message', onMessage);
    const timer = window.setTimeout(showFallback, FAREHARBOR_OPEN_TIMEOUT_MS);
    return () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timer);
      if (afterLoadTimer.current !== null) {
        window.clearTimeout(afterLoadTimer.current);
        afterLoadTimer.current = null;
      }
    };
  }, [open, booking, entry.src, entry.site, showFallback]);

  // Bókun's own steps from its frames, each once per page: where in the booking a traveller stops.
  const stepsSeen = useRef(new Set<string>());
  useEffect(() => {
    if (!open || !booking || booking.system !== 'bokun') return;
    const base = { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: 'external', system: booking.system };
    const onMessage = (e: MessageEvent) => {
      const step = bokunFunnelStep(e.origin, e.data);
      if (!step || stepsSeen.current.has(step)) return;
      stepsSeen.current.add(step);
      if (step === 'purchase') track('ulkovaraus_success', base);
      else track('ulkovaraus_step', { ...base, step });
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [open, booking, entry.src, entry.site]);

  const cookieHref = to('/cookie-policy');
  // FareHarbor's calendar in a tab of its own, for the case where it does not start in the frame.
  const tabUrl = booking && booking.system === 'fareharbor' ? fareharborTabUrl(booking.widget, lang, entry) : null;
  const facts = booking
    ? [
        ...(booking.durationMinutes ? [{ icon: Clock, name: t.factDuration, value: durationText(booking.durationMinutes, htmlLang), wide: false }] : []),
        ...(booking.minAge ? [{ icon: UserRound, name: t.factAge, value: fill(t.ageYears, { n: String(booking.minAge) }), wide: false }] : []),
        ...(booking.languages.length > 0 ? [{ icon: MessageCircle, name: t.factGuide, value: languageNames(booking.languages, htmlLang), wide: false }] : []),
        ...(booking.meetingPlace ? [{ icon: MapPin, name: t.factPlace, value: startPlace(booking), wide: true }] : []),
      ]
    : [];
  const factList = (
    <ul className="vr-faktat">
      {facts.map(({ icon: Icon, name, value, wide }) => (
        <li key={name} className={wide ? 'vr-levea' : undefined}>
          <Icon aria-hidden="true" />
          <span><small>{name}</small>{value}</span>
        </li>
      ))}
    </ul>
  );
  const kind = booking && booking.category !== 'other' && (TRIP_CATEGORIES as readonly string[]).includes(booking.category ?? '')
    ? RETKET[lang].cat[booking.category as TripCategory] : null;
  const tag = booking ? [kind, booking.dest].filter(Boolean).join(', ') : '';
  const from = booking?.from
    ? { line: booking.from.per === 'person' ? RETKET[lang].perPerson : booking.from.per === 'group' ? RETKET[lang].perGroup : t.fromOnly, price: euroText(booking.from.cents, htmlLang) }
    : null;
  // Who sells and on what terms: under the card on a wide page, last on a phone.
  const sellerFrame = booking && (
    <section className="vr-osa" data-external-seller>
      <h2>{t.termsTitle}</h2>
      <dl className="vr-ehtorivit">
        <div>
          <dt>{t.sellerLabel}</dt>
          <dd>{booking.company.name}{booking.company.businessId ? `\n${fill(t.businessId, { id: booking.company.businessId })}` : ''}</dd>
        </div>
        <div>
          <dt>{t.payTitle}</dt>
          <dd lang={booking.paymentNote ? booking.textLang : undefined}>{booking.paymentNote ?? fill(t.payBody, { system: booking.systemName })}</dd>
        </div>
        {booking.cancellation && (
          <div>
            <dt>{t.cancelTitle}</dt>
            <dd lang={booking.textLang}>{booking.cancellation}</dd>
          </div>
        )}
        <div>
          <dt>{t.eyebrow}</dt>
          <dd>{fill(t.sellerBody, { system: booking.systemName })}</dd>
        </div>
      </dl>
      <p className="vr-pieni">{t.notSeller} {MAINOSMERKINTA[lang].sivulla}</p>
      <p className="vr-pieni">
        {fill(t.privacy, { system: booking.systemName })}{' '}
        <Link to={cookieHref}>{t.cookieLink}</Link>
      </p>
    </section>
  );
  // What is said of the money under the button: the company's own note when it is short, else who is paid and when.
  const note = booking?.paymentNote && booking.paymentNote.length <= 120 ? booking.paymentNote : null;
  // The offer's two texts: Korean breaks at spaces and Japanese at phrase boundaries, never inside a word (the same
  // per-language rule as src/components/GiftsGearLink.tsx).
  const wrap = lang === 'ko' ? ' [word-break:keep-all]' : lang === 'ja' ? ' [word-break:auto-phrase]' : '';

  return (
    <div className="vr-sivu min-h-screen" style={{ '--vr-kuva': `${photoHeight}px`, '--vr-peitto': `${cover}px` } as CSSProperties} data-external-booking>
      <Helmet>
        <title>{booking ? fill(t.metaTitle, { title: booking.title }) : load.kind === 'portal' ? fill(t.metaTitle, { title: load.title }) : t.eyebrow}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {load.kind === 'loading' && (
        <>
          <div className="vr-kuva" aria-hidden="true" />
          <div className="vr-levy" aria-busy="true">
            <div className="h-6 w-40 rounded-lg bg-[#DCE4EE]" />
            <div className="mt-3 h-11 w-3/4 rounded-lg bg-[#DCE4EE]" />
            <div className="mt-5 h-72 rounded-3xl border border-[#BFD0E5] bg-[#F3F7FC]" />
          </div>
        </>
      )}

      {load.kind === 'portal' && (
        <PortaalinVaraus id={load.id} title={load.title} entry={entry} onDone={(status) => track('varaus_done', { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: load.mode, status })} />
      )}

      {(load.kind === 'missing' || load.kind === 'error') && (
        <>
          <div className="vr-kuva" aria-hidden="true" />
          <section className="vr-levy vr-viesti" data-external-state={load.kind}>
            <h1 className="vr-otsikko" data-pituus={2}>{load.kind === 'missing' ? t.notFoundTitle : t.errorTitle}</h1>
            <p className="vr-lyh">{load.kind === 'missing' ? t.notFoundBody : t.errorBody}</p>
            <div className="max-w-sm">
              {load.kind === 'missing'
                ? <Link to={to('/')} className="vr-nappi">{t.notFoundLink}</Link>
                : <button type="button" onClick={() => setAttempt((n) => n + 1)} className="vr-nappi">{t.retry}</button>}
            </div>
          </section>
        </>
      )}

      {booking && (
        <>
          <div className="vr-kuva" aria-hidden="true" data-piilossa={photoHeight === 0 ? '' : undefined}>
            {booking.images[0] && <img src={booking.images[0]} alt="" width={1200} height={675} decoding="async" fetchPriority="high" />}
          </div>
          <div ref={sheetRef} className="vr-levy">
            <div className="vr-yla">
              <div className="vr-vas">
                <div className="vr-ylarivi">
                  {tag ? <span className="vr-tag">{tag}</span> : <span />}
                  <Link to={to('/local-tours')} className="vr-kaikki"><ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />{t.allTrips}</Link>
                </div>
                <h1 lang={booking.textLang} className="vr-otsikko" data-pituus={lengthStep(booking.title)}>{booking.title}</h1>
                <div className="vr-iso">
                  {booking.summary && <p lang={booking.textLang} className="vr-lyh">{booking.summary}</p>}
                  {facts.length > 0 && factList}
                  {booking.images.length > 0 && (
                    <div className="vr-kuvat" style={{ '--vr-pienia': Math.max(1, Math.min(5, booking.images.length - 1)) } as CSSProperties} data-external-pictures>
                      {booking.images.slice(0, 6).map((u) => <img key={u} src={u} alt="" width={800} height={600} loading="lazy" decoding="async" />)}
                    </div>
                  )}
                  {booking.description.length > 0 && (
                    <section className="vr-osa">
                      <h2>{t.whatTitle}</h2>
                      <div lang={booking.textLang}>{booking.description.map((x) => <p key={x}>{x}</p>)}</div>
                    </section>
                  )}
                </div>
              </div>

              <div className="vr-oik">
                {/* The card: the company's prices, the button and what happens to the money, all before the calendar (the owner 15.12.2026). */}
                <section className="vr-kortti" aria-labelledby="lv-varaa" data-external-calendar>
                  <div className="vr-korttiotsake">
                    <h2 id="lv-varaa">{t.bookTitle}</h2>
                    {from && <p data-external-from><PriceLine {...from} /></p>}
                  </div>
                  <div className="vr-korttisisus">
                    {booking.prices.length > 0 && (
                      <div data-external-terms><PriceList rows={booking.prices.slice(0, rowsOver)} locale={htmlLang} each={t.each} forAll={t.sameForAll} lang={booking.priceLang} /></div>
                    )}
                    <button ref={openRef} type="button" onClick={openCalendar} data-external-open="card" className="vr-nappi">
                      {t.pickDay}<ArrowRight className="h-[22px] w-[22px] shrink-0" aria-hidden="true" />
                    </button>
                    <ul className="vr-ehdot">
                      {booking.freeCancelHours && <li><span>{fill(t.freeCancel, { n: String(booking.freeCancelHours) })}</span></li>}
                      <li><span lang={note ? booking.textLang : undefined}>{note ?? fill(t.payTo, { company: booking.company.name })}</span></li>
                    </ul>
                    {booking.prices.length > rowsOver && (
                      <div className="vr-muut">
                        <h3>{t.morePrices}</h3>
                        <PriceList rows={booking.prices.slice(rowsOver)} locale={htmlLang} each={t.each} forAll={t.sameForAll} lang={booking.priceLang} />
                      </div>
                    )}
                  </div>
                </section>
                {booking.included.length > 0 && <div className="vr-iso"><IncludedFrame title={t.includedTitle} items={booking.included} lang={booking.textLang} /></div>}
                <div className="vr-iso">{sellerFrame}</div>
              </div>
            </div>

            <div className="vr-osiot vr-mob">
              {booking.images.length > 1 && (
                <div className="vr-rivi vr-mob" tabIndex={0} role="group" aria-label={booking.title}>
                  {booking.images.slice(1).map((u) => <img key={u} src={u} alt="" width={464} height={316} loading="lazy" decoding="async" />)}
                </div>
              )}
              {(booking.summary || facts.length > 0) && (
                <section className="vr-osa vr-mob">
                  <h2>{t.shortTitle}</h2>
                  {booking.summary && <p lang={booking.textLang} className="mb-4">{booking.summary}</p>}
                  {facts.length > 0 && factList}
                </section>
              )}
              {booking.included.length > 0 && <div className="vr-mob"><IncludedFrame title={t.includedTitle} items={booking.included} lang={booking.textLang} /></div>}
              {booking.description.length > 0 && (
                <section className="vr-osa vr-mob">
                  <h2>{t.whatTitle}</h2>
                  <div lang={booking.textLang}>{booking.description.map((x) => <p key={x}>{x}</p>)}</div>
                </section>
              )}
              {sellerFrame}
            </div>
          </div>

          {!buttonSeen && !sheet && (
            <div className="vr-alapalkki" data-external-bar>
              <div>
                {from ? <p><PriceLine {...from} /></p> : <p><b>{t.bookTitle}</b></p>}
                <button type="button" onClick={openCalendar} data-external-open="bar" className="vr-nappi">{t.pickDay}</button>
              </div>
            </div>
          )}

          {open && createPortal(
            <div className="vr-ikkuna" hidden={!full} role="dialog" aria-modal="true" aria-label={`${t.calendarTitle}: ${booking.title}`} data-external-sheet={sheet ? 'open' : 'closed'}
              onClick={(e) => { if (e.target === e.currentTarget) closeSheet(); }}>
              <div className={`vr-paneeli${booking.system === 'bokun' ? '' : ' vr-kapea'}`}>
                <div className="vr-paneeliotsake">
                  <p>{booking.title}</p>
                  <button ref={closeRef} type="button" onClick={closeSheet} aria-label={t.close} data-external-close><X className="h-6 w-6" aria-hidden="true" /></button>
                </div>
                {booking.system !== 'bokun' && !blocked && <p className="vr-vihreat" data-external-green><span aria-hidden="true" />{t.greenDays}</p>}
                <div className="vr-paneelisisus">
                  {booking.system === 'bokun' ? (
                    <div ref={widgetRef} key={booking.widget} className="bokunWidget min-h-[640px] bg-white p-2 sm:p-4" data-src={booking.widget} />
                  ) : (
                    <>
                    {!frameReady && !blocked && <p role="status" className="px-4 py-3 text-base text-[#334155] sm:px-6">{t.loading}</p>}
                    {blocked && (
                      <div role="alert" data-external-fallback className="m-4 sm:m-6 rounded-2xl border border-[#BFD0E5] bg-[#F3F7FC] p-4 sm:p-5 text-[#0F172A]">
                        <p className={`mb-4 text-base leading-relaxed text-pretty${wrap}`}>{t.blockedBody}</p>
                        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                          {tabUrl && (
                            <a
                              href={tabUrl}
                              target="_blank"
                              rel="sponsored nofollow noopener"
                              data-external-newtab
                              onClick={() => track('ulkovaraus_step', { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: 'external', system: booking.system, step: 'newtab' })}
                              className={`inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#DB2777] hover:bg-[#BE185D] px-6 py-2 text-center text-balance text-base font-semibold text-white transition-colors${wrap}`}
                            >
                              {t.openNewTab}
                            </a>
                          )}
                          <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#94A3B8] px-5 py-2 font-semibold text-[#0F172A]">
                            {t.reload}
                          </button>
                        </div>
                      </div>
                    )}
                    <iframe
                      key={booking.widget}
                      onLoad={onFrameLoad}
                      src={fareharborFrameUrl(booking.widget, lang, entry)}
                      title={`${t.calendarTitle}: ${booking.title}`}
                      allow="payment"
                      data-external-frame={booking.system}
                      hidden={blocked}
                    />
                    </>
                  )}
                  {failed && (
                    <div role="alert" className="m-4 sm:m-6 rounded-2xl border border-[#BFD0E5] bg-[#F3F7FC] p-4 text-[#0F172A]">
                      <p className="mb-3 text-pretty">{t.failed}</p>
                      <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-[44px] items-center rounded-full border border-[#94A3B8] px-5 font-semibold text-[#0F172A]">
                        {t.reload}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>,
            document.body,
          )}
        </>
      )}
    </div>
  );
}
