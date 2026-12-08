#!/usr/bin/env node
/**
 * [LV-HINNAT] Faktapaneelin hinnat järjestäjien omista lähteistä viikoittain (Vesa 8.12.2026: "A: viikkoluku").
 *
 * Paneelin hinta näkyy vain HINTA_TUORE_PV (7) päivää lukupäivästä (src/data/luottamus.ts), joten tämä
 * luku ajetaan kerran viikossa (Windowsin ajastin "LV Activities Hinnat", C:\Users\pesol\scripts\activities-hinnat\):
 * luku → src/data/hinnat.ts → commit + push → sivuston CI julkaisee. Jos luku jää väliin, hinta katoaa
 * paneelista itsestään eikä vanhaa hintaa näytetä.
 *
 * Lähteet ja lupa koneelle (mitattu 8.12.2026, robots.txt luettu jokaisesta):
 *   - Safartica: retken oma sivu, hinta sivun rakenteisessa tiedossa (JSON-LD Offer.price), yksinajon lisä
 *     tekstistä "Single drive supplement is N€". safartica.com/robots.txt kieltää vain /wp-admin/.
 *   - Arctic GM ja Lammintupa: järjestäjän sivulle upotettu Bókun-varauskalenteri. Kalenteri hakee hinnat
 *     osoitteesta widgets.bokun.io/widgets/…, jonka Bókunin robots.txt nimenomaan sallii ("Allow: /widgets").
 *     Yksi kutsu tuotteelle ja yksi kuukaudelle (tämä ja seuraava kuukausi), aikuisen hinta, vain vapaat
 *     lähdöt (AVAILABLE).
 *   - EI: Polar Lights Tours (FareHarbor). fareharbor.com/robots.txt kieltää /embeds/book/, /embeds/api/ ja
 *     /api/v1/, joten hintaa ei lueta koneella ja paneeli ohjaa järjestäjän sivulle.
 * Bottisuojausta ei kierretä: tarkistussivu, 403 tai 429 = luku epäonnistui, vanha rivi jää ja vanhenee.
 *
 * Pidätys: jos uusi hinta poikkeaa edellisestä yli 60 %, rivi jää ennalleen ja raportissa on "tarkista"
 * (sama raja kuin laplandgiftsin luettelossa). Käsin tarkistetun muutoksen läpäisy: --hyvaksy=<id>.
 *
 *   node scripts/lue-hinnat.mjs                      lukee ja tulostaa, ei kirjoita
 *   node scripts/lue-hinnat.mjs --kirjoita           kirjoittaa src/data/hinnat.ts (generoitu)
 *   node scripts/lue-hinnat.mjs --kirjoita --raportti=<tiedosto> [--hyvaksy=<id>]
 * Poistumiskoodi 0 = ok (myös pidätetyt raportissa), 3 = yksikään luku ei onnistunut.
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const juuri = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TIEDOSTO = path.join(juuri, 'src/data/hinnat.ts');
const MERKKI = '/*JSON*/';
const UA = 'Mozilla/5.0 (compatible; LaplandVibes-hintaluku/1.0; +https://laplandactivities.fi/how-we-compare/)';
const argv = process.argv.slice(2);
const kirjoita = argv.includes('--kirjoita');
const opt = (n) => (argv.find((a) => a.startsWith(`--${n}=`)) || '').split('=').slice(1).join('=');
const hyvaksy = new Set(opt('hyvaksy').split(',').filter(Boolean));
const PIDATYS = 0.6;

/** Kortti → lähde. Kanava = järjestäjän Bókun-varauskanava (sen omalta sivulta), tuote = Bókunin tuote. */
const RETKET = {
  'rov-aurora-snowmobile': { tapa: 'bokun', kanava: 'a49e5e42-748a-46dc-a9f3-faab670a5b7b', tuote: 1101809 },
  'ruk-husky': { tapa: 'bokun', kanava: '67ca850f-b2dc-462e-9ec5-a301e6c9b2c7', tuote: 383949 },
  'yll-snowmobile': { tapa: 'sivu', url: 'https://www.safartica.com/experience/escape-to-wilderness-full-day-snowmobile-safari-in-yllas/', lisa: true },
  'yll-aurora-hunt': { tapa: 'sivu', url: 'https://www.safartica.com/experience/seeking-northern-lights-photo-tour-yllas/' },
};

