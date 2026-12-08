#!/usr/bin/env node
/**
 * [LV-JARJESTAJAT] Korttien järjestäjäportti (8.12.2026).
 *
 * Mitattu 5.12.2026: activities.ts:n `operator` oli väärä kaikissa seitsemässä katsotussa
 * tuotekortissa (kortti nimesi välittäjän tai eri yrityksen kuin varausnapin takana oleva
 * GetYourGuide-tuote). 8.12.2026 koko korttijoukko (79) kartoitettiin lähteistä ja jokaisen
 * kortin järjestäjä, lähde ja lukupäivä kirjattiin src/data/jarjestajat.json-tiedostoon.
 *
 * Tämä portti pitää kolme asiaa samana, ettei kenttä vanhene taas huomaamatta:
 *   1. jokaisella kortilla on rivi jarjestajat.json:ssa (ja päinvastoin),
 *   2. kortin `operator` = rivin `jarjestaja`,
 *   3. rivin `tapa` vastaa sitä, minne kortin nappi oikeasti vie (GYG_PRODUCT, GYG_BROWSE,
 *      OFFICIAL_SITE, PARTNER_SITE/PARTNER_PAGE, NON_BOOKABLE), ja tuotteen tunniste on sama.
 * Lisäksi luottamuspaneelin (luottamus.ts) järjestäjä = kortin järjestäjä.
 *
 * Ajo: `node scripts/assert-jarjestajat.mjs` (buildissa). `--kirjoita` vie jarjestajat.json:n
 * nimet activities.ts:n operator-kenttiin (vain merkkijono vaihtuu, kommentit jäävät).
 * Lukee tiedostot tekstinä, koska CI:n build ajaa Node 20:llä (ei TypeScriptin suoraa ajoa).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const juuri = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AKT = path.join(juuri, 'src/data/activities.ts');
const LUOT = path.join(juuri, 'src/data/luottamus.ts');
const JSONP = path.join(juuri, 'src/data/jarjestajat.json');
const kirjoita = process.argv.includes('--kirjoita');

const raaka = fs.readFileSync(AKT, 'utf8');
const crlf = raaka.includes('\r\n');
const s = raaka.split('\r\n').join('\n');
const data = JSON.parse(fs.readFileSync(JSONP, 'utf8'));
delete data._ohje;

const virheet = [];
const v = (id, viesti) => virheet.push(`${id}: ${viesti}`);

// --- Kortit: id + operator-literaalin paikka -------------------------------------------
const alku = s.indexOf('export const activities');
const loppu = s.indexOf('\n];', alku);
const kortit = [];
const reKortti = /\n {4}id: '((?:\\.|[^'\\])*)',\n {4}title: [^\n]*\n {4}operator: '((?:\\.|[^'\\])*)'/g;
reKortti.lastIndex = alku;
for (let m; (m = reKortti.exec(s)) && m.index < loppu; ) {
  const litAlku = m.index + m[0].lastIndexOf("operator: '") + "operator: ".length;
  kortit.push({ id: m[1], operator: m[2].replace(/\\'/g, "'"), litAlku, litLoppu: m.index + m[0].length });
}
const korttejaKaikkiaan = (s.slice(alku, loppu).match(/\n {4}id: '/g) || []).length;
if (kortit.length !== korttejaKaikkiaan) v('activities.ts', `jäsennin löysi ${kortit.length}/${korttejaKaikkiaan} korttia (title ja operator rivien on oltava id:n perässä)`);

// --- Napin kohteet ------------------------------------------------------------------------
const osio = (nimi) => { const i = s.indexOf(`export const ${nimi}`); if (i < 0) return ''; return s.slice(i, s.indexOf('\n};', i)); };
const avaimet = (teksti) => new Map([...teksti.matchAll(/\n\s*'([^']+)':\s*([^\n]*)/g)].map((m) => [m[1], m[2]]));
const tuote = avaimet(osio('GYG_PRODUCT'));
const selaus = avaimet(osio('GYG_BROWSE'));
const virallinen = avaimet(osio('OFFICIAL_SITE'));
const kumppani = new Map([...avaimet(osio('PARTNER_SITE')), ...avaimet(osio('PARTNER_PAGE'))]);
const nb = (() => { const i = s.indexOf('const NON_BOOKABLE'); return new Set([...s.slice(i, s.indexOf(']);', i)).matchAll(/'([^']+)'/g)].map((m) => m[1])); })();
const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return '?'; } };
const tanaan = new Date().toISOString().slice(0, 10);

// --- Tarkistukset -------------------------------------------------------------------------
const kortinIdt = new Set(kortit.map((k) => k.id));
for (const id of Object.keys(data)) if (!kortinIdt.has(id)) v(id, 'jarjestajat.json:ssa on rivi kortille, jota ei ole activities.ts:ssä');
for (const k of kortit) {
  const r = data[k.id];
  if (!r) { v(k.id, 'kortilta puuttuu rivi jarjestajat.json:sta (lue järjestäjä ja kirjaa lähde)'); continue; }
  const { tapa, jarjestaja, lahde, luettu } = r;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(luettu ?? '') || luettu > tanaan) v(k.id, `luettu "${luettu}" ei ole menneisyyden ISO-päivä`);
  if (lahde !== undefined && lahde !== null && !/^https:\/\//.test(lahde)) v(k.id, `lahde "${lahde}" ei ole https-osoite`);
  if (lahde === null && !r.huom) v(k.id, 'lahde null vaatii huom-kentän (miksi omaa sivua ei ole)');
  const tyhja = tapa === 'selaus' || tapa === 'omatoiminen' || (tapa === 'gyg-tuote' && r.gygTarjoaja === null);
  if (tyhja && jarjestaja !== '') v(k.id, `tapa ${tapa}: järjestäjän pitää olla tyhjä (nappi ei avaa yhden yrityksen retkeä)`);
  if (!tyhja && !jarjestaja) v(k.id, `tapa ${tapa}: järjestäjä puuttuu`);
  if (!kirjoita && k.operator !== jarjestaja) v(k.id, `operator "${k.operator}" ≠ jarjestajat.json "${jarjestaja}" (aja --kirjoita)`);
  switch (tapa) {
    case 'gyg-tuote': {
      const t = (tuote.get(k.id) || '').match(/-(t\d+)'/)?.[1];
      if (!t) v(k.id, 'tapa gyg-tuote, mutta kortilla ei ole GYG_PRODUCT-riviä');
      else if (t !== r.gygTuote) v(k.id, `GYG_PRODUCT on ${t}, jarjestajat.json ${r.gygTuote}: lue uuden tuotteen tarjoaja`);
      if (!('gygTarjoaja' in r)) v(k.id, 'gygTarjoaja puuttuu (GYG:n tuotesivun tarjoaja sanasta sanaan tai null)');
      break;
    }
    case 'selaus': if (!selaus.has(k.id)) v(k.id, 'tapa selaus, mutta kortilla ei ole GYG_BROWSE-riviä'); break;
    case 'virallinen': {
      const u = (virallinen.get(k.id) || '').match(/'([^']+)'/)?.[1];
      if (!u) v(k.id, 'tapa virallinen, mutta kortilla ei ole OFFICIAL_SITE-riviä');
      else if (host(u) !== host(lahde)) v(k.id, `OFFICIAL_SITE ${host(u)} ≠ lähde ${host(lahde)}`);
      break;
    }
    case 'kumppani': if (!kumppani.has(k.id)) v(k.id, 'tapa kumppani, mutta kortilla ei ole PARTNER_SITE/PARTNER_PAGE-riviä'); break;
    case 'omatoiminen': if (!nb.has(k.id) || virallinen.has(k.id)) v(k.id, 'tapa omatoiminen vaatii NON_BOOKABLE-rivin ilman OFFICIAL_SITE-riviä'); break;
    default: v(k.id, `tuntematon tapa "${tapa}"`);
  }
  if (tuote.has(k.id) && tapa !== 'gyg-tuote' && !kumppani.has(k.id)) v(k.id, `kortilla on GYG_PRODUCT-rivi, mutta tapa on ${tapa}`);
}

// --- Luottamuspaneeli ---------------------------------------------------------------------
const l = fs.readFileSync(LUOT, 'utf8');
for (const m of l.matchAll(/'([a-z0-9äö-]+)':\s*\{\s*jarjestaja:\s*'([^']*)'[\s\S]*?gygTuote:\s*'(t\d+)'/g)) {
  const r = data[m[1]];
  if (!r) { v(m[1], 'luottamus.ts:n kortilla ei ole riviä jarjestajat.json:ssa'); continue; }
  if (r.jarjestaja !== m[2]) v(m[1], `luottamus.ts järjestäjä "${m[2]}" ≠ "${r.jarjestaja}"`);
  if (r.gygTuote !== m[3]) v(m[1], `luottamus.ts tuote ${m[3]} ≠ ${r.gygTuote}`);
}

if (virheet.length) {
  console.error(`✗ assert-jarjestajat: ${virheet.length} löydöstä\n  ` + virheet.join('\n  '));
  process.exit(1);
}

if (kirjoita) {
  let uusi = s; let muutettu = 0;
  for (const k of [...kortit].reverse()) {
    const arvo = data[k.id].jarjestaja;
    if (arvo === k.operator) continue;
    uusi = uusi.slice(0, k.litAlku) + `'${arvo.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'` + uusi.slice(k.litLoppu);
    muutettu++;
  }
  fs.writeFileSync(AKT, crlf ? uusi.split('\n').join('\r\n') : uusi);
  console.log(`✓ assert-jarjestajat --kirjoita: ${muutettu} operator-kenttää päivitetty`);
} else {
  const lkm = (t) => Object.values(data).filter((r) => r.tapa === t).length;
  console.log(`✓ assert-jarjestajat: ${kortit.length} korttia (tuote ${lkm('gyg-tuote')}, virallinen ${lkm('virallinen')}, kumppani ${lkm('kumppani')}, selaus ${lkm('selaus')}, omatoiminen ${lkm('omatoiminen')})`);
}
