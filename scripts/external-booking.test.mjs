// [LV-ULKOINEN-VARAUS] The booking page of an activity booked in the company's own system (7.12.2026):
// src/lib/externalBooking.ts, its policy in public/_headers, its rewrite in public/_redirects and its noindex shell in
// scripts/routes.json. Run: node --test scripts/external-booking.test.mjs (Node 24 reads the .ts file as it is).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const lib = await import(new URL('../src/lib/externalBooking.ts', import.meta.url).href);
const { PORTAL_ORIGIN, bokunFunnelStep, bokunLoaderUrl, durationText, entryOf, isBookingPath, openingUrl, parseBooking } = lib;

// Snowtrail Safaris' public channel and one of its activities (laplandhandbook.com embeds them, 5.12.2026).
const CHANNEL = '55991555-80f1-46fc-a3fc-d91a5a37ecc8';
const WIDGET = `https://widgets.bokun.io/online-sales/${CHANNEL}/experience-calendar/1129878`;
const ID = '11111111-1111-4111-8111-111111111111';
const answer = (over = {}) => ({
  product: {
    id: ID, title: 'Huskysafari 10 km', summary: 'Ohjaat omaa koiravaljakkoa.', durationMinutes: 150, meetingPlace: 'Levin kenneli',
    booking: 'external', lang: 'fi', images: [`${PORTAL_ORIGIN}/media/products/${ID}-0a1b2c3d.webp`, 'https://evil.test/x.jpg'],
    external: { system: 'bokun', name: 'Bókun', channel: CHANNEL, widget: WIDGET },
    ...over.product,
  },
  texts: { en: { title: 'Husky safari 10 km', meeting_place: 'Levi kennel' }, ...over.texts },
  company: { name: 'Demo Safarit Oy', businessId: '1234567-8', ...over.company },
  departures: [],
});

test('the portal answer is read: the reader language, the seller, the channel and the widget', () => {
  const fi = parseBooking(answer(), 'fi');
  assert.equal(fi.title, 'Huskysafari 10 km');
  assert.equal(fi.meetingPlace, 'Levin kenneli');
  assert.deepEqual(fi.company, { name: 'Demo Safarit Oy', businessId: '1234567-8' });
  assert.equal(fi.channel, CHANNEL);
  assert.equal(fi.widget, WIDGET);
  assert.equal(fi.systemName, 'Bókun');
  // Only a picture on the portal's own media path.
  assert.deepEqual(fi.images, [`${PORTAL_ORIGIN}/media/products/${ID}-0a1b2c3d.webp`]);
  const en = parseBooking(answer(), 'en');
  assert.equal(en.title, 'Husky safari 10 km');
  assert.equal(en.meetingPlace, 'Levi kennel');
  // No translation into the reader's language: the English one, and without it the company's own text. The page names the language.
  const de = parseBooking(answer(), 'de');
  assert.deepEqual([de.title, de.textLang], ['Husky safari 10 km', 'en']);
  // a half translation: what it lacks is English, never the company's Finnish
  const half = parseBooking(answer({ product: { lang: 'fi', description: 'Suomeksi.' }, texts: { de: { title: 'Husky-Safari' }, en: { title: 'Husky safari 10 km', description: 'In English.' } } }), 'de');
  assert.deepEqual([half.title, half.description, half.textLang], ['Husky-Safari', ['In English.'], 'de']);
  const own = parseBooking({ ...answer(), texts: {} }, 'de');
  assert.deepEqual([own.title, own.textLang], ['Huskysafari 10 km', 'fi']);
});

test('the price rows are named in the reader language only when every row has its name', () => {
  const prices = [{ label: 'Aikuinen', cents: 14900 }, { label: 'Lapsi', cents: 8900 }];
  const read = (price_labels, lang = 'en') => parseBooking(answer({ product: { lang: 'fi', prices }, texts: { en: { title: 'Husky safari', price_labels } } }), lang);
  const plain = (b) => b.prices.map(({ label, cents }) => ({ label, cents }));
  assert.deepEqual(plain(read('Adult\nChild')), [{ label: 'Adult', cents: 14900 }, { label: 'Child', cents: 8900 }]);
  assert.equal(read('Adult\nChild').priceLang, 'en');
  assert.deepEqual(plain(read('Adult')), prices);
  assert.equal(read('Adult').priceLang, 'fi');
  assert.deepEqual(plain(read('Adult\nChild', 'fi')), prices);
});

