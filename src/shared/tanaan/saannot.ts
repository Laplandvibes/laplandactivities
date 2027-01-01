/**
 * MITÄ TÄNÄÄN? Kolme retkeä, joista jokaisella on eri syy: Edullisin, Sopii tähän säähän ja Lasten kanssa.
 * Valinta tehdään näillä säännöillä, ei kielimallilla, joten sama tilanne antaa aina saman vastauksen ja säännöt voi testata
 * (scripts/tanaan.test.mjs). Tiedosto on pelkkiä funktioita.
 *
 * 1. Mukana ovat vain lähdöt, jotka on luettu järjestäjän kalenterista enintään 15 minuuttia sitten, joissa on tilaa ja joihin
 *    on vähintään 90 minuuttia. Vanhaa lukua ei näytetä vapaana.
 * 2. Lähtöpaikka on enintään 60 kilometrin päässä kävijästä tai valitusta paikkakunnasta.
 * 3. Ensin tämän päivän lähdöt, sitten huomisen ja sen jälkeen lähin päivä viikon sisällä. Kortissa lukee aina, mistä päivästä on kyse.
 * 4. Edullisin on aikuisen halvin hinta niistä, joiden hinta on sama myös varaussivulla (gygHinnat.ts). Tasatilanteessa aikaisempi lähtö.
 * 5. Lasten kanssa kelpaa retki, jonka ikäraja on enintään 6 vuotta, kesto enintään 3 tuntia ja lähtö kello 8–17. Niistä halvin, ja
 *    retket, joiden hintaa ei näytetä, viimeisenä.
 * 6. Sopii tähän säähän saa eniten pisteitä retken ajan sääennusteesta (saapisteet), joten se etsitään enintään kahden vuorokauden
 *    päästä. Revontuliretki kelpaa vain, kun revontulien mahdollisuus on retken aikana vähintään 25 %.
 * 7. Sama retki on vain yhdessä kortissa, myös eri mittaisena. Ensin valitaan edullisin, sitten lasten retki ja viimeisenä säähän
 *    sopiva.
 * 8. Jos jollekin syylle ei löydy retkeä, sen paikalla on seuraava vapaa lähtö (syy Lähtee ensin).
 */
import { naytettavaHinta } from './gygHinnat.ts';
import { TANAAN_PAIKAT, TANAAN_RETKET, type Lahto, type SaaTunti, type TanaanPaikka, type TanaanRetki, type TanaanVastaus } from './retket.ts';

export const RAJAT = {
  luettuMin: 15,
  ehtiiMin: 90,
  sadeKm: 60,
  lastenIka: 6,
  lastenKesto: 180,
  lastenAika: ['08:00', '17:00'],
  /** Montako päivää katsotaan tästä päivästä alkaen. */
  paivia: 7,
  revontuliPct: 25,
} as const;

export type Syy = 'edullisin' | 'saa' | 'lapset' | 'ensin';
/** Miksi retki sopii säähän. Sivu kirjoittaa siitä lauseen lukijan kielellä. */
export type SaaSyy = { laji: 'revontulet'; pct: number } | { laji: 'tyyni' | 'selkea' | 'pakkanen' | 'tuuli' | 'sade'; temp: number; wind: number };
export interface Ehdotus {
  syy: Syy;
  retki: TanaanRetki;
  lahto: Lahto;
  /** Aikuisen hinta, kun se on sama järjestäjällä ja varaussivulla. null = "Hinta näkyy varaussivulla". */
  hinta: number | null;
  /** Kilometriä kävijästä tai valitun paikan keskustasta, kokonaisina ja arviona tietä pitkin. */
  km: number;
  /** 0 = tänään, 1 = huomenna. */
  paivia: number;
  saaSyy: SaaSyy | null;
}
export interface Paikka { lat: number; lng: number }

