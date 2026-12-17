import { useCallback, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CalendarDays, Clock, MapPin, X } from 'lucide-react';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { VARAA, fill } from '../locales/varaa';
import {
  PORTAL_ORIGIN, bokunFunnelStep, bokunLoaderUrl, durationText, euroText, entryOf, fareharborCalendarReady, fareharborFrameUrl, fareharborTabUrl, isBookingPath,
  openingUrl, parseBooking,
  type ExternalBooking,
} from '../lib/externalBooking';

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

type Load = { kind: 'loading' } | { kind: 'ready'; booking: ExternalBooking } | { kind: 'missing' } | { kind: 'error' };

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
  const [wide, setWide] = useState(true);
  const [full, setFull] = useState(false);
  const openRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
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
        const booking = parseBooking(await res.json(), lang);
        done(booking ? { kind: 'ready', booking } : { kind: 'missing' });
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
    track('ulkovaraus_submit', { surface: entry.src, ...(entry.site ? { site: entry.site } : {}), mode: 'external', system: booking.system });
    // The portal's count of openings: no body and no headers of its own, so no preflight; its answer is not needed.
    try {
      void fetch(openingUrl(booking.id, entry, lang), { method: 'POST', keepalive: true, credentials: 'omit' }).catch(() => {});
    } catch { /* ignore */ }
    setOpen(true);
    setFull(true);
  }, [booking, entry, lang]);

  // FareHarbor's calendar over the whole screen on a phone (below 640 px); Bókun's own window opens there by itself.
  const fareharbor = booking?.system === 'fareharbor';
  const sheet = open && full && !wide && fareharbor;
  const closeSheet = useCallback(() => {
    setFull(false);
    window.setTimeout(() => openRef.current?.focus(), 0);
  }, []);
  useEffect(() => {
    const q = window.matchMedia('(min-width: 640px)');
    const read = () => setWide(q.matches);
    read();
    q.addEventListener('change', read);
    return () => q.removeEventListener('change', read);
  }, []);
  useEffect(() => {
    if (!sheet) return;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeSheet(); };
    window.addEventListener('keydown', onKey);
    return () => { document.documentElement.style.overflow = before; window.removeEventListener('keydown', onKey); };
  }, [sheet, closeSheet]);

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
  // The offer's two texts: Korean breaks at spaces and Japanese at phrase boundaries, never inside a word (the same
  // per-language rule as src/components/GiftsGearLink.tsx).
  const wrap = lang === 'ko' ? ' [word-break:keep-all]' : lang === 'ja' ? ' [word-break:auto-phrase]' : '';

  return (
    <div className="pt-16 pb-20 bg-deep-night min-h-screen">
      <Helmet>
        <title>{booking ? fill(t.metaTitle, { title: booking.title }) : t.eyebrow}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8" data-external-booking>
        {load.kind === 'loading' && (
          <div aria-busy="true" className="space-y-4">
            <div className="h-4 w-28 rounded bg-white/10" />
            <div className="h-12 w-3/4 rounded bg-white/10" />
            <div className="h-64 rounded-3xl bg-white/[0.06]" />
          </div>
        )}

        {(load.kind === 'missing' || load.kind === 'error') && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8" data-external-state={load.kind}>
            <h1 className="font-heading text-4xl sm:text-5xl text-snow tracking-wide mb-4 text-balance">
              {load.kind === 'missing' ? t.notFoundTitle : t.errorTitle}
            </h1>
            <p className="text-snow/85 text-lg leading-relaxed mb-6 text-pretty">{load.kind === 'missing' ? t.notFoundBody : t.errorBody}</p>
            {load.kind === 'missing' ? (
              <Link to={to('/')} className="inline-flex min-h-[44px] items-center font-semibold text-[#BAE6FD] underline underline-offset-4">
                {t.notFoundLink}
              </Link>
            ) : (
              <button type="button" onClick={() => setAttempt((n) => n + 1)} className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 font-semibold text-snow hover:bg-white/10">
                {t.retry}
              </button>
            )}
          </section>
        )}

        {booking && (
          <>
            <p className="text-snow/65 text-xs font-semibold tracking-[0.25em] uppercase mb-3">{t.eyebrow}</p>
            <h1 className="font-heading text-4xl sm:text-6xl text-snow tracking-wide mb-4 text-balance">{booking.title}</h1>
            {(booking.durationMinutes || booking.meetingPlace) && (
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-snow/85 text-base mb-6">
                {booking.durationMinutes && (
                  <li className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
                    {fill(t.duration, { d: durationText(booking.durationMinutes, htmlLang) })}
                  </li>
                )}
                {booking.meetingPlace && (
                  <li className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#BAE6FD]" aria-hidden="true" />
                    {fill(t.meeting, { place: booking.meetingPlace })}
                  </li>
                )}
              </ul>
            )}
            {booking.summary && <p className="text-snow/85 text-lg leading-relaxed mb-6 text-pretty">{booking.summary}</p>}
            {booking.image && (
              <img src={booking.image} alt="" width={1200} height={675} loading="eager" decoding="async" className="w-full aspect-[16/9] object-cover rounded-3xl mb-6" />
            )}

            <section aria-labelledby="lv-myyja" className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7" data-external-seller>
              <p id="lv-myyja" className="text-snow/65 text-xs font-semibold tracking-[0.2em] uppercase mb-2">{t.sellerLabel}</p>
              <p className="text-snow text-2xl font-semibold leading-snug text-balance">{booking.company.name}</p>
              {booking.company.businessId && <p className="text-snow/80 text-base mb-3 [word-break:keep-all]">{fill(t.businessId, { id: booking.company.businessId })}</p>}
              <p className="text-snow/85 text-base leading-relaxed mb-2 text-pretty">{fill(t.sellerBody, { system: booking.systemName })}</p>
              <p className="text-snow/70 text-sm leading-relaxed text-pretty">{t.notSeller}</p>
            </section>

            {/* The booking engine on a paper sheet: Bókun's frames are white, and this is the page's one light surface. */}
            <section aria-labelledby="lv-kalenteri" className="rounded-3xl bg-[#F3F6FA] text-deep-night p-5 sm:p-7 shadow-[0_32px_64px_-32px_rgba(0,0,0,0.75)]" data-external-calendar>
              <h2 id="lv-kalenteri" className="font-heading text-3xl sm:text-4xl tracking-wide mb-2 text-[#0F172A] inline-flex items-center gap-3">
                <CalendarDays className="w-7 h-7" aria-hidden="true" />
                {t.calendarTitle}
              </h2>
              <p className="text-[#334155] text-base leading-relaxed mb-5 text-pretty">{t.calendarLead}</p>
              {/* Prices, payment and cancellation before the button, the same with every booking system (the owner 15.12.2026). */}
              {(booking.prices.length > 0 || booking.cancellation) && (
                <dl data-external-terms className="mb-5 divide-y divide-[#DCE4EE] rounded-2xl border border-[#DCE4EE] bg-white px-4 sm:px-5 text-base text-[#0F172A]">
                  {booking.prices.length > 0 && (
                    <div className="py-4">
                      <dt className="mb-1 font-bold">{t.pricesTitle}</dt>
                      <dd>
                        <ul>
                          {booking.prices.map((r) => (
                            <li key={r.label} className="flex items-baseline justify-between gap-4 py-1">
                              <span lang={booking.priceLang} className="min-w-0 text-[#334155] text-pretty">{r.label}</span>
                              <b className="shrink-0 tabular-nums">{euroText(r.cents, htmlLang)}</b>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                  <div className="py-4">
                    <dt className="mb-1 font-bold">{t.payTitle}</dt>
                    <dd className="leading-relaxed text-[#334155] text-pretty">{booking.paymentNote ?? fill(t.payBody, { system: booking.systemName })}</dd>
                  </div>
                  {booking.cancellation && (
                    <div className="py-4">
                      <dt className="mb-1 font-bold">{t.cancelTitle}</dt>
                      <dd lang={booking.priceLang} className="whitespace-pre-line leading-relaxed text-[#334155] text-pretty">{booking.cancellation}</dd>
                    </div>
                  )}
                </dl>
              )}
              {(!open || (fareharbor && !wide)) && (
                <button ref={openRef} type="button" onClick={openCalendar} data-external-open
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full bg-[#DB2777] hover:bg-[#BE185D] px-7 text-base font-semibold text-white transition-colors">
                  {t.open}
                </button>
              )}
              {open && (
                /* A phone gives FareHarbor's calendar its whole screen: on the sheet it had 334 of a 390 px screen and
                   scrolled inside a box that scrolled with the page. Closing hides it, so a started booking is still there. */
                <div
                  {...(sheet ? { role: 'dialog', 'aria-modal': true, 'aria-label': `${t.calendarTitle}: ${booking.title}` } : {})}
                  data-external-sheet={sheet ? 'full' : 'page'}
                  hidden={fareharbor && !wide && !full}
                  className={sheet ? 'fixed inset-0 z-[10000] flex flex-col bg-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]' : '-mx-2 sm:mx-0'}
                >
                  {sheet && (
                    <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#DCE4EE] bg-white py-1.5 pl-4 pr-2">
                      <p className="min-w-0 truncate text-base font-bold text-[#0F172A]">{booking.title}</p>
                      <button ref={closeRef} type="button" onClick={closeSheet} aria-label={t.close} data-external-close className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#0F172A] active:bg-[#EDF3FB]">
                        <X className="h-6 w-6" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                  {booking.system === 'bokun' ? (
                    <div ref={widgetRef} key={booking.widget} className="bokunWidget min-h-[640px] rounded-2xl bg-white" data-src={booking.widget} />
                  ) : (
                    <>
                    {!frameReady && !blocked && <p role="status" className={`text-[#334155] text-base ${sheet ? 'px-4 py-3' : 'mb-3 px-2 sm:px-0'}`}>{t.loading}</p>}
                    {blocked && (
                      <div role="alert" data-external-fallback className="mx-2 sm:mx-0 rounded-2xl border border-[#DCE4EE] bg-white p-4 sm:p-5 text-[#0F172A]">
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
                      className={blocked ? 'hidden' : sheet ? 'block w-full min-h-0 flex-1 bg-white' : 'block w-full h-[85vh] min-h-[640px] rounded-2xl bg-white'}
                    />
                    </>
                  )}
                  {failed && (
                    <div role="alert" className="mt-4 rounded-2xl border border-[#DCE4EE] bg-white p-4 text-[#0F172A]">
                      <p className="mb-3 text-pretty">{t.failed}</p>
                      <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-[44px] items-center rounded-full border border-[#94A3B8] px-5 font-semibold text-[#0F172A]">
                        {t.reload}
                      </button>
                    </div>
                  )}
                </div>
              )}
              <p className="mt-5 text-[#475569] text-sm leading-relaxed text-pretty">
                {fill(t.privacy, { system: booking.systemName })}{' '}
                <Link to={cookieHref} className="font-semibold text-[#002F6C] underline underline-offset-4">{t.cookieLink}</Link>
              </p>
              <p className="mt-2 text-[#475569] text-sm leading-relaxed text-pretty">{t.commission}</p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
