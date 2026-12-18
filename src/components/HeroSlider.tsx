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
 * Kuva on myös jakokortin lähde (harvest_heroes.mjs), joten sen lisenssi ei saa olla CC BY-SA (lv_permanent_rules §34.2).
 */

interface Slide {
  src: string;
  alt: string;
  fallback: string;
  /** Kuvan kohdistus isolla näytöllä, jossa kuva alkaa tekstin vierestä ja sen vasen reuna häivytetään. */
  iso: string;
  /** Suurennus oikeasta reunasta, jotta kuvan vasemman reunan puolikas aihe jää pois (huskyvaljakon vasen koira). */
  suurennus?: number;
}

const S = {
  // 23.9.2026: syksyn ensimmainen ruutu oli heinakuun vihrea Rukan gondoli, jonka alt-teksti
  // sanoi "summer forest" — syyskuussa. Ruska on Hetta-Pallas-reitilta (Commons, CC BY-SA 4.0).
  ruska:     { src: '/images/heroes/slider-08-ruska-hetta-pallas.webp', alt: 'Autumn ruska colours on the Hetta–Pallas hiking trail, Enontekiö', fallback: HERO.snowyForest, iso: '60% 50%' },
  ruka:      { src: '/images/heroes/slider-03-summer-hike.webp', alt: 'Ruka gondola lift above the summer forest and lakes, Kuusamo', fallback: HERO.snowyForest, iso: '60% 45%' },
  // 26.9.2026: kesän ja talven ENSIMMÄINEN ruutu on sivuston jakokortin lähde (harvest_heroes.mjs
  // ottaa etusivun ensimmäisen kuvan heinä- ja tammikuun kellolla). Kortti on muunnelma, joten sen
  // lähde ei saa olla CC BY-SA (lv_permanent_rules §34.2): kajakki ja Saijan huskyt ovat BY-SA.
  // Vaellus = Ninara CC BY 2.0, huskyt = Pexels 60050 (paikaton, alt ei väitä paikkaa). Kesä alkaa yhä
  // aktiviteetilla (Vesa 19.9.). Pexels 2531014 hylättiin: sama kuva on laplandchristmasin herona.
  hike:      { src: '/images/heroes/slider-09-hike-saana.webp', alt: 'Hiker descending the Saana fell trail at Kilpisjärvi, Enontekiö, in June', fallback: HERO.snowyForest, iso: '70% 50%' },
  huskyTeam: { src: '/images/heroes/slider-10-husky-team.webp', alt: 'Four sled huskies in harness running along a snowy forest trail', fallback: HERO.huskyAurora, iso: '100% 40%', suurennus: 1.16 },
};

// Kuvien altit sivun kielellä (gate:a11y-nimet 24.10.2026); englanti on avain ja oletus.
const ALT_I18N: Record<string, Record<string, string>> = {
  "Autumn ruska colours on the Hetta–Pallas hiking trail, Enontekiö": {
    "fi": "Ruskan värit Hetta–Pallas-vaellusreitillä Enontekiöllä",
    "sv": "Höstens ruskafärger längs vandringsleden Hetta–Pallas i Enontekis",
    "de": "Herbstliche Ruska-Farben auf dem Wanderweg Hetta–Pallas, Enontekiö",
    "es": "Colores otoñales de la ruska en la ruta de senderismo Hetta–Pallas, Enontekiö",
    "fr": "Couleurs d’automne de la ruska sur le sentier de randonnée Hetta–Pallas, Enontekiö",
    "it": "I colori autunnali della ruska sul sentiero escursionistico Hetta–Pallas, Enontekiö",
    "nl": "Herfstkleuren (ruska) op het wandelpad Hetta–Pallas, Enontekiö",
    "pt-BR": "Cores de outono da ruska na trilha Hetta–Pallas, Enontekiö",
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
    "de": "Wanderer beim Abstieg auf dem Pfad am Fjell Saana in Kilpisjärvi, Enontekiö, im Juni",
    "es": "Excursionista bajando por el sendero del monte Saana en Kilpisjärvi, Enontekiö, en junio",
    "fr": "Randonneur descendant le sentier du mont Saana à Kilpisjärvi, Enontekiö, en juin",
    "it": "Escursionista in discesa sul sentiero del monte Saana a Kilpisjärvi, Enontekiö, a giugno",
    "nl": "Wandelaar op weg naar beneden over het pad van de Saana bij Kilpisjärvi, Enontekiö, in juni",
    "pt-BR": "Caminhante descendo a trilha do monte Saana em Kilpisjärvi, Enontekiö, em junho",
    "ja": "6月、エノンテキオのキルピスヤルヴィでサーナ山の道を下るハイカー",
    "ko": "6월 에논테키외 킬피스야르비, 사나 펠 등산로를 내려오는 등산객",
    "zh-CN": "六月，埃农泰基厄基尔皮斯耶尔维，沿萨纳山步道下山的徒步者",
  },
  "Four sled huskies in harness running along a snowy forest trail": {
    "fi": "Neljä valjastettua rekikoiraa juoksemassa lumisella metsäpolulla",
    "sv": "Fyra selade slädhundar som springer längs ett snöigt skogsspår",
    "de": "Vier angeschirrte Schlittenhunde laufen auf einem verschneiten Waldweg",
    "es": "Cuatro huskies de trineo con arnés corriendo por un sendero nevado del bosque",
    "fr": "Quatre chiens de traîneau harnachés courant sur une piste forestière enneigée",
    "it": "Quattro husky da slitta con imbracatura che corrono su un sentiero innevato nel bosco",
    "nl": "Vier ingespannen sledehonden rennen over een besneeuwd bospad",
    "pt-BR": "Quatro huskies de trenó com arreio correndo por uma trilha nevada na floresta",
    "ja": "雪の森の道を走る、ハーネスを付けた4頭のそり犬",
    "ko": "눈 덮인 숲길을 달리는 하네스를 찬 썰매견 네 마리",
    "zh-CN": "四只套着挽具的雪橇犬在雪林小道上奔跑",
  },
};

const KUVA: Record<ReturnType<typeof currentSeason>, Slide> = { winter: S.huskyTeam, spring: S.ruka, summer: S.hike, autumn: S.ruska };

export default function HeroSlider() {
  const lang = useLang();
  const s = KUVA[currentSeason()];
  return (
    <>
      {/* 'band': puhelimen kaista on lähes neliö, joten 16:9-kuva piirtyy ~1,6 × ikkunan levyisenä (sama kuin alasivujen herot 17.10.). */}
      <SmartImage
        src={s.src}
        {...respImg(s.src, 'band')}
        fallback={s.fallback}
        alt={ALT_I18N[s.alt]?.[lang] ?? s.alt}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        style={{ '--kohta': focalFor(s.src), '--kohta-iso': s.iso, '--suurennus': s.suurennus ?? 1 } as CSSProperties}
        className="absolute inset-0 h-full w-full object-cover [object-position:var(--kohta)] lg:origin-right lg:[object-position:var(--kohta-iso)] lg:[transform:scale(var(--suurennus))]"
      />
      <PhotoCredit src={s.src} />
    </>
  );
}
