/**
 * Mitä tänään? Valinnan säännöt (src/shared/tanaan/saannot.ts) ja kalenterin luku (lue.ts). Aja: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

const juuri = (p) => new URL(`../src/shared/tanaan/${p}`, import.meta.url).href;
const { TANAAN_PAIKAT, TANAAN_RETKET } = await import(juuri('retket.ts'));
const { RAJAT, hetki, lahinPaikka, matkaKm, paivatAlkaen, saapisteet, suomenPaiva, valitse } = await import(juuri('saannot.ts'));
const { lahdotKalenterista, lueTanaan } = await import(juuri('lue.ts'));
const { GYG_AIKUINEN, GYG_TARKISTETTU } = await import(juuri('gygHinnat.ts'));
const { KAUPPA_RETKET } = await import(new URL('../src/data/kauppa.ts', import.meta.url).href);

const NYT = Date.parse('2026-12-28T06:00:00Z'); // maanantai klo 8.00 Suomen aikaa
const tunnit = (yli = {}) => Array.from({ length: 48 }, (_, i) => ({ t: new Date(NYT + i * 3_600_000).toISOString(), temp: -8, feels: -10, wind: 2, cloud: 80, rain: 0, ...yli }));
const taivas = (pct) => Array.from({ length: 40 }, (_, i) => ({ t: new Date(NYT + i * 3_600_000).toISOString(), pct }));
const L = (id, pv, klo, aikuinen, yli = {}) => ({ id, pv, klo, paikkoja: 8, aikuinen, lapsi: null, ...yli });
const vastaus = (lahdot, yli = {}) => ({ luettu: new Date(NYT - 5 * 60_000).toISOString(), lahdot, luetut: TANAAN_RETKET.map((r) => r.id), saa: { rovaniemi: tunnit(), levi: tunnit(), yllas: tunnit(), ruka: tunnit(), pyha: tunnit() }, revontulet: { rovaniemi: taivas(10) }, ...yli });
const ROI = TANAAN_PAIKAT.rovaniemi;
const syyt = (t) => t.ehdotukset.map((e) => `${e.syy}:${e.retki.id}:${e.paivia}`);

const T = '2026-12-28'; const H = '2026-12-29';
const PERUS = [L('195392', T, '14:00', 89, { lapsi: 69 }), L('300556', T, '13:45', 87, { lapsi: 58 }), L('437502', T, '11:00', 189, { lapsi: 142 }), L('509765', H, '08:00', 255), L('349531', H, '08:00', 145, { lapsi: 109 })];

test('jokainen retki on kaupassa samalla tunnuksella, ja lähtöpaikka on paikkakunnan lähellä', () => {
  for (const r of TANAAN_RETKET) {
    const k = KAUPPA_RETKET.find((x) => x.id === r.id || x.kestot?.some((m) => m.id === r.id));
    assert.ok(k, r.id);
    // Eri mittaisina myytävä retki on kaupassa yksi kortti, ja täällä sen lähdöt tiedetään samaksi retkeksi.
    if (k.kestot) assert.equal(r.sama ?? r.id, k.id, r.id);
    assert.equal(k.paikat[0], r.paikka === 'pyha' ? 'pyha-luosto' : r.paikka);
    if (k.kesto) assert.equal(k.kestot ? k.kestot.find((m) => m.id === r.id).min : k.kesto[0], r.kesto, `${k.nimi}: kesto eri kuin kaupassa`);
    assert.ok(matkaKm(TANAAN_PAIKAT[r.paikka], r) <= 40, k.nimi);
  }
});

test('kolme retkeä, kolme eri syytä, sama retki vain kerran', () => {
  const t = valitse(vastaus(PERUS), ROI, NYT);
  assert.deepEqual(syyt(t), ['edullisin:300556:0', 'saa:437502:0', 'lapset:195392:0']);
  assert.deepEqual([t.tanaan, t.huomenna, t.halvin], [3, 2, 87]);
});

test('alkaen-hinta on saman päivän hinta kuin lähtöjen määrä', () => {
  const t = valitse(vastaus([L('195392', T, '14:00', 89), L('300556', H, '13:45', 87)]), ROI, NYT);
  assert.deepEqual([t.tanaan, t.huomenna, t.halvin], [1, 1, 89]);
  const h = valitse(vastaus([L('195392', H, '14:00', 89), L('300556', H, '13:45', 87)]), ROI, NYT);
  assert.deepEqual([h.tanaan, h.huomenna, h.halvin], [0, 2, 87]);
});

test('sama retki eri mittaisina on vain yhdessä kortissa', () => {
  const t = valitse(vastaus([L('1107170', T, '12:00', 120, { lapsi: 95 }), L('1107156', T, '13:00', 170, { lapsi: 115 }), L('1106609', T, '14:00', 130), L('1134130', H, '18:00', 185)]), TANAAN_PAIKAT.ruka, NYT);
  const ids = t.ehdotukset.map((e) => e.retki.id);
  assert.ok(ids.includes('1107170') && !ids.includes('1107156'), ids.join());
});

test('vain vapaat lähdöt, joihin ehtii', () => {
  // Lähtöön on alle 90 minuuttia tai paikat ovat loppu: ei kelpaa.
  assert.deepEqual(syyt(valitse(vastaus([L('195392', T, '09:29', 89), L('300556', T, '13:45', 87, { paikkoja: 0 })]), ROI, NYT)), []);
  assert.deepEqual(syyt(valitse(vastaus([L('195392', T, '09:30', 89)]), ROI, NYT)).map((s) => s.split(':')[1]), ['195392']);
});

test('hinta näkyy vain, kun se on sama järjestäjällä ja varaussivulla, eikä muu retki ole edullisin', () => {
  // Jääkarting on kalenterissa halvempi kuin varaussivulla: retki on mukana, mutta ilman hintaa.
  assert.ok(GYG_AIKUINEN['495459'] > 95);
  const levi = { lat: 67.8, lng: 24.8 };
  const t = valitse(vastaus([L('495459', T, '12:00', 95)]), levi, NYT);
  assert.deepEqual([syyt(t)[0], t.ehdotukset[0].hinta, t.halvin], ['saa:495459:0', null, null]);
  const r = valitse(vastaus([L('195392', T, '14:00', GYG_AIKUINEN['195392']), L('437502', T, '11:00', 20)]), ROI, NYT);
  assert.deepEqual([syyt(r)[0], r.ehdotukset[0].hinta, r.halvin], ['edullisin:195392:0', GYG_AIKUINEN['195392'], GYG_AIKUINEN['195392']]);
  // Yli kahdeksan päivää vanha tarkistus ei kelpaa.
  const nyt = Date.parse(`${GYG_TARKISTETTU}T06:00:00Z`) + 9 * 86_400_000; const pv = suomenPaiva(new Date(nyt));
  const v = { ...vastaus([L('195392', pv, '14:00', GYG_AIKUINEN['195392'])], { saa: {} }), luettu: new Date(nyt - 60_000).toISOString() };
  assert.deepEqual(valitse(v, ROI, nyt).ehdotukset.map((e) => e.hinta), [null]);
});

test('yli 15 minuuttia vanhaa lukua ei näytetä vapaana', () => {
  const v = vastaus(PERUS);
  assert.equal(valitse({ ...v, luettu: new Date(NYT - (RAJAT.luettuMin + 1) * 60_000).toISOString() }, ROI, NYT).ehdotukset.length, 0);
  assert.equal(valitse({ ...v, luettu: 'rikki' }, ROI, NYT).ehdotukset.length, 0);
  assert.equal(valitse(null, ROI, NYT).ehdotukset.length, 0);
});

test('kun tänään ei ole vapaata, näytetään huomisen ja sitten viikon ensimmäinen', () => {
  const t = valitse(vastaus([L('300556', H, '13:45', 87), L('437502', '2026-12-31', '11:00', 189), L('195392', '2027-01-04', '14:00', 20)]), ROI, NYT);
  assert.deepEqual(syyt(t)[0], 'edullisin:300556:1');
  assert.ok(syyt(t).includes('lapset:437502:3'));
  assert.ok(!syyt(t).some((s) => s.includes('195392')), 'yli viikon päässä oleva lähtö ei kelpaa');
});

test('liian kaukana oleva retki jää pois', () => {
  assert.equal(valitse(vastaus(PERUS), TANAAN_PAIKAT.levi, NYT).ehdotukset.length, 0);
  assert.equal(lahinPaikka({ lat: 66.6, lng: 25.6 }), 'rovaniemi');
  assert.equal(lahinPaikka({ lat: 60.17, lng: 24.94 }), null);
});

test('lapsille vain tiedetty ikäraja, lyhyt retki ja päivälähtö', () => {
  const lapset = (l) => valitse(vastaus([L('495459', T, '12:00', 5), ...l]), { lat: 67.8, lng: 24.8 }, NYT).ehdotukset.find((e) => e.syy === 'lapset')?.retki.id ?? null;
  assert.equal(lapset([L('654057', T, '11:30', 145, { lapsi: 95 })]), '654057');
  assert.equal(lapset([L('654057', T, '17:30', 145)]), null, 'liian myöhään');
  assert.equal(lapset([L('654057', T, '11:30', 145, { paikkoja: 2 })]), null, 'perheelle ei ole tilaa');
});

test('puuttuvan syyn paikalla on seuraava vapaa lähtö', () => {
  const t = valitse(vastaus([L('509765', T, '10:00', 255), L('349531', T, '10:30', 145), L('486232', T, '12:30', 115)], { saa: {} }), ROI, NYT);
  assert.deepEqual(syyt(t), ['edullisin:349531:0', 'ensin:509765:0', 'ensin:486232:0']);
});

test('sää ratkaisee: tuulessa metsään, kirkkaalla pakkasella avoimelle, revontulille vain hyvällä mahdollisuudella', () => {
  const [metsa, avoin, revontuli] = ['437502', '195392', '1120706'].map((id) => TANAAN_RETKET.find((r) => r.id === id));
  const p = (r, saa, pct = 0) => saapisteet(r, tunnit(saa), taivas(pct), NYT + 3_600_000);
  assert.ok(p(metsa, { wind: 11 }).pisteet > p(avoin, { wind: 11 }).pisteet);
  assert.ok(p(avoin, { cloud: 10 }).pisteet > p(metsa, { cloud: 10 }).pisteet);
  assert.equal(p(metsa, { wind: 11 }).syy.laji, 'tuuli');
  assert.equal(p(metsa, { feels: -25, temp: -22 }).syy.laji, 'pakkanen');
  assert.deepEqual([p(revontuli, {}, 20).pisteet, p(revontuli, {}, 45).syy], [0, { laji: 'revontulet', pct: 45 }]);
  assert.ok(p(revontuli, {}, 45).pisteet > p(metsa, {}).pisteet);
  assert.equal(saapisteet(metsa, [], [], NYT).pisteet, 0, 'ilman ennustetta ei väitetä mitään');
});

test('kellonajat ovat Suomen aikaa talvella ja kesällä', () => {
  assert.equal(new Date(hetki('2026-12-28', '08:30')).toISOString(), '2026-12-28T06:30:00.000Z');
  assert.equal(new Date(hetki('2026-07-01', '08:30')).toISOString(), '2026-07-01T05:30:00.000Z');
  assert.equal(suomenPaiva(new Date('2026-12-28T22:30:00Z')), '2026-12-29');
  assert.deepEqual(paivatAlkaen('2026-12-31', 3), ['2026-12-31', '2027-01-01', '2027-01-02']);
});

const PAIVA = (yli = {}) => ({
  dateObj: Date.parse(`${T}T00:00:00Z`), activityAvailabilityStatus: 'AVAILABLE',
  totalPriceByRate: [
    { rateId: 1, priceDetails: { amount: 158, currency: 'EUR' }, priceByPricingCategory: [{ pricingCategoryId: 40356, categoryPrice: '€89.00' }, { pricingCategoryId: 1231049, categoryPrice: '€69.00' }] },
    { rateId: 2, priceDetails: { amount: 98, currency: 'EUR' }, priceByPricingCategory: [{ pricingCategoryId: 40356, categoryPrice: '€59.00' }, { pricingCategoryId: 1231049, categoryPrice: '€39.00' }] },
  ],
  availabilities: [
    { activityAvailability: { startTime: '08:30', availabilityStatus: 'AVAILABLE', ratesAvailable: [1] }, availabilityCount: 7, closed: false },
    { activityAvailability: { startTime: '14:00', availabilityStatus: 'AVAILABLE', ratesAvailable: [1] }, availabilityCount: 9999, closed: false },
    { activityAvailability: { startTime: '16:00', availabilityStatus: 'SOLD_OUT', ratesAvailable: [1] }, availabilityCount: 0, closed: false },
    { activityAvailability: { startTime: '17:00', availabilityStatus: 'AVAILABLE', ratesAvailable: [1] }, availabilityCount: 4, closed: true },
  ],
  ...yli,
});
const KAL = (...paivat) => ({ calendar: { weeks: [{ days: paivat }] } });

test('kalenterista luetaan vain vapaat lähdöt ja niiden oma hinta', () => {
  const r = TANAAN_RETKET.find((x) => x.id === '195392');
  assert.deepEqual(lahdotKalenterista(r, KAL(PAIVA()), [T]), [
    { id: '195392', pv: T, klo: '08:30', paikkoja: 7, aikuinen: 89, lapsi: 69 },
    { id: '195392', pv: T, klo: '14:00', paikkoja: null, aikuinen: 89, lapsi: 69 },
  ]);
  assert.deepEqual(lahdotKalenterista(r, KAL(PAIVA({ activityAvailabilityStatus: 'SOLD_OUT' })), [T]), []);
  assert.deepEqual(lahdotKalenterista(r, KAL(PAIVA()), [H]), []);
  for (const outo of [null, {}, { calendar: null }, KAL(null, { dateObj: 'x' }), KAL(PAIVA({ totalPriceByRate: [] }))]) assert.deepEqual(lahdotKalenterista(r, outo, [T]), []);
});

test('yhden kalenterin virhe ei vie muita, eikä puuttuvaa arvata', async () => {
  const hae = async (u) => {
    if (u.includes('/activity/81868/')) return Response.json(KAL(PAIVA()));
    if (u.includes('/api/weather')) return Response.json({ forecast: tunnit() });
    if (u.includes('/api/aurora-tonight')) return Response.json({ places: [{ slug: 'rovaniemi', hours: [{ t: new Date(NYT).toISOString(), pct: 12 }], nights: [{ night: H, pct: 40 }] }] });
    if (u.includes('/activity/383949/')) throw new Error('ei yhteyttä');
    return new Response('', { status: 503 });
  };
  const v = await lueTanaan(hae, new Date(NYT));
  assert.deepEqual([v.luetut, v.lahdot.length, v.revontulet.rovaniemi.length], [['195392'], 2, 9]);
  assert.equal(valitse(v, ROI, NYT).ehdotukset[0].retki.id, '195392');
});
