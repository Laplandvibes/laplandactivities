import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import type { KauppaLaji, KauppaPaikka } from '../../data/kauppa';
import { useHtmlLang } from '../../i18n/useLang';
import { trackEvent } from '../../lib/analytics';
import { JARJESTYKSET, jarjesta, kaudella, type Jarjestys, type Kauppakortti } from '../../lib/kauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import { GYG_TARKISTETTU } from '../../shared/tanaan/gygHinnat';
import Valitsin from '../../shared/valitsin/Valitsin';
import Yhteistyossa from '../Yhteistyossa';
import { maaraTeksti } from './apu';
import KauppaRuudukko from './KauppaRuudukko';
import { MuutRetket, OmatEnsin, TuoRetkesi } from './MuutRetket';

/** Ensin näkyy neljä riviä tietokoneella ja kuusi korttia puhelimella (Hero 1.1.2027). Nappi avaa loput samaan kohtaan. */
const ENSIN = 8;
const PUHELIMELLA = 6;

/**
 * Kohde- ja kategoriasivun retkilista: otsikko, rajaimet ja järjestys, yritysten omat retket ensin, muut niiden alla. Retki, joka ei ole
 * nyt kaudella, on omassa ryhmässään (Kesällä tai Talvella), ei kauden retkien seassa. Kutsuja antaa valmiiksi rajatut kortit.
 */
export default function RetkiLista({ t, sid, otsikko, johdanto, kortit, laji = null, eturivi, rajaus, tyhjenna, rajaimet, ruudut, kohde, sivu, alkuun }: {
  t: KauppaCopy; sid: string; otsikko: string; johdanto?: string;
  kortit: readonly Kauppakortti[];
  laji?: KauppaLaji | null;
  /** Lajit, joista suositellun järjestyksen kärki tehdään. Oletus on koko kaupan kärki (lib/kauppa.ts). */
  eturivi?: readonly KauppaLaji[];
  /** Rajaus sanana. Kun se vaihtuu, lista alkaa alusta. */
  rajaus: string;
  /** Rajauksen poisto, kun rajaus on päällä. */
  tyhjenna?: () => void;
  /** Muut valinnat järjestyksen viereen. */
  rajaimet?: ReactNode;
  /** Lajit kuvina otsikon alle. */
  ruudut?: ReactNode;
  /** Kohdesivun oma paikka. Se on jo otsikossa, joten listan kortit eivät toista sitä. */
  kohde?: KauppaPaikka;
  /** Mittauksen nimi. */
  sivu: string;
  /** Maksettu kumppanipaikka omien retkien jälkeen, ennen muita. */
  alkuun?: ReactNode;
}) {
  const locale = useHtmlLang();
  const [jarj, setJarj] = useState<Jarjestys>('best');
  const [kaikki, setKaikki] = useState<string | null>(null);
  const [nyt] = useState(() => Date.now());
  const kuu = new Date(nyt).getMonth() + 1;
  const omat = jarjesta(kortit.filter((k) => k.oma), jarj, laji).map((k) => k.oma!);
  const muut = kortit.filter((k) => k.tuote);
  const kaudenRetket = jarjesta(muut.filter((k) => kaudella(k.kk, kuu)), jarj, laji, eturivi).map((k) => k.tuote!);
  const muulloin = jarjesta(muut.filter((k) => !kaudella(k.kk, kuu)), jarj, laji, eturivi).map((k) => k.tuote!);
  const auki = kaikki === rajaus;
  // Yhden tai kahden retken takia ei ole nappia.
  const kaikkiNakyy = (raja: number) => kaudenRetket.length <= raja + 2;
  const nakyy = auki || kaikkiNakyy(ENSIN) ? kaudenRetket : kaudenRetket.slice(0, ENSIN);
  const puhelin = auki || kaikkiNakyy(PUHELIMELLA) ? undefined : PUHELIMELLA;
  const kesa = kuu >= 5 && kuu <= 10;
  const muulloinOtsikko = kesa ? t.kohde.talvella : t.kohde.kesalla;
  const loput = (nakyvissa: number) => maaraTeksti(kesa ? t.kohde.loputKesalla : t.kohde.loputTalvella, kaudenRetket.length - nakyvissa, locale);
  const luettu = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric' }).format(new Date(`${GYG_TARKISTETTU}T12:00:00Z`));
  return (
    <>
      <div className="kp-palkki">
        <div aria-live="polite"><h2>{otsikko}</h2>{johdanto && <p>{johdanto}</p>}</div>
        {tyhjenna && <button type="button" className="kp-tyhjenna" onClick={tyhjenna}>{t.tyhjenna}</button>}
        <div className="kp-rajaimet">
          {rajaimet}
          <Valitsin
            luokka="kp-jarjestys" piilonimi heti nimi={t.jarjestys} otsikko={t.jarjestys} sulje={t.sulje} palstat={1} arvo={jarj}
            kohdat={JARJESTYKSET.map((x) => ({ arvo: x, nimi: t.jarj[x] }))} vaihda={(x) => { setJarj(x as Jarjestys); trackEvent('shop_sort', { sort: x, page: sivu }); }}
          />
        </div>
      </div>
      {ruudut}
      <p className="kp-pieni kp-peruste">{omat.length > 0 ? t.omatEnsin : t.muutJohdanto}</p>
      {omat.length > 0 && <OmatEnsin trips={omat} t={t} sid={sid} kohde={kohde} />}
      {alkuun}
      {kaudenRetket.length > 0 && (omat.length > 0
        ? <MuutRetket retket={nakyy} t={t} sid={sid} kohde={kohde} puhelin={puhelin} />
        : <KauppaRuudukko retket={nakyy} t={t} sid={sid} kohde={kohde} puhelin={puhelin} />)}
      {!auki && !kaikkiNakyy(PUHELIMELLA) && (
        <p className={kaikkiNakyy(ENSIN) ? 'kp-lisaa sm:hidden' : 'kp-lisaa'}>
          <button type="button" className="lvy-nappi lvy-nappi--sini" onClick={() => setKaikki(rajaus)}><span className="sm:hidden">{loput(PUHELIMELLA)}</span>{!kaikkiNakyy(ENSIN) && <span className="max-sm:hidden">{loput(ENSIN)}</span>} <ChevronDown aria-hidden="true" /></button>
        </p>
      )}
      {muulloin.length > 0 && (omat.length > 0
        ? <MuutRetket retket={muulloin} t={t} sid={sid} kohde={kohde} otsikko={muulloinOtsikko} />
        : <><h3 className="kp-muut">{muulloinOtsikko}</h3><KauppaRuudukko retket={muulloin} t={t} sid={sid} kohde={kohde} /></>)}
      {omat.length === 0 && muut.length > 0 && <Yhteistyossa kumppanit={['getyourguide']} />}
      {muut.length > 0 && <p className="kp-pieni kp-alaviite">{t.alaviite.replace('{pvm}', luettu)}</p>}
      <TuoRetkesi t={t} />
    </>
  );
}
