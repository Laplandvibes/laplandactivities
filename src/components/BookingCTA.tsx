import { useEffect, useState } from 'react';
import { buildAffiliateHref } from './AffiliateCTA';
import PhotoCredit from './PhotoCredit';
import Mainos from '../shared/mainos/Mainos';
import { majoitus, majoitusKumppanit, MAJOITUSKUVA } from '../shared/mainos/kumppanit/majoitus';
import { discoverCars } from '../shared/mainos/kumppanit/discoverCars';
import { OsionOtsikko } from './osat/osat';
import { sido, sidoLuvut } from './osat/apu';
import type { KauppaPaikka } from '../data/kauppa';
import { PAIKAN_HAKU, PAIKAN_KENTTA, PAIKAN_MAJOITUKSET, YLEISET, type Hotelli } from '../data/majoitus';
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
 *   - Kaksi korttia verkoston yhteisestä mainoksesta (shared/mainos). Merkintä on kuvan päällä ylimpänä, kuten Sembon ehdot vaativat.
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
  const kumppanit = majoitusKumppanit(lang, valikoima.mokit.length > 0, hotellit.length > 0 || maara === 0);
  const otsikko = p && sijat ? p.otsikko.replace('{minne}', sijat.minne) : t.otsikko;

  const linkki = (osat: Parameters<typeof buildAffiliateHref>[0]) => buildAffiliateHref({ ...osat, lang });
  const kohteet = [
    ...hotellit.map((h) => {
      const sid = `${VANHA_SID[h.avain] ?? `hotels_strip_${h.avain}`}${tag === 'home' ? '' : `_${tag}`}`;
      return {
        teksti: h.nimi, arvo: sidoLuvut(h.syy[lang] ?? h.syy.fi), kuva: { src: h.kuva, w: 640, h: 427 },
        href: linkki({ partner: 'hotels', sid, query: { sembo_hotel: h.sembo[0], sembo_poly: h.sembo[1], ...(h.trip ? { trip_city: h.trip[0], trip_hotel: h.trip[1] } : { ss: h.haku }) } }),
      };
    }),
    ...(mokit === null ? valikoima.mokit.map(() => null) : mokit.map((m) => ({
      teksti: `${nimeksi(m.name)}, ${m.place}`, kuva: { src: m.img, w: 600, h: 400 },
      rajaa: true, arvo: m.p && m.sqm ? sidoLuvut(t.mokki.replace('{n}', String(m.p + (m.pe ?? 0))).replace('{m}', String(m.sqm))) : undefined,
      href: linkki({ partner: 'lomarengas', sid: `bookcta_cabin_${m.id}_${tag}`, destination: mokinSivu(m.slug, lang) }),
    }))),
  ];
  const auto = (sid: string, asema: string) => linkki({ partner: 'discovercars', sid, destination: asema });

  return (
    <section className="ev-osio" id="yopaikka-ja-auto">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={otsikko} johdanto={t.johdanto} />
        <div className="mo-pari mj-kortti">
          <Mainos
            koko="kortti" taso="h3" lang={lang}
            {...majoitus({
              lang, kumppanit, kohteet: kohteet.length > 0 ? kohteet : undefined,
              nappi: {
                teksti: p && sijat ? p.kaikki.replace('{kenen}', sijat.kenen) : t.kaikki, sid: `bookcta_hotels_${tag}`,
                href: linkki({ partner: 'hotels', sid: `bookcta_hotels_${tag}`, destination: paikka && p ? PAIKAN_HAKU[paikka] : hotelsQuery }),
              },
            })}
          />
          <Mainos
            koko="kortti" taso="h3" lang={lang}
            {...discoverCars({
              lang, otsikko: sido(p ? p.auto.replace('{kentta}', p.kentat[kentta]) : t.auto),
              nappi: { teksti: t.autoNappi, sid: `bookcta_cars_${tag}`, href: auto(`bookcta_cars_${tag}`, kentta) },
              asemat: p ? undefined : KENTAT.map((k) => ({ teksti: (KENTAN_NIMI[lang] ?? LATIN)[k], href: auto(`bookcta_cars_${k.toLowerCase()}_${tag}`, k) })),
              asemienAlku: t.kentat,
            })}
          />
        </div>
        <PhotoCredit src={MAJOITUSKUVA.avain} />
        <p className="mj-ehto">{t.ehto}</p>
      </div>
    </section>
  );
}
