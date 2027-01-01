import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import PageBreadcrumb from '../components/PageBreadcrumb';
import TrustFacts from '../components/TrustFacts';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { LUOTTAMUS, lukupaivaKielella } from '../data/luottamus';
import { getActivityById } from '../data/activities';
import { getDestinationBySlug } from '../data/destinations';
import { localizeActivity, localizeDestination } from '../locales/data';

/**
 * [LV-LUOTTAMUS] Menetelmäsivu /how-we-compare (5.12.2026).
 *
 * Vastaa lukijan ja järjestäjän kysymyksiin: mistä luvut tulevat, mitä "ei kerrottu" tarkoittaa,
 * miksi hinta katoaa, miten "ei sovi" päätetään, miten järjestys syntyy, mistä raha tulee ja
 * miten järjestäjä pyytää korjausta. Rakenne Vesan säännöstä 11.11.2026: kysymys otsikkona,
 * lyhyt vastaus ensin, sitten 1–3 kappaletta. Teksti 12 kielellä copy.<kieli>.ts `trust.page`.
 * Tarkistettujen retkien lista luetaan src/data/luottamus.ts:stä, joten uusi tarkistettu kortti
 * näkyy täällä ilman tekstimuutosta.
 */
export default function HowWeComparePage() {
  const lang = useLang();
  const to = useLocalePath();
  const t = COPY[lang].trust;
  const p = t.page;
  const url = `https://laplandactivities.fi${to('/how-we-compare')}`.replace(/\/?$/, '/');

  const checked = Object.entries(LUOTTAMUS).flatMap(([id, tieto]) => {
    const raw = getActivityById(id);
    if (!raw) return [];
    const act = localizeActivity(raw, lang);
    const dest = getDestinationBySlug(raw.destinationSlug);
    const destName = dest ? localizeDestination(dest, lang).name : raw.destination;
    return [{ id, title: act.title, destName, destSlug: raw.destinationSlug, operator: tieto.jarjestaja, date: lukupaivaKielella(tieto.luettu, lang) }];
  });

  const esimerkki = checked[0];

  return (
    <>
      <Helmet>
        <title>{p.metaTitle}</title>
        <meta name="description" content={p.metaDescription} />
        <link rel="canonical" href={url} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: p.h1,
          url,
          inLanguage: lang,
          isPartOf: { '@type': 'WebSite', name: 'LaplandActivities', url: 'https://laplandactivities.fi' },
          publisher: { '@type': 'Organization', name: 'LaPeso Oy', url: 'https://laplandactivities.fi' },
        })}</script>
      </Helmet>

      <main className="pt-16 pb-20 bg-deep-night min-h-screen">
        <PageBreadcrumb />
        <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:max-w-screen-2xl xl:px-8">
          <p className="text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase mb-3 text-center lg:text-left">{p.eyebrow}</p>
          <h1 className="font-heading text-5xl sm:text-6xl text-snow tracking-wide mb-5 text-center lg:text-left text-balance">{p.h1}</h1>
          <p className="mb-10 max-w-[68ch] text-lg leading-relaxed text-snow/85 text-pretty">{p.lead}</p>

          {/* Jokainen kysymys omana korttinaan (Vesa 4.10.2026: listat ja tekstit kortteihin, ei suoraan pohjalle).
              Ensimmäisen vastauksen perässä oikea, avattu faktapaneeli: lukija näkee, miltä tarkistettu kortti näyttää. */}
          <div className="lg:columns-2 lg:gap-6 lg:[&_section]:break-inside-avoid">
          {p.sections.map((s, i) => (
            <div key={s.q}>
              <section className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
                <h2 className="font-heading text-3xl text-snow tracking-wide mb-3 text-balance max-lg:text-center">{s.q}</h2>
                <p className="text-snow text-lg font-semibold leading-relaxed mb-3 text-balance">{s.a}</p>
                {s.body.map((b) => (
                  <p key={b} className="text-snow/80 text-base leading-relaxed mb-3 last:mb-0 text-pretty">{b}</p>
                ))}
              </section>
              {i === 0 && esimerkki && (
                <div className="mb-6 rounded-2xl border border-white/15 bg-deep-night p-5 sm:p-7 lg:break-inside-avoid">
                  <p className="text-snow font-semibold text-lg leading-snug text-balance">{esimerkki.title}</p>
                  <p className="text-snow/75 text-base mb-4">{esimerkki.destName}</p>
                  <TrustFacts activityId={esimerkki.id} avoinna menetelmaLinkki={false} />
                </div>
              )}
            </div>
          ))}
          </div>

          {/* Tarkistetut retket: data, ei teksti. Linkki kohdesivulle, jossa kortti on. */}
          <section className="mb-6 mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7 lg:mt-6">
            <h2 className="font-heading text-3xl text-snow tracking-wide mb-2 text-balance max-lg:text-center">{p.checkedH2}</h2>
            <p className="text-snow/80 text-base leading-relaxed mb-4 text-pretty">{p.checkedLead}</p>
            <ul className="divide-y divide-white/10 lg:columns-2 lg:gap-12 lg:[&>li]:break-inside-avoid">
              {checked.map((c) => (
                <li key={c.id} className="py-3">
                  <Link
                    to={to(`/destinations/${c.destSlug}`)}
                    className="lv-tap group inline-flex items-start gap-2 text-snow font-semibold text-base hover:text-vibe-pink"
                    data-umami-event="method_checked_tour"
                    data-umami-event-activity={c.id}
                  >
                    <span className="text-balance">{c.title}</span>
                    <ArrowRight className="w-4 h-4 mt-1 shrink-0 text-vibe-pink" aria-hidden="true" />
                  </Link>
                  <p className="text-snow/75 text-base leading-snug">{c.destName}</p>
                  <p className="text-snow/75 text-base leading-snug">{t.operator}: {c.operator}</p>
                  <p className="text-snow/75 text-base leading-snug">{c.date}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12 rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-7">
            <h2 className="font-heading text-3xl text-snow tracking-wide mb-3 text-balance max-lg:text-center">{p.correctionH2}</h2>
            <p className="text-snow text-lg font-semibold leading-relaxed mb-3 text-balance">{p.correctionA}</p>
            <p className="text-snow/80 text-base leading-relaxed mb-3 text-pretty">
              {p.correctionPre}
              <a href="mailto:info@laplandvibes.com" className="text-vibe-pink underline underline-offset-2 hover:no-underline" data-umami-event="method_correction_email">info@laplandvibes.com</a>
              {p.correctionPost}
            </p>
            <p className="text-snow/80 text-base leading-relaxed mb-5 text-pretty">{p.correctionForm}</p>
            <div className="max-lg:text-center"><a
              href="mailto:info@laplandvibes.com"
              className="lv-tap inline-flex items-center gap-2 rounded-full bg-[#DB2777] hover:bg-[#BE185D] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
              data-umami-event="method_correction_email"
              data-umami-event-surface="button"
            >
              <Mail className="w-4 h-4" aria-hidden="true" /> info@laplandvibes.com
            </a></div>
          </section>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 max-lg:justify-center">
            <Link to={to('/about')} className="lv-tap text-vibe-pink hover:underline font-semibold">{COPY[lang].nav.about}</Link>
            <Link to={to('/')} className="lv-tap text-vibe-pink hover:underline font-semibold">{p.backHome}</Link>
          </div>
        </div>
      </main>
    </>
  );
}
