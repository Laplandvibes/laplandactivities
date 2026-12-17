import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { OwnTripGrid } from '../components/OwnTrips';
import { useLang, useLocalePath } from '../i18n/useLang';
import { useOwnTrips } from '../lib/useOwnTrips';
import { RETKET } from '../locales/retket';

/**
 * [LV-OMAT-RETKET] Every trip local companies sell through LaplandVibes, with a choice of place: the one list on this site that also
 * has the places without a page of their own (Kilpisjärvi, Muonio…). The list is read in the visitor's browser, so the page is
 * `noindex` and outside the sitemap (scripts/routes.json); the place is in the address, so it can be linked to.
 */
export default function LocalToursPage() {
  const lang = useLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  const { trips, loaded, failed } = useOwnTrips(lang);
  const [params, setParams] = useSearchParams();
  const places = [...new Set(trips.map((x) => x.dest))].sort((a, b) => a.localeCompare(b, lang));
  const asked = params.get('place');
  const place = asked && places.includes(asked) ? asked : null;
  const shown = place ? trips.filter((x) => x.dest === place) : trips;
  const chip = (on: boolean) =>
    `inline-flex min-h-[44px] items-center rounded-full border px-5 text-sm font-semibold transition-colors ${on ? 'border-white bg-white text-[#0F172A]' : 'border-white/30 text-snow hover:bg-white/10'}`;
  return (
    <>
      <Helmet>
        <title>{`${t.title} | LaplandActivities`}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="min-h-screen bg-deep-night px-4 pb-16 pt-28 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h1 className="font-heading text-4xl sm:text-6xl lv-head tracking-wide text-balance">{t.title}</h1>
            <p className="mt-3 text-base leading-relaxed text-snow/85 text-pretty sm:text-lg">{t.lead}</p>
          </div>
          {places.length > 1 && (
            <div className="mb-8 flex flex-wrap justify-center gap-2" data-own-places>
              <button type="button" aria-pressed={place === null} onClick={() => setParams({}, { replace: true })} className={chip(place === null)}>{t.allPlaces}</button>
              {places.map((p) => (
                <button key={p} type="button" aria-pressed={p === place} onClick={() => setParams({ place: p }, { replace: true })} className={chip(p === place)}>{p}</button>
              ))}
            </div>
          )}
          {shown.length > 0 ? (
            <OwnTripGrid trips={shown} placement="local_tours" />
          ) : loaded ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-white/[0.05] p-8 text-center" data-own-empty>
              <h2 className="font-body text-xl font-bold text-snow">{failed ? t.failed : t.emptyTitle}</h2>
              {!failed && <p className="mt-2 text-base leading-relaxed text-snow/85 text-pretty">{t.emptyBody}</p>}
              <Link to={to('/destinations')} className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#DB2777] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#BE185D]">{t.emptyLink}</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
              {[0, 1, 2].map((i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-white/[0.05] motion-reduce:animate-none" />)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
