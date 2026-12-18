// Kortin paikka: jokainen linkki vie olemassa olevalle kohdesivulle, ja jokainen poikkeus koskee olemassa olevaa korttia.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KORTIN_PAIKKA } from '../src/data/kortinPaikka.ts';
import { kortinTeksti } from '../src/lib/virkkeet.ts';

const lue = (p) => readFileSync(new URL(`../src/${p}`, import.meta.url), 'utf8');
const kohteet = new Set([...lue('data/destinations.ts').matchAll(/^ {4}slug: '([^']+)'/gm)].map((m) => m[1]));
const kortit = new Set([...lue('data/activities.ts').matchAll(/^ {4}id: '([^']+)'/gm)].map((m) => m[1]));

test('paikan linkki vie olemassa olevalle kohdesivulle', () => {
  assert.ok(kohteet.size >= 10);
  for (const [id, p] of Object.entries(KORTIN_PAIKKA)) {
    assert.ok(kortit.has(id), `korttia ei ole: ${id}`);
    if (p.slug) assert.ok(kohteet.has(p.slug), `kohdesivua ei ole: ${id} -> ${p.slug}`);
    else assert.ok(p.nimi?.en, `nimi puuttuu: ${id}`);
  }
});

test('kortin teksti loppuu kokonaiseen virkkeeseen eikä mitään katoa', () => {
  for (const kieli of ['fi', 'de', 'fr', 'ja', 'ko', 'zhCN', 'sv', 'nl', 'es', 'it', 'ptBR']) {
    const kuvaukset = [...lue(`locales/data.gen.${kieli}.ts`).matchAll(/"description": "((?:[^"\\\\]|\\\\.)*)"/g)].map((m) => JSON.parse(`"${m[1]}"`));
    assert.ok(kuvaukset.length > 70, kieli);
    for (const t of kuvaukset) {
      const { alku, loput } = kortinTeksti(t);
      assert.match(alku, /[.!?。！？”"»)]$/, `${kieli}: ${alku.slice(-40)}`);
      assert.equal((alku + loput).replace(/\s/g, ''), t.replace(/\s/g, ''), kieli);
    }
  }
});
