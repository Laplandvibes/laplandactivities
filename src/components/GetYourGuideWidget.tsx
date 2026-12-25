// The GetYourGuide Integration Analyzer script is loaded globally in index.html
// (see <head>, data-gyg-partner-id="VRMKD7N"). The SDK auto-scans the DOM and
// renders any element with data-gyg-widget on every page including SPA route changes.

import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang, type Lang } from '../i18n/useLang';
import AffiliateCTA from './AffiliateCTA';
import { Erotinrivi, erotinOsat } from '../shared/Erotin';
import { OsionOtsikko } from './osat/osat';
import { useUpotusPuuttuu } from '../lib/useUpotusPuuttuu';

const GYG_PARTNER_ID = 'VRMKD7N';

// Shown when the embed is blocked (ad-block / tracking protection) so the
// section reads as an enticing panel + CTA instead of an empty box.
const BROWSE_CTA: Record<Lang, string> = {
  en: 'Browse tours on GetYourGuide',
  fi: 'Selaa retkiä GetYourGuidessa',
  de: 'Touren auf GetYourGuide ansehen',
  ja: 'GetYourGuide でツアーを見る',
  es: 'Ver tours en GetYourGuide',
  'pt-BR': 'Ver passeios no GetYourGuide',
  'zh-CN': '在 GetYourGuide 浏览行程',
  ko: 'GetYourGuide에서 투어 보기',
  fr: 'Voir les excursions sur GetYourGuide',
  it: 'Sfogli i tour su GetYourGuide',
  nl: 'Tours bekijken op GetYourGuide',
  sv: 'Bläddra bland turer på GetYourGuide',
};
const FALLBACK_LEAD: Record<Lang, string> = {
  en: 'Tours across Lapland with today’s prices. Most can be cancelled free of charge.',
  fi: 'Retkiä ympäri Lappia päivän hinnoilla. Useimmat voi perua maksutta.',
  de: 'Touren in ganz Lappland zu tagesaktuellen Preisen. Die meisten lassen sich kostenlos stornieren.',
  ja: 'ラップランド各地のツアーを当日の料金でご覧いただけます。多くは無料でキャンセルできます。',
  es: 'Tours por toda Laponia con los precios del día. La mayoría se puede cancelar gratis.',
  'pt-BR': 'Passeios por toda a Lapônia com os preços do dia. A maioria pode ser cancelada grátis.',
  'zh-CN': '拉普兰各地行程，显示当日价格，多数可免费取消。',
  ko: '라플란드 전역의 투어를 오늘 가격으로 볼 수 있습니다. 대부분 무료로 취소할 수 있습니다.',
  fr: 'Des excursions dans toute la Laponie aux prix du jour. La plupart s’annulent sans frais.',
  it: 'Tour in tutta la Lapponia ai prezzi del giorno. La maggior parte si può cancellare gratis.',
  nl: 'Tours door heel Lapland met de prijzen van vandaag. De meeste kunt u gratis annuleren.',
  sv: 'Turer i hela Lappland med dagens priser. De flesta kan avbokas kostnadsfritt.',
};

