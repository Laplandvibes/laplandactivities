import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Anchor, ArrowDown, ArrowUp, Bug, CalendarDays, Check, ChevronDown, ClipboardCheck, Clock, Coffee, Drill, Fish, FishingHook, FishingRod, Map as Kartta, MapPin, Ruler, Shirt, Snowflake, Sun, Users, Waves, X } from 'lucide-react';
import AffiliateCTA from '../AffiliateCTA';
import PhotoCredit from '../PhotoCredit';
import { Kysymykset, Nuoli, OsionOtsikko } from '../osat/osat';
import { sidoLuvut as sidoYksikot } from '../osat/apu';
import { respImg } from '../../lib/respImg';
import { focalFor } from '../../data/images';
import { withReferral } from '../../lib/referral';
import { useLang, useLocalePath } from '../../i18n/useLang';
import { COPY } from '../../locales/copy';
import type { KalastusTekstit, KausiId, LajiId, Mitta, RantaId } from './tekstit';
import './kalastus.css';

/** Luku ja yksikkö, päiväväli (8.6.–25.8.), kellonaika ja itäaasialainen päivämäärä pysyvät yhdellä rivillä (sääntö 143). */
const sidoLuvut = (t: string) => sidoYksikot(t).replace(/(\d\.?)–(?=\d)/g, '$1\u2060–\u2060').replace(/\bklo (?=\d)/g, 'klo\u00a0').replace(/(\d) (?=(?:April|June|August|September|November|Apr|May|Aug|Sep|Nov|apr|mei|aug|sep|nov|ago)\b)/g, '$1\u00a0').replace(/([A-Za-z]{3})–(?=\d)/g, '$1\u2060–\u2060')
  .replace(/(\d)月(?=\d)/g, '$1\u2060月\u2060').replace(/(\d)日/g, '$1\u2060日').replace(/월 (?=\d)/g, '월\u00a0').replace(/(\d) (?=[月日])/g, '$1\u00a0').replace(/月 (?=\d)/g, '月\u00a0');

/**
 * Lajipiirrosten polku ja mitat. Polut ovat kokonaisina merkkijonoina, koska rakennus leimaa niihin version
 * (version-images.mjs) ja kuvan kohdistus haetaan samalla polulla.
 */
