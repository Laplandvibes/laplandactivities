import { useState } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { respImg } from '../lib/respImg';
import { Link } from 'react-router-dom';
import PhotoCredit from './PhotoCredit';
import { withReferral } from '../lib/referral';
import type { Activity } from '../data/activities';
import { isBookable, gygTargetForActivity, PARTNER_PAGE, PARTNER_SITE, OFFICIAL_SITE, HOTEL_SEARCH } from '../data/activities';
import { imageForActivity } from '../data/images';
import AffiliateCTA from './AffiliateCTA';
import SelaaRetkia from './SelaaRetkia';
import { KAUPPA_PAIKAT } from '../data/kauppa';
import { KATEGORIAN_RETKET } from '../lib/kauppa';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { kauppaCopy } from '../locales/kauppa';
import { localizeActivity, localizeDestination } from '../locales/data';
import { getDestinationBySlug } from '../data/destinations';
import TrustFacts from './TrustFacts';
import { luottamusTieto } from '../data/luottamus';
import Retkikortti from '../shared/retkikortti/Retkikortti';
import './kauppa/muutretket.css';
import { KORTIN_PAIKKA } from '../data/kortinPaikka';
import { kortinTeksti } from '../lib/virkkeet';
import { sido } from '../shared/ruutu';
import { tavuta } from '../lib/tavut';

/** Kuvaus kokonaisina virkkeinä. Pitkän tekstin loput aukeavat kortista, ja koko teksti on aina sivulla. */
function Kuvaus({ teksti, lisaa, nimi }: { teksti: string; lisaa: string; nimi: string }) {
  const [auki, setAuki] = useState(false);
  const { alku, loput } = kortinTeksti(sido(teksti));
  if (!loput) return alku;
  return (
    <>
      {alku} <span hidden={!auki}>{loput}</span>
      {!auki && <button type="button" className="rk-lisaa" aria-label={`${lisaa}, ${nimi}`} onClick={() => setAuki(true)}>{lisaa}</button>}
    </>
  );
}

