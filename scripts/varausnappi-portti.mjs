/**
 * VARAUSNAPPI-PORTTI (17.12.2026). Vesa varaussivusta: "varaaminen pitää olla ilman scrollaamista aina".
 *
 * Avaa valmiin sivun (dist/) oikeassa selaimessa ja mittaa, että varausnappi näkyy kokonaan ilman vieritystä: se on
 * yläpalkin alla, ruudun alareunan yläpuolella, eikä evästeilmoitus tai mikään muu peitä sitä. 6 ikkunaa × evästeilmoitus
 * auki ja kiinni × 12 kieltä × tavallinen retki ja pahin mahdollinen (100 merkin nimi, 8 pitkää hintariviä).
 * Kun ilmoitus on kiinni, vaaditaan varauskortin oma nappi; kun se on auki, kelpaa myös sen yläpuolelle nouseva alapalkki.
 * Samalla mitataan, ettei sivu vuoda vaakasuunnassa. Yksikin löydös kaataa buildin.
 *
 *   node scripts/varausnappi-portti.mjs [--taulukko]
 * Ennen mittausta vastakoe: kortti työnnetään tahallaan ruudun alle, ja mittarin on löydettävä se.
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const IKKUNAT = [[390, 664], [390, 844], [768, 1024], [1280, 720], [1440, 900], [2560, 1270]];
const KIELET = ['', '/fi', '/de', '/ja', '/es', '/br', '/cn', '/kr', '/fr', '/it', '/nl', '/sv'];
const RINNAKKAIN = 4;
const ID = '11111111-1111-4111-8111-111111111111';
const PORTAALI = 'https://yrittaja.laplandvibes.com';
const VIIVA = 'Tsahkalluoktantie 14, Kilpisjärvi';

const tuote = (yli = {}) => ({
  product: {
    id: ID, lang: 'fi', title: 'Kilpisjärven kierros', summary: 'Neljän tunnin kelkkaretki tunturiin.', description: 'Aluksi opas neuvoo ajamisen.\n\nSitten noustaan tunturiin.',
    included: 'Opastus, lämmin varustus (haalari, kintaat ja kypärä), vakuutus.', durationMinutes: 240, meetingPlace: VIIVA, category: 'snowmobile', dest: 'Kilpisjärvi', languages: ['fi', 'en'], minAge: 8,
    cancellation: 'Maksuton peruutus vähintään 36 tuntia ennen retken alkua.', paymentNote: null, pricing: 'person', booking: 'external',
    prices: [{ label: 'Sinkkukelkka yhdelle (18+)', cents: 25000 }, { label: 'Tuplakelkka kahdelle yhteensä (18+)', cents: 36000 }, { label: 'Rekikuljetus (8+)', cents: 18000 }],
    images: [1, 2, 3, 4, 5, 6].map((n) => `${PORTAALI}/media/products/${ID}-0000000${n}.jpg`),
    external: { system: 'fareharbor', name: 'FareHarbor', channel: 'laplandvibes-eur', widget: 'https://fareharbor.com/embeds/book/kilpissafarit/items/747488/calendar/?asn=laplandvibes-eur&flow=1734169' },
    ...yli,
  },
  texts: {}, company: { name: 'Pohjoisen Erämaa ja Tunturiretket Osakeyhtiö', businessId: '1234567-8' }, departures: [],
});
const RETKET = {
  tavallinen: tuote(),
  pahin: tuote({
    title: 'Koko päivän moottorikelkkavaellus Käsivarren erämaan halki Haltitunturin huipulle ja takaisin yöksi',
    dest: 'Pallas-Yllästunturi',
    prices: Array.from({ length: 8 }, (_, i) => ({ label: `Tuplakelkka kahdelle yhteensä, ajaja yli 18 vuotta, reitti ${i + 1}`, cents: 136050 + i * 100 })),
  }),
};

const TYYPIT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
// Harmaa 8×6-ruudun kuva: kuvien sisällöllä ei ole väliä, niiden paikalla on.
const KUVA = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#8AA6C8"/></svg>');

function selain() {
  const ehdokkaat = [
    process.env.PUPPETEER_EXECUTABLE_PATH, process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ];
  return ehdokkaat.find((p) => p && existsSync(p)) ?? null;
}

/** Sivulla: mitkä varausnapit näkyvät kokonaan, ja onko sivu liian leveä. */
function lue() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const yla = document.querySelector('nav')?.getBoundingClientRect().bottom ?? 0;
  const napit = [...document.querySelectorAll('[data-external-open]')].map((b) => {
    const r = b.getBoundingClientRect();
    const pisteet = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 30, r.top + 5], [r.right - 30, r.top + 5], [r.left + 30, r.bottom - 5], [r.right - 30, r.bottom - 5]];
    const ruudulla = r.width > 0 && r.top >= yla - 1 && r.bottom <= h && r.left >= 0 && r.right <= w;
    const paallimmaisena = ruudulla && pisteet.every(([x, y]) => b.contains(document.elementFromPoint(x, y)));
    return { laji: b.dataset.externalOpen, ala: Math.round(r.bottom), nakyy: ruudulla && paallimmaisena, ruudulla };
  });
  return { napit, leveys: document.documentElement.scrollWidth - document.documentElement.clientWidth, eväste: !!document.querySelector('[data-lv-cookie-prompt]') };
}

