#!/usr/bin/env node
/**
 * Retkikaupan hinnat järjestäjien omilta sivuilta. Sama tapa ja samat rajat kuin scripts/lue-hinnat.mjs:ssä:
 * hinta näkyy kaupassa vain 7 päivää lukupäivästä, robots.txt:n kieltämää osoitetta ei lueta, eikä tarkistussivua kierretä.
 *
 *   node scripts/lue-kauppahinnat.mjs              lukee ja tulostaa
 *   node scripts/lue-kauppahinnat.mjs --kirjoita   kirjoittaa src/data/kauppaHinnat.ts (generoitu)
 *
 * tapa ld     = sivun rakenteinen tieto (Offer), aikuisen hinta
 * tapa teksti = hinta näkyvästä tekstistä, malli jokaiselle sivulle erikseen: [1] aikuinen, [2] lapsi
 * tapa bokun  = järjestäjän sivulle upotettu varauskalenteri (widgets.bokun.io/widgets, robots.txt sallii), halvin vapaa lähtö
 *               ja lapsen hinta samalta lähdöltä
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { TANAAN_RETKET } from '../src/shared/tanaan/retket.ts';

const TIEDOSTO = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'src/data/kauppaHinnat.ts');
const MERKKI = '/*JSON*/';
const UA = 'Mozilla/5.0 (compatible; LaplandVibes-hintaluku/1.0; +https://laplandactivities.fi/how-we-compare/)';
/** Päivä Suomen aikaa. */
const tanaan = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki' }).format(new Date());
const tauko = (ms) => new Promise((r) => setTimeout(r, ms));
/** Hyväksytään ilman tarkistusta vain, jos muutos edelliseen on enintään 60 %. */
const PIDATYS = 0.6;

/** Järjestäjän oma sivu, jonka varauskalenterista hinta luetaan. */
const KALENTERIN_SIVU = {
  300556: 'snowmobilepark.com', 437502: 'safartica.com', 672280: 'safartica.com', 96006: 'safartica.com', 97047: 'safartica.com', 195392: 'wildaboutlapland.com', 349531: 'wildaboutlapland.com',
  509765: 'wildaboutlapland.com', 486232: 'nordicadventures.fi', 1120706: 'arcticgm.com', 654057: 'keowilderness.com', 495459: 'icekarting.fi', 673126: 'kairankutsu.fi', 1107156: 'lammintupa.fi',
  1107299: 'lammintupa.fi', 1107170: 'lammintupa.fi', 1107191: 'lammintupa.fi', 1106609: 'lammintupa.fi', 1103626: 'lammintupa.fi', 1134130: 'rukaadventures.fi',
};
const LAHTEET = {
  // Samat retket ja hintaluokat kuin Mitä tänään -osassa, joten hinta on molemmissa sama.
  ...Object.fromEntries(TANAAN_RETKET.map((r) => [`t${r.id}`, { tapa: 'bokun', kanava: r.kanava, tuote: r.tuote, aikuinen: r.aikuinen, lapsi: r.lapsi, vahintaan: r.vahintaan, sivu: KALENTERIN_SIVU[r.id] }])),
  t468799: { tapa: 'ld', url: 'https://beyondarctic.com/tour/ice-fishing-on-a-frozen-lake-in-levi/' },
  t311913: { tapa: 'teksti', url: 'https://accesslapland.com/ice-karting-in-lapland/', malli: /From €\s*([\d.,]+) \/ adult/ },
  t790865: { tapa: 'teksti', url: 'https://www.laplandwelcome.fi/activities/winter/inari-saariselka/snowmobile-safari-on-tundra/', malli: /Starting from\s*([\d.,]+)\s*€\/adult,\s*([\d.,]+)\s*€\/child/ },
  t462526: { tapa: 'teksti', url: 'https://bearhillhusky.com/winter-tours/husky-rides-at-santa-claus-village/', malli: /Price:\s*([\d.,]+)\s*€ \/ adult[^,]*,\s*([\d.,]+)\s*€ \/ child/ },
  t462648: { tapa: 'teksti', url: 'https://bearhillhusky.com/winter-tours/running-with-the-pack-winter-tour/', malli: /Price:\s*([\d.,]+)\s*€ \/ adult[^,]*,\s*([\d.,]+)\s*€ \/ child/ },
  t404948: { tapa: 'teksti', url: 'https://snowmanworld.fi/', malli: /Tickets\s*([\d.,]+)\s*€ \/ person/ },
  t302863: { tapa: 'teksti', url: 'https://arcticsnowhotel.fi/en/', malli: /([\d.,]+)\s*€\/adults[^€]*?([\d.,]+)\s*€\/children/ },
  t833435: { tapa: 'teksti', url: 'https://arktikum.fi/', malli: /PÄÄSYLIPUT\s*([\d.,]+)\s*€/ },
};