export default function ActivityCard({ activity: rawActivity, image, levea, lyhyt, rivi }: {
  activity: Activity; image?: string; levea?: { md: boolean; lg: boolean };
  /** Puhelimella tiivis kortti kahteen palstaan: kuva, laji, nimi, paikka ja nappi (pitkä lista etusivulla). */
  lyhyt?: boolean;
  /** Kevyt listan rivi yritysten omien retkien alla (kaupan kielellä): kuva, nimi, paikka ja Katso. Kutsuja antaa listan. */
  rivi?: boolean;
}) {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].activityCard;
  const activity = localizeActivity(rawActivity, lang);
  // Paikka on se, jossa retki on. Kortti voi olla toisen paikkakunnan listalla (Ranuan eläinpuistoon lähdetään Rovaniemeltä).
  const paikka = KORTIN_PAIKKA[rawActivity.id];
  const paikanSivu = paikka ? paikka.slug : rawActivity.destinationSlug;
  const rawDest = paikanSivu ? getDestinationBySlug(paikanSivu) : undefined;
  const paikanNimi = paikka && 'nimi' in paikka ? (paikka.nimi[lang] ?? paikka.nimi.en)
    : rawDest ? localizeDestination(rawDest, lang).name : rawActivity.destination;
  // 🔴 Tyhja merkkijono on eksplisiittinen "ei omaa valokuvaa": ruudukko antaa sen
  // silloin kun kortille osuva kuva on jo sivun hero, eika sama valokuva saa nakya
  // sivulla kahdesti. `undefined` EI kelpaa siihen, koska se palaisi samaan
  // matcheriin ja valitsisi saman kuvan uudelleen. Tilalle brandin gradientti.
  const img = image ?? imageForActivity(rawActivity);
  const omaKuva = img !== '';
  const bookable = isBookable(rawActivity);
  // GYG: tuote ("Etsi ja varaa") tai selaussivu ("Selaa retkiä"), ei koskaan hakua.
  // Varausnappi yleislistaan oli rikottu lupaus (8.10.2026, ks. GYG_PRODUCT).
  // Tuote vain, kun se aukeaa tuotteena tällä kielellä; muuten sama kortti selaa (ks. gygTargetForActivity).
  const gyg = gygTargetForActivity(rawActivity, lang);
  // Paid-partner activity (Bear Kuusamo): CTA routes to our partner feature
  // page, never to GetYourGuide — see PARTNER_PAGE in data/activities.ts.
  const partnerPath = PARTNER_PAGE[rawActivity.id];
  // Maksetun kumppanin oma retki (Visit Inarin risteily): nappi kumppanin omalle sivulle
  // Workerin suorareitin kautta, ei GetYourGuideen (ks. PARTNER_SITE).
  const partnerSite = PARTNER_SITE[rawActivity.id];
  // Ei-varattava kohde: oma virallinen sivu, jos sellainen on mitattu; muuten kategoriasivu.
  // EI koskaan takaisin samalle kohdesivulle — se oli kuollut klikkaus (Vesa 20.9.2026).
  const officialSite = OFFICIAL_SITE[rawActivity.id];
  // 🔴 Hotelli ennen virallista sivua: majoituksesta meilla on kumppani (Vesa 21.9.).
  const hotelSearch = HOTEL_SEARCH[rawActivity.id];
  const sid = `card_${rawActivity.id}`.slice(0, 50).replace(/-/g, '_');
  // Oma sid kummallekin GYG-nappityypille, jotta tuote- ja selausklikit erottuvat D1:ssä.
  const gygSid = `card_${gyg.kind === 'product' ? 'book' : 'browse'}_${rawActivity.id}`.slice(0, 50).replace(/-/g, '_');

  const kauppa = kauppaCopy(lang);
  const oikeaPaikka = KORTIN_PAIKKA[rawActivity.id]?.slug ?? rawActivity.destinationSlug;
  const kaupanPaikka = KAUPPA_PAIKAT.find((p) => p === oikeaPaikka);
  /** Kaupan kielellä napin takana ovat saman lajin retket tältä paikkakunnalta. Muilla kielillä SelaaRetkia kirjoittaa tekstin itse. */
  const paikanRetket = kauppa ? kauppa.katsoRetket.replace('{missa}', kauppa.sijat[kaupanPaikka ?? 'lappi'].missa) : c.browseTours;

  const katso = <>{kauppa?.katso}<span className="sr-only">, {activity.title}</span></>;
  const nappi = partnerPath ? (
    // Nappi vie OMALLE kumppanisivulle, ei varaukseen eikä hakuun: "Etsi ja varaa"
    // lupasi muuta kuin klikkaus tekee (Vesa 17.10.2026). PARTNER_PAGEssa on yksi
    // kumppani; toinen kumppani tarvitsee oman tekstinsä.
    <Link
      to={to(partnerPath)}
      className={rivi ? undefined : 'rk-nappi'}
    >
      {rivi ? katso : <>{COPY[lang].bearKuusamo.activityCardCta} <ArrowRight aria-hidden="true" /></>}
    </Link>
  ) : partnerSite ? (
    <a
      href={`https://go.laplandvibes.com/go/${partnerSite.route}?sid=${sid}&dest=${encodeURIComponent(lang === 'fi' ? partnerSite.fi : partnerSite.other)}`}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={rivi ? undefined : 'rk-nappi'}
    >
      {rivi ? katso : <>{c.planVisit} <ExternalLink aria-hidden="true" /></>}
    </a>
  ) : bookable && gyg.kind === 'browse' ? (
    // Ei omaa tuotetta: saman lajin ja paikkakunnan retket.
    <SelaaRetkia
      sid={gygSid} destination={gyg.path} className={rivi ? undefined : 'rk-nappi'}
      valinnat={{ ...KATEGORIAN_RETKET[rawActivity.categorySlug], place: kaupanPaikka ?? null }}
    >
      {rivi ? katso : <>{paikanRetket} <ArrowRight aria-hidden="true" /></>}
    </SelaaRetkia>
  ) : bookable ? (
    <AffiliateCTA
      partner="activities"
      sid={gygSid}
      destination={gyg.path}
      className={rivi ? undefined : 'rk-nappi'}
    >
      {rivi ? katso : <>{c.findBook} <ExternalLink aria-hidden="true" /></>}
    </AffiliateCTA>
  ) : hotelSearch ? (
    <AffiliateCTA
      partner="hotels"
      sid={sid}
      query={{ ss: hotelSearch }}
      className={rivi ? undefined : 'rk-nappi'}
    >
      {rivi ? katso : <>{c.findBook} <ExternalLink aria-hidden="true" /></>}
    </AffiliateCTA>
  ) : officialSite ? (
    <a
      href={withReferral(officialSite, 'laplandactivities_card')}
      target="_blank"
      rel="noopener noreferrer"
      className={rivi ? undefined : 'rk-nappi rk-nappi--toinen'}
    >
      {rivi ? katso : <>{c.planVisit} <ExternalLink aria-hidden="true" /></>}
    </a>
  ) : (
    <Link
      to={to(`/categories/${activity.categorySlug}`)}
      className={rivi ? undefined : 'rk-nappi rk-nappi--toinen'}
    >
      {rivi ? katso : <>{c.planVisit} <ArrowRight aria-hidden="true" /></>}
    </Link>
  );

  if (rivi) {
    /** Ulos vievä varauslinkki. Oma lista, kumppanin sivu täällä ja virallinen sivu eivät ole mainoksia. */
    const mainos = Boolean(partnerSite) || (!partnerPath && ((bookable && gyg.kind === 'product') || (!bookable && Boolean(hotelSearch))));
    return (
      <li>
        <div className="mr-kuva">{omaKuva && <><img src={img} {...respImg(img, 'card')} sizes="90px" alt="" width={120} height={80} loading="lazy" decoding="async" /><PhotoCredit src={img} /></>}</div>
        <div className="mr-nimi"><b>{activity.title}</b><span>{paikanNimi}{mainos && `, ${kauppa?.kumppanilinkki.toLocaleLowerCase('fi')}`}</span></div>
        {nappi}
      </li>
    );
  }

  return (
    <Retkikortti
      className={lyhyt ? 'lv-vaalea rk--lyhyt' : 'lv-vaalea'}
      levea={levea}
      kuva={omaKuva ? { src: img, ...respImg(img, levea ? 'half' : 'card'), alt: activity.title, height: 600 } : null}
      kuvanPaalla={omaKuva && <PhotoCredit src={img} />}
      laji={<Link to={to(`/categories/${activity.categorySlug}`)} className="rk-laji">{activity.category}</Link>}
      nimi={lyhyt ? tavuta(activity.title, lang) : activity.title}
      kuka={paikanSivu ? <Link to={to(`/destinations/${paikanSivu}`)}>{paikanNimi}</Link> : paikanNimi}
      teksti={<Kuvaus teksti={activity.description} lisaa={COPY[lang].fishing.readMore} nimi={activity.title} />}
      // [LV-LUOTTAMUS] 5.12.2026: tarkistetulla kortilla ruutujen tilalla on faktapaneeli (järjestäjän omalta sivulta luetut
      // luvut, lähde ja lukupäivä). Ruudut ovat toimituksen tekstiä ilman lähdettä, joten niitä ei näytetä tarkistettujen kanssa.
      tiedot={luottamusTieto(rawActivity.id) ? [] : activity.highlights.slice(0, 2).map((h) => ({ arvo: h }))}
      lisa={luottamusTieto(rawActivity.id) && <TrustFacts activityId={rawActivity.id} />}
      nappi={nappi}
    />
  );
}
