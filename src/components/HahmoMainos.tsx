import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { kauppaCopy } from '../locales/kauppa';
import { trackAffiliateClick } from '../lib/analytics';
import { gygPathForCategory } from '../data/affiliate';
import { buildAffiliateHref } from './AffiliateCTA';
import './HahmoMainos.css';

type HahmoCopy = {
  label: string;
  headline: string;
  body?: string;
  cta?: string;
  disclaimer: string;
};

/**
 * Hahmomainos (Vesa 22.12.2026 klo 13.53: "saa olla"). Runko ja tekstit ovat laplandvibes.comin src/components/HahmoMainos.tsx:stä.
 * Hahmo on LaplandVibesin tekoälyhahmo, ei suosittele eikä väitä kokeilleensa. Mainos ja kumppanin nimi näkyvät heti, logo on
 * muokkaamattomana valkoisella pohjalla. ?hahmo=0 näyttää saman mainoksen ilman hahmoa (koe 11.1.2027 alkaen). Vain esikatseluun
 * ennen Vesan julkaisulupaa.
 */
const TUISKU_COPY: Record<Lang, HahmoCopy> = {
  'fi': {
    label: "Mainos: GetYourGuide",
    headline: "Tuisku on husky, mutta töissä toimistolla. Rekeä vetävät oikeat koirat.",
    body: "Vertaile Lapin huskysafareita ja varaa GetYourGuidessa.",
    cta: "Katso huskysafarit",
    disclaimer: "Tuisku on LaplandVibesin tekoälyhahmo. Saamme palkkion, jos varaat linkin kautta.",
  },
  'en': {
    label: "Ad, GetYourGuide",
    headline: "Tuisku is a husky with a desk job. Real dogs pull the sleds.",
    body: "Compare husky safaris in Lapland and book on GetYourGuide.",
    cta: "See husky safaris",
    disclaimer: "Tuisku is an AI character by LaplandVibes. We earn a commission if you book through the link.",
  },
  'de': {
    label: "Anzeige für GetYourGuide",
    headline: "Tuisku ist ein Husky mit Bürojob. Den Schlitten ziehen echte Hunde.",
    body: "Vergleichen Sie Huskysafaris in Lappland und buchen Sie bei GetYourGuide.",
    cta: "Huskysafaris ansehen",
    disclaimer: "Tuisku ist eine KI-Figur von LaplandVibes. Wir erhalten eine Provision, wenn Sie über den Link buchen.",
  },
  'ja': {
    label: "GetYourGuideの広告",
    headline: "Tuiskuはハスキーですが、オフィス勤めです。そりを引くのは本物の犬たちです。",
    body: "ラップランドのハスキーサファリを比べて、GetYourGuideで予約できます。",
    cta: "ハスキーサファリを見る",
    disclaimer: "TuiskuはLaplandVibesのAIキャラクターです。リンクからご予約いただくと、私たちに手数料が入ります。",
  },
  'es': {
    label: "Anuncio de GetYourGuide",
    headline: "Tuisku es un husky de oficina. Del trineo tiran perros de verdad.",
    body: "Compare safaris con huskies en Laponia y reserve en GetYourGuide.",
    cta: "Ver safaris con huskies",
    disclaimer: "Tuisku es un personaje de IA de LaplandVibes. Ganamos una comisión si reserva a través del enlace.",
  },
  'pt-BR': {
    label: "Anúncio do GetYourGuide",
    headline: "Tuisku é um husky de escritório. Quem puxa o trenó são cães de verdade.",
    body: "Compare safáris com huskies na Lapônia e reserve no GetYourGuide.",
    cta: "Ver safáris com huskies",
    disclaimer: "Tuisku é um personagem de IA do LaplandVibes. Recebemos uma comissão se você reservar pelo link.",
  },
  'zh-CN': {
    label: "GetYourGuide 广告",
    headline: "Tuisku 是一只坐办公室的哈士奇。拉雪橇的是真正的雪橇犬。",
    body: "比较拉普兰的哈士奇雪橇之旅，并在 GetYourGuide 上预订。",
    cta: "查看哈士奇雪橇之旅",
    disclaimer: "Tuisku 是 LaplandVibes 的 AI 角色。通过此链接预订，我们会获得佣金。",
  },
  'ko': {
    label: "GetYourGuide 광고",
    headline: "Tuisku는 허스키지만 사무실에서 일합니다. 썰매는 진짜 개들이 끕니다.",
    body: "라플란드 허스키 사파리를 비교하고 GetYourGuide에서 예약하세요.",
    cta: "허스키 사파리 보기",
    disclaimer: "Tuisku는 LaplandVibes의 AI 캐릭터입니다. 링크로 예약하시면 저희가 수수료를 받습니다.",
  },
  'fr': {
    label: "Publicité pour GetYourGuide",
    headline: "Tuisku, un husky, travaille au bureau. De vrais chiens tirent le traîneau.",
    body: "Comparez les safaris en traîneau à huskies en Laponie et réservez sur GetYourGuide.",
    cta: "Voir les safaris en traîneau à huskies",
    disclaimer: "Tuisku est un personnage IA de LaplandVibes. Nous recevons une commission si vous réservez via le lien.",
  },
  'it': {
    label: "Pubblicità di GetYourGuide",
    headline: "Tuisku è un husky, ma lavora in ufficio. La slitta la tirano cani veri.",
    body: "Confronti i safari con gli husky in Lapponia e prenoti su GetYourGuide.",
    cta: "Scopra i safari con gli husky",
    disclaimer: "Tuisku è un personaggio IA di LaplandVibes. Riceviamo una commissione se prenota tramite il link.",
  },
  'nl': {
    label: "Advertentie voor GetYourGuide",
    headline: "Tuisku is een husky met een kantoorbaan. Echte honden trekken de slee.",
    body: "Vergelijk huskysafari’s in Lapland en boek via GetYourGuide.",
    cta: "Bekijk huskysafari’s",
    disclaimer: "Tuisku is een AI-personage van LaplandVibes. Wij ontvangen een commissie als u via de link boekt.",
  },
  'sv': {
    label: "Annons för GetYourGuide",
    headline: "Tuisku är en husky med kontorsjobb. Släden dras av riktiga hundar.",
    body: "Jämför huskysafarier i Lappland och boka på GetYourGuide.",
    cta: "Se huskysafarier",
    disclaimer: "Tuisku är en AI-figur från LaplandVibes. Vi får provision om du bokar via länken.",
  },
};

