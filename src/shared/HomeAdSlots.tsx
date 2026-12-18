/**
 * HomeAdSlots — etusivun myytävät mainospaikat (LV Media -inventaari).
 *
 * MAINOSMALLI v3 (Vesa 2026-07-12):
 *   1. <SponsorStrip>   — PÄÄKUMPPANI: ohut nauha navin alla JOKA SIVULLA
 *      (oma tiedosto shared/SponsorStrip.tsx; mount App-tasolla). Sivuston
 *      näkyvin tuote, mobiilissa samanarvoinen kuin desktopissa. Kaupanpäällisenä
 *      hubin vasen sivurraili; oikea raili = LV:n omat affiliate-nostot.
 *   2. <HomeAdSlots>    — ETUSIVUN KORTIT A + B: kaksi tasavertaista korttia,
 *      myydään ERIKSEEN kahdelle yrittäjälle. Desktop: A vasen, B oikea
 *      (ostettu puoli pysyy). Mobiili (~80 % kävijöistä): molemmat aina
 *      näkyvissä pinottuna JA ykköspaikka vuorottelee päivittäin tasan 50/50.
 *   3. <PremiumSpotGrid> (erillinen) — PREMIUM-LISTANOSTO listaussivujen
 *      kärkeen (esim. ravintolalistan top-6), ei enää etusivulla.
 *
 * Tyhjä paikka ei näy matkailijalle (18.12.2026). Vapaat paikat ja hinnat ovat yrittäjän sivulla, jonne vie alatunnisteen
 * linkki "Mainosta tällä sivustolla".
 *
 * Integraatio per sivusto:
 *   import SponsorStrip from '../../../shared/SponsorStrip';   // App.tsx, navin alle
 *   import HomeAdSlots from '../../../shared/HomeAdSlots';     // Home.tsx
 *   import { AD_SLOTS } from '../data/adSlots';
 *   <SponsorStrip partner={AD_SLOTS.mainPartner} siteSlug={AD_SLOTS.siteSlug} locale={locale} />
 *   <HomeAdSlots config={AD_SLOTS} locale={locale} />
 *
 * Config src/data/adSlots.ts:
 *   export const AD_SLOTS: HomeAdSlotsConfig = {
 *     siteSlug: 'laplanddining',
 *     mainPartner: null,          // pääkumppani (nauha + vasen raili)
 *     cards: [null, null],        // [0]=A(vasen), [1]=B(oikea) — myydään erikseen
 *     spots: DEFAULT_PREMIUM_SPOTS,  // premium-listanosto (listaussivut)
 *   };
 *
 * Vaaleat sivustot: surface="light". Myyntiprosessi: kauppa → täytä config →
 * build → deploy --branch=main.
 */

import PartnerSlot, { type Partner } from './PartnerSlot';
import { type PremiumSpot } from './PremiumSpotGrid';
import { adSlotsCopy } from './adSlotsCopy';

export type HomeAdSlotsConfig = {
  /** LV Median sivuslug (lv_sites.slug) */
  siteSlug: string;
  /** Pääkumppani: nauha (SponsorStrip) + hubin vasen raili */
  mainPartner?: Partner | null;
  /** Etusivun kortit: [0]=A (vasen), [1]=B (oikea) — myydään erikseen */
  cards?: (Partner | null)[];
  /** Premium-listanosto (listaussivut) — 6 kohde-/lista-paikkaa */
  spots: PremiumSpot[];
  /** LEGACY (v2, muut sivustot ennen v3-rollausta): [0]=banneri, [1]=kortti */
  sponsors?: (Partner | null)[];
};

type SurfaceProps = {
  config: HomeAdSlotsConfig;
  locale?: string;
  surface?: 'dark' | 'light';
  /** Ei vaikuta enää: vapaata paikkaa ei piirretä. Sivustot antavat tämän yhä, joten tyyppi säilyy. */
  houseAdTone?: 'loud' | 'subtle';
  className?: string;
};

/** Etusivun kortit A/B configista (uusi `cards` tai legacy `sponsors`). */
function homeCards(config: HomeAdSlotsConfig): (Partner | null)[] {
  const src = config.cards ?? config.sponsors ?? [];
  return [src[0] ?? null, src[1] ?? null];
}

/**
 * LEGACY: v2-pääkumppanibanneri heron alle. Korvattu v3:ssa SponsorStripilla.
 * Jätetty exportiksi ettei v2-sivustojen buildit rikkoudu ennen rollausta.
 */
export function MainPartnerBanner({ config, locale, surface = 'dark', className }: SurfaceProps) {
  const partner = config.mainPartner ?? config.sponsors?.[0] ?? null;
  // Myyty pääpaikka näkyy kaikilla 12 kielellä (Partner.i18n kantaa käännökset), tyhjä ei millään.
  if (!partner) return null;
  return (
    <section data-lv-main-partner className={['px-6 md:px-12 lg:px-20 py-4', className].filter(Boolean).join(' ')}>
      {/* Ei kehystä kortin ympärillä: kortti itse kantaa erottelun (umpinainen pinta, kumppanin väriviiva, varjo). */}
      <div className="max-w-6xl mx-auto rounded-2xl">
        <PartnerSlot variant="banner" partner={partner} locale={locale} surface={surface} />
      </div>
    </section>
  );
}

