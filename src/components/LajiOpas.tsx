import { Link } from 'react-router-dom';
import type { CategoryGuide } from '../data/guideI18n';
import { HINTAKYSYMYS, LAJI_OPAS, LUETTU, type LajiKortti } from '../data/lajiOpas';
import { KAUPPA_RETKET } from '../data/kauppa';
import { focalFor } from '../data/images';
import { useHtmlLang, useLocalePath } from '../i18n/useLang';
import { KUMPPANILINKKI } from '../i18n/kumppanilinkki';
import { useLang } from '../i18n/useLang';
import { respImg } from '../lib/respImg';
import { EI_VALINTOJA, kirjoitaValinnat, suodata, tuoteKortti } from '../lib/kauppa';
import { retkenHinta } from '../lib/useKauppa';
import { euroa } from '../shared/tanaan/muotoilut';
import { kestoTeksti } from './kauppa/apu';
import AffiliateCTA from './AffiliateCTA';
import PhotoCredit from './PhotoCredit';
import VarusteMainos from './VarusteMainos';
import { Kysymykset, OsionOtsikko } from './osat/osat';
import { sidoLuvut } from './osat/apu';
import { trackAffiliateClick } from '../lib/analytics';
import './lajiopas.css';

const OTSIKOT = { kesto: 'Kesto', hinta: 'Hinta alkaen', lapset: 'Lapset', vaaditaan: 'Vaaditaan', kausi: 'Kausi' };
const KAUPAN_KORTIT = KAUPPA_RETKET.map((r) => tuoteKortti(r, null, 0));

/** Pienin ja suurin kesto, halvin hinta ja pisin kausi kortin retkistä. */
function tiedot(k: LajiKortti, locale: string) {
  const r = KAUPPA_RETKET.filter((x) => k.ids.includes(x.id));
  const min = Math.min(...r.flatMap((x) => x.kesto?.[0] ?? []));
  const max = Math.max(...r.flatMap((x) => x.kesto?.[1] ?? []));
  const hinnat = k.ids.flatMap((id) => retkenHinta(id)?.euroa ?? []);
  const kk = r.flatMap((x) => (x.kk ? [x.kk] : []));
  const nimi = (m: number) => new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2026, m - 1, 15));
  // Kausi alkaa syksyllä, joten marraskuu on ennen joulukuuta ja huhtikuu maaliskuun jälkeen.
  const alku = kk.length > 0 ? Math.min(...kk.map(([a]) => a)) : null;
  const loppu = kk.length > 0 ? Math.max(...kk.map(([, b]) => b)) : null;
  return {
    kesto: k.kesto ?? (Number.isFinite(min) ? kestoTeksti([min, max], locale) : null),
    hinta: hinnat.length > 0 ? euroa(Math.min(...hinnat), locale) : null,
    kausi: alku !== null && loppu !== null ? `${nimi(alku)}–${nimi(loppu)}` : null,
  };
}

/**
 * Kategoriasivun apu valintaan: kortti lajia kohden, samat tiedot samassa järjestyksessä ja nappi kyseisiin retkiin. Sen alla
 * pakkauslista ja yksi varustemainos, ja lopuksi kysymykset, joilla sivulle tullaan hausta. Korvaa neljä tekstikappaletta
 * (Vesa 1.1.2027). Tällä hetkellä vain seikkailu suomeksi: muut kategoriat ja kielet vasta, kun Hero on kuitannut mallin.
 */
