import { KAUPPA_KUVAT } from '../../data/kauppaKuvat';
import { focalFor } from '../../data/images';
import type { KauppaRetki } from '../../data/kauppa';
import { useHtmlLang, useLang } from '../../i18n/useLang';
import type { OwnTrip } from '../../lib/ownTrips';
import { PORTAL_ORIGIN } from '../../lib/externalBooking';
import { alinHinta } from '../../lib/useKauppa';
import { respImg } from '../../lib/respImg';
import type { KauppaCopy } from '../../locales/kauppa';
import { euroa } from '../../shared/tanaan/muotoilut';
import { RETKET } from '../../locales/retket';
import AffiliateCTA from '../AffiliateCTA';
import { OwnTripSection } from '../OwnTrips';
import PhotoCredit from '../PhotoCredit';
import { sido } from '../osat/apu';
import { kestoTeksti, kestotTeksti } from './apu';
import './muutretket.css';

/**
 * Yritysten omat retket kaupan listan alussa. Vastausaika sanotaan vain, kun jokainen näistä varataan pyynnöllä tai yrityksen
 * vahvistuksella: portaali antaa yritykselle 24 tuntia vastata.
 */
export function OmatEnsin({ trips, t, sid, paikka = true }: { trips: readonly OwnTrip[]; t: KauppaCopy; sid: string; paikka?: boolean }) {
  const lead = RETKET[useLang()].lead;
  const vastaa = trips.every((x) => x.booking === 'request' || x.booking === 'confirm');
  return <OwnTripSection trips={trips} placement={sid} heading="h3" showPlace={paikka} lead={vastaa ? `${lead} ${t.vastaa24}` : lead} className="kp-omat" />;
}

/** Yksi kumppanin retki listan rivinä: pieni kuva, nimi, yritys ja kesto, hinta ja Katso. Koko rivi on linkki juuri tähän retkeen. */
function Rivi({ retki, t, sid, paikka, luokka }: { retki: KauppaRetki; t: KauppaCopy; sid: string; paikka: boolean; luokka?: string }) {
  const locale = useHtmlLang();
  const hinta = alinHinta(retki);
  const kuva = KAUPPA_KUVAT[retki.id];
  const missa = retki.missa ?? (paikka || !retki.kuka ? t.paikka[retki.paikat[0]] : null);
  const kesto = retki.kestot ? kestotTeksti(retki.kestot.map((k) => k.min), locale).join(', ') : retki.kesto && kestoTeksti(retki.kesto, locale);
  const halvin = retki.kestot?.[0].id ?? retki.id;
  return (
    <li data-kauppa={retki.id} className={luokka}>
      <div className="mr-kuva"><img src={kuva} {...respImg(kuva, 'card')} sizes="90px" alt="" width={120} height={80} loading="lazy" decoding="async" style={{ objectPosition: focalFor(kuva) }} /><PhotoCredit src={kuva} /></div>
      <div className="mr-nimi"><b>{sido(retki.nimi)}</b><span>{[missa, retki.kuka, kesto].filter(Boolean).join(', ')}</span></div>
      {hinta && <i>{hinta.alkaen && `${t.alkaen} `}{euroa(hinta.euroa, locale)}</i>}
      <AffiliateCTA partner="activities" sid={`${sid}_t${halvin}`} destination={`-t${halvin}`} aria-label={`${t.katso}, ${retki.nimi}`}>{t.katso}</AffiliateCTA>
    </li>
  );
}

/** Kumppanin retket kakkostasolla omien retkien alla. Otsikon alla lukee, missä varaus tehdään ja että linkit ovat mainoslinkkejä. */
export function MuutRetket({ retket, t, sid, paikka = true, otsikko, puhelin = Infinity }: {
  retket: readonly KauppaRetki[]; t: KauppaCopy; sid: string;
  /** Lukeeko rivillä paikkakunta. Kohdesivulla se on jo otsikossa. */
  paikka?: boolean;
  /** Ryhmän oma otsikko, esimerkiksi Kesällä. */
  otsikko?: string;
  puhelin?: number;
}) {
  if (retket.length === 0) return null;
  return (
    <section className="mr">
      <h3>{otsikko ?? t.muutOtsikko}</h3>
      {!otsikko && <p>{t.muutJohdanto}</p>}
      <ol>{retket.map((r, i) => <Rivi key={r.id} retki={r} t={t} sid={sid} paikka={paikka} luokka={i >= puhelin ? 'max-sm:hidden' : undefined} />)}</ol>
    </section>
  );
}

/** Kutsu yritykselle listan lopussa. */
export const TuoRetkesi = ({ t }: { t: KauppaCopy }) => (
  <p className="mr-kutsu"><b>{t.kutsu}</b> <a href={`${PORTAL_ORIGIN}/`} target="_blank" rel="noopener" data-umami-event="kauppa_tuo_retkesi">{t.kutsuLinkki}</a></p>
);