export type HomeAdSlotsProps = SurfaceProps & {
  /** Korttien lisäluokat (vaaleiden sivujen pinnat, kun myyty) */
  cardClassName?: string;
  /** Sivun levyinen: sama sisäleveys kuin max-w-7xl px-4 -osioilla (laplandgifts-etusivu, Vesa 20.11.2026:
   *  "eri levyisin laatikoita"). Oletus ennallaan: kapea kortti tuoterivien levyisenä. */
  wide?: boolean;
};

/**
 * Etusivun kortit A + B. Desktop: A vasen, B oikea (ostettu puoli pysyy).
 * Mobiili: pinottuna, ykköspaikka vuorottelee päivittäin (deterministinen,
 * ei arvontaa — parillinen päivä A ylin, pariton B ylin → tasan 50/50).
 */
export default function HomeAdSlots({ config, locale, surface = 'dark', className, cardClassName, wide = false }: HomeAdSlotsProps) {
  // Myyty kortti näkyy kaikilla 12 kielellä (Vesa 2026-07-30): kumppani maksoi näkyvyydestä, ja Partner.i18n kantaa tekstit.
  const [a, b] = homeCards(config);
  if (!a && !b) return null;

  const t = adSlotsCopy(locale);
  const light = surface === 'light';

  // Mobiilivuorottelu: pariton päivä → B ylimmäksi vain kapealla (max-sm).
  // Desktopissa (sm+) DOM-järjestys voittaa → A aina vasen, B oikea.
  // Selaimessa `new Date()` on turvallinen (body renderöityy client-sidessä);
  // SSR/prerenderissä oletus = A ylin (ei hydraatiomismatchia meta-only-shellissä).
  //
  // 🔴 VAIN kun MOLEMMAT paikat on myyty (Vesa 2026-07-27). Vuorottelu on
  // reiluussääntö kahden maksavan kumppanin välillä. Jos vain toinen on myyty,
  // vuorottelu nosti joka toinen päivä TYHJÄN "haluatko mainoksesi tähän"
  // -paikan maksavan asiakkaan yläpuolelle mobiilissa — eli asiakas maksoi
  // ykköspaikasta ja sai kakkospaikan puolet ajasta.
  const flipMobile =
    a !== null && b !== null && typeof window !== 'undefined' && new Date().getDate() % 2 === 1;

  // Vain toinen paikka myyty: yksi palsta ja rajattu leveys, ei tyhjää aukkoa eikä venytettyä korttia (gifts/Keloa, Vesa 5.9.).
  const single = (a !== null && b === null) || (a === null && b !== null);

  return (
    <section
      data-lv-ad-slots
      className={[wide ? 'py-6 md:py-8' : 'py-12 sm:py-16 px-6 md:px-12 lg:px-20', className].filter(Boolean).join(' ')}
    >
      <div className={wide ? 'mx-auto max-w-7xl px-4' : 'max-w-6xl mx-auto'}>
        {/* Kävijälle vain neutraali "Kumppanit" — tier-nimet ovat myyntikieltä
            (elävät vain house-adien pitchissä + LV Media -portaalissa). */}
        {!single && (
        <p
          className={[
            'text-xs uppercase tracking-[0.2em] font-semibold mb-5',
            light ? 'text-gray-500' : 'text-[#F9FAFB]/75',
          ].join(' ')}
        >
          {t.partners}
        </p>
        )}

        <div className={[
          'grid grid-cols-1 gap-4 sm:gap-5 items-stretch',
          single ? '' : 'md:grid-cols-2',
          // 62rem = sama sisäleveys kuin tuoteriveillä (max-w-5xl − px-4).
          single && !wide ? 'max-w-[62rem] mx-auto' : '',
        ].filter(Boolean).join(' ')}>
          {/* Kortti A (vasen desktopissa), tai ainoa myyty kortti. */}
          <div className="flex">
            <PartnerSlot
              variant="card"
              partner={a ?? b}
              locale={locale}
              surface={surface}
              layout={single ? 'wide' : 'stack'}
              className={['w-full', cardClassName].filter(Boolean).join(' ')}
            />
          </div>
          {/* Kortti B (oikea desktopissa; parittomana päivänä ylin mobiilissa). */}
          {!single && (
            <div className={['flex', flipMobile ? 'max-sm:order-first' : ''].filter(Boolean).join(' ')}>
              <PartnerSlot
                variant="card"
                partner={b}
                locale={locale}
                surface={surface}
                className={['w-full', cardClassName].filter(Boolean).join(' ')}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Premium-listanosto (PremiumSpotGrid) importoidaan suoraan
// '../../../shared/PremiumSpotGrid':stä listaussivuille — ks. Restaurants-pilotti.
