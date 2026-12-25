import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { KAUPPA_RETKET, type KauppaRetki } from '../data/kauppa';
import { KAUPPA_SUOSIO } from '../data/kauppaSuosio';
import { useLang } from '../i18n/useLang';
import { gygAvailable } from '../shared/gyg/picks';
import { GYG_KORTTI, GYG_TARKISTETTU, GYG_VAIHTELEE } from '../shared/tanaan/gygHinnat';
import { hae, hinnatVoimassa, kirjoitaValinnat, lueValinnat, omatKortit, suodata, tuoteKortti, type Kauppakortti, type Valinnat } from './kauppa';
import { useOwnTrips } from './useOwnTrips';

export interface RetkenHinta { euroa: number; /** Hinta riippuu päivästä tai valinnasta. */ alkaen: boolean }

/** Aikuisen hinta varaussivulla. Vanha hinta ei näy, vaikka sivua ei olisi rakennettu uudelleen. */
export function retkenHinta(id: string, nyt: number = Date.now()): RetkenHinta | null {
  const euroa = Object.prototype.hasOwnProperty.call(GYG_KORTTI, id) ? GYG_KORTTI[id] : null;
  return euroa !== null && hinnatVoimassa(nyt) ? { euroa, alkaen: GYG_VAIHTELEE.has(id) } : null;
}

/** Alin hinta, kun sama retki on eri mittaisina. Alkaen-hintaa ei sanota, jos lyhimmän hintaa ei tiedetä. */
export function alinHinta(r: KauppaRetki, nyt: number = Date.now()): RetkenHinta | null {
  if (!r.kestot) return retkenHinta(r.id, nyt);
  if (!retkenHinta(r.kestot[0].id, nyt)) return null;
  return { euroa: Math.min(...r.kestot.flatMap((k) => retkenHinta(k.id, nyt)?.euroa ?? [])), alkaen: true };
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
  /** Päivä, jona näytettävät hinnat katsottiin varaussivulta. null = yhdessäkään kortissa ei ole hintaa. */
  hinnatLuettu: string | null;
}

/** Kaupan retket: paikallisten yritysten omat (portaalin lista) ja kumppanin tuotteet, joita tällä kielellä voi varata. */
export function useKauppa(): Kauppa {
  const lang = useLang();
  const { trips } = useOwnTrips(lang);
  const [params, setParams] = useSearchParams();
  // Valinta näkyy heti omasta tilasta, ja osoite vaihtuu sen perään. Muuten valikon arvo palasi hetkeksi vanhaan, ja nopeista
  // nuolinäppäimen painalluksista osa katosi. Sekunnin kuluttua osoite on taas ainoa lähde.
  const [kesken, setKesken] = useState<string | null>(null);
  const osoite = kesken ?? params.toString();
  const viimeisin = useRef(osoite);
  const kello = useRef(0);
  useEffect(() => { viimeisin.current = osoite; }, [osoite]);
  const aseta = useCallback((muutos: Partial<Valinnat>) => {
    const p = new URLSearchParams(viimeisin.current);
    const uusi = kirjoitaValinnat({ ...lueValinnat(p), ...muutos }, p);
    viimeisin.current = uusi.toString();
    setKesken(viimeisin.current);
    setParams(uusi, { replace: true, preventScrollReset: true });
    window.clearTimeout(kello.current);
    kello.current = window.setTimeout(() => setKesken(null), 1000);
  }, [setParams]);
  const [nyt] = useState(() => Date.now());
  const kortit = useMemo(() => {
    const sija = new Map(KAUPPA_SUOSIO.map((id, i) => [id, i]));
    return [
      ...omatKortit(trips),
      ...KAUPPA_RETKET.filter((r) => gygAvailable(`-t${r.id}`, lang)).map((r) => tuoteKortti(r, alinHinta(r, nyt)?.euroa ?? null, sija.get(r.id) ?? KAUPPA_SUOSIO.length)),
    ];
  }, [trips, lang, nyt]);
  return useMemo(() => {
    const p = new URLSearchParams(osoite);
    const valinnat = lueValinnat(p);
    const { osumat, lahin, luovuttu } = hae(kortit, valinnat);
    const omat = kirjoitaValinnat(valinnat).toString();
    return {
      valinnat, osumat, lahin, luovuttu, yhteensa: kortit.length,
      aseta,
      maara: (muutos) => suodata(kortit, { ...valinnat, ...muutos }).length,
      kysely: omat ? `?${omat}` : '',
      hinnatLuettu: osumat.some((k) => k.tuote && k.hinta !== null) ? GYG_TARKISTETTU : null,
    };
  }, [kortit, osoite, aseta]);
}
