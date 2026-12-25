import { createRequire } from 'node:module'; import { mkdirSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os';
const arvo = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; }, ALKU = Date.now();
const OSOITE = arvo('--osoite', 'https://app.laplandvibes.com'), KIELET = arvo('--kielet', 'fi,en,sv,de,fr,es,it,nl,pt-BR,ja,ko,zh-CN').split(','), VAIN = arvo('--nakymat', '').split(',').filter(Boolean);
const JUTTU = arvo('--juttu', ''); if (JUTTU) mkdirSync(JUTTU, { recursive: true });
const JUTUSSA = { etusivu: 'now', lahella: 'near', hatanumerot: 'sos', revontulet: 'aurora', tapahtumat: 'events', aktiviteetit: 'activities', 'saa-ja-keli': 'weather', taksi: 'taxi', 'auto-rikki': 'carhelp', vaellus: 'outdoors', hiihtokeskukset: 'ski', kelkkareitit: 'routes' };
const VAIN_JUTTU = new Set(['vaellus', 'hiihtokeskukset', 'kelkkareitit']);
const U = arvo('--ulos', 'kuvat'); mkdirSync(U, { recursive: true });
import puppeteer from 'puppeteer-core'; import sharp from 'sharp';
const PIILOON = 'dl[data-facts] > div:has([data-holiday]), [data-job-kind] [data-slot="facts"], p:has(> a[href*="tyomarkkinatori.fi"]) > span { display: none !important }';
const TIISTAI = '2027-01-19T14:00:00+02:00';
const NAKYMAT = [
  ['etusivu', '/preview?tab=now', 'Rovaniemi', null],
  ['lahella', '/preview?tab=near&view=places&joulu=0', 'Rovaniemi', TIISTAI],
  ['hatanumerot', '/preview?tab=near&view=sos', 'Rovaniemi', TIISTAI],
  ['revontulet', '/preview?tab=near&view=aurora', 'Rovaniemi', null],
  ['tapahtumat', '/preview?tab=events', 'Levi', '2027-03-16T14:00:00+02:00'],
  ['aktiviteetit', '/preview?tab=activities&joulu=0', 'Levi', null],
  ['saa-ja-keli', '/preview?tab=near&view=weather', 'Rovaniemi', null],
  ['taksi', '/preview?tab=near&view=taxi', 'Levi', TIISTAI],
  ['auto-rikki', '/preview?tab=near&view=carhelp', 'Rovaniemi', TIISTAI],
  ['tyopaikat', '/preview?tab=jobs', 'Levi', null],
  ['vaellus', '/preview?tab=outdoors&mode=hiking&joulu=0', 'Kilpisjärvi', null],
  ['hiihtokeskukset', '/preview?tab=outdoors&mode=ski&joulu=0', 'Levi', null],
  ['kelkkareitit', '/preview?tab=do&view=routes', 'Levi', null],
].filter(([n]) => (!VAIN.length || VAIN.includes(n)) && (JUTTU || !VAIN_JUTTU.has(n)));
const JOULU = /joulu(?!pukin)|christmas|\bjul(?:en|marknad|konsert|afton|dagen)\b|(?<!\d[. ]{0,2})\bjul\b(?!\.?\s*\d)|weihnacht|noël|navidad|natale|kerst|natal\b|クリスマス|크리스마스|성탄|圣诞|uusivuosi|new year|nyår|silvester|nouvel an|año nuevo|capodanno|oud en nieuw|ano-?novo|新年|새해/i;
const PAIVA = /(?<![\d.])(?:0?[1-9]|[12]\d|3[01])\.(?:0?[1-9]|1[0-2])\.(?!\d)|\b\d{4}-\d\d-\d\d\b/;
const tyot = NAKYMAT.flatMap((n) => KIELET.map((k) => [n, k])), viat = [], tekstit = {};
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, userDataDir: `${tmpdir()}/puhelinkuvat-${process.pid}`, args: ['--no-sandbox', '--hide-scrollbars', '--disable-gpu', '--no-first-run', '--disable-extensions', '--renderer-process-limit=4'] });
const vahti = setTimeout(() => { console.log('AIKARAJA'); b.close().finally(() => process.exit(3)); }, 600e3), lepo = (ms) => new Promise((r) => setTimeout(r, ms));
async function kuva([[nimi, polku, paikka, kello], kieli]) { for (let yritys = 1; yritys <= 2; yritys++) { const c = await b.createBrowserContext(); try { const s = await c.newPage();
  await s.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await s.evaluateOnNewDocument((d, l, k) => { try { localStorage.setItem('lv_here', d); localStorage.setItem('laplandvibes_app_lang', l); localStorage.setItem('laplandvibes_app_cookie_consent', 'declined'); localStorage.setItem('lv_whatyoucando_seen', '1'); localStorage.setItem('lv_install_prompt_dismissed', String(Date.now())); } catch { /* */ }
    if (k) { const D = Date, siirto = D.parse(k) - D.now(), nyt = () => D.now() + siirto; window.Date = new Proxy(D, { construct: (t, a) => (a.length ? new t(...a) : new t(nyt())), apply: () => new D(nyt()).toString(), get: (t, x) => (x === 'now' ? nyt : Reflect.get(t, x)) }); } }, paikka, kieli, kello);
  await s.setBypassServiceWorker(true); await s.setRequestInterception(true); s.on('request', (r) => (!['GET', 'HEAD', 'OPTIONS'].includes(r.method()) || /umami|googletagmanager|google-analytics|facebook/i.test(new URL(r.url(), 'http://x').host) ? r.abort() : r.continue()));
  await s.goto(`${OSOITE}${polku}&lang=${kieli}`, { waitUntil: 'domcontentloaded', timeout: 60_000 }); await s.waitForSelector('.sheet', { timeout: 40_000 }); await s.waitForNetworkIdle({ idleTime: 800, timeout: 10_000 }).catch(() => {}); await s.addStyleTag({ content: PIILOON }); await lepo(1200);
  const m = await s.evaluate(async () => { await document.fonts.ready; for (const i of [...document.images].filter((x) => x.getBoundingClientRect().top < innerHeight)) await Promise.race([i.decode().catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t = []; for (let n; (n = w.nextNode());) { if (!n.data.trim() || n.parentElement.closest('.sr-only, script, style')) continue; const q = document.createRange(); q.selectNodeContents(n); const r = q.getBoundingClientRect(); if (!r.width || r.bottom <= 0 || r.top >= innerHeight || getComputedStyle(n.parentElement).visibility === 'hidden') continue; const e = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2))); if (e && (e.contains(n) || n.parentElement.contains(e))) t.push(n.data.trim()); }
    return { teksti: t.join(' | '), ikkuna: !!document.querySelector('[role="dialog"]'), rikki: [...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight && i.complete && !i.naturalWidth).length, kieli: document.documentElement.lang }; });
  tekstit[`${nimi}-${kieli}`] = m.teksti; const png = await s.screenshot({ type: 'png' }), koko = await sharp(png).metadata(), vika = [koko.width !== 780 || koko.height !== 1688 ? `koko ${koko.width} x ${koko.height}` : '', JOULU.test(m.teksti) ? `pyhä näkyy: ${JOULU.exec(m.teksti)[0]}` : '', m.ikkuna ? 'ikkuna edessä' : '', m.rikki ? `rikkinäisiä kuvia ${m.rikki}` : '', nimi !== 'tapahtumat' && PAIVA.test(m.teksti) ? `päivämäärä näkyy: ${PAIVA.exec(m.teksti)[0]}` : ''].filter(Boolean);
  if (vika.length && yritys === 1) continue;
  if (!VAIN_JUTTU.has(nimi)) { await sharp(png).webp({ quality: 84 }).toFile(`${U}/${nimi}-${kieli}.webp`); await sharp(png).avif({ quality: 62 }).toFile(`${U}/${nimi}-${kieli}.avif`); }
  if (JUTTU && JUTUSSA[nimi]) await sharp(png).resize(480, 1039, { fit: 'fill', kernel: 'lanczos3' }).webp({ quality: 82 }).toFile(`${JUTTU}/${JUTUSSA[nimi]}-${kieli}.webp`); if (vika.length) viat.push(`${nimi}-${kieli}: ${vika.join(', ')}`); console.log(vika.length ? 'VIKA' : 'ok  ', `${nimi}-${kieli}`, vika.join(', ')); return;
} catch (e) { if (yritys === 2) { viat.push(`${nimi}-${kieli}: ${String(e.message).slice(0, 160)}`); console.log('VIKA', nimi, kieli, String(e.message).slice(0, 160)); } } finally { await c.close().catch(() => {}); } } }
await Promise.all([1, 2, 3, 4].map(async () => { for (let t; (t = tyot.shift());) await kuva(t); })); clearTimeout(vahti); await b.close();
writeFileSync(`${U}/../ajo.json`, JSON.stringify({ klo: new Date().toISOString(), osoite: OSOITE, kielet: KIELET, nakymat: NAKYMAT.map(([n]) => n), viat }, null, 1)); writeFileSync(`${U}/../tekstit-${KIELET.join('_').slice(0, 40)}.json`, JSON.stringify(tekstit, null, 1)); console.log(`kuvia ${NAKYMAT.length * KIELET.length}, vikoja ${viat.length}, ${Math.round((Date.now() - ALKU) / 1000)} s`); process.exit(viat.length ? 1 : 0);
