import { useEffect, useState } from 'react';
import AffiliateCTA from './AffiliateCTA';
import PhotoCredit from './PhotoCredit';
import Yhteistyossa from './Yhteistyossa';
import { majoitusKumppanit } from '../i18n/yhteistyossa';
import { OsionOtsikko } from './osat/osat';
import { sido, sidoLuvut } from './osat/apu';
import type { KauppaPaikka } from '../data/kauppa';
import { PAIKAN_HAKU, PAIKAN_KENTTA, PAIKAN_MAJOITUKSET, YLEISET, type Hotelli } from '../data/majoitus';
import { respImg } from '../lib/respImg';
import { useLang, type Lang } from '../i18n/useLang';
import { MAJOITUS } from '../locales/majoitus';
import { kauppaCopy } from '../locales/kauppa';
import './majoitus.css';

/**
 * Yöpaikka ja auto: yksi osio, jossa on kolme kuvallista yöpaikkaa ja auto lentoasemalta. Heron malli 1.1.2027
 * (Shared/aktiviteettikauppa-20261225/malli-majoitus-auto-20270101), Vesa samana päivänä: "tarvitsee freshausta, pitäisi olla
 * visuaalisempi, tekstit paremmin". Korvaa myös entisen toisen majoitusosion (HotelsStrip).
 *   - Jokainen kuva on siitä kohteesta, johon linkki vie. Hotelli avautuu omalle sivulleen, mökki omalle sivulleen Lomarenkaalla.
 *   - `paikka` on kaupan haussa valittu paikkakunta: otsikko, yöpaikat, napit ja lentoasema vaihtuvat sen mukaan.
 *   - Kumppanin merkintä on majoituskortissa otsikon vieressä, koska Sembon ehdoissa se on ylimpänä.
 *   - Klikkien tunnisteet ovat samat kuin ennen (bookcta_*, hotels_strip_*), jotta lukuja voi verrata vanhaan.
 *   - Mökin tiedot luetaan Workerin /_cabins-osoitteesta. Mökki, jota syötteessä ei enää ole, jää pois.
 */
type Iata = 'RVN' | 'KTT' | 'IVL' | 'KAO' | 'KEM';
const KENTAT: readonly Exclude<Iata, 'KAO'>[] = ['RVN', 'KTT', 'IVL', 'KEM'];
const KENTAN_NIMI: Partial<Record<Lang, Record<Iata, string>>> = {
  ja: { RVN: 'ロヴァニエミ', KTT: 'キッティラ', IVL: 'イヴァロ', KAO: 'クーサモ', KEM: 'ケミ' },
  ko: { RVN: '로바니에미', KTT: '키틸래', IVL: '이발로', KAO: '쿠사모', KEM: '케미' },
  'zh-CN': { RVN: '罗瓦涅米', KTT: '基蒂莱', IVL: '伊瓦洛', KAO: '库萨莫', KEM: '凯米' },
};
const LATIN: Record<Iata, string> = { RVN: 'Rovaniemi', KTT: 'Kittilä', IVL: 'Ivalo', KAO: 'Kuusamo', KEM: 'Kemi' };
const AUTOKUVA = '/images/cars/winter-suv.webp';

interface Mokki { id: string; name: string; img: string; slug: string; place: string; p?: number; pe?: number; sqm?: number | null }

/** Syötteessä nimi on niin kuin omistaja sen kirjoitti ("Villa kesäranta"). Erisnimi saa isot alkukirjaimet. */
const nimeksi = (s: string) => s.replace(/(^|[\s-])(\p{Ll})/gu, (_, a: string, b: string) => a + b.toUpperCase());
/** Lomarenkaalla on suomen- ja englanninkielinen sivu. Muut kielet saavat englanninkielisen. */
const mokinSivu = (slug: string, lang: Lang) => (lang === 'fi' ? `https://www.lomarengas.fi/mokit/${slug}` : `https://www.lomarengas.fi/en/cottages/${slug}`);

