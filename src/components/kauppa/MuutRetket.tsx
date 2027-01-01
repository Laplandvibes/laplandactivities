import { KAUPPA_KUVAT, KUVA_RAJAUS } from '../../data/kauppaKuvat';
import type { KauppaPaikka, KauppaRetki } from '../../data/kauppa';
import { useHtmlLang } from '../../i18n/useLang';
import type { OwnTrip } from '../../lib/ownTrips';
import { PORTAL_ORIGIN } from '../../lib/externalBooking';
import { alinHinta } from '../../lib/useKauppa';
import { rajattuKuva } from '../../lib/rajattuKuva';
import type { KauppaCopy } from '../../locales/kauppa';
import { euroa } from '../../shared/tanaan/muotoilut';
import AffiliateCTA from '../AffiliateCTA';
import { OwnTripSection } from '../OwnTrips';
import PhotoCredit from '../PhotoCredit';
import { sido } from '../osat/apu';
import { kestoTeksti, kestotTeksti, paikkaTeksti, retkenNimi } from './apu';
import './muutretket.css';

/**
 * Yritysten omat retket kaupan listan alussa. Vastausaika sanotaan vain, kun jokainen näistä varataan pyynnöllä tai yrityksen
 * vahvistuksella: portaali antaa yritykselle 24 tuntia vastata.
 */
export function OmatEnsin({ trips, t, sid, kohde }: { trips: readonly OwnTrip[]; t: KauppaCopy; sid: string; kohde?: KauppaPaikka }) {
  const vastaa = trips.every((x) => x.booking === 'request' || x.booking === 'confirm');
  return <OwnTripSection trips={trips} placement={sid} heading="h3" showPlace={kohde ? t.paikka[kohde] : true} lead={vastaa ? `${t.omatJohdanto} ${t.vastaa24}` : t.omatJohdanto} className="kp-omat" />;
}

/** Yksi kumppanin retki listan rivinä: pieni kuva, nimi, yritys ja kesto, hinta ja Katso. Koko rivi on linkki juuri tähän retkeen. */
function Rivi({ retki, t, sid, kohde, luokka }: { retki: KauppaRetki; t: KauppaCopy; sid: string; kohde?: KauppaPaikka; luokka?: string }) {
  const locale = useHtmlLang();
  const hinta = alinHinta(retki);
  const kuva = KAUPPA_KUVAT[retki.id];
  const missa = paikkaTeksti(retki, t, kohde);
  const nimi = retkenNimi(retki, t);
  const kesto = retki.kestot ? kestotTeksti(retki.kestot.map((k) => k.min), locale).join(t.pilkku) : retki.kesto && kestoTeksti(retki.kesto, locale);
  const halvin = retki.kestot?.[0].id ?? retki.id;
  return (
    <li data-kauppa={retki.id} className={luokka}>
      <div className="mr-kuva"><img {...rajattuKuva(kuva, KUVA_RAJAUS[retki.id], 90, '90px')} alt="" width={120} height={80} loading="lazy" decoding="async" /><PhotoCredit src={kuva} /></div>
      <div className="mr-nimi"><b>{sido(nimi)}</b><span>{[retki.kuka, missa].filter(Boolean).join(t.pilkku)}{kesto && <>{t.pilkku}<em>{kesto}</em></>}</span></div>
      {hinta && <i>{hinta.alkaen && `${t.alkaen} `}{euroa(hinta.euroa, locale)}</i>}
      <AffiliateCTA partner="activities" sid={`${sid}_t${halvin}`} destination={`-t${halvin}`} aria-label={`${t.katso}, ${nimi}`}>{t.katso}</AffiliateCTA>
    </li>
  );
}

/** Kumppanin retket kakkostasolla omien retkien alla. Otsikon alla lukee, missä varaus tehdään ja että linkit ovat mainoslinkkejä. */
export function MuutRetket({ retket, t, sid, kohde, otsikko, puhelin = Infinity }: {
  retket: readonly KauppaRetki[]; t: KauppaCopy; sid: string;
  /** Kohdesivun oma paikka, jota rivi ei toista. */
  kohde?: KauppaPaikka;
  /** Ryhmän oma otsikko, esimerkiksi Kesällä. */
  otsikko?: string;
  puhelin?: number;
}) {
  if (retket.length === 0) return null;
  return (
    <section className="mr">
      <h3>{otsikko ?? t.muutOtsikko}</h3>
      {!otsikko && <p>{t.muutJohdanto}</p>}
      <ol>{retket.map((r, i) => <Rivi key={r.id} retki={r} t={t} sid={sid} kohde={kohde} luokka={i >= puhelin ? 'mr-piilo' : undefined} />)}</ol>
    </section>
  );
}

/** Kutsu yritykselle listan lopussa. */
export const TuoRetkesi = ({ t }: { t: KauppaCopy }) => (
  <p className="mr-kutsu"><b>{t.kutsu}</b> <a href={`${PORTAL_ORIGIN}/`} target="_blank" rel="noopener" data-umami-event="kauppa_tuo_retkesi">{t.kutsuLinkki}</a></p>
);
