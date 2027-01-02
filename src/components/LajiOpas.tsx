import type { CategoryGuide } from '../data/guideI18n';
import { LAJI_RYHMAT, lajinRetket, type LajiRyhma } from '../data/lajiKauppa';
import { KAUPPA_RETKET } from '../data/kauppa';
import { useHtmlLang } from '../i18n/useLang';
import { trackAffiliateClick } from '../lib/analytics';
import { kaudella } from '../lib/kauppa';
import { rajattuKuva } from '../lib/rajattuKuva';
import { respImg } from '../lib/respImg';
import { retkenHinta } from '../lib/useKauppa';
import { euroa } from '../shared/tanaan/muotoilut';
import Varauskortti, { type VarauskortinHinta } from '../shared/varauskortti/Varauskortti';
import { kestoTeksti, maaraTeksti } from './kauppa/apu';
import PhotoCredit from './PhotoCredit';
import Mainos from '../shared/mainos/Mainos';
import { scandinavianOutdoor } from '../shared/mainos/kumppanit/scandinavianOutdoor';
import { Kysymykset, OsionOtsikko } from './osat/osat';
import { sidoLuvut } from './osat/apu';
import './lajiopas.css';

/** Ikärajat ja vaatimukset luettiin järjestäjien sivuilta (Shared/aktiviteettikauppa-20261225/lahteet-i). */
const LUETTU = '2027-01-01';

/** Ryhmän lyhin ja pisin kesto, halvin hinta ja kausi, jos se ei ole nyt käynnissä. Päivien mittaiset vaellukset eivät kerro lajin kestosta. */
function tiedot(g: LajiRyhma, locale: string, kuu: number) {
  const r = KAUPPA_RETKET.filter((x) => g.mukana?.(x));
  const kestot = r.flatMap((x) => x.kestot?.map((k) => k.min) ?? x.kesto ?? []).filter((m) => m < 1440);
  const hinnat = r.flatMap((x) => (x.kestot?.map((k) => k.id) ?? [x.id]).flatMap((id) => retkenHinta(id)?.euroa ?? []));
  const kk = r.flatMap((x) => (x.kk ? [x.kk] : []));
  const nimi = (m: number) => new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2026, m - 1, 15));
  return {
    kesto: kestot.length > 0 ? kestoTeksti([Math.min(...kestot), Math.max(...kestot)], locale) : null,
    hinta: hinnat.length > 0 ? euroa(Math.min(...hinnat), locale) : null,
    kausi: kk.length === r.length && !kk.some((k) => kaudella(k, kuu)) ? `Kausi ${nimi(Math.min(...kk.map(([a]) => a)))}–${nimi(Math.max(...kk.map(([, b]) => b)))}` : undefined,
  };
}

/**
 * Kategoriasivun apu valintaan: kaupan kortti lajia kohden, hinta ja kesto isoina ja alla kenelle se sopii ja mitä vaaditaan (Hero
 * 1.1.2027 viisirivisistä taulukoista: "Vesa on tänään hylännyt sellaiset kolme kertaa"). Nappi rajaa saman sivun listan. Sen alla mitä
 * järjestäjältä saa ja mitä tuodaan itse, ja lopuksi kysymykset, joilla sivulle tullaan hausta.
 */
