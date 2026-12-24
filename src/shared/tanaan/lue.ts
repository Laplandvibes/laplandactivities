/**
 * MITÄ TÄNÄÄN? Palvelimen lukija: vapaat lähdöt järjestäjien julkisista varauskalentereista, sää ja revontuliarvio sovelluksen
 * julkisista osoitteista. Yksi pyyntö kalenteria kohden, kaksi vain kuun vaihteessa. Kalenteri, joka ei
 * vastaa, jää pois: puuttuvaa lähtöä ei arvata. Ei salaisuuksia eikä kävijän tietoja, joten vastaus on kaikille sama.
 */
import { TANAAN_PAIKAT, TANAAN_RETKET, type Lahto, type SaaTunti, type TanaanPaikka, type TanaanRetki, type TanaanVastaus } from './retket.ts';
import { hetki, paivatAlkaen, RAJAT, suomenPaiva } from './saannot.ts';

const UA = 'Mozilla/5.0 (compatible; LaplandVibes-hintaluku/1.0; +https://laplandactivities.fi/how-we-compare/)';
const SOVELLUS = 'https://app.laplandvibes.com';
/** Saman retken lähtöjä päivää kohden: valintaan riittävät ensimmäiset. */
const LAHTOJA_PAIVASSA = 6;
type Hae = (url: string, init?: RequestInit) => Promise<Response>;

const olio = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {});
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const luku = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
/** "€1,234.00" → 1234 */
const eurot = (v: unknown): number | null => { const n = typeof v === 'string' && v.includes('€') ? Number(v.replace(/[^\d.]/g, '')) : NaN; return n > 0 ? n : null; };

/** Kalenterin kuukaudesta annettujen päivien vapaat lähdöt. Muoto luetaan varovasti: outo rivi jätetään pois. */
export function lahdotKalenterista(r: TanaanRetki, vastaus: unknown, paivat: readonly string[]): Lahto[] {
  const ulos: Lahto[] = [];
  for (const viikko of lista(olio(olio(vastaus).calendar).weeks)) for (const raaka of lista(olio(viikko).days)) {
    const d = olio(raaka);
    const pvm = luku(d.dateObj);
    const pv = pvm === null ? '' : new Date(pvm).toISOString().slice(0, 10);
    if (!paivat.includes(pv) || d.activityAvailabilityStatus !== 'AVAILABLE') continue;
    const hinnat = lista(d.totalPriceByRate).flatMap((h) => {
      const o = olio(h);
      if (olio(o.priceDetails).currency !== 'EUR') return [];
      const luokka = (id: number | undefined) => eurot(olio(lista(o.priceByPricingCategory).find((c) => olio(c).pricingCategoryId === id)).categoryPrice);
      const aikuinen = luokka(r.aikuinen);
      return aikuinen === null ? [] : [{ taso: o.rateId, aikuinen, lapsi: r.lapsi === undefined ? null : luokka(r.lapsi) }];
    });
    let samana = 0;
    for (const a of lista(d.availabilities)) {
      if (samana >= LAHTOJA_PAIVASSA) break;
      const s = olio(olio(a).activityAvailability);
      const klo = typeof s.startTime === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s.startTime) ? s.startTime : null;
      const maara = luku(olio(a).availabilityCount);
      if (!klo || olio(a).closed === true || s.availabilityStatus !== 'AVAILABLE' || (maara !== null && maara < 1)) continue;
      const tasot = lista(s.ratesAvailable);
      const h = hinnat.filter((x) => tasot.length === 0 || tasot.includes(x.taso)).sort((x, y) => x.aikuinen - y.aikuinen)[0];
      if (!h || ulos.some((l) => l.pv === pv && l.klo === klo)) continue;
      // Kalenteri ilmoittaa rajattoman määrän isona lukuna: silloin sanotaan vain, että on tilaa.
      samana += 1;
      ulos.push({ id: r.id, pv, klo, paikkoja: maara !== null && maara <= 60 ? maara : null, aikuinen: h.aikuinen, lapsi: h.lapsi });
    }
  }
  return ulos;
}

