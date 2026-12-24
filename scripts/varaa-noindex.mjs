#!/usr/bin/env node
/**
 * [LV-ULKOINEN-VARAUS] The booking page's prerendered shell (/varaa/ and /<lang>/varaa/, scripts/routes.json) is not a
 * page for search engines: every /varaa/<id> is answered with it (public/_redirects) and the page reads the activity
 * from the portal. The shared prerenderer writes the site's index robots tag, a canonical and the hreflang cluster for
 * every route; here the shell gets `noindex, nofollow` and loses the canonical and the hreflang links, so the HTML says
 * the same as the X-Robots-Tag header of public/_headers. The list of local companies' trips (/local-tours/, 17.12.2026) is read in
 * the visitor's browser too, so its empty shell is treated the same way. It runs after the prerender and fails if it finds no shell.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const PREFIXES = ['', 'fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv'];
const ROBOTS = /<meta\s+name=["']robots["'][^>]*>/gi;

const PAGES = ['varaa', 'local-tours'];

let done = 0;
for (const page of PAGES) for (const p of PREFIXES) {
  const file = join(DIST, p, page, 'index.html');
  if (!existsSync(file)) continue;
  let html = readFileSync(file, 'utf8');
  html = html.replace(ROBOTS, '');
  html = html.replace(/\s*<link\s+rel=["']canonical["'][^>]*>/gi, '');
  html = html.replace(/\s*<link\s+rel=["']alternate["']\s+hreflang=[^>]*>/gi, '');
  html = html.replace(/<\/head>/i, '  <meta name="robots" content="noindex, nofollow" />\n</head>');
  const robots = html.match(ROBOTS) ?? [];
  if (robots.length !== 1 || !/noindex, nofollow/.test(robots[0]) || /rel=["']canonical["']/i.test(html)) {
    console.error(`[varaa-noindex] ${file}: robots or canonical left wrong`);
    process.exit(1);
  }
  writeFileSync(file, html);
  // A compressed copy next to it would still carry the old head: it is written again from the new one, never left stale.
  for (const ext of ['.br', '.gz']) if (existsSync(file + ext)) {
    console.error(`[varaa-noindex] ${file + ext} exists: run this before compression`);
    process.exit(1);
  }
  done += 1;
}
/**
 * The list of all trips (/<lang>/tours/) is drawn in the visitor's browser too: `noindex, follow` until its cards are in the served
 * HTML, so search engines follow its links but do not list an empty shell. Its canonical stays: every filtered address points to it.
 */
for (const p of PREFIXES) {
  const file = join(DIST, p, 'tours', 'index.html');
  if (!existsSync(file)) continue;
  const html = readFileSync(file, 'utf8').replace(ROBOTS, '').replace(/<\/head>/i, '  <meta name="robots" content="noindex, follow" />\n</head>');
  if (!/<link\s+rel=["']canonical["']/i.test(html)) { console.error(`[varaa-noindex] ${file}: canonical missing`); process.exit(1); }
  writeFileSync(file, html);
  console.log(`[varaa-noindex] ${p || 'en'}/tours: noindex, follow`);
}
const all = PREFIXES.length * PAGES.length;
if (done !== all) {
  console.error(`[varaa-noindex] found ${done}/${all} shells in dist/`);
  process.exit(1);
}
console.log(`[varaa-noindex] ${done} shells (${PAGES.join(', ')}): noindex, nofollow; no canonical, no hreflang`);
