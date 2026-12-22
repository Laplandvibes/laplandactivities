import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tavuta } from '../src/lib/tavut.ts';

const nakyva = (s) => s.replaceAll('\u00AD', '|');

test('pitkä yhdyssana katkeaa kapeassa kortissa saumasta eikä yhden kirjaimen päästä', () => {
  const odotus = {
    fi: [['Opas huskysafareihin', 'Opas husky|safareihin'], ['Moottorikelkkareitit ja hinnat', 'Moottori|kelkka|reitit ja hinnat'], ['Eläinkokemukset', 'Eläin|kokemukset']],
    sv: [['Guide till hundspannssafari', 'Guide till hundspanns|safari'], ['Rutter och priser för snöskotersafari', 'Rutter och priser för snöskoter|safari'], ['Heldags vildmarksexpedition', 'Heldags vildmarks|expedition']],
    de: [['Sommerabenteuer', 'Sommer|abenteuer'], ['Erlebnis im Weihnachtsmanndorf', 'Erlebnis im Weihnachts|mann|dorf']],
    nl: [['Dierenervaringen', 'Dieren|ervaringen'], ['Sneeuwscooter-routes & prijzen', 'Sneeuw|scooter-routes & prijzen'], ['Stationwagen', 'Station|wagen'], ['Noorderlicht-sneeuwscootersafari', 'Noorderlicht-sneeuw|scooter|safari']],
    en: [['Husky safari guide', 'Husky safari guide']],
  };
  for (const [lang, parit] of Object.entries(odotus)) for (const [ennen, jalkeen] of parit) assert.equal(nakyva(tavuta(ennen, lang)), jalkeen, lang);
});

test('taipunut lyhyt sana ei saa saumaa', () => {
  for (const [lang, sana] of [['fi', 'Huskyt'], ['fi', 'moottorit'], ['sv', 'snöskotern'], ['de', 'Nordlichter'], ['nl', 'sneeuwscooters'.slice(6)]]) assert.equal(tavuta(sana, lang), sana);
});

// Puhelimen kahden palstan kortissa on 128 px tekstille (360 px:n ruutu). Mitattu 22.12.2026: 15 merkin sana ei enää mahdu.
const RAJA = 14;
test('puhelimen kahden palstan korteissa ei ole yli 14 merkin sanaa ilman saumaa', () => {
  for (const lang of ['fi', 'sv', 'de', 'nl']) {
    const data = readFileSync(`src/locales/data.gen.${lang}.ts`, 'utf8');
    const copy = readFileSync(`src/locales/copy.${lang}.ts`, 'utf8');
    const otsikot = [
      ...[...data.matchAll(/"(?:title|name|category)": "([^"]+)"/g)].map((m) => m[1]),
      ...[...copy.matchAll(/anchor: *(?:'([^']+)'|"([^"]+)")/g)].map((m) => m[1] ?? m[2]),
    ];
    assert.ok(otsikot.length > 60, `${lang}: otsikoita ${otsikot.length}`);
    const pitkat = new Set(otsikot.flatMap((o) => tavuta(o, lang).split(/[^\p{L}\p{N}]+/u)).filter((s) => s.length > RAJA));
    assert.deepEqual([...pitkat].sort(), [], lang);
  }
});