export default function LajiOpas({ slug, guide, valitse, maara }: { slug: string; guide: CategoryGuide; /** Rajaa sivun listan yläosan valinnalla. */ valitse: (avain: string) => void; /** Montako korttia valinnan takana on. */ maara: (avain: string) => number }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const kortit = LAJI_OPAS[slug] ?? [];
  const halvin = (HINTAKYSYMYS[slug] ?? []).flatMap((id) => retkenHinta(id)?.euroa ?? []);
  return (
    <>
      <section className="ev-osio lo">
        <div className="ev-sisus">
          <OsionOtsikko otsikko={guide.coversTitle} johdanto={guide.covers} />
          <ul className="lo-kortit">
            {kortit.map((k) => {
              const t = guide.kortit?.[k.avain];
              if (!t) return null;
              const { kesto, hinta, kausi } = tiedot(k, locale);
              const rivit = ([['kesto', kesto], ['hinta', hinta], ['lapset', t.lapset], ['vaaditaan', t.vaaditaan], ['kausi', kausi]] as const).filter(([, v]) => v);
              const valinnat = k.kohde.tyyppi === 'kauppa' ? { ...EI_VALINTOJA, ...k.kohde.valinnat } : null;
              const n = valinnat ? suodata(KAUPAN_KORTIT, valinnat).length : k.kohde.tyyppi === 'sivu' ? maara(k.kohde.valinta) : 1;
              const teksti = t.nappi.replace('{n}', String(n));
              const sid = `cat_${slug}_valinta_${k.avain}`;
              return (
                <li key={k.avain}>
                  <img src={k.kuva} {...respImg(k.kuva, 'card')} alt="" width={600} height={400} loading="lazy" decoding="async" style={{ objectPosition: focalFor(k.kuva) }} />
                  <PhotoCredit src={k.kuva} />
                  <div>
                    <h3>{t.nimi}</h3>
                    <p>{t.lause}</p>
                    <dl>{rivit.map(([a, v]) => <div key={a}><dt>{OTSIKOT[a]}</dt><dd>{sidoLuvut(v!)}</dd></div>)}</dl>
                    {k.kohde.tyyppi === 'kauppa' && valinnat ? <Link to={`${to('/tours')}/?${kirjoitaValinnat(valinnat)}`} className="lvy-nappi" data-umami-event={sid}>{teksti}</Link>
                      : k.kohde.tyyppi === 'sivu' ? <button type="button" className="lvy-nappi" data-umami-event={sid} onClick={() => valitse((k.kohde as { valinta: string }).valinta)}>{teksti}</button>
                      : k.kohde.tyyppi === 'varaus' ? <><small>{KUMPPANILINKKI[lang]}</small><AffiliateCTA partner="activities" sid={sid} destination={`-t${k.kohde.id}`} className="lvy-nappi">{teksti}</AffiliateCTA></> : null}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="lo-lahde">{guide.whenToGo} Ikärajat ja vaatimukset on luettu järjestäjien sivuilta {new Intl.DateTimeFormat(locale).format(new Date(`${LUETTU}T12:00:00Z`))}. Yrityksillä on eroja, joten tarkista ne ennen varausta.</p>
        </div>
      </section>

      <section className="ev-osio lo">
        <div className="ev-sisus">
          <OsionOtsikko otsikko={guide.chooseTitle} johdanto={guide.choosing} />
          <div className="lo-varusteet">
          <div className="lo-lista">
            <img src="/images/retket/husky-ajaja-oranssi.webp" {...respImg('/images/retket/husky-ajaja-oranssi.webp', 'half')} alt="Kaksi ihmistä haalareissa koiravaljakon kyydissä" width={1280} height={853} loading="lazy" decoding="async" />
            <PhotoCredit src="/images/retket/husky-ajaja-oranssi.webp" />
            <div>
              {([[guide.saatOtsikko, guide.saat], [guide.otatOtsikko, guide.otat]] as const).map(([h, l], i) => h && l && (
                <div key={h} className={i === 0 ? 'lo-saat' : 'lo-otat'}><h3>{h}</h3><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></div>
              ))}
            </div>
          </div>
          <VarusteMainos tiivis sid={`category_${slug}_gear`} onCtaClick={(k, s, url) => trackAffiliateClick(k, `ad_unit:${s}`, url)} />
          </div>
        </div>
      </section>

      {guide.kysymykset && (
        <section className="ev-osio lo">
          <div className="ev-sisus">
            <OsionOtsikko otsikko="Kysyttyä moottorikelkkasafareista" />
            <Kysymykset items={Object.values(guide.kysymykset).filter((k) => !k.a.includes('{hinta}') || halvin.length > 0).map((k) => ({ q: k.q, a: <p>{sidoLuvut(k.a.replace('{hinta}', halvin.length > 0 ? euroa(Math.min(...halvin), locale) : ''))}</p> }))} />
          </div>
        </section>
      )}
    </>
  );
}