const KALAT: Record<string, { src: string; w: number; h: number }> = {
  lohi: { src: '/images/activities/fishing/kalat/lohi.webp', w: 1031, h: 344 },
  taimen: { src: '/images/activities/fishing/kalat/taimen.webp', w: 1077, h: 362 },
  harjus: { src: '/images/activities/fishing/kalat/harjus.webp', w: 873, h: 354 },
  nieria: { src: '/images/activities/fishing/kalat/nieria.webp', w: 1060, h: 396 },
  kuha: { src: '/images/activities/fishing/kalat/kuha.webp', w: 880, h: 341 },
  siika: { src: '/images/activities/fishing/kalat/siika.webp', w: 907, h: 363 },
  hauki: { src: '/images/activities/fishing/kalat/hauki.webp', w: 742, h: 238 },
  ahven: { src: '/images/activities/fishing/kalat/ahven.webp', w: 679, h: 321 },
  turska: { src: '/images/activities/fishing/kalat/turska.webp', w: 907, h: 303 },
  pallas: { src: '/images/activities/fishing/kalat/pallas.webp', w: 1022, h: 448 },
};
const LINKIT = {
  maksu: 'https://www.eraluvat.fi/kalastus/kalastonhoitomaksu',
  luvat: 'https://www.eraluvat.fi/kalastus/kalastusluvat',
  kartta: 'https://kalastusrajoitus.fi/',
  omakala: 'https://omakala.fi/',
  kyttyralohi: 'https://vieraslajit.fi/lajit/MX.52999',
  tornio: 'https://www.eraluvat.fi/kohteet/2502-tornionjoki-muonionjoki-konkamaeno-896',
  tenoSaannot: 'https://www.tenonkalatalousalue.fi/saadokset/',
  tenoKauppa: 'https://tenonkalaluvat.fi/',
  ounasjoki: 'https://ounasjoenkalatalousalue.fi/ounasjoen-kalastusluvat/',
  ivalojoki: 'https://www.eraluvat.fi/kohteet/1581-ivalojoki-toloskoski-appisjokisuu-1203',
  simojoki: 'https://simojoki.com/kalastusluvat/osta-kalastuslupa/',
} as const;
/** Lähdeluettelon osoitteet samassa järjestyksessä kuin nimet kielitiedostoissa. */
const LAHTEET = [
  'https://www.eraluvat.fi/kalastus/kalastonhoitomaksu',
  'https://www.eraluvat.fi/kalastus/kalastusluvat',
  'https://www.eraluvat.fi/kalastus/kalastajan-tietopankki/pyyntimitat-ja-rauhoitusajat',
  'https://www.finlex.fi/fi/lainsaadanto/2015/1360',
  'https://vapaa-ajankalastaja.fi/app/uploads/2024/06/kartta_rauhoitusajat-ja-pyyntimitat.pdf',
  'https://valtioneuvosto.fi/-/1410837/tulevana-kesana-tornionjoella-sallitaan-edelleen-enintaan-kahden-lohen-saalis-kalastajaa-kohden',
  'https://www.eraluvat.fi/kohteet/2502-tornionjoki-muonionjoki-konkamaeno-896',
  'https://valtioneuvosto.fi/-/1410837/tenolla-ei-kalasteta-lohta-tanakaan-kesana-mutta-muun-kalan-pyyntiin-paasee',
  'https://www.tenonkalatalousalue.fi/saadokset/',
  'https://www.eraluvat.fi/kohteet/1581-ivalojoki-toloskoski-appisjokisuu-1203',
  'https://www.eraluvat.fi/kohteet/1504-inarijarvi-1185',
  'https://ounasjoenkalatalousalue.fi/ounasjoen-kalastusluvat/',
  'https://simojoki.com/tietoa/kalastussaannot/',
  'https://valtioneuvosto.fi/-/1410837/vapaa-ajankalastajille-tiettyjen-saalislajien-ilmoitusvelvollisuus-vuoden-2025-alusta-lukien',
  'https://vieraslajit.fi/lajit/MX.52999',
  'https://www.fiskeridir.no/english/sea-angling-in-norway/regulations',
  'https://www.fiskeridir.no/english/sea-angling-in-norway/export-quota',
  'https://www.fiskeridir.no/Turistfiske/Turistfiske-etter-kongekrabbe',
  'https://lovdata.no/dokument/SF/forskrift/2021-12-23-3910/KAPITTEL_10',
  'https://www.toll.no/en/goods/fish/quota',
];
const LAJIT: LajiId[] = ['lohi', 'taimen', 'harjus', 'nieria', 'kuha', 'siika', 'hauki', 'ahven'];
/** Kortin kuva, lupalinkki ja lähin majoituspaikka. Seurannan tunnukset ovat samat kuin ennen. */
const JOET: { id: RantaId; kuva: string; linkki: string; paikka: string; sid: string }[] = [
  { id: 'ounasjoki', kuva: '/images/activities/fishing/ounasjoki.webp', linkki: LINKIT.ounasjoki, paikka: 'Rovaniemi', sid: 'fishing_river_ounasjoki' },
  { id: 'ivalojoki', kuva: '/images/activities/fishing/ivalojoki.webp', linkki: LINKIT.ivalojoki, paikka: 'Inari', sid: 'fishing_river_ivalojoki' },
  { id: 'simojoki', kuva: '/images/activities/fishing/simojoki.webp', linkki: LINKIT.simojoki, paikka: 'Kemi', sid: 'fishing_river_simojoki' },
  { id: 'eramaa', kuva: '/images/activities/fishing/luttojoki.webp', linkki: LINKIT.luvat, paikka: 'Saariselkä', sid: 'fishing_river_wilderness' },
];

