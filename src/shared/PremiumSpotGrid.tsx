/**
 * PremiumSpotGrid — etusivun 6 kohdekohtaista premium-mainospaikkaa.
 *
 * LV Media -tuotekartan TASO 2 (display 149–590 €/kk): jokainen paikka on
 * sidottu yhteen pääkohteeseen ("osta Levin premium-paikka LaplandStaysilla").
 * Oletuskohteet: Rovaniemi, Levi, Ylläs, Saariselkä, Kittilä, Inari — mutta
 * jaottelu mukautuu sivun luonteeseen (laplandflights = lentokentät jne.),
 * määrä pysyy kuudessa.
 *
 * Tilat per solu:
 *   partner asetettu → kumppanikortti (nimi + tagline + kohde-chip + badge,
 *                      KSL-badge pakollinen maksetussa paikassa)
 *   partner null     → solua ei piirretä
 *
 * Mobiili (feedback_mobile_first_speed): 2 saraketta × 3 riviä kompakteja
 * kortteja — koko gridi mahtuu reilusti yhteen 375px-ruutuun, ei tornia.
 * Desktop: 3 × 2.
 */

import type { Partner } from './PartnerSlot';
import { adSlotsCopy, normalizeAdLocale } from './adSlotsCopy';

export type PremiumSpot = {
  /** Vakaa avain + GA4-tunniste, esim. 'levi' */
  key: string;
  /** Näkyvä kohdenimi (erisnimi, sama kaikilla kielillä), esim. 'Levi' */
  label: string;
  partner: Partner | null;
};

/** Oletuskohdejako — käytä ellei sivun luonne vaadi muuta (flights: kentät). */
export const DEFAULT_PREMIUM_SPOTS: PremiumSpot[] = [
  { key: 'rovaniemi', label: 'Rovaniemi', partner: null },
  { key: 'levi', label: 'Levi', partner: null },
  { key: 'yllas', label: 'Ylläs', partner: null },
  { key: 'saariselka', label: 'Saariselkä', partner: null },
  { key: 'kittila', label: 'Kittilä', partner: null },
  { key: 'inari', label: 'Inari', partner: null },
];

export type PremiumSpotGridProps = {
  spots: PremiumSpot[];
  /** LV Median sivuslug (lv_sites.slug) */
  siteSlug: string;
  locale?: string;
  surface?: 'dark' | 'light';
  className?: string;
};

/** Myydyn solun tagline ja linkki sivun kielellä: Partner.i18n ensin, sitten fi/en/sv-kentät (kuten PartnerSlot). */
function localized(p: Partner, locale?: string) {
  const loc = normalizeAdLocale(locale);
  const i = p.i18n?.[loc];
  const tagline = i?.tagline ?? (loc === 'fi' ? p.tagline ?? p.taglineEn : loc === 'sv' ? p.taglineSv ?? p.taglineEn ?? p.tagline : p.taglineEn ?? p.tagline);
  const url = i?.url ?? (loc === 'fi' && p.urlFi ? p.urlFi : p.url);
  return { tagline, url };
}

export default function PremiumSpotGrid({ spots, locale, surface = 'dark', className }: PremiumSpotGridProps) {
  // Vain myydyt solut, kaikilla 12 kielellä. Vapaat naapurit eivät näy matkailijalle (Vesa 18.12.2026).
  const shown = spots.filter((s) => s.partner);
  if (!shown.length) return null;

  const t = adSlotsCopy(locale);
  const light = surface === 'light';

  return (
    <div
      data-premium-spot-grid
      className={['grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4', className].filter(Boolean).join(' ')}
    >
      {shown.map((spot) => {
        const p = spot.partner!;
        const { tagline, url } = localized(p, locale);
        return (
          <a
            key={spot.key}
            data-partner-slot="premium-spot"
            href={url}
            target="_blank"
            rel="sponsored nofollow noopener"
            className={[
              'group relative flex flex-col gap-1 rounded-xl border p-3.5 sm:p-4 min-h-[6.25rem]',
              'transition-colors duration-300',
              light
                ? 'border-black/10 bg-black/[0.03] hover:border-black/30'
                : 'border-white/12 bg-white/5 hover:border-white/35',
            ].join(' ')}
            aria-label={`${t.badge}: ${p.name}: ${spot.label}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={['text-[10px] font-semibold uppercase tracking-widest truncate', light ? 'text-[#BE185D]' : 'text-[#BAE6FD]'].join(' ')}>
                {spot.label}
              </span>
              <span className="shrink-0 inline-flex items-center rounded-full bg-[#1E293B] border border-white/20 px-1.5 py-px text-[9px] font-semibold uppercase tracking-widest text-white">
                {p.badgeLabel || t.badge}
              </span>
            </div>
            <p
              className={[
                'font-heading text-base sm:text-lg tracking-wide leading-tight truncate transition-colors',
                light ? 'text-gray-900 group-hover:text-[#BE185D]' : 'text-[#F9FAFB] group-hover:text-[#BAE6FD]',
              ].join(' ')}
            >
              {p.name}
            </p>
            {tagline && (
              <p
                className={[
                  'text-xs leading-snug overflow-hidden [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical]',
                  light ? 'text-gray-600' : 'text-[#F9FAFB]/60',
                ].join(' ')}
              >
                {tagline}
              </p>
            )}
          </a>
        );
      })}
    </div>
  );
}
