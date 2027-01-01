import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KAUPPA_RETKET } from '../../data/kauppa';
import { KAUPPA_KUVAT, KUVA_RAJAUS } from '../../data/kauppaKuvat';
import { TOINEN_KUVA } from '../../data/tanaanKuvat';
import { useHtmlLang, useLang, useLocalePath } from '../../i18n/useLang';
import { rajattuKuva } from '../../lib/rajattuKuva';
import { tavuta } from '../../lib/tavut';
import type { KauppaCopy } from '../../locales/kauppa';
import Tanaan, { type TanaanKortti } from '../../shared/tanaan/Tanaan';
import { euroa, maara } from '../../shared/tanaan/muotoilut';
import { TANAAN_PAIKAT } from '../../shared/tanaan/retket';
import { eiTietoa, kokoLappi, tanaanNayta } from '../../lib/tanaanKauppa';
import type { Valinnat } from '../../lib/kauppa';
import { valitse } from '../../shared/tanaan/saannot';
import { useTanaan } from '../../shared/tanaan/useTanaan';
import AffiliateCTA from '../AffiliateCTA';
import PhotoCredit from '../PhotoCredit';
import { paikkaTeksti, retkenNimi } from './apu';
import Myyja from './Myyja';
import { sido } from '../osat/apu';

const OSOITE = '/api/tanaan';
/** Otsikko kertoo, miltä päivältä lähdöt ovat: tänään, huomenna tai myöhemmin viikolla. */
const paivanOtsikko = (v: { tanaan: number; huomenna: number }, t: KauppaCopy, ladattu: boolean): string => (!ladattu || v.tanaan > 0 ? t.tanaan.otsikko : v.huomenna > 0 ? t.mitaHuomenna : t.seuraavatVapaat);

/**
 * Mitä tänään? retkikaupan korteilla. Seuraa haun paikkaa ja kuukautta (lib/tanaanKauppa.ts): paikka, josta lähtöjä ei lueta, sanotaan
 * suoraan ja ehdotetaan lähintä, ja liian kaukana osio jää pois.
 */
export default function TanaanOsa({ t, haettu }: { t: KauppaCopy; haettu: Valinnat }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const { tieto, tila, nyt } = useTanaan(OSOITE);
  const nayta = tanaanNayta(haettu.place, haettu.month, nyt);
  if (nayta.tila === 'piilo' || eiTietoa(tila, tieto, nyt)) return null;
  const tekstit = { ...t.tanaan, otsikko: paivanOtsikko(valitse(tieto, TANAAN_PAIKAT[nayta.paikka], nyt), t, tieto !== null) };
  const kortti = (id: string, pv: string, hinta: boolean): TanaanKortti | null => {
    const r = KAUPPA_RETKET.find((x) => x.id === id || x.kestot?.some((k) => k.id === id));
    if (!r) return null;
    const kuva = KAUPPA_KUVAT[TOINEN_KUVA[id] ?? id];
    const paikka = paikkaTeksti(r, t)!;
    const nimi = retkenNimi(r, t);
    return {
      nimi: tavuta(sido(nimi), lang), kuka: r.kuka ? `${r.kuka}${t.pilkku}${paikka}` : paikka,
      kuva: rajattuKuva(kuva, TOINEN_KUVA[id] ? undefined : KUVA_RAJAUS[id], 440, '330px'),
      kuvanPaalla: <PhotoCredit src={kuva} />,
      nappi: <AffiliateCTA partner="activities" sid={`shop_today_t${id}`} destination={`-t${id}`} query={{ date_from: pv, date_to: pv }} className="vk-nappi" aria-label={t.varaaNimi.replace('{nimi}', nimi)}>{hinta ? t.varaa : t.katsoHinta}</AffiliateCTA>,
      myyja: <Myyja t={t} />,
    };
  };
  return (
    <section id="tanaan" className="ev-osio">
      <div className="ev-sisus">
        <Tanaan
          key={nayta.paikka} tieto={tieto} tila={tila} nyt={nyt} t={tekstit} locale={locale} paikka={nayta.paikka} kortti={kortti}
          kysymys={nayta.tila === 'lahin' && haettu.place ? <p className="kp-lahin kp-lahin--tanaan">{t.eiLahtoja.replace('{missa}', t.sijat[haettu.place].missa).replace('{lahin}', t.tanaan.paikat[nayta.paikka].nimi)}</p> : undefined}
          lista={(p) => <Link to={`${to('/tours')}/?place=${p === 'pyha' ? 'pyha-luosto' : p}`} className="lvy-nappi lvy-nappi--sini">{t.tanaan.listaan} <ArrowRight aria-hidden="true" /></Link>}
        />
      </div>
    </section>
  );
}

/** Rivi haun alla: montako vapaata lähtöä on tänään tai huomenna. Vie osaan samalla sivulla. */
export function TanaanNosto({ t, haettu }: { t: KauppaCopy; haettu: Valinnat }) {
  const locale = useHtmlLang();
  const { tieto, tila, nyt } = useTanaan(OSOITE);
  const nayta = tanaanNayta(haettu.place, haettu.month, nyt);
  if (nayta.tila === 'piilo' || eiTietoa(tila, tieto, nyt)) return null;
  const v = nayta.tila === 'kaikki' ? kokoLappi(tieto, nyt) : valitse(tieto, TANAAN_PAIKAT[nayta.paikka], nyt);
  const n = v.tanaan || v.huomenna;
  const teksti = n > 0 && v.halvin !== null
    ? maara(t.vapaana, n, locale).replace('{paikka}', nayta.tila === 'kaikki' ? t.sijat.lappi.missa : t.tanaan.paikat[nayta.paikka].missa).replace('{x}', euroa(v.halvin, locale))
    : t.tanaan.nosto;
  return (
    <a href="#tanaan" className="kp-tanaan">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4 6.9 6.9M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5" /></svg>
      <span><b>{paivanOtsikko(v, t, tieto !== null)}</b> <span>{sido(teksti)}</span></span>
      <ArrowRight aria-hidden="true" />
    </a>
  );
}
