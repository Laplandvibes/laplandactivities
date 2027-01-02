// Valikoimasta poistetut tuotteet eivät palaa vahingossa koodiin, teksteihin eikä kuviin.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const POIS = /arctic ?-?snow ?-?hotel|snowhotel\.(?:fi|kuvat)|lehtoj(?:ä|a)rvi|\b8197351\b|FI-1040\b|\bt?(?:302863|454802|325563|1074394|1130814)\b/i;
const kaikki = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? kaikki(path.join(d, e.name)) : [path.join(d, e.name)]));

test('poistettu tuote ei palaa koodiin, teksteihin eikä kuviin', () => {
  const t = ['src', 'public', 'scripts', 'functions'].flatMap(kaikki).filter((f) => !f.includes('poistetut-tuotteet'));
  assert.ok(t.length > 300);
  const osumat = t.filter((f) => POIS.test(path.basename(f)) || (/\.(tsx?|mjs|js|json|html|txt|xml|svg)$/.test(f) && POIS.test(fs.readFileSync(f, 'utf8').replace(/^\s*(?:\/\/|\*).*$/gm, ''))));
  assert.deepEqual(osumat, []);
});
