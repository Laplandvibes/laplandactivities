/**
 * Verkoston sovellusmainos, shared/appPromo/. Kanoninen lv-opsissa, jokaisella sivustolla tavu tavulta sama vendoroitu
 * kopio src/shared/appPromo/ (gate:apppromo-kopiot). Sivuston oma src/components/AppPromo.tsx on ohut kääre, joka
 * valitsee aiheen (focus).
 *
 *  AppPromoHero   kiinteä kortti sivulla. Paikka on sivuston oman sisällön jälkeen, ei heti heron alla
 *                 (Vesa 18.12.2026, verkosto-kuntoon/JONO.md).
 *  AppPromoNudge  muilla sivuilla pieni kutsu alareunassa (AlaKutsu), vasta ensimmäisen ruudun jälkeen.
 *
 * Yksi matala vaalea rivi (18.12.2026): puhelinkehys, otsikko, kolme näkymää linkkeinä, nappi ja tietokoneella QR-koodi.
 * Ennen kortti oli tumma violetti ja noin ruudun korkuinen. Säilyneet päätökset:
 *  - Näkymä on koko appiruutu kuvasuhteessaan, myös appin alapalkki (Vesa 4.10.2026).
 *  - Jokainen hyöty on appin oikea näkymä ja syvälinkki siihen, oma Umami-pinta promo_<näkymä> (Vesa 1.10.2026).
 *  - Kortin leveys ratkaisee asettelun, ei ikkunan: .lvy-app on container-kysely (Vesa 4.10.2026).
 *  - QR vain hiiriruudulla, koska appi avautuu puhelimella ja tabletilla suoraan.
 *  - Linkki artikkeliin, joka käy appin näkymät läpi (Vesa 24.10.2026).
 * Tyylit ovat tiedostossa ../perhe.css. Kuvat /images/app-promo/<näkymä>-<kieli>.webp ovat appin oikeita näkymiä
 * lukijan kielellä (lv-ops scripts/app_promo_shots.mjs).
 */
import { Fragment, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronRight, Download } from 'lucide-react';
import APP_STATS from '../appStats';
import AlaKutsu from '../AlaKutsu';
import { COPY, UNIT_COPY, type Copy, type TextFocus } from './copy';
import { FOCUS_SCREENS, SCREEN_TAB, shotSrc, type Focus, type Screen } from './screens';
import '../perhe.css';

export type { Focus } from './screens';

/** Kieli suoraan URL:sta, jotta tiedosto toimii jokaisella sivustolla ilman sivuston i18n-apureita. /br = pt-BR, /cn = zh-CN. */
const SEGMENT_LOCALE: Record<string, string> = {
  fi: 'fi', sv: 'sv', de: 'de', fr: 'fr', it: 'it', nl: 'nl',
  es: 'es', br: 'pt-BR', cn: 'zh-CN', ja: 'ja', ko: 'ko', kr: 'ko',
};
const localeFromPath = (pathname: string): string =>
  SEGMENT_LOCALE[pathname.split('/').filter(Boolean)[0] ?? ''] ?? 'en';
const isFrontPage = (pathname: string): boolean => {
  const segs = pathname.split('/').filter(Boolean);
  return segs.length === 0 || (segs.length === 1 && segs[0] in SEGMENT_LOCALE);
};
const CJK = new Set(['ja', 'ko', 'zh-CN']);

/** ?install=1 avaa appin suoraan asennustarjoukseen; tab= vie hyödyn näkymään. Sivusto ei voi asentaa toisen originin
 *  sovellusta, joten tämä on lyhin rehellinen polku napista appiin (Vesa 1.8.2026). */
const appUrl = (tab: string, content: string): string =>
  `https://app.laplandvibes.com/?install=1${tab ? `&tab=${tab}` : ''}&utm_source=web&utm_medium=promo&utm_content=${content}`;
/** Hubin artikkeli, joka käy appin kaikki näkymät läpi kuvakaappauksin lukijan kielellä (Vesa 24.10.2026: "linkki siihen
 *  appimainoksiin"). Hubin blogin kielipolut: en ilman etuliitettä, pt-BR = br, zh-CN = cn, ko = kr. */
