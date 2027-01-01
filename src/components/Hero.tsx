import { RETKET_KUMPPANILLA } from '../i18n/yhteistyossa';
import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AffiliateCTA from './AffiliateCTA';
import HeroSlider from './HeroSlider';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { currentSeason, currentSeasonBucket } from '../i18n/seasonWords';
import './ylaosa.css';

/**
 * Etusivun yläosa. Yksi iso kuva, pääotsikko, yksi pinkki ja yksi reunustettu nappi, ei muuta (18.12.2026: "liian monta cta
 * painiketta ja liikaa vaihtoehtoja"). Rakenne ja mitat ovat samat kuin stayinlapland.comin etusivulla, tyylit ylaosa.css:ssä.
 * Alle 1024 px kuva on oma kaistansa ja teksti sen alla vaalealla pohjalla. Napit ovat siellä heti otsikon alla, jotta päänappi
 * näkyy ilman vieritystä. Isommalla kuva täyttää yläosan ja teksti on sen päällä vasemmalla, tummennus vain tekstin kohdalla
 * (heroteksti-portti mittaa kontrastin kuvan päältä).
 */
export default function Hero({ omiaRetkia = false }: {
  /** Kun paikallisten yritysten retkiä on, nappi vie niihin eikä GetYourGuideen (Vesa 18.12.2026, SAANNOT.md kohta 58). */
  omiaRetkia?: boolean;
}) {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].hero;
  /* Virkkeet erikseen, jotta leveällä näytöllä rivi vaihtuu virkkeiden välistä. */
  const lead = (currentSeasonBucket() === 'winter' ? c.leadWinter : c.lead).match(/[^.。]+[.。]?/g) ?? [];
  /* Rivi puhuu reen ohjaamisesta, joten se on vain talvikuvan kanssa. */
  const rivi = currentSeason() === 'winter' ? c.sledLine : null;

  return (
    <section className="yo" lang={lang}>
      <div className="yo-kuva" data-lv-tp-tausta="hero">
        <HeroSlider />
      </div>
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 xl:px-8">
        <div className="yo-levy">
          <div>
            <h1>{c.h1}</h1>
            {rivi && <p className="yo-rivi">{rivi}</p>}
          </div>
          {/* 🔴 Pääpainike on SELAUSNAPPI ("Selaa retkiä", 8.10.2026): se avaa listan, ei tuotetta, joten se ei lupaa varausta. */}
          <div className="yo-teko">
            {omiaRetkia ? (
              <Link to={to('/local-tours')} className="lvy-nappi">{c.primaryCta} <ArrowRight aria-hidden="true" /></Link>
            ) : (
              <AffiliateCTA partner="activities" sid="hero_browse_lapland" destination="lappi-suomi-l2652" className="lvy-nappi">{RETKET_KUMPPANILLA[lang]} <ArrowRight aria-hidden="true" /></AffiliateCTA>
            )}
            <Link to={to('/destinations')} className="yo-reuna">{c.secondaryCta}</Link>
          </div>
          <p className="yo-johdanto">{lead.map((v, i) => <Fragment key={v}>{i > 0 && !/^(ja|zh)/.test(lang) && ' '}<span>{v.trim()}</span></Fragment>)}</p>
        </div>
      </div>
    </section>
  );
}
