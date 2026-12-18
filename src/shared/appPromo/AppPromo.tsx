/**
 * Verkoston appimainos, shared/appPromo/. Kanoninen lv-opsissa, jokaisella sivustolla tavu tavulta sama vendoroitu
 * kopio src/shared/appPromo/ (gate:apppromo-kopiot). Sivuston oma src/components/AppPromo.tsx on ohut kääre, joka
 * valitsee aiheen (focus).
 *
 *  AppPromoHero   kiinteä lohko sivuston oman sisällön jälkeen. Sama kolmen puhelimen mainos kuin laplandvibes.comin
 *                 etusivulla: tummansininen kortti, Schibsted, appin uudet ruudut.
 *  AppPromoNudge  muilla sivuilla pieni kutsu alareunassa (AlaKutsu), vasta ensimmäisen ruudun jälkeen.
 *
 * 🔴 Muotoa ei vaihdeta ilman Vesan pyyntöä (Vesa 18.12.2026: "eikö meidän appimainos itsessään ole jo aika hyvä?",
 * SAANNOT.md kohta 59). Säilyvät päätökset:
 *  - Jokainen hyöty on appin oikea näkymä: otsake on välilehden nimi, rivi kertoo mitä siellä on, linkki on syvälinkki
 *    samaan näkymään (oma Umami-pinta promo_<näkymä>).
 *  - Näkymä on koko appiruutu kuvasuhteessaan 480 × 1039, myös alapalkki.
 *  - Kortin leveys ratkaisee asettelun, ei ikkunan: .lvap on container-kysely, jokainen raja on kortin leveys.
 *      alle 560 px   otsikko, kolme näkymää rinnakkain nimineen, nappi koko leveydeltä. Enintään noin puhelimen ruudullinen.
 *      560–899 px    kolme näkymää rinnakkain, alla nappi ja QR.
 *      vähintään 900 logo ja otsikko koko leveydellä, alla vasen palsta (johdanto, nappi, QR) ja kolme näkymää.
 *  - QR vain hiiriruudulla (pointer: fine), koska appi avautuu puhelimella ja tabletilla suoraan.
 *  - Otsikko katkeaa ensisijaisesti kysymyksen jälkeen.
 * 🔴 TYYLIT OVAT TÄSSÄ TIEDOSTOSSA, EI TAILWINDISSA: kortti on 28 sivustolla, joista osa on Tailwind v3:lla. Kortti ei lue
 * sivuston tokeneita, joten se ei rikkoudu sivustoittain. Luokat lvap-etuliitteellä.
 * 🔴 KUVAT: /images/app-promo/<näkymä>-<kieli>.webp ovat appin oikeita näkymiä lukijan kielellä (lv-ops
 * scripts/app_promo_shots.mjs). Luvut tulevat ../appStats.ts:stä.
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
  return <><span className="lvap-s"><Phr text={eka} /></span>{raja}<span className="lvap-s"><Phr text={toka} /></span></>;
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

const CSS = `
.lvap{width:100%;margin:32px 0;font-family:'Schibsted Grotesk','DM Sans',system-ui,sans-serif;color:#F9FAFB;container-type:inline-size}
.lvap *{box-sizing:border-box}
.lvap-card{position:relative;overflow:hidden;border-radius:24px;background:linear-gradient(120deg,#002F6C 0,#0A2A5C 48%,#0F172A 100%);box-shadow:0 2px 6px rgb(15 23 42 / .1),0 22px 48px -18px rgb(0 47 108 / .55);padding:20px}
.lvap-in{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
.lvap-title,.lvap-lead,.lvap-lab,.lvap-line,.lvap-feat{overflow-wrap:break-word}
.lvap-lockup{margin:0;display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;row-gap:2px}
.lvap-wm{font-family:'Bebas Neue','Arial Narrow',sans-serif;font-size:22px;line-height:1;letter-spacing:.025em;color:#F9FAFB}
.lvap-wm b{font-weight:400;color:#EC4899}
.lvap-slogan{font-size:14px;color:rgba(249,250,251,.75)}
.lvap-title{margin:10px 0 0;font-family:inherit;font-weight:740;font-size:26px;line-height:1.1;letter-spacing:-.028em;text-shadow:none;color:#F9FAFB;text-wrap:balance;text-transform:none}
.lvap-cjk .lvap-title,.lvap-cjk .lvap-lab{word-break:keep-all;overflow-wrap:anywhere;letter-spacing:0;line-height:1.24;font-weight:700}
.lvap-cjk .lvap-title{font-size:24px}
.lvap-s{display:inline-block}
.lvap-col{min-width:0}
.lvap-lead{margin:12px 0 0;max-width:60ch;font-size:15px;line-height:1.6;color:rgba(249,250,251,.85);text-wrap:pretty}
.lvap-phone{position:relative;flex-shrink:0;display:block;padding:4px;border-radius:15%/7%;border:1px solid rgba(255,255,255,.22);background:#05080F;box-shadow:0 22px 44px -14px rgba(0,0,0,.8)}
.lvap-phone img{display:block;width:100%;height:auto;aspect-ratio:480/1039;border-radius:12.5%/6%;margin:0;max-width:none}
.lvap-a{display:flex;align-items:center;gap:16px}
.lvap-a .lvap-phone{width:146px;width:clamp(96px,calc(100cqi - 212px),176px)}
.lvap-list{margin:0;padding:0;list-style:none;min-width:0;flex:1}
.lvap-list li{margin:0;padding:0;border-top:1px solid rgba(255,255,255,.1)}
.lvap-list li:last-child{border-bottom:1px solid rgba(255,255,255,.1)}
.lvap .lvap-b a:hover{color:#F9FAFB}
.lvap-txt{min-width:0;flex:1}
.lvap-lab{display:block;font-size:17.5px;font-weight:700;line-height:1.25;letter-spacing:-.014em;color:#F9FAFB}
.lvap-line{display:block;margin-top:3px;font-size:15px;line-height:1.4;color:rgba(249,250,251,.8);text-wrap:pretty}
.lvap-feat{display:block;padding:10px 0;font-size:15px;line-height:1.45;color:rgba(249,250,251,.85)}
.lvap-chev{flex-shrink:0;width:16px;height:16px;margin-top:2px;color:#BAE6FD;transition:transform .2s cubic-bezier(.22,1,.36,1)}
.lvap-b{display:none;margin:0;padding:0;list-style:none}
.lvap-b li{margin:0;padding:0;min-width:0}
.lvap-b a{display:block;color:#F9FAFB;text-decoration:none}
.lvap-b .lvap-phone{width:100%}
.lvap-b a:hover .lvap-chev{transform:translateX(2px)}
.lvap-b .lvap-lab{margin-top:14px;display:flex;align-items:center;gap:4px}
.lvap-side{display:none}
.lvap-act{display:grid;gap:16px}
.lvap-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;border-radius:9999px;background:linear-gradient(#EA3888,#DB2777 20%,#C41C67);padding:14px 28px;font-family:'Schibsted Grotesk','DM Sans',system-ui,sans-serif;font-size:16px;font-weight:700;line-height:1.2;color:#fff;text-decoration:none;text-shadow:0 1px 2px rgb(110 10 55 / .55);box-shadow:inset 0 1px 0 rgb(255 255 255 / .42),0 14px 24px -12px rgba(2,6,23,.75);transition:transform .15s ease}
.lvap-cta:hover{background:linear-gradient(#D02471,#BE185D 24%,#A3124F);color:#fff}
.lvap-cta:active{transform:scale(.98)}
.lvap-cta svg{width:20px;height:20px;flex-shrink:0}
.lvap-note{margin:10px 0 0;font-size:14px;line-height:1.45;color:rgba(249,250,251,.75);text-wrap:pretty}
.lvap-more{display:inline-flex;align-items:center;gap:4px;margin:10px 0 0;min-height:44px;font-size:15px;font-weight:600;line-height:1.3;color:#BAE6FD;text-decoration:underline;text-decoration-color:rgba(186,230,253,.45);text-underline-offset:3px}
.lvap-more:hover{color:#FBCFE8;text-decoration-color:rgba(251,207,232,.8)}
.lvap-more svg{width:16px;height:16px;flex-shrink:0}
.lvap-qr{display:none;align-items:center;gap:16px;flex-shrink:0;padding:12px 20px 12px 12px;border-radius:22px;border:1px solid rgba(255,255,255,.14);background:rgba(15,23,42,.4)}
.lvap-qr img{display:block;flex-shrink:0;width:120px;height:120px;border-radius:14px;background:#fff;padding:9px;box-shadow:0 12px 24px -8px rgba(0,0,0,.5);margin:0}
.lvap-qr span{max-width:156px;font-size:15px;font-weight:600;line-height:1.4;color:rgba(249,250,251,.88);text-wrap:pretty}
.lvap-wide{display:none}
.lvap a:focus-visible{outline:2px solid #BAE6FD;outline-offset:3px;border-radius:12px}
@container (max-width:559.98px){
 .lvap-card{padding:20px 16px 10px}
 .lvap-in{gap:16px}
 .lvap-txt0{text-align:center}
 .lvap-lockup{justify-content:center}
 .lvap-lead{margin:10px auto 0;text-align:left;line-height:1.5}
 .lvap-b{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 .lvap-b .lvap-phone{padding:3px}
 .lvap-b .lvap-lab{display:block;margin-top:8px;font-size:15px;line-height:1.2;text-align:center;text-wrap:balance}
 .lvap-b .lvap-chev,.lvap-b .lvap-line{display:none}
 .lvap-note{margin:10px auto 0;width:fit-content;max-width:100%;text-align:center;text-wrap:balance}
 .lvap-more{display:flex;justify-content:center;margin-top:2px;text-align:center}
 .lvap-a{flex-direction:column;align-items:stretch;gap:14px}
 .lvap-a .lvap-phone{align-self:center;width:clamp(120px,38cqi,150px)}
 .lvap-list{width:100%}
}
@container (max-width:319.98px){
 .lvap-card{padding:16px 12px 8px}
 .lvap-title{font-size:23px}
 .lvap-b{gap:8px}
 .lvap-b .lvap-lab{font-size:14px}
}
@container (min-width:560px){
 .lvap-card{padding:28px}
 .lvap-title{font-size:31px}
 .lvap-cjk .lvap-title{font-size:29px}
 .lvap-in{gap:24px}
 .lvap-three .lvap-b{display:grid;grid-template-columns:repeat(3,minmax(0,224px));justify-content:space-between;gap:20px}
 .lvap-act{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}
 .lvap-act .lvap-ctaw{flex:1 1 260px;min-width:0}
 .lvap-act .lvap-qr{flex-direction:column;gap:10px;padding:12px;text-align:center}
 .lvap-act .lvap-qr img{width:104px;height:104px;padding:8px}
 .lvap-act .lvap-qr span{max-width:128px;font-size:14px}
 .lvap-cta{width:auto;font-size:18px;white-space:nowrap}
}
@container (min-width:680px){
 .lvap-title{font-size:35px}
 .lvap-cjk .lvap-title{font-size:32px}
 .lvap-one .lvap-in{grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:32px}
 .lvap-one .lvap-a .lvap-phone{display:none}
 .lvap-one .lvap-side{display:flex;flex-direction:column;align-items:center;gap:20px;grid-row:1/span 3;grid-column:2}
 .lvap-one .lvap-side .lvap-phone{width:196px}
 .lvap-one .lvap-side .lvap-qr{flex-direction:column;padding:12px;text-align:center}
 .lvap-one .lvap-side .lvap-qr span{max-width:144px}
 .lvap-one .lvap-act{justify-content:flex-start}
}
@container (min-width:720px){
 .lvap-act .lvap-qr{flex-direction:row;gap:16px;padding:12px 20px 12px 12px;text-align:left}
 .lvap-act .lvap-qr img{width:120px;height:120px;padding:9px}
 .lvap-act .lvap-qr span{max-width:156px;font-size:15px}
}
@media (pointer:fine){@container (min-width:560px){.lvap-qr{display:flex}}}
@container (min-width:900px){
 .lvap-card{padding:36px}
 .lvap-title{font-size:40px}
 .lvap-lead{font-size:16px}
 .lvap-three .lvap-in{grid-template-columns:minmax(0,1fr) auto;column-gap:40px;row-gap:0}
 .lvap-three .lvap-txt0{display:contents}
 .lvap-three .lvap-lockup,.lvap-three .lvap-title{grid-column:1/-1}
 .lvap-three .lvap-col{grid-column:1;grid-row:3;margin-top:28px;display:flex;flex-direction:column}
 .lvap-three .lvap-lead{margin-top:0}
 .lvap-three .lvap-b{grid-column:2;grid-row:3;margin-top:28px;grid-template-columns:repeat(3,clamp(150px,calc((100cqi - 492px) / 3),224px));justify-content:start;gap:20px}
 .lvap-three .lvap-narrow{display:none}
 .lvap-three .lvap-col{justify-content:space-between;align-items:flex-start;gap:28px}
 .lvap-three .lvap-wide{display:contents}
 .lvap-one .lvap-side{flex-direction:row}
 .lvap-one .lvap-side .lvap-phone{width:220px}
 .lvap-qr img{width:140px;height:140px;padding:10px}
}
@container (min-width:1100px){
 .lvap-title{font-size:46px}
 .lvap-lead{font-size:18px}
 .lvap-qr img{width:152px;height:152px}
 .lvap-qr span{font-size:15px}
}
@container (max-width:899.98px){.blog-sheet .lvap-lead,.nw-sheet .lvap-lead{font-size:16px}}
.blog-sheet .lvap-note,.nw-sheet .lvap-note{font-size:16px;color:rgba(249,250,251,.85)}
@media (prefers-reduced-motion:reduce){.lvap-chev,.lvap-cta{transition:none}}
`;

function Merkki() {
  return <p translate="no" className="lvy-merkki notranslate"><b>#</b>LAPLAND<b>VIBES</b> APP</p>;
}

type Props = { focus: Focus; placement?: string };

function Lockup() {
  return (
    <p className="lvap-lockup">
      <span translate="no" className="lvap-wm notranslate"><b>#</b>LAPLAND<b>VIBES</b> APP</span>
      <span lang="en" className="lvap-slogan">Everything Lapland.</span>
    </p>
  );
}

function Phone({ screen, lang, alt }: { screen: Screen; lang: string; alt: string }) {
  return (
    <span className="lvap-phone">
      <img src={shotSrc(screen, lang)} alt={alt} width={480} height={1039} loading="lazy" decoding="async" />
    </span>
  );
}

function Qr({ c }: { c: Copy }) {
  return (
    <div className="lvap-qr">
      <img src={QR_SRC} alt="" width={144} height={144} loading="lazy" />
      <span>{c.scan}</span>
    </div>
  );
}

/** Kiinteä lohko sivulla (ja laplandvisitin sää- ja hätäsivujen yksiköt: focus aurora / emergency). */
export function AppPromoHero({ focus, placement = 'hero' }: Props) {
  const { pathname } = useLocation();
  const lang = localeFromPath(pathname);
  const c = copyFor(lang);
  const screens = FOCUS_SCREENS[focus];
  const unit = focus === 'aurora' || focus === 'emergency' ? (UNIT_COPY[focus][lang] ?? UNIT_COPY[focus].en) : null;
  const title = unit ? unit.title : c.title[focus as TextFocus];
  const lead = unit ? unit.lead : c.lead;
  const note = unit ? `${c.note} ${unit.note}` : c.note;
  const surface = unit ? focus : 'promo';
  const label = (s: Screen) => (s === 'aurora' ? (unit?.title ?? '') : plain(c.screens[s][0]));
  const one = screens.length === 1;

  const cta = (
    <div className="lvap-ctaw">
      <a href={appUrl(unit ? SCREEN_TAB[screens[0]] : '', 'cta')} data-umami-event="app_cta" data-umami-event-surface={surface} onClick={() => track(placement)} className="lvap-cta">
        <Download aria-hidden />
        {c.cta}
      </a>
      <p className="lvap-note">{note}</p>
      <a href={articleUrl(lang)} data-umami-event="app_article" data-umami-event-surface={surface} className="lvap-more">
        {c.more}
        <ChevronRight aria-hidden />
      </a>
    </div>
  );

  return (
    <section className={`lvap not-prose ${one ? 'lvap-one' : 'lvap-three'}${CJK.has(lang) ? ' lvap-cjk' : ''}`} aria-label={plain(title)}>
      <style>{CSS}</style>
      <div className="lvap-card">
        <div className="lvap-in">
          <div className="lvap-txt0" style={{ minWidth: 0 }}>
            <Lockup />
            <h2 className="lvap-title"><Lauseet text={title} /></h2>
            <div className="lvap-col">
              <p className="lvap-lead">{lead}</p>
              {!one && (
                <div className="lvap-wide">
                  {cta}
                  <Qr c={c} />
                </div>
              )}
            </div>
          </div>

          {/* Yksi näkymä (revontulet, hätänumerot): kuva ja hyödyt. Leveämmässä kortissa kuva on sivupalstassa. */}
          {unit && (
            <div className="lvap-a">
              <Phone screen={screens[0]} lang={lang} alt={`${c.alt}: ${label(screens[0])}`} />
              <ul className="lvap-list">{unit.features.map((f) => <li key={f}><span className="lvap-feat">{f}</span></li>)}</ul>
            </div>
          )}

          {!one && (
            <ul className="lvap-b">
              {screens.map((s) => (
                <li key={s}>
                  <a href={appUrl(SCREEN_TAB[s], s)} data-umami-event="app_cta" data-umami-event-surface={`promo_${s}`} onClick={() => track(`${placement}_${s}`)}>
                    <Phone screen={s} lang={lang} alt={`${c.alt}: ${label(s)}`} />
                    <span className="lvap-lab">
                      <Phr text={c.screens[s as Exclude<Screen, 'aurora'>][0]} />
                      <ChevronRight aria-hidden className="lvap-chev" />
                    </span>
                    <span className="lvap-line">{fill(c.screens[s as Exclude<Screen, 'aurora'>][1])}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          {one && (
            <div className="lvap-side">
              <Phone screen={screens[0]} lang={lang} alt={`${c.alt}: ${label(screens[0])}`} />
              <Qr c={c} />
            </div>
          )}

          <div className={`lvap-act${one ? '' : ' lvap-narrow'}`}>
            {cta}
            {!one && <Qr c={c} />}
          </div>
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
