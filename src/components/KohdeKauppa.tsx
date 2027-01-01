import { useState, type CSSProperties } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowDown, ArrowLeft, ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KAUPPA_LAJIT, KAUPPA_PAIKAT, KAUPPA_RETKET, type KauppaLaji } from '../data/kauppa';
import { KAUPPA_SUOSIO } from '../data/kauppaSuosio';
import { LAJIKUVAT } from '../data/kauppaKuvat';
import { getActivityById } from '../data/activities';
import { hotelsQueryForDestination } from '../data/affiliate';
import { destinations, getDestinationBySlug } from '../data/destinations';
import { destinationGuide } from '../data/guideI18n';
import { focalFor, imageForActivity, imageForDestination, muutKohteet } from '../data/images';
import { NAHTAVAA, TALVEN_YLAKUVA } from '../data/kohdeNahtavaa';
import { currentSeasonBucket } from '../i18n/seasonWords';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { trackEvent } from '../lib/analytics';
import { EI_VALINTOJA, JARJESTYKSET, jarjesta, kaudella, omatKortit, suodata, tuoteKortti, type Jarjestys, type Kauppakortti } from '../lib/kauppa';
import { tripsOfDestination } from '../lib/ownTrips';
import { destinationMetaDescription } from '../lib/pageMeta';
import { destinationTitle } from '../lib/pageTitles';
import { respImg } from '../lib/respImg';
import { alinHinta } from '../lib/useKauppa';
import { useOwnTrips } from '../lib/useOwnTrips';
import { COPY } from '../locales/copy';
import { localizeActivity, localizeDestination } from '../locales/data';
import { kauppaCopy } from '../locales/kauppa';
import { gygAvailable } from '../shared/gyg/picks';
import { GYG_TARKISTETTU } from '../shared/tanaan/gygHinnat';
import Valitsin from '../shared/valitsin/Valitsin';
import AffiliateCTA from './AffiliateCTA';
import BookingCTA from './BookingCTA';
import PhotoCredit from './PhotoCredit';
import SplitHero from './SplitHero';
import Yhteistyossa from './Yhteistyossa';
import { maaraTeksti } from './kauppa/apu';
import KauppaKortti from './kauppa/KauppaKortti';
import { MuutRetket, OmatEnsin, TuoRetkesi } from './kauppa/MuutRetket';
import { solu } from './kauppa/ruudukko';
import { sidoLuvut } from './osat/apu';
import { OsionOtsikko } from './osat/osat';
import './kauppa/kauppa.css';
import './kohdekauppa.css';

/** Ensin näkyy kolme riviä tietokoneella ja neljä puhelimella. Nappi avaa loput samaan kohtaan. */
const ENSIN = 12;
const PUHELIMELLA = 8;

/**
 * Kohdesivu kaupan korteilla (Hero 1.1.2027, Vesan palaute Rovaniemestä: "todella epälooginen hero alaosio"). Osiot ja tavoitteet:
 *   retket      valitse laji ja varaa. Laji rajaa tämän sivun listaa, sivulta ei poistuta, ja jokainen luku lasketaan listan retkistä.
 *   nähtävää    paikat, joihin mennään ilman retkeä
 *   yöpaikka    yöpaikka ja auto samalle paikkakunnalle
 *   ennen matkaa  milloin, miten perille ja montako yötä
 * Retki, joka ei ole nyt kaudella, on omassa ryhmässään (Kesällä tai Talvella), ei talven retkien seassa.
 */