/** Ennen mainoksen sisällä olleet kolme vaatetta. Opas kertoo nyt itse, mitä otetaan mukaan, ja mainos on sen alla omana korttinaan. */
const OTA_ENSIN = ['Merinovillainen paita ja alushousut', 'Villasukat, sillä kaikki yritykset eivät anna niitä', 'Villalapaset varapariksi'] as const;
export default function LajiOpas({ slug, guide, valitse, maara }: {
  slug: string; guide: CategoryGuide;
  /** Rajaa sivun listan ja vie siihen. */
  valitse: (avain: string) => void;
  /** Montako retkeä valinnan takana on. */
  maara: (avain: string) => number;
}) {
  const locale = useHtmlLang();
  const kuu = new Date().getMonth() + 1;
  const halvin = lajinRetket(slug).filter((r) => r.lajit[0] === 'snowmobile').flatMap((r) => (r.kestot?.map((k) => k.id) ?? [r.id]).flatMap((id) => retkenHinta(id)?.euroa ?? []));
  return (
    <>
      <section className="ev-osio lo">
        <div className="ev-sisus">
          <OsionOtsikko otsikko={guide.coversTitle} johdanto={guide.covers} />
          <div className="lo-kortit">
            {(LAJI_RYHMAT[slug] ?? []).map((g) => {
              const t = guide.kortit?.[g.avain];
              if (!t) return null;
              const { kesto, hinta, kausi } = tiedot(g, locale, kuu);
              const hinnat: VarauskortinHinta[] = [...(hinta ? [{ ennen: 'alkaen', arvo: hinta, alla: 'henkilö' }] : []), ...(kesto ? [{ arvo: kesto, alla: 'kesto' }] : [])];
              return (
                <div key={g.avain} className="vk-solu">
                  <Varauskortti
                    className="lo-kortti" merkki={kausi} nimi={t.nimi} kuka={t.lause} hinnat={hinnat}
                    kuva={rajattuKuva(g.kuva, g, 480)}
                    kuvanPaalla={<PhotoCredit src={g.kuva} />}
                    tiedot={[...(t.lapset ? [{ ikoni: 'ika' as const, arvo: t.lapset }] : []), ...(t.vaaditaan ? [{ ikoni: 'vaatimus' as const, arvo: t.vaaditaan }] : [])]}
                    nappi={<button type="button" className="vk-nappi" data-umami-event={`cat_${slug}_valinta_${g.avain}`} onClick={() => valitse(g.avain)}>{t.nappi.replace('{x}', maaraTeksti(t.retkia, maara(g.avain), locale))}</button>}
                  />
                </div>
              );
            })}
          </div>
          <p className="lo-lahde">Ikärajat ja vaatimukset on luettu järjestäjien sivuilta {new Intl.DateTimeFormat(locale).format(new Date(`${LUETTU}T12:00:00Z`))}. Yrityksillä on eroja, joten tarkista ne ennen varausta.</p>
        </div>
      </section>

      <section className="ev-osio lo">
        <div className="ev-sisus">
          <OsionOtsikko otsikko={guide.chooseTitle} johdanto={guide.choosing} />
          <div className="lo-varusteet">
            <div className="lo-lista">
              <img src="/images/retket/husky-ajaja-oranssi.webp" {...respImg('/images/retket/husky-ajaja-oranssi.webp', 'half')} alt="Kaksi ihmistä haalareissa koiravaljakon kyydissä" width={1280} height={853} loading="lazy" decoding="async" />
              <PhotoCredit src="/images/retket/husky-ajaja-oranssi.webp" />
              <div><h3>{guide.saatOtsikko}</h3><ul>{guide.saat?.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
            <div className="lo-oikea">
              <div className="lo-lista lo-lista--ota">
                <div><h3>{guide.otatOtsikko}</h3><ul>{[...OTA_ENSIN, ...(guide.otat ?? [])].map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <Mainos koko="kortti" taso="h3" lang="fi" {...scandinavianOutdoor(`category_${slug}_gear`, 'fi')} klikki={(k, s, url) => trackAffiliateClick(k, `ad_unit:${s}`, url)} />
            </div>
          </div>
        </div>
      </section>

      {guide.kysymykset && (
        <section className="ev-osio lo">
          <div className="ev-sisus">
            <OsionOtsikko otsikko="Kysyttyä kelkkasafareista" />
            <Kysymykset items={Object.values(guide.kysymykset).filter((k) => !k.a.includes('{hinta}') || halvin.length > 0).map((k) => ({ q: k.q, a: <p>{sidoLuvut(k.a.replace('{hinta}', halvin.length > 0 ? euroa(Math.min(...halvin), locale) : ''))}</p> }))} />
          </div>
        </section>
      )}
    </>
  );
}