const ARTICLE_PREFIX: Record<string, string> = {
  en: '', fi: 'fi/', sv: 'sv/', de: 'de/', fr: 'fr/', it: 'it/', nl: 'nl/',
  es: 'es/', 'pt-BR': 'br/', ja: 'ja/', ko: 'kr/', 'zh-CN': 'cn/',
};
const articleUrl = (locale: string): string =>
  `https://laplandvibes.com/${ARTICLE_PREFIX[locale] ?? ''}blog/laplandvibes-app-features/`;
const QR_SRC = '/images/app-qr.svg';
const SEEN_KEY = 'lv_app_promo_seen';

const copyFor = (locale: string): Copy => COPY[locale] ?? COPY.en;
const plain = (s: string): string => s.split('|').join('');
/** Kaksi viimeistä sanaa pysyvät yhdessä, jottei otsikon viimeiselle riville jää yksi sana. Pitkä pari ("tapahtumat taskussa") ei mahdu
 *  puhelimen palstalle ja katkeaisi keskeltä sanaa, joten se saa jakautua. */
const parina = (s: string): string => s.replace(/(\S+) (\S+)$/, (pari, a: string, b: string) => (pari.length > 16 ? pari : `${a}\u00A0${b}`));
/** CJK-fraasirajat: | ⇒ <wbr>, ja otsikolle keep-all (cjk_otsikot_rivitys_20260927). Muilla kielillä | ei esiinny. */
function Phr({ text }: { text: string }) {
  const osat = text.split('|');
  return <>{osat.map((o, i) => <Fragment key={i}>{i > 0 && <wbr />}{o}</Fragment>)}</>;
}
/** Otsikko kahtena lauseena: kysymys | vastaus. Kumpikin on oma inline-block, joten rivi katkeaa ensin lauseiden välistä
 *  ("PERILLÄ LAPISSA? / KAIKKI TARPEELLINEN TASKUSSA.") ja vasta sitten lauseen sisältä. Raja = ensimmäinen ? ？ 、 tai ，
 *  (ja/zh-otsikoissa kysymyksen paikalla on joskus pilkku). Ilman rajaa (revontuli- ja hätäyksiköt) yksi lause. */
const LAUSERAJA = /^(.+?[?？、，])\s*(\S.*)$/;
function Lauseet({ text }: { text: string }) {
  const m = LAUSERAJA.exec(text);
  if (!m) return <Phr text={text} />;
  const [eka, toka] = [m[1].replace(/\|$/, ''), parina(m[2].replace(/^\|/, ''))];
  // ja/zh: ei välilyöntiä lauseiden väliin, vain katkokohta (sama kuin | ⇒ <wbr>).
  const raja = /[？、，]$/.test(eka) ? <wbr /> : ' ';
  return <><span><Phr text={eka} /></span>{raja}<span><Phr text={toka} /></span></>;
}
const fill = (s: string): string =>
  s.replace('{slopes}', String(APP_STATS.slopes)).replace('{lifts}', String(APP_STATS.lifts)).replace('{resorts}', String(APP_STATS.skiResorts));

function track(placement: string) {
  try {
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'app_promo_click', { placement });
  } catch {
    /* analytiikka ei saa koskaan rikkoa linkkiä */
  }
}

function Merkki() {
  return <p translate="no" className="lvy-merkki notranslate"><b>#</b>LAPLAND<b>VIBES</b> APP</p>;
}

type Props = { focus: Focus; placement?: string };