const luku = (s) => Number(String(s).replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'));
async function hae(url, init = {}) {
  const r = await fetch(url, { ...init, headers: { 'User-Agent': UA, ...(init.headers || {}) }, redirect: 'follow', signal: AbortSignal.timeout(25_000) });
  if (!r.ok) throw new Error(`${new URL(url).host} HTTP ${r.status}`);
  return r;
}
const teksti = (h) => h.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&euro;|&#8364;/g, '€').replace(/&nbsp;|&#160;/g, ' ').replace(/&#8211;|&ndash;/g, '–').replace(/\s+/g, ' ');
const tarkistussivu = (h) => /cf-chl|challenge-platform|Just a moment/i.test(h.slice(0, 5000));

async function lueLd({ url }) {
  const h = await (await hae(url)).text(); if (tarkistussivu(h)) throw new Error('tarkistussivu: ei kierretä');
  const t = [];
  const kay = (o) => { if (Array.isArray(o)) o.forEach(kay); else if (o && typeof o === 'object') { if (o.price && (o.priceCurrency ?? 'EUR') === 'EUR' && /Offer/.test(String(o['@type'] ?? 'Offer'))) t.push({ n: String(o.name ?? ''), h: luku(o.price) }); Object.values(o).forEach(kay); } };
  for (const m of h.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) { try { kay(JSON.parse(m[1])); } catch { /* toinen lohko */ } }
  const lapsi = t.find((x) => /child|laps/i.test(x.n)); const aikuiset = t.filter((x) => x !== lapsi && x.h > 0);
  if (!aikuiset.length) throw new Error('hintaa ei ole rakenteisessa tiedossa');
  return { aikuinen: (aikuiset.find((x) => /adult|aikui/i.test(x.n)) ?? aikuiset[0]).h, ...(lapsi ? { lapsi: lapsi.h } : {}) };
}
async function lueTeksti({ url, malli }) {
  const h = await (await hae(url)).text(); if (tarkistussivu(h)) throw new Error('tarkistussivu: ei kierretä');
  const m = teksti(h).match(malli); if (!m) throw new Error('hintaa ei löytynyt tekstistä');
  return { aikuinen: luku(m[1]), ...(m[2] ? { lapsi: luku(m[2]) } : {}) };
}
async function lueBokun({ kanava, tuote, aikuinen, lapsi, vahintaan = 1 }) {
  const B = `https://widgets.bokun.io/widgets/${kanava}`; const sid = randomUUID(); const nyt = new Date(); let halvin = null;
  const luokat = [{ id: aikuinen, quantity: vahintaan }, ...(lapsi ? [{ id: lapsi, quantity: 1 }] : [])];
  const eur = (r, id) => { const t = r.priceByPricingCategory?.find((c) => c.pricingCategoryId === id)?.categoryPrice; const n = typeof t === 'string' && t.includes('€') ? Number(t.replace(/[^\d.]/g, '')) : NaN; return n > 0 ? n : null; };
  for (const n of [0, 1]) {
    const d = new Date(Date.UTC(nyt.getUTCFullYear(), nyt.getUTCMonth() + n, 1)); await tauko(1200);
    const cal = (await (await hae(`${B}/activity/${tuote}/${d.getUTCFullYear()}/${d.getUTCMonth() + 1}?currency=EUR&sessionId=${sid}&lang=en_GB`, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ pricingCategories: luokat }) })).json()).calendar;
    for (const p of (cal?.weeks ?? []).flatMap((w) => w.days)) {
      if (p.activityAvailabilityStatus !== 'AVAILABLE' || new Date(p.dateObj).toISOString().slice(0, 10) < tanaan) continue;
      for (const x of p.totalPriceByRate ?? []) { const a = eur(x, aikuinen); if (a !== null && (halvin === null || a < halvin.aikuinen)) { const l = lapsi ? eur(x, lapsi) : null; halvin = { aikuinen: a, ...(l && l < a ? { lapsi: l } : {}) }; } }
    }
  }
  if (halvin === null) throw new Error('ei vapaita lähtöjä tässä ja ensi kuussa');
  return halvin;
}

const vanhat = fs.existsSync(TIEDOSTO) ? JSON.parse(fs.readFileSync(TIEDOSTO, 'utf8').split(MERKKI)[1] || '{}') : {};
const uudet = { ...vanhat }; const raportti = [];
await Promise.all(Object.entries(LAHTEET).map(async ([id, l]) => {
  try {
    const r = await ({ ld: lueLd, teksti: lueTeksti, bokun: lueBokun })[l.tapa](l);
    if (!(r.aikuinen >= 5 && r.aikuinen <= 5000)) throw new Error('hinta ei ole uskottava: ' + r.aikuinen);
    const v = vanhat[id]?.aikuinen; if (v && Math.abs(r.aikuinen - v) / v > PIDATYS) throw new Error(`tarkista: ${v} → ${r.aikuinen}`);
    uudet[id] = { ...r, luettu: tanaan, sivu: l.sivu ?? new URL(l.url).host.replace(/^www\./, '') }; raportti.push(`${id} ok ${r.aikuinen}${r.lapsi ? ' / lapsi ' + r.lapsi : ''} ${uudet[id].sivu}`);
  } catch (e) { raportti.push(`${id} EI LUETTU ${String(e.message).slice(0, 90)}`); }
}));
console.log(raportti.sort().join('\n'));
if (process.argv.includes('--kirjoita')) {
  const j = Object.fromEntries(Object.entries(uudet).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(TIEDOSTO, `// GENEROITU: scripts/lue-kauppahinnat.mjs. Älä muokkaa käsin. Hinta järjestäjän omalta sivulta, näytetään 7 päivää lukupäivästä.\nexport interface KauppaHinta { aikuinen: number; lapsi?: number; luettu: string; sivu: string }\n\nexport const KAUPPAHINNAT: Record<string, KauppaHinta> = ${MERKKI}${JSON.stringify(j, null, 2)}${MERKKI};\n`);
  console.log('kirjoitettu', Object.keys(j).length);
}
if (!raportti.some((x) => / ok /.test(x))) process.exit(3);
