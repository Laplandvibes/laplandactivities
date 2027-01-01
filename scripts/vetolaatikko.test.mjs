// SAANNOT.md kohta 147 (Vesa 1.1.2027 puhelimen omasta luettelosta: "valikko aukeaa rumasti"): haun ja varauksen valinnat ovat yhteisessä
// valitsimessa (src/shared/valitsin), ei <select>-luettelossa. Kohta 64: nuoli on omassa ruudussaan irti reunasta. Run: node --test scripts/vetolaatikko.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src/', import.meta.url));
const ilmanKommentteja = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

test('sivuilla ei ole puhelimen omaa luetteloa', () => {
  const tiedostot = readdirSync(src, { recursive: true }).map(String).filter((f) => f.endsWith('.tsx'));
  assert.ok(tiedostot.length > 50);
  for (const f of tiedostot) assert.doesNotMatch(ilmanKommentteja(readFileSync(src + f, 'utf8')), /<select\b/, f);
});

test('valitsin: nuoli omassa ruudussa irti reunasta, teksti loppuu ennen sitä, ja ruudun raja on sama koodissa ja tyyleissä', () => {
  const css = readFileSync(src + 'shared/valitsin/valitsin.css', 'utf8');
  assert.match(css, /\.va-kentta > svg \{ position: absolute; right: 8px;[^}]*width: 28px; height: 28px;/);
  assert.match(css, /\.va-kentta \.va-arvo \{[^}]*padding: 21px 37px 4px 12px;/);
  assert.match(css, /@media \(min-width: 768px\) \{\r?\n {2}\.va-paneeli--alla/);
  assert.match(readFileSync(src + 'shared/valitsin/Valitsin.tsx', 'utf8'), /LEVEA = '\(min-width: 768px\)'/);
});

test('uutiskirjeikkuna ei aukea sivuilla, joilla retkeä valitaan', () => {
  const app = readFileSync(src + 'App.tsx', 'utf8');
  const ehto = new RegExp(/const VALINTASIVU = \/(.+)\/;/.exec(app)[1]);
  for (const p of ['/', '/fi', '/fi/', '/tours', '/fi/tours/', '/fi/local-tours', '/destinations', '/fi/destinations/rovaniemi/', '/de/categories/adventure', '/fi/fishing/']) assert.ok(ehto.test(p), p);
  for (const p of ['/fi/about', '/about/', '/fi/bear-kuusamo/', '/privacy']) assert.ok(!ehto.test(p), p);
});
