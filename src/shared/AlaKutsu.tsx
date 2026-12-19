import { useEffect, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { alareunaVarattu, ensiruutuOhi, useEnsiruutuOhi, useVaraTila } from './ruutu';
import './perhe.css';

/** Kutsu, jolla on ruudun alareuna juuri nyt. Yhteinen kaikille kutsuille, jotta niitä on näkyvissä enintään yksi. */
let haltija: HTMLElement | null = null;

/**
 * Pieni kutsu ruudun alareunassa: sovellusmainos ja uutiskirje käyttävät samaa osaa.
 * Ei ikkuna eikä taustaa tummentava ponnahdus. Näkyy vain, kun ensimmäinen ruutu on ohitettu eikä alareunassa ole muuta.
 */
export default function AlaKutsu({ kuva, kuvaLuokka, otsikko, teksti, sulje, onSulje, onNakyy, sama, children }: {
  kuva: string;
  kuvaLuokka?: string;
  otsikko: ReactNode;
  teksti?: ReactNode;
  /** Sulje-napin nimi ruudunlukijalle. */
  sulje: string;
  onSulje: () => void;
  /** Kutsutaan kerran, kun kutsu oikeasti näkyy. */
  onNakyy?: () => void;
  /** Sivun oma osio, joka pyytää samaa asiaa (valitsin). Kun se on tullut näkyviin, kutsua ei enää tarvita. */
  sama?: string;
  /** Toimintanappi (luokka lvy-nappi). */
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const ohi = useEnsiruutuOhi();
  const [varattu, setVarattu] = useState(true);
  useEffect(() => {
    const oma = ref.current;
    const katso = () => {
      const osio = sama ? document.querySelector(sama) : null;
      // Kaksi kutsua voi laueta samasta vierityksestä ennen kuin kumpikaan on piirtynyt, joten paikka varataan heti.
      const toisella = !!haltija && haltija !== oma && haltija.isConnected;
      const kiinni = toisella || !ensiruutuOhi() || alareunaVarattu(oma) || (!!osio && osio.getBoundingClientRect().top < window.innerHeight);
      if (!kiinni) haltija = oma; else if (haltija === oma) haltija = null;
      setVarattu(kiinni);
    };
    katso();
    const t = window.setInterval(katso, 1000);
    window.addEventListener('scroll', katso, { passive: true });
    return () => {
      window.clearInterval(t);
      window.removeEventListener('scroll', katso);
      if (haltija === oma) haltija = null;
    };
  }, [sama]);
  const nakyvissa = ohi && !varattu;
  useVaraTila(ref, nakyvissa);
  const ilmoitettu = useRef(false);
  useEffect(() => {
    if (!nakyvissa || ilmoitettu.current) return;
    ilmoitettu.current = true;
    onNakyy?.();
  }, [nakyvissa, onNakyy]);

  return (
    <div ref={ref} role="complementary" className="lvy lvy-kutsu" hidden={!nakyvissa}>
      <img src={kuva} alt="" className={kuvaLuokka} decoding="async" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      <div>
        <div className="lvy-kutsu-ots">{otsikko}</div>
        {teksti && <p>{teksti}</p>}
      </div>
      <button type="button" className="lvy-ruksi" onClick={onSulje} aria-label={sulje}><X aria-hidden="true" /></button>
      {children}
    </div>
  );
}
