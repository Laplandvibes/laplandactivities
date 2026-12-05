import { MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { respImg } from '../lib/respImg';
import { Link } from 'react-router-dom';
import PhotoCredit from './PhotoCredit';
import { withReferral } from '../lib/referral';
import type { Activity } from '../data/activities';
import { isBookable, gygTargetForActivity, PARTNER_PAGE, PARTNER_SITE, OFFICIAL_SITE, HOTEL_SEARCH } from '../data/activities';
import { imageForActivity } from '../data/images';
import AffiliateCTA from './AffiliateCTA';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { localizeActivity, localizeDestination } from '../locales/data';
import { getDestinationBySlug } from '../data/destinations';
import TrustFacts from './TrustFacts';
import { luottamusTieto } from '../data/luottamus';

export default function ActivityCard({ activity: rawActivity, image }: { activity: Activity; image?: string }) {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].activityCard;
  const activity = localizeActivity(rawActivity, lang);
  const rawDest = getDestinationBySlug(rawActivity.destinationSlug);
  const destName = rawDest ? localizeDestination(rawDest, lang).name : rawActivity.destination;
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

  return (
    <div className="group bg-white/[0.04] hover:bg-white/[0.07] rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-vibe-pink/10 flex flex-col">
      {/* Vesa 21.9.2026: "voisiko kuvien korkeus kategoriaosiossa olla vähän
          korkeemmat, kuvat ei oikein näy". 208 px -> 240/272 px. */}
      <div className="h-60 sm:h-68 relative overflow-hidden">
        {omaKuva ? (
          <img
            src={img}
            {...respImg(img, 'card')}
            alt={activity.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
           decoding="async" width="800" height="600"/>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0d2818] via-[#0F172A] to-[#1e1b4b]" aria-hidden="true" />
        )}
        {/* Ei koko kuvan tummennusta (Vesa 17.10.2026: "ihan kuin olisi jotain päällä"). Kuvan
            päällä on vain paikkalappu ja kuvakuitti, ja kummallakin on oma pohjansa, joten
            liukuväri ei lukenut tekstiä vaan himmensi valokuvan. */}
        {omaKuva && <PhotoCredit src={img} />}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Link
            to={to(`/destinations/${activity.destinationSlug}`)}
            className="bg-deep-night/70 backdrop-blur-sm text-snow text-[11px] px-3 py-2 min-h-11 items-center rounded-full inline-flex items-center gap-1 hover:bg-deep-night/90 transition-colors border border-white/15"
          >
            <MapPin className="w-3 h-3" /> {destName}
          </Link>
        </div>
      </div>

      {/* 17.10.2026 (Vesa: tabletilla ja puhelimella tekstit keskelle): pystykortin sisältö keskelle alle 1024 px, lg+ vasen reuna. */}
      <div className="p-5 flex flex-col flex-1 text-left">
        <Link
          to={to(`/categories/${activity.categorySlug}`)}
          className="text-[11px] text-arctic-cyan font-semibold tracking-wide uppercase mb-1 block hover:text-arctic-cyan/80 transition-colors"
        >
          {activity.category}
        </Link>
        <h3 className="font-body text-[17px] font-bold text-snow mb-2 group-hover:text-vibe-pink transition-colors leading-snug tracking-tight">
          {activity.title}
        </h3>
        <p className="text-snow/80 text-sm leading-relaxed mb-4 line-clamp-2 break-words">
          {activity.description}
        </p>
        {/* Tila ja katkaisu erikseen (5.12.2026): flex-1 suoraan katkaistussa kappaleessa venytti sen korkeaksi, kun
            rivin sisarkortti oli pidempi (kaksirivinen otsikko tai avattu faktapaneeli), ja kolmas rivi näkyi
            katkaisupisteiden jälkeen ("Revontulia e… voida luvata."). Venyvä tyhjä tila pitää napit alareunassa. */}
        <div className="flex-1" aria-hidden="true" />

        {/* [LV-LUOTTAMUS] 5.12.2026: tarkistetulla kortilla korostussirujen tilalla faktapaneeli
            (järjestäjän omalta sivulta luetut luvut, lähde ja lukupäivä). Sirut ovat toimituksen
            tekstiä ilman lähdettä, joten niitä ei näytetä samassa kortissa tarkistettujen lukujen kanssa. */}
        {luottamusTieto(rawActivity.id) ? (
          <TrustFacts activityId={rawActivity.id} />
        ) : activity.highlights.length > 0 && (
          <div className="flex flex-nowrap gap-1.5 mb-4 min-w-0">
            {activity.highlights.slice(0, 2).map((h) => (
              <span
                key={h}
                className="min-w-0 truncate text-[11px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-md text-snow/65"
              >
                {h}
              </span>
            ))}
          </div>
        )}

        {partnerPath ? (
          // Nappi vie OMALLE kumppanisivulle, ei varaukseen eikä hakuun: "Etsi ja varaa"
          // lupasi muuta kuin klikkaus tekee (Vesa 17.10.2026). PARTNER_PAGEssa on yksi
          // kumppani; toinen kumppani tarvitsee oman tekstinsä.
          <Link
            to={to(partnerPath)}
            className="inline-flex items-center justify-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-vibe-pink/20"
          >
            {COPY[lang].bearKuusamo.activityCardCta} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : partnerSite ? (
          <a
            href={`https://go.laplandvibes.com/go/${partnerSite.route}?sid=${sid}&dest=${encodeURIComponent(lang === 'fi' ? partnerSite.fi : partnerSite.other)}`}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="lv-tap inline-flex items-center justify-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-vibe-pink/20"
          >
            {c.planVisit} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : bookable ? (
          <AffiliateCTA
            partner="activities"
            sid={gygSid}
            destination={gyg.path}
            className="inline-flex items-center justify-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-vibe-pink/20"
          >
            {gyg.kind === 'product' ? c.findBook : c.browseTours} <ExternalLink className="w-3.5 h-3.5" />
          </AffiliateCTA>
        ) : hotelSearch ? (
          <AffiliateCTA
            partner="hotels"
            sid={sid}
            query={{ ss: hotelSearch }}
            className="inline-flex items-center justify-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-vibe-pink/20"
          >
            {c.findBook} <ExternalLink className="w-3.5 h-3.5" />
          </AffiliateCTA>
        ) : officialSite ? (
          <a
            href={withReferral(officialSite, 'laplandactivities_card')}
            target="_blank"
            rel="noopener noreferrer"
            className="lv-tap inline-flex items-center justify-center gap-2 bg-white/8 hover:bg-white/14 text-snow border border-white/20 hover:border-vibe-pink/40 px-4 py-2.5 rounded-full text-sm font-semibold transition-all"
          >
            {c.planVisit} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <Link
            to={to(`/categories/${activity.categorySlug}`)}
            className="inline-flex items-center justify-center gap-2 bg-white/8 hover:bg-white/14 text-snow border border-white/20 hover:border-vibe-pink/40 px-4 py-2.5 rounded-full text-sm font-semibold transition-all"
          >
            {c.planVisit} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
