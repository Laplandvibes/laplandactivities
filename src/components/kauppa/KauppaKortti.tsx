import type { KauppaLaji, KauppaRetki } from '../../data/kauppa';
import { KAUPPA_KUVAT } from '../../data/kauppaKuvat';
import { focalFor } from '../../data/images';
import { useHtmlLang, useLang } from '../../i18n/useLang';
import { retkenHinta } from '../../lib/useKauppa';
import { respImg } from '../../lib/respImg';
import { tavuta } from '../../lib/tavut';
import type { KauppaCopy } from '../../locales/kauppa';
import Retkikortti, { type RetkiTieto } from '../../shared/retkikortti/Retkikortti';
import AffiliateCTA from '../AffiliateCTA';
import PhotoCredit from '../PhotoCredit';
import { sido } from '../osat/apu';
import { kestoTeksti } from './apu';

/**
 * Yksi kumppanin retki. Koko kortti on linkki juuri tähän retkeen, ei koskaan listaan. Hinta näkyy vain, kun se on luettu
 * viimeisten seitsemän päivän aikana, ja lasten hinta omana tietonaan. Järjestäjä on kortissa, kun se on tiedossa.
 */
export default function KauppaKortti({ retki, t, sid, laji, iso }: {
  retki: KauppaRetki; t: KauppaCopy;
  /** Paikka, jossa kortti on: klikkaukset erotetaan sen mukaan. */
  sid: string;
  /** Haettu laji lukee kortissa, kun retkellä on monta lajia. */
  laji?: KauppaLaji | null;
  /** Kortti voi olla rivillään leveä, joten kuva haetaan isompana. */
  iso?: boolean;
}) {
  const lang = useLang();
  const locale = useHtmlLang();
  const euro = (n: number) => `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n)} €`;
  const hinta = retkenHinta(retki.id);
  const kuva = KAUPPA_KUVAT[retki.id];
  const paikka = retki.missa ?? t.paikka[retki.paikat[0]];
  const tiedot: RetkiTieto[] = [];
  if (retki.kesto) tiedot.push({ ikoni: 'kello', arvo: kestoTeksti(retki.kesto, locale) });
  if (hinta?.lapsi) tiedot.push({ ikoni: 'ika', nimi: t.lapset, arvo: euro(hinta.lapsi) });
  return (
    <Retkikortti
      data-kauppa={retki.id}
      className="rk--koko lv-vaalea"
      kuva={{ src: kuva, ...respImg(kuva, 'card'), sizes: iso ? '(min-width: 1024px) 700px, 100vw' : '(min-width: 1280px) 350px, (min-width: 1024px) 32vw, 50vw', alt: '', style: { objectPosition: focalFor(kuva) } }}
      kuvanPaalla={<PhotoCredit src={kuva} />}
      laji={t.laji[laji && retki.lajit.includes(laji) ? laji : retki.lajit[0]]}
      nimi={tavuta(sido(retki.nimi), lang)}
      kuka={retki.kuka ? `${paikka}, ${retki.kuka}` : paikka}
      tiedot={tiedot}
      lisa={t.kumppanilinkki}
      hinta={hinta && { ennen: t.alkaen, arvo: euro(hinta.aikuinen), jalkeen: t.henkilo }}
      nappi={
        <AffiliateCTA partner="activities" sid={`${sid}_t${retki.id}`} destination={`-t${retki.id}`} className="rk-nappi" aria-label={t.varaaNimi.replace('{nimi}', retki.nimi)}>
          {hinta ? t.varaa : t.katsoHinta}
        </AffiliateCTA>
      }
    />
  );
}
