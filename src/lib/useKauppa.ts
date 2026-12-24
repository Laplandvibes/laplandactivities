import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { KAUPPA_RETKET, type KauppaRetki } from '../data/kauppa';
import { KAUPPAHINNAT, type KauppaHinta } from '../data/kauppaHinnat';
import { KAUPPA_SUOSIO } from '../data/kauppaSuosio';
import { useLang } from '../i18n/useLang';
import { gygAvailable } from '../shared/gyg/picks';
import { hae, hintaTuore, kirjoitaValinnat, lueValinnat, omatKortit, suodata, tuoteKortti, type Kauppakortti, type Valinnat } from './kauppa';
import { useOwnTrips } from './useOwnTrips';

/** Retken hinta, jos se on luettu viimeisten seitsemän päivän aikana. Vanha hinta ei näy, vaikka sivua ei olisi rakennettu uudelleen. */
export function retkenHinta(id: string, nyt: number = Date.now()): KauppaHinta | null {
  const h = Object.prototype.hasOwnProperty.call(KAUPPAHINNAT, `t${id}`) ? KAUPPAHINNAT[`t${id}`] : null;
  return h && hintaTuore(h.luettu, nyt) ? h : null;
}

/** Alin hinta, kun sama retki on eri mittaisina. Alkaen-hintaa ei sanota, jos lyhimmän hintaa ei tiedetä. */
export function alinHinta(r: KauppaRetki, nyt: number = Date.now()): KauppaHinta | null {
  if (!r.kestot) return retkenHinta(r.id, nyt);
  if (!retkenHinta(r.kestot[0].id, nyt)) return null;
  return r.kestot.flatMap((k) => retkenHinta(k.id, nyt) ?? []).reduce((a, b) => (b.aikuinen < a.aikuinen ? b : a));
}

export interface Kauppa {
  valinnat: Valinnat;
  /** Vaihtaa valinnan osoitteeseen. Sivu ei hyppää, eikä takaisin-nappi käy läpi jokaista valintaa. */
  aseta: (muutos: Partial<Valinnat>) => void;
  osumat: Kauppakortti[];
  lahin: boolean;
  luovuttu: ReturnType<typeof hae>['luovuttu'];
  /** Tarkkoja osumia, jos valintaa muutetaan näin. */
  maara: (muutos: Partial<Valinnat>) => number;
  yhteensa: number;
  /** Valinnat osoitteen kyselynä: '' tai '?kind=husky&place=levi'. */
  kysely: string;
  /** Vanhin näytettävien hintojen lukupäivistä. */
  hinnatLuettu: string | null;
}

/** Kaupan retket: paikallisten yritysten omat (portaalin lista) ja kumppanin tuotteet, joita tällä kielellä voi varata. */
export function useKauppa(): Kauppa {
  const lang = useLang();
  const { trips } = useOwnTrips(lang);
  const [params, setParams] = useSearchParams();
  const [nyt] = useState(() => Date.now());
  const kortit = useMemo(() => {
    const sija = new Map(KAUPPA_SUOSIO.map((id, i) => [id, i]));
    return [
      ...omatKortit(trips),
      ...KAUPPA_RETKET.filter((r) => gygAvailable(`-t${r.id}`, lang)).map((r) => tuoteKortti(r, alinHinta(r, nyt)?.aikuinen ?? null, sija.get(r.id) ?? KAUPPA_SUOSIO.length)),
    ];
  }, [trips, lang, nyt]);
  const osoite = params.toString();
  return useMemo(() => {
    const p = new URLSearchParams(osoite);
    const valinnat = lueValinnat(p);
    const { osumat, lahin, luovuttu } = hae(kortit, valinnat);
    const omat = kirjoitaValinnat(valinnat).toString();
    const luetut = osumat.flatMap((k) => (k.tuote ? alinHinta(k.tuote, nyt)?.luettu ?? [] : [])).sort();
    return {
      valinnat, osumat, lahin, luovuttu, yhteensa: kortit.length,
      aseta: (muutos) => setParams(kirjoitaValinnat({ ...valinnat, ...muutos }, p), { replace: true, preventScrollReset: true }),
      maara: (muutos) => suodata(kortit, { ...valinnat, ...muutos }).length,
      kysely: omat ? `?${omat}` : '',
      hinnatLuettu: luetut[0] ?? null,
    };
  }, [kortit, osoite, setParams, nyt]);
}
