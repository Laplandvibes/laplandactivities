import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Anchor, Backpack, Car, Check, ChevronDown, Clock, Fish, MapPin, Snowflake, Sun, X } from 'lucide-react';
import AffiliateCTA from '../AffiliateCTA';
import PhotoCredit from '../PhotoCredit';
import { Kysymykset, Nuoli, OsionOtsikko } from '../osat/osat';
import { sidoLuvut as sidoYksikot } from '../osat/apu';
import { respImg } from '../../lib/respImg';
import { focalFor } from '../../data/images';
import { withReferral } from '../../lib/referral';
import { useLang, useLocalePath } from '../../i18n/useLang';
import { COPY } from '../../locales/copy';
import { KALASTUS, type KalastusTekstit, type KausiId, type LajiId, type Mitta, type RantaId } from './tekstit';
import './kalastus.css';

/** Luku ja yksikkö sekä päiväväli (8.6.–25.8.) ja kellonaika pysyvät yhdellä rivillä (sääntö 143). */
const sidoLuvut = (t: string) => sidoYksikot(t).replace(/(\d\.?)–(?=\d)/g, '$1\u2060–\u2060').replace(/\bklo (?=\d)/g, 'klo\u00a0');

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
  return <small className="kl-kumppani">{KALASTUS[useLang()]?.mainoslinkki}</small>;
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
  const linkit = [LINKIT.kartta, LINKIT.omakala, LINKIT.kyttyralohi];
  return (
    <section id="mitat" className="ev-osio kl-osio" data-osa="alamitat">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={t.otsikko} johdanto={t.johdanto} />
        <dl className="kl-raja">{t.raja.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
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
          {t.muista.map((m, i) => (
            <li key={m.otsikko}>
              <h3>{m.otsikko}</h3><p>{m.teksti}</p>
              {m.linkki && <Ulos href={linkit[i]} className="ev-linkki">{m.linkki}<Nuoli suunta="ulos" /></Ulos>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Kausi: valittu kuukausi ja koko vuosi samassa kuvassa ── */
type Tila = 'auki' | 'paras' | 'kiinni' | 'odottaa';
type Jakso = [alkuKk: number, alkuPv: number, loppuKk: number, loppuPv: number, tila: Tila];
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
function Kausi({ t }: { t: KalastusTekstit['kausi'] }) {
  const [nyt] = useState(() => new Date().getMonth());
  const [kk, setKk] = useState(nyt);
  const auki: string[] = [], kiinni: string[] = [], odottaa: string[] = [];
  for (const r of VUOSI) {
    const o = t.rivit[r.id];
    const tilat = r.jaksot.filter((j) => j[0] <= kk + 1 && j[2] >= kk + 1).map((j) => j[4]);
    if (tilat.includes('odottaa')) odottaa.push(`${o.nimi}. ${o.selite}`);
    else if (tilat.includes('kiinni')) { kiinni.push(o.kiinni); if (o.osittain) auki.push(o.osittain); }
    else if (tilat.length) auki.push(o.auki);
  }
  const ryhma = (luokka: string, Ikoni: typeof Check, otsikko: string, l: string[]) => l.length > 0 && (
    <div className={`kl-ryhma ${luokka}`}><h4><Ikoni aria-hidden="true" />{otsikko}</h4><ul>{l.map((x) => <li key={x}>{sidoLuvut(x)}</li>)}</ul></div>
  );
  return (
    <section id="kausi" className="ev-osio kl-osio" data-osa="kausi">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={t.otsikko} johdanto={t.johdanto} />
        <div className="ev-paneeli kl-kausi">
          <div className="kl-valittu" aria-live="polite">
            <div className="kl-kk"><h3>{t.kuukaudessa[kk]}</h3><p>{sidoLuvut(t.vinkit[kk])}</p></div>
            <div className="kl-ryhmat">{ryhma('kl-r-auki', Check, t.auki, auki)}{ryhma('kl-r-odottaa', Clock, t.odottaa, odottaa)}{ryhma('kl-r-kiinni', X, t.kiinni, kiinni)}</div>
          </div>
          <div className="kl-vuosi" style={{ '--kk': kk } as React.CSSProperties}>
            <div className="kl-kuut" role="group" aria-label={t.johdanto}>
              {t.kirjaimet.map((k, i) => (
                <button key={i} type="button" aria-pressed={i === kk} aria-label={i === nyt ? `${t.kuukaudet[i]}, ${t.nyt}` : t.kuukaudet[i]} onClick={() => setKk(i)}>
                  <span className="kl-kk-lyhyt">{k}</span><span className="kl-kk-pitka">{t.kuukaudet[i].slice(0, -3)}</span>
                </button>
              ))}
            </div>
            <ul className="kl-rivit">
              {VUOSI.map((r) => {
                const o = t.rivit[r.id];
                return (
                  <li key={r.id}>
                    <div className="kl-rivi-nimi">
                      {r.kala ? <img src={KALAT[r.kala].src} alt="" width={KALAT[r.kala].w} height={KALAT[r.kala].h} loading="lazy" decoding="async" /> : r.id === 'pilkki' ? <i><Snowflake aria-hidden="true" /></i> : <i><MapPin aria-hidden="true" /></i>}
                      <p><b>{o.nimi}</b><span>{sidoLuvut(o.selite)}</span></p>
                    </div>
                    <div className="kl-rata" aria-hidden="true">
                      {r.jaksot.map((j) => { const a = kohta(j[0], j[1] - 1), b = kohta(j[2], j[3]); return <i key={j.join()} className={`kl-${j[4]}`} style={{ left: `${a}%`, width: `${b - a}%` }} />; })}
                    </div>
                  </li>
                );
              })}
            </ul>
            <i className="kl-pylvas" aria-hidden="true" />
          </div>
          <ul className="kl-merkit">{(['paras', 'auki', 'kiinni', 'odottaa'] as const).map((m) => <li key={m}><i className={`kl-${m}`} aria-hidden="true" />{t.merkit[m]}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/* ── Joet ── */
function Joet({ t, k }: { t: KalastusTekstit['joet']; k: KalastusTekstit['kuvat'] }) {
  const majoitus = (paikka: string, sid: string, luokka: string) => (
    <AffiliateCTA partner="hotels" sid={sid} destination={paikka} className={luokka}><MapPin aria-hidden="true" />{t.majoitus.replace('{paikka}', paikka)}</AffiliateCTA>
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
              <dl className="kl-saannot kl-saannot--iso">{t.teno.kohdat.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{sidoLuvut(b)}</dd></div>)}</dl>
              <div className="kl-napit">
                <Ulos href={LINKIT.tenoSaannot} className="ev-nappi">{t.teno.saannot}<Nuoli suunta="ulos" /></Ulos>
                <span>{majoitus('Nuorgam', 'fishing_river_teno', 'ev-nappi ev-nappi--toinen')}<Kumppani /></span>
              </div>
              <Ulos href={LINKIT.tenoKauppa} className="ev-linkki kl-napit-alla">{t.teno.kauppa}<Nuoli suunta="ulos" /></Ulos>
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
function TalviJaJarvet({ t, k }: { t: KalastusTekstit['talviJaJarvet']; k: KalastusTekstit['kuvat'] }) {
  const to = useLocalePath();
  return (
    <section id="ice" className="ev-osio kl-osio" data-osa="pilkki">
      <div className="ev-sisus kl-pari">
        <article className="ev-paneeli kl-pilkki">
          <Kuva src="/images/activities/fishing/ice-fishing-drill.webp" alt={k.pilkki} />
          <div>
            <h2>{t.pilkki.otsikko}</h2><p>{t.pilkki.teksti}</p>
            <dl className="kl-luvut">{t.pilkki.luvut.map(([a, b]) => <div key={b}><dd className={a.length > 7 ? 'kl-pitka' : undefined}>{sidoLuvut(a)}</dd><dt>{b}</dt></div>)}</dl>
            <div className="kl-varoitus"><AlertTriangle aria-hidden="true" /><p><b>{t.pilkki.jaaOtsikko}</b> {t.pilkki.jaa}</p></div>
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
            <dl className="kl-paikat">{t.jarvet.paikat.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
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
            <div className="kl-kala-teksti"><h3>{t.koti.otsikko}</h3><p className="kl-lisa">{sidoLuvut(t.koti.teksti)}</p></div>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ── Auto ja pakkaaminen ── */
const AUTO_SID: Record<string, string> = { RVN: 'fishing_getting_there', KTT: 'fishing_getting_there_ktt', IVL: 'fishing_getting_there_ivl' };
function Matka({ t }: { t: KalastusTekstit['matka'] }) {
  const lista = (Ikoni: typeof Sun, otsikko: string, l: string[]) => <div><h4><Ikoni aria-hidden="true" />{otsikko}</h4><ul>{l.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div>;
  return (
    <section className="ev-osio kl-osio" data-osa="matka">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={t.otsikko} johdanto={t.autoVinkki} />
        <div className="ev-paneeli kl-matka">
          <div className="kl-autot">
            <ul>
              {t.auto.map(([koodi, paikka, joet]) => (
                <li key={koodi}>
                  <Car aria-hidden="true" />
                  <p><b>{paikka}</b><span>{joet}</span></p>
                  <AffiliateCTA partner="discovercars" sid={AUTO_SID[koodi]} destination={koodi} aria-label={`${t.autoNappi}, ${paikka}`} className="ev-nappi ev-nappi--teko">{t.autoNappi}</AffiliateCTA>
                </li>
              ))}
            </ul>
            <Kumppani />
          </div>
          <div className="kl-pakkaa">
            <h3><Backpack aria-hidden="true" />{t.pakkaa}</h3>
            <div>{lista(Sun, t.kesa, t.kesaLista)}{lista(Snowflake, t.talvi, t.talviLista)}</div>
          </div>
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
      <Kausi t={t.kausi} />
      <Joet t={t.joet} k={t.kuvat} />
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
            <ul>{t.lahteet.lista.map(([n, u]) => <li key={u}><Ulos href={u} className="">{n}</Ulos></li>)}</ul>
          </details>
        </div>
      </section>
    </main>
  );
}
