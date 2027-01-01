import { COPY } from '../../locales/copy';
import type { KauppaCopy } from '../../locales/kauppa';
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
      <header className="kp-yla" data-lv-tp-tausta="hero">
        <HeroSlider kauppa />
        <div className="ev-sisus">
          <h1>{COPY[lang].hero.h1}</h1>
          <p><span className="max-sm:hidden">{t.leadAlku} </span>{sido(t.lead)}</p>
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
