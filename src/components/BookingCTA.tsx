import { useEffect, useState } from 'react';
import { Hotel, Car, ArrowRight, Users, BedDouble, Mountain, Luggage, CarFront, Plane } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AffiliateCTA from './AffiliateCTA';
import { useLang, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';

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
 *     the four airports as pickup links (CLAUDE.md "Mainos rakennetaan sivun aiheesta käsin"). No
 *     car photos: a generated car grows plates and badges (carrental 14.9.2026), so icons.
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

const CAR_ICON: Record<CarKey, LucideIcon> = { suv: Mountain, wagon: Luggage, small: CarFront };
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
  const showCabins = !!cabins && cabins.length >= 2;
  const date = feedDate(updatedAt, lang);

  return (
    <section className="relative py-9 sm:py-20 px-4 sm:px-6 aurora-bg overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 shimmer pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-5 sm:mb-10">
          <p className="text-vibe-pink text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-3">
            {eb}
          </p>
          <h2
            className="font-heading text-3xl sm:text-5xl text-snow tracking-wide leading-tight mb-3"
            dangerouslySetInnerHTML={{ __html: hd }}
          />
          <p className="text-snow/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed max-lg:text-left">
            {bb}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
          {/* MAJOITUS — kolme mökkiä + vertailu */}
          <div className="flex flex-col rounded-2xl bg-white/5 border border-arctic-cyan/40 p-5 sm:p-6 backdrop-blur-sm">
            <div className="max-sm:hidden w-11 h-11 rounded-xl bg-arctic-cyan/15 border border-arctic-cyan/30 flex items-center justify-center mb-3">
              <Hotel className="w-5 h-5 text-arctic-cyan" />
            </div>
            <p className="font-heading text-2xl text-snow tracking-wide mb-3 sm:mb-1">{c.stayNearby}</p>
            <p className="max-sm:hidden text-snow/65 text-sm leading-relaxed mb-4">{c.stayNearbyDesc}</p>

            {showCabins && (
              <div className="mb-5">
                {/* Puhelimella sivuttain vieritettävä rivi, jonka oikea reuna häivytetään
                    (gate:asettelu katkaistu-rivi); sm:stä alkaen kortit rinnakkain. */}
                <div className={`relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [mask-image:linear-gradient(to_right,#000_calc(100%_-_44px),transparent_100%)] sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:[mask-image:none] ${cabins!.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                  {cabins!.map((cab) => {
                    const name = properName(cab.name);
                    return (
                      <AffiliateCTA
                        key={cab.id}
                        partner="lomarengas"
                        sid={`bookcta_cabin_${cab.id}_${tag}`}
                        destination={cabinPage(cab.slug, lang)}
                        className="group flex min-w-[62%] snap-start flex-col overflow-hidden rounded-xl border border-white/12 bg-white/5 no-underline transition-colors hover:border-white/35 sm:min-w-0"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-deep-night">
                          <img
                            src={cab.img}
                            alt={`${name}, ${cab.place}`}
                            translate="no"
                            loading="lazy"
                            decoding="async"
                            width={480}
                            height={360}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col px-3 py-2.5">
                          <span className="text-[15px] font-semibold leading-snug text-snow" translate="no">{name}</span>
                          <span className="text-xs text-snow/70" translate="no">{cab.place}</span>
                          <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-snow/80">
                            {cab.p ? (
                              <span className="inline-flex items-center gap-1" aria-label={`${t.sleeps} ${cab.p}${cab.pe ? `+${cab.pe}` : ''}`}>
                                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                                {cab.p}{cab.pe ? `+${cab.pe}` : ''}
                              </span>
                            ) : null}
                            {cab.br ? (
                              <span className="inline-flex items-center gap-1" aria-label={`${cab.br} ${t.bedrooms}`}>
                                <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                                {cab.br}
                              </span>
                            ) : null}
                          </span>
                        </div>
                      </AffiliateCTA>
                    );
                  })}
                </div>
                {date && <p className="mt-2 text-xs leading-relaxed text-snow/70">{t.cabinsFrom(date)}</p>}
              </div>
            )}

            <AffiliateCTA
              partner="hotels"
              sid={`bookcta_hotels_${tag}`}
              destination={hotelsQuery}
              className="mt-auto inline-flex items-center gap-1 self-start text-arctic-cyan text-sm font-semibold hover:translate-x-1 transition-transform"
            >
              {c.compareHotels} <ArrowRight className="w-4 h-4" />
            </AffiliateCTA>
          </div>

          {/* AUTO — autotyypit ja noutokentät, jokainen oma mitattava klikki */}
          <div className="flex flex-col rounded-2xl bg-white/5 border border-aurora-green/40 p-5 sm:p-6 backdrop-blur-sm">
            <div className="max-sm:hidden w-11 h-11 rounded-xl bg-aurora-green/15 border border-aurora-green/30 flex items-center justify-center mb-3">
              <Car className="w-5 h-5 text-aurora-green" />
            </div>
            <p className="font-heading text-2xl text-snow tracking-wide mb-3 sm:mb-1">{c.rentCar}</p>
            <p className="max-sm:hidden text-snow/65 text-sm leading-relaxed mb-4">{c.rentCarDesc}</p>

            <ul className="mb-4 grid gap-2">
              {(Object.keys(CAR_ICON) as CarKey[]).map((k) => {
                const Icon = CAR_ICON[k];
                return (
                  <li key={k}>
                    <AffiliateCTA
                      partner="discovercars"
                      sid={`bookcta_cars_${k}_${tag}`}
                      destination={pickupIata}
                      className="group flex items-center gap-3 rounded-xl border border-white/12 bg-white/5 px-3.5 py-3 no-underline transition-colors hover:border-white/35"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-aurora-green">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-semibold leading-snug text-snow">{t.car[k].title}</span>
                        <span className="block text-sm leading-snug text-snow/70">{t.car[k].desc}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-snow/60 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </AffiliateCTA>
                  </li>
                );
              })}
            </ul>

            <div className="mb-5">
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-snow/70">
                <Plane className="h-3.5 w-3.5" aria-hidden="true" />
                {t.pickup}
              </p>
              <div className="flex flex-wrap gap-2">
                {AIRPORTS.map((iata) => (
                  <AffiliateCTA
                    key={iata}
                    partner="discovercars"
                    sid={`bookcta_cars_${iata.toLowerCase()}_${tag}`}
                    destination={iata}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-snow no-underline transition-colors hover:border-white/40"
                  >
                    {t.airport[iata]} <span className="text-xs text-snow/60">{iata}</span>
                  </AffiliateCTA>
                ))}
              </div>
            </div>

            <AffiliateCTA
              partner="discovercars"
              sid={`bookcta_cars_${tag}`}
              destination={pickupIata}
              className="mt-auto inline-flex items-center gap-1 self-start text-aurora-green text-sm font-semibold hover:translate-x-1 transition-transform"
            >
              {c.findBestPrice} <ArrowRight className="w-4 h-4" />
            </AffiliateCTA>
          </div>
        </div>

        <p className="text-left lg:text-center text-snow/75 text-[11px] mt-4 sm:mt-7 max-w-xl mx-auto leading-relaxed">
          {c.disclaimer}
        </p>
      </div>
    </section>
  );
}
