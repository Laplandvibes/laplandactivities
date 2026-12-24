import { useState } from 'react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHtmlLang, useLocalePath } from '../../i18n/useLang';
import { trackEvent } from '../../lib/analytics';
import { JARJESTYKSET, KESTOT, rajattu, type Jarjestys, type Kauppakortti, type Valinnat } from '../../lib/kauppa';
import type { Kauppa } from '../../lib/useKauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import { OwnTripCard } from '../OwnTrips';
import KauppaKortti from './KauppaKortti';
import { maaraTeksti } from './apu';
import { solu } from './ruudukko';

/** Montako korttia näkyy ensin. Etusivulla loput ovat napin takana omalla sivullaan, listasivulla nappi jatkaa samaa listaa. */
const ENSIN = { etusivu: 12, lista: 24 } as const;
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
            {k.oma ? <OwnTripCard trip={k.oma} lengths={k.omat} placement={sid} showPlace wide={{ md: false, lg: false }} /> : <KauppaKortti retki={k.tuote!} t={t} sid={sid} laji={valinnat.kind} iso={iso} />}
          </div>
        );
      })}
    </div>
  );
}

/** Tulokset: määrä, valinnat, kesto ja järjestys samalla rivillä korttien yläpuolella, joten valinta ja tulos ovat samassa ruudussa. */
export default function KauppaTulokset({ kauppa, t, sivu }: { kauppa: Kauppa; t: KauppaCopy; sivu: 'etusivu' | 'lista' }) {
  const locale = useHtmlLang();
  const to = useLocalePath();
  const { valinnat: v, aseta, osumat, lahin, luovuttu, yhteensa } = kauppa;
  // Lista alkaa alusta, kun valinnat vaihtuvat.
  const [lisaa, setLisaa] = useState<{ kysely: string; n: number }>({ kysely: kauppa.kysely, n: 0 });
  const n = ENSIN[sivu] + (lisaa.kysely === kauppa.kysely ? lisaa.n : 0);
  const omat = osumat.filter((k) => k.oma);
  const muut = osumat.filter((k) => !k.oma).slice(0, Math.max(n - omat.length, 4));
  const naytetaan = omat.length + muut.length;
  const kuukausi = v.month === null ? '' : new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2026, v.month - 1, 15));
  const merkit: { avain: keyof Valinnat; nimi: string }[] = [];
  if (v.kind) merkit.push({ avain: 'kind', nimi: t.laji[v.kind] });
  if (v.place) merkit.push({ avain: 'place', nimi: t.paikka[v.place] });
  if (v.month) merkit.push({ avain: 'month', nimi: kuukausi });
  if (v.time) merkit.push({ avain: 'time', nimi: t.kestot[v.time] });
  if (v.max) merkit.push({ avain: 'max', nimi: `${t.hinta.toLocaleLowerCase(locale)} ${v.max} €` });
  const puuttuu = luovuttu.map((l) => t.luovuttu[l]);
  const lahinTeksti = t.lahin.replace('{x}', puuttuu.length > 1 ? `${puuttuu.slice(0, -1).join(', ')} ${t.ja} ${puuttuu.at(-1)}` : puuttuu[0] ?? '');
  const sid = sivu === 'etusivu' ? 'shop_home' : 'shop_list';
  const luettu = kauppa.hinnatLuettu && new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric' }).format(new Date(`${kauppa.hinnatLuettu}T12:00:00Z`));

  return (
    <div id="kp-tulokset" className="kp-tulokset">
      <div className="kp-palkki">
        <h2 aria-live="polite">{maaraTeksti(t.retkia, lahin ? 0 : osumat.length, locale)}</h2>
        <div className="kp-kestot" role="group" aria-label={t.kesto}>
          {(['all', ...KESTOT] as const).map((k) => (
            <button key={k} type="button" aria-pressed={(v.time ?? 'all') === k} onClick={() => aseta({ time: k === 'all' ? null : k })}>{t.kestot[k]}</button>
          ))}
        </div>
        <div className="kp-jarjestys">
          <label htmlFor="kp-jarjestys">{t.jarjestys}</label>
          <select id="kp-jarjestys" value={v.sort} onChange={(e) => { aseta({ sort: e.target.value as Jarjestys }); trackEvent('shop_sort', { sort: e.target.value }); }}>
            {JARJESTYKSET.map((j) => <option key={j} value={j}>{t.jarj[j]}</option>)}
          </select>
          <ChevronDown aria-hidden="true" />
        </div>
      </div>
      {merkit.length > 0 && (
        <div className="kp-merkit" role="group" aria-label={t.valitut}>
          {merkit.map((m) => (
            <button key={m.avain} type="button" aria-label={t.poista.replace('{nimi}', m.nimi)} onClick={() => aseta({ [m.avain]: null })}>{m.nimi} <X aria-hidden="true" /></button>
          ))}
          <button type="button" className="kp-tyhjenna" onClick={() => aseta({ kind: null, place: null, month: null, time: null, max: null })}>{t.tyhjenna}</button>
        </div>
      )}
      {lahin && <p className="kp-lahin" role="status">{lahinTeksti}</p>}
      {v.max !== null && !lahin && <p className="kp-pieni">{t.hintarajasta}</p>}

      {omat.length > 0 && (
        <section className="kp-omat" aria-labelledby="kp-omat-h">
          <h3 id="kp-omat-h">{t.omatOtsikko}</h3>
          <p>{t.omatJohdanto}</p>
          <Ruudukko kortit={omat} valinnat={v} t={t} sid={sid} />
        </section>
      )}
      {omat.length > 0 && muut.length > 0 && <h3 className="kp-muut">{t.muutOtsikko}</h3>}
      <Ruudukko kortit={muut} valinnat={v} t={t} sid={sid} puhelin={sivu === 'etusivu' && muut.length === ENSIN.etusivu ? PUHELIMELLA : undefined} />

      {sivu === 'etusivu' ? (
        <p className="kp-lisaa">
          <Link to={`${to('/tours')}/${lahin ? '' : kauppa.kysely}`} className="lvy-nappi lvy-nappi--sini">{t.kaikki.replace('{n}', String(!lahin && rajattu(v) && osumat.length > naytetaan ? osumat.length : yhteensa))} <ArrowRight aria-hidden="true" /></Link>
        </p>
      ) : osumat.length > naytetaan && (
        <p className="kp-lisaa">
          <button type="button" className="lvy-nappi lvy-nappi--sini" onClick={() => setLisaa({ kysely: kauppa.kysely, n })}>{t.lisaa} ({osumat.length - naytetaan}) <ChevronDown aria-hidden="true" /></button>
        </p>
      )}
      {luettu && <p className="kp-pieni kp-alaviite">{t.alaviite.replace('{pvm}', luettu)}</p>}
    </div>
  );
}