/** Linkki viranomaisen tai luvanmyyjän sivulle. Ei kumppanilinkki. */
function Ulos({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return <a href={withReferral(href, 'laplandactivities_fishing')} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
function Piirros({ id, nimi }: { id: string; nimi: string }) {
  const { src, w, h } = KALAT[id];
  return <><img src={src} alt={nimi} width={w} height={h} loading="lazy" decoding="async" className="kl-piirros" /><PhotoCredit src={src} /></>;
}
function Kuva({ src, alt, koko = 'half', kohta }: { src: string; alt: string; koko?: 'half' | 'card'; kohta?: string }) {
  return <div className="kl-kuva"><img src={src} {...respImg(src, koko)} alt={alt} loading="lazy" decoding="async" width="1600" height="1067" style={{ objectPosition: kohta ?? focalFor(src) }} /><PhotoCredit src={src} /></div>;
}
function Kumppani() {
  return <small className="kl-kumppani">{COPY[useLang()].fishing.uusi?.mainoslinkki}</small>;
}

/* ── Herätys ── */
function Heratys({ t }: { t: KalastusTekstit['heratys'] }) {
  const lippu = (nro: number, l: KalastusTekstit['heratys']['maksu'], href: string) => (
    <li className="kl-lippu">
      <div className="kl-lippu-alku">
        <b className="kl-nro" aria-hidden="true">{nro}</b>
        <div><h3>{l.nimi}</h3><p>{l.kenelle}</p></div>
      </div>
      <dl className="kl-hinnat">{l.hinnat.map(([h, s]) => <div key={s}><dd>{h}</dd><dt>{s}</dt></div>)}</dl>
      <div className="kl-osta">
        <Ulos href={href} className="ev-nappi ev-nappi--teko kl-iso">{l.nappi}<Nuoli suunta="ulos" /></Ulos>
        <span>{l.hinta}</span>
      </div>
    </li>
  );
  return (
    <section id="licences" className="kl-heratys" data-osa="heratys">
      <div className="ev-sisus">
        <h2>{t.otsikko}</h2>
        <ol>{lippu(1, t.maksu, LINKIT.maksu)}{lippu(2, t.lupa, LINKIT.luvat)}</ol>
        <div className="kl-vapaa">
          <h3>{t.vapaaOtsikko}</h3>
          <ul>{t.vapaa.map((v) => <li key={v}><Check aria-hidden="true" />{v}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/* ── Alamitat: kala on tasan alamitan pituinen, joten mittanauha kulkee kuonosta pyrstöön ── */
function Mittanauha({ mitat }: { mitat: Mitta[] }) {
  const pisin = mitat[mitat.length - 1].cm;
  const kymmenet = Array.from({ length: Math.floor((pisin - 1) / 10) }, (_, i) => (i + 1) * 10).filter((c) => pisin - c > 4 && !mitat.some((m) => Math.abs(m.cm - c) < 1));
  return (
    <div className="kl-nauha" aria-hidden="true" style={{ '--cm': pisin } as React.CSSProperties}>
      <i className="kl-viivat" /><i className="kl-viivat5" />
      {kymmenet.map((c) => <span key={c} style={{ left: `${(c / pisin) * 100}%` }}>{c}</span>)}
      {mitat.map((m) => <b key={m.cm} style={{ left: `${(m.cm / pisin) * 100}%` }} />)}
    </div>
  );
}
function Sentit({ mitat }: { mitat: Mitta[] }) {
  return <dl className="kl-sentit">{mitat.map((m) => <div key={m.missa}><dd>{m.cm}<small>{'\u00a0'}cm</small></dd><dt>{m.missa}</dt></div>)}</dl>;
}
function Alamitat({ t }: { t: KalastusTekstit['mitat'] }) {
  const muista = [[LINKIT.kartta, Kartta], [LINKIT.omakala, ClipboardCheck], [LINKIT.kyttyralohi, Fish]] as const;
  return (
    <section id="mitat" className="ev-osio kl-osio" data-osa="alamitat">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={t.otsikko} johdanto={t.johdanto} />
        <dl className="kl-raja">{t.raja.map(([a, b], i) => { const Nuolet = i ? ArrowDown : ArrowUp; return <div key={a}><dt><Nuolet aria-hidden="true" />{a}</dt><dd>{b}</dd></div>; })}</dl>
        <ul className="kl-kalat">
          {LAJIT.map((id) => {
            const l = t.lajit[id];
            return (
              <li key={id} className="kl-kala">
                <div className="kl-vesi">
                  <Piirros id={id} nimi={l.nimi} />{l.mitat.length > 0 && <Mittanauha mitat={l.mitat} />}
                </div>
                <div className="kl-kala-teksti">
                  <h3>{l.nimi}</h3>
                  {l.mitat.length > 0 ? <Sentit mitat={l.mitat} /> : <p className="kl-eimittaa">{t.eiMittaa}</p>}
                  {l.rauhoitus ? <p className="kl-rauha"><X aria-hidden="true" /><span>{sidoLuvut(`${t.rauhoitettu} ${l.rauhoitus}`)}</span></p> : <p className="kl-rauha kl-rauha--auki"><Check aria-hidden="true" /><span>{t.eiRauhoitusta}</span></p>}
                  <p className="kl-lisa">{sidoLuvut(l.lisa)}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <ul className="kl-muista" aria-label={t.muistaOtsikko}>
          {t.muista.map((m, i) => {
            const [osoite, Ikoni] = muista[i];
            return (
              <li key={m.otsikko}>
                <i className="kl-ikoni"><Ikoni aria-hidden="true" /></i>
                <div><h3>{m.otsikko}</h3><p>{sidoLuvut(m.teksti)}</p></div>
                <Ulos href={osoite} className="ev-nappi ev-nappi--toinen">{m.linkki}<Nuoli suunta="ulos" /></Ulos>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Kausi: valittu kuukausi kalakortteina, koko vuosi omana kaavionaan ── */
type Tila = 'auki' | 'paras' | 'kiinni' | 'odottaa';
type Jakso = [alkuKk: number, alkuPv: number, loppuKk: number, loppuPv: number, tila: Tila];
const TENO_KUVA = '/images/activities/fishing/teno-valley.webp';
const VUOSI: { id: KausiId; kala?: string; jaksot: Jakso[] }[] = [
  { id: 'pilkki', jaksot: [[1, 1, 4, 30, 'paras']] },
  { id: 'muut', kala: 'hauki', jaksot: [[1, 1, 12, 31, 'auki']] },
  { id: 'harjus', kala: 'harjus', jaksot: [[1, 1, 3, 31, 'auki'], [4, 1, 5, 31, 'kiinni'], [6, 1, 12, 31, 'auki']] },
  { id: 'taimen', kala: 'taimen', jaksot: [[1, 1, 8, 31, 'auki'], [9, 1, 11, 30, 'kiinni'], [12, 1, 12, 31, 'auki']] },
  { id: 'siika', kala: 'siika', jaksot: [[1, 1, 8, 31, 'auki'], [9, 1, 11, 30, 'kiinni'], [12, 1, 12, 31, 'auki']] },
  { id: 'lohi', kala: 'lohi', jaksot: [[1, 1, 6, 7, 'kiinni'], [6, 8, 8, 25, 'odottaa'], [8, 26, 12, 31, 'kiinni']] },
  { id: 'teno', jaksot: [[1, 1, 6, 9, 'kiinni'], [6, 10, 8, 20, 'odottaa'], [8, 21, 12, 31, 'kiinni']] },
];
const PV = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const kohta = (kk: number, pv: number) => ((kk - 1 + pv / PV[kk - 1]) / 12) * 100;
/** Kuukauden kaikki tilat yhdellä kaaviorivillä: kesäkuussa lohella on sekä kiinni että odottaa. */
const tilat = (id: KausiId, kk: number) => VUOSI.find((v) => v.id === id)!.jaksot.filter((j) => j[0] <= kk && j[2] >= kk).map((j) => j[4]);
/** Joulu–maaliskuu, huhti–toukokuu, kesä–elokuu ja syys–marraskuu. Näitä kuvia ei käytetä muualla sivulla. */
const KAUSIKUVA = {
  talvi: { kuva: '/images/activities/fishing/juuso-kairaa-kemijarvi.webp', kohta: '20% 62%' },
  kevat: { kuva: '/images/activities/fishing/pilkkijat-kemijoki.webp', kohta: '0% 50%' },
  kesa: { kuva: '/images/activities/adventure/kitkajoki-rapids.webp', kohta: '50% 42%' },
  syksy: { kuva: '/images/activities/adventure/kevo-river-frost.webp', kohta: '86% 50%' },
};
const vuodenaika = (kk: number) => (kk === 12 || kk < 4 ? 'talvi' : kk < 6 ? 'kevat' : kk < 9 ? 'kesa' : 'syksy');

function Kausi({ t, mitat }: { t: KalastusTekstit['kausi']; mitat: KalastusTekstit['mitat'] }) {
  const [i, setI] = useState(() => new Date().getMonth());
  const kk = i + 1, nimi = t.kuukaudessa[i], kuva = KAUSIKUVA[vuodenaika(kk)];
  const mitta = (id: LajiId) => { const m = mitat.lajit[id].mitat; return m.length ? t.mitta.replace('{cm}', m.map((x) => x.cm).join(` ${t.tai} `)) : mitat.eiMittaa; };
  const osa = (['harjus', 'taimen', 'siika'] as const).filter((id) => tilat(id, kk).includes('kiinni'));
  const saat: { id: LajiId; teksti: string }[] = (['hauki', 'ahven', 'kuha', 'harjus', 'taimen', 'siika'] as const).filter((id) => !(osa as readonly string[]).includes(id)).map((id) => ({ id, teksti: mitta(id) }));
  // Lohi nousee jokiin kesällä. Simojoella sitä saa kalastaa elokuun loppuun, Tornionjoen päivät päätetään keväällä.
  if (kk >= 6 && kk <= 8) saat.push({ id: 'lohi', teksti: t.simojoella });
  const lohi = tilat('lohi', kk).includes('odottaa'), syksy = kk >= 9 && kk <= 11;
  const joet = [
    { avain: 'lohi', kala: 'lohi', teksti: syksy ? t.lohiJoissa : t.lohiTornio },
    { avain: 'teno', kala: '', teksti: t.teno },
  ];
  const rivit = (luokka: string, Ikoni: typeof Check, otsikko: string, l: { avain: string; kala: string; teksti: [string, string] }[]) => l.length > 0 && (
    <div className={`kl-ryhma ${luokka}`}>
      <h3><Ikoni aria-hidden="true" />{otsikko}</h3>
      <ul>{l.map((x) => (
        <li key={x.avain}>
          {x.kala ? <img src={KALAT[x.kala].src} alt="" width={KALAT[x.kala].w} height={KALAT[x.kala].h} loading="lazy" decoding="async" /> : <img className="kl-paikkakuva" src={TENO_KUVA} {...respImg(TENO_KUVA, 'card')} alt="" width="1600" height="1067" loading="lazy" decoding="async" />}
          <p><b>{x.teksti[0]}</b><span>{sidoLuvut(x.teksti[1])}</span></p>
        </li>
      ))}</ul>
    </div>
  );
  return (
    <section id="kausi" className="ev-osio kl-osio" data-osa="kausi">
      <div className="ev-sisus">
        <div aria-live="polite"><OsionOtsikko otsikko={t.otsikko.replace('{kk}', nimi.charAt(0).toLowerCase() + nimi.slice(1))} /></div>
        <div className="kl-kuut" role="group" aria-label={t.valitse}>
          {t.lyhyet.map((l, n) => <button key={l} type="button" aria-pressed={n === i} aria-label={t.kuukaudessa[n]} onClick={() => setI(n)}>{l}</button>)}
        </div>
        <div className="ev-paneeli kl-kausi">
          <div className="kl-kausikuva">
            <Kuva key={kuva.kuva} src={kuva.kuva} alt="" kohta={kuva.kohta} />
            <div><b>{nimi}</b><p>{sidoLuvut(t.vinkit[i])}</p></div>
          </div>
          <div className="kl-kausi-teksti">
            <div className="kl-ryhma kl-r-auki">
              <h3><Check aria-hidden="true" />{t.saat}</h3>
              <ul className={`kl-luvalliset kl-n${saat.length}`}>{saat.map(({ id, teksti }) => (
                <li key={id}><i><img src={KALAT[id].src} alt="" width={KALAT[id].w} height={KALAT[id].h} loading="lazy" decoding="async" /></i><b>{mitat.lajit[id].nimi}</b><span>{sidoLuvut(teksti)}</span></li>
              ))}</ul>
            </div>
            {rivit('kl-r-paikka', MapPin, t.paikka, osa.map((id) => ({ avain: id, kala: id, teksti: [mitat.lajit[id].nimi, t.osittain[id]] })))}
            {lohi ? rivit('kl-r-odottaa', Clock, t.odottaa, joet) : rivit('kl-r-kiinni', X, t.et, joet)}
          </div>
        </div>
        <Vuosi t={t} />
      </div>
    </section>
  );
}
/** Koko vuosi. Puhelimella kaavio avataan napauttamalla, leveällä ruudulla se on valmiiksi auki. */
function Vuosi({ t }: { t: KalastusTekstit['kausi'] }) {
  const [auki] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 900);
  return (
    <details className="ev-paneeli kl-vuosi" open={auki}>
      <summary><h3>{t.vuosi.otsikko}</h3><ChevronDown aria-hidden="true" /></summary>
      <div>
        <div className="kl-vuosikuut" aria-hidden="true">{t.lyhyet.map((l, n) => <span key={l}><i>{n + 1}</i><b>{l}</b></span>)}</div>
        <ul className="kl-rivit">
          {VUOSI.map((r) => {
            const o = t.vuosi.rivit[r.id];
            return (
              <li key={r.id}>
                <div className="kl-rivi-nimi">
                  {r.kala ? <img src={KALAT[r.kala].src} alt="" width={KALAT[r.kala].w} height={KALAT[r.kala].h} loading="lazy" decoding="async" /> : r.id === 'pilkki' ? <i><Snowflake aria-hidden="true" /></i> : <img className="kl-paikkakuva" src={TENO_KUVA} {...respImg(TENO_KUVA, 'card')} alt="" width="1600" height="1067" loading="lazy" decoding="async" />}
                  <p><b>{o.nimi}</b><span>{sidoLuvut(o.selite)}</span></p>
                </div>
                <div className="kl-rata" aria-hidden="true">
                  {r.jaksot.map((j) => { const a = kohta(j[0], j[1] - 1), b = kohta(j[2], j[3]); return <i key={j.join()} className={`kl-${j[4]}`} style={{ left: `${a}%`, width: `${b - a}%` }} />; })}
                </div>
              </li>
            );
          })}
        </ul>
        <ul className="kl-merkit">{(['paras', 'auki', 'kiinni', 'odottaa'] as const).map((m) => <li key={m}><i className={`kl-${m}`} aria-hidden="true" />{t.vuosi.merkit[m]}</li>)}</ul>
      </div>
    </details>
  );
}

/* ── Joet ── */
function Joet({ t, k, paikat }: { t: KalastusTekstit['joet']; k: KalastusTekstit['kuvat']; paikat: KalastusTekstit['paikat'] }) {
  const majoitus = (paikka: string, sid: string, luokka: string) => (
    <AffiliateCTA partner="hotels" sid={sid} destination={paikka} className={luokka}><MapPin aria-hidden="true" />{t.majoitus.replace('{paikka}', paikat?.[paikka] ?? paikka)}</AffiliateCTA>
  );
  return (
    <section id="rivers" className="ev-osio kl-osio" data-osa="joet">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={t.otsikko} johdanto={t.johdanto} />
        <div className="kl-isot">
          <article className="ev-paneeli kl-joki">
            <Kuva src="/images/activities/fishing/kukkolankoski.webp" alt={k.tornio} kohta="12% 60%" />
            <div className="kl-joki-teksti">
              <p className="kl-merkki"><Clock aria-hidden="true" />{t.tornio.merkki}</p>
              <h3>{t.tornio.nimi}</h3>
              <p>{sidoLuvut(t.tornio.teksti)}</p>
              <dl className="kl-luvut">{t.tornio.luvut.map(([a, b]) => <div key={b}><dd>{sidoLuvut(a)}</dd><dt>{b}</dt></div>)}</dl>
              <dl className="kl-saannot">{t.tornio.saannot.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{sidoLuvut(b)}</dd></div>)}</dl>
              <div className="kl-napit">
                <Ulos href={LINKIT.tornio} className="ev-nappi">{t.tornio.lupa}<Nuoli suunta="ulos" /></Ulos>
                <span>{majoitus('Pello', 'fishing_tornio_stay', 'ev-nappi ev-nappi--toinen')}<Kumppani /></span>
              </div>
            </div>
          </article>
          <article className="ev-paneeli kl-joki">
            <Kuva src="/images/activities/fishing/teno-valley.webp" alt={k.teno} />
            <div className="kl-joki-teksti">
              <p className="kl-merkki"><Clock aria-hidden="true" />{t.teno.merkki}</p>
              <h3>{t.teno.nimi}</h3>
              <p>{t.teno.teksti}</p>
              <dl className="kl-luvut">{t.teno.luvut.map(([a, b]) => <div key={b}><dd>{sidoLuvut(a)}</dd><dt>{b}</dt></div>)}</dl>
              <dl className="kl-saannot">{t.teno.kohdat.map(([a, b], i) => (
                <div key={a}><dt>{a}</dt><dd>{sidoLuvut(b)}{i === t.teno.kohdat.length - 1 && <Ulos href={LINKIT.tenoKauppa} className="ev-linkki kl-rivilinkki">{t.teno.kauppa}<Nuoli suunta="ulos" /></Ulos>}</dd></div>
              ))}</dl>
              <div className="kl-napit">
                <Ulos href={LINKIT.tenoSaannot} className="ev-nappi">{t.teno.saannot}<Nuoli suunta="ulos" /></Ulos>
                <span>{majoitus('Nuorgam', 'fishing_river_teno', 'ev-nappi ev-nappi--toinen')}<Kumppani /></span>
              </div>
            </div>
          </article>
        </div>
        <ul className="kl-pienet">
          {JOET.map((j) => {
            const o = t.muut[j.id];
            return (
              <li key={j.id} className="ev-kortti">
                <Kuva src={j.kuva} alt={o.nimi} koko="card" />
                <div>
                  <h3>{o.nimi}</h3><p className="kl-kalalajit"><Fish aria-hidden="true" />{o.kalat}</p><p>{sidoLuvut(o.teksti)}</p>
                  <Ulos href={j.linkki} className="ev-nappi ev-nappi--teko">{o.nappi}<Nuoli suunta="ulos" /></Ulos>
                  {majoitus(j.paikka, j.sid, 'ev-linkki kl-majoitus')}<Kumppani />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Pilkkiminen ja järvet ── */
/** Inarijärven Ukonkivi, Hetan kirkko Ounasjärven jäältä ja järvi Levitunturilta. Samassa järjestyksessä kuin tekstit. */
const JARVET = [
  { kuva: '/images/heroes/inari-summer-lake.webp', kohta: '50% 55%' },
  { kuva: '/images/activities/northern-lights/aurora-enontekio-hetta.webp', kohta: '48% 78%' },
  { kuva: '/images/heroes/levi-summer-fell.webp', kohta: '100% 72%' },
];
function TalviJaJarvet({ t, k }: { t: KalastusTekstit['talviJaJarvet']; k: KalastusTekstit['kuvat'] }) {
  const to = useLocalePath();
  return (
    <section id="ice" className="ev-osio kl-osio" data-osa="pilkki">
      <div className="ev-sisus kl-pari">
        <article className="ev-paneeli kl-pilkki">
          <Kuva src="/images/activities/fishing/ice-fishing-drill.webp" alt={k.pilkki} />
          <div>
            <h2>{t.pilkki.otsikko}</h2><p>{t.pilkki.teksti}</p>
            <dl className="kl-luvut">{t.pilkki.luvut.map(([a, b], i) => { const Ikoni = [Users, FishingRod, CalendarDays][i]; return <div key={b}><Ikoni aria-hidden="true" /><dd className={a.length > 7 ? 'kl-pitka' : undefined}>{sidoLuvut(a)}</dd><dt>{b}</dt></div>; })}</dl>
            <div className="kl-varoitus"><AlertTriangle aria-hidden="true" /><p><b>{t.pilkki.jaaOtsikko}</b>{t.pilkki.jaa}</p></div>
            <div className="kl-napit"><span>
              <AffiliateCTA partner="activities" sid="fishing_ice_rovaniemi" destination="rovaniemi-l2653/rovaniemi-ice-fishing-experience-t195392" className="ev-nappi ev-nappi--teko kl-iso">{t.pilkki.nappi}<Nuoli /></AffiliateCTA>
              <Kumppani />
            </span></div>
          </div>
        </article>
        <article className="ev-paneeli kl-jarvet">
          <Kuva src="/images/activities/summer/lake-cruise.webp" alt={k.jarvi} />
          <div>
            <h2>{t.jarvet.otsikko}</h2><p>{t.jarvet.teksti}</p>
            <dl className="kl-paikat">{t.jarvet.paikat.map(([a, b], i) => <div key={a}><Kuva src={JARVET[i].kuva} alt="" koko="card" kohta={JARVET[i].kohta} /><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <Link to={to('/categories/fishing')} className="ev-nappi ev-nappi--toinen kl-iso">{t.jarvet.nappi}<Nuoli /></Link>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ── Norja ── */
function Norja({ t, k }: { t: KalastusTekstit['norja']; k: KalastusTekstit['kuvat'] }) {
  return (
    <section id="norway" className="ev-osio kl-osio" data-osa="norja">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={t.otsikko} johdanto={t.meri} />
        <article className="ev-paneeli kl-joki kl-rapu">
          <Kuva src="/images/activities/fishing/fishing-kingcrab.webp" alt={k.rapu} />
          <div className="kl-joki-teksti">
            <h3>{t.rapuOtsikko}</h3><p>{t.rapu}</p>
            <div className="kl-napit">
              <AffiliateCTA partner="activities" sid="fishing_crab_kirkenes" destination="kirkenes-l97740/saariselka-king-crab-safari-to-kirkenes-with-lunch-t1158887" className="ev-nappi ev-nappi--teko kl-iso"><Anchor aria-hidden="true" />{t.rapuNappi}</AffiliateCTA>
              <AffiliateCTA partner="activities" sid="fishing_crab_rib" destination="kirkenes-l97740/kirkenes-summer-king-crab-safari-by-rib-with-king-crab-meal-t1200620" className="ev-nappi ev-nappi--toinen kl-iso">{t.veneNappi}</AffiliateCTA>
            </div>
            <Kumppani />
          </div>
        </article>
        <ul className="kl-kalat kl-kalat--3">
          {(['turska', 'pallas'] as const).map((id) => (
            <li key={id} className="kl-kala">
              <div className="kl-vesi kl-vesi--meri"><Piirros id={id} nimi={t[id].nimi} /></div>
              <div className="kl-kala-teksti"><h3>{t[id].nimi}</h3><Sentit mitat={t[id].mitat} /><p className="kl-lisa">{sidoLuvut(t[id].teksti)}</p></div>
            </li>
          ))}
          <li className="kl-kala kl-koti">
            <div className="kl-vesi kl-vesi--meri"><p><b>{sidoLuvut(t.koti.luku)}</b><span>{t.koti.selite}</span></p></div>
            <div className="kl-kala-teksti"><h3>{t.koti.otsikko}</h3><div className="kl-ehdot"><p>{t.koti.johdanto}</p><ul>{t.koti.ehdot.map((e) => <li key={e}><Check aria-hidden="true" />{sidoLuvut(e)}</li>)}</ul></div></div>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ── Auto ja pakkaaminen ── */
/** Lentoaseman mukaan: Jätkänkynttilä Rovaniemellä, tie Äkäslompolossa ja Inarijärvi Ivalon pohjoispuolella. */
const AUTOT: Record<string, { sid: string; kuva: string; kohta: string }> = {
  RVN: { sid: 'fishing_getting_there', kuva: '/images/heroes/rovaniemi-winter-village.webp', kohta: '72% 50%' },
  KTT: { sid: 'fishing_getting_there_ktt', kuva: '/images/heroes/yllas-winter-road.webp', kohta: '50% 70%' },
  IVL: { sid: 'fishing_getting_there_ivl', kuva: '/images/heroes/inari-autumn-lake.webp', kohta: '50% 60%' },
};
function Matka({ t }: { t: KalastusTekstit['matka'] }) {
  const pakkaa = (Ikoni: typeof Sun, otsikko: string, l: string[], ikonit: (typeof Sun)[], kuva: string, kohta: string) => (
    <article className="ev-paneeli">
      <Kuva src={kuva} alt="" koko="card" kohta={kohta} />
      <div>
        <h3><Ikoni aria-hidden="true" />{otsikko}</h3>
        <ul>{l.map((x, i) => { const I = ikonit[i]; return <li key={x}><I aria-hidden="true" />{x}</li>; })}</ul>
      </div>
    </article>
  );
  return (
    <section className="ev-osio kl-osio" data-osa="matka">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={t.otsikko} johdanto={t.autoVinkki} />
        <ul className="kl-autot">
          {t.auto.map(([koodi, paikka, joet]) => (
            <li key={koodi} className="ev-kortti">
              <Kuva src={AUTOT[koodi].kuva} alt="" koko="card" kohta={AUTOT[koodi].kohta} />
              <div><h3>{paikka}</h3><p>{joet}</p></div>
              <span>
                <AffiliateCTA partner="discovercars" sid={AUTOT[koodi].sid} destination={koodi} aria-label={`${t.autoNappi}, ${paikka}`} className="ev-nappi ev-nappi--teko">{t.autoNappi}</AffiliateCTA>
                <Kumppani />
              </span>
            </li>
          ))}
        </ul>
        <div className="kl-pakkaa">
          {pakkaa(Sun, t.kesa, t.kesaLista, [Waves, Bug, FishingRod, Ruler], '/images/activities/fishing/fishing-river.webp', '75% 60%')}
          {pakkaa(Snowflake, t.talvi, t.talviLista, [Drill, FishingHook, Shirt, Coffee], '/images/activities/fishing/ice-fishing-hole.webp', '45% 92%')}
        </div>
      </div>
    </section>
  );
}

export default function KalastusSisalto({ t }: { t: KalastusTekstit }) {
  const lang = useLang();
  const to = useLocalePath();
  const ukk = COPY[lang].fishing.faq;
  return (
    <main className="kl">
      <Heratys t={t.heratys} />
      <Alamitat t={t.mitat} />
      <Kausi t={t.kausi} mitat={t.mitat} />
      <Joet t={t.joet} k={t.kuvat} paikat={t.paikat} />
      <TalviJaJarvet t={t.talviJaJarvet} k={t.kuvat} />
      <Norja t={t.norja} k={t.kuvat} />
      <Matka t={t.matka} />
      <section className="ev-osio kl-osio" data-osa="kysymykset">
        <div className="ev-sisus">
          <OsionOtsikko otsikko={ukk.title} />
          <Kysymykset items={ukk.items.map((i) => ({ q: i.q, a: sidoLuvut(i.a) }))} />
          <nav className="kl-lisaa" aria-label={t.lisaa.otsikko}>
            <Link to={to('/categories/fishing')} className="ev-nappi ev-nappi--toinen">{t.lisaa.retket}<Nuoli /></Link>
            <a href="https://laplandnature.com/freshwater/" target="_blank" rel="noopener noreferrer" className="ev-nappi ev-nappi--toinen">{t.lisaa.vedet}<Nuoli suunta="ulos" /></a>
            <a href="https://laplandvisit.com/arctic-norway/" target="_blank" rel="noopener noreferrer" className="ev-nappi ev-nappi--toinen">{t.lisaa.norja}<Nuoli suunta="ulos" /></a>
          </nav>
          <details className="kl-lahteet">
            <summary>{t.lahteet.otsikko} ({t.lahteet.lista.length})<ChevronDown aria-hidden="true" /></summary>
            <p>{t.lahteet.tarkistettu}</p>
            <ul>{t.lahteet.lista.map((n, i) => <li key={n}><Ulos href={LAHTEET[i]} className="">{n}</Ulos></li>)}</ul>
          </details>
        </div>
      </section>
    </main>
  );
}
