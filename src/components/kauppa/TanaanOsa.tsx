import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KAUPPA_RETKET } from '../../data/kauppa';
import { KAUPPA_KUVAT } from '../../data/kauppaKuvat';
import { TOINEN_KUVA } from '../../data/tanaanKuvat';
import { focalFor } from '../../data/images';
import { useHtmlLang, useLang, useLocalePath } from '../../i18n/useLang';
import { respImg } from '../../lib/respImg';
import { tavuta } from '../../lib/tavut';
import type { KauppaCopy } from '../../locales/kauppa';
import Tanaan, { type TanaanKortti } from '../../shared/tanaan/Tanaan';
import { euroa, maara } from '../../shared/tanaan/muotoilut';
import { TANAAN_PAIKAT, type TanaanPaikka } from '../../shared/tanaan/retket';
import { valitse } from '../../shared/tanaan/saannot';
import { useTanaan } from '../../shared/tanaan/useTanaan';
import AffiliateCTA from '../AffiliateCTA';
import PhotoCredit from '../PhotoCredit';
import { sido } from '../osat/apu';

const OSOITE = '/api/tanaan';
const paikaksi = (p: string | null): TanaanPaikka => (p === 'pyha-luosto' ? 'pyha' : p !== null && Object.prototype.hasOwnProperty.call(TANAAN_PAIKAT, p) ? (p as TanaanPaikka) : 'rovaniemi');

/** Mitä tänään? retkikaupan korteilla. Aloituspaikka on haussa valittu paikkakunta, jos sieltä luetaan lähtöjä. */
export default function TanaanOsa({ t, haettu }: { t: KauppaCopy; haettu: string | null }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const { tieto, tila, nyt } = useTanaan(OSOITE);
  const kortti = (id: string, pv: string, hinta: boolean): TanaanKortti | null => {
    const r = KAUPPA_RETKET.find((x) => x.id === id || x.kestot?.some((k) => k.id === id));
    if (!r) return null;
    const kuva = KAUPPA_KUVAT[TOINEN_KUVA[id] ?? id];
    const paikka = r.missa ?? t.paikka[r.paikat[0]];
    return {
      nimi: tavuta(sido(r.nimi), lang), kuka: r.kuka ? `${paikka}, ${r.kuka}` : paikka,
      kuva: { src: kuva, ...respImg(kuva, 'card'), sizes: '(min-width: 1024px) 440px, (min-width: 768px) 33vw, 330px', alt: '', style: { objectPosition: focalFor(kuva) } },
      kuvanPaalla: <PhotoCredit src={kuva} />,
      nappi: <AffiliateCTA partner="activities" sid={`shop_today_t${id}`} destination={`-t${id}`} query={{ date_from: pv, date_to: pv }} className="rk-nappi" aria-label={t.varaaNimi.replace('{nimi}', r.nimi)}>{hinta ? t.varaa : t.katsoHinta}</AffiliateCTA>,
      merkinta: t.kumppanilinkki,
    };
  };
  return (
    <section id="tanaan" className="ev-osio">
      <div className="ev-sisus">
        <Tanaan
          key={paikaksi(haettu)} tieto={tieto} tila={tila} nyt={nyt} t={t.tanaan} locale={locale} paikka={paikaksi(haettu)} kortti={kortti}
          lista={(p) => <Link to={`${to('/tours')}/?place=${p === 'pyha' ? 'pyha-luosto' : p}`} className="lvy-nappi lvy-nappi--sini">{t.tanaan.listaan} <ArrowRight aria-hidden="true" /></Link>}
        />
      </div>
    </section>
  );
}

/** Rivi haun alla: montako vapaata lähtöä on tänään tai huomenna. Vie osaan samalla sivulla. */
export function TanaanNosto({ t, haettu }: { t: KauppaCopy; haettu: string | null }) {
  const locale = useHtmlLang();
  const { tieto, nyt } = useTanaan(OSOITE);
  const paikka = paikaksi(haettu);
  const v = valitse(tieto, TANAAN_PAIKAT[paikka], nyt);
  const n = v.tanaan || v.huomenna;
  const teksti = n > 0 && v.halvin !== null
    ? maara(v.tanaan > 0 ? t.tanaan.nostoTanaan : t.tanaan.nostoHuomenna, n, locale).replace('{paikka}', t.tanaan.paikat[paikka].missa).replace('{x}', euroa(v.halvin, locale))
    : t.tanaan.nosto;
  return (
    <a href="#tanaan" className="kp-tanaan">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4 6.9 6.9M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5" /></svg>
      <span><b>{t.tanaan.otsikko}</b> <span>{sido(teksti)}</span></span>
      <ArrowRight aria-hidden="true" />
    </a>
  );
}
