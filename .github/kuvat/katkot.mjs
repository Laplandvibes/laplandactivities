// Kaikki sivut kaikilla kielillä: sana, joka katkeaa ilman tavuviivaa, teksti yli kortin reunan ja sivu yli ruudun. node katkot.mjs <osoite> [leveydet]
// Sama ehto kuin verkoston kävijämittarissa, mutta jokainen sivu ja kolme leveyttä. Yhtään kuvaa tai Googlen kuvapyyntöä ei ladata.
import { chromium } from 'playwright-core';
const [U, LEV = '360,390,768,1024,1280'] = process.argv.slice(2);
const kartta = await (await fetch(U + '/sitemap.xml')).text();
const polut = [...new Set([...kartta.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname))];
const KIELI = { fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', br: 'pt-BR', cn: 'zh-CN', kr: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE' };
const MITTA = () => {
  const o = { katko: [], yli: [], pari: [], hinta: [], sivu: document.documentElement.scrollWidth - document.documentElement.clientWidth };
  const w = document.createTreeWalker(document.body, 4), g = document.createRange(); let n;
  while ((n = w.nextNode())) {
    const e = n.parentElement; if (!n.data.trim() || !e || e.closest('script,style,noscript,.sr-only,svg')) continue;
    const c = getComputedStyle(e); if (c.visibility === 'hidden' || c.display === 'none') continue;
    for (const q of n.data.matchAll(/[A-Za-zÀ-ž]{9,}/g)) {
      g.setStart(n, q.index + (n.data[q.index - 1] === '\u00ad' ? 1 : 0)); g.setEnd(n, q.index + q[0].length); // pehmeän tavuviivan viiva luetaan seuraavan sanan alkuun
      const k = [...g.getClientRects()].filter((r) => r.width > 1);
      if (k.length > 1 && k[k.length - 1].top - k[0].top > 4) o.katko.push(`${q[0]} <${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}>`);
      const r = g.getBoundingClientRect(); if (!r.width) continue;
      const kortti = e.closest('td, th, li, .ev-kortti, .hs-paneeli, .ev-nappi, button, a'); if (kortti) { const b = kortti.getBoundingClientRect(); if (b.width && r.right > b.right + 1.5) o.yli.push(`${q[0]} ${Math.round(r.right - b.right)} px yli <${kortti.tagName.toLowerCase()}.${String(kortti.className).split(' ')[0]}>`); }
    }
    // Erilleen jääneet parit: yhdysmerkki ja sana, luku ja yksikkö, päivä ja kuukausi
    for (const q of n.data.matchAll(/(?<=[\s\u00a0])-(?=\p{L})|\d(?=[ \u00a0](?:€|km|cm|kg|min|h|v|%|°C)(?![\p{L}\d]))|\d\.(?=[ \u00a0]\p{L}+kuuta)/gu)) {
      const y = (i) => { g.setStart(n, i); g.setEnd(n, i + 1); const r = g.getClientRects(); return r.length ? r[r.length - 1].top : null; };
      const i = q.index + q[0].length - 1, seur = q[0] === '-' ? i + (n.data[i + 1] === '\u2060' ? 2 : 1) : i + 2, a = y(i), b = y(seur);
      if (a !== null && b !== null && b - a > 4) o.pari.push(n.data.slice(Math.max(0, i - 14), seur + 12).trim());
    }
  }
  // Retkikortin hintapalkki: nappi ei saa peittää hintaa, eikä kumpikaan teksti mene omasta laatikostaan yli
  for (const h of document.querySelectorAll('.rk-hinta')) {
    const t = h.querySelector('p'), a = h.querySelector('.rk-nappi'), B = h.getBoundingClientRect(); if (!B.width || !a) continue;
    const ala = (e) => { g.selectNodeContents(e); return g.getBoundingClientRect(); }, A = a.getBoundingClientRect(), T = ala(a), H = t && ala(t), nimi = (h.closest('.rk')?.querySelector('h3')?.textContent || '').slice(0, 24);
    if (H && !(H.right <= A.left + 0.5 || H.bottom <= A.top + 0.5 || A.right <= H.left || A.bottom <= H.top)) o.hinta.push(`nappi hinnan päällä: ${nimi}`);
    if (T.left < A.left + 2 || T.right > A.right - 2 || A.right > B.right + 1 || (H && H.right > B.right - 2)) o.hinta.push(`teksti yli: ${nimi}`);
    if (H && H.height > 110) o.hinta.push(`hinta pystyssä ${Math.round(H.height)} px: ${nimi}`);
  }
  return o;
};
const b = await chromium.launch({ channel: 'chrome' }); const t0 = Date.now(), tulos = new Map(); let virheita = 0;
const jono = [...polut];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (jono.length) {
    const polku = jono.shift(), k = polku.split('/')[1];
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, locale: KIELI[k] || 'en-GB', serviceWorkers: 'block' });
    await c.addInitScript(() => { const h = Storage.prototype.getItem; Storage.prototype.getItem = function (a) { if (/cookie_consent|evaste/.test(a)) return 'declined'; if (/newsletter_popup/.test(a)) return JSON.stringify({ dismissed: Date.now() }); if (/newsletter_shown|lv_app_promo_seen|lv_eco_hint_seen|lv_locale_choice/.test(a)) return '1'; return h.call(this, a); }; });
    await c.route('**/*', (r) => (['image', 'media'].includes(r.request().resourceType()) || /\/api\/|umami|google|clarity|cloudflareinsights|go\.laplandvibes\.com/.test(r.request().url()) ? r.abort() : r.continue()));
    const p = await c.newPage();
    try {
      await p.goto(U + polku, { waitUntil: 'load', timeout: 40000 }); await p.waitForSelector('main h1', { timeout: 20000 }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
      for (const w of LEV.split(',').map(Number)) {
        await p.setViewportSize({ width: w, height: w < 700 ? 844 : 800 }); await p.waitForTimeout(120); const m = await p.evaluate(MITTA);
        for (const [laji, x] of [...m.katko.map((x) => ['katko', x]), ...m.yli.map((x) => ['yli', x]), ...m.pari.map((x) => ['pari', x]), ...m.hinta.map((x) => ['hinta', x]), ...(m.sivu > 0 ? [['sivu', `sivu ${m.sivu} px yli ruudun`]] : [])]) { const a = laji + ' | ' + x; tulos.set(a, [...(tulos.get(a) || []), `${polku}@${w}`]); }
      }
    } catch (e) { virheita++; console.log('EI AUENNUT', polku, String(e).slice(0, 120)); }
    await c.close();
  }
}));
await b.close();
for (const [a, s] of [...tulos].sort()) console.log(a, '|', s.length, '|', s.slice(0, 5).join(' '));
console.log(`SIVUJA ${polut.length}, auki jäi ${virheita}, löydöksiä ${tulos.size}, ${Math.round((Date.now() - t0) / 1000)} s`);