test('the price on the card: one traveller pays his share of a sum only when the company\'s own label surely says it', () => {
  const { fromPrice, travellersOf } = lib;
  const from = (rows, pricing = 'person') => fromPrice(rows.map(([label, cents]) => ({ label, cents })), pricing);
  // Kilpissafarit's real rows: a double snowmobile 360 € for two is 180 € each.
  assert.deepEqual(from([['Sinkkukelkka yhdelle (18+)', 25000], ['Tuplakelkka kahdelle yhteensä (18+)', 36000]]), { cents: 18000, per: 'person' });
  assert.deepEqual(from([['Sinkkukelkka yhdelle (18+)', 19500], ['Tuplakelkka kahdelle yhteensä (18+)', 29000], ['Rekikuljetus (8+)', 12500]]), { cents: 12500, per: 'person' });
  assert.equal(travellersOf('Two riders sharing a snowmobile, total (18+)'), 2);
  // Not said surely: shown as it is and never as a price per person.
  assert.equal(travellersOf('Tuplakelkka kahdelle'), null);
  assert.deepEqual(from([['Tuplakelkka kahdelle', 36000]]), { cents: 36000, per: null });
  assert.deepEqual(from([['Yksityisretki', 60000]]), { cents: 60000, per: null });
  assert.equal(travellersOf('Kelkka kahdelle, 180 € / hlö'), 1);
  assert.deepEqual(from([['Ryhmä', 60000]], 'group'), { cents: 60000, per: 'group' });
  // A child's price is not "from" while an adult has one; no price, no line.
  assert.deepEqual(from([['Aikuinen', 12900], ['Lapsi 4–11 v', 6900]]), { cents: 12900, per: 'person' });
  // 31.12.2026: the company picks whom a price is for; a senior's and a student's price is not the adult's
  const picked = [{ label: 'Pikkulapsi 0–3 v', cents: 0, who: 'infant' }, { label: 'Lapsi 4–15 v', cents: 13900, who: 'child' }, { label: 'Opiskelija', cents: 18900, who: 'student' }, { label: 'Eläkeläinen 65 vuotta täyttänyt', cents: 19900, who: 'senior' }, { label: 'Aikuinen 16 vuotta täyttänyt', cents: 21900, who: 'adult' }];
  assert.deepEqual(fromPrice(lib.pricesOf(picked), 'person'), { cents: 21900, per: 'person' });
  // a family's price names children, but the row says itself that it is no child's
  const family = [{ label: 'Koko ryhmä', cents: 90000, who: 'other' }, { label: 'Perhe (2 aikuista ja 2 lasta)', cents: 40000, who: 'other' }];
  assert.deepEqual(fromPrice(lib.pricesOf(family), 'group'), { cents: 40000, per: 'group' });
  assert.deepEqual(from([['Pikkulapsi', 3000], ['Aikuinen', 12900]]), { cents: 12900, per: 'person' });
  assert.equal(from([]), null);
  const rows = parseBooking(answer({ product: { prices: [{ label: 'Tuplakelkka kahdelle yhteensä (18+)', cents: 36000 }, { label: 'Aikuinen', cents: 20000 }] } }), 'fi');
  assert.deepEqual(rows.prices.map((r) => r.each), [18000, null]);
});

test('what the price includes and the free cancellation are read from the company\'s own words, never guessed', () => {
  const { includedItems, freeCancelHoursOf } = lib;
  assert.deepEqual(includedItems('Opastus, lämmin varustus (haalari, kintaat ja kypärä), kuvat, vakuutus ja arvonlisävero.'), ['Opastus', 'Lämmin varustus (haalari, kintaat ja kypärä)', 'Kuvat', 'Vakuutus ja arvonlisävero']);
  assert.deepEqual(includedItems(null), []);
  assert.equal(freeCancelHoursOf('Maksuton peruutus vähintään 36 tuntia ennen retken alkua, jolloin koko maksu palautetaan.'), 36);
  assert.equal(freeCancelHoursOf('Free cancellation up to 36 hours before the tour starts, with a full refund.'), 36);
  assert.equal(freeCancelHoursOf('Peruutus 36 tuntia ennen: 50 % hinnasta.'), null);
  assert.equal(freeCancelHoursOf(null), null);
});

