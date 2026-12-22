import { ArrowRight } from 'lucide-react';

/** Oikeita mökkejä Rovaniemeltä (Pexels, data/photoCredits.ts). Ennen kuvassa oli asuntoauto eikä yhtään mökkiä (Sivustovahti 18.12.2026). */
const LOMARENGAS_PHOTO = '/images/hotels/winter-cabins-forest.webp';
import AffiliateCTA from './AffiliateCTA';
import Kuvalaatta, { LAATTA } from './Kuvalaatta';
import { useLang } from '../i18n/useLang';
import { COPY } from '../locales/copy';

/**
 * [2026-08-23] Kohdevahdin löydös: "Lapland glass igloo, Finland" -ss ratkesi
 * Trip.comin maakuntalistaksi ja tarkenne "glass igloo" PUTOSI — kortti lupasi
 * iglut, kohde näytti yleisen Lappi-listan. Korjaus CLAUDE.md:n kiinteistö-
 * mekanismilla (trip_hotel+trip_city / sembo_hotel+sembo_poly):
 *   - Glass Igloos → Golden Crown Levin Iglut. Id-parit appin verifioidusta
 *     taulusta (laplandvibes-app-new/src/data/booking.ts, lev-iglut) ja koko
 *     ketju mitattu livenä 23.8.: Worker → trip.com/hotels/detail/?hotelId=
 *     9528161 (200, "Levin Iglut (Kittila) - 2026 Prices") ja fi → sembo.fi
 *     hotel-details/2512109. Sembo-parit lähetetään KAIKILLA kielillä:
 *     hotellikoodi + polygon-id ovat markkinariippumattomia — todennettu
 *     23.8. renderöimällä sama koodi sembo.se:llä ("Din resa till Levi") ja
 *     sembo.de:llä ("Ihre Reise nach Levi"), molemmat näyttävät Golden Crown
 *     Levin Iglutin. Worker sitoo isännän ja kanavan markkinaan (do.sembo.se
 *     + as=SE-kanava jne.), ja ei-Sembo-lokaalit ohittavat parit harmitta.
 *   - Log cabins → Lomarengas (verkoston mökkikumppani, CLAUDE.md "Cabins").
 *     Sama tarkenne-ongelma: "log cabin" putosi Tripin resolverissa, mutta
 *     Lomarengas MYY juuri järvimökkejä saunoineen. Ohjelmaehto: nimi näkyviin
 *     → per-kortin label. dest-URLit mitattu 23.8. (200 + canonical).
 */
const META: {
  /** Kumppanin (Sembo) oma kuva siitä hotellista, johon kortti vie — tyhjä = tekstikortti ilman valokuvaa. */
  src: string; sid: string; query: string;
  trip?: [string, string]; sembo?: [string, string];
  partner?: 'lomarengas'; destFi?: string; label?: string;
  /** Hotellin nimi, joka näytetään kumppanin nimen perässä (Sembo · Levi Hotel Spa). */
  hotel?: string;
}[] = [
  // 19.9.2026: jokainen Sembo-kortti vie NIMETTYYN hotelliin ja näyttää sen oman kuvan (Vesan
  // kuvalupa 10.9., sama kuin hoteldeals/wellness; kuitit public/images/sembo/KUITIT.json).
  // Id-parit hoteldealsin propertyBooking.ts:stä (mitattu livenä 11.9.).
  { src: '/images/sembo/levinIglut-1.webp', sid: 'hotels_strip_glass_igloo', query: 'Golden Crown Levin Iglut, Levi, Finland',
    trip: ['38182', '9528161'], sembo: ['2512109', '360006'], hotel: 'Golden Crown Levin Iglut' },
  // 19.11.2026: /en/cottages/lapland ja /mokit/lappi olivat 404 (Lomarenkaan polut uusittu);
  // nykyiset Lappi-haut mitattu 200 + canonical.
  { src: '', sid: 'hotels_strip_log_cabin', query: 'https://www.lomarengas.fi/en/cottage-search/lappi',
    partner: 'lomarengas', destFi: 'https://www.lomarengas.fi/mokkihaku/lappi', label: 'Lomarengas' },
  { src: '/images/sembo/leviHotelSpa.webp', sid: 'hotels_strip_fell_resort', query: 'Levi Hotel Spa, Levi, Finland',
    trip: ['38182', '2164910'], sembo: ['24638', '360006'], hotel: 'Levi Hotel Spa' },
  { src: '/images/sembo/arcticTreeHouse.webp', sid: 'hotels_strip_boutique', query: 'Arctic TreeHouse Hotel, Rovaniemi, Finland',
    trip: ['1794', '10035619'], sembo: ['922953', '360732'], hotel: 'Arctic TreeHouse Hotel' },
  { src: '/images/sembo/kakslauttanen.webp', sid: 'hotels_strip_smoke_sauna', query: 'Kakslauttanen Arctic Resort, Saariselkä, Finland',
    trip: ['56309', '8669535'], sembo: ['1679682', '360014'], hotel: 'Kakslauttanen Arctic Resort' },
];

