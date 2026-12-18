import { useEffect, useState, type ReactNode } from 'react';
import { Users, BedDouble } from 'lucide-react';
import AffiliateCTA from './AffiliateCTA';
import Kuvalaatta, { LAATTA } from './Kuvalaatta';
import { useLang, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { sido } from '../shared/ruutu';
import { KUMPPANILINKKI } from '../i18n/kumppanilinkki';

const PIENI = 'mt-2 text-center text-[14px] leading-snug text-[#475569]';

/**
 * BookingCTA — "Tours picked? Next, a bed and a car".
 *
 * 1.12.2026 (Vesa: "Toteuta kaikki"): the band was three cards of text and a button each
 * (activities, lodging, car). The nightly sales-surface gate (scripts/audit_myyntipinnat.mjs)
 * failed it every night from 11.11.2026: no product, no picture, no price. The activities card
 * also repeated what the page above already sells (the home page puts this band right after the
 * bookable tours, 13.11.2026), so it is gone, and the two remaining cards show what the reader
 * actually books next:
 *   - Lodging: three hand-picked Lomarengas cabins in the three biggest activity hubs (Rovaniemi,
 *     Levi, Saariselkä). The facts on each card are read live from the Worker's `/_cabins?ids=`
 *     parse of the Lomarengas feed, never typed here; a cabin the feed no longer carries does not
 *     render and with fewer than two the row disappears. The ids are also checked nightly by
 *     scripts/audit_cabins_live.mjs in lv-ops: change both. Lomarengas' programme term: its NAME
 *     must be visible at the placement (the line under the row).
 *   - Car: the three car types a Lapland trip actually needs, each its own measurable click, and
 *     the four airports as pickup links (CLAUDE.md "Mainos rakennetaan sivun aiheesta käsin").
 * 18.12.2026 (Vesa: "tänne pitää laittaa autojen kuvat myös ja vähän parantaa yleistä ilmettä ammattimaisemmaksi"): real winter
 * photographs of the three car types instead of line icons, and the two panels are the same: three photo tiles, one pink button.
 * 🔴 The cars are photographs (Pexels, data/photoCredits.ts), never generated: a generated car grows plates and badges (carrental
 * 14.9.2026). The tile names the class, not the model in the picture.
 * The car-type links open the same DiscoverCars airport page; the type is the reader's reason,
 * the filter is on DiscoverCars' side. Car titles are skiresorts MapContextAd's native-read ones.
 */

type CarKey = 'suv' | 'wagon' | 'small';
type Iata = 'RVN' | 'KTT' | 'IVL' | 'KEM';

const CABIN_IDS: readonly string[] = [
  '17439', // Villa Kesäranta, Rovaniemi — 5★, 95 m², 4 bedrooms
  '17156', // Naava, Levi — 5★, 160 m², 3 bedrooms
  '16388', // Waskooli Saaga, Saariselkä — 5★, 190 m², 4 bedrooms
];

const CAR_PHOTO: Record<CarKey, string> = { suv: '/images/cars/winter-suv.webp', wagon: '/images/cars/winter-estate.webp', small: '/images/cars/winter-small.webp' };
const AIRPORTS: readonly Iata[] = ['RVN', 'KTT', 'IVL', 'KEM'];

type TripCopy = {
  heading: string;
  blurb: string;
  cabinsFrom: (date: string) => string;
  sleeps: string;
  bedrooms: string;
  pickup: string;
  car: Record<CarKey, { title: string; desc: string }>;
  airport: Record<Iata, string>;
};

const LATIN_AIRPORTS: Record<Iata, string> = { RVN: 'Rovaniemi', KTT: 'Kittilä', IVL: 'Ivalo', KEM: 'Kemi' };

const TRIP: Record<Lang, TripCopy> = {
  fi: {
    heading: 'Retket valittu? Seuraavaksi majoitus ja auto',
    blurb: 'Retkien lisäksi tarvitset Lapissa kaksi asiaa: paikan, jossa nukut, ja kulkuneuvon safarin lähtöpaikalle.',
    cabinsFrom: (d) => `Mökit Lomarenkaalta, tiedot päivitetty ${d}`,
    sleeps: 'nukkuu', bedrooms: 'makuuhuonetta', pickup: 'Auton nouto lentokentältä',
    car: {
      suv: { title: 'Neliveto / SUV', desc: 'Tunturitiet ja safarien lähtöpaikat kylän ulkopuolella' },
      wagon: { title: 'Farmari', desc: 'Talvivaatteet, sukset ja matkalaukut mahtuvat kyytiin' },
      small: { title: 'Pieni auto', desc: 'Kentältä majoitukseen ja kylällä liikkumiseen' },
    },
    airport: LATIN_AIRPORTS,
  },
  en: {
    heading: 'Picked your tours? Next, a bed and a car',
    blurb: 'Alongside the tours, you’ll need two things in Lapland: somewhere to sleep and a way to get to the safari meeting point.',
    cabinsFrom: (d) => `Cabins from Lomarengas, details updated ${d}`,
    sleeps: 'sleeps', bedrooms: 'bedrooms', pickup: 'Pick up your car at the airport',
    car: {
      suv: { title: '4×4 / SUV', desc: 'Fell roads and safari meeting points outside the village' },
      wagon: { title: 'Estate', desc: 'Winter gear, skis and suitcases all fit in' },
      small: { title: 'Small car', desc: 'Airport to your stay and around the village' },
    },
    airport: LATIN_AIRPORTS,
  },
  sv: {
    heading: 'Klart med turerna? Dags för boende och bil',
    blurb: 'Förutom turerna behöver du två saker på din Lapplandsresa: någonstans att sova och ett sätt att ta dig till safarins samlingsplats.',
    cabinsFrom: (d) => `Stugor från Lomarengas, uppgifter uppdaterade ${d}`,
    sleeps: 'sover', bedrooms: 'sovrum', pickup: 'Hämta bilen på flygplatsen',
    car: {
      suv: { title: 'Fyrhjulsdrift / SUV', desc: 'Fjällvägar och safariernas samlingsplatser utanför byn' },
      wagon: { title: 'Kombi', desc: 'Vinterkläder, skidor och resväskor får plats' },
      small: { title: 'Liten bil', desc: 'Från flygplatsen till boendet och runt i byn' },
    },
    airport: LATIN_AIRPORTS,
  },
  de: {
    heading: 'Touren ausgewählt? Jetzt noch Unterkunft und Auto',
    blurb: 'Neben den Touren brauchen Sie auf Ihrer Lapplandreise noch zwei Dinge: eine Unterkunft und ein Fahrzeug, um zum Treffpunkt der Safari zu kommen.',
    cabinsFrom: (d) => `Hütten von Lomarengas, Angaben aktualisiert am ${d}`,
    sleeps: 'Schlafplätze', bedrooms: 'Schlafzimmer', pickup: 'Auto am Flughafen abholen',
    car: {
      suv: { title: 'Allrad / SUV', desc: 'Fjällstraßen und Safari-Treffpunkte außerhalb des Dorfes' },
      wagon: { title: 'Kombi', desc: 'Winterkleidung, Ski und Koffer passen hinein' },
      small: { title: 'Kleinwagen', desc: 'Vom Flughafen zur Unterkunft und im Dorf' },
    },
    airport: LATIN_AIRPORTS,
  },
  nl: {
    heading: 'Tochten gekozen? Nu nog een bed en een auto',
    blurb: 'Naast de tochten heeft u voor uw reis naar Lapland nog twee dingen nodig: een plek om te slapen en vervoer naar het vertrekpunt van de safari.',
    cabinsFrom: (d) => `Hutten van Lomarengas, gegevens bijgewerkt op ${d}`,
    sleeps: 'slaapt', bedrooms: 'slaapkamers', pickup: 'Auto ophalen op de luchthaven',
    car: {
      suv: { title: '4×4 / SUV', desc: 'Fjällwegen en vertrekpunten van safari’s buiten het dorp' },
      wagon: { title: 'Stationwagen', desc: 'Winterkleding, ski’s en koffers passen erin' },
      small: { title: 'Kleine auto', desc: 'Van de luchthaven naar uw verblijf en door het dorp' },
    },
    airport: LATIN_AIRPORTS,
  },
  fr: {
    heading: 'Excursions choisies ? Place à l’hébergement et à la voiture',
    blurb: 'En plus des excursions, un voyage en Laponie demande deux choses : un endroit où dormir et un moyen de rejoindre le point de départ du safari.',
    cabinsFrom: (d) => `Chalets proposés par Lomarengas, informations mises à jour le ${d}`,
    sleeps: 'couche', bedrooms: 'chambres', pickup: 'Retrait à l’aéroport',
    car: {
      suv: { title: '4×4 / SUV', desc: 'Routes de fjäll et points de départ des safaris hors du village' },
      wagon: { title: 'Break', desc: 'Vêtements d’hiver, skis et valises tiennent dans le coffre' },
      small: { title: 'Petite voiture', desc: 'De l’aéroport à l’hébergement et dans le village' },
    },
    airport: LATIN_AIRPORTS,
  },
  it: {
    heading: 'Escursioni scelte? Ora alloggio e auto',
    blurb: 'Oltre alle escursioni, un viaggio in Lapponia richiede due cose: un posto dove dormire e un modo per raggiungere il punto di ritrovo del safari.',
    cabinsFrom: (d) => `Baite di Lomarengas, dati aggiornati il ${d}`,
    sleeps: 'posti letto', bedrooms: 'camere', pickup: 'Ritiro in aeroporto',
    car: {
      suv: { title: '4×4 / SUV', desc: 'Strade di fjäll e punti di ritrovo dei safari fuori dal villaggio' },
      wagon: { title: 'Station wagon', desc: 'C’è posto per abbigliamento invernale, sci e valigie' },
      small: { title: 'Auto piccola', desc: 'Dall’aeroporto all’alloggio e in paese' },
    },
    airport: LATIN_AIRPORTS,
  },
  es: {
    heading: '¿Excursiones elegidas? Ahora, alojamiento y coche',
    blurb: 'Además de las excursiones, un viaje a Laponia requiere dos cosas: un lugar donde dormir y una forma de llegar al punto de encuentro del safari.',
    cabinsFrom: (d) => `Cabañas de Lomarengas, datos actualizados el ${d}`,
    sleeps: 'duerme', bedrooms: 'dormitorios', pickup: 'Recogida en el aeropuerto',
    car: {
      suv: { title: '4×4 / SUV', desc: 'Carreteras de montaña y puntos de encuentro de safaris fuera del pueblo' },
      wagon: { title: 'Familiar', desc: 'Caben la ropa de invierno, los esquís y las maletas' },
      small: { title: 'Coche pequeño', desc: 'Del aeropuerto al alojamiento y por el pueblo' },
    },
    airport: LATIN_AIRPORTS,
  },
  'pt-BR': {
    heading: 'Passeios escolhidos? Agora, hospedagem e carro',
    blurb: 'Além dos passeios, uma viagem à Lapônia precisa de duas coisas: um lugar para dormir e um jeito de chegar ao ponto de encontro do safári.',
    cabinsFrom: (d) => `Cabanas da Lomarengas, dados atualizados em ${d}`,
    sleeps: 'acomoda', bedrooms: 'quartos', pickup: 'Retirada no aeroporto',
    car: {
      suv: { title: '4×4 / SUV', desc: 'Estradas de montanha e pontos de encontro de safáris fora da vila' },
      wagon: { title: 'Perua', desc: 'Roupas de inverno, esquis e malas cabem no porta-malas' },
      small: { title: 'Carro pequeno', desc: 'Do aeroporto à hospedagem e pela vila' },
    },
    airport: LATIN_AIRPORTS,
  },
  ja: {
    heading: 'ツアーを決めたら、次は宿と車',
    blurb: 'ラップランドの旅には、ツアーのほかにも必要なものが2つあります。泊まる場所と、サファリの集合場所までの移動手段です。',
    cabinsFrom: (d) => `Lomarengasのコテージ（${d}更新）`,
    sleeps: '定員', bedrooms: '寝室', pickup: '空港で受け取り',
    car: {
      suv: { title: '4WD / SUV', desc: '山道や、村の外にあるサファリの集合場所へ' },
      wagon: { title: 'ワゴン', desc: '防寒着、スキー、スーツケースもまとめて積める' },
      small: { title: 'コンパクトカー', desc: '空港から宿へ、村の中の移動に' },
    },
    airport: { RVN: 'ロヴァニエミ', KTT: 'キッティラ', IVL: 'イヴァロ', KEM: 'ケミ' },
  },
  ko: {
    heading: '투어를 골랐다면, 이제 숙소와 차량',
    blurb: '라플란드 여행에는 투어 말고도 두 가지가 필요합니다. 묵을 곳, 그리고 사파리 집합 장소까지 갈 교통편입니다.',
    cabinsFrom: (d) => `Lomarengas 제공 오두막, 정보는 ${d} 기준`,
    sleeps: '숙박', bedrooms: '침실', pickup: '공항에서 차량 인수',
    car: {
      suv: { title: '4륜 / SUV', desc: '산길, 마을 밖 사파리 집합 장소까지' },
      wagon: { title: '왜건', desc: '겨울옷, 스키, 여행 가방까지 실을 수 있음' },
      small: { title: '소형차', desc: '공항에서 숙소로, 마을 안 이동' },
    },
    airport: { RVN: '로바니에미', KTT: '키틸래', IVL: '이발로', KEM: '케미' },
  },
  'zh-CN': {
    heading: '选好行程了？接下来是住宿和租车',
    blurb: '除了行程，拉普兰之旅还需要两样东西：住的地方，以及前往活动集合点的交通方式。',
    cabinsFrom: (d) => `Lomarengas 小屋，信息更新于 ${d}`,
    sleeps: '可住', bedrooms: '间卧室', pickup: '机场取车',
    car: {
      suv: { title: '四驱 / SUV', desc: '山路和村外的活动集合点' },
      wagon: { title: '旅行车', desc: '冬装、滑雪板和行李箱都装得下' },
      small: { title: '小型车', desc: '机场到住处，村内代步' },
    },
    airport: { RVN: '罗瓦涅米', KTT: '基蒂莱', IVL: '伊瓦洛', KEM: '凯米' },
  },
};

interface Cabin {
  id: string;
  name: string;
  img: string;
  slug: string;
  place: string;
  muni: string;
  p?: number;
  pe?: number;
  br?: number;
}

/** The feed spells names as the owner typed them ("Villa kesäranta"); a proper name gets capitals. */
const properName = (s: string) => s.replace(/(^|[\s-])(\p{Ll})/gu, (_, a: string, b: string) => a + b.toUpperCase());

const feedDate = (iso: string, lang: Lang) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Helsinki' }).format(d);
};