test('nothing is embedded unless the widget is the calendar of one item on the same channel, on Bókun own address', () => {
  const ext = (external) => parseBooking(answer({ product: { external } }), 'fi');
  assert.equal(ext({ system: 'bokun', name: 'Bókun', channel: CHANNEL, widget: WIDGET.replace(CHANNEL, '0e0e0e0e-0000-4000-8000-00000000b0c0') }), null);
  assert.equal(ext({ system: 'bokun', name: 'Bókun', channel: CHANNEL, widget: `${WIDGET}?x=1` }), null);
  assert.equal(ext({ system: 'bokun', name: 'Bókun', channel: CHANNEL, widget: WIDGET.replace('widgets.bokun.io', 'widgets.bokun.io.evil.test') }), null);
  assert.equal(ext({ system: 'bokun', name: 'Bókun', channel: CHANNEL, widget: `https://widgets.bokun.io/online-sales/${CHANNEL}/product-list/1` }), null);
  assert.equal(ext({ system: 'bokun', name: 'Bókun', channel: 'not-a-uuid', widget: WIDGET }), null);
  assert.equal(ext({ system: 'rezdy', name: 'Rezdy', channel: CHANNEL, widget: WIDGET }), null);
  assert.equal(ext(null), null);
  assert.equal(parseBooking(answer({ product: { booking: 'instant' } }), 'fi'), null);
  assert.equal(parseBooking(answer({ company: { name: '' } }), 'fi'), null);
  assert.equal(parseBooking(null, 'fi'), null);
});

test('the loader is Bókun own, built from the channel only', () => {
  assert.equal(bokunLoaderUrl(CHANNEL), `https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=${CHANNEL}`);
});

