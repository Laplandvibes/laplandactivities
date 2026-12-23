import { Helmet } from 'react-helmet-async';
import { TAYSI_RUUDUKKO_SM, taysiRivi } from '../lib/taysiRivi';
import { destinations } from '../data/destinations';
import { getActivitiesByDestination } from '../data/activities';
import { imageForDestination } from '../data/images';
import BookingCTA from '../components/BookingCTA';
import GetYourGuideWidget from '../components/GetYourGuideWidget';
import PageBreadcrumb from '../components/PageBreadcrumb';
import HakemistoKortti from '../components/HakemistoKortti';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { localizeDestination } from '../locales/data';
import { indexGuide } from '../data/guideI18n';
import OwnTrips from '../components/OwnTrips';
import { useOwnTrips } from '../lib/useOwnTrips';

export default function DestinationsIndex() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].destinationsIndex;
  const localized = destinations.map((d) => localizeDestination(d, lang));
  const featured = localized.slice(0, 2);
  const rest = localized.slice(2);
  const path = to('/destinations');
  const guide = indexGuide('destList', lang);
  const own = useOwnTrips(lang).trips;

  return (
    <>
      <Helmet>
        <title>{c.metaTitle}</title>
        <meta name="description" content={c.metaDescription} />
        <link rel="canonical" href={`https://laplandactivities.fi${path}`.replace(/\/?$/, '/')} />
      </Helmet>

      <main className="pt-16 pb-12 bg-deep-night min-h-screen">
        <PageBreadcrumb />
        <section className="px-4 sm:px-6 xl:px-8 max-w-screen-2xl mx-auto pt-8">
          <div className="text-center mb-10 sm:mb-14">
            <span className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.kicker}</span>
            <h1 className="font-heading text-5xl sm:text-7xl text-snow mt-2 tracking-wide">{c.h1}</h1>
            <p className="text-snow/65 mt-4 max-w-2xl mx-auto text-lg max-sm:text-left">
              {c.lead}
            </p>
          </div>

          {/* Editorial lead — src/data/guides.<lang>.ts, same record the prerenderer
              harvests via routes.json, so crawler and reader see one text. */}
          {guide && (
            <section className="mb-10 sm:mb-14 lv-surface rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-4">{guide.leadTitle}</h2>
              <p className="text-snow/80 text-sm sm:text-base leading-relaxed mb-4">{guide.lead}</p>
              <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.note}</p>
            </section>
          )}

          {/* [LV-OMAT-RETKET] Myös paikkakunnat, joilla ei ole omaa sivua (Kilpisjärvi); mitään ei piirry, kun retkiä ei ole. */}
          <OwnTrips trips={own} total={own.length} placement="dest_index" max={3} className="mb-14" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {featured.map((dest, i) => (
              <HakemistoKortti
                key={dest.slug} koko="half" heti={i === 0}
                to={to(`/destinations/${dest.slug}`)} kuva={imageForDestination(dest.slug)} nimi={dest.name} lause={dest.tagline} kuvaus={dest.description} paikka={dest.access}
                maara={`${getActivitiesByDestination(dest.slug).length} ${c.activitiesLabel}`} cta={c.explore}
              />
            ))}
          </div>

          <div className={`${TAYSI_RUUDUKKO_SM} gap-6`}>
            {rest.map((dest, i, l) => (
              <HakemistoKortti
                key={dest.slug} koko="card" className={taysiRivi(i, l.length).luokkaSm}
                to={to(`/destinations/${dest.slug}`)} kuva={imageForDestination(dest.slug)} nimi={dest.name} lause={dest.tagline} paikka={dest.access}
                maara={`${getActivitiesByDestination(dest.slug).length} ${c.activitiesLabel}`} cta={c.explore}
              />
            ))}
          </div>
        </section>
      </main>

      <GetYourGuideWidget locationId="2652" cmpTag="laplandactivities-destinations-auto" title={c.gygTitle} eyebrow={c.gygEyebrow} />
      <BookingCTA sidTag="destinations_index" />
    </>
  );
}
