import { Helmet } from 'react-helmet-async';
import { TAYSI_RUUDUKKO_SM, taysiRivi } from '../lib/taysiRivi';
import { tavuta } from '../lib/tavut';
import { categories } from '../data/categories';
import { getActivitiesByCategory } from '../data/activities';
import { imageForCategory } from '../data/images';
import GetYourGuideWidget from '../components/GetYourGuideWidget';
import KauppaPoiminta from '../components/kauppa/KauppaPoiminta';
import { kauppaCopy } from '../locales/kauppa';
import BookingCTA from '../components/BookingCTA';
import PageBreadcrumb from '../components/PageBreadcrumb';
import HakemistoKortti from '../components/HakemistoKortti';
import { OpasKortti, SivunOtsikko } from '../components/osat/osat';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { localizeCategory } from '../locales/data';
import { indexGuide } from '../data/guideI18n';

export default function CategoriesIndex() {
  const lang = useLang();
  const kauppa = kauppaCopy(lang);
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
          <SivunOtsikko otsikko={tavuta(c.h1, lang)} johdanto={c.lead} />

          <HakemistoKortti
            vaaka heti className="mb-6" koko="hero"
            to={to(`/categories/${hero.slug}`)} kuva={imageForCategory(hero.slug)} nimi={hero.name} kuvaus={hero.description}
            maara={kauppa ? undefined : `${heroCount} ${c.activitiesLabel}`} cta={c.exploreAdventures}
          />

          <div className={`${TAYSI_RUUDUKKO_SM} gap-6`}>
            {localized.slice(1).map((cat, i, l) => (
              <HakemistoKortti
                key={cat.slug} koko="card" className={taysiRivi(i, l.length).luokkaSm}
                to={to(`/categories/${cat.slug}`)} kuva={imageForCategory(cat.slug)} nimi={cat.name} kuvaus={cat.description}
                maara={kauppa ? undefined : `${getActivitiesByCategory(cat.slug).length} ${c.activitiesLabel}`} cta={c.explore}
              />
            ))}
          </div>

          {/* Editorial lead — src/data/guides.<lang>.ts, same record the prerenderer
              harvests via routes.json, so crawler and reader see one text. */}
          {guide && <OpasKortti className="mt-6" otsikko={guide.leadTitle} kappaleet={[guide.lead, guide.note]} />}
        </section>
      </main>

      {kauppa
        ? <KauppaPoiminta t={kauppa} otsikko={c.gygTitle} sid="shop_categories" />
        : <GetYourGuideWidget locationId="2652" cmpTag="laplandactivities-categories-auto" title={c.gygTitle} />}
      <BookingCTA sidTag="categories_index" />
    </>
  );
}
