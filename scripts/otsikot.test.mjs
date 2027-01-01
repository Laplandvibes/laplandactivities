import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const tiedostot = (kansio, pääte) => readdirSync(new URL(`../${kansio}`, import.meta.url), { recursive: true }).map((f) => `${kansio}/${String(f).replaceAll('\\', '/')}`).filter((f) => pääte.test(f));
const lue = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

// Hero 1.1.2027 saksankielisestä kortista "Leichte Schneemo-bilsafari": otsikoita ei tavuteta millään kielellä.
test('otsikoita ei tavuteta: ei selaimen tavutusta eikä pehmeitä tavuviivoja', () => {
  assert.match(lue('src/index.css'), /h1, h2, h3, h4, h5, h6 \{[^}]*hyphens: none;/);
  // Uutiskirjeikkunan aihenapit eivät ole otsikoita, ja ikkuna on verkoston yhteinen tiedosto.
  for (const f of tiedostot('src', /\.(css|tsx?)$/).filter((x) => x !== 'src/shared/NewsletterPopup.tsx')) assert.doesNotMatch(lue(f), /hyphens(:\s*|-)auto|hyphenate-limit/, f);
  for (const f of [...tiedostot('src/components', /\.tsx?$/), ...tiedostot('src/pages', /\.tsx?$/), ...tiedostot('src/locales', /\.ts$/), ...tiedostot('src/data', /\.ts$/), ...tiedostot('src/i18n', /\.ts$/)]) assert.doesNotMatch(lue(f), /\u00AD|\\u00AD/, f);
});