async function lueKalenteri(r: TanaanRetki, paivat: readonly string[], hae: Hae): Promise<Lahto[]> {
  const kuut = [...new Set(paivat.map((p) => p.slice(0, 7)))];
  const osat = await Promise.all(kuut.map(async (k) => {
    const [vuosi, kuu] = k.split('-').map(Number);
    const res = await hae(`https://widgets.bokun.io/widgets/${r.kanava}/activity/${r.tuote}/${vuosi}/${kuu}?currency=EUR&sessionId=${crypto.randomUUID()}&lang=en_GB`, {
      method: 'POST', headers: { 'User-Agent': UA, Accept: 'application/json', 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ pricingCategories: [{ id: r.aikuinen, quantity: r.vahintaan ?? 1 }, ...(r.lapsi === undefined ? [] : [{ id: r.lapsi, quantity: 1 }])] }),
    });
    if (!res.ok) throw new Error(`kalenteri ${res.status}`);
    return lahdotKalenterista(r, await res.json(), paivat);
  }));
  // Kuukauden kalenterissa on myös naapurikuun päiviä, joten vaihteessa sama lähtö voi tulla kahdesti.
  return osat.flat().filter((l, i, l0) => l0.findIndex((x) => x.pv === l.pv && x.klo === l.klo) === i);
}

const tieto = async (hae: Hae, url: string): Promise<Record<string, unknown>> => {
  const res = await hae(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
  return res.ok ? olio(await res.json()) : {};
};

export async function lueTanaan(hae: Hae, nyt: Date = new Date()): Promise<TanaanVastaus> {
  const paivat = paivatAlkaen(suomenPaiva(nyt), RAJAT.paivia);
  const loppu = nyt.getTime() + 48 * 3_600_000;
  const paikat = Object.keys(TANAAN_PAIKAT) as TanaanPaikka[];
  const [kalenterit, saat, taivas] = await Promise.all([
    Promise.allSettled(TANAAN_RETKET.map((r) => lueKalenteri(r, paivat, hae))),
    Promise.allSettled(paikat.map((p) => tieto(hae, `${SOVELLUS}/api/weather?lat=${TANAAN_PAIKAT[p].lat}&lng=${TANAAN_PAIKAT[p].lng}`))),
    tieto(hae, `${SOVELLUS}/api/aurora-tonight`).catch(() => ({})),
  ]);
  const saa: TanaanVastaus['saa'] = {};
  paikat.forEach((p, i) => {
    const v = saat[i];
    if (v.status !== 'fulfilled') return;
    saa[p] = lista(v.value.forecast).flatMap((x): SaaTunti[] => {
      const o = olio(x);
      return typeof o.t === 'string' && Date.parse(o.t) <= loppu ? [{ t: o.t, temp: luku(o.temp), feels: luku(o.feels), wind: luku(o.wind), cloud: luku(o.cloud), rain: luku(o.rain) }] : [];
    });
  });
  const revontulet: TanaanVastaus['revontulet'] = {};
  for (const x of lista(olio(taivas).places)) {
    const o = olio(x);
    const p = paikat.find((k) => k === (o.slug === 'kuusamo' ? 'ruka' : o.slug));
    if (!p || revontulet[p]) continue;
    const tama = lista(o.hours).flatMap((h) => { const t = olio(h).t; return typeof t === 'string' ? [{ t, pct: luku(olio(h).pct) }] : []; });
    // Seuraavista öistä arvio on yksi luku yötä kohden: se koskee iltaa ja yötä kello 18–02.
    const seuraavat = lista(o.nights).flatMap((n) => {
      const yo = olio(n).night; const pct = luku(olio(n).pct);
      return typeof yo === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(yo) ? Array.from({ length: 8 }, (_, i) => ({ t: new Date(hetki(yo, '18:00') + i * 3_600_000).toISOString(), pct })) : [];
    });
    revontulet[p] = [...tama, ...seuraavat];
  }
  return {
    luettu: nyt.toISOString(),
    lahdot: kalenterit.flatMap((k) => (k.status === 'fulfilled' ? k.value : [])),
    luetut: TANAAN_RETKET.filter((_, i) => kalenterit[i].status === 'fulfilled').map((r) => r.id),
    saa, revontulet,
  };
}