/** Kiinteä kortti sivulla (ja laplandvisitin sää- ja hätäsivujen yksiköt: focus aurora / emergency). */
export function AppPromoHero({ focus, placement = 'hero' }: Props) {
  const { pathname } = useLocation();
  const lang = localeFromPath(pathname);
  const c = copyFor(lang);
  const screens = FOCUS_SCREENS[focus];
  const unit = focus === 'aurora' || focus === 'emergency' ? (UNIT_COPY[focus][lang] ?? UNIT_COPY[focus].en) : null;
  const title = unit ? unit.title : c.title[focus as TextFocus];
  const surface = unit ? focus : 'promo';
  const first = screens[0];
  const firstLabel = first === 'aurora' ? plain(title) : plain(c.screens[first][0]);

  return (
    <section className={`lvap lvy lvy-app not-prose${unit ? ' lvy-app--yksi' : ''}${CJK.has(lang) ? ' lvy-app-cjk' : ''}`} aria-label={plain(title)}>
      <div className="lvap-card lvy-app-kortti">
        <span className="lvy-app-kuva">
          <img src={shotSrc(first, lang)} alt={`${c.alt}: ${firstLabel}`} width={480} height={1039} loading="lazy" decoding="async" />
        </span>
        <div>
          <div className="lvy-app-nimi"><Merkki /><span lang="en">Everything Lapland.</span></div>
          <h2 className="lvy-ots lvy-app-ots"><Lauseet text={title} /></h2>
        </div>
        <ul className="lvy-app-rivit">
          {unit
            ? unit.features.map((f) => <li key={f}>{f}</li>)
            : screens.map((s) => {
                const [nimi, rivi] = c.screens[s as Exclude<Screen, 'aurora'>];
                return (
                  <li key={s}>
                    <a href={appUrl(SCREEN_TAB[s], s)} data-umami-event="app_cta" data-umami-event-surface={`promo_${s}`} onClick={() => track(`${placement}_${s}`)}>
                      <span><b><Phr text={nimi} /></b><i>{fill(rivi)}</i></span>
                      <ChevronRight aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
        </ul>
        <div className="lvy-app-toimet">
          <a href={appUrl(unit ? SCREEN_TAB[first] : '', 'cta')} data-umami-event="app_cta" data-umami-event-surface={surface} onClick={() => track(placement)} className="lvy-nappi">
            <Download aria-hidden="true" />
            {c.cta}
          </a>
          <a href={articleUrl(lang)} data-umami-event="app_article" data-umami-event-surface={surface} className="lvy-linkki">{c.more}</a>
          {unit && <p className="lvy-app-huom">{unit.note}</p>}
        </div>
        <div className="lvy-app-qr">
          <img src={QR_SRC} alt="" width={144} height={144} loading="lazy" />
          {c.scan}
        </div>
      </div>
    </section>
  );
}

/** Muilla sivuilla: kutsu, joka ilmestyy sitoutumisen jälkeen (puolet sivusta, 45 s tai osoitin kohti välilehtiä), kerran per kävijä. */
export function AppPromoNudge({ focus }: Props) {
  const location = useLocation();
  const lang = localeFromPath(location.pathname);
  const c = copyFor(lang);
  const textFocus: TextFocus = focus === 'aurora' || focus === 'emergency' ? 'general' : focus;
  const [show, setShow] = useState(false);
  // Etusivulla on jo kiinteä kortti.
  const onFrontPage = isFrontPage(location.pathname);

  useEffect(() => {
    if (onFrontPage) return;
    try {
      if (localStorage.getItem(SEEN_KEY)) return;
    } catch {
      return; // yksityinen tila: ei koskaan, ennemmin kuin joka sivulla
    }
    const fire = () => {
      // Sivulla on jo kiinteä kortti (revontuli- tai hätäyksikkö): yksi pyyntö per sivu.
      if (document.querySelector('.lvap')) return;
      setShow(true);
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) fire();
    };
    const onExit = (e: MouseEvent) => {
      if (e.clientY <= 0) fire();
    };
    const timer = window.setTimeout(fire, 45_000);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onExit);
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onExit);
    }
    return cleanup;
  }, [onFrontPage]);

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* */
    }
  };

  // Etusivutarkistus myös tässä: kutsu ei jää näkyviin, kun lukija siirtyy etusivulle.
  if (!show || onFrontPage) return null;

  return (
    <AlaKutsu
      kuva={shotSrc(FOCUS_SCREENS[textFocus][0], lang)}
      kuvaLuokka="lvy-kutsu-ruutu"
      otsikko={<Merkki />}
      teksti={<Phr text={parina(c.title[textFocus])} />}
      sulje={c.dismiss}
      onSulje={close}
    >
      <a href={appUrl('', 'nudge')} data-umami-event="app_cta" data-umami-event-surface="promo_nudge" onClick={() => { track('nudge'); close(); }} className="lvy-nappi">
        <Download aria-hidden="true" />
        {c.cta}
      </a>
    </AlaKutsu>
  );
}