export default function HotelsStrip() {
  const lang = useLang();
  const c = COPY[lang].hotelsStrip;
  // The Worker routes fi_FI/sv_SE/de_DE/en_US to Sembo (SEMBO_MARKETS, en since 17.10.2026),
  // every other locale to Trip.com.
  const partnerLabel = lang === 'en' ? 'Sembo or Trip.com' : ['fi', 'sv', 'de'].includes(lang) ? 'Sembo' : 'Trip.com';

  return (
    <section className="border-t border-white/5 bg-deep-night px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-start gap-4 text-left lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.kicker}</p>
            <h2 className="mt-1 font-heading text-4xl leading-tight text-snow sm:text-5xl">{c.h2}</h2>
            <p className="mt-3 max-w-xl text-left text-base text-snow/90">{c.lead}</p>
          </div>
          <AffiliateCTA partner="hotels" sid="hotels_strip_browse_all" destination="Lapland, Finland" className="lvy-nappi">
            {c.compareCta}
          </AffiliateCTA>
        </div>

        {/* Vaaleat kuvakortit (18.12.2026): ennen teksti oli kuvan päällä tumman harson alla, ja sivulla oli viisi pinkkiä nappia lisää.
            Kuva on siitä hotellista, johon kortti vie, ja hotellin nimi lukee kortissa. Kaupunkihotelli-kortti on pois, koska sen kohde
            (Arctic TreeHouse) on metsässä eikä keskustassa. */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.lodging.map((l, idx) => {
            const m = META[idx] ?? META[0];
            if (m.sid === 'hotels_strip_boutique') return null;
            const propParams = {
              ...(m.trip ? { trip_city: m.trip[0], trip_hotel: m.trip[1] } : {}),
              ...(m.sembo ? { sembo_hotel: m.sembo[0], sembo_poly: m.sembo[1] } : {}),
            };
            const isProperty = !!(m.trip || m.sembo);
            return (
              <li key={m.sid}>
                <AffiliateCTA
                  partner={m.partner ?? 'hotels'}
                  sid={m.sid}
                  destination={isProperty ? undefined : m.partner === 'lomarengas' && lang === 'fi' ? m.destFi : m.query}
                  query={Object.keys(propParams).length ? propParams : undefined}
                  className={`${LAATTA} flex-col`}
                >
                  <Kuvalaatta kuva={m.src || LOMARENGAS_PHOTO} alt={m.hotel ?? ''} nimi={l.name}>
                    <p className="mt-0.5 text-[15px] font-semibold leading-snug text-[#002F6C]" translate="no">{m.hotel ?? m.label}</p>
                    <p className="mt-1.5 text-base leading-snug text-pretty">{l.blurb}</p>
                    <span className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-3 text-base">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#BE185D] group-hover:underline">{c.comparePrices} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></span>
                      {!m.label && <span className="text-[0.9375rem] text-[#475569]" translate="no">{partnerLabel}</span>}
                    </span>
                  </Kuvalaatta>
                </AffiliateCTA>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