function resolveShowCharacter(propVal?: boolean): boolean {
  if (typeof window !== 'undefined') {
    const p = new URLSearchParams(window.location.search).get('hahmo');
    if (p === '0' || p === 'false') return false;
    if (p === '1' || p === 'true') return true;
  }
  return propVal ?? true;
}

function HahmoKortti({
  hahmo,
  label,
  logoSrc,
  logoAlt,
  logoWidth,
  logoHeight,
  logoClass = '',
  headline,
  body,
  ctaLabel,
  href,
  onCtaClick,
  disclaimer,
  experiment = false,
  showCharacter,
  oma = false,
}: {
  hahmo: 'tuisku';
  label: string;
  logoSrc?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoClass?: string;
  headline: string;
  body?: string;
  ctaLabel: string;
  href: string;
  onCtaClick?: () => void;
  disclaimer: string;
  experiment?: boolean;
  showCharacter?: boolean;
  /** Linkki omalle sivulle: sama välilehti eikä mainoslinkin määreitä. */
  oma?: boolean;
}) {
  const withChar = experiment ? resolveShowCharacter(showCharacter) : true;
  return (
    <aside
      className={`hahmo-ad hahmo-ad--${hahmo}${withChar ? '' : ' hahmo-ad--nochar'}`}
      data-hahmo-ad={hahmo}
      data-ad-variant={withChar ? `character-${hahmo}` : 'control-no-character'}
      aria-label={label}
    >
      {withChar && (
        <picture className="hahmo-ad-kuva" aria-hidden="true">
          <source media="(min-width: 768px)" srcSet={`/images/hahmot/${hahmo}-levea.webp`} />
          <img src={`/images/hahmot/${hahmo}-mobiili.webp`} alt="" width={900} height={860} loading="lazy" decoding="async" />
        </picture>
      )}
      <div className="hahmo-ad-sisus">
        <div className="hahmo-ad-yla">
          {logoSrc && (
            <span className={`hahmo-ad-logo ${logoClass}`.trim()}>
              <img src={logoSrc} alt={logoAlt} width={logoWidth} height={logoHeight} loading="lazy" decoding="async" />
            </span>
          )}
          <span className="hahmo-ad-merkki">{label}</span>
        </div>
        <h3 className="hahmo-ad-otsikko">{headline}</h3>
        {body && <p className="hahmo-ad-teksti">{body}</p>}
        <a
          className="hahmo-ad-nappi"
          href={href}
          {...(oma ? {} : { target: '_blank', rel: 'sponsored nofollow noopener', 'data-affbutton': '' })}
          onClick={onCtaClick}
        >
          {ctaLabel}
        </a>
        <p className="hahmo-ad-huom">{disclaimer}</p>
      </div>
    </aside>
  );
}

/** Eläinsafarien sivu, retkilistan jälkeen: huskysafarit GetYourGuidessa ja Tuisku. */
export default function TuiskuMainos() {
  const lang = useLang();
  const to = useLocalePath();
  const copy = TUISKU_COPY[lang] ?? TUISKU_COPY.en;
  const kauppa = kauppaCopy(lang);
  // Retkikaupan kielillä Tuisku vie omaan retkilistaan, joten kortti ei ole kumppanin mainos.
  if (kauppa) {
    return <HahmoKortti hahmo="tuisku" oma label="LaplandVibes" headline={copy.headline} body={kauppa.tuisku.teksti} ctaLabel={kauppa.tuisku.nappi} href={`${to('/tours')}/?kind=husky`} disclaimer={kauppa.tuisku.huom} experiment />;
  }
  const sid = 'cat_animals_tuisku_ad';
  const href = buildAffiliateHref({ partner: 'activities', sid, destination: gygPathForCategory('animals'), lang });
  return (
    <HahmoKortti
      hahmo="tuisku"
      label={copy.label}
      logoSrc="/images/partners/getyourguide.svg"
      logoAlt="GetYourGuide"
      logoWidth={705}
      logoHeight={601}
      logoClass="hahmo-ad-logo--gyg"
      headline={copy.headline}
      body={copy.body}
      ctaLabel={copy.cta!}
      href={href}
      onCtaClick={() => trackAffiliateClick('activities', `ad_unit:${sid}`, href)}
      disclaimer={copy.disclaimer}
      experiment
    />
  );
}
