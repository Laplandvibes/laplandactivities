import { useState, useEffect, useRef } from 'react';
import { Link, useLocation} from 'react-router-dom';
import { Menu, X, ChevronDown} from 'lucide-react';
import AffiliateCTA from './AffiliateCTA';
import { destinations } from '../data/destinations';
import { categories } from '../data/categories';
import { useLang, useLocalePath, pick } from '../i18n/useLang';
import EcosystemMenu from '../shared/EcosystemMenu';
import { COPY } from '../locales/copy';
import { localizeCategory, localizeDestination } from '../locales/data';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import type { CSSProperties } from 'react';

import { LV_SANAMERKKI_PIENI } from './lvSanamerkki';
// Sanamerkin leveys 1 px:n fontilla (Bebas Neue + tracking-wide). Puhelin- ja tablettinavissa koko lasketaan
// tästä ja vapaasta tilasta (index.css LV-NAV-SANAMERKKI): 24 px (tabletilla 30 px), pienempi vain kun ei mahdu.
const WM_STYLE = { '--lv-wm-k': 6.79, '--lv-wm-max-md': '30px' } as CSSProperties;

/** Sama sivu loppukauttaviivasta riippumatta: sisääntulo on `/x/`, linkki voi olla `/x` (18.9.2026). */
const samePath = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

// Logolinkin ruudunlukijanimi sivun kielellä (gate:a11y-nimet 24.10.2026: "LaplandActivities home" kaikilla 12 kielellä).
const HOME_LABEL: Record<string, string> = {
  en: 'LaplandActivities home', fi: 'LaplandActivities, etusivu', sv: 'LaplandActivities, startsida',
  de: 'LaplandActivities, Startseite', es: 'LaplandActivities, página de inicio', fr: 'LaplandActivities, page d’accueil',
  it: 'LaplandActivities, pagina iniziale', nl: 'LaplandActivities, startpagina', 'pt-BR': 'LaplandActivities, página inicial',
  ja: 'LaplandActivities ホーム', ko: 'LaplandActivities 홈', 'zh-CN': 'LaplandActivities 首页',
};

/**
 * Valkoinen yläpalkki. Vesa hyväksyi mallin 18.12.2026 ("kyllä"): valkoinen pohja, sininen viiva alla, tummansininen teksti, nykyinen
 * sivu lihavoituna ja pinkki viiva sen alla. Malli korjaukset-20261218/alasivut/ylapalkki-ja-alaosa-ehdotus.jpg, sama kuin hubissa.
 * Nykyinen sivu tunnistetaan myös, kun osoite päättyy kauttaviivaan (SAANNOT.md kohta 60).
 */
