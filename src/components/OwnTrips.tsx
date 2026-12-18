import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { durationText, euroText } from '../lib/externalBooking';
import { tripHref, type OwnTrip } from '../lib/ownTrips';
import { TAYSI_RUUDUKKO, taysiRivi } from '../lib/taysiRivi';
import { RETKET } from '../locales/retket';
import { VARAA } from '../locales/varaa';
import Retkikortti, { type RetkiTieto } from '../shared/retkikortti/Retkikortti';

/**
 * [LV-OMAT-RETKET] The trips local companies sell through LaplandVibes (lib/ownTrips.ts), as cards. They are not affiliate links:
 * the company is the seller and is named on the card, and the button opens the booking page of this site.
 */
export function OwnTripCard({ trip, placement, showPlace = true, wide }: {
  trip: OwnTrip; placement: string; showPlace?: boolean;
  /** The card has a row of its own at these widths: the picture on the left and the facts on the right. */
  wide?: { md: boolean; lg: boolean };
}) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  const v = VARAA[lang];
  const external = trip.booking !== 'external';
  const priceLine = trip.per === 'person' ? t.perPerson : trip.per === 'group' ? t.perGroup : v.fromOnly;
  const [priceBefore = '', priceAfter = ''] = priceLine.split('{price}');
  // Two facts: how long, and how old one must be. Without an age limit the card tells the season; an empty box is never drawn.
  const month = (m: number) => new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2026, m - 1, 15));
  const facts: RetkiTieto[] = [];
  if (trip.durationMinutes !== null) facts.push({ ikoni: 'kello', nimi: v.factDuration, arvo: durationText(trip.durationMinutes, locale) });
  if (trip.minAge !== null) facts.push({ ikoni: 'ika', nimi: v.factAge, arvo: v.ageYears.replace('{n}', String(trip.minAge)) });
  else if (trip.seasonFrom !== null && trip.seasonTo !== null) facts.push({ ikoni: 'kausi', nimi: t.when, arvo: `${month(trip.seasonFrom)}–${month(trip.seasonTo)}` });
  // The legal form is on the booking page with the business ID; the card says the name people know.
  const company = trip.company.replace(/ (Oy|Ab|Ltd|Tmi|Ky)$/, '');
  return (
    <Retkikortti
      data-own-trip={trip.id}
      className="rk--koko lv-vaalea"
      kuva={{ src: trip.image }}
      laji={t.cat[trip.category]}
      nimi={trip.title}
      nimenKieli={trip.textLang}
      kuka={<>{showPlace && `${trip.dest}, `}<span data-own-trip-company>{company}</span></>}
      levea={wide && { ...wide, teksti: trip.summary }}
      tiedot={facts}
      hinta={trip.fromCents === null ? null : { ennen: priceBefore.trim(), arvo: euroText(trip.fromCents, locale), jalkeen: priceAfter.trim() }}
      nappi={
        <a
          href={tripHref(trip, lang, to, placement)}
          {...(external ? { target: '_blank', rel: 'noopener' } : {})}
          aria-label={t.bookAria.replace('{title}', trip.title)}
          onClick={() => trackEvent('own_trip_open', { placement, category: trip.category, mode: trip.booking })}
          className="rk-nappi"
        >
          {t.book}
        </a>
      }
    />
  );
}

/**
 * Two cards to a row from 768 px and three from 1024 px, and the last row is always full: two cards take a half each, and a card
 * alone is a wide one (Hero 18.12.2026: one trip on the animals page left two empty places beside it).
 */
export function OwnTripGrid({ trips, placement, phone = trips.length }: {
  trips: readonly OwnTrip[]; placement: string;
  /** How many cards a phone shows. The rest are behind the link to the trips page. */
  phone?: number;
}) {
  return (
    <div className={`${TAYSI_RUUDUKKO} gap-5`}>
      {trips.map((trip, i) => {
        const { luokka, levea } = taysiRivi(i, trips.length);
        return <div key={trip.id} className={`${luokka} ${i >= phone ? 'max-md:hidden' : ''}`}><OwnTripCard trip={trip} placement={placement} wide={levea} /></div>;
      })}
    </div>
  );
}

/**
 * The trips as a section of another page: nothing at all while there are none. At most `max`, the rest behind the link to the trips page.
 * Vesa 18.12.2026: "jotain fraamia tämä aktiviteettiosasto kaipaisi ympärilleen, ettei leijuisi näin". The heading, the cards and the
 * button are one panel, and no GetYourGuide card stands next to it (SAANNOT.md kohta 58).
 */
export default function OwnTrips({ trips, total, placement, max = 6, phone, className = '' }: {
  trips: readonly OwnTrip[]; total: number; placement: string; max?: number; phone?: number; className?: string;
}) {
  const lang = useLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  if (trips.length === 0) return null;
  return (
    <section
      data-own-trips={placement}
      className={`rounded-[26px] border-[1.5px] border-[#9DB4D2] bg-white px-3.5 pb-5 pt-6 shadow-[0_2px_6px_rgb(0_47_108/0.08),0_34px_60px_-34px_rgb(0_47_108/0.55)] sm:p-8 lg:rounded-[32px] lg:p-10 ${className}`}
    >
      <div className="mb-5 px-1.5 text-center sm:mb-7 lg:px-0 lg:text-left">
        <h2 className="font-heading text-[28px] leading-tight sm:text-4xl lv-head text-balance">{t.title}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-left text-base leading-relaxed text-[#0F172A] text-pretty lg:mx-0">{t.lead}</p>
      </div>
      <OwnTripGrid trips={trips.slice(0, max)} placement={placement} phone={phone} />
      {total > Math.min(trips.length, phone ?? max, max) && (
        <p className="mt-5 text-center sm:mt-7">
          <Link to={to('/local-tours')} className="lvy-nappi lvy-nappi--sini max-sm:w-full">
            {t.all.replace('{n}', String(total))} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      )}
    </section>
  );
}
