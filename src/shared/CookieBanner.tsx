import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ensiruutuOhi, useVaraTila, vapaaKohta, type Kohta } from './ruutu';
import './perhe.css';

/**
 * Verkoston evästekortti: pieni valkoinen kortti, jossa Suomen lippu liehuu salossa. Sama jokaisella sivustolla,
 * vain consentKey vaihtuu.
 *
 * Kortti ei peitä ensimmäisen ruudun tekstiä eikä nappeja (Vesa 18.12.2026, verkosto-kuntoon/SAANNOT.md kohta 8).
 * Jos ruudulla on tyhjä kohta, kortti tulee heti siihen. Muuten se odottaa, kunnes lukija vierittää ensimmäisen ruudun ohi.
 * Odottaminen ei riko suostumusta: mitään suostumusta vaativaa ei ladata ennen kuin kävijä on valinnut.
 * Odotuksen ajan kortti on sivulla näkymättömänä ([data-lv-cookie-prompt="odottaa"]), jotta muut kutsut eivät tule ennen
 * evästevalintaa.
 */

/**
 * Optional dictionary of UI strings for the cookie banner. Pass `dict` to
 * localise the four user-visible strings (label, body, decline, accept). If
 * omitted, English defaults are used (backwards-compatible).
 *
 * Common usage: pick the right entry from `COOKIE_BANNER_LOCALES` based on
 * the current URL locale, e.g. `<CookieBanner dict={COOKIE_BANNER_LOCALES[lang]} />`.
 */
export interface CookieBannerDict {
  label?: string;       // "Cookies" eyebrow
  body?: string;        // "We use cookies to improve your experience."
  policyLink?: string;  // "Cookie Policy"
  decline?: string;     // "Decline"
  accept?: string;      // "Accept"
  ariaLabel?: string;   // dialog aria-label, e.g. "Cookie consent"
}

/**
 * Built-in 12-language translations matching the LaplandVibes ecosystem
 * (en, fi, de, ja, es, pt-BR, zh-CN, ko, fr, it, nl, sv). Use these as either
 * `dict` directly, or as the source for per-site overrides.
 *
 * Legally important: this banner is the FIRST consent prompt a non-English
 * visitor sees. Showing English copy on /kr /fr /it /nl /sv is a GDPR + ePrivacy
 * problem (consent must be given in a language the user understands).
 */
export const COOKIE_BANNER_LOCALES: Record<string, Required<CookieBannerDict>> = {
  en:      { label: 'Cookies',  body: 'We use cookies to improve your experience.',         policyLink: 'Cookie Policy', decline: 'Decline',  accept: 'Accept',    ariaLabel: 'Cookie consent' },
  fi:      { label: 'Evästeet', body: 'Käytämme evästeitä parantaaksemme käyttökokemustasi.', policyLink: 'Evästekäytäntö', decline: 'Hylkää',   accept: 'Hyväksy',   ariaLabel: 'Evästeiden hyväksyntä' },
  de:      { label: 'Cookies',  body: 'Wir verwenden Cookies, um Ihr Erlebnis zu verbessern.', policyLink: 'Cookie-Richtlinie', decline: 'Ablehnen', accept: 'Akzeptieren', ariaLabel: 'Cookie-Einwilligung' },
  ja:      { label: 'クッキー', body: '体験を向上させるためにクッキーを使用しています。',           policyLink: 'クッキーポリシー', decline: '拒否',     accept: '同意する',  ariaLabel: 'クッキーの同意' },
  es:      { label: 'Cookies',  body: 'Utilizamos cookies para mejorar su experiencia.',     policyLink: 'Política de Cookies', decline: 'Rechazar', accept: 'Aceptar',   ariaLabel: 'Consentimiento de cookies' },
  'pt-BR': { label: 'Cookies',  body: 'Usamos cookies para melhorar sua experiência.',        policyLink: 'Política de Cookies', decline: 'Recusar',  accept: 'Aceitar',   ariaLabel: 'Consentimento de cookies' },
  'zh-CN': { label: 'Cookie',   body: '我们使用 Cookie 来改善您的体验。',                       policyLink: 'Cookie 政策',  decline: '拒绝',     accept: '接受',      ariaLabel: 'Cookie 同意' },
  ko:      { label: '쿠키',     body: '더 나은 경험을 위해 쿠키를 사용합니다.',                  policyLink: '쿠키 정책',    decline: '거부',     accept: '동의',      ariaLabel: '쿠키 동의' },
  fr:      { label: 'Cookies',  body: 'Nous utilisons des cookies pour améliorer votre expérience.', policyLink: 'Politique des cookies', decline: 'Refuser',  accept: 'Accepter',  ariaLabel: 'Consentement aux cookies' },
  it:      { label: 'Cookie',   body: 'Utilizziamo i cookie per migliorare la Sua esperienza.', policyLink: 'Informativa sui Cookie', decline: 'Rifiuta',  accept: 'Accetta',   ariaLabel: 'Consenso ai cookie' },
  nl:      { label: 'Cookies',  body: 'We gebruiken cookies om uw ervaring te verbeteren.',   policyLink: 'Cookiebeleid', decline: 'Weigeren', accept: 'Accepteren', ariaLabel: 'Cookietoestemming' },
  sv:      { label: 'Cookies',  body: 'Vi använder cookies för att förbättra din upplevelse.', policyLink: 'Cookiepolicy', decline: 'Avvisa',   accept: 'Acceptera', ariaLabel: 'Samtycke till cookies' },
};

const DEFAULT_DICT: Required<CookieBannerDict> = COOKIE_BANNER_LOCALES.en;