const LINKKI = 'relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-sm transition-colors xl:text-[15px]';
const NYT = `${LINKKI} font-extrabold text-[#002F6C] before:absolute before:inset-x-0 before:bottom-1 before:h-[3px] before:rounded-full before:bg-[#DB2777]`;
const MUU = `${LINKKI} font-semibold text-[#1E3557] hover:text-[#002F6C]`;
const VALIKKO = 'absolute left-0 top-full mt-3 max-h-[calc(100vh-6rem)] w-72 overflow-y-auto rounded-2xl border border-[#B9CCE4] bg-white p-2 shadow-[0_30px_70px_-24px_rgb(0_47_108/0.5)]';
const RIVI = 'block rounded-lg px-3 py-2 text-[15px] font-semibold text-[#0F172A] hover:bg-[#E4EDF8]';
const KAIKKI = 'block rounded-lg px-3 py-2 text-[15px] font-bold text-[#BE185D] hover:bg-[#FDF2F8]';
/** Kielivalikko samoissa sinisissä sävyissä kuin muu palkki (kanoninen LanguageMenu on harmaa vaalealla pohjalla). */
const KIELET = '[&>button]:!border-[#B9CCE4] [&>button]:!bg-[#F1F6FC] [&>button]:!text-[#002F6C] [&_[aria-selected=true]>a]:!bg-[#E4EDF8]';

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<null | 'destinations' | 'categories'>(null);
  const dropRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].nav;

  // Accessibility aria translations (KO/FR/IT/NL screen-reader leaks fix).
  const ariaToggleMenu = pick(lang,
    'Toggle menu', 'Avaa/sulje valikko', 'Menü umschalten', 'メニューを開閉する', 'Alternar menú',
    'Alternar menu', '切换菜单', '메뉴 열기/닫기', 'Basculer le menu', 'Apri/chiudi menu', 'Menu wisselen', 'Öppna/stäng menyn');

  useEffect(() => { setOpen(false); setDrop(null); }, [pathname]);


  useEffect(() => {
    if (!drop) return;
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDrop(null);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrop(null); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [drop]);

  const nyt = { home: samePath(pathname, to('/')), destinations: pathname.includes('/destinations'), categories: pathname.includes('/categories'), fishing: samePath(pathname, to('/fishing')), about: samePath(pathname, to('/about')) };
  const linkki = (k: keyof typeof nyt) => ({ className: nyt[k] ? NYT : MUU, 'aria-current': nyt[k] ? ('page' as const) : undefined });
  const puhelin = (k: keyof typeof nyt) => `flex min-h-12 items-center border-b border-[#D5E0EE] text-base ${nyt[k] ? 'font-extrabold text-[#002F6C]' : 'font-semibold text-[#0F172A]'}`;

  return (
    // 🔴 20.9.2026: juurielementti <nav> → <header>. Verkoston uusi navi-portti etsii
    // sivun ylätunnisteen <header>-maamerkistä (hubin merkintätapa) eikä löytänyt sitä
    // täältä: 36 löydöstä, 12 kieltä × 3 leveyttä, kaikki "<header> puuttuu".
    // <header> on oikea maamerkki sivun ylätunnisteelle; linkkirivi sen sisällä on <nav>.
    <header className="fixed inset-x-0 top-0 z-50 bg-white text-[#0F172A] shadow-[0_14px_30px_-22px_rgb(0_47_108/0.55)] after:absolute after:inset-x-0 after:-bottom-[3px] after:h-[3px] after:bg-[#002F6C]">
      <div className="lv-navrivi max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-8 h-16 flex items-center justify-between">
        <div className="lv-navvasen flex items-center gap-3 sm:gap-5 shrink-0">
          <EcosystemMenu lang={lang} currentDomain="laplandactivities.fi" variant="valko" />
          <div className="lv-wm-paikka">
            <Link to={to('/')} className="flex items-center min-h-11" aria-label={HOME_LABEL[lang] ?? HOME_LABEL.en}>
              {/* 🔴 lg:text-2xl: 1024 px:ssä koko rivi (sanamerkki + 5 linkkiä + kielivalitsin +
                  CTA) on kortilla. 30 px:n sanamerkki työnsi "Varaa nyt" -painikkeen 9 px yli
                  palstan oikean reunan (mitattu 20.9.2026). Täysi koko palaa xl:stä ylöspäin. */}
              <span translate="no" className="notranslate lv-wm font-heading tracking-wide text-2xl sm:text-3xl lg:text-2xl xl:text-3xl" data-lv-sanamerkki="" style={WM_STYLE}>
                {/* VIRALLINEN sanamerkki (Vesa 14.11.2026; yläpalkki 15.11.2026 "sama leveys kuin nyt"): piirros ./lvSanamerkki.ts,
                    leveys = entisen tekstin leveys, osat perivät entiset värinsä (currentColor). Teksti ruudunlukijalle ja hakukoneelle. */}
                <svg viewBox={LV_SANAMERKKI_PIENI.viewBox} aria-hidden="true" focusable="false" style={{ width: `${LV_SANAMERKKI_PIENI.leveysEm}em`, height: 'auto', display: 'inline-block', verticalAlign: 'middle', overflow: 'visible' }}>
                  <path className="text-vibe-pink" fill="currentColor" fillRule="evenodd" d={LV_SANAMERKKI_PIENI.d[0]} />
                  <path className="text-[#0F172A]" fill="currentColor" fillRule="evenodd" d={LV_SANAMERKKI_PIENI.d[1]} />
                  <path className="text-vibe-pink" fill="currentColor" fillRule="evenodd" d={LV_SANAMERKKI_PIENI.d[2]} />
                </svg>
                <span className="sr-only">#LAPLANDACTIVITIES</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop nav only from lg up — at md (768-1023px) the full item row is
            ~230px wider than the viewport (wide Bebas logo + 5 links + lang + CTA),
            so tablets get the mobile hamburger instead.
            🔴 20.9.2026: "Kohteet" → "Matkakohteet" kasvatti riviä ~43 px, ja 1024 px:ssä
            sanamerkin oikea reuna ja ensimmäinen linkki koskettivat toisiaan (mitattu:
            molemmat x=373). ml-6 erottaa logon linkeistä, ja linkkiväli kiristettiin
            lg:llä, jotta rivi mahtuu ilman että xl muuttuu. */}
        {/* 🔴 Jokainen linkki min-h-11 (44 px): navi-portti mittasi tasaiset <Link>-linkit
            20 px korkeiksi 12 kielellä × 3 leveydellä (108 löydöstä 20.9.2026). Pudotusvalikot
            olivat jo inline-flex eivätkä osuneet mittaan. Ylätunniste on 64 px, joten 44 px mahtuu. */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-2.5 xl:gap-6 ml-4 xl:ml-10" ref={dropRef}>
          <Link
            to={to('/')}
            {...linkki('home')}
          >
            {c.home}
          </Link>

          {/* Destinations dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setDrop(drop === 'destinations' ? null : 'destinations')}
              aria-expanded={drop === 'destinations'}
              aria-haspopup="true"
              {...linkki('destinations')}
            >
              {c.destinations} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${drop === 'destinations' ? 'rotate-180' : ''}`} />
            </button>
            {drop === 'destinations' && (
              <div className={VALIKKO}>
                <Link to={to('/destinations')} className={KAIKKI}>{c.allDestinations}</Link>
                <div className="my-1 border-t border-[#D5E0EE]" />
                {destinations.map((raw) => {
                  const d = localizeDestination(raw, lang);
                  return (
                  <Link
                    key={d.slug}
                    to={to(`/destinations/${d.slug}`)}
                    className={RIVI}
                  >
                    {d.name}
                    <span className="block text-[13px] font-normal leading-snug text-[#334155]">{d.tagline}</span>
                  </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Categories dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setDrop(drop === 'categories' ? null : 'categories')}
              aria-expanded={drop === 'categories'}
              aria-haspopup="true"
              {...linkki('categories')}
            >
              {c.categories} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${drop === 'categories' ? 'rotate-180' : ''}`} />
            </button>
            {drop === 'categories' && (
              <div className={VALIKKO}>
                <Link to={to('/categories')} className={KAIKKI}>{c.allCategories}</Link>
                <div className="my-1 border-t border-[#D5E0EE]" />
                {categories.map((raw) => {
                  const cat = localizeCategory(raw, lang);
                  return (
                  <Link
                    key={cat.slug}
                    to={to(`/categories/${cat.slug}`)}
                    className={RIVI}
                  >
                    {cat.name}
                  </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to={to('/fishing')}
            {...linkki('fishing')}
          >
            {c.fishing}
          </Link>

          <Link
            to={to('/about')}
            {...linkki('about')}
          >
            {c.about}
          </Link>

          <LanguageSwitcher tone="light" className={KIELET} />

          <AffiliateCTA
            partner="activities"
            sid="nav_browse"
            destination="lappi-suomi-l2652"
            className="whitespace-nowrap rounded-full border-[1.5px] border-[#002F6C] bg-white px-4 py-2 text-sm font-bold text-[#002F6C] transition-colors hover:bg-[#E4EDF8] xl:px-5"
          >
            <span className="xl:hidden">{c.bookCtaShort}</span>
            <span className="hidden xl:inline">{c.bookCta}</span>
          </AffiliateCTA>
        </nav>

        <div className="lg:hidden flex items-center gap-2">
          <LanguageSwitcher tone="light" className={KIELET} />
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-[#002F6C]"
            aria-label={ariaToggleMenu}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="relative z-10 max-h-[calc(100dvh-4.2rem)] overflow-y-auto border-t border-[#D5E0EE] bg-white px-4 pb-6 pt-1 shadow-[0_34px_40px_-24px_rgb(0_47_108/0.5)] lg:hidden">
          <Link to={to('/')} className={puhelin('home')}>{c.home}</Link>

          <details className="border-b border-[#D5E0EE] [&[open]_summary_svg]:rotate-180">
            <summary className={`flex min-h-12 cursor-pointer list-none items-center justify-between text-base [&::-webkit-details-marker]:hidden ${nyt.destinations ? 'font-extrabold text-[#002F6C]' : 'font-semibold text-[#0F172A]'}`}>
              {c.destinations} <ChevronDown className="h-5 w-5 text-[#002F6C] transition-transform" aria-hidden="true" />
            </summary>
            <div className="pb-3 pl-3">
              <Link to={to('/destinations')} className="flex min-h-11 items-center text-[15px] font-bold text-[#BE185D]">{c.allDestinations}</Link>
              {destinations.map((raw) => {
                const d = localizeDestination(raw, lang);
                return (
                <Link key={d.slug} to={to(`/destinations/${d.slug}`)} className="flex min-h-11 items-center text-[15px] text-[#0F172A]">
                  {d.name}
                </Link>
                );
              })}
            </div>
          </details>

          <details className="border-b border-[#D5E0EE] [&[open]_summary_svg]:rotate-180">
            <summary className={`flex min-h-12 cursor-pointer list-none items-center justify-between text-base [&::-webkit-details-marker]:hidden ${nyt.categories ? 'font-extrabold text-[#002F6C]' : 'font-semibold text-[#0F172A]'}`}>
              {c.categories} <ChevronDown className="h-5 w-5 text-[#002F6C] transition-transform" aria-hidden="true" />
            </summary>
            <div className="pb-3 pl-3">
              <Link to={to('/categories')} className="flex min-h-11 items-center text-[15px] font-bold text-[#BE185D]">{c.allCategories}</Link>
              {categories.map((raw) => {
                const cat = localizeCategory(raw, lang);
                return (
                <Link key={cat.slug} to={to(`/categories/${cat.slug}`)} className="flex min-h-11 items-center text-[15px] text-[#0F172A]">
                  {cat.name}
                </Link>
                );
              })}
            </div>
          </details>

          <Link to={to('/fishing')} className={puhelin('fishing')}>{c.fishing}</Link>

          <Link to={to('/about')} className={puhelin('about')}>{c.about}</Link>

          <AffiliateCTA
            partner="activities"
            sid="mobile_nav_browse"
            destination="lappi-suomi-l2652"
            className="mt-4 block rounded-full bg-[#DB2777] px-5 py-3 text-center text-base font-bold text-white hover:bg-[#BE185D]"
          >
            {c.bookCta}
          </AffiliateCTA>
        </div>
      )}
    </header>
  );
}
