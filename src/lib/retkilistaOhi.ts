import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Retkilista jokaisella kaupan sivulla: kohteet ja lajit (#retket), kaikki retket ja paikalliset yritykset (data-retkilista). */
const LISTA = '#retket, [data-retkilista]';

/** Lista on ohi, kun sen loppu on noussut ruudun keskikohdan yläpuolelle. Sivulla ilman listaa ei odoteta mitään. */
export const listaOhi = (loppu: number | null, korkeus: number): boolean => loppu === null || loppu < korkeus / 2;

/** Onko lukija vierittänyt retkilistan ohi? Muuttuu takaisin, kun hän palaa listaan. */
export function useRetkilistaOhi(): boolean {
  const { pathname } = useLocation();
  const [ohi, setOhi] = useState(false);
  useEffect(() => {
    let ruutu = 0;
    const mittaa = () => {
      ruutu = 0;
      const listat = [...document.querySelectorAll(LISTA)];
      setOhi(listaOhi(listat.length ? Math.max(...listat.map((x) => x.getBoundingClientRect().bottom)) : null, window.innerHeight));
    };
    const pyyda = () => { if (!ruutu) ruutu = window.requestAnimationFrame(mittaa); };
    // Lista latautuu sivun jälkeen ja kasvaa "Näytä lisää" -napista, joten sen korkeutta seurataan vierityksen lisäksi.
    const koko = new ResizeObserver(pyyda);
    koko.observe(document.body);
    window.addEventListener('scroll', pyyda, { passive: true });
    window.addEventListener('resize', pyyda);
    pyyda();
    return () => { koko.disconnect(); window.cancelAnimationFrame(ruutu); window.removeEventListener('scroll', pyyda); window.removeEventListener('resize', pyyda); };
  }, [pathname]);
  return ohi;
}
