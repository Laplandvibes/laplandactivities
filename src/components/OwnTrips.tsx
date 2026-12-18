import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { durationText, euroText } from '../lib/externalBooking';
import { tripHref, type OwnTrip } from '../lib/ownTrips';
import { RETKET } from '../locales/retket';
import { VARAA } from '../locales/varaa';

/**
 * [LV-OMAT-RETKET] The trips local companies sell through LaplandVibes (lib/ownTrips.ts), as cards. They are not affiliate links:
 * the company is the seller and is named on the card, and the button opens the booking page of this site.
 */
export function OwnTripCard({ trip, placement, showPlace = true }: { trip: OwnTrip; placement: string; showPlace?: boolean }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  const external = trip.booking !== 'external';
  const priceLine = trip.per === 'person' ? t.perPerson : trip.per === 'group' ? t.perGroup : VARAA[lang].fromOnly;
  const [priceBefore = '', priceAfter = ''] = priceLine.split('{price}');
  const price = trip.fromCents === null ? null : {
    before: priceBefore.trim(),
    after: priceAfter.trim(),
    value: euroText(trip.fromCents, locale),
  };
  const facts = [showPlace ? trip.dest : null, trip.durationMinutes === null ? null : durationText(trip.durationMinutes, locale)].filter(Boolean).join(', ');
  return (
    <article data-own-trip={trip.id} className="lv-vaalea group relative flex h-full w-full flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#9DB4D2] bg-[#FFFFFF] text-left text-[#0F172A] transition-[border-color,box-shadow] duration-300 hover:border-[#002F6C] hover:shadow-[0_22px_40px_-26px_rgba(0,47,108,0.6)]">
      <div className="aspect-[3/2] overflow-hidden bg-[#DCE4EE]">
        <img src={trip.image} alt="" loading="lazy" decoding="async" width="800" height="533" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" />
      </div>
      <div className="flex flex-1 flex-col px-[17px] pb-[17px] pt-[15px]">
        <h3 lang={trip.textLang} className="font-body text-[21px] font-[750] leading-[1.14] tracking-[-0.028em] text-[#0F172A] text-balance">{trip.title}</h3>
        {facts && <p className="mt-1.5 text-[15.5px] font-medium leading-snug text-[#334155]">{facts}</p>}
        <p className="mb-3.5 text-[15.5px] leading-snug text-[#334155]" data-own-trip-company>{trip.company}</p>
        <div className="mt-auto flex items-center justify-between gap-3">
          {price ? (
            <p className="min-w-0 text-[14.5px] leading-snug text-[#334155]" data-own-trip-price>
              {/* "alkaen" omalle rivilleen ja yksikkö hinnan perään yhtenä palana, ettei "/" jää rivin loppuun (18.12.). */}
              {price.before && <><span className="block">{price.before}</span>{' '}</>}
              <b className="whitespace-nowrap text-[21px] font-[750] leading-none tracking-[-0.03em] text-[#0F172A]">{price.value}</b>
              {price.after && <>{' '}<span className="whitespace-nowrap">{price.after}</span></>}
            </p>
          ) : <span />}
          <a
            href={tripHref(trip, lang, to, placement)}
            {...(external ? { target: '_blank', rel: 'noopener' } : {})}
            aria-label={t.bookAria.replace('{title}', trip.title)}
            onClick={() => trackEvent('own_trip_open', { placement, category: trip.category, mode: trip.booking })}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-[11px] bg-[#DB2777] px-[18px] text-[16px] font-bold text-white transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-[#BE185D] active:translate-y-px"
          >
            {t.book}
          </a>
        </div>
      </div>
    </article>
  );
}

/** One, two and three cards to a row, from the left as on the trips page. */
export function OwnTripGrid({ trips, placement }: { trips: readonly OwnTrip[]; placement: string }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {trips.map((trip) => <OwnTripCard key={trip.id} trip={trip} placement={placement} />)}
    </div>
  );
}

/** The trips as a section of another page: nothing at all while there are none. At most `max`, the rest behind the link to the trips page. */
export default function OwnTrips({ trips, total, placement, max = 6, className = '' }: {
  trips: readonly OwnTrip[]; total: number; placement: string; max?: number; className?: string;
}) {
  const lang = useLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  if (trips.length === 0) return null;
  return (
    <section data-own-trips={placement} className={className}>
      <div className="mb-6 text-center">
        <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide text-balance">{t.title}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-snow/80 text-pretty">{t.lead}</p>
      </div>
      <OwnTripGrid trips={trips.slice(0, max)} placement={placement} />
      {total > Math.min(trips.length, max) && (
        <p className="mt-6 text-center">
          <Link to={to('/local-tours')} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-snow transition-colors hover:bg-white/10">
            {t.all.replace('{n}', String(total))} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      )}
    </section>
  );
}