const HELSINKI = 'Europe/Helsinki';
/** Päivä Suomen aikaa, muodossa 2026-12-25. */
export const suomenPaiva = (d: Date): string => new Intl.DateTimeFormat('sv-SE', { timeZone: HELSINKI, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
/** Päivät tästä päivästä alkaen, yhteensä `n`. */
export const paivatAlkaen = (pv: string, n: number): string[] => Array.from({ length: n }, (_, i) => new Date(Date.parse(`${pv}T12:00:00Z`) + i * 86_400_000).toISOString().slice(0, 10));

/** Suomen seinäkellon aika hetkeksi. Ero UTC:hen kysytään ajalta itseltään, joten kesä- ja talviaika ovat oikein. */
export function hetki(pv: string, klo: string): number {
  const utc = Date.parse(`${pv}T${klo}:00Z`);
  const osat = new Intl.DateTimeFormat('sv-SE', { timeZone: HELSINKI, dateStyle: 'short', timeStyle: 'medium' }).format(new Date(utc)).replace(' ', 'T');
  return utc - (Date.parse(`${osat}Z`) - utc);
}

/** Matka tietä pitkin, arvio: linnuntie kertaa 1,25. */
export function matkaKm(a: Paikka, b: Paikka): number {
  const r = Math.PI / 180;
  const x = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(x)) * 1.25);
}
/** Lähin paikkakunta, jolla on luettavia lähtöjä, tai null, jos kaikki ovat kauempana kuin säännön raja. */
export function lahinPaikka(p: Paikka): TanaanPaikka | null {
  const j = (Object.keys(TANAAN_PAIKAT) as TanaanPaikka[]).map((k) => ({ k, km: matkaKm(p, TANAAN_PAIKAT[k]) })).sort((a, b) => a.km - b.km)[0];
  return j.km <= RAJAT.sadeKm ? j.k : null;
}

const luvut = (t: readonly (number | null)[]): number[] => t.filter((n): n is number => n !== null && Number.isFinite(n));

/**
 * Pisteet 0–100 retken ajan ennusteesta. Lähtökohta on 60.
 *   taivas   pisteet = revontulien mahdollisuus, alle 25 % ei kelpaa
 *   avoin    tuuli yli 5 m/s −6 jokaisesta metristä, tuntuu alle −15 °C −2 asteelta, sade −12 millimetriltä, selkeä sää +12
 *   metsa    tuuli yli 8 m/s −2 metristä, tuntuu alle −20 °C −2 asteelta, sade −5 millimetriltä, selkeä sää +8
 *   sisalla  aina 55, joten se voittaa vasta huonolla säällä
 * Yli viiden tunnin retkestä −15, kun pakkanen tuntuu alle −15 asteelta.
 */
export function saapisteet(r: TanaanRetki, tunnit: readonly SaaTunti[], revontulet: readonly { t: string; pct: number | null }[], alku: number): { pisteet: number; syy: SaaSyy | null } {
  const loppu = alku + r.kesto * 60_000;
  const sisalla = <T extends { t: string }>(l: readonly T[]) => l.filter((h) => { const t = Date.parse(h.t); return t + 3_600_000 > alku && t < loppu; });
  if (r.saa === 'taivas') {
    const pct = Math.max(0, ...luvut(sisalla(revontulet).map((h) => h.pct)));
    return pct >= RAJAT.revontuliPct ? { pisteet: Math.min(100, 35 + pct), syy: { laji: 'revontulet', pct: Math.round(pct) } } : { pisteet: 0, syy: null };
  }
  const h = sisalla(tunnit);
  const tuntuu = luvut(h.map((x) => x.feels ?? x.temp));
  const lampo = luvut(h.map((x) => x.temp));
  const tuulet = luvut(h.map((x) => x.wind));
  if (tuntuu.length === 0 || lampo.length === 0 || tuulet.length === 0) return { pisteet: 0, syy: null };
  if (r.saa === 'sisalla') return { pisteet: 55, syy: null };
  const kylmin = Math.min(...tuntuu);
  const temp = Math.round(lampo.reduce((a, b) => a + b, 0) / lampo.length);
  const tuuli = Math.max(...tuulet);
  const sade = luvut(h.map((x) => x.rain)).reduce((a, b) => a + b, 0);
  const pilvet = luvut(h.map((x) => x.cloud));
  const pilvi = pilvet.length > 0 ? pilvet.reduce((a, b) => a + b, 0) / pilvet.length : 100;
  const avoin = r.saa === 'avoin';
  let p = 60;
  p -= Math.max(0, tuuli - (avoin ? 5 : 8)) * (avoin ? 6 : 2);
  p -= Math.max(0, (avoin ? -15 : -20) - kylmin) * 2;
  p -= sade * (avoin ? 12 : 5);
  if (pilvi < 50) p += avoin ? 12 : 8;
  if (r.kesto > 300 && kylmin < -15) p -= 15;
  const wind = Math.round(tuuli);
  const laji = sade >= 1 ? 'sade' : tuuli >= 8 ? 'tuuli' : kylmin <= -18 ? 'pakkanen' : pilvi < 50 ? 'selkea' : 'tyyni';
  return { pisteet: Math.max(0, Math.min(100, Math.round(p))), syy: { laji, temp, wind } };
}

