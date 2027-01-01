import type { CSSProperties } from 'react';
import { respImg } from '../lib/respImg';
import SmartImage from './SmartImage';
import { HERO, focalFor } from '../data/images';
import { currentSeason } from '../i18n/seasonWords';
import PhotoCredit from './PhotoCredit';
import { useLang } from '../i18n/useLang';

/**
 * Etusivun yläosan kuva: yksi valokuva kauden mukaan. Vesa 18.12.2026: ensimmäisen kuvan on oltava talvinen ja toiminnallinen, ei
 * kesäinen iglurivi. Kuva ei vaihdu itsestään (SAANNOT.md kohta 51), joten kävijä näkee varmasti sen, mikä on valittu.
 * 🔴 Talvikuva on CC BY-SA (vain pienennetty, rajaus tehdään tyyleissä), joten siitä ei tehdä jakokorttia (lv_permanent_rules §34.2).
 * Jakokortin talvikuva on yhä slider-10-husky-team, ja se nimetään rekisterin kohtaan og.korttikuva.
 */

interface Slide {
  src: string;
  alt: string;
  fallback: string;
  /** Kuvan kohdistus isolla näytöllä, jossa kuva täyttää koko yläosan. Puhelimen kohdistus on images.ts:n FOCAL-taulussa. */
  iso: string;
  /** Kohdistus vähintään 1680 px:n näytöllä, jossa kuva jatkuu seuraavan osion otsikon taakse. Oletus on sama kuin `iso`. */
  leve?: string;
  /** Samat koot myös kevyempinä AVIF-tiedostoina (kuva-768.avif … kuva.avif). */
  avif?: boolean;
  /** Kuva on kehystään korkeampi, jolloin sen alareuna jää näkymän alle. */
  korkeus?: string;
}

const S = {
  // 23.9.2026: syksyn ensimmainen ruutu oli heinakuun vihrea Rukan gondoli, jonka alt-teksti
  // sanoi "summer forest" — syyskuussa. Ruska on Hetta-Pallas-reitilta (Commons, CC BY-SA 4.0).
  ruska:     { src: '/images/heroes/slider-08-ruska-hetta-pallas.webp', alt: 'Autumn ruska colours on the Hetta–Pallas hiking trail, Enontekiö', fallback: HERO.snowyForest, iso: '60% 50%' },
  ruka:      { src: '/images/heroes/slider-03-summer-hike.webp', alt: 'Ruka gondola lift above the summer forest and lakes, Kuusamo', fallback: HERO.snowyForest, iso: '60% 45%' },
  // 26.9.2026: kesän ja talven ENSIMMÄINEN ruutu on sivuston jakokortin lähde (harvest_heroes.mjs
  // ottaa etusivun ensimmäisen kuvan heinä- ja tammikuun kellolla). Kortti on muunnelma, joten sen
  // lähde ei saa olla CC BY-SA (lv_permanent_rules §34.2): kajakki ja Saijan huskyt ovat BY-SA.
  // Vaellus = Ninara CC BY 2.0. Kesä alkaa yhä aktiviteetilla (Vesa 19.9.).
  hike:      { src: '/images/heroes/slider-09-hike-saana.webp', alt: 'Hiker descending the Saana fell trail at Kilpisjärvi, Enontekiö, in June', fallback: HERO.snowyForest, iso: '70% 50%' },
  // 23.12.2026: kuva on otettu rekikoirien ohjaajan paikalta, jotta katsoja tuntee olevansa itse kyydissä. Kuusamo 17.3.2015.
  // Kohta 25 % pitää koirat irti napeista 1024 px:n näytöllä, leveämmillä kuva täyttää koko leveyden. Alareunan kuudesosa (köysi ja reen nimi) jää pois.
  driver:    { src: '/images/heroes/husky-sled-driver.webp', alt: 'Husky team pulling a sled across open snow in Kuusamo, seen from the driver’s position', fallback: HERO.huskyAurora, iso: '25% 40%', leve: '50% 24%', avif: true, korkeus: '120%' },
  // 1.1.2027: retkikaupan talvikuva. Valoisa ja avara, ja ihminen on tekemässä. Sama kuva on sovelluksen Aktiviteetit-näkymässä ja
  // /nayteikkuna-sivulla, joka ohjataan kauppaan. Rajaus on kauppa.css:ssä (.kp-yla img).
  retki:     { src: '/images/heroes/retkeilijat-iivaara.webp', alt: 'Two hikers with a sled and a dog among snow-laden spruces at Iivaara, Kuusamo', fallback: HERO.snowyForest, iso: '72% 84%', avif: true },
};