const tanaan = new Date().toISOString().slice(0, 10);
const tauko = (ms) => new Promise((r) => setTimeout(r, ms));

async function hae(url, init = {}) {
  for (let yritys = 1; yritys <= 3; yritys++) {
    const r = await fetch(url, { ...init, headers: { 'User-Agent': UA, ...(init.headers || {}) }, redirect: 'follow' });
    if (r.status === 429 || r.status >= 500) { if (yritys < 3) { await tauko(30_000 * yritys); continue; } }
    if (!r.ok) throw new Error(`${new URL(url).host} HTTP ${r.status}`);
    return r;
  }
  throw new Error(`${new URL(url).host}: ei vastausta`);
}

async function lueBokun({ kanava, tuote }) {
  const B = `https://widgets.bokun.io/widgets/${kanava}`;
  const a = (await (await hae(`${B}/activity/${tuote}?currency=EUR&lang=en_GB`, { headers: { Accept: 'application/json' } })).json()).activity;
  if (!a?.pricingCategories?.length) throw new Error('Bókun: tuotteella ei hintaluokkia');
  // Aikuinen = Bókunin oletusluokka; jos sitä ei ole merkitty, ensimmäinen luokka, jolla ei ole yläikärajaa alle 18.
  const aikuinen = a.pricingCategories.find((c) => c.defaultCategory)
    ?? a.pricingCategories.find((c) => !(c.maxAge > 0 && c.maxAge < 18)) ?? a.pricingCategories[0];
  const sid = randomUUID();
  const nyt = new Date();
  const kuukaudet = [0, 1].map((n) => { const d = new Date(Date.UTC(nyt.getUTCFullYear(), nyt.getUTCMonth() + n, 1)); return [d.getUTCFullYear(), d.getUTCMonth() + 1]; });
  const paivat = [];
  for (const [v, k] of kuukaudet) {
    await tauko(1500);
    const r = await hae(`${B}/activity/${tuote}/${v}/${k}?currency=EUR&sessionId=${sid}&lang=en_GB`, {
      method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ pricingCategories: [{ id: aikuinen.id, quantity: 1 }] }),
    });
    const cal = (await r.json()).calendar;
    if (!cal?.weeks) throw new Error('Bókun: kalenterin muoto muuttui');
    for (const d of cal.weeks.flatMap((w) => w.days)) {
      if (d.activityAvailabilityStatus !== 'AVAILABLE') continue;
      const summat = (d.totalPriceByRate || []).map((x) => x?.priceDetails?.amount).filter((n) => typeof n === 'number' && n > 0);
      if (!summat.length) continue;
      const pv = new Date(d.dateObj).toISOString().slice(0, 10);
      if (pv < tanaan) continue;
      paivat.push({ pv, hinta: Math.min(...summat), valuutta: d.totalPriceByRate[0].priceDetails.currency });
    }
  }
  if (!paivat.length) return { tila: 'ei lähtöjä', luokka: aikuinen.fullTitle ?? aikuinen.title };
  if (paivat.some((p) => p.valuutta !== 'EUR')) throw new Error('Bókun: valuutta ei ole EUR');
  const hinnat = paivat.map((p) => p.hinta);
  return {
    tila: 'ok', min: Math.min(...hinnat), max: Math.max(...hinnat),
    alku: paivat[0].pv, loppu: paivat[paivat.length - 1].pv, lahtoja: paivat.length,
    luokka: aikuinen.fullTitle ?? aikuinen.title, jarjestaja: a.actualVendor?.title ?? null,
  };
}

async function lueSivu({ url, lisa }) {
  const h = await (await hae(url)).text();
  if (/cf-chl|challenge-platform|Just a moment/i.test(h.slice(0, 5000))) throw new Error('tarkistussivu: ei kierretä');
  let perus = null;
  for (const m of h.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const j = JSON.parse(m[1]);
      for (const o of [j, ...(Array.isArray(j['@graph']) ? j['@graph'] : [])]) {
        const offer = Array.isArray(o?.offers) ? o.offers[0] : o?.offers;
        if (offer?.price && (offer.priceCurrency ?? 'EUR') === 'EUR') perus = Number(String(offer.price).replace(',', '.'));
      }
    } catch { /* toinen JSON-LD-lohko */ }
  }
  if (!(perus > 0)) throw new Error('perushintaa ei löytynyt sivun rakenteisesta tiedosta');
  const tulos = { tila: 'ok', perus };
  if (lisa) {
    const m = h.replace(/<[^>]+>/g, ' ').match(/single drive supplement is\s*(\d+(?:[.,]\d+)?)\s*€/i);
    if (!m) throw new Error('yksinajon lisää ei löytynyt sivulta');
    tulos.lisa = Number(m[1].replace(',', '.'));
  }
  return tulos;
}

