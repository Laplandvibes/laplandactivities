import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AffiliateCTA from './AffiliateCTA';
import HeroSlider from './HeroSlider';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { Erotinrivi, erotinOsat } from '../shared/Erotin';
import { LV_SANAMERKKI_PIENI } from './lvSanamerkki';

const NAPPI = 'lvy-nappi w-full !min-h-[54px] !px-9 !text-[17px] sm:w-auto';

/**
 * Etusivun yläosa. Vesa 18.12.2026: "liian monta cta painiketta ja liikaa vaihtoehtoja, ja heron päällä liian tumma overlay, joka ei
 * sovi vaaleamman teeman kanssa". Siksi yksi pinkki nappi ja yksi tekstilinkki, ei pikakortteja, ja valokuva on kirkas (SAANNOT.md
 * kohta 57). Alle 1024 px kuva on oma kaistansa ja teksti sen alla. Isommalla teksti on vasemmalla vaalealla pohjalla
 * ja kuva alkaa sen vierestä.
 * 🔴 Ei tummaa huntua eikä sumeita laikkuja takaisin: heroteksti-portti mittaa tekstin kontrastin kuvan päältä.
 */
export default function Hero({ omiaRetkia = false }: {
  /** Kun paikallisten yritysten retkiä on, nappi vie niihin eikä GetYourGuideen (Vesa 18.12.2026, SAANNOT.md kohta 58). */
  omiaRetkia?: boolean;
}) {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].hero;

  // Keep the hero height in `vh`. Tailwind v4 does NOT emit CSS for `svh`
  // arbitrary values here (min-h-[92svh] compiles to nothing at all), so the
  // min-height silently disappears and the hero collapses to content height
  // (~350px). Verified 2026-07-25 against the built CSS. Do not "modernise"
  // these units without checking dist/assets/*.css for the generated rule.
  return (
    <section className="relative overflow-hidden bg-[#F1F6FC] pt-16 lg:flex lg:min-h-[78vh] lg:items-center">
      <div
        className="relative h-[34vh] min-h-[230px] overflow-hidden sm:h-[380px] md:h-[440px] lg:absolute lg:inset-0 lg:h-auto lg:min-h-0"
        data-lv-tp-tausta="hero"
      >
        {/* Isolla näytöllä teksti on vaalealla pohjalla ja kuva alkaa sen vierestä. Häive on vain kuvan reunassa, joten koirat ovat kirkkaina. */}
        <div className="absolute inset-0 overflow-hidden lg:left-[calc(50%-7rem)]">
          <HeroSlider />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[14%] bg-[linear-gradient(90deg,#F1F6FC_0,rgb(241_246_252/0.7)_32%,rgb(241_246_252/0)_100%)] lg:block" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[83rem] px-4 pb-8 pt-6 sm:px-6 sm:pb-10 lg:py-16">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-[23.5rem] lg:text-left xl:max-w-[31rem]">
        <Erotinrivi pino className="mb-4 font-body text-[14px] font-semibold text-[#002F6C] lg:mb-5" osat={erotinOsat(c.eyebrow)} />

        <h1 translate="no" className="notranslate font-heading text-[#0F172A] text-[clamp(2.25rem,11.5vw,3.75rem)] sm:text-7xl lg:text-[3.4rem] xl:text-[4.5rem] whitespace-nowrap mb-4 leading-[0.95]">
          <span className="sr-only">#LAPLANDACTIVITIES</span>
          {/* PIENI koko myös täällä (Vesa 19.11.2026 laplandworkin herosta: sama vika kuin yläpalkissa). Virallisen muodon
              paksunnus kavensi kirjainten reiät tietokoneella 4–5 näyttöpikseliin (tällä sivulla 4,2–4,7, transportin 27 px:n
              yläotsakkeessa 1,9) ja kirjaimet näyttivät tukkoisilta; pieni muoto (lv-ops geometria.mjs koko 'pieni') avaa ne
              7–8 px:iin samalla leveydellä. Virallinen muoto on kuviin, painoon ja sähköpostikuviin, ei sivun piirrokseen. */}
          <svg viewBox={LV_SANAMERKKI_PIENI.viewBox} aria-hidden="true" focusable="false" style={{ width: `${LV_SANAMERKKI_PIENI.leveysEm}em`, height: 'auto', display: 'inline-block', verticalAlign: 'middle', overflow: 'visible' }}>
            <path className="text-[#EC4899]" fill="currentColor" fillRule="evenodd" d={LV_SANAMERKKI_PIENI.d[0]} />
            <path className="text-[#0F172A]" fill="currentColor" fillRule="evenodd" d={LV_SANAMERKKI_PIENI.d[1]} />
            <path className="text-[#EC4899]" fill="currentColor" fillRule="evenodd" d={LV_SANAMERKKI_PIENI.d[2]} />
          </svg>
        </h1>

        <p className="mx-auto mb-7 max-w-2xl text-left text-[17px] leading-relaxed text-[#0F172A] text-pretty sm:text-lg lg:mx-0 lg:mb-8">
          {c.lead}
        </p>

        {/* 🔴 Pääpainike on SELAUSNAPPI ("Selaa retkiä", 8.10.2026): se avaa listan, ei tuotetta, joten se ei lupaa varausta. */}
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-7 lg:justify-start">
          {omiaRetkia ? (
            <Link to={to('/local-tours')} className={NAPPI}>{c.primaryCta}</Link>
          ) : (
            <AffiliateCTA partner="activities" sid="hero_browse_lapland" destination="lappi-suomi-l2652" className={NAPPI}>{c.primaryCta}</AffiliateCTA>
          )}
          <Link to={to('/destinations')} className="inline-flex min-h-[48px] items-center gap-2 text-[17px] font-semibold text-[#002F6C] underline decoration-[#9DB4D2] decoration-2 underline-offset-[6px] hover:decoration-[#002F6C]">
            {c.secondaryCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}