test("Bókun's shop events become funnel steps by name only, from Bókun's own origin", () => {
  const ga = (name) => JSON.stringify({ messageType: 'GaEvent', args: ['event', name, { currency: 'EUR', value: 278, items: [{ item_id: 1129878 }] }] });
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', ga('view_item')), 'item');
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', ga('add_to_cart')), 'cart');
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', ga('begin_checkout')), 'checkout');
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', ga('purchase')), 'purchase');
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', ga('page_view')), null);
  assert.equal(bokunFunnelStep('https://evil.test', ga('purchase')), null);
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', '[iFrameSizer]bokun-widgets-cart:80:80:size'), null);
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', '{"messageType":"GaEvent", broken'), null);
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', { messageType: 'GaEvent' }), null);
  assert.equal(bokunFunnelStep('https://widgets.bokun.io', JSON.stringify({ messageType: 'GaEvent', args: ['event', 'constructor'] })), null);
});

test('the entry and the count of openings: checked parts only, the portal language', () => {
  assert.deepEqual(entryOf('?src=app&site=app.laplandvibes.com&sid=app_do_levi_varaa'), { src: 'app', site: 'app.laplandvibes.com', sid: 'app_do_levi_varaa' });
  assert.deepEqual(entryOf('?src=evil&site=<x>&sid=Bad-Sid'), { src: 'link', site: null, sid: null });
  assert.equal(
    openingUrl(ID, entryOf('?src=hub&site=laplandvibes.com&sid=dest_levi_varaa'), 'pt-BR'),
    `${PORTAL_ORIGIN}/api/public/external/${ID}?src=hub&site=laplandvibes.com&sid=dest_levi_varaa&lang=pt`,
  );
  assert.equal(openingUrl(ID, entryOf(''), 'zh-CN'), `${PORTAL_ORIGIN}/api/public/external/${ID}?src=link&lang=zh`);
});

test('the booking path in every language, and nothing else', () => {
  for (const p of ['/varaa', '/varaa/', `/varaa/${ID}`, `/fi/varaa/${ID}`, `/br/varaa/${ID}/`, `/kr/varaa/${ID}`, `/sv/varaa`]) assert.equal(isBookingPath(p), true, p);
  for (const p of ['/', '/fi', '/varaamo', `/xx/varaa/${ID}`, `/varaa/${ID}/more`, '/fi/categories']) assert.equal(isBookingPath(p), false, p);
});

test('the duration in the reader language', () => {
  assert.equal(durationText(150, 'fi-FI').replace('\u00a0', ' '), '2,5 tuntia');
  assert.equal(durationText(80, 'en-US'), '1 hour 20 minutes');
  assert.equal(durationText(45, 'en-US'), '45 minutes');
});

test('the booking page opened from the app keeps the language the app chose, whatever the browser speaks', () => {
  const html = readFileSync(`${root}index.html`, 'utf8');
  const code = /LV-SYNC-LOCALE-REDIRECT[^>]*-->\s*<script>([\s\S]*?)<\/script>/.exec(html)[1];
  const goes = (pathname, search) => {
    let to = null;
    new Function('location', 'navigator', 'localStorage', code)({ pathname, search, hash: '', replace: (u) => { to = u; } }, { languages: ['fi-FI'] }, { getItem: () => null });
    return to;
  };
  assert.equal(goes(`/varaa/${ID}`, '?src=app&site=app.laplandvibes.com'), null);
  assert.equal(goes(`/varaa/${ID}`, ''), `/fi/varaa/${ID}`);
  assert.equal(goes('/destinations/levi', '?src=app'), '/fi/destinations/levi?src=app');
});

test('the page policy: Bókun runs only on the booking page, and only Bókun own hosts are named', () => {
  const headers = readFileSync(`${root}public/_headers`, 'utf8').replace(/\r/g, '');
  const block = (path) => {
    const lines = headers.split('\n');
    const i = lines.indexOf(path);
    assert.ok(i >= 0, `${path} in _headers`);
    const out = [];
    for (let j = i + 1; j < lines.length && /^\s/.test(lines[j]); j++) out.push(lines[j].trim());
    return out;
  };
  for (const path of ['/varaa/*', '/:lang/varaa/*']) {
    const b = block(path);
    const csp = b.find((l) => l.startsWith('Content-Security-Policy:'));
    assert.ok(csp, `${path}: CSP`);
    const bokun = [...new Set(csp.match(/https:\/\/[a-z0-9.*-]*bokun[a-z0-9.-]*/g))].sort();
    assert.deepEqual(bokun, ['https://static.bokun.io', 'https://widgets.bokun.io'], path);
    assert.match(csp, /frame-src https:\/\/widgets\.bokun\.io /);
    assert.match(csp, /connect-src [^;]*https:\/\/yrittaja\.laplandvibes\.com/);
    assert.match(csp, /object-src 'none'/);
    assert.ok(b.includes('! Permissions-Policy'), `${path}: the site policy is replaced, not doubled`);
    assert.ok(b.includes('X-Robots-Tag: noindex, nofollow'), `${path}: noindex`);
  }
  // Every other page: no Bókun anywhere outside the booking block.
  const outside = headers.replace(/# >>> LV-ULKOINEN-VARAUS[\s\S]*?# <<< LV-ULKOINEN-VARAUS/, '');
  assert.doesNotMatch(outside, /bokun/i);
});

test('the shell: one rewrite per path shape and a noindex route outside the sitemap', () => {
  const redirects = readFileSync(`${root}public/_redirects`, 'utf8').replace(/\r/g, '');
  assert.match(redirects, /^\/varaa\/:id \/varaa\/ 200$/m);
  assert.match(redirects, /^\/:lang\/varaa\/:id \/:lang\/varaa\/ 200$/m);
  const routes = JSON.parse(readFileSync(`${root}scripts/routes.json`, 'utf8'));
  const r = (Array.isArray(routes) ? routes : routes.routes).find((x) => x.path === '/varaa');
  assert.ok(r, '/varaa in routes.json');
  assert.equal(r.robots, 'noindex, nofollow');
  assert.equal(r.noSitemap, true);
});

test('the page texts: twelve languages, every key filled, the placeholders kept, no long dash', async () => {
  const src = readFileSync(`${root}src/locales/varaa.ts`, 'utf8');
  const langs = ['en', 'fi', 'de', 'ja', 'es', "'pt-BR'", "'zh-CN'", 'ko', 'fr', 'it', 'nl', 'sv'];
  for (const l of langs) assert.match(src, new RegExp(`^  ${l.replace(/[-']/g, (c) => `\\${c}`)}: \\{$`, 'm'), l);
  assert.doesNotMatch(src.slice(src.indexOf('export const VARAA')), /[—–]/);
  const { VARAA } = await import(new URL('../src/locales/varaa.ts', import.meta.url).href).catch(() => ({ VARAA: null }));
  if (!VARAA) return; // the type import is erased; the file has no other import
  const keys = Object.keys(VARAA.en);
  for (const [lang, copy] of Object.entries(VARAA)) {
    assert.deepEqual(Object.keys(copy), keys, lang);
    for (const k of keys) {
      assert.ok(copy[k].trim(), `${lang}.${k}`);
      const ph = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
      assert.deepEqual(ph(copy[k]), ph(VARAA.en[k]), `${lang}.${k}`);
    }
    for (const k of ['sellerBody', 'privacy']) assert.match(copy[k], /\{system\}/, `${lang}.${k}`);
    // 1.1.2027 (sääntö 144): kuluttajalle ei kerrota palkkiosta. Sivulla on lyhyt merkintä (shared/mainosmerkinta.ts).
    for (const k of keys) assert.doesNotMatch(copy[k], /palkkio|commission|commissie|provision|手数料|comisi[oó]n|comissão|佣金|수수료/i, `${lang}.${k}`);
  }
});

// FareHarbor (9.12.2026): the second system. The portal hands the calendar of one item with LaplandVibes as the affiliate
// (`asn`); the page shows it in a frame of FareHarbor's own (a test on 9.12.2026: the calendar, the times, the prices and the
// booking form work in a plain frame on another site), with the page's language and the entry as the booking's reference.
const { fareharborCalendarReady, fareharborFrameUrl, fareharborReady, fareharborTabUrl } = lib;
const FH_ASN = 'laplandvibes';
const FH_WIDGET = `https://fareharbor.com/embeds/book/kilpissafarit/items/747469/calendar/?asn=${FH_ASN}`;
const fh = (external) => parseBooking(answer({ product: { external: { system: 'fareharbor', name: 'FareHarbor', channel: FH_ASN, widget: FH_WIDGET, ...external } } }), 'fi');

test('FareHarbor: the portal answer is read, and only the calendar of one item with the same affiliate is embedded', () => {
  const b = fh({});
  assert.equal(b.system, 'fareharbor');
  assert.equal(b.systemName, 'FareHarbor');
  assert.equal(b.channel, FH_ASN);
  assert.equal(b.widget, FH_WIDGET);
  assert.equal(fh({ widget: `${FH_WIDGET}&flow=1676434&sheet=98765` }).widget, `${FH_WIDGET}&flow=1676434&sheet=98765`);
  assert.equal(fh({ name: undefined }).systemName, 'FareHarbor');
  // Bókun's answer is read as before.
  assert.equal(parseBooking(answer(), 'fi').system, 'bokun');
  for (const widget of [
    FH_WIDGET.replace(FH_ASN, 'toinenkumppani'),
    FH_WIDGET.replace('?asn=laplandvibes', ''),
    FH_WIDGET.replace('?asn=laplandvibes', '?ref=oma'),
    `${FH_WIDGET}&sheet=98765&flow=1676434`,
    `${FH_WIDGET}&redirect=https://evil.test`,
    `${FH_WIDGET}#x`,
    FH_WIDGET.replace('/items/747469/calendar/', '/'),
    FH_WIDGET.replace('/calendar/', '/'),
    FH_WIDGET.replace('https://fareharbor.com', 'https://fareharbor.com.evil.test'),
    FH_WIDGET.replace('https:', 'http:'),
    WIDGET,
  ]) assert.equal(fh({ widget }), null, widget);
  assert.equal(fh({ channel: 'x' }), null);
  assert.equal(fh({ channel: CHANNEL }), null);
  assert.equal(fh({ system: 'rezdy' }), null);
  // A Bókun channel with a FareHarbor address, and the other way round, are nothing.
  assert.equal(parseBooking(answer({ product: { external: { system: 'bokun', name: 'Bókun', channel: CHANNEL, widget: FH_WIDGET } } }), 'fi'), null);
});

test('FareHarbor: the frame address carries the affiliate, the reference of the entry and the page language', () => {
  const entry = entryOf('?src=hub&site=laplandvibes.com&sid=dest_kilpisjarvi_varaa');
  assert.equal(
    fareharborFrameUrl(FH_WIDGET, 'fi', entry),
    `${FH_WIDGET}&ref=LaplandVibes&asn-ref=hub.laplandvibes.com.dest_kilpisjarvi_varaa&language=fi`,
  );
  assert.equal(fareharborFrameUrl(`${FH_WIDGET}&flow=1676434`, 'en', entryOf('')), `${FH_WIDGET}&flow=1676434&ref=LaplandVibes&asn-ref=link&language=en`);
  assert.match(fareharborFrameUrl(FH_WIDGET, 'pt-BR', entry), /&language=pt-br$/);
  assert.match(fareharborFrameUrl(FH_WIDGET, 'zh-CN', entry), /&language=zh-hans$/);
  // A language FareHarbor does not have: no language in the address, FareHarbor chooses by the browser.
  assert.equal(fareharborFrameUrl(FH_WIDGET, 'xx', entryOf('?src=app')), `${FH_WIDGET}&ref=LaplandVibes&asn-ref=app`);
  // The reference stays short and plain whatever the entry says.
  const long = fareharborFrameUrl(FH_WIDGET, 'xx', { src: 'own', site: 'a'.repeat(80), sid: 'b'.repeat(60) });
  assert.match(long, /&asn-ref=[a-z0-9._-]{1,60}$/);
  // The affiliate comes first and once: nothing the page adds can replace it.
  for (const l of ['fi', 'en', 'de', 'pt-BR', 'zh-CN']) assert.equal(fareharborFrameUrl(FH_WIDGET, l, entry).match(/[?&]asn=/g).length, 1, l);
});

test('FareHarbor: the frame says when it is ready, and only its own origin is heard', () => {
  assert.equal(fareharborReady('https://fareharbor.com', '{ "type": "fareharbor.ready" }'), true);
  assert.equal(fareharborReady('https://fareharbor.com', { type: 'fareharbor.ready', embedId: '' }), true);
  assert.equal(fareharborReady('https://fareharbor.com', '{"type":"fareharbor.storeLanguage","language":"fi"}'), false);
  assert.equal(fareharborReady('https://evil.test', '{ "type": "fareharbor.ready" }'), false);
  assert.equal(fareharborReady('https://fareharbor.com.evil.test', { type: 'fareharbor.ready' }), false);
  assert.equal(fareharborReady('https://fareharbor.com', 'not json'), false);
  assert.equal(fareharborReady('https://fareharbor.com', null), false);
});

// 10.12.2026: with third-party cookies blocked in the browser (Chrome's own setting) FareHarbor's app stops at its first read
// of localStorage and the frame stays empty, yet the frame fires `load` and its first script still posts the bare
// `{ "type": "fareharbor.ready" }`. Measured on this page in both cases: the started app posts a second ready with an
// `embedId`, then storeLanguage and analytics.ready; blocked, the bare one is the only message.
const FH_BARE = '{ "type": "fareharbor.ready" }';
const FH_APP = [
  '{"type":"fareharbor.ready","embedId":""}',
  '{"type":"fareharbor.storeLanguage","embedId":"","shortname":"kilpissafarit","language":"fi"}',
  '{"type":"fareharbor.analytics.ready","isAnalyticsPolicyDeferred":true,"embedId":""}',
];

test('FareHarbor: the calendar runs only when its own app says so, never on the bare ready of an empty frame', () => {
  assert.equal(fareharborReady('https://fareharbor.com', FH_BARE), true);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', FH_BARE), false);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', { type: 'fareharbor.ready' }), false);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', { type: 'fareharbor.ready', embedId: null }), false);
  for (const m of FH_APP) {
    assert.equal(fareharborCalendarReady('https://fareharbor.com', m), true, m);
    assert.equal(fareharborCalendarReady('https://fareharbor.com', JSON.parse(m)), true, m);
    assert.equal(fareharborCalendarReady('https://evil.test', m), false, m);
    assert.equal(fareharborCalendarReady('https://fareharbor.com.evil.test', m), false, m);
  }
  // Only FareHarbor's own messages: another sender's, a frame sizer's line and broken text are nothing.
  assert.equal(fareharborCalendarReady('https://fareharbor.com', '{"type":"stripe.ready","embedId":""}'), false);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', '{"messageType":"GaEvent"}'), false);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', '[iFrameSizer]x:80:80:size'), false);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', '{"type":"fareharbor.ready", broken'), false);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', null), false);
  assert.equal(fareharborCalendarReady('https://fareharbor.com', 7), false);
});