export interface Tulos {
  /** Kolme ehdotusta järjestyksessä Edullisin, Sopii tähän säähän, Lasten kanssa. Vähemmän, jos vapaita retkiä on vähemmän. */
  ehdotukset: Ehdotus[];
  /** Vapaita lähtöjä säteen sisällä tänään ja huomenna. */
  tanaan: number;
  huomenna: number;
  /** Aikuisen halvin näytettävä hinta tältä päivältä. Kun tänään ei ole vapaata, huomiselta. null = yhtään hintaa ei näytetä. */
  halvin: number | null;
}

export function valitse(v: TanaanVastaus | null, kavija: Paikka, nyt: number): Tulos {
  const tyhja: Tulos = { ehdotukset: [], tanaan: 0, huomenna: 0, halvin: null };
  if (!v || !(nyt - Date.parse(v.luettu) <= RAJAT.luettuMin * 60_000)) return tyhja;
  const paivat = paivatAlkaen(suomenPaiva(new Date(nyt)), RAJAT.paivia);
  const ehdokkaat = v.lahdot.flatMap((lahto) => {
    const retki = TANAAN_RETKET.find((r) => r.id === lahto.id);
    const paivia = paivat.indexOf(lahto.pv);
    if (!retki || paivia < 0 || lahto.paikkoja === 0 || !(lahto.aikuinen > 0)) return [];
    const alku = hetki(lahto.pv, lahto.klo);
    if (alku - nyt < RAJAT.ehtiiMin * 60_000) return [];
    const km = matkaKm(kavija, retki);
    if (km > RAJAT.sadeKm) return [];
    return [{ lahto, retki, hinta: naytettavaHinta(lahto, nyt), km, alku, paivia, saa: saapisteet(retki, v.saa[retki.paikka] ?? [], v.revontulet[retki.paikka] ?? [], alku) }];
  });
  type E = (typeof ehdokkaat)[number];
  const kaytetty = new Set<string>();
  const sama = (r: TanaanRetki) => r.sama ?? r.id;
  /** Paras lähimmältä päivältä, jolta kelpaava retki löytyy. */
  const paras = (kelpaa: (e: E) => boolean, vertaa: (a: E, b: E) => number): E | null => {
    const l = ehdokkaat.filter((e) => !kaytetty.has(sama(e.retki)) && kelpaa(e)).sort((a, b) => a.paivia - b.paivia || vertaa(a, b) || a.alku - b.alku || a.km - b.km);
    if (l.length === 0) return null;
    kaytetty.add(sama(l[0].retki));
    return l[0];
  };
  const halvempi = (a: E, b: E) => (a.hinta === b.hinta ? 0 : (a.hinta ?? Infinity) - (b.hinta ?? Infinity));
  const edullisin = paras((e) => e.hinta !== null, halvempi);
  const lapset = paras(
    (e) => e.retki.ika !== null && e.retki.ika <= RAJAT.lastenIka && e.retki.kesto <= RAJAT.lastenKesto && e.lahto.klo >= RAJAT.lastenAika[0] && e.lahto.klo <= RAJAT.lastenAika[1] && (e.lahto.paikkoja ?? 3) >= 3,
    halvempi,
  );
  const saa = paras((e) => e.saa.pisteet > 0 && e.saa.syy !== null, (a, b) => b.saa.pisteet - a.saa.pisteet);
  const ensin = () => paras(() => true, () => 0);
  const kortti = (syy: Syy, e: E | null): Ehdotus[] => {
    const x = e ?? ensin();
    return x ? [{ syy: e ? syy : 'ensin', retki: x.retki, lahto: x.lahto, hinta: x.hinta, km: x.km, paivia: x.paivia, saaSyy: e && syy === 'saa' ? x.saa.syy : null }] : [];
  };
  const tanaan = ehdokkaat.filter((e) => e.paivia === 0);
  const huomenna = ehdokkaat.filter((e) => e.paivia === 1);
  const hinnat = (tanaan.length > 0 ? tanaan : huomenna).flatMap((e) => e.hinta ?? []);
  return {
    ehdotukset: [...kortti('edullisin', edullisin), ...kortti('saa', saa), ...kortti('lapset', lapset)],
    tanaan: tanaan.length,
    huomenna: huomenna.length,
    halvin: hinnat.length > 0 ? Math.min(...hinnat) : null,
  };
}
