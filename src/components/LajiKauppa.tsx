import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories, getCategoryBySlug } from '../data/categories';
import { categoryGuide } from '../data/guideI18n';
import { focalFor, imageForCategory } from '../data/images';
import { KAUPPA_PAIKAT, type KauppaPaikka } from '../data/kauppa';
import { KAUPPA_SUOSIO } from '../data/kauppaSuosio';
import { LAJI_RYHMAT, LAJIN_ETURIVI, lajinRetket } from '../data/lajiKauppa';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { omatKortit, tuoteKortti } from '../lib/kauppa';
import { tripsOfCategory } from '../lib/ownTrips';
import { categoryMetaDescription } from '../lib/pageMeta';
import { categoryH1, categoryTitle } from '../lib/pageTitles';
import { respImg } from '../lib/respImg';
import { tavuta } from '../lib/tavut';
import { alinHinta } from '../lib/useKauppa';
import { useOwnTrips } from '../lib/useOwnTrips';
import { CHOICES } from '../locales/categoryChoices';
import { COPY } from '../locales/copy';
import { localizeCategory } from '../locales/data';
import { kauppaCopy } from '../locales/kauppa';
import { gygAvailable } from '../shared/gyg/picks';
import Valitsin from '../shared/valitsin/Valitsin';
import { ChoiceList } from './CategoryChoice';
import LajiOpas from './LajiOpas';
import PhotoCredit from './PhotoCredit';
import SplitHero from './SplitHero';
import { maaraTeksti } from './kauppa/apu';
import RetkiLista from './kauppa/RetkiLista';
import { OsionOtsikko } from './osat/osat';
import './kauppa/kauppa.css';
import './kohdekauppa.css';

/**
 * Kategoriasivu kaupan retkilistalla (Hero 1.1.2027, kohta K). Osiot ja tavoitteet:
 *   yläosa   valitse laji. Valinta rajaa saman sivun listaa ja vie siihen.
 *   retket   varattavat retket kaupan kortilla: hinta, kesto ja järjestäjä
 *   opas     mikä laji sopii minulle, mitä puen ja vastaukset kysymyksiin
 *   muut     toinen kategoria
 * Jokainen luku lasketaan samoista ryhmistä (data/lajiKauppa.ts).
 */