const vanhat = fs.existsSync(TIEDOSTO) ? JSON.parse(fs.readFileSync(TIEDOSTO, 'utf8').split(MERKKI)[1] || '{}') : {};
const uudet = { ...vanhat };
const raportti = {};
let onnistui = 0;

const vertailuluku = (r) => r?.min ?? r?.perus ?? null;
for (const [id, lahde] of Object.entries(RETKET)) {
  try {
    const r = lahde.tapa === 'bokun' ? await lueBokun(lahde) : await lueSivu(lahde);
    if (r.tila !== 'ok') { raportti[id] = { tila: r.tila }; continue; }
    onnistui++;
    const vanha = vertailuluku(vanhat[id]);
    const uusi = vertailuluku(r);
    if (vanha && Math.abs(uusi - vanha) / vanha > PIDATYS && !hyvaksy.has(id)) {
      raportti[id] = { tila: 'tarkista', vanha, uusi, syy: `muutos yli ${PIDATYS * 100} %` };
      continue;
    }
    const { tila: _t, jarjestaja: _j, luokka: _l, ...talteen } = r;
    uudet[id] = { luettu: tanaan, lahde: lahde.tapa === 'bokun' ? 'bokun' : 'sivu', ...talteen };
    raportti[id] = { tila: 'ok', muuttui: JSON.stringify(talteen) !== JSON.stringify((({ luettu: _a, lahde: _b, ...x }) => x)(vanhat[id] ?? {})), ...r };
  } catch (e) {
    raportti[id] = { tila: 'ei luettu', syy: e.message };
  }
}

for (const [id, r] of Object.entries(raportti)) {
  const n = uudet[id];
  const hinta = n ? (n.min != null ? (n.min === n.max ? `${n.min} €` : `${n.min}–${n.max} €`) + ` (${n.alku}–${n.loppu}, ${n.lahtoja} lähtöä)` : `${n.perus} €${n.lisa ? ` + ${n.lisa} € yksin` : ''}`) : '—';
  console.log(`${r.tila === 'ok' ? '✓' : '✗'} ${id}: ${r.tila}${r.syy ? ` (${r.syy})` : ''} → ${hinta}${n?.luettu ? `, luettu ${n.luettu}` : ''}`);
}

if (kirjoita) {
  const jarj = Object.fromEntries(Object.keys(uudet).sort().map((k) => [k, uudet[k]]));
  fs.writeFileSync(TIEDOSTO, [
    '// GENEROITU: scripts/lue-hinnat.mjs (viikkoajo "LV Activities Hinnat"). Älä muokkaa käsin.',
    '// Faktapaneelin hinnat järjestäjien omista lähteistä; näytetään vain 7 pv lukupäivästä (luottamus.ts hintaTuore).',
    '// Bókun-rivi: aikuisen halvin ja kallein hinta vapailla lähdöillä alku–loppu (tämä ja seuraava kuukausi).',
    '// Sivu-rivi: perushinta (perus) ja yksinajon lisä (lisa) järjestäjän retkisivulta.',
    'export interface LuettuHinta {',
    '  luettu: string;',
    "  lahde: 'bokun' | 'sivu';",
    '  min?: number;',
    '  max?: number;',
    '  alku?: string;',
    '  loppu?: string;',
    '  lahtoja?: number;',
    '  perus?: number;',
    '  lisa?: number;',
    '}',
    '',
    `export const HINNAT: Record<string, LuettuHinta> = ${MERKKI}${JSON.stringify(jarj, null, 2)}${MERKKI};`,
    '',
  ].join('\n'));
  console.log(`kirjoitettu ${path.relative(juuri, TIEDOSTO)}`);
}
if (opt('raportti')) fs.writeFileSync(opt('raportti'), JSON.stringify({ paiva: tanaan, onnistui, tulokset: raportti }, null, 2));
if (!onnistui) { console.error('yksikään hintaluku ei onnistunut'); process.exitCode = 3; }
