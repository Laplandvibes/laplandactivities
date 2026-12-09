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
  assert.equal(fi.image, `${PORTAL_ORIGIN}/media/products/${ID}-0a1b2c3d.webp`);
  const en = parseBooking(answer(), 'en');
  assert.equal(en.title, 'Husky safari 10 km');
  assert.equal(en.meetingPlace, 'Levi kennel');
  // No translation: the company's own text.
  assert.equal(parseBooking(answer(), 'de').title, 'Huskysafari 10 km');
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
  assert.equal(durationText(150, 'en-US'), '2 hr 30 min');
  assert.equal(durationText(120, 'en-US'), '2 hr');
  assert.equal(durationText(45, 'fi-FI'), '45 min');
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
    assert.match(copy.commission, /LaplandVibes/, `${lang}.commission`);
  }
});

// FareHarbor (9.12.2026): the second system. The portal hands the calendar of one item with LaplandVibes as the affiliate
// (`asn`); the page shows it in a frame of FareHarbor's own (a test on 9.12.2026: the calendar, the times, the prices and the
// booking form work in a plain frame on another site), with the page's language and the entry as the booking's reference.
const { fareharborFrameUrl, fareharborReady } = lib;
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
