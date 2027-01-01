import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { topicRailFor } from '../data/topicRails';
import { useLang, useLocalePath } from '../i18n/useLang';
import { trackAffiliateClick, trackPartnerClick } from '../lib/analytics';
import { respImg } from '../lib/respImg';
import { COPY } from '../locales/copy';
import AdUnit from '../shared/ads/AdUnit';
import ProductRail from '../shared/ads/ProductRail';
import bearKuusamoAd from '../shared/ads/advertisers/bearkuusamo';
import TuiskuMainos from './HahmoMainos';

/** Kategoriasivun mainokset omilla paikoillaan. Sama osa on kaupan sivulla (LajiKauppa) ja muiden kielten sivulla (CategoryPage), joten maksettu paikka ei katoa. */
export function ListanJalkeen({ slug }: { slug?: string }) {
  return (
    <>
      {/* Hahmomainos: huskyretket ja Tuisku heti retkilistan jälkeen. Sivun toinen mainos on Bear Kuusamo oppaan alla. */}
      {slug === 'animals' && (
        <section className="pb-12 sm:pb-16 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto"><TuiskuMainos /></div>
        </section>
      )}
    </>
  );
}

export function OppaanJalkeen({ slug }: { slug?: string }) {
  const lang = useLang();
  const to = useLocalePath();
  const topicRail = topicRailFor(slug || '', lang);
  return (
    <>
      {/* PAID PARTNER (Bear Kuusamo) — flat-fee placement, NOT a commission link.
          Wildlife/bear watching, so it runs on the animals category only; the same
          slug gate keeps it off every other category page. Shows on EVERY locale
          (Vesa 2026-07-30: a paid partner ad is visible on all 12 languages; the
          spec carries full translations), and partner clicks fire the distinct
          `partner_click` GA4 event, never affiliate_click.
          🔴 CONTRAST RULE (Vesa 2026-07-25): a paid ad must STAND OUT, not blend in.
          This page is deep-night, so the unit uses the `light` variant = a solid
          white card, which reads as a distinct paid object against the dark page
          (the `dark` variant is a 3% translucent glass card and disappears here).
          Do NOT "match" the ad to the page surface. */}
      {/* Maksettu kumppanimainos näkyy KAIKILLA 12 kielellä (Vesa 2026-07-30):
          speksi kantaa täydet käännökset, kieliportti poistettu. */}
      {slug === 'animals' && (
        <section className="pt-10 sm:pt-14 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto">
            <AdUnit
              spec={bearKuusamoAd}
              sid="animals_category_top"
              lang={lang}
              variant="light"
              imageSrc="/images/activities/bear-kuusamo/bear-hero.webp"
              articleHref={to('/bear-kuusamo/')}
              onArticleClick={(_k, adSid) => trackPartnerClick(`article:${adSid}`)}
              onCtaClick={(_specKey, adSid) => trackPartnerClick(adSid)}
            />
          </div>
        </section>
      )}

      {/* MAINOKSET SIVUN AIHEESTA KÄSIN (lv_permanent_rules §20, Vesa 14.9. + 19.9.2026).
          Otsikko on lukijan tilanne tällä sivulla, ei tuotteen kuvaus; kuvat ovat
          kumppanin omia tuotekuvia syötteestä; logo ja brändiväri tulevat mitatusta
          partnerBrand-taulusta. Onnipyörä poistettu 19.9.: syötteessä on vain lasten-
          pyöriä ja Jopoja, mutta mainos lupasi sähkömaastopyöriä ja fatbikeja, ja
          Vesa: "aivan helvetin ruma ja yrityksen logot ja mitkään ei näy". Bear Kuusamo
          (maksettu paikka) pysyy animals-sivulla, nyt ruudukon JÄLKEEN. */}
      {topicRail && (
        <section className="pt-10 sm:pt-14 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto">
            <ProductRail
              partner={topicRail.partner}
              snapshot={topicRail.snapshot}
              lang={lang}
              sid={topicRail.sid}
              variant="light"
              onCtaClick={(specKey, adSid, url) => trackAffiliateClick(specKey, `ad_unit:${adSid}`, url)}
            />
          </div>
        </section>
      )}

      {/* Featured partner — surfaced on the wildlife (animals) listing only.
          Direct partner deal, normal-follow internal link to the /bear-kuusamo guide. */}
      {slug === 'animals' && (() => {
        const bk = COPY[lang].bearKuusamo;
        return (
          <section className="py-6 sm:py-10 px-4 sm:px-6 xl:px-8 bg-deep-night">
            <div className="max-w-7xl mx-auto">
              <Link
                to={to('/bear-kuusamo')}
                className="group grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_1.1fr] rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] hover:border-vibe-pink/40 transition-colors"
              >
                <div className="relative min-h-[200px] md:min-h-[240px]">
                  {/* 17.10.2026: kumppanin toinen oma kuva (karhu männyssä). Yläreunan mainospaikka
                      näyttää jo emon ja pennut, eikä sama kuva toistu sivulla kahdesti. */}
                  <img
                    src="/images/activities/bear-kuusamo/bear-tree.webp"
                    {...respImg('/images/activities/bear-kuusamo/bear-tree.webp', 'half')}
                    alt={bk.imageAlts.tree}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="800"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: 'center 50%' }}
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <span className="inline-flex self-start items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-snow/70 mb-3">
                    <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: '#007E2E' }} aria-hidden="true" />
                    {bk.card.eyebrow}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl text-snow tracking-wide mb-2">{bk.card.title}</h3>
                  <p className="text-snow/70 text-sm leading-relaxed">{bk.card.blurb}</p>
                  <span className="inline-flex self-start items-center gap-1.5 text-vibe-pink text-sm font-semibold mt-4 group-hover:gap-2.5 transition-all">
                    {bk.card.cta}
                    <ArrowLeft className="w-4 h-4 rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        );
      })()}
    </>
  );
}
