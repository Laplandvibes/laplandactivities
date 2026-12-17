import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { durationText, euroText } from '../lib/externalBooking';
import { tripHref, type OwnTrip } from '../lib/ownTrips';
import { RETKET } from '../locales/retket';

/**
 * [LV-OMAT-RETKET] The trips local companies sell through LaplandVibes (lib/ownTrips.ts), as cards. They are not affiliate links:
 * the company is the seller and is named on the card, and the button opens the booking page of this site.
 */
export function OwnTripCard({ trip, placement }: { trip: OwnTrip; placement: string }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  const external = trip.booking !== 'external';
  return (
    <article data-own-trip={trip.id} className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors duration-300 hover:bg-white/[0.07] focus-within:border-white/30">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1E293B]">
        <img src={trip.image} alt="" loading="lazy" decoding="async" width="800" height="600" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
      </div>
      <div className="flex flex-1 flex-col p-5 text-left">
        <p className="mb-1 text-[12px] font-semibold uppercase tracking-wide text-arctic-cyan">{t.cat[trip.category]}</p>
        <h3 lang={trip.textLang} className="mb-2 font-body text-[18px] font-bold leading-snug tracking-tight text-snow text-balance">{trip.title}</h3>
        <p className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-snow/80">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 shrink-0 text-arctic-cyan" aria-hidden="true" />{trip.dest}</span>
          {trip.durationMinutes !== null && (
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 shrink-0 text-arctic-cyan" aria-hidden="true" />{durationText(trip.durationMinutes, locale)}</span>
          )}
        </p>
        {trip.summary && <p lang={trip.textLang} className="mb-4 line-clamp-3 text-sm leading-relaxed text-snow/80">{trip.summary}</p>}
        <div className="flex-1" aria-hidden="true" />
        <p className="text-sm text-snow/75" data-own-trip-company>{trip.company}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          {trip.fromCents !== null && (
            <p className="text-sm font-semibold text-snow" data-own-trip-price>
              {(trip.perGroup ? t.perGroup : t.perPerson).replace('{price}', euroText(trip.fromCents, locale))}
            </p>
          )}
          <a
            href={tripHref(trip, lang, to, placement)}
            {...(external ? { target: '_blank', rel: 'noopener' } : {})}
            aria-label={t.bookAria.replace('{title}', trip.title)}
            onClick={() => trackEvent('own_trip_open', { placement, category: trip.category, mode: trip.booking })}
            className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#DB2777] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#BE185D]"
          >
            {t.book}
          </a>
        </div>
      </div>
    </article>
  );
}

/** One to three cards sit centred at their own width; from there the site's grid. */
export function OwnTripGrid({ trips, placement }: { trips: readonly OwnTrip[]; placement: string }) {
  const cols = trips.length === 1 ? 'mx-auto max-w-md' : trips.length === 2 ? 'mx-auto max-w-4xl md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid grid-cols-1 items-stretch gap-6 ${cols}`}>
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
