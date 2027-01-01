import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CATEGORY_CHOICES } from '../src/data/categoryChoices.ts';
import { CHOICES, countWord } from '../src/locales/categoryChoices.ts';

const source = readFileSync('src/data/activities.ts', 'utf8');
const cards = new Map([...source.matchAll(/\n    id: '([^']+)',[\s\S]*?categorySlug: '([^']+)'/g)].map((m) => [m[1], m[2]]));

test('every choice points at cards of its own category and at a photo that exists', () => {
  assert.equal(Object.keys(CATEGORY_CHOICES).length, 9);
  for (const [slug, choices] of Object.entries(CATEGORY_CHOICES)) {
    assert.ok(choices.length >= 2 && choices.length <= 4, slug);
    for (const c of choices) {
      assert.ok(c.ids.length > 0, `${slug}/${c.key}`);
      for (const id of c.ids) assert.equal(cards.get(id), slug, id);
      assert.ok(existsSync(`public${c.img}`), c.img);
    }
  }
});

test('most cards of a category are behind a choice, the rest only behind "All"', () => {
  const outside = [...cards].filter(([id, slug]) => !CATEGORY_CHOICES[slug]?.some((c) => c.ids.includes(id))).map(([id]) => id);
  assert.deepEqual(outside.sort(), ['tor-haparanda-shopping']);
  // Hero 1.1.2027: rivien luvut ja otsikon luku täsmäävät, joten seikkailun kortti on tasan yhdessä rivissä.
  const seikkailu = CATEGORY_CHOICES.adventure.flatMap((c) => c.ids);
  assert.equal(new Set(seikkailu).size, seikkailu.length);
  assert.equal(seikkailu.length, [...cards.values()].filter((s) => s === 'adventure').length);
});

test('twelve languages have the same choices, without a colon or a dash', () => {
  assert.equal(Object.keys(CHOICES).length, 12);
  for (const [lang, copy] of Object.entries(CHOICES)) {
    for (const [slug, choices] of Object.entries(CATEGORY_CHOICES)) {
      assert.match(copy.q[slug], /[?？]$/, `${lang} ${slug}`);
      assert.deepEqual(Object.keys(copy.c[slug]).sort(), choices.map((c) => c.key).sort(), `${lang} ${slug}`);
      for (const pair of Object.values(copy.c[slug])) for (const text of pair) assert.ok(text && !/[:：–—·]/.test(text), `${lang} ${slug} ${text}`);
    }
  }
  assert.equal(countWord(CHOICES.fi.tours, 1, 'fi'), '1 retki');
  assert.equal(countWord(CHOICES.fi.tours, 6, 'fi'), '6 retkeä');
  assert.equal(countWord(CHOICES.ja.options, 1, 'ja'), '1件');
});
