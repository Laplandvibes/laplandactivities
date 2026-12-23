import { Helmet } from 'react-helmet-async';
import { TAYSI_RUUDUKKO_SM, taysiRivi } from '../lib/taysiRivi';
import { tavuta } from '../lib/tavut';
import { categories } from '../data/categories';
import { getActivitiesByCategory } from '../data/activities';
import { imageForCategory } from '../data/images';
import GetYourGuideWidget from '../components/GetYourGuideWidget';
import BookingCTA from '../components/BookingCTA';
import PageBreadcrumb from '../components/PageBreadcrumb';
import HakemistoKortti from '../components/HakemistoKortti';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { localizeCategory } from '../locales/data';
import { indexGuide } from '../data/guideI18n';

export default function CategoriesIndex() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].categoriesIndex;
  const localized = categories.map((cat) => localizeCategory(cat, lang));
  const hero = localized[0];
  const heroCount = getActivitiesByCategory(hero.slug).length;
  const path = to('/categories');
  const guide = indexGuide('catList', lang);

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
            <h1 className="font-heading text-5xl sm:text-7xl xl:text-8xl text-snow mt-2 tracking-wide">{tavuta(c.h1, lang)}</h1>
            <p className="text-snow/65 mt-4 max-w-2xl xl:max-w-4xl mx-auto text-lg xl:text-xl max-sm:text-left">{c.lead}</p>
          </div>

          <HakemistoKortti
            vaaka heti className="mb-6" koko="hero"
            to={to(`/categories/${hero.slug}`)} kuva={imageForCategory(hero.slug)} nimi={hero.name} kuvaus={hero.description}
            maara={`${heroCount} ${c.activitiesLabel}`} cta={c.exploreAdventures}
          />

          <div className={`${TAYSI_RUUDUKKO_SM} gap-6`}>
            {localized.slice(1).map((cat, i, l) => (
              <HakemistoKortti
                key={cat.slug} koko="card" className={taysiRivi(i, l.length).luokkaSm}
                to={to(`/categories/${cat.slug}`)} kuva={imageForCategory(cat.slug)} nimi={cat.name} kuvaus={cat.description}
                maara={`${getActivitiesByCategory(cat.slug).length} ${c.activitiesLabel}`} cta={c.explore}
              />
            ))}
          </div>

          {/* Editorial lead — src/data/guides.<lang>.ts, same record the prerenderer
              harvests via routes.json, so crawler and reader see one text. */}
          {guide && (
            <section className="mt-12 sm:mt-16 mb-10 sm:mb-14 lv-surface rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mb-4">{guide.leadTitle}</h2>
              <p className="text-snow/80 text-sm sm:text-base leading-relaxed mb-4">{guide.lead}</p>
              <p className="text-snow/80 text-sm sm:text-base leading-relaxed">{guide.note}</p>
            </section>
          )}

        </section>
      </main>

      <GetYourGuideWidget locationId="2652" cmpTag="laplandactivities-categories-auto" title={c.gygTitle} eyebrow={c.gygEyebrow} />
      <BookingCTA sidTag="categories_index" />
    </>
  );
}
