// SAANNOT.md kohta 64 (Vesa 18.12.2026: "tuo väkänen on liian oikealla, pitää korjata muistiin ettei aina tule sama ongelma"):
// selaimen omaa nuolta ei käytetä, ja jokainen <select> on kentässä, jolla on yhteinen tyyli. Run: node --test scripts/vetolaatikko.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src/', import.meta.url));
const tiedostot = readdirSync(src, { recursive: true }).map(String).filter((f) => f.endsWith('.tsx'));
const ilmanKommentteja = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

test('jokainen vetolaatikko on vr-kentta-kentässä ja sillä on oma nuoli', () => {
  let luettu = 0;
  for (const f of tiedostot) {
    const s = ilmanKommentteja(readFileSync(src + f, 'utf8'));
    for (const m of s.matchAll(/<select\b/g)) {
      luettu += 1;
      const ennen = s.slice(0, m.index); const kentta = ennen.lastIndexOf('className="vr-kentta');
      assert.ok(kentta >= 0 && !ennen.slice(kentta).includes('</div>'), `${f}: <select> ilman kenttää vr-kentta`);
      assert.match(s.slice(m.index).split('</div>')[0], /<ChevronDown/, `${f}: oma nuoli puuttuu`);
    }
  }
  assert.ok(luettu > 0, 'yhtään vetolaatikkoa ei luettu');
});

test('nuoli on 32 px ruudussa 11 px reunasta ja teksti loppuu ennen sitä', () => {
  const css = readFileSync(src + 'styles/varaus.css', 'utf8');
  assert.match(css, /\.vr-kentta select \{ appearance: none;/);
  assert.match(css, /\.vr-kentta svg \{ position: absolute; right: 11px;[^}]*width: 32px; height: 32px;/);
  const tilat = [...css.matchAll(/\.vr-kentta select \{[^}]*?padding(?:-right)?: (?:0 )?(\d+)px/g)].map((m) => Number(m[1]));
  assert.ok(tilat.length >= 3 && tilat.every((x) => x >= 11 + 32), `tekstin tila nuolelle: ${tilat}`);
});
