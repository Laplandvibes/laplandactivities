/**
 * Retkikauppa: mitä haku löytää, missä järjestyksessä, ja mitä näytetään, kun osumia ei ole. Aja: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const juuri = (p) => new URL(`../${p}`, import.meta.url).href;
const polku = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const { KAUPPA_LAJIT, KAUPPA_PAIKAT, KAUPPA_RETKET } = await import(juuri('src/data/kauppa.ts'));
const { KAUPPA_SUOSIO } = await import(juuri('src/data/kauppaSuosio.ts'));
const { KAUPPA_KUVAT, KUVA_RAJAUS } = await import(juuri('src/data/kauppaKuvat.ts'));
const { TOINEN_KUVA } = await import(juuri('src/data/tanaanKuvat.ts'));
const { TANAAN_RETKET } = await import(juuri('src/shared/tanaan/retket.ts'));
const { GYG_AIKUINEN, GYG_KORTTI, GYG_TARKISTETTU, GYG_VAIHTELEE } = await import(juuri('src/shared/tanaan/gygHinnat.ts'));
const { EI_VALINTOJA, HINTA_VOIMASSA_PV, hae, hinnatVoimassa, jarjesta, kaudella, kestoluokka, kirjoitaValinnat, lueValinnat, omaKortti, suodata, tuoteKortti, omatKortit } = await import(juuri('src/lib/kauppa.ts'));

const HINNAT = { 462526: 63, 300556: 87, 404948: 35, 654057: 145, 495459: 95, 790865: 179, 195392: 89, 1120706: 135 };
const kortit = KAUPPA_RETKET.map((r) => tuoteKortti(r, HINNAT[r.id] ?? null, KAUPPA_SUOSIO.indexOf(r.id)));
const v = (yli) => ({ ...EI_VALINTOJA, ...yli });
const omaRetki = (yli = {}) => ({ id: 'aaaaaaaa-1', category: 'snowmobile', dest: 'Kilpisjärvi', title: 'Retki', summary: null, textLang: 'fi', durationMinutes: 180, minAge: null, seasonFrom: 11, seasonTo: 5, fromCents: 20500, per: 'person', image: 'x', company: 'Yritys Oy', booking: 'external', ...yli });
const oma = (yli = {}) => omaKortti(omaRetki(yli), 0);

test('jokainen rivi on yksi tuote, jolla on nimi, laji ja paikka', () => {
  const ids = KAUPPA_RETKET.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length, 'sama tuote kahdesti');
  for (const r of KAUPPA_RETKET) {
    assert.match(r.id, /^\d{4,8}$/);
    assert.ok(r.nimi.length >= 8 && r.nimi.length <= 56, `nimi: ${r.nimi}`);
    // Verkoston tekstisäännöt: ei kaksoispistettä, ajatusviivaa eikä välipistettä nimessä (luku 1–20 on luku).
    assert.doesNotMatch(r.nimi.replace(/\d–\d/g, ''), /[:·–—|]/, r.nimi);
    assert.ok(r.lajit.length > 0 && r.lajit.every((l) => KAUPPA_LAJIT.includes(l)));
    assert.ok(r.paikat.length > 0 && r.paikat.every((p) => KAUPPA_PAIKAT.includes(p)));
    if (r.kesto) assert.ok(r.kesto[0] > 0 && r.kesto[1] >= r.kesto[0]);
    if (r.kk) assert.ok(r.kk.every((k) => k >= 1 && k <= 12));
  }
  // Sama retki eri mittaisina: lyhin ensin, jokaisella oma tuote, ja kortin oma tuote on yksi niistä.
  const mitat = KAUPPA_RETKET.filter((r) => r.kestot);
  assert.ok(mitat.length >= 2);
  for (const r of mitat) {
    assert.ok(r.kestot.length > 1 && r.kestot.some((k) => k.id === r.id), r.nimi);
    assert.deepEqual(r.kestot.map((k) => k.min), [...new Set(r.kestot.map((k) => k.min))].sort((a, b) => a - b), r.nimi);
    assert.deepEqual([...r.kesto], [r.kestot[0].min, r.kestot.at(-1).min], r.nimi);
  }
  const kaikki = KAUPPA_RETKET.flatMap((r) => (r.kestot ? r.kestot.map((k) => k.id) : [r.id]));
  assert.equal(new Set(kaikki).size, kaikki.length, 'sama tuote kahdessa kortissa');
  const nimet = KAUPPA_RETKET.map((r) => `${r.nimi}|${r.paikat[0]}`);
  assert.equal(new Set(nimet).size, nimet.length, 'kahdella saman paikan retkellä on sama nimi');
});

test('suosiojärjestyksessä on jokainen retki kerran', () => {
  assert.deepEqual([...KAUPPA_SUOSIO].sort(), KAUPPA_RETKET.map((r) => r.id).sort());
});

test('jokaisella retkellä ja lajilla on oma kuva, joka on olemassa', async () => {
  const s = readFileSync(polku('src/data/kauppaKuvat.ts'), 'utf8');
  const kuvat = [...s.matchAll(/'(\d{4,8})': '([^']+)'/g)];
  assert.deepEqual(kuvat.map((m) => m[1]).sort(), KAUPPA_RETKET.map((r) => r.id).sort());
  const tiedostot = [...s.matchAll(/'([^']+\.webp)'/g)].map((m) => m[1]);
  for (const t of tiedostot) assert.ok(existsSync(polku(`public${t}`)), `puuttuu: ${t}`);
  // Jääkartingista on yksi luvallinen kuva, ja kumpikin kartingretki näyttää siitä eri kohdan (KUVA_RAJAUS).
  const omat = tiedostot.filter((t) => t !== '/images/retket/jaakarting-radalla.webp');
  assert.equal(new Set(omat).size, omat.length, 'sama kuva kahdessa paikassa');
  assert.ok(tiedostot.length - omat.length === 2 && KUVA_RAJAUS['311913'].at !== KUVA_RAJAUS['495459'].at);
});

test('valinnat kulkevat osoitteessa edestakaisin, ja tuntematon arvo on sama kuin ei valintaa', () => {
  const a = v({ kind: 'husky', place: 'levi', month: 2, time: 'half', max: 150, sort: 'price' });
  assert.deepEqual(lueValinnat(kirjoitaValinnat(a)), a);
  assert.equal(kirjoitaValinnat(EI_VALINTOJA).toString(), '');
  assert.equal(kirjoitaValinnat(v({ kind: 'aurora' }), new URLSearchParams('utm_source=x&kind=husky')).toString(), 'utm_source=x&kind=aurora');
  assert.deepEqual(lueValinnat(new URLSearchParams('kind=norsu&place=helsinki&month=13&time=yo&max=7&sort=arpa')), EI_VALINTOJA);
});

test('kausi voi jatkua vuodenvaihteen yli', () => {
  assert.ok(kaudella([12, 3], 1) && kaudella([12, 3], 12) && !kaudella([12, 3], 7));
  assert.ok(kaudella([6, 9], 7) && !kaudella([6, 9], 12) && kaudella(null, 5));
});

test('kesto luokitellaan lyhimmän tarjolla olevan mukaan', () => {
  assert.deepEqual([[30, 30], [120, 120], [135, 135], [300, 300], [360, 360], [120, 240], null].map(kestoluokka), ['short', 'short', 'half', 'half', 'day', 'short', null]);
});

test('hintarajalla ovat vain retket, joiden hinta tiedetään', () => {
  const t = suodata(kortit, v({ max: 100 }));
  assert.ok(t.length === 5 && t.every((k) => k.hinta !== null && k.hinta <= 100));
});

test('halvin ensin, ilman hintaa olevat lopussa', () => {
  const h = jarjesta(kortit, 'price').map((k) => k.hinta);
  assert.deepEqual(h.slice(0, 8), [35, 63, 87, 89, 95, 135, 145, 179]);
  assert.ok(h.slice(8).every((x) => x === null));
});

test('suositelluissa hinnalliset ovat ensin ja lajit vaihtelevat', () => {
  const j = jarjesta(kortit, 'best');
  assert.ok(j.slice(0, 8).every((k) => k.hinta !== null));
  assert.deepEqual(j.slice(0, 4).map((k) => k.lajit[0]), ['husky', 'reindeer', 'aurora', 'snowmobile'], 'ensimmäinen rivi');
  const lajit = j.slice(8, 40).map((k) => k.lajit[0]);
  for (let i = 1; i < lajit.length; i++) assert.notEqual(lajit[i], lajit[i - 1], `kaksi samaa peräkkäin: ${lajit[i]}`);
  // Lajihaussa pelkät huskyretket ennen yhdistelmiä.
  const hu = hae(kortit, v({ kind: 'husky' })).osumat;
  const eka = hu.findIndex((k) => k.lajit[0] !== 'husky');
  assert.ok(eka > 5 && hu.slice(eka).every((k) => k.lajit[0] !== 'husky'));
});

test('omat retket ovat aina ensin, järjestyksestä riippumatta', () => {
  for (const sort of ['best', 'popular', 'price', 'time']) assert.equal(jarjesta([...kortit, oma()], sort)[0].avain, 'aaaaaaaa-1');
  assert.equal(hae([...kortit, oma()], v({ place: 'kilpisjarvi' })).osumat[0].avain, 'aaaaaaaa-1');
  assert.deepEqual(oma({ category: 'hiking', dest: 'Muonio' }).lajit, ['nature']);
  assert.deepEqual(oma({ dest: 'Muonio' }).paikat, []);
  // Kohdesivu ja haku vievät saman yrityksen retken samaan paikkaan.
  assert.deepEqual(oma({ dest: 'Keminmaa' }).paikat, ['tornio']);
  assert.equal(hae([...kortit, oma({ dest: 'Keminmaa', category: 'husky' })], v({ place: 'tornio', kind: 'husky', sort: 'price' })).osumat[0].avain, 'aaaaaaaa-1');
});

test('tyhjää listaa ei näytetä, ja sivu tietää, mistä valinnasta luovuttiin', () => {
  const a = hae(kortit, v({ kind: 'sauna', max: 50 }));
  assert.ok(a.lahin && a.osumat.length > 0 && a.osumat.every((k) => k.lajit.includes('sauna')));
  assert.deepEqual(a.luovuttu, ['max']);
  const b = hae(kortit, v({ kind: 'skiing', place: 'posio' }));
  assert.deepEqual([b.lahin, b.luovuttu], [true, ['place']]);
  // Jokaisella mahdollisella lajin, paikan ja kuukauden yhdistelmällä on jotain näytettävää.
  for (const kind of KAUPPA_LAJIT) for (const place of KAUPPA_PAIKAT) for (const month of [1, 4, 7, 10, 12]) assert.ok(hae(kortit, v({ kind, place, month })).osumat.length > 0, `${kind} ${place} ${month}`);
  const c = hae(kortit, EI_VALINTOJA);
  assert.deepEqual([c.lahin, c.osumat.length], [false, kortit.length]);
});

test('hinta on varaussivulta, jokainen kaupan tuotteesta, ja se vanhenee itsestään', () => {
  const tuotteet = new Set(KAUPPA_RETKET.flatMap((r) => (r.kestot ? r.kestot.map((k) => k.id) : [r.id])));
  for (const [id, euroa] of Object.entries(GYG_KORTTI)) assert.ok(tuotteet.has(id) && Number.isInteger(euroa) && euroa >= 10 && euroa <= 3000, `${id}: ${euroa}`);
  assert.ok(Object.keys(GYG_KORTTI).length >= tuotteet.size * 0.9, 'hinta puuttuu yli kymmenesosasta retkiä');
  const alku = Date.parse(`${GYG_TARKISTETTU}T00:00:00Z`);
  assert.deepEqual([0, HINTA_VOIMASSA_PV - 0.1, HINTA_VOIMASSA_PV + 0.1].map((pv) => hinnatVoimassa(alku + pv * 86_400_000)), [true, true, false]);
});

test('Mitä tänään -osan varaussivun hinta on sama kuin kaupassa, kun hinta ei vaihtele päivittäin', () => {
  for (const [id, euroa] of Object.entries(GYG_AIKUINEN)) if (!GYG_VAIHTELEE.has(id)) assert.equal(GYG_KORTTI[id], euroa, id);
});

test('yrityksen retken jokainen kesto on oma korttinsa omalla hinnallaan', () => {
  const r = (id, durationMinutes, fromCents) => omaRetki({ id, title: `Huskysafari, ${durationMinutes} min ajoa`, durationMinutes, fromCents, category: 'husky', dest: 'Rovaniemi' });
  const k = omatKortit([r('a', 30, 12500), r('b', 60, 17900)]);
  assert.deepEqual(k.map((x) => [x.avain, x.hinta, x.kesto]), [['a', 125, [30, 30]], ['b', 179, [60, 60]]]);
  // Hinnan mukaan lajiteltuna halvempi kumppanin retki ei ohita omaa, ja omat ovat keskenään halvimmasta alkaen.
  assert.deepEqual(jarjesta([...kortit, k[1], k[0]], 'price').slice(0, 2).map((x) => x.avain), ['a', 'b']);
});

test('kumppanin sama retki eri mittaisina löytyy kummallakin kestolla', () => {
  const kelkka = kortit.filter((k) => k.avain === 't1107299');
  assert.deepEqual(['short', 'half', 'day'].map((time) => suodata(kelkka, v({ time })).length), [1, 1, 0]);
  assert.deepEqual(kelkka[0].kestot, [120, 240]);
});

test('Mitä tänään -osan kuvat eivät ole etusivun korteissa', () => {
  const lyhin = (r) => GYG_KORTTI[r.kestot ? r.kestot[0].id : r.id] ?? null;
  const etusivu = jarjesta(KAUPPA_RETKET.map((r) => tuoteKortti(r, lyhin(r), KAUPPA_SUOSIO.indexOf(r.id))), 'best').slice(0, 12).map((k) => KAUPPA_KUVAT[k.tuote.id]);
  for (const r of TANAAN_RETKET) {
    const kuva = KAUPPA_KUVAT[TOINEN_KUVA[r.id]];
    assert.ok(kuva, r.id);
    assert.ok(!etusivu.includes(kuva), `${r.id}: ${kuva} on myös etusivun ruudukossa`);
  }
  // Kolmessa kortissa ei ole samaa kuvaa, kun retki on eri.
  const kuvat = new Map(TANAAN_RETKET.map((r) => [r.sama ?? r.id, TOINEN_KUVA[r.id]]));
  assert.equal(new Set(kuvat.values()).size, kuvat.size);
});

// Hero 1.1.2027: osio näytti huomaamatta Rovaniemen lähdöt, kun haussa oli paikka, josta lähtöjä ei lueta.
test('Mitä tänään seuraa haun paikkaa ja kuukautta, eikä väärän paikan lähtöjä näytetä sanomatta siitä', async () => {
  const { tanaanNayta, kokoLappi, eiTietoa } = await import('../src/lib/tanaanKauppa.ts');
  const nyt = Date.parse('2027-01-01T14:00:00Z');
  assert.deepEqual(tanaanNayta('levi', null, nyt), { tila: 'paikka', paikka: 'levi' });
  assert.deepEqual(tanaanNayta('pyha-luosto', null, nyt), { tila: 'paikka', paikka: 'pyha' });
  assert.equal(tanaanNayta(null, null, nyt).tila, 'kaikki');
  assert.deepEqual(tanaanNayta('tornio', null, nyt), { tila: 'lahin', paikka: 'rovaniemi' });
  assert.deepEqual(tanaanNayta('posio', null, nyt), { tila: 'lahin', paikka: 'ruka' });
  for (const p of ['saariselka', 'inari', 'kilpisjarvi', 'kirkkoniemi']) assert.equal(tanaanNayta(p, null, nyt).tila, 'piilo', p);
  assert.equal(tanaanNayta('levi', 1, nyt).tila, 'paikka');
  assert.equal(tanaanNayta('levi', 3, nyt).tila, 'piilo');
  // Viikko ulottuu seuraavaan kuukauteen.
  assert.equal(tanaanNayta('levi', 2, Date.parse('2027-01-29T10:00:00Z')).tila, 'paikka');
  const lahto = (id, pv, klo, paikkoja = 5) => ({ id, pv, klo, paikkoja, aikuinen: 100, lapsi: null });
  const v = { luettu: '2027-01-01T13:55:00Z', saa: {}, revontulet: {}, lahdot: [lahto('300556', '2027-01-02', '10:00'), lahto('654057', '2027-01-02', '12:00'), lahto('1107156', '2027-01-02', '12:00', 0), lahto('300556', '2027-01-01', '17:00')] };
  const k = kokoLappi(v, nyt);
  assert.equal(k.tanaan, 0);
  assert.equal(k.huomenna, 2);
  // Kun tietoa ei saada tai se on vanhaa, osio on piilossa. Haun ajan se näkyy.
  assert.equal(eiTietoa('haetaan', null, nyt), false);
  assert.equal(eiTietoa('virhe', null, nyt), true);
  assert.equal(eiTietoa('valmis', v, nyt), false);
  assert.equal(eiTietoa('valmis', v, nyt + 30 * 60_000), true);
});

test('kortin toinen tieto koskee oikeaa retkeä ja mahtuu puhelimen kapeaan korttiin', async () => {
  const { RETKI_LISATIETO } = await import('../src/data/retkiTiedot.ts');
  const { KAUPPA_RETKET } = await import('../src/data/kauppa.ts');
  const tunnetut = new Set(KAUPPA_RETKET.map((r) => r.id));
  for (const [id, tieto] of Object.entries(RETKI_LISATIETO)) {
    assert.ok(tunnetut.has(id), id);
    if (typeof tieto === 'number') assert.ok(tieto > 0 && tieto <= 18, id);
  }
});

test('jokaisella kielellä on sama rakenne kuin englannilla, jokaisen retken nimi ja samat täyttökohdat', async () => {
  const kielet = ['en', 'de', 'ja', 'es', 'ptBR', 'zhCN', 'ko', 'fr', 'it', 'nl', 'sv'];
  const lue = async (k) => (await import(`../src/locales/kauppa/${k}.ts`)).default;
  const avaimet = (o, p = '') => (o !== null && typeof o === 'object' ? Object.entries(o).filter(([k]) => k !== 'tarjollaTanaanYksi').flatMap(([k, v]) => avaimet(v, `${p}/${k}`)) : [p]);
  const en = await lue('en');
  for (const k of kielet) {
    const t = await lue(k);
    assert.deepEqual(avaimet(t).sort(), avaimet(en).sort(), k);
    for (const r of KAUPPA_RETKET) assert.ok(t.nimet[r.id]?.trim(), `${k} ${r.id} ${r.nimi}`);
    for (const m of new Set(KAUPPA_RETKET.flatMap((r) => (r.missa ? [r.missa.split(/, (?=lähtö )/)[0]] : [])))) assert.ok(t.missat[m], `${k} ${m}`);
    for (const s of Object.values(t.nimet)) assert.ok(!/[–—·]| retki|safari[a-z]*lla\b/.test(s.replace(/\d–\d/g, '')), `${k} ${s}`);
  }
});

test('otsikon sanajärjestys ja lähtöpaikka ovat kielen omat', async () => {
  const { paikkaTeksti, tulosOtsikko, kestoTeksti } = await import('../src/components/kauppa/apu.ts');
  const ja = (await import('../src/locales/kauppa/ja.ts')).default;
  const en = (await import('../src/locales/kauppa/en.ts')).default;
  const korouoma = KAUPPA_RETKET.find((r) => r.id === '349531');
  assert.equal(tulosOtsikko(en, '12 husky tours', 'in Levi', 'in February'), '12 husky tours in Levi in February');
  assert.equal(tulosOtsikko(ja, 'ハスキーツアー12件', 'レヴィの', '2月の'), '2月のレヴィのハスキーツアー12件');
  assert.equal(paikkaTeksti(korouoma, en), 'Posio, from Rovaniemi');
  assert.equal(paikkaTeksti(korouoma, en, 'rovaniemi'), 'Posio');
  assert.equal(paikkaTeksti(korouoma, en, 'posio'), 'from Rovaniemi');
  assert.equal(paikkaTeksti(KAUPPA_RETKET.find((r) => r.id === '462526'), en, 'rovaniemi'), null);
  assert.equal(kestoTeksti([135, 135], 'ja-JP'), '2時間15分');
  assert.equal(kestoTeksti([135, 135], 'fi-FI').replace(/\u00a0/g, ' '), '2 h 15 min');
});

test('retkilistalla on oma HTML jokaisella kielellä, samalla otsikolla kuin sivulla', async () => {
  const { readFileSync } = await import('node:fs');
  const d = JSON.parse(readFileSync(new URL('../scripts/routes.json', import.meta.url), 'utf8'));
  const r = (Array.isArray(d) ? d : d.routes).find((x) => x.path === '/tours');
  // Reitti rakennetaan vain kielille, joilla kauppa on julki (locales/kauppa.ts KAUPAN_KIELET).
  const julki = readFileSync(new URL('../src/locales/kauppa.ts', import.meta.url), 'utf8').match(/KAUPAN_KIELET: readonly Lang\[\] = \[([^\]]*)\]/)[1].match(/[\w-]+/g);
  assert.deepEqual(r.locales, julki.length === 12 ? undefined : julki);
  for (const [l, f] of Object.entries({ en: 'en', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'ptBR', 'zh-CN': 'zhCN', ko: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' })) {
    const t = (await import(`../src/locales/kauppa/${f}.ts`)).default;
    assert.equal(r.fallbackTitleByLang[l], t.lista.title, l);
    assert.equal(r.fallbackDescriptionByLang[l], t.lista.description, l);
  }
});

// Hero 1.1.2027: yksi asia rivillä ja yksi lyhyt lause nähtävyydestä, joka kielellä. Lippujen hinnat on luettu paikan omalta sivulta.
test('kohdesivun rivit ja nähtävyydet ovat joka kielellä, lyhyinä ja ilman mainoskieltä', async () => {
  const { NAHTAVAA, LIPUT, UUDET_KOHDESIVUT } = await import('../src/data/kohdeNahtavaa.ts');
  const { LAJI_RYHMAT } = await import('../src/data/lajiKauppa.ts');
  const idt = new Set([...Object.values(NAHTAVAA).flat().map((x) => x.id), ...Object.values(LAJI_RYHMAT).flat().flatMap((g) => g.paikat ?? [])]);
  for (const id of Object.keys(LIPUT)) assert.ok(idt.has(id), id);
  for (const f of ['paikatFi', 'en', 'de', 'ja', 'es', 'ptBR', 'zhCN', 'ko', 'fr', 'it', 'nl', 'sv']) {
    const t = (await import(`../src/locales/kauppa/${f}.ts`)).default;
    for (const k of UUDET_KOHDESIVUT) { assert.equal(t.rivit[k]?.length, 4, `${f} ${k}`); for (const r of t.rivit[k]) assert.ok(r.length <= 135, `${f} ${k} ${r.length}: ${r}`); }
    for (const id of idt) assert.ok(t.nahtavat[id]?.nimi && t.nahtavat[id].tieto.length <= 125, `${f} ${id} ${t.nahtavat[id]?.tieto.length}`);
    assert.ok(!/kiehtov|huipputaso|henkeäsalp|unohtumat|ainutlaatui|breathtaking|unforgettable|stunning/i.test(JSON.stringify(t.nahtavat)), f);
  }
});

test('seikkailusivu ei lupaa lajia, jota ei myydä', () => {
  const kielto = /ice climb|rafting|survival|jääkiip|koskenlasku|selviytymis|Eisklettern|isklättring|forsränning|överlevnadskurs|ijsklim|escalade|escalada|arrampicata|アイスクライミング|ラフティング|サバイバル講座|攀冰|漂流|빙벽|래프팅|서바이벌/i;
  const lue = (f) => readFileSync(polku(f), 'utf8');
  for (const l of ['en', 'fi', 'de', 'ja', 'es', 'ptBR', 'zhCN', 'ko', 'fr', 'it', 'nl', 'sv']) {
    const opas = lue(`src/data/guides.${l}.ts`); const i = opas.search(/\n\s+adventure: \{/); assert.ok(!kielto.test(opas.slice(i, opas.indexOf('\n    },', i))), `opas ${l}`);
    const d = l === 'en' ? /slug: 'adventure'[\s\S]*?description: (.*)/.exec(lue('src/data/categories.ts'))[1] : /"adventure": \{[^}]*\}/.exec(lue(`src/locales/data.gen.${l}.ts`))[0];
    assert.ok(!kielto.test(d), `kuvaus ${l} ${d}`);
  }
});

test('myyty kumppanipaikka on myös uudella kohdesivulla', () => {
  const s = readFileSync(polku('src/components/KohdeKauppa.tsx'), 'utf8');
  assert.match(s, /DESTINATION_PARTNERS\[slug\]/);
  assert.match(s, /data-destination-partner/);
});

test('sovelluskortti odottaa retkilistan loppua, ja hiihtokeskusten korteissa on talvi', async () => {
  const lue = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
  const koodi = lue('src/lib/retkilistaOhi.ts');
  for (const x of ['#retket', '[data-retkilista]', '#yopaikka-ja-auto', 'a[rel~="sponsored"]', '.mj-kortti', '[data-hahmo-ad]']) assert.ok(koodi.includes(x), x);
  assert.match(lue('src/components/BookingCTA.tsx'), /id="yopaikka-ja-auto"[^]*mj-kortti/);
  assert.match(lue('src/components/AppPromo.tsx'), /if \(!ohi\) return null;[^]*tiella \? \{ visibility: 'hidden' \}/);
  for (const p of ['src/pages/ToursPage.tsx', 'src/pages/LocalToursPage.tsx']) assert.match(lue(p), /data-retkilista/, p);
  for (const p of ['src/components/KohdeKauppa.tsx', 'src/components/LajiKauppa.tsx']) assert.match(lue(p), /id="retket"/, p);
  const nahtavaa = lue('src/data/kohdeNahtavaa.ts');
  const kuitit = lue('src/data/photoCredits.ts');
  for (const x of ['yllas', 'ruka', 'pyha']) {
    assert.ok(nahtavaa.includes(`/images/retket/rinne-${x}.webp`), x);
    assert.ok(kuitit.includes(`'/images/retket/rinne-${x}.webp'`), `${x}: kuvan kuitti`);
  }
});
