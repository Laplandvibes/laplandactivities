import { useLang, useLocalePath } from '../i18n/useLang';
import { trackAffiliateClick, trackPartnerClick } from '../lib/analytics';
import { COPY } from '../locales/copy';
import Mainos from '../shared/mainos/Mainos';
import { bearKuusamo } from '../shared/mainos/kumppanit/bearKuusamo';
import { halti, HALTI_KIELET, type HALTI_AIHEET } from '../shared/mainos/kumppanit/halti';
import { LUE_JUTTU } from '../shared/mainos/sanat';
import TuiskuMainos from './HahmoMainos';

/** Kategoriasivut, joilla on Haltin mainos. Tunnukset ovat samat kuin ennen uutta mallia. */
const HALTI_SIVUT: Partial<Record<string, { sid: string; aihe: keyof typeof HALTI_AIHEET }>> = {
  'northern-lights': { sid: 'northern_lights_category_gear', aihe: 'revontulet' },
  'winter-sports': { sid: 'winter_sports_category_gear', aihe: 'talviurheilu' },
  adventure: { sid: 'adventure_category_gear', aihe: 'seikkailu' },
};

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
  const haltiAihe = HALTI_SIVUT[slug ?? ''];
  return (
    <>
      {/* Bear Kuusamon mainos on vain eläinsivulla, kaikilla 12 kielellä. Klikit kirjautuvat omana partner_click-tapahtumanaan. */}
      {slug === 'animals' && (
        <section className="pt-10 sm:pt-14 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto">
            <Mainos
              koko="levea" lang={lang}
              {...bearKuusamo('animals_category_top', lang, { juttu: { teksti: LUE_JUTTU[lang], href: to('/bear-kuusamo/'), sid: 'article:animals_category_top', oma: true } })}
              klikki={(_avain, sid) => trackPartnerClick(sid)}
            />
          </div>
        </section>
      )}

      {/* Varustemainos sivun aiheesta (lv_permanent_rules §20): otsikko on lukijan tilanne tällä sivulla ja tuotteet sen mukaan.
          Kesäsivulla ei ole mainosta, koska kaupan tuotteet ovat talvella talvivarusteita. */}
      {haltiAihe && HALTI_KIELET.includes(lang) && (
        <section className="pt-10 sm:pt-14 px-4 sm:px-6 xl:px-8 bg-deep-night">
          <div className="max-w-7xl mx-auto">
            <Mainos koko="levea" lang={lang} {...halti(haltiAihe.sid, lang, haltiAihe.aihe)} klikki={(avain, sid, href) => trackAffiliateClick(avain, `ad_unit:${sid}`, href)} />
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
              <Mainos
                koko="rivi" lang={lang} {...bearKuusamo('animals_category_guide', lang)} taso="h3"
                // Kumppanin toinen oma kuva: yläpuolen mainoksessa on jo emo ja pennut (17.10.2026).
                kuva={{ src: '/images/activities/bear-kuusamo/bear-tree-768.webp', w: 768, h: 525, alt: bk.imageAlts.tree }}
                otsikko={bk.card.title} nappi={{ teksti: bk.card.cta, href: to('/bear-kuusamo'), oma: true }}
              />
            </div>
          </section>
        );
      })()}
    </>
  );
}