export default function KohdeKauppa({ slug }: { slug: string }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const t = kauppaCopy(lang)!;
  const c = COPY[lang].destinationPage;
  const kohde = localizeDestination(getDestinationBySlug(slug)!, lang);
  const guide = destinationGuide(slug, lang);
  const own = useOwnTrips(lang).trips;
  const paikka = KAUPPA_PAIKAT.find((p) => p === slug)!;
  const sijat = t.sijat[paikka];
  const lause = (s: string) => s.replace('{missa}', sijat.missa).replace('{kenen}', sijat.kenen);

  const [laji, setLaji] = useState<KauppaLaji | null>(null);
  const [jarj, setJarj] = useState<Jarjestys>('best');
  const [kaikki, setKaikki] = useState(false);
  const [nyt] = useState(() => Date.now());

  const kortit = [...omatKortit(tripsOfDestination(own, slug)), ...suodata(
    KAUPPA_RETKET.filter((r) => gygAvailable(`-t${r.id}`, lang)).map((r) => tuoteKortti(r, alinHinta(r, nyt)?.euroa ?? null, KAUPPA_SUOSIO.indexOf(r.id) < 0 ? KAUPPA_SUOSIO.length : KAUPPA_SUOSIO.indexOf(r.id))),
    { ...EI_VALINTOJA, place: paikka },
  )];
  const osumat = suodata(kortit, { ...EI_VALINTOJA, kind: laji });
  const kuu = new Date(nyt).getMonth() + 1;
  const omat = jarjesta(osumat.filter((k) => k.oma), jarj, laji).map((k) => k.oma!);
  const muutKortit = osumat.filter((k) => k.tuote);
  const nytKaudella = jarjesta(muutKortit.filter((k) => kaudella(k.kk, kuu)), jarj, laji);
  const muulloin = jarjesta(muutKortit.filter((k) => !kaudella(k.kk, kuu)), jarj, laji);
  const lajit = KAUPPA_LAJIT.map((l) => ({ l, n: kortit.filter((k) => k.lajit.includes(l)).length })).filter((x) => x.n > 0);
  const nakyy = kaikki ? nytKaudella : nytKaudella.slice(0, ENSIN);
  const kortti = (k: Kauppakortti, i: number, n: number, puhelin: number) => {
    const { luokka, iso } = solu(i, n);
    return <div key={k.avain} className={i >= puhelin ? `${luokka} max-sm:hidden` : luokka}><KauppaKortti retki={k.tuote!} t={t} sid={`dest_${slug}`} laji={laji} iso={iso} /></div>;
  };

  const ylakuva = (currentSeasonBucket() === 'winter' && TALVEN_YLAKUVA[slug]) || imageForDestination(slug);
  const sivu = `https://laplandactivities.fi${to(`/destinations/${slug}`)}`.replace(/\/?$/, '/');
  const kuvaus = destinationMetaDescription(kohde.slug, kohde.description, lang);
  const nahtavaa = (NAHTAVAA[slug] ?? []).flatMap((x) => {
    const a = getActivityById(x.id);
    return a ? [{ ...x, a: localizeActivity(a, lang), kuva: x.kuva ?? imageForActivity(a) }] : [];
  });
  const vinkit = c.tipsByDestination[slug] ?? [];
  const muut = muutKohteet(slug, destinations.map((d) => d.slug), [ylakuva]).map((s) => localizeDestination(getDestinationBySlug(s)!, lang));
  const luettu = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric' }).format(new Date(`${GYG_TARKISTETTU}T12:00:00Z`));
  const otsikko = `${maaraTeksti(laji ? t.lajinRetkia[laji] : t.retkia, osumat.length, locale)} ${sijat.missa}`;

  return (
    <>
      <Helmet>
        <title>{destinationTitle(kohde.name, lang)}</title>
        <meta name="description" content={kuvaus} />
        <link rel="canonical" href={sivu} />
        <meta property="og:title" content={destinationTitle(kohde.name, lang)} />
        <meta property="og:description" content={kuvaus} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org', '@type': 'TouristDestination', name: kohde.name, description: kohde.description, url: sivu,
          containedInPlace: { '@type': 'AdministrativeArea', name: 'Finnish Lapland' }, touristType: kohde.bestFor, inLanguage: lang, image: `https://laplandactivities.fi${ylakuva}`,
        })}</script>
      </Helmet>

      <SplitHero
        matala image={ylakuva} alt={kohde.name} title={kohde.name}
        above={<Link to={to('/destinations')} className="lv-tap mb-2 inline-flex items-center gap-1 text-sm text-snow/70 transition-colors hover:text-snow"><ArrowLeft className="h-4 w-4 text-vibe-pink" /> {c.allDestinationsNav}</Link>}
      >
        <p className="mt-2 text-lg font-semibold text-snow text-balance sm:text-2xl">{kohde.tagline}</p>
        <p className="mt-2 max-w-[38em] text-base leading-relaxed text-snow/90 text-pretty">{kohde.description}</p>
        <p className="mt-2 flex items-center gap-2 text-base text-snow/90"><MapPin className="h-4 w-4 shrink-0 text-vibe-pink" aria-hidden="true" /> {kohde.access.split('(')[0].trim()}</p>
        <div className="kk-napit">
          <a href="#retket" className="lvy-nappi" data-umami-event={`hero_${slug}_lista`}>{lause(t.katsoPaikanRetket)} <ArrowDown aria-hidden="true" /></a>
          <AffiliateCTA partner="hotels" sid={`hero_${slug}_hotels`} destination={hotelsQueryForDestination(slug)} className="lvy-nappi lvy-nappi--valko">{c.stayIn} {sijat.missa}</AffiliateCTA>
        </div>
      </SplitHero>

      <section id="retket" className="kp kk-retket">
        <div className="ev-sisus">
          <div className="kp-palkki">
            <div aria-live="polite"><h2>{otsikko}</h2><p>{lause(t.kohde.johdanto)}</p></div>
            {laji && <button type="button" className="kp-tyhjenna" onClick={() => setLaji(null)}>{t.tyhjenna}</button>}
            <Valitsin
              luokka="kp-jarjestys" piilonimi heti nimi={t.jarjestys} otsikko={t.jarjestys} sulje={t.sulje} palstat={1} arvo={jarj}
              kohdat={JARJESTYKSET.map((x) => ({ arvo: x, nimi: t.jarj[x] }))} vaihda={(x) => { setJarj(x as Jarjestys); trackEvent('shop_sort', { sort: x, page: slug }); }}
            />
          </div>
          <div className="kp-lajit" role="group" aria-label={t.lajit} style={{ '--n': lajit.length } as CSSProperties}>
            {lajit.map(({ l, n }) => (
              <button key={l} type="button" aria-pressed={laji === l} onClick={() => { setLaji(laji === l ? null : l); setKaikki(false); trackEvent('shop_kind', { kind: l, page: slug }); }}>
                <img src={LAJIKUVAT[l]} {...respImg(LAJIKUVAT[l], 'card')} sizes="200px" alt="" width={200} height={133} decoding="async" style={{ objectPosition: focalFor(LAJIKUVAT[l]) }} />
                <PhotoCredit src={LAJIKUVAT[l]} />
                <span>{t.laji[l]}</span>{' '}
                <small>{n}</small>
              </button>
            ))}
          </div>

          <p className="kp-pieni kp-peruste">{omat.length > 0 ? t.omatEnsin : t.muutJohdanto}</p>
          {omat.length > 0 && <OmatEnsin trips={omat} t={t} sid={`dest_${slug}`} paikka={false} />}
          {omat.length > 0 ? <MuutRetket retket={nakyy.map((k) => k.tuote!)} t={t} sid={`dest_${slug}`} paikka={false} puhelin={kaikki ? undefined : PUHELIMELLA} /> : nytKaudella.length > 0 && <div className="kp-ruudukko">{nakyy.map((k, i) => kortti(k, i, nakyy.length, kaikki || nytKaudella.length <= PUHELIMELLA ? Infinity : PUHELIMELLA))}</div>}
          {!kaikki && nytKaudella.length > PUHELIMELLA && (
            <p className={nytKaudella.length > ENSIN ? 'kp-lisaa' : 'kp-lisaa sm:hidden'}>
              <button type="button" className="lvy-nappi lvy-nappi--sini" onClick={() => setKaikki(true)}>{t.kohde.naytaKaikki.replace('{n}', String(nytKaudella.length))} <ChevronDown aria-hidden="true" /></button>
            </p>
          )}
          {muulloin.length > 0 && omat.length > 0 && <MuutRetket retket={muulloin.map((k) => k.tuote!)} t={t} sid={`dest_${slug}`} paikka={false} otsikko={kuu >= 5 && kuu <= 10 ? t.kohde.talvella : t.kohde.kesalla} />}
          {muulloin.length > 0 && omat.length === 0 && (
            <>
              <h3 className="kp-muut">{kuu >= 5 && kuu <= 10 ? t.kohde.talvella : t.kohde.kesalla}</h3>
              <div className="kp-ruudukko">{muulloin.map((k, i) => kortti(k, i, muulloin.length, Infinity))}</div>
            </>
          )}
          {omat.length === 0 && muutKortit.length > 0 && <Yhteistyossa kumppanit={['getyourguide']} />}
          <p className="kp-pieni kp-alaviite">{t.alaviite.replace('{pvm}', luettu)}</p>
          <TuoRetkesi t={t} />
          <p className="kp-lisaa"><Link to={`${to('/tours')}/`} className="lvy-nappi lvy-nappi--sini" data-umami-event={`dest_${slug}_muut_retket`}>{t.muitaAktiviteetteja}</Link></p>
        </div>
      </section>

      {nahtavaa.length > 0 && (
        <section className="ev-osio" id="nahtavaa">
          <div className="ev-sisus">
            <OsionOtsikko otsikko={lause(t.kohde.nahtavaa)} johdanto={lause(t.kohde.nahtavaaJohdanto)} />
            <ul className="kk-nahtavaa">
              {nahtavaa.map(({ id, osoite, a, kuva }) => (
                <li key={id}>
                  <a href={osoite} target="_blank" rel="noopener" data-umami-event={`nahtavaa_${id}`}>
                    <img src={kuva} {...respImg(kuva, 'card')} alt="" width={600} height={400} loading="lazy" decoding="async" style={{ objectPosition: focalFor(kuva) }} />
                    <PhotoCredit src={kuva} />
                    <span><b>{a.title}</b><span>{sidoLuvut(a.description)}</span><i>{t.kohde.sivulle} <ExternalLink aria-hidden="true" /></i></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <BookingCTA sidTag={slug} destinationSlug={slug} hotelsQuery={hotelsQueryForDestination(slug)} paikka={paikka} />

      {guide && (
        <section className="ev-osio">
          <div className="ev-sisus">
            <OsionOtsikko otsikko={lause(t.kohde.ennenMatkaa)} johdanto={kohde.why.split(/(?<=\.)\s+/).slice(0, 3).join(' ')} />
            <div className="kk-opas">
              <section><h3>{t.kohde.milloin}</h3><p>{sidoLuvut(guide.seasonWinter)}</p><p>{sidoLuvut(guide.seasonSummer)}</p></section>
              <section><h3>{t.kohde.perille}</h3><p>{sidoLuvut(kohde.access)}.</p><p>{sidoLuvut(guide.planGetting)}</p></section>
              <section><h3>{t.kohde.yot}</h3><p>{sidoLuvut(guide.planStay)}</p>{vinkit.length > 0 && <><h3>{t.kohde.vinkit}</h3><p>{vinkit[0].tip}</p></>}</section>
            </div>
          </div>
        </section>
      )}

      <section className="ev-osio">
        <div className="ev-sisus">
          <OsionOtsikko otsikko={c.otherDestinationsH2}><Link to={to('/destinations')} className="ev-linkki">{c.allDestinations}</Link></OsionOtsikko>
          <ul className="kk-muut">
            {muut.map((d) => (
              <li key={d.slug}>
                <Link to={to(`/destinations/${d.slug}`)}>
                  <img src={imageForDestination(d.slug)} {...respImg(imageForDestination(d.slug), 'card')} alt="" width={600} height={400} loading="lazy" decoding="async" style={{ objectPosition: focalFor(imageForDestination(d.slug)) }} />
                  <PhotoCredit src={imageForDestination(d.slug)} />
                  <span><b>{d.name}</b><span>{d.tagline}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