test('FareHarbor: the address for a tab of its own is the frame address, built only from a checked widget', () => {
  const entry = entryOf('?src=hub&site=laplandvibes.com&sid=dest_kilpisjarvi_varaa');
  const tab = fareharborTabUrl(FH_WIDGET, 'fi', entry);
  assert.equal(tab, `${FH_WIDGET}&ref=LaplandVibes&asn-ref=hub.laplandvibes.com.dest_kilpisjarvi_varaa&language=fi`);
  for (const [widget, lang, e] of [
    [FH_WIDGET, 'fi', entry], [FH_WIDGET, 'en', entryOf('')], [`${FH_WIDGET}&flow=1676434&sheet=98765`, 'pt-BR', entryOf('?src=app')], [FH_WIDGET, 'xx', entryOf('?src=own')],
  ]) {
    const url = fareharborTabUrl(widget, lang, e);
    // The same address as the frame's: the same affiliate, references and language, so the booking is credited the same way.
    assert.equal(url, fareharborFrameUrl(widget, lang, e));
    const u = new URL(url);
    assert.equal(u.origin, 'https://fareharbor.com');
    assert.match(u.pathname, /^\/embeds\/book\/kilpissafarit\/items\/747469\/calendar\/$/);
    // The affiliate first and once; nothing the page adds can replace it.
    assert.equal([...u.searchParams.keys()][0], 'asn');
    assert.deepEqual(u.searchParams.getAll('asn'), [FH_ASN]);
    assert.deepEqual(u.searchParams.getAll('ref'), ['LaplandVibes']);
    assert.equal(u.searchParams.getAll('asn-ref').length, 1);
    assert.equal(u.hash, '');
  }
  // Never from an address that was not checked: the widgets parseBooking refuses give no address at all.
  for (const widget of [
    FH_WIDGET.replace('?asn=laplandvibes', ''),
    FH_WIDGET.replace('?asn=laplandvibes', '?ref=oma'),
    `${FH_WIDGET}&redirect=https://evil.test`,
    `${FH_WIDGET}&asn=toinenkumppani`,
    `${FH_WIDGET}#x`,
    FH_WIDGET.replace('/items/747469/calendar/', '/'),
    FH_WIDGET.replace('https://fareharbor.com', 'https://fareharbor.com.evil.test'),
    FH_WIDGET.replace('https://fareharbor.com', 'https://evil.test/https://fareharbor.com'),
    FH_WIDGET.replace('https:', 'http:'),
    `javascript:alert(1)//${FH_WIDGET}`,
    WIDGET,
    '',
  ]) assert.equal(fareharborTabUrl(widget, 'fi', entry), null, widget);
});

