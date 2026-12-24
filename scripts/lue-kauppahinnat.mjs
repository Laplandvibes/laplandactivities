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
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const TIEDOSTO = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'src/data/kauppaHinnat.ts');
const MERKKI = '/*JSON*/';
const UA = 'Mozilla/5.0 (compatible; LaplandVibes-hintaluku/1.0; +https://laplandactivities.fi/how-we-compare/)';
const tanaan = new Date().toISOString().slice(0, 10);
const tauko = (ms) => new Promise((r) => setTimeout(r, ms));
/** Hyväksytään ilman tarkistusta vain, jos muutos edelliseen on enintään 60 %. */
const PIDATYS = 0.6;

const LAHTEET = {
  t1120706: { tapa: 'bokun', kanava: 'a49e5e42-748a-46dc-a9f3-faab670a5b7b', tuote: 1101809, sivu: 'arcticgm.com' },
  t1107156: { tapa: 'bokun', kanava: '67ca850f-b2dc-462e-9ec5-a301e6c9b2c7', tuote: 383949, sivu: 'lammintupa.fi' },
  t1107299: { tapa: 'bokun', kanava: '67ca850f-b2dc-462e-9ec5-a301e6c9b2c7', tuote: 958039, sivu: 'lammintupa.fi' },
  t1134130: { tapa: 'bokun', kanava: '4773b1a5-f78a-46aa-80f6-043eea80b392', tuote: 153687, sivu: 'rukaadventures.fi' },
  t654057: { tapa: 'bokun', kanava: '198ddfe4-c7d7-4f17-8b90-a6f3d96a2e70', tuote: 858545, sivu: 'keowilderness.com' },
  t672280: { tapa: 'ld', url: 'https://www.safartica.com/experience/seeking-northern-lights-photo-tour-yllas/' },
  t96006: { tapa: 'ld', url: 'https://www.safartica.com/experience/escape-to-wilderness-full-day-snowmobile-safari-in-yllas/' },
  t97047: { tapa: 'ld', url: 'https://www.safartica.com/experience/snowshoe-delight-in-yllas/' },
  t437502: { tapa: 'ld', url: 'https://www.safartica.com/experience/wild-run-5-km-husky-safari/' },
  t509765: { tapa: 'ld', url: 'https://wildaboutlapland.com/snowmobile-rovaniemi/full-day-snowmobile-tour-in-rovaniemi/' },
  t349531: { tapa: 'ld', url: 'https://wildaboutlapland.com/rovaniemi-hike/korouoma-canyon-frozen-waterfalls/' },
  t195392: { tapa: 'ld', url: 'https://wildaboutlapland.com/rovaniemi-activities/ice-fishing-trip/' },
  t486232: { tapa: 'ld', url: 'https://www.nordicadventures.fi/adventures/daytime-ice-floating' },
  t468799: { tapa: 'ld', url: 'https://beyondarctic.com/tour/ice-fishing-on-a-frozen-lake-in-levi/' },
  t300556: { tapa: 'teksti', url: 'https://snowmobilepark.com/tours/reindeer-experience-with-sledge-ride/', malli: /Adults 14\+ €\s*([\d.,]+) Children 4–13 €\s*([\d.,]+)/ },
  t311913: { tapa: 'teksti', url: 'https://accesslapland.com/ice-karting-in-lapland/', malli: /From €\s*([\d.,]+) \/ adult/ },
  t495459: { tapa: 'teksti', url: 'https://icekarting.fi/ice-karting/', malli: /Standard program\s*([\d.,]+)\s*€ \/ person/ },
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
async function lueBokun({ kanava, tuote }) {
  const B = `https://widgets.bokun.io/widgets/${kanava}`;
  const a = (await (await hae(`${B}/activity/${tuote}?currency=EUR&lang=en_GB`, { headers: { Accept: 'application/json' } })).json()).activity;
  const luokat = a?.pricingCategories ?? []; if (!luokat.length) throw new Error('kalenterissa ei hintaluokkia');
  const aikuinen = luokat.find((c) => c.defaultCategory) ?? luokat.find((c) => !(c.maxAge > 0 && c.maxAge < 18)) ?? luokat[0];
  const sid = randomUUID(); const nyt = new Date(); let halvin = null;
  for (const n of [0, 1]) {
    const d = new Date(Date.UTC(nyt.getUTCFullYear(), nyt.getUTCMonth() + n, 1)); await tauko(1200);
    const cal = (await (await hae(`${B}/activity/${tuote}/${d.getUTCFullYear()}/${d.getUTCMonth() + 1}?currency=EUR&sessionId=${sid}&lang=en_GB`, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ pricingCategories: [{ id: aikuinen.id, quantity: 1 }] }) })).json()).calendar;
    for (const p of (cal?.weeks ?? []).flatMap((w) => w.days)) {
      if (p.activityAvailabilityStatus !== 'AVAILABLE' || new Date(p.dateObj).toISOString().slice(0, 10) < tanaan) continue;
      for (const x of p.totalPriceByRate ?? []) { const s = x?.priceDetails; if (s?.currency === 'EUR' && s.amount > 0 && (halvin === null || s.amount < halvin)) halvin = s.amount; }
    }
  }
  if (halvin === null) throw new Error('ei vapaita lähtöjä tässä ja ensi kuussa');
  return { aikuinen: halvin };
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
