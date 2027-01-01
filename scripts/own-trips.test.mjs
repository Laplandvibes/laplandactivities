/**
 * [LV-OMAT-RETKET] The trips local companies sell through LaplandVibes: what is listed, in which words and where the button goes.
 * Run: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const { TRIP_CATEGORIES, inOrder, parseTrips, tripHref, tripInSeason, tripsOfCategory, tripsOfDestination } = await import(new URL('../src/lib/ownTrips.ts', import.meta.url).href);

const P = 'https://yrittaja.laplandvibes.com';
const ID = '11111111-1111-4111-8111-111111111111';
const trip = (over = {}) => ({
  id: ID, lang: 'fi', category: 'snowmobile', dest: 'Kilpisjärvi', title: 'Kolmen valtakunnan rajapyykki', summary: 'Retki rajalle.', durationMinutes: 180,
  seasonFrom: 11, seasonTo: 5, pricing: 'person', prices: [{ label: 'Aikuinen', cents: 20500 }, { label: 'Lapsi 4–11 v', cents: 9000 }],
  images: [`${P}/media/products/a.jpg`], company: { name: 'Yritys Oy', businessId: '1234567-1' }, booking: 'external',
  texts: { en: { title: 'Border of Three Countries', summary: 'A trip to the border.' } }, ...over,
});
const read = (over, lang = 'fi') => parseTrips({ activities: [trip(over)] }, lang);

test('a trip is read in the reader language, with the price an adult pays', () => {
  assert.equal(read()[0].title, 'Kolmen valtakunnan rajapyykki');
  assert.equal(read()[0].fromCents, 20500);
  const en = read({}, 'en')[0];
  assert.deepEqual([en.title, en.summary, en.textLang], ['Border of Three Countries', 'A trip to the border.', 'en']);
  // no translation into the reader's language: the English one, else the company's own words, and the page says in which language they are
  const de = read({}, 'de')[0];
  assert.deepEqual([de.title, de.summary, de.textLang], ['Border of Three Countries', 'A trip to the border.', 'en']);
  const own = read({ texts: {} }, 'de')[0];
  assert.deepEqual([own.title, own.summary, own.textLang], ['Kolmen valtakunnan rajapyykki', 'Retki rajalle.', 'fi']);
  // a half translation is filled from the English one, and one without a name does not count
  const en2 = { title: 'Border of Three Countries', summary: 'A trip to the border.' };
  const half = read({ texts: { en: en2, de: { title: 'Dreiländereck' }, fr: { summary: 'Sans nom.' } } }, 'de')[0];
  assert.deepEqual([half.title, half.summary, half.textLang], ['Dreiländereck', 'A trip to the border.', 'de']);
  assert.equal(read({ texts: { en: en2, fr: { summary: 'Sans nom.' } } }, 'fr')[0].title, 'Border of Three Countries');
  // the same rule as on the booking page: a sum for two is halved, and only when the label surely says it
  const two = read({ prices: [{ label: 'Tuplakelkka kahdelle yhteensä (18+)', cents: 30000 }, { label: 'Sinkkukelkka yhdelle (18+)', cents: 20500 }] })[0];
  assert.deepEqual([two.fromCents, two.per], [15000, 'person']);
});

test("the child's price and its ages come from the company's own rows, and a group's price has none", () => {
  assert.deepEqual(read()[0].child, { cents: 9000, ages: '4–11' });
  const child = (prices, over = {}) => read({ prices, ...over })[0].child;
  assert.equal(child([{ label: 'Aikuinen', cents: 20500 }]), null);
  assert.equal(child([{ label: 'Aikuinen', cents: 20500 }, { label: 'Lapsi alle 4 v', cents: 0 }]), null);
  assert.deepEqual(child([{ label: 'Aikuinen', cents: 20500, who: 'adult' }, { label: 'Nuori 12-17 v', cents: 15000, who: 'youth' }, { label: 'Lapsi', cents: 9000, who: 'child' }]), { cents: 9000, ages: null });
  assert.equal(child([{ label: 'Ryhmä', cents: 50000 }, { label: 'Lapsi 4–11 v', cents: 9000 }], { pricing: 'group' }), null);
});

test('only a whole, bookable trip with a seller and a picture of the portal is listed', () => {
  for (const bad of [{ booking: 'off' }, { booking: 'x' }, { images: [] }, { images: ['https://evil.example/media/products/a.jpg'] }, { images: [`${P}/media/products/../../x.jpg`] },
    { company: { name: 'Yritys Oy', businessId: null } }, { company: null }, { category: 'golf' }, { title: ' ' }, { id: '../x' }]) {
    assert.equal(read(bad).length, 0, JSON.stringify(bad));
  }
  for (const junk of [null, {}, { activities: 'x' }, { activities: [null, 1] }]) assert.deepEqual(parseTrips(junk, 'fi'), []);
  assert.equal(read({ prices: [] })[0].fromCents, null);
});

test('a trip shows on its place and on the page of its kind, and a place without a page stays on the trips page', () => {
  const at = (dest, category = 'husky') => parseTrips({ activities: [trip({ dest, category })] }, 'fi');
  assert.equal(tripsOfDestination(at('Levi'), 'levi').length, 1);
  assert.equal(tripsOfDestination(at('Luosto'), 'pyha-luosto').length, 1);
  assert.equal(tripsOfDestination(at('Kuusamo'), 'ruka').length, 1);
  // Old Pine (Keminmaa) on Tornion, Haaparannan ja Kemin sivulla: Keminmaa on niiden välissä.
  assert.equal(tripsOfDestination(at('Keminmaa'), 'tornio').length, 1);
  for (const slug of ['levi', 'rovaniemi', 'inari', '']) assert.equal(tripsOfDestination(at('Kilpisjärvi'), slug).length, 0);
  assert.equal(tripsOfDestination(at('constructor'), 'levi').length, 0);
  assert.equal(tripsOfCategory(at('Levi', 'aurora'), 'northern-lights').length, 1);
  assert.equal(tripsOfCategory(at('Levi', 'other'), 'adventure').length, 0);
  // every page named in the two tables is a page of the site
  const src = readFileSync(`${root}src/lib/ownTrips.ts`, 'utf8');
  const named = (name) => [...new Set([...new RegExp(`${name}[^=]*= \\{([\\s\\S]*?)\\n\\};`).exec(src)[1].matchAll(/: "([a-z-]+)"/g)].map((m) => m[1]))];
  const slugs = (file) => [...readFileSync(`${root}src/data/${file}.ts`, 'utf8').matchAll(/^\s+slug: '([a-z-]+)'/gm)].map((m) => m[1]);
  for (const s of named('PLACE_PAGE')) assert.ok(slugs('destinations').includes(s), s);
  for (const s of named('CATEGORY_PAGE')) assert.ok(slugs('categories').includes(s), s);
});

test('what can be done now comes first; a season may run over the new year', () => {
  assert.ok(tripInSeason({ seasonFrom: 11, seasonTo: 5 }, 1));
  assert.ok(!tripInSeason({ seasonFrom: 11, seasonTo: 5 }, 7));
  assert.ok(tripInSeason({ seasonFrom: null, seasonTo: null }, 7));
  const [a, b] = [{ id: 'kesä', seasonFrom: 6, seasonTo: 8 }, { id: 'talvi', seasonFrom: 12, seasonTo: 4 }];
  assert.deepEqual(inOrder([a, b], 1).map((x) => x.id), ['talvi', 'kesä']);
  assert.deepEqual(inOrder([a, b], 7).map((x) => x.id), ['kesä', 'talvi']);
});

test('the button: this site\'s booking page in the reader language, or the portal\'s window; the report says which site and page', () => {
  const fi = (p) => `/fi${p}`;
  assert.equal(tripHref({ id: ID, booking: 'external' }, 'fi', fi, 'dest_pyha-luosto'), `/fi/varaa/${ID}?src=hub&site=laplandactivities.fi&sid=act_dest_pyha_luosto`);
  assert.equal(tripHref({ id: ID, booking: 'request' }, 'pt-BR', fi, 'home'), `${P}/varaa/${ID}?lang=pt&src=hub&site=laplandactivities.fi&sid=act_home`);
});

test('the texts: twelve languages, every key filled, the placeholders kept, every kind named', async () => {
  const { RETKET } = await import(new URL('../src/locales/retket.ts', import.meta.url).href);
  assert.equal(Object.keys(RETKET).length, 12);
  for (const [lang, t] of Object.entries(RETKET)) {
    assert.deepEqual(Object.keys(t), Object.keys(RETKET.en), lang);
    for (const c of TRIP_CATEGORIES) assert.ok(t.cat[c]?.trim(), `${lang}.${c}`);
    for (const [k, v] of Object.entries(t)) if (typeof v === 'string') { assert.ok(v.trim(), `${lang}.${k}`); assert.doesNotMatch(v, /—/, `${lang}.${k}`); }
    assert.match(t.all, /\{n\}/, lang); assert.match(t.perPerson, /\{price\}/, lang); assert.match(t.perGroup, /\{price\}/, lang); assert.match(t.bookAria, /\{title\}/, lang);
    assert.match(t.childAges, /\{ages\}/, lang); assert.match(t.show, /\{x\}/, lang);
  }
});

test('the unsold advertising place is drawn only in the preview for businesses, below the trips', () => {
  const page = readFileSync(`${root}src/pages/LocalToursPage.tsx`, 'utf8');
  assert.match(page, /preview = params\.get\('esikatselu'\) === '1'/);
  assert.match(page, /if \(!ad && \(!preview \|\| !adLocaleEnabled\(lang\)\)\) return null;/);
  assert.equal((page.match(/<ListAd /g) ?? []).length, 1);
  assert.ok(page.indexOf('<ListAd ') > page.indexOf('shown.map('), 'below the trips');
});

test('the trips page is in twelve languages, noindex and outside the sitemap', () => {
  const app = readFileSync(`${root}src/App.tsx`, 'utf8');
  assert.equal((app.match(/path="(\/[a-z]{2})?\/local-tours" element=\{<LocalToursPage \/>\}/g) ?? []).length, 12);
  const routes = JSON.parse(readFileSync(`${root}scripts/routes.json`, 'utf8'));
  const r = (Array.isArray(routes) ? routes : routes.routes).find((x) => x.path === '/local-tours');
  assert.match(r.robots, /noindex/); assert.equal(r.noSitemap, true);
  assert.equal(Object.keys(r.fallbackTitleByLang).length, 12);
});

// Hero 18.12.2026: esimerkkiretket eivät saa näkyä julkisella sivulla, ja osion on oltava piilossa, kun rajapinnassa ei ole retkiä.
test("without approved trips nothing is listed, whatever the portal answers", () => {
  for (const body of [{ activities: [] }, {}, null, undefined, [], "", { activities: null }, { activities: [{}] }, { error: "x" }]) {
    assert.deepEqual(parseTrips(body, "fi"), [], JSON.stringify(body));
  }
});

test("the pages draw the section only from the portal's list, and the component draws nothing for an empty one", async () => {
  const { readFile, readdir } = await import("node:fs/promises");
  const src = new URL("../src/", import.meta.url);
  const osio = await readFile(new URL("components/OwnTrips.tsx", src), "utf8");
  assert.match(osio, /if \(trips\.length === 0\) return null;/);
  const etusivu = await readFile(new URL("pages/Home.tsx", src), "utf8");
  assert.match(etusivu, /omat: own\.length > 0 && \(/);
  assert.match(etusivu, /const own = useOwnTrips\(lang\)\.trips;/);
  for (const nimi of (await readdir(src, { recursive: true })).filter((n) => /\.tsx?$/.test(n))) {
    assert.doesNotMatch(await readFile(new URL(nimi.replaceAll("\\", "/"), src), "utf8"), /esikatselu-retket|Kilpissafarit/, nimi);
  }
});
