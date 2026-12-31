import { ExternalLink } from 'lucide-react';
import { gygHref } from '../shared/gyg/picks';
import type { GygPick, GygLocale } from '../shared/gyg/picks';
import { picksForDestination, picksChecked } from '../data/destinationPicks';
import { useLang, useHtmlLang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { KUMPPANILINKKI } from '../i18n/kumppanilinkki';
import { trackAffiliateClick } from '../lib/analytics';

/**
 * Kohdesivun "meidän poimintamme" — 4 valmiiksi valittua, syvälinkitettyä
 * GetYourGuide-tuotetta per paikkakunta (Vesa 2026-09-20: *"esim 4 kohdetta joka
 * paikkakuntasivulla mitä siellä voi tehdä, meidän poiminnat niin sanotusti?
 * saadaan eloa?"*).
 *
 * Rivit ja niiden tarkistus: `src/data/destinationPicks.ts`. Paikkakunta, jolla ei
 * ole vähintään kolmea elävää tuotetta, ei saa karusellia lainkaan.
 *
 * 🔴 Ei valokuvia. Tuotekortti on lupaus yhdestä nimetystä tuotteesta, joten sen
 * kuvaksi ei kelpaa yleiskuva samasta lajista (lv_permanent_rules §24) eikä
 * tekoälykuva. Kortissa on nimi, paikka ja kesto, ei kuviketta (Vesa 18.12.2026).
 *
 * 🔴 Hintoja EI renderöidä täällä: heinäkuun katalogin hinnat ovat vanhentuneet
 * ja ajantasainen hinta näkyy kumppanin sivulla. Päivätön kumppanihinta on lupaus,
 * jota emme voi pitää.
 *
 * Mobiilissa vaakavieritys (karuselli), sm+ ruudukko. Jokaisella kortilla oma sid,
 * joten klikit erottuvat Workerin D1-lokissa kortti kortilta.
 */


/**
 * Keston desimaalierotin kielen mukaan.
 *
 * Datassa kesto on kielineutraalissa muodossa ("2,5 h", "6,5–7 h") mutta pilkulla,
 * joka on oikein suomessa ja muissa eurooppalaisissa kielissa. Englanti, japani,
 * korea ja kiina kayttavat pistetta, ja "2,5 h" nayttaa niissa virheelta.
 * Tunti-lyhenne "h" on sellaisenaan kaikissa 12 kielessa.
 */
const PISTEKIELET = new Set(['en', 'ja', 'ko', 'zh-CN']);
const kesto = (d: string, lang: string) => (PISTEKIELET.has(lang) ? d.replace(/,/g, '.') : d);

/**
 * Otsikko 18.10.2026 (Vesa: "Kyllä: poimintaosion otsikoksi totuudenmukainen"): ennen
 * "Nämä varaisimme täältä itse", jonka agentti kirjoitti 20.9. eikä kukaan ollut kokeillut
 * retkiä. Nyt otsikko kertoo sen minkä voimme näyttää toteen (määrä + paikka) ja johdanto
 * päivän, jona jokainen tuote avattiin. Päivä on UTC-merkkijono, joten lukija lännessä ei
 * näe edellistä päivää.
 */
const checkedOn = (locale: string, slug: string) =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${picksChecked(slug)}T00:00:00Z`));

export default function DestinationPicks({ slug, place }: { slug: string; place: string }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const c = COPY[lang].destPicks;
  // Kortin nimi lukijan kielellä (Vesa 18.10.2026: "hae jokaisen poimintakortin nimi GetYourGuidelta
  // sillä kielellä, jolla lukija sivua katsoo"): GYG:n OMA nimi sen kieliversiosta, jonka linkki avaa,
  // joten kortti ja klikin jälkeinen sivu sanovat saman. Nimi puuttuu ⇒ korttia ei näytetä (verkoston
  // sääntö, picks.ts localizePick: ei koskaan englantia toisen kielen sivulla).
  const all: GygPick[] | null = picksForDestination(slug);
  const rows = (all ?? []).flatMap((p) => {
    const shown = lang === 'en' ? p.title : p.titles?.[lang as GygLocale];
    return shown ? [{ ...p, shown }] : [];
  });
  if (rows.length < 3) return null;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 xl:px-8 bg-deep-night border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-7 sm:mb-9 text-center lg:text-left">
          <p className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase">{c.kicker}</p>
          <h2 className="font-heading text-3xl sm:text-4xl lv-head tracking-wide mt-1 text-balance">{c.h2(rows.length, place)}</h2>
          <p className="text-snow/70 text-sm sm:text-base leading-relaxed mt-2 max-w-2xl mx-auto lg:mx-0 max-sm:text-left">{c.lede(checkedOn(locale, slug))}</p>
        </div>

        {/* Kolme korttia täyttää rivin: neljän palstan jaossa oikea reuna jäi tyhjäksi (Levi, Inari) */}
        <div className={`flex gap-4 overflow-x-auto pb-3 -mx-4 px-4 scroll-px-4 snap-x snap-mandatory sm:mx-0 sm:px-0 sm:overflow-visible sm:grid sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${rows.length === 3 ? 'sm:grid-cols-2 md:grid-cols-3 sm:max-md:[&>:last-child]:col-span-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
          {rows.map((p) => {
            return (
              <a
                key={p.path}
                href={gygHref(p, lang)}
                target="_blank"
                rel="sponsored nofollow noopener"
                onClick={() => trackAffiliateClick('activities', `dest_picks:${p.sid}`, gygHref(p, lang))}
                className="group shrink-0 w-[78%] snap-start sm:w-auto flex flex-col rounded-2xl bg-white border border-[#9DB4D2] shadow-[0_24px_48px_-34px_rgba(15,23,42,0.45)] hover:border-vibe-pink/50 transition-colors p-5 no-underline"
              >
                <p className="font-body font-bold text-deep-night text-[15px] leading-snug group-hover:text-vibe-pink transition-colors">
                  {p.shown}
                </p>
                <p className="mt-1.5 flex flex-wrap gap-x-3 text-[14px] text-[#475569]">
                  <span>{p.place}</span>{' '}
                  {p.duration ? <span>{kesto(p.duration, lang)}</span> : null}
                </p>
                <span className="mt-auto pt-4 inline-flex self-start items-center gap-1.5 text-vibe-pink text-sm font-semibold">
                  {c.cta} <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1 text-[14px] text-[#475569]">{KUMPPANILINKKI[lang]}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
