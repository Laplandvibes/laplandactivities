/**
 * [LV-HINNAT] Hintarivin koe: piirtää jokaisen hinnallisen retken hintarivin 12 kielellä ja testaa
 * reunatapaukset (vanha luku, yksi lähtöpäivä, puuttuva rivi). Ajo: `node scripts/hintarivi-koe.mjs`
 * (paketoi tämän rolldownilla ja ajaa). Poistumiskoodi 1 = jokin odotus ei täyttynyt.
 */
import { hintaRivi } from '../src/data/hintaRivi';
import { HINNAT } from '../src/data/hinnat';
import en from '../src/locales/copy.en';
import fi from '../src/locales/copy.fi';
import de from '../src/locales/copy.de';
import ja from '../src/locales/copy.ja';
import es from '../src/locales/copy.es';
import ptBR from '../src/locales/copy.ptBR';
import zhCN from '../src/locales/copy.zhCN';
import ko from '../src/locales/copy.ko';
import fr from '../src/locales/copy.fr';
import it from '../src/locales/copy.it';
import nl from '../src/locales/copy.nl';
import sv from '../src/locales/copy.sv';

const KIELET = { en, fi, de, ja, es, 'pt-BR': ptBR, 'zh-CN': zhCN, ko, fr, it, nl, sv };
const RETKET = ['rov-aurora-snowmobile', 'ruk-husky', 'yll-snowmobile', 'yll-aurora-hunt', 'lev-husky-safari'];
let virheita = 0;
const odota = (ehto: boolean, viesti: string) => { if (!ehto) { virheita++; console.error(`✗ ${viesti}`); } };

const paiva = (iso: string, lisaa = 0) => { const [v, k, p] = iso.split('-').map(Number); return new Date(Date.UTC(v, k - 1, p + lisaa, 12)); };

for (const [lang, copy] of Object.entries(KIELET)) {
  for (const id of RETKET) {
    const h = HINNAT[id];
    const nyt = h ? paiva(h.luettu) : new Date();
    const r = hintaRivi(id, lang, copy.trust.prices, nyt);
    if (id === 'lev-husky-safari') { odota(r === null, `${lang} ${id}: Polar Lightsilla ei saa olla hintaa`); continue; }
    odota(!!r, `${lang} ${id}: hintarivi puuttuu`);
    if (!r) continue;
    odota(!/\{|\}|undefined|NaN/.test(r.teksti), `${lang} ${id}: täyttämätön paikka: ${r.teksti}`);
    console.log(`${lang.padEnd(5)} ${id.padEnd(22)} ${r.teksti} · ${copy.trust.priceRead.replace('{date}', r.luettu)}`);
    // Vanhentunut luku (8 pv) ⇒ ei hintaa.
    odota(hintaRivi(id, lang, copy.trust.prices, paiva(h.luettu, 8)) === null, `${lang} ${id}: 8 pv vanha hinta näkyy yhä`);
    odota(hintaRivi(id, lang, copy.trust.prices, paiva(h.luettu, 7)) !== null, `${lang} ${id}: 7 pv vanha hinta katosi liian aikaisin`);
  }
}

// Yksi lähtöpäivä ⇒ ei hintaa (pohja sanoisi "24.12.–24.12.").
const vanha = HINNAT['ruk-husky'];
HINNAT['ruk-husky'] = { ...vanha, alku: vanha.alku, loppu: vanha.alku };
odota(hintaRivi('ruk-husky', 'fi', fi.trust.prices, paiva(vanha.luettu)) === null, 'yksi lähtöpäivä: hinta näkyy yhä');
// Hintaväli ⇒ range-pohja.
HINNAT['ruk-husky'] = { ...vanha, min: 150, max: 170 };
const vali = hintaRivi('ruk-husky', 'fi', fi.trust.prices, paiva(vanha.luettu));
odota(!!vali && vali.teksti.includes('150–170') && vali.teksti.includes('päivästä riippuen'), `hintaväli: ${vali?.teksti}`);
HINNAT['ruk-husky'] = vanha;

console.log(virheita ? `✗ ${virheita} odotusta ei täyttynyt` : '✓ hintarivi-koe: kaikki odotukset täyttyivät');
if (virheita) process.exitCode = 1;