// Kuvien altit sivun kielellä (gate:a11y-nimet 24.10.2026); englanti on avain ja oletus.
const ALT_I18N: Record<string, Record<string, string>> = {
  "Two hikers with a sled and a dog among snow-laden spruces at Iivaara, Kuusamo": {
    "fi": "Kaksi retkeilijää, ahkio ja koira lumisten kuusten keskellä Iivaaralla Kuusamossa",
    "sv": "Två vandrare med pulka och hund bland snötyngda granar vid Iivaara i Kuusamo",
    "de": "Zwei Wanderer mit Zugschlitten und Hund zwischen tief verschneiten Fichten am Iivaara, Kuusamo",
    "es": "Dos excursionistas con un trineo y un perro entre píceas cargadas de nieve en Iivaara, Kuusamo",
    "fr": "Deux randonneurs avec une pulka et un chien parmi des épicéas chargés de neige à Iivaara, Kuusamo",
    "it": "Due escursionisti con una slitta e un cane tra abeti carichi di neve a Iivaara, Kuusamo",
    "nl": "Twee wandelaars met een slee en een hond tussen besneeuwde sparren bij Iivaara, Kuusamo",
    "pt-BR": "Dois caminhantes com um trenó e um cachorro entre abetos carregados de neve em Iivaara, Kuusamo",
    "ja": "クーサモのイーヴァーラ、雪をまとったトウヒの間をそりと犬と歩く二人のハイカー",
    "ko": "쿠사모 이바라, 눈 덮인 가문비나무 사이를 썰매와 개와 함께 걷는 두 명의 하이커",
    "zh-CN": "库萨莫伊瓦拉，两名徒步者带着雪橇和狗走在积雪的云杉之间",
  },
  "Autumn ruska colours on the Hetta–Pallas hiking trail, Enontekiö": {
    "fi": "Ruskan värit Hetta–Pallas-vaellusreitillä Enontekiöllä",
    "sv": "Höstens ruskafärger längs vandringsleden Hetta–Pallas i Enontekis",
    "de": "Herbstliche Ruska-Farben auf dem Wanderweg Hetta–Pallas, Enontekiö",
    "es": "Colores otoñales de la ruska en la ruta de senderismo Hetta–Pallas, Enontekiö",
    "fr": "Couleurs d’automne du ruska sur le sentier de randonnée Hetta–Pallas, Enontekiö",
    "it": "I colori autunnali della ruska sul sentiero escursionistico Hetta–Pallas, Enontekiö",
    "nl": "Herfstkleuren (ruska) op het wandelpad Hetta–Pallas, Enontekiö",
    "pt-BR": "Cores de outono na trilha Hetta–Pallas, Enontekiö",
    "ja": "エノンテキオ、ヘッタ〜パッラス・トレイルの紅葉（ルスカ）",
    "ko": "에논테키외 헤타–팔라스 트레일의 가을 단풍(루스카)",
    "zh-CN": "埃农泰基厄，海塔–帕拉斯徒步道上的秋色（ruska）",
  },
  "Ruka gondola lift above the summer forest and lakes, Kuusamo": {
    "fi": "Rukan gondolihissi kesäisen metsän ja järvien yllä Kuusamossa",
    "sv": "Gondolbanan i Ruka ovanför sommarskog och sjöar, Kuusamo",
    "de": "Gondelbahn in Ruka über sommerlichem Wald und Seen, Kuusamo",
    "es": "Telecabina de Ruka sobre el bosque y los lagos en verano, Kuusamo",
    "fr": "Télécabine de Ruka au-dessus de la forêt et des lacs en été, Kuusamo",
    "it": "Cabinovia di Ruka sopra il bosco e i laghi d’estate, Kuusamo",
    "nl": "Gondelbaan van Ruka boven het zomerse bos en de meren, Kuusamo",
    "pt-BR": "Teleférico de Ruka sobre a floresta e os lagos no verão, Kuusamo",
    "ja": "クーサモ、夏の森と湖の上を行くルカのゴンドラ",
    "ko": "쿠사모, 여름 숲과 호수 위를 지나는 루카 곤돌라",
    "zh-CN": "库萨莫，夏日森林与湖泊上方的鲁卡缆车",
  },
  "Hiker descending the Saana fell trail at Kilpisjärvi, Enontekiö, in June": {
    "fi": "Vaeltaja laskeutumassa Saanan polkua Kilpisjärvellä Enontekiöllä kesäkuussa",
    "sv": "Vandrare på väg ner för leden på fjället Saana vid Kilpisjärvi i Enontekis i juni",
    "de": "Wanderer beim Abstieg auf dem Pfad am Fjäll Saana in Kilpisjärvi, Enontekiö, im Juni",
    "es": "Excursionista bajando por el sendero del monte Saana en Kilpisjärvi, Enontekiö, en junio",
    "fr": "Randonneur descendant le sentier du mont Saana à Kilpisjärvi, Enontekiö, en juin",
    "it": "Escursionista in discesa sul sentiero del monte Saana a Kilpisjärvi, Enontekiö, a giugno",
    "nl": "Wandelaar op weg naar beneden over het pad van de Saana bij Kilpisjärvi, Enontekiö, in juni",
    "pt-BR": "Caminhante descendo a trilha do monte Saana em Kilpisjärvi, Enontekiö, em junho",
    "ja": "6月、エノンテキオのキルピスヤルヴィでサーナ山の道を下るハイカー",
    "ko": "6월 에논테키외 킬피스야르비, 사나산 등산로를 내려오는 등산객",
    "zh-CN": "六月，埃农泰基厄基尔皮斯耶尔维，沿萨纳山步道下山的徒步者",
  },
  "Husky team pulling a sled across open snow in Kuusamo, seen from the driver’s position": {
    "fi": "Huskyvaljakko vetää rekeä lumiaukealla Kuusamossa, kuva reen ohjaajan paikalta",
    "sv": "Huskyspann drar en släde över en snöslätt i Kuusamo, sett från förarens plats",
    "de": "Husky-Gespann zieht einen Schlitten über eine verschneite Ebene in Kuusamo, aus der Fahrerperspektive",
    "es": "Huskies tirando de un trineo por una llanura nevada en Kuusamo, vistos desde el puesto del conductor",
    "fr": "Attelage de huskies tirant un traîneau sur une plaine enneigée à Kuusamo, vu depuis la place du musher",
    "it": "Husky che trainano una slitta su una distesa innevata a Kuusamo, visti dal posto di guida",
    "nl": "Husky’s trekken een slee over een besneeuwde vlakte in Kuusamo, gezien vanaf de plek van de bestuurder",
    "pt-BR": "Huskies puxando um trenó por um campo de neve em Kuusamo, vistos do lugar de quem conduz",
    "ja": "クーサモの雪原を走るハスキーの犬ぞり、操縦する人の目線から見た眺め",
    "ko": "쿠사모의 눈밭을 달리는 허스키 썰매, 썰매를 모는 사람의 시점에서 본 모습",
    "zh-CN": "库萨莫雪原上的哈士奇雪橇队，驾驶者视角",
  },
};

