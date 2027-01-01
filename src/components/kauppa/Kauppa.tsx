import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHtmlLang, useLocalePath } from '../../i18n/useLang';
import { trackEvent } from '../../lib/analytics';
import { JARJESTYKSET, rajattu, type Jarjestys, type Kauppakortti, type Valinnat } from '../../lib/kauppa';
import type { Kauppa } from '../../lib/useKauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import KauppaKortti from './KauppaKortti';
import { MuutRetket, OmatEnsin, TuoRetkesi } from './MuutRetket';
import Valitsin from '../../shared/valitsin/Valitsin';
import Yhteistyossa from '../Yhteistyossa';
import { maaraTeksti } from './apu';
import { solu } from './ruudukko';

/** Montako korttia näkyy ensin. Etusivulla loput ovat napin takana omalla sivullaan, listasivulla nappi jatkaa samaa listaa. */
const ENSIN = { etusivu: 12, lista: 24 } as const;
/** Kun yrityksillä on omia retkiä, ne ovat isoina ensin ja etusivulla on muista vain lyhyt lista. */
const ETUSIVUN_OMAT = 6;
const ETUSIVUN_RIVIT = 8;
/** Puhelimella etusivun ruudukossa on neljä riviä, jotta sivu ei veny. */
const PUHELIMELLA = 8;

/** `puhelin` = montako korttia näkyy alle 640 px leveällä. */
function Ruudukko({ kortit, valinnat, t, sid, puhelin = kortit.length }: { kortit: readonly Kauppakortti[]; valinnat: Valinnat; t: KauppaCopy; sid: string; puhelin?: number }) {
  return (
    <div className="kp-ruudukko">
      {kortit.map((k, i) => {
        const { luokka, iso } = solu(i, kortit.length);
        return (
          <div key={k.avain} className={i >= puhelin ? `${luokka} max-sm:hidden` : luokka}>
            <KauppaKortti retki={k.tuote!} t={t} sid={sid} laji={valinnat.kind} iso={iso} />
          </div>
        );
      })}
    </div>
  );
}

/** Tulokset: tulos sanoina, valintojen tyhjennys ja järjestys samalla rivillä korttien yläpuolella. Valinnat tehdään vain haussa. */
export default function KauppaTulokset({ kauppa, t, sivu }: { kauppa: Kauppa; t: KauppaCopy; sivu: 'etusivu' | 'lista' }) {
  const locale = useHtmlLang();
  const to = useLocalePath();
  const { valinnat: v, aseta, osumat, lahin, luovuttu, yhteensa } = kauppa;
  // Lista alkaa alusta, kun valinnat vaihtuvat.
  const [lisaa, setLisaa] = useState<{ kysely: string; n: number }>({ kysely: kauppa.kysely, n: 0 });
  const n = ENSIN[sivu] + (lisaa.kysely === kauppa.kysely ? lisaa.n : 0);
  const omat = osumat.flatMap((k) => (k.oma ? [k.oma] : [])).slice(0, sivu === 'etusivu' ? ETUSIVUN_OMAT : undefined);
  const muut = osumat.filter((k) => k.tuote).slice(0, omat.length > 0 && sivu === 'etusivu' ? ETUSIVUN_RIVIT : n);
  const naytetaan = omat.length + muut.length;
  // Otsikko sanoo tuloksen sanoina: "6 huskyretkeä Levillä helmikuussa". Kesto ja hinta ovat omalla rivillään sen alla.
  const kuukausi = v.month === null ? '' : t.kuussa.replace('{kk}', new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2026, v.month - 1, 15)));
  const otsikko = [maaraTeksti(v.kind ? t.lajinRetkia[v.kind] : t.retkia, lahin ? 0 : osumat.length, locale), t.sijat[v.place ?? 'lappi'].missa, kuukausi].filter(Boolean).join(' ');
  const rajat = [v.time && t.kestoRajana.replace('{x}', t.kestot[v.time].toLocaleLowerCase(locale)), v.max && t.hintaRajana.replace('{x}', String(v.max))].filter(Boolean).join(', ');
  const puuttuu = luovuttu.map((l) => t.luovuttu[l]);
  const lahinTeksti = t.lahin.replace('{x}', puuttuu.length > 1 ? `${puuttuu.slice(0, -1).join(', ')} ${t.ja} ${puuttuu.at(-1)}` : puuttuu[0] ?? '');
  const sid = sivu === 'etusivu' ? 'shop_home' : 'shop_list';
  const luettu = kauppa.hinnatLuettu && new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric' }).format(new Date(`${kauppa.hinnatLuettu}T12:00:00Z`));

  return (
    <div id="kp-tulokset" className="kp-tulokset">
      <div className="kp-palkki">
        <div aria-live="polite">
          <h2>{otsikko}</h2>
          {rajat && <p>{rajat.charAt(0).toLocaleUpperCase(locale) + rajat.slice(1)}</p>}
        </div>
        {rajattu(v) && <button type="button" className="kp-tyhjenna" onClick={() => aseta({ kind: null, place: null, month: null, time: null, max: null })}>{t.tyhjenna}</button>}
        <Valitsin
          luokka="kp-jarjestys" piilonimi heti nimi={t.jarjestys} otsikko={t.jarjestys} sulje={t.sulje} palstat={1} arvo={v.sort}
          kohdat={JARJESTYKSET.map((x) => ({ arvo: x, nimi: t.jarj[x] }))} vaihda={(x) => { aseta({ sort: x as Jarjestys }); trackEvent('shop_sort', { sort: x }); }}
        />
      </div>
      {lahin && <p className="kp-lahin" role="status">{lahinTeksti}</p>}
      {v.max !== null && !lahin && <p className="kp-pieni">{t.hintarajasta}</p>}

      <p className="kp-pieni kp-peruste">{omat.length > 0 ? t.omatEnsin : t.muutJohdanto}</p>
      {/* Vesa 1.1.2027: yritysten omat retket ovat aina ensin ja isoina, muut listana. Ilman omia retkiä muut ovat isoja kortteja. */}
      {omat.length > 0 ? (
        <>
          <OmatEnsin trips={omat} t={t} sid={sid} />
          <MuutRetket retket={muut.map((k) => k.tuote!)} t={t} sid={sid} />
        </>
      ) : <Ruudukko kortit={muut} valinnat={v} t={t} sid={sid} puhelin={sivu === 'etusivu' && muut.length === ENSIN.etusivu ? PUHELIMELLA : undefined} />}

      {sivu === 'etusivu' ? (
        <p className="kp-lisaa">
          <Link to={`${to('/tours')}/${lahin ? '' : kauppa.kysely}`} className="lvy-nappi lvy-nappi--sini">{t.kaikki.replace('{n}', String(!lahin && rajattu(v) && osumat.length > naytetaan ? osumat.length : yhteensa))} <ArrowRight aria-hidden="true" /></Link>
        </p>
      ) : osumat.length > naytetaan && (
        <p className="kp-lisaa">
          <button type="button" className="lvy-nappi lvy-nappi--sini" onClick={() => setLisaa({ kysely: kauppa.kysely, n })}>{t.lisaa} <ChevronDown aria-hidden="true" /></button>
        </p>
      )}
      {omat.length === 0 && muut.length > 0 && <Yhteistyossa kumppanit={['getyourguide']} />}
      {luettu && <p className="kp-pieni kp-alaviite">{t.alaviite.replace('{pvm}', luettu)}</p>}
      <TuoRetkesi t={t} />
    </div>
  );
}
