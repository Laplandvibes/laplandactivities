import { naytettavaHinta } from '../shared/tanaan/gygHinnat.ts';
import { TANAAN_PAIKAT, TANAAN_RETKET, type TanaanPaikka, type TanaanVastaus } from '../shared/tanaan/retket.ts';
import { hetki, matkaKm, paivatAlkaen, RAJAT, suomenPaiva, type Paikka } from '../shared/tanaan/saannot.ts';
import type { KauppaPaikka } from '../data/kauppa.ts';

/**
 * Miten "Mitä tänään?" seuraa kaupan hakua. Lähtöjä luetaan viideltä paikkakunnalta (TANAAN_PAIKAT). Ennen muu paikka näytti
 * huomaamatta Rovaniemen lähdöt (Hero 1.1.2027). Pelkkiä funktioita, testi scripts/kauppa.test.mjs.
 */
/** Kuinka kaukaa lähintä paikkaa ehdotetaan, kilometriä tietä pitkin arvioituna. */
export const EHDOTUS_KM = 150;
const MUUT: Partial<Record<KauppaPaikka, Paikka>> = {
  saariselka: { lat: 68.419, lng: 27.413 }, inari: { lat: 68.906, lng: 27.029 }, posio: { lat: 66.11, lng: 28.166 }, tornio: { lat: 65.848, lng: 24.147 },
  kilpisjarvi: { lat: 69.045, lng: 20.797 }, kirkkoniemi: { lat: 69.727, lng: 30.045 },
};

export type TanaanNayta =
  | { tila: 'paikka'; paikka: TanaanPaikka }
  /** Koko Lappi: määrä kaikista paikoista, kortit alkavat Rovaniemeltä. */
  | { tila: 'kaikki'; paikka: TanaanPaikka }
  /** Valitusta paikasta ei lueta lähtöjä, mutta lähistöltä luetaan. */
  | { tila: 'lahin'; paikka: TanaanPaikka }
  | { tila: 'piilo' };

/** `kuukausi` on haun Milloin-valinta. Vapaat lähdöt luetaan viikoksi, joten muulle kuukaudelle osio ei kerro mitään. */
export function tanaanNayta(haettu: KauppaPaikka | null, kuukausi: number | null, nyt: number): TanaanNayta {
  if (kuukausi !== null && !paivatAlkaen(suomenPaiva(new Date(nyt)), RAJAT.paivia).some((p) => Number(p.slice(5, 7)) === kuukausi)) return { tila: 'piilo' };
  if (haettu === null) return { tila: 'kaikki', paikka: 'rovaniemi' };
  if (haettu === 'pyha-luosto') return { tila: 'paikka', paikka: 'pyha' };
  if (Object.prototype.hasOwnProperty.call(TANAAN_PAIKAT, haettu)) return { tila: 'paikka', paikka: haettu as TanaanPaikka };
  const tama = MUUT[haettu];
  if (!tama) return { tila: 'piilo' };
  const [lahin] = (Object.keys(TANAAN_PAIKAT) as TanaanPaikka[]).map((k) => ({ k, km: matkaKm(tama, TANAAN_PAIKAT[k]) })).sort((a, b) => a.km - b.km);
  return lahin.km <= EHDOTUS_KM ? { tila: 'lahin', paikka: lahin.k } : { tila: 'piilo' };
}

/**
 * Lähtöjä ei saatu luettua, tai viimeksi luetut ovat vanhoja. Silloin osio ja yläosan rivi ovat piilossa (Hero 1.1.2027), eikä sivu
 * väitä, ettei vapaita paikkoja ole.
 */
export const eiTietoa = (tila: 'haetaan' | 'valmis' | 'virhe', v: TanaanVastaus | null, nyt: number): boolean =>
  tila !== 'haetaan' && !(v !== null && nyt - Date.parse(v.luettu) <= RAJAT.luettuMin * 60_000);

/** Vapaat lähdöt tänään ja huomenna kaikista paikoista. Samat ehdot kuin korteilla (saannot.ts), mutta ilman etäisyyttä. */
export function kokoLappi(v: TanaanVastaus | null, nyt: number): { tanaan: number; huomenna: number; halvin: number | null } {
  if (!v || !(nyt - Date.parse(v.luettu) <= RAJAT.luettuMin * 60_000)) return { tanaan: 0, huomenna: 0, halvin: null };
  const [tama, huominen] = paivatAlkaen(suomenPaiva(new Date(nyt)), 2);
  const vapaat = v.lahdot.filter((l) => l.paikkoja !== 0 && l.aikuinen > 0 && TANAAN_RETKET.some((r) => r.id === l.id) && hetki(l.pv, l.klo) - nyt >= RAJAT.ehtiiMin * 60_000);
  const a = vapaat.filter((l) => l.pv === tama);
  const b = vapaat.filter((l) => l.pv === huominen);
  const hinnat = (a.length > 0 ? a : b).flatMap((l) => naytettavaHinta(l, nyt) ?? []);
  return { tanaan: a.length, huomenna: b.length, halvin: hinnat.length > 0 ? Math.min(...hinnat) : null };
}
