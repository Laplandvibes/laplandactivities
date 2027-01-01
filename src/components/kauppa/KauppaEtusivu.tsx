import { COPY } from '../../locales/copy';
import type { KauppaCopy } from '../../locales/kauppa';
import { currentSeason } from '../../i18n/seasonWords';
import { useLang } from '../../i18n/useLang';
import { useKauppa } from '../../lib/useKauppa';
import HeroSlider from '../HeroSlider';
import { sido } from '../osat/apu';
import KauppaTulokset from './Kauppa';
import KauppaHaku from './KauppaHaku';
import LajiLaatat from './LajiLaatat';
import TanaanOsa, { TanaanNosto } from './TanaanOsa';
import './kauppa.css';

/** Etusivun ensimmäinen ruutu on kauppa: otsikko, haku, lajit kuvina ja heti niiden alla retket. */
export default function KauppaEtusivu({ t }: { t: KauppaCopy }) {
  const lang = useLang();
  const kauppa = useKauppa();
  return (
    <>
    <section className="kp" id="retket" lang={lang}>
      {/* Vesa 1.1.2027 ohjaajan paikalta otetusta kuvasta: "hero kuva pitää säilyttää, se on niin hieno tuossa alussa". Kaari ja koirat näkyvät
          joka leveydellä, ja haku alkaa vasta koirien alapuolelta (mitat: kauppa.css, --kp-kuva-k). */}
      <header className="kp-yla">
        <div className="kp-kuva" data-lv-tp-tausta="hero"><HeroSlider /></div>
        <div className="ev-sisus">
          <h1>{COPY[lang].hero.h1}</h1>
          {currentSeason() === 'winter' && <p className="kp-rivi">{COPY[lang].hero.sledLine}</p>}
          <p className="kp-johdanto">{t.leadAlku} {sido(t.lead)}</p>
        </div>
      </header>
      <div className="ev-sisus">
        <KauppaHaku kauppa={kauppa} t={t} sivu="etusivu" />
        <LajiLaatat kauppa={kauppa} t={t} />
        <TanaanNosto t={t} haettu={kauppa.valinnat.place} />
        <KauppaTulokset kauppa={kauppa} t={t} sivu="etusivu" />
      </div>
    </section>
    <TanaanOsa t={t} haettu={kauppa.valinnat.place} />
    </>
  );
}