interface CookieBannerProps {
  consentKey?: string;
  /**
   * Optional locale code (en | fi | de | ja | es | pt-BR | zh-CN | ko | fr | it | nl | sv).
   * When provided, the banner auto-picks copy from the built-in
   * `COOKIE_BANNER_LOCALES` table. Overridden by an explicit `dict`.
   */
  lang?: string;
  /** Explicit translation dictionary. Wins over `lang`. */
  dict?: CookieBannerDict;
  /**
   * Optional locale-prefixed cookie-policy path, e.g. `/kr/cookie-policy`.
   * Defaults to `/cookie-policy`. Pass this when the site uses locale URL
   * prefixes so the consent link doesn't dump the visitor back to English.
   */
  policyHref?: string;
}

const OMA = '.lvy-evaste';

export default function CookieBanner({
  consentKey = 'laplandvibes_cookie_consent',
  lang,
  dict,
  policyHref,
}: CookieBannerProps) {
  // Keep the policy link in the visitor's locale: derive the URL prefix from the
  // first path segment (fi/de/ja/es/br/cn/kr/fr/it/nl/sv) unless an explicit
  // policyHref is passed. A bare /cookie-policy would dump a /fr visitor to EN.
  const { pathname } = useLocation();
  const seg = pathname.split('/')[1] || '';
  const href = policyHref ?? (/^(fi|de|ja|es|br|cn|kr|fr|it|nl|sv)$/.test(seg) ? `/${seg}/cookie-policy` : '/cookie-policy');
  const D: Required<CookieBannerDict> = {
    ...DEFAULT_DICT,
    ...(lang && COOKIE_BANNER_LOCALES[lang] ? COOKIE_BANNER_LOCALES[lang] : {}),
    ...(dict ?? {}),
  };

  const [kysytaan, setKysytaan] = useState(false);
  const [poistuu, setPoistuu] = useState(false);
  const [kohta, setKohta] = useState<Kohta | null>(null);
  const [nakyvissa, setNakyvissa] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (localStorage.getItem(consentKey)) return;
    const t = window.setTimeout(() => setKysytaan(true), 1000);
    return () => window.clearTimeout(t);
  }, [consentKey]);

  // Sivun alussa kortti näkyy vain, jos sille on tyhjä kohta. Kun ensimmäinen ruutu on ohitettu, se näkyy aina. Niiden välissä
  // tila ei vaihdu, jottei kortti välkkyisi vierittäessä. Sivu täydentyy hetken (laiskat reitit, fontit, kuvat), joten haku
  // toistetaan. Odottava kortti on piirrettynä mutta näkymätön, jotta sen oikea korkeus tiedetään.
  useEffect(() => {
    if (!kysytaan) return;
    const katso = () => {
      const el = ref.current;
      if (!el) return;
      if (window.scrollY < 60) {
        const vapaa = vapaaKohta(el.offsetWidth, el.offsetHeight, window.innerWidth < 640 ? 10 : 20, OMA);
        setKohta(vapaa);
        setNakyvissa(vapaa !== null);
      } else if (ensiruutuOhi()) {
        setNakyvissa(true);
      }
    };
    katso();
    const ajat = [700, 1600, 3200].map((ms) => window.setTimeout(katso, ms));
    let viive = 0;
    const hetkenPaasta = () => { window.clearTimeout(viive); viive = window.setTimeout(katso, 120); };
    window.addEventListener('load', katso);
    window.addEventListener('resize', hetkenPaasta);
    window.addEventListener('scroll', hetkenPaasta, { passive: true });
    return () => {
      ajat.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(viive);
      window.removeEventListener('load', katso);
      window.removeEventListener('resize', hetkenPaasta);
      window.removeEventListener('scroll', hetkenPaasta);
    };
  }, [kysytaan, pathname]);
  useVaraTila(ref, kysytaan && nakyvissa);

  const valitse = (arvo: 'accepted' | 'declined') => {
    localStorage.setItem(consentKey, arvo);
    if (arvo === 'accepted') {
      const w = window as unknown as { gtag?: (...a: unknown[]) => void; lvLoadClarity?: () => void };
      w.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      // Istuntotallennus ladataan vasta tässä, jos sivusto on määritellyt sen portin index.html:ssään (vain hubi).
      w.lvLoadClarity?.();
    }
    setPoistuu(true);
    window.setTimeout(() => { setKysytaan(false); setPoistuu(false); }, 220);
  };

  if (!kysytaan) return null;

  return (
    <div
      ref={ref}
      // lv-sheet ja lv-banner: lv-opsin mittarit piilottavat kortin näillä nimillä.
      className="lv-sheet lv-banner lvy lvy-evaste"
      role="dialog"
      aria-label={D.ariaLabel}
      data-lv-cookie-prompt={nakyvissa ? 'true' : 'odottaa'}
      data-pois={poistuu || undefined}
      style={{
        visibility: nakyvissa ? undefined : 'hidden',
        ...(kohta && window.innerWidth >= 640 ? { left: kohta.vasen, bottom: kohta.alas } : {}),
      }}
    >
      <span className="lvy-lippu" aria-hidden="true"><i /></span>
      <p>{D.body} <Link to={href}>{D.policyLink}</Link></p>
      <div className="lvy-evaste-napit">
        <button type="button" className="lvy-nappi lvy-nappi--toinen" onClick={() => valitse('declined')}>{D.decline}</button>
        <button type="button" className="lvy-nappi lvy-nappi--sini" onClick={() => valitse('accepted')}>{D.accept}</button>
      </div>
    </div>
  );
}