const odota = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  if (!existsSync(join(DIST, 'index.html'))) { console.error('[varausnappi] dist/index.html puuttuu: aja vite build ensin.'); process.exit(1); }
  const polku = selain();
  if (!polku) { console.error('[varausnappi] selainta ei löydy: aseta PUPPETEER_EXECUTABLE_PATH.'); process.exit(2); }

  const palvelin = createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = join(DIST, p);
    if (!f.startsWith(DIST.replace(/[\\/]$/, '')) || !existsSync(f) || statSync(f).isDirectory()) f = extname(p) ? null : join(DIST, 'index.html');
    if (!f) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYYPIT[extname(f)] ?? 'application/octet-stream' });
    res.end(readFileSync(f));
  });
  await new Promise((r) => palvelin.listen(0, '127.0.0.1', r));
  const alku = `http://127.0.0.1:${palvelin.address().port}`;
  const browser = await puppeteer.launch({ executablePath: polku, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });

  const mittaa = async ({ kieli, retki, eväste, pilaa, ikkunat }) => {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    const rivit = [];
    try {
      await page.setRequestInterception(true);
      page.on('request', (r) => {
        const u = r.url();
        if (u.startsWith(`${PORTAALI}/api/public/booking/`)) return r.respond({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(RETKET[retki]) });
        if (u.startsWith(`${PORTAALI}/media/`)) return r.respond({ status: 200, contentType: 'image/svg+xml', body: KUVA });
        if (u.startsWith(alku) || u.startsWith('data:')) return r.continue();
        return r.abort();
      });
      await page.evaluateOnNewDocument((kiinni) => {
        try { if (kiinni) for (const k of ['laplandactivities_cookie_consent', 'laplandvibes_cookie_consent']) localStorage.setItem(k, 'declined'); } catch { /* ei tallennusta */ }
      }, !eväste);
      const [w0, h0] = ikkunat[0];
      await page.setViewport({ width: w0, height: h0 });
      await page.goto(`${alku}${kieli}/varaa/${ID}?src=app`, { waitUntil: 'domcontentloaded', timeout: 60_000 });
      await page.waitForSelector('[data-external-open]', { timeout: 30_000 });
      if (eväste) await page.waitForSelector('[data-lv-cookie-prompt]', { timeout: 15_000 });
      await page.evaluate(() => document.fonts.ready.then(() => true));
      if (pilaa) await page.addStyleTag({ content: '.vr-kortti{margin-top:1400px!important}.vr-alapalkki{display:none!important}' });
      if (eväste) await odota(1100);
      for (const [w, h] of ikkunat) {
        await page.setViewport({ width: w, height: h });
        let tulos;
        // Asettelu asettuu muutamassa ruudussa; hitaalla koneella annetaan aikaa, mutta löydöstä ei piiloteta.
        for (let i = 0; i < 12; i += 1) {
          await odota(i === 0 ? 220 : 150);
          tulos = await page.evaluate(lue);
          if (kelpaa(tulos, eväste)) break;
        }
        rivit.push({ kieli: kieli.slice(1) || 'en', retki, eväste, ikkuna: `${w}x${h}`, ok: kelpaa(tulos, eväste), ...tulos });
      }
    } finally { await ctx.close(); }
    return rivit;
  };
  const kelpaa = (t, eväste) => t.leveys <= 0 && t.napit.some((n) => n.nakyy && (eväste || n.laji === 'card'));

  let tulokset = [];
  try {
    const koe = await mittaa({ kieli: '/fi', retki: 'tavallinen', eväste: false, pilaa: true, ikkunat: [[390, 664], [1280, 720]] });
    if (koe.some((r) => r.ok)) { console.error('[varausnappi] VASTAKOE EPÄONNISTUI: mittari ei löytänyt ruudun alle työnnettyä nappia.'); process.exitCode = 3; return; }

    const jono = KIELET.flatMap((kieli) => Object.keys(RETKET).flatMap((retki) => [false, true].map((eväste) => ({ kieli, retki, eväste, ikkunat: IKKUNAT }))));
    await Promise.all(Array.from({ length: RINNAKKAIN }, async () => { for (let t = jono.shift(); t; t = jono.shift()) tulokset.push(...await mittaa(t)); }));
  } finally { await browser.close(); palvelin.close(); }

  for (const [w, h] of IKKUNAT) {
    const ik = tulokset.filter((r) => r.ikkuna === `${w}x${h}`);
    const kortti = (r) => r.napit.find((n) => n.laji === 'card')?.ala ?? Infinity;
    const osa = (retki, eväste) => Math.max(...ik.filter((r) => r.retki === retki && r.eväste === eväste).map(kortti));
    const palkki = ik.filter((r) => r.eväste && !r.napit.some((n) => n.laji === 'card' && n.nakyy)).length;
    console.log(`[varausnappi] ${w}x${h}: kortin napin alareuna enintään ${osa('tavallinen', false)} px, pisin nimi ja 8 hintaa ${osa('pahin', false)} px; evästeilmoitus auki: alapalkki ${palkki}/${ik.filter((r) => r.eväste).length} kerralla`);
  }
  if (process.argv.includes('--taulukko')) console.log(JSON.stringify(tulokset));
  const viat = tulokset.filter((r) => !r.ok);
  if (viat.length > 0) {
    for (const v of viat.slice(0, 20)) console.error(`[varausnappi] VIKA ${v.ikkuna} ${v.kieli} ${v.retki} eväste ${v.eväste ? 'auki' : 'kiinni'}: ${JSON.stringify(v.napit)} ylivuoto ${v.leveys}`);
    console.error(`[varausnappi] ${viat.length}/${tulokset.length} kohtaa, joissa varausnappi ei näy ilman vieritystä. Build keskeytyy.`);
    process.exitCode = 1;
    return;
  }
  console.log(`[varausnappi] OK: ${tulokset.length} mittausta (${IKKUNAT.length} ikkunaa, ${KIELET.length} kieltä, eväste auki ja kiinni, 2 retkeä), vastakoe löysi tahallisen vian.`);
}

main().catch((e) => { console.error('[varausnappi]', e); process.exit(4); });