/** Lomarengas has a Finnish and an English site; every other language gets the English page. */
const cabinPage = (slug: string, lang: Lang) =>
  lang === 'fi' ? `https://www.lomarengas.fi/mokit/${slug}` : `https://www.lomarengas.fi/en/cottages/${slug}`;

function useCabins() {
  const [cabins, setCabins] = useState<Cabin[] | null>(null);
  const [updatedAt, setUpdatedAt] = useState('');
  useEffect(() => {
    let live = true;
    fetch(`https://go.laplandvibes.com/_cabins?ids=${CABIN_IDS.join(',')}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { updatedAt?: string; cabins?: Cabin[]; groups?: Record<string, Cabin[]> }) => {
        if (!live) return;
        const all = j.cabins ?? ([] as Cabin[]).concat(...Object.values(j.groups ?? {}));
        const byId = new Map(all.map((x) => [String(x.id), x]));
        setCabins(CABIN_IDS.map((id) => byId.get(id)).filter((x): x is Cabin => Boolean(x)));
        setUpdatedAt(j.updatedAt || '');
      })
      .catch(() => { if (live) setCabins([]); });
    return () => { live = false; };
  }, []);
  return { cabins, updatedAt };
}

interface Props {
  destinationSlug?: string;
  hotelsQuery?: string;
  pickupIata?: string;
  /**
   * Sivutunniste sidiin. Ilman tätä 12 eri sivua (etusivu, molemmat indeksit,
   * 9 kategoriasivua) laukoi identtistä `bookcta_*_lapland`-sidiä eikä
   * analytiikka erottanut niitä toisistaan (auditti 2026-08-03).
   * Oletus = destinationSlug, eli kohdesivut käyttäytyvät kuten ennenkin.
   */
  sidTag?: string;
  /** Optional eyebrow + heading override (rare) */
  eyebrow?: string;
  heading?: string;
  blurb?: string;
}

export default function BookingCTA({
  destinationSlug = 'lapland',
  hotelsQuery = 'Lapland, Finland',
  pickupIata = 'RVN',
  sidTag,
  eyebrow,
  heading,
  blurb,
}: Props) {
  const tag = sidTag ?? destinationSlug;
  const lang = useLang();
  const c = COPY[lang].bookingCta;
  const t = TRIP[lang] ?? TRIP.en;
  const eb = eyebrow ?? c.eyebrow;
  const hd = heading ?? t.heading;
  const bb = blurb ?? t.blurb;
  const { cabins, updatedAt } = useCabins();
  const date = feedDate(updatedAt, lang);
  // Ennen vastausta kolme samankokoista paikkaa, jotta sivu ei hyppää. Alle kahden mökin vastaus jättää rivin pois.
  const showCabins = cabins === null || cabins.length >= 2;
  const rivi = 'grid gap-2.5 sm:gap-3.5';

  return (
    <section className="bg-deep-night px-4 py-7 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 text-center sm:mb-10">
          <p className="mb-2 text-vibe-pink text-xs font-semibold tracking-[0.25em] uppercase max-sm:hidden">{eb}</p>
          <h2
            className="mb-3 font-heading text-3xl leading-tight text-snow sm:text-5xl"
            dangerouslySetInnerHTML={{ __html: hd }}
          />
          <p className="mx-auto max-w-2xl text-left text-base leading-relaxed text-snow/90 text-pretty lg:text-center">{bb}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          <Paneeli otsikko={c.stayNearby} teksti={c.stayNearbyDesc}>
            {showCabins && (
              <ul className={`${rivi} ${cabins === null || cabins.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                {cabins === null ? CABIN_IDS.map((id) => <li key={id} aria-hidden="true" className="h-[94px] rounded-2xl bg-[#E4EDF8] sm:h-[220px]" />) : cabins.map((cab) => {
                  const name = properName(cab.name);
                  return (
                    <li key={cab.id}>
                      <AffiliateCTA partner="lomarengas" sid={`bookcta_cabin_${cab.id}_${tag}`} destination={cabinPage(cab.slug, lang)} className={`${LAATTA} sm:flex-col`}>
                        <Kuvalaatta rivi oma kuva={cab.img} alt={`${name}, ${cab.place}`} nimi={<span translate="no">{name}</span>}>
                          <p className="text-[15px] leading-snug" translate="no">{cab.place}</p>
                          <p className="mt-1 flex flex-wrap gap-x-3.5 text-[15px] leading-snug">
                            {cab.p ? (
                              <span className="inline-flex items-center gap-1.5" aria-label={`${t.sleeps} ${cab.p}${cab.pe ? `+${cab.pe}` : ''}`}>
                                <Users className="h-4 w-4 text-[#002F6C]" aria-hidden="true" /> {cab.p}{cab.pe ? `+${cab.pe}` : ''}
                              </span>
                            ) : null}
                            {cab.br ? (
                              <span className="inline-flex items-center gap-1.5" aria-label={`${cab.br} ${t.bedrooms}`}>
                                <BedDouble className="h-4 w-4 text-[#002F6C]" aria-hidden="true" /> {cab.br}
                              </span>
                            ) : null}
                          </p>
                        </Kuvalaatta>
                      </AffiliateCTA>
                    </li>
                  );
                })}
              </ul>
            )}
            {showCabins && <p className="mb-4 mt-3 min-h-[1.4em] text-[14px] leading-snug">{date && sido(t.cabinsFrom(date)).replace(/(\d\.) (?=\p{Ll})/gu, '$1\u00A0')}</p>}
            <AffiliateCTA partner="hotels" sid={`bookcta_hotels_${tag}`} destination={hotelsQuery} className="lvy-nappi mt-auto w-full">
              {c.compareHotels}
            </AffiliateCTA>
            <p className={PIENI}>{KUMPPANILINKKI[lang]}</p>
          </Paneeli>

          <Paneeli otsikko={c.rentCar} teksti={c.rentCarDesc}>
            <ul className={`${rivi} sm:grid-cols-3`}>
              {(Object.keys(CAR_PHOTO) as CarKey[]).map((k) => (
                <li key={k}>
                  <AffiliateCTA partner="discovercars" sid={`bookcta_cars_${k}_${tag}`} destination={pickupIata} className={`${LAATTA} sm:flex-col`}>
                    <Kuvalaatta rivi kuva={CAR_PHOTO[k]} alt="" nimi={t.car[k].title}>
                      <p className="mt-0.5 text-[15px] leading-snug text-pretty">{t.car[k].desc}</p>
                    </Kuvalaatta>
                  </AffiliateCTA>
                </li>
              ))}
            </ul>
            <p className="mb-3 mt-3 flex flex-wrap items-center gap-x-3 text-[14px] leading-snug">
              <span className="max-sm:basis-full">{t.pickup}</span>
              {AIRPORTS.map((iata) => (
                <AffiliateCTA
                  key={iata}
                  partner="discovercars"
                  sid={`bookcta_cars_${iata.toLowerCase()}_${tag}`}
                  destination={iata}
                  className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:decoration-[#002F6C] sm:min-h-[32px]"
                >
                  {t.airport[iata]}
                </AffiliateCTA>
              ))}
            </p>
            <AffiliateCTA partner="discovercars" sid={`bookcta_cars_${tag}`} destination={pickupIata} className="lvy-nappi mt-auto w-full">
              {c.findBestPrice}
            </AffiliateCTA>
            <p className={PIENI}>{KUMPPANILINKKI[lang]}</p>
          </Paneeli>
        </div>

      </div>
    </section>
  );
}

/** Majoitus ja auto ovat samanlaiset: otsikko, kolme kuvakorttia ja yksi pinkki nappi alareunassa. */
function Paneeli({ otsikko, teksti, children }: { otsikko: string; teksti: string; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-[26px] border-[1.5px] border-[#9DB4D2] bg-white p-3.5 pb-4 text-[#0F172A] shadow-[0_2px_6px_rgb(0_47_108/0.08),0_34px_60px_-34px_rgb(0_47_108/0.55)] sm:p-6">
      <h3 className="px-1 font-heading text-2xl leading-tight sm:px-0 sm:text-[28px]">{otsikko}</h3>
      <p className="mb-4 mt-1.5 text-base leading-relaxed text-pretty max-sm:hidden">{teksti}</p>
      <div className="h-3 sm:hidden" />
      {children}
    </div>
  );
}