/** null = haetaan. Virhe ja puuttuva mökki jättävät paikan pois. */
function useMokit(ids: readonly string[]): Mokki[] | null {
  const avain = ids.join(',');
  const [tulos, setTulos] = useState<{ avain: string; mokit: Mokki[] } | null>(null);
  useEffect(() => {
    if (!avain) return;
    let elossa = true;
    fetch(`https://go.laplandvibes.com/_cabins?ids=${avain}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { cabins?: Mokki[] }) => {
        if (!elossa) return;
        const kartta = new Map((j.cabins ?? []).map((m) => [String(m.id), m]));
        setTulos({ avain, mokit: avain.split(',').flatMap((id) => kartta.get(id) ?? []) });
      })
      .catch(() => { if (elossa) setTulos({ avain, mokit: [] }); });
    return () => { elossa = false; };
  }, [avain]);
  return !avain ? [] : tulos?.avain === avain ? tulos.mokit : null;
}

/** Entisten korttien tunnisteet säilyvät. Uusi kohde saa oman. */
const VANHA_SID: Record<string, string> = { levin_iglut: 'hotels_strip_glass_igloo', levi_hotel_spa: 'hotels_strip_fell_resort', arctic_treehouse: 'hotels_strip_boutique', kakslauttanen: 'hotels_strip_smoke_sauna' };

interface Props {
  destinationSlug?: string;
  hotelsQuery?: string;
  pickupIata?: string;
  /** Sivutunniste klikkiin. Ilman sitä kaksitoista eri sivua lähetti saman tunnisteen (auditti 3.8.2026). */
  sidTag?: string;
  /** Kaupan haussa valittu paikkakunta. */
  paikka?: KauppaPaikka | null;
}

export default function BookingCTA({ destinationSlug = 'lapland', hotelsQuery = 'Lapland, Finland', pickupIata = 'RVN', sidTag, paikka = null }: Props) {
  const tag = sidTag ?? destinationSlug;
  const lang = useLang();
  const t = MAJOITUS[lang];
  const sijat = paikka && t.paikka ? kauppaCopy(lang)?.sijat[paikka] : undefined;
  const p = sijat ? t.paikka : undefined;
  const valikoima = (paikka && p && PAIKAN_MAJOITUKSET[paikka]) || YLEISET;
  const mokit = useMokit(valikoima.mokit);
  const kentta = (paikka && p ? PAIKAN_KENTTA[paikka] ?? 'RVN' : pickupIata) as Iata;
  const hotellit: readonly Hotelli[] = valikoima.hotellit;
  const maara = hotellit.length + (mokit?.length ?? valikoima.mokit.length);
  const kumppanit = [...(hotellit.length > 0 || maara === 0 ? majoitusKumppanit(lang) : []), ...(valikoima.mokit.length > 0 ? (['lomarengas'] as const) : [])];
  const otsikko = p && sijat ? p.otsikko.replace('{minne}', sijat.minne) : t.otsikko;

  return (
    <section className="ev-osio" id="yopaikka-ja-auto">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={otsikko} johdanto={t.johdanto} />
        <div className="mj">
          <div className="mj-kortti mj-yo">
            <div className="mj-ots">
              <h3>{t.kysymys}</h3>
              <Yhteistyossa kumppanit={kumppanit} malli="otsikko" />
            </div>
            <ul className="mj-paikat" data-maara={maara}>
              {hotellit.map((h) => (
                <li key={h.avain}>
                  <AffiliateCTA
                    partner="hotels" sid={`${VANHA_SID[h.avain] ?? `hotels_strip_${h.avain}`}${tag === 'home' ? '' : `_${tag}`}`}
                    query={{ sembo_hotel: h.sembo[0], sembo_poly: h.sembo[1], ...(h.trip ? { trip_city: h.trip[0], trip_hotel: h.trip[1] } : { ss: h.haku }) }}
                  >
                    <img src={h.kuva} alt={h.nimi} width={640} height={427} loading="lazy" decoding="async" />
                    <PhotoCredit src={h.kuva} />
                    <span>
                      <b translate="no">{h.nimi}</b>
                      <span>{sidoLuvut(h.syy[lang] ?? h.syy.fi)}</span>
                    </span>
                  </AffiliateCTA>
                </li>
              ))}
              {mokit === null ? valikoima.mokit.map((id) => <li key={id} className="mj-tyhja" aria-hidden="true" />) : mokit.map((m) => (
                <li key={m.id}>
                  <AffiliateCTA partner="lomarengas" sid={`bookcta_cabin_${m.id}_${tag}`} destination={mokinSivu(m.slug, lang)}>
                    {/* Lomarenkaan leima on syötteen kuvan alareunassa, ja logo on jo otsikkorivillä: kuvasta näkyy yläosa (Hero 1.1.2027). */}
                    <span className="mj-rajaus"><img src={m.img} alt={nimeksi(m.name)} width={600} height={400} loading="lazy" decoding="async" /></span>
                    <span>
                      <b translate="no">{nimeksi(m.name)}, {m.place}</b>
                      {m.p && m.sqm ? <span>{sidoLuvut(t.mokki.replace('{n}', String(m.p + (m.pe ?? 0))).replace('{m}', String(m.sqm)))}</span> : null}
                    </span>
                  </AffiliateCTA>
                </li>
              ))}
            </ul>
            <AffiliateCTA partner="hotels" sid={`bookcta_hotels_${tag}`} destination={paikka && p ? PAIKAN_HAKU[paikka] : hotelsQuery} className="lvy-nappi mj-nappi">
              {p && sijat ? p.kaikki.replace('{kenen}', sijat.kenen) : t.kaikki}
            </AffiliateCTA>
          </div>

          <div className="mj-kortti mj-auto">
            <img src={AUTOKUVA} {...respImg(AUTOKUVA, 'card')} alt="" width={600} height={400} loading="lazy" decoding="async" />
            <PhotoCredit src={AUTOKUVA} />
            <div>
              <h3>{sido(p ? p.auto.replace('{kentta}', p.kentat[kentta]) : t.auto)}</h3>
              <ul>{t.autoEdut.map((e) => <li key={e}>{e}</li>)}</ul>
              {!p && (
                <p className="mj-kentat">
                  <span>{t.kentat}</span>
                  {KENTAT.map((k) => (
                    <AffiliateCTA key={k} partner="discovercars" sid={`bookcta_cars_${k.toLowerCase()}_${tag}`} destination={k}>{(KENTAN_NIMI[lang] ?? LATIN)[k]}</AffiliateCTA>
                  ))}
                </p>
              )}
              <AffiliateCTA partner="discovercars" sid={`bookcta_cars_${tag}`} destination={kentta} className="lvy-nappi lvy-nappi--sini mj-nappi">{t.autoNappi}</AffiliateCTA>
              <Yhteistyossa kumppanit={['discovercars']} />
            </div>
          </div>
        </div>
        <p className="mj-ehto">{t.ehto}</p>
      </div>
    </section>
  );
}
