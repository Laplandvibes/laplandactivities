import { useEffect, useState } from 'react';
import type { TanaanVastaus } from './retket.ts';

const UUDELLEEN_MS = 5 * 60_000;
let jaettu: { osoite: string; klo: number; p: Promise<TanaanVastaus | null> } | null = null;

/** Yksi pyyntö viittä minuuttia kohden, vaikka sivulla on monta osaa, jotka kysyvät samaa. */
function hae(osoite: string): Promise<TanaanVastaus | null> {
  if (jaettu && jaettu.osoite === osoite && Date.now() - jaettu.klo < UUDELLEEN_MS - 5000) return jaettu.p;
  const p: Promise<TanaanVastaus | null> = fetch(osoite, { credentials: 'omit' })
    .then((r) => (r.ok ? (r.json() as Promise<TanaanVastaus>) : null))
    .then((v) => (v && Array.isArray(v.lahdot) && Array.isArray(v.luetut) && v.luetut.length > 0 ? v : null))
    .catch(() => null);
  const oma = { osoite, klo: Date.now(), p };
  jaettu = oma;
  void p.then((v) => { if (v === null && jaettu === oma) jaettu = null; });
  return p;
}

/** Vapaat lähdöt ja kello, joka kulkee: lähtö, johon ei enää ehdi, poistuu itsestään. `osoite` null = ei haeta. */
export function useTanaan(osoite: string | null): { tieto: TanaanVastaus | null; tila: 'haetaan' | 'valmis' | 'virhe'; nyt: number } {
  const [tieto, setTieto] = useState<TanaanVastaus | null>(null);
  const [tila, setTila] = useState<'haetaan' | 'valmis' | 'virhe'>('haetaan');
  const [nyt, setNyt] = useState(() => Date.now());
  useEffect(() => {
    if (!osoite) return;
    let elossa = true;
    const lue = () => {
      if (document.visibilityState === 'hidden') return;
      void hae(osoite).then((v) => {
        if (!elossa) return;
        setNyt(Date.now());
        if (v) { setTieto(v); setTila('valmis'); } else setTila((s) => (s === 'valmis' ? s : 'virhe'));
      });
    };
    lue();
    const kello = window.setInterval(() => { setNyt(Date.now()); lue(); }, 60_000);
    document.addEventListener('visibilitychange', lue);
    return () => { elossa = false; window.clearInterval(kello); document.removeEventListener('visibilitychange', lue); };
  }, [osoite]);
  return { tieto, tila, nyt };
}