export default function LajiKauppa({ slug }: { slug: string }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const t = kauppaCopy(lang)!;
  const c = COPY[lang].categoryPage;
  const kategoria = localizeCategory(getCategoryBySlug(slug)!, lang);
  const guide = categoryGuide(slug, lang);
  const own = useOwnTrips(lang).trips;
  const [ryhma, setRyhma] = useState<string | null>(null);
  const [paikka, setPaikka] = useState<KauppaPaikka | null>(null);
  const [nyt] = useState(() => Date.now());

  const tuotteet = lajinRetket(slug).filter((r) => gygAvailable(`-t${r.id}`, lang));
  const kortti = (r: (typeof tuotteet)[number]) => tuoteKortti(r, alinHinta(r, nyt)?.euroa ?? null, KAUPPA_SUOSIO.indexOf(r.id) < 0 ? KAUPPA_SUOSIO.length : KAUPPA_SUOSIO.indexOf(r.id));
  const omat = omatKortit(tripsOfCategory(own, slug));
  const ryhmat = LAJI_RYHMAT[slug];
  /** Yrityksen oma retki kuuluu ryhmään lajinsa mukaan: moottorikelkka on sivun ensimmäinen ryhmä, muut näkyvät vain ilman rajausta. */
  const kuuluu = (avain: string | null) => [
    ...omat.filter((k) => avain === null || (avain === 'kelkka' && k.lajit.includes('snowmobile')) || (avain === 'pilkki' && k.lajit.includes('fishing'))),
    ...tuotteet.filter((r) => avain === null || ryhmat.find((g) => g.avain === avain)!.mukana(r)).map(kortti),
  ];
  const maara = (avain: string) => kuuluu(avain).length;
  const rajatut = kuuluu(ryhma);
  const kortit = paikka ? rajatut.filter((k) => k.paikat.includes(paikka)) : rajatut;
  const nimi = ryhma ? guide?.kortit?.[ryhma]?.retkia : undefined;
  const otsikko = `${maaraTeksti(nimi ?? t.retkia, kortit.length, locale)} ${t.sijat[paikka ?? 'lappi'].missa}`;

  const valitse = (avain: string) => {
    setRyhma(avain);
    setPaikka(null);
    trackEvent('shop_kind', { kind: avain, page: slug });
    document.getElementById('retket')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  };

  const kuva = imageForCategory(slug);
  const sivu = `https://laplandactivities.fi${to(`/categories/${slug}`)}`.replace(/\/?$/, '/');
  const kuvaus = categoryMetaDescription(kategoria.slug, kategoria.description, lang);
  const title = categoryTitle(kategoria.name, lang, kategoria.slug);
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={kuvaus} />
        <link rel="canonical" href={sivu} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={kuvaus} />
        <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description: kategoria.description, url: sivu, inLanguage: lang, image: `https://laplandactivities.fi${kuva}` })}</script>
      </Helmet>

      <SplitHero
        image={kuva} alt={kategoria.name} title={tavuta(categoryH1(kategoria.name, lang, kategoria.slug), lang)}
        above={<Link to={to('/categories')} className="lv-tap mb-3 inline-flex items-center gap-1 text-sm text-snow/70 transition-colors hover:text-snow"><ArrowLeft className="h-4 w-4 text-vibe-pink" /> {c.allCategoriesNav}</Link>}
      >
        <p className="mt-3 max-w-[34em] text-base leading-relaxed text-snow text-pretty sm:text-lg sm:leading-normal">{kategoria.description}</p>
        <ChoiceList
          question={CHOICES[lang].q[slug]} onPick={valitse}
          items={ryhmat.flatMap((g) => {
            const k = guide?.kortit?.[g.avain];
            return k ? [{ choice: { key: g.avain, ids: [], img: g.kuva, at: g.at, zoom: g.zoom }, label: k.nimi, sub: k.lause, count: maaraTeksti(t.retkia, maara(g.avain), locale) }] : [];
          })}
        />
      </SplitHero>

      <section id="retket" className="kp kk-retket">
        <div className="ev-sisus">
          <RetkiLista
            t={t} sid={`cat_${slug}`} sivu={slug} otsikko={otsikko} kortit={kortit} eturivi={ryhma ? [] : LAJIN_ETURIVI[slug]} rajaus={`${ryhma ?? ''}-${paikka ?? ''}`}
            tyhjenna={ryhma || paikka ? () => { setRyhma(null); setPaikka(null); } : undefined}
            rajaimet={
              <Valitsin
                luokka="kp-jarjestys" piilonimi nimi={t.missa} otsikko={t.kysy.missa} kaikki={t.kokoLappi} palstat={2} sulje={t.sulje} arvo={paikka ?? ''} vaihda={(x) => setPaikka((x || null) as KauppaPaikka | null)}
                nayta={t.naytaX.replace('{x}', maaraTeksti(nimi ?? t.retkia, kortit.length, locale))}
                kohdat={KAUPPA_PAIKAT.map((p) => ({ arvo: p, nimi: t.paikka[p], tyhja: !rajatut.some((k) => k.paikat.includes(p)) })).filter((p) => !p.tyhja || omat.length === 0)}
              />
            }
          />
        </div>
      </section>

      {guide?.kortit && <LajiOpas slug={slug} guide={guide} valitse={valitse} maara={maara} />}

      <section className="ev-osio">
        <div className="ev-sisus">
          <OsionOtsikko otsikko={c.browseOthers}><Link to={to('/categories')} className="ev-linkki">{c.allCategoriesLink}</Link></OsionOtsikko>
          <ul className="kk-muut">
            {categories.filter((x) => x.slug !== slug).slice(0, 4).map((x) => {
              const k = localizeCategory(x, lang);
              const img = imageForCategory(x.slug);
              return (
                <li key={x.slug}>
                  <Link to={to(`/categories/${x.slug}`)}>
                    <img src={img} {...respImg(img, 'card')} alt="" width={600} height={400} loading="lazy" decoding="async" style={{ objectPosition: focalFor(img) }} />
                    <PhotoCredit src={img} />
                    <span><b>{k.name}</b></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
