import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Retkilista kaupan sivuilla (#retket, data-retkilista) ja sen jälkeen Yöpaikka ja auto -osio, jossa on kumppanien mainokset. */
const ODOTA = '#retket, [data-retkilista], #yopaikka-ja-auto';
/** Mainoskortit ja mainoslinkit, joita sovelluksen kortti ei saa peittää (Hero 2.1.2027). */
const MAINOKSET = 'a[rel~="sponsored"], .mo, .mj-kortti, .vm, .vr-mainos, [data-hahmo-ad], [data-destination-partner]';

export interface Alue { left: number; top: number; right: number; bottom: number }
/** Kohta on ohi, kun sen loppu on noussut ruudun keskikohdan yläpuolelle. Sivulla, jolla kohtia ei ole, ei odoteta mitään. */
export const listaOhi = (loppu: number | null, korkeus: number): boolean => loppu === null || loppu < korkeus / 2;
/** Sovelluskortin paikka (shared/appPromo): puhelimella alareuna koko leveydeltä, muuten oikea alakulma. Mitat on mitattu väljästi. */
export const kortinAlue = (leveys: number, korkeus: number): Alue => (leveys < 640
  ? { left: 0, top: korkeus - 200, right: leveys, bottom: korkeus }
  : { left: leveys - 490, top: korkeus - 400, right: leveys, bottom: korkeus });
export const osuu = (a: Alue, b: Alue): boolean => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/** `ohi`: lukija on ohittanut listan ja mainosten osion. `tiella`: kortin paikalla on juuri nyt mainos. */
export function useSovelluskortinPaikka(): { ohi: boolean; tiella: boolean } {
  const { pathname } = useLocation();
  const [ohi, setOhi] = useState(false);
  const [tiella, setTiella] = useState(false);
  useEffect(() => {
    let ruutu = 0;
    const mittaa = () => {
      window.cancelAnimationFrame(ruutu);
      ruutu = 0;
      const kohdat = [...document.querySelectorAll(ODOTA)];
      const nytOhi = listaOhi(kohdat.length ? Math.max(...kohdat.map((x) => x.getBoundingClientRect().bottom)) : null, window.innerHeight);
      setOhi(nytOhi);
      // Kun kortti on jo sivulla, sen oma koko ratkaisee: otsikon rivimäärä vaihtelee kielittäin.
      const k = document.querySelector('.lvn-card')?.getBoundingClientRect();
      const arvio = kortinAlue(document.documentElement.clientWidth, window.innerHeight);
      const alue = k ? { left: Math.min(k.left - 8, arvio.left), top: Math.min(k.top - 12, arvio.top), right: arvio.right, bottom: arvio.bottom } : arvio;
      setTiella(nytOhi && [...document.querySelectorAll(MAINOKSET)].some((x) => !x.closest('.lvn, header') && osuu(x.getBoundingClientRect(), alue)));
    };
    const pyyda = () => { if (!ruutu) ruutu = window.requestAnimationFrame(mittaa); };
    // Lista latautuu sivun jälkeen ja kasvaa "Näytä lisää" -napista, joten sen korkeutta seurataan vierityksen lisäksi.
    const koko = new ResizeObserver(pyyda);
    koko.observe(document.body);
    // Suoraan vierityksestä: kortti ilmestyy samasta tapahtumasta, joten ruutua myöhempi mittaus näyttäisi sen hetken mainoksen päällä.
    window.addEventListener('scroll', mittaa, { passive: true });
    window.addEventListener('resize', pyyda);
    pyyda();
    return () => { koko.disconnect(); window.cancelAnimationFrame(ruutu); window.removeEventListener('scroll', mittaa); window.removeEventListener('resize', pyyda); };
  }, [pathname]);
  return { ohi, tiella };
}
