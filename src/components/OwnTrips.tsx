import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { LAJIKUVAT } from '../data/kauppaKuvat';
import { durationText } from '../lib/externalBooking';
import { tripHref, type OwnTrip } from '../lib/ownTrips';
import { kauppaCopy } from '../locales/kauppa';
import { RETKET } from '../locales/retket';
import { VARAA } from '../locales/varaa';
import { euroa } from '../shared/tanaan/muotoilut';
import Varauskortti, { type VarauskortinHinta, type VarauskortinTieto } from '../shared/varauskortti/Varauskortti';
import './omatretket.css';

/**
 * [LV-OMAT-RETKET] The trips companies sell through LaplandVibes (lib/ownTrips.ts), as the big cards of the shop. They are not
 * affiliate links: the company is the seller and is named on the card, and the button opens the booking page of this site.
 * Vesa 1.1.2027: these always come first and everything else is visibly second ("nostaa arvoa olla meidän mukana").
 */
export function OwnTripCard({ trip, placement, showPlace = true, heading = 'h3' }: {
  trip: OwnTrip; placement: string;
  /** The name of the page's own place: the card then names a place only when it is another one. */
  showPlace?: boolean | string;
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
  const facts: VarauskortinTieto[] = [];
  if (trip.durationMinutes !== null) facts.push({ ikoni: 'kello', nimi: v.factDuration, arvo: durationText(trip.durationMinutes, locale) });
  if (trip.minAge !== null) facts.push({ ikoni: 'ika', arvo: kauppaCopy(lang)!.ikaraja.replace('{n}', String(trip.minAge)) });
  else if (trip.seasonFrom !== null && trip.seasonTo !== null) facts.push({ ikoni: 'kausi', nimi: t.when, arvo: `${month(trip.seasonFrom)}–${month(trip.seasonTo)}` });
  // The legal form is on the booking page with the business ID; the card says the name people know.
  const company = trip.company.replace(/ (Oy|Ab|Ltd|Tmi|Ky)$/, '');
  const prices: VarauskortinHinta[] = [];
  if (trip.fromCents !== null) {
    // Sama muoto kuin saman sivun muissa korteissa: "125 €" jokaisella kielellä.
    const euro = euroa(trip.fromCents / 100, locale);
    prices.push(trip.per === null ? { arvo: v.fromOnly.replace('{price}', euro) } : { arvo: euro, alla: trip.per === 'group' ? t.group : t.adult });
    if (trip.child) prices.push({ arvo: euroa(trip.child.cents / 100, locale), alla: trip.child.ages ? t.childAges.replace('{ages}', trip.child.ages) : t.child });
  }
  return (
    <Varauskortti
      data-own-trip={trip.id}
      kuva={kuva ? { src: kuva, onError: eiLataudu ? undefined : () => setEiLataudu(true) } : null}
      merkki={t.direct} nimi={trip.title} nimenKieli={trip.textLang} otsikko={heading}
      kuka={<><span data-own-trip-company>{company}</span>{showPlace && showPlace !== trip.dest && `, ${trip.dest}`}</>}
      tiedot={facts} hinnat={prices}
      nappi={
        <a
          href={tripHref(trip, lang, to, placement)}
          {...(trip.booking !== 'external' ? { target: '_blank', rel: 'noopener' } : {})}
          onClick={() => trackEvent('own_trip_open', { placement, category: trip.category, mode: trip.booking })}
          aria-label={`${v.pickDay}, ${trip.title}`}
          className="vk-nappi"
        >
          {v.pickDay}
        </a>
      }
    />
  );
}

/** The framed section: heading, one line and the cards. Nothing at all while there are none. */
export function OwnTripSection({ trips, placement, showPlace, lead, heading: Otsikko = 'h2', phone, className = '', children }: {
  trips: readonly OwnTrip[]; placement: string; showPlace?: boolean | string;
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
          <div key={trip.id} className={phone !== undefined && i >= phone ? 'vk-solu max-md:hidden' : 'vk-solu'}>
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