// Map the page language → GetYourGuide widget locale code, so the embedded tour
// cards render in the visitor's language. Without this the GYG SDK geo-defaults
// to Finnish (the partner's home market), regardless of the page language.
const GYG_LOCALE: Record<Lang, string> = {
  en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES',
  'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

const DEFAULTS: Record<Lang, { title: string; subtitle: string; pricesNote: string }> = {
  en: {
    title: 'Book a tour on GetYourGuide',
    subtitle: 'You can cancel most tours free of charge up to 24 hours before. You get confirmation at once.',
    pricesNote: 'Prices and free places change every day.',
  },
  fi: {
    title: 'Varaa retki GetYourGuidesta',
    subtitle: 'Useimmat retket voit perua maksutta 24 tuntia ennen. Saat vahvistuksen heti.',
    pricesNote: 'Hinnat ja vapaat paikat muuttuvat joka päivä.',
  },
  de: {
    title: 'Tour auf GetYourGuide buchen',
    subtitle: 'Die meisten Touren können Sie bis 24 Stunden vorher kostenlos stornieren. Sie erhalten sofort eine Bestätigung.',
    pricesNote: 'Preise und freie Plätze ändern sich jeden Tag.',
  },
  ja: {
    title: 'GetYourGuideでツアーを予約',
    subtitle: 'ほとんどのツアーは、24時間前まで無料でキャンセルできます。予約の確認はすぐに届きます。',
    pricesNote: '料金と空き状況は毎日変わります。',
  },
  es: {
    title: 'Reservar excursión en GetYourGuide',
    subtitle: 'Puede cancelar gratis la mayoría de las excursiones hasta 24 horas antes. Recibirá la confirmación al momento.',
    pricesNote: 'Los precios y las plazas libres cambian cada día.',
  },
  'pt-BR': {
    title: 'Reservar passeio no GetYourGuide',
    subtitle: 'A maioria dos passeios pode ser cancelada grátis até 24 horas antes. Você recebe a confirmação na hora.',
    pricesNote: 'Os preços e as vagas mudam todos os dias.',
  },
  'zh-CN': {
    title: '在 GetYourGuide 预订行程',
    subtitle: '大多数行程只要提前 24 小时，就可以免费取消。您会立即收到确认。',
    pricesNote: '价格和空位每天都会变化。',
  },
  ko: {
    title: 'GetYourGuide에서 투어 예약',
    subtitle: '대부분의 투어는 24시간 전까지 무료로 취소할 수 있습니다. 예약 확인은 바로 받습니다.',
    pricesNote: '가격과 빈자리는 매일 바뀝니다.',
  },
  fr: {
    title: 'Réservez une excursion sur GetYourGuide',
    subtitle: "Vous pouvez annuler la plupart des excursions sans frais jusqu’à 24 heures avant. Vous recevez la confirmation immédiatement.",
    pricesNote: "Les prix et les places disponibles changent chaque jour.",
  },
  it: {
    title: 'Prenota un’escursione su GetYourGuide',
    subtitle: 'Può cancellare gratis la maggior parte delle escursioni fino a 24 ore prima. Riceve subito la conferma.',
    pricesNote: "I prezzi e i posti liberi cambiano ogni giorno.",
  },
  nl: {
    title: 'Boek een tour op GetYourGuide',
    subtitle: 'De meeste tours kunt u tot 24 uur van tevoren gratis annuleren. U krijgt meteen een bevestiging.',
    pricesNote: 'Prijzen en vrije plaatsen veranderen elke dag.',
  },
  sv: {
    title: 'Boka en tur på GetYourGuide',
    subtitle: 'De flesta turer kan du avboka kostnadsfritt fram till 24 timmar före. Du får bekräftelse direkt.',
    pricesNote: 'Priser och lediga platser ändras varje dag.',
  },
};

interface Props {
  /** Campaign tag (cmp) — used by GYG analytics. Lowercase, hyphenated. */
  cmpTag: string;
  /** GYG numeric location ID (REQUIRED). Canonical verified table:
   *  laplandvibes/_affiliate/gyg-location-ids.md — e.g. Rovaniemi 2653,
   *  Inari 164594, Lapland region 2652. NEVER omit: without a valid ID the
   *  SDK falls back to its GLOBAL list (Shanghai tours on an Inari page,
   *  Vesa 2026-07-07). Note: 178 was invalid and caused exactly that. */
  locationId: string;
  /** Number of tour cards to show. Defaults to 3. */
  numberOfItems?: number;
  /** Section heading. */
  title?: string;
  /** Optional sub-line under the heading. */
  subtitle?: string;
  /**
   * GYG path for the ad-block fallback CTA ("Selaa retkiä GetYourGuidessa"): a
   * category (`…/…-tcNNN`) or location (`…-lNNNN`). Defaults to the Lapland list.
   * Was a search word until 8.10.2026; GYG's /s?q= has ignored the query since 23.8.
   */
  fallbackPath?: string;
}

export default function GetYourGuideWidget({
  cmpTag,
  locationId,
  numberOfItems = 3,
  title,
  subtitle,
  fallbackPath = 'lappi-suomi-l2652',
}: Props) {
  const lang = useLang();
  const d = DEFAULTS[lang];
  const resolvedTitle = title ?? d.title;
  const resolvedSubtitle = subtitle ?? d.subtitle;
  const boxRef = useRef<HTMLDivElement>(null);
  const blocked = useUpotusPuuttuu(boxRef, `${lang}-${locationId}`);
  // 'auto' and 'city' widget modes are BANNED (2026-07-02 rule) — they ignore
  // location targeting and show GYG's global inventory.
  const widgetType = 'activities';

  return (
    <section className="ev-osio">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={resolvedTitle} johdanto={blocked ? undefined : d.pricesNote} />
        {/* Ilman upotusta alla oleva laatikko kertoo saman asian, joten riviä ei toisteta (SAANNOT.md kohta 19). */}
        {!blocked && <Erotinrivi className="-mt-4 mb-6 text-[15px]" osat={erotinOsat(resolvedSubtitle)} />}

        <div
          ref={boxRef}
          // h-0 (ei display:none): leveys säilyy, jotta myöhään mounttaava
          // iframe mittaa itsensä oikein ja voidaan nostaa esiin
          className={blocked ? 'h-0 overflow-hidden' : ''}
          key={`gyg-${lang}`}
          data-gyg-widget={widgetType}
          data-gyg-partner-id={GYG_PARTNER_ID}
          data-gyg-locale-code={GYG_LOCALE[lang]}
          data-gyg-cmp={cmpTag}
          data-gyg-location-id={locationId}
          {...(numberOfItems ? { 'data-gyg-number-of-items': String(numberOfItems) } : {})}
        />

        {blocked && (
          <div className="ak-gyg">
            <p>{FALLBACK_LEAD[lang] ?? FALLBACK_LEAD.en} {d.pricesNote}</p>
            <AffiliateCTA
              partner="activities"
              sid={`${cmpTag.replace(/[^a-z0-9_]/gi, '_')}_fallback`}
              destination={fallbackPath}
              className="lvy-nappi shrink-0"
            >
              {BROWSE_CTA[lang] ?? BROWSE_CTA.en}
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
            </AffiliateCTA>
          </div>
        )}
      </div>
    </section>
  );
}