const KUVA: Record<ReturnType<typeof currentSeason>, Slide> = { winter: S.driver, spring: S.ruka, summer: S.hike, autumn: S.ruska };

/** `kauppa`: retkikaupan yläosa, jolla on talvella oma kuva. */
export default function HeroSlider({ kauppa = false }: { kauppa?: boolean }) {
  const lang = useLang();
  const kausi = currentSeason();
  const s: Slide = kauppa && kausi === 'winter' ? S.retki : KUVA[kausi];
  // Koko = ikkunan leveys. Sama arvo on index.html:n LV-HERO-PRELOAD-lohkossa, muuten puhelin lataisi kuvan kahteen kertaan.
  const koot = respImg(s.src, 'hero');
  return (
    <>
      <picture>
        {s.avif && koot.srcSet && <source type="image/avif" srcSet={koot.srcSet.replace(/\.webp/g, '.avif')} sizes={koot.sizes} />}
        <SmartImage
          src={s.src}
          {...koot}
          fallback={s.fallback}
          alt={ALT_I18N[s.alt]?.[lang] ?? s.alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          style={{ '--kohta': focalFor(s.src), '--kohta-iso': s.iso, '--kohta-leve': s.leve ?? s.iso, '--korkeus': s.korkeus ?? '100%' } as CSSProperties}
        />
      </picture>
      <PhotoCredit src={s.src} />
    </>
  );
}