test('FareHarbor: the page offers the tab only after a wait without the calendar message, and counts it', () => {
  const page = readFileSync(`${root}src/pages/ExternalBookingPage.tsx`, 'utf8').replace(/\r/g, '');
  // `load` starts the shorter wait and never marks the calendar ready: an empty frame fires `load` too.
  assert.match(page, /onLoad=\{onFrameLoad\}/);
  assert.match(page, /afterLoadTimer\.current = window\.setTimeout\(showFallback, FAREHARBOR_AFTER_LOAD_MS\)/);
  assert.match(page, /window\.setTimeout\(showFallback, FAREHARBOR_OPEN_TIMEOUT_MS\)/);
  assert.match(page, /if \(!fareharborCalendarReady\(e\.origin, e\.data\)\) return;/);
  assert.doesNotMatch(page, /fareharborReady\(/);
  const ms = (name) => Number(new RegExp(`const ${name} = ([0-9_]+);`).exec(page)[1].replace(/_/g, ''));
  assert.ok(ms('FAREHARBOR_AFTER_LOAD_MS') >= 5_000 && ms('FAREHARBOR_AFTER_LOAD_MS') < ms('FAREHARBOR_OPEN_TIMEOUT_MS'));
  // The link: a new tab, the checked address only, and the funnel's two events.
  const link = /<a\s[^>]*data-external-newtab[^>]*>/.exec(page)[0];
  assert.match(link, /href=\{tabUrl\}/);
  assert.match(link, /target="_blank"/);
  assert.match(link, /rel="sponsored nofollow noopener"/);
  assert.match(page, /const tabUrl = booking && booking\.system === 'fareharbor' \? fareharborTabUrl\(booking\.widget, lang, entry\) : null;/);
  assert.match(page, /track\('ulkovaraus_blocked', \{ surface: entry\.src, .*system: 'fareharbor', reason: 'frame' \}\)/);
  assert.match(page, /track\('ulkovaraus_step', \{ surface: entry\.src, .*step: 'newtab' \}\)/);
});

test('FareHarbor: the two texts of the tab offer, in twelve languages', async () => {
  const { VARAA } = await import(new URL('../src/locales/varaa.ts', import.meta.url).href);
  assert.equal(Object.keys(VARAA).length, 12);
  // A no-break space keeps the last word from standing alone on the last line on a phone (the text at 360 px, the button at 390 px).
  assert.equal(VARAA.fi.blockedBody, 'Kalenteri ei auennut. Selaimesi estää luultavasti evästeet, joita kalenteri\u00A0tarvitsee.');
  assert.equal(VARAA.fi.openNewTab, 'Avaa varauskalenteri uudessa\u00A0välilehdessä');
  assert.equal(VARAA.en.blockedBody, 'The calendar did not open. Your browser is probably blocking cookies the calendar\u00A0needs.');
  assert.equal(VARAA.en.openNewTab, 'Open the booking calendar in a new tab');
  const seen = { body: new Set(), button: new Set() };
  for (const [lang, copy] of Object.entries(VARAA)) {
    for (const k of ['blockedBody', 'openNewTab']) {
      assert.ok(copy[k] && copy[k].trim() === copy[k], `${lang}.${k}`);
      // No middle-dot chain, no dash used as punctuation, no placeholder.
      assert.doesNotMatch(copy[k], / · | - | – | — |[—–]|\{/, `${lang}.${k}`);
    }
    // The button is not the first button's text again, and the body is not the general "did not open" line.
    assert.notEqual(copy.openNewTab, copy.open, lang);
    assert.notEqual(copy.blockedBody, copy.failed, lang);
    assert.ok(copy.blockedBody.length <= 190 && copy.openNewTab.length <= 60, lang);
    seen.body.add(copy.blockedBody);
    seen.button.add(copy.openNewTab);
  }
  // Every language has its own text (none left in another language).
  assert.equal(seen.body.size, 12);
  assert.equal(seen.button.size, 12);
});

test('FareHarbor: the page policy lets its frame on the booking page only, and no script of its', () => {
  const headers = readFileSync(`${root}public/_headers`, 'utf8').replace(/\r/g, '');
  const lines = headers.split('\n');
  for (const path of ['/varaa/*', '/:lang/varaa/*']) {
    const i = lines.indexOf(path);
    const b = [];
    for (let j = i + 1; j < lines.length && /^\s/.test(lines[j]); j++) b.push(lines[j].trim());
    const csp = b.find((l) => l.startsWith('Content-Security-Policy:'));
    const part = (name) => csp.split(';').map((s) => s.trim()).find((s) => s.startsWith(`${name} `)) ?? '';
    assert.match(part('frame-src'), / https:\/\/fareharbor\.com( |$)/, `${path}: frame-src`);
    assert.doesNotMatch(part('script-src'), /fareharbor/, `${path}: no FareHarbor script`);
    assert.doesNotMatch(part('connect-src'), /fareharbor/, `${path}: the page itself asks FareHarbor nothing`);
    assert.deepEqual([...new Set(csp.match(/https:\/\/[a-z0-9.*-]*fareharbor[a-z0-9.-]*/g))], ['https://fareharbor.com'], path);
    assert.ok(b.some((l) => l.startsWith('Permissions-Policy:') && /payment=\(self "https:\/\/widgets\.bokun\.io" "https:\/\/fareharbor\.com"\)/.test(l)), `${path}: payment`);
  }
  const outside = headers.replace(/# >>> LV-ULKOINEN-VARAUS[\s\S]*?# <<< LV-ULKOINEN-VARAUS/, '');
  assert.doesNotMatch(outside, /fareharbor/i);
});

test('sama hinta aikuisille ja lapsille sanotaan vain, kun rivi on yhdelle, ikäraja on alle 18 eikä lapsilla ole omaa hintaa', () => {
  const { samePriceForAll } = lib;
  const sled = [{ label: 'Sinkkukelkka yhdelle (18+)' }, { label: 'Tuplakelkka kahdelle yhteensä (18+)' }, { label: 'Rekikuljetus (8+)' }];
  assert.deepEqual(sled.map((r) => samePriceForAll(r.label, sled)), [false, false, true]);
  const kids = [{ label: 'Osallistuja (8+)' }, { label: 'Lapsi 4–12 v' }];
  assert.equal(samePriceForAll(kids[0].label, kids), false);
  assert.equal(samePriceForAll('Osallistuja', [{ label: 'Osallistuja' }]), false);
});

test('a trip of the portal\'s own calendar: framed in this site\'s address, and only the portal\'s own messages are read', () => {
  const { parsePortalBooking, portalFrameUrl, portalHeight, portalMessage } = lib;
  const raw = { product: { id: ID, booking: 'request', title: 'Huskysafari', lang: 'fi' }, texts: { de: { title: 'Huskysafari auf Deutsch' } } };
  assert.deepEqual(parsePortalBooking(raw, 'de'), { id: ID, title: 'Huskysafari auf Deutsch', mode: 'request' });
  assert.equal(parsePortalBooking(raw, 'fi').title, 'Huskysafari');
  for (const booking of ['off', 'external', undefined]) assert.equal(parsePortalBooking({ product: { ...raw.product, booking } }, 'fi'), null);
  assert.equal(portalFrameUrl(ID, entryOf('?src=hub&site=laplandactivities.fi&sid=act_home'), 'pt-BR'), `${PORTAL_ORIGIN}/varaa/${ID}?lang=pt&src=hub&site=laplandactivities.fi&sid=act_home`);
  assert.equal(portalFrameUrl(ID, entryOf(''), 'zh-CN'), `${PORTAL_ORIGIN}/varaa/${ID}?lang=zh&src=hub&site=laplandactivities.fi`);
  assert.deepEqual(portalMessage(PORTAL_ORIGIN, { type: 'lv-varaus:height', height: 1234.2 }), { type: 'height', height: 1234.2 });
  assert.deepEqual(portalMessage(PORTAL_ORIGIN, { type: 'lv-varaus:done', status: '<b>' }), { type: 'done', status: 'unknown' });
  for (const [o, d] of [['https://evil.test', { type: 'lv-varaus:close' }], [PORTAL_ORIGIN, 'lv-varaus:close'], [PORTAL_ORIGIN, { type: 'lv-varaus:height', height: -1 }]]) assert.equal(portalMessage(o, d), null);
  assert.deepEqual([portalHeight(10), portalHeight(1234.2), portalHeight(1e9)], [480, 1235, 12000]);
  const csp = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8').match(/frame-src [^;]*widgets\.bokun[^;]*/g);
  assert.equal(csp.length, 2);
  for (const c of csp) assert.ok(c.includes(PORTAL_ORIGIN));
});

test('the first-visit hint of the network menu does not cover the title of a booking in the frame', () => {
  assert.match(readFileSync(`${root}src/styles/varaus.css`, 'utf8'), /body:has\(\.vr-portaali\) \.lv-eco-hint \{ display: none; \}/);
  assert.match(readFileSync(`${root}src/shared/EcosystemMenu.tsx`, 'utf8'), /className=.*lv-eco-hint/, 'the hint still has this class');
});
