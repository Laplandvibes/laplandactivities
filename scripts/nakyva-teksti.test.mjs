/**
 * Näkyvässä tekstissä ei ole koodia. Kuvan tekijän nimeksi oli kopioitunut lipun kuvan HTML-merkintä, ja lukija näki sen
 * kuvaluettelossa (25.12.2026). Testi lukee kaikki lukijalle näytettävät tiedot ja tekstit 12 kielellä. Aja: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Lähdetiedostot tuovat toisiaan ilman päätettä, kuten Vite sallii.
register(`data:text/javascript,${encodeURIComponent(`export async function resolve(s, c, n) {
  if (s.startsWith('.') && !/\\.(ts|tsx|js|mjs|json)$/.test(s)) for (const e of ['.ts', '.tsx', '/index.ts']) { try { return await n(s + e, c); } catch {} }
  return n(s, c);
}`)}`);

const juuri = new URL('../src/', import.meta.url);
/** Tekstit, jotka piirretään tarkoituksella HTML:nä, avaimen viimeinen osa. Nyt niitä ei ole. */
const SALLITTU = new Set([]);
const TAGI = /<\/?[a-z][a-z0-9-]*(?:[\s/>]|$)|<!--/i;
const MERKKI = /&(?:amp|lt|gt|quot|nbsp|shy|#\d+|#x[0-9a-f]+);/i;
const OMINAISUUS = /\b(?:src|href|alt|class|style)=["\\]/i;

/** Kaikki merkkijonot polkuineen. Sanaston sisällä oleva funktio (monikko) kutsutaan kahdella luvulla, jotta sen teksti luetaan. */
function* tekstit(o, polku = '', nahty = new Set()) {
  if (typeof o === 'string') { yield [polku, o]; return; }
  if (typeof o === 'function') { if (!polku.includes('.')) return; for (const a of [1, 2]) { try { yield* tekstit(o(a, a, a), `${polku}(${a})`, nahty); } catch { /* tarvitsee muun tiedon */ } } return; }
  if (!o || typeof o !== 'object' || nahty.has(o)) return;
  nahty.add(o);
  for (const [k, v] of Object.entries(o)) yield* tekstit(v, polku ? `${polku}.${k}` : k, nahty);
}
const viat = (o, nimi) => [...tekstit(o)].filter(([p, s]) => !SALLITTU.has(p.split('.').pop()) && (TAGI.test(s) || MERKKI.test(s) || OMINAISUUS.test(s))).map(([p, s]) => `${nimi} ${p}: ${s.slice(0, 90)}`);

test('kaava tunnistaa koodin eikä säikähdä tavallista tekstiä', () => {
  for (const s of ['<img alt="Finland" src="https://', '<a href="x">Tekijä</a>', 'Kuva &amp; teksti', '</span>']) assert.equal(viat({ s }, 'koe').length, 1, s);
  for (const s of ['Hinta < 100 €', 'Lapset 4–11 v', 'Guillaume Baviere from Copenhagen, Denmark', 'Ruoka & juoma', 'src-kansio']) assert.equal(viat({ s }, 'koe').length, 0, s);
});

test('kuvien tekijät, retket ja tekstit 12 kielellä ovat puhdasta tekstiä', async () => {
  const loydot = [];
  const ohi = [];
  let luettu = 0;
  for (const kansio of ['data', 'locales', 'shared/tanaan']) {
    for (const f of readdirSync(fileURLToPath(new URL(`${kansio}/`, juuri))).filter((x) => /\.ts$/.test(x) && !/\.d\.ts$|^use/.test(x))) {
      let m;
      try { m = await import(new URL(`${kansio}/${f}`, juuri).href); } catch (e) { ohi.push(`${kansio}/${f} (${e.code ?? e.name})`); continue; }
      const o = { ...m };
      luettu += [...tekstit(o)].length;
      loydot.push(...viat(o, `${kansio}/${f}`));
    }
  }
  assert.ok(luettu > 20000, `luettu vain ${luettu} tekstiä`);
  assert.deepEqual(ohi.filter((x) => !/ERR_UNKNOWN_FILE_EXTENSION/.test(x)), [], 'tiedosto ei aukea');
  assert.ok(ohi.length <= 4, `lukematta ${ohi.join(', ')}`);
  assert.deepEqual(loydot, []);
});
