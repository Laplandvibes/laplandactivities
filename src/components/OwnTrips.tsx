import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { LAJIKUVAT } from '../data/kauppaKuvat';
import { durationText, euroText } from '../lib/externalBooking';
import { tripHref, type OwnTrip } from '../lib/ownTrips';
import { RETKET } from '../locales/retket';
import { VARAA } from '../locales/varaa';
import './omatretket.css';

/**
 * [LV-OMAT-RETKET] The trips companies sell through LaplandVibes (lib/ownTrips.ts), as the big cards of the shop. They are not
 * affiliate links: the company is the seller and is named on the card, and the button opens the booking page of this site.
 * Vesa 1.1.2027: these always come first and everything else is visibly second ("nostaa arvoa olla meidän mukana").
 */
export function OwnTripCard({ trip, placement, showPlace = true, heading: Otsikko = 'h3' }: {
  trip: OwnTrip; placement: string; showPlace?: boolean;
  /** The level of the card's heading, one below the heading of its section. */
  heading?: 'h3' | 'h4';
}) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  const v = VARAA[lang];
  // The company's own photograph did not load: the photograph of the kind, never an empty box with a broken picture (1.1.2027).
  const [eiLataudu, setEiLataudu] = useState(false);
  const varakuva = (LAJIKUVAT as Partial<Record<string, string>>)[trip.category] ?? null;
  const kuva = eiLataudu ? varakuva : trip.image;
  // Two facts: how long, and how old one must be. Without an age limit the card tells the season.
  const month = (m: number) => new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2026, m - 1, 15));
  const facts: { icon: 'clock' | 'age' | 'season'; name: string; value: string }[] = [];
  if (trip.durationMinutes !== null) facts.push({ icon: 'clock', name: v.factDuration, value: durationText(trip.durationMinutes, locale) });
  if (trip.minAge !== null) facts.push({ icon: 'age', name: '', value: `${v.factAge} ${v.ageYears.replace('{n}', String(trip.minAge))}` });
  else if (trip.seasonFrom !== null && trip.seasonTo !== null) facts.push({ icon: 'season', name: t.when, value: `${month(trip.seasonFrom)}–${month(trip.seasonTo)}` });
  // The legal form is on the booking page with the business ID; the card says the name people know.
  const company = trip.company.replace(/ (Oy|Ab|Ltd|Tmi|Ky)$/, '');
  const [fromBefore = '', fromAfter = ''] = v.fromOnly.split('{price}');
  return (
    <article className="or-kortti" data-own-trip={trip.id}>
      <div className="or-kuva">{kuva && <img src={kuva} alt="" width={800} height={500} loading="lazy" decoding="async" onError={eiLataudu ? undefined : () => setEiLataudu(true)} />}</div>
      <div className="or-levy">
        <p className="or-merkki">{t.direct}</p>
        <Otsikko lang={trip.textLang}>{trip.title}</Otsikko>
        <p className="or-kuka"><span data-own-trip-company>{company}</span>{showPlace && `, ${trip.dest}`}</p>
        {facts.length > 0 && (
          <ul className="or-tiedot">
            {facts.map((f) => <li key={f.icon}><svg viewBox="0 0 24 24" aria-hidden="true">{IKONIT[f.icon]}</svg>{f.name && <span className="sr-only">{f.name} </span>}{f.value}</li>)}
          </ul>
        )}
        {trip.fromCents !== null && (
          <div className="or-hinnat">
            <p>
              <b>{trip.per === null && fromBefore && <small>{fromBefore.trim()} </small>}{euroText(trip.fromCents, locale)}{trip.per === null && fromAfter.trim() && <small> {fromAfter.trim()}</small>}</b>
              {trip.per !== null && <span>{trip.per === 'group' ? t.group : t.adult}</span>}
            </p>
            {trip.child && <p><b>{euroText(trip.child.cents, locale)}</b><span>{trip.child.ages ? t.childAges.replace('{ages}', trip.child.ages) : t.child}</span></p>}
          </div>
        )}
        <a
          href={tripHref(trip, lang, to, placement)}
          {...(trip.booking !== 'external' ? { target: '_blank', rel: 'noopener' } : {})}
          onClick={() => trackEvent('own_trip_open', { placement, category: trip.category, mode: trip.booking })}
          aria-label={`${v.pickDay}, ${trip.title}`}
          className="or-nappi"
        >
          {v.pickDay}
        </a>
      </div>
    </article>
  );
}

const IKONIT = {
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  age: <><circle cx="9" cy="7.5" r="3.2" /><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20" /><circle cx="17.5" cy="11.5" r="2.2" /><path d="M17.5 16.2a3.6 3.6 0 0 1 3.3 3.6V20" /></>,
  season: <><rect x="4" y="5.5" width="16" height="14.5" rx="2.5" /><path d="M4 10.5h16M8.5 3v4M15.5 3v4" /></>,
};

/** The framed section: heading, one line and the cards. Nothing at all while there are none. */
export function OwnTripSection({ trips, placement, showPlace, lead, heading: Otsikko = 'h2', phone, className = '', children }: {
  trips: readonly OwnTrip[]; placement: string; showPlace?: boolean;
  /** Another line after the lead, when it is true of every trip shown. */
  lead?: string;
  heading?: 'h2' | 'h3';
  /** How many cards a phone shows. The rest are behind the link to the trips page. */
  phone?: number;
  className?: string; children?: React.ReactNode;
}) {
  const t = RETKET[useLang()];
  if (trips.length === 0) return null;
  return (
    <section className={`or ${className}`} data-own-trips={placement}>
      <Otsikko className="or-otsikko">{t.title}</Otsikko>
      <p className="or-johdanto">{lead ?? t.lead}</p>
      <div className="or-kortit">
        {trips.map((trip, i) => (
          <div key={trip.id} className={phone !== undefined && i >= phone ? 'max-md:hidden' : undefined}>
            <OwnTripCard trip={trip} placement={placement} showPlace={showPlace} heading={Otsikko === 'h2' ? 'h3' : 'h4'} />
          </div>
        ))}
      </div>
      {children}
    </section>
  );
}

/** The trips as a section of another page. At most `max`, the rest behind the link to the trips page. */
export default function OwnTrips({ trips, total, placement, max = 6, phone, className = '' }: {
  trips: readonly OwnTrip[]; total: number; placement: string; max?: number; phone?: number; className?: string;
}) {
  const to = useLocalePath();
  const t = RETKET[useLang()];
  if (trips.length === 0) return null;
  return (
    <OwnTripSection trips={trips.slice(0, max)} placement={placement} phone={phone} className={className}>
      {total > Math.min(trips.length, phone ?? max, max) && (
        <p className="mt-5 text-center sm:mt-7">
          <Link to={to('/local-tours')} className="lvy-nappi lvy-nappi--sini max-sm:w-full">
            {t.all.replace('{n}', String(total))} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      )}
    </OwnTripSection>
  );
}
