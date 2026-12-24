import type { KauppaLaji, KauppaRetki } from '../../data/kauppa';
import { KAUPPA_KUVAT } from '../../data/kauppaKuvat';
import { focalFor } from '../../data/images';
import { useHtmlLang, useLang } from '../../i18n/useLang';
import { alinHinta, retkenHinta } from '../../lib/useKauppa';
import { respImg } from '../../lib/respImg';
import { tavuta } from '../../lib/tavut';
import type { KauppaCopy } from '../../locales/kauppa';
import Retkikortti, { type RetkiTieto } from '../../shared/retkikortti/Retkikortti';
import { euroa } from '../../shared/tanaan/muotoilut';
import AffiliateCTA from '../AffiliateCTA';
import PhotoCredit from '../PhotoCredit';
import { sido } from '../osat/apu';
import { kestoTeksti, kestotTeksti } from './apu';

/**
 * Yksi kumppanin retki. Koko kortti on linkki juuri tähän retkeen, ei koskaan listaan. Hinta näkyy vain, kun se on luettu
 * viimeisten seitsemän päivän aikana, ja lasten hinta omana tietonaan. Järjestäjä on kortissa, kun se on tiedossa.
 * Kun sama retki on eri mittaisina, jokainen kesto on linkki omaan varaukseensa ja kortin nappi vie halvimpaan.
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
  const euro = (n: number) => euroa(n, locale);
  const hinta = alinHinta(retki);
  const kuva = KAUPPA_KUVAT[retki.id];
  const paikka = retki.missa ?? t.paikka[retki.paikat[0]];
  const nimet = retki.kestot && kestotTeksti(retki.kestot.map((k) => k.min), locale);
  const kestot = retki.kestot?.map((k, i) => ({ id: k.id, kesto: nimet![i], hinta: retkenHinta(k.id) }));
  const paa = kestot?.find((k) => hinta && k.hinta?.aikuinen === hinta.aikuinen) ?? kestot?.[0];
  const varaa = (kesto?: string) => t.varaaNimi.replace('{nimi}', kesto ? `${retki.nimi}, ${kesto}` : retki.nimi);
  const tiedot: RetkiTieto[] = [];
  if (!kestot) {
    if (retki.kesto) tiedot.push({ ikoni: 'kello', arvo: kestoTeksti(retki.kesto, locale) });
    if (hinta?.lapsi) tiedot.push({ ikoni: 'ika', nimi: t.lapset, arvo: euro(hinta.lapsi) });
  }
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
      lisa={kestot ? (
        <>
          <div className="kp-mitat" role="group" aria-label={t.valitseKesto}>
            {kestot.map((k) => (
              <AffiliateCTA key={k.id} partner="activities" sid={`${sid}_t${k.id}`} destination={`-t${k.id}`} aria-label={k.hinta ? `${varaa(k.kesto)}, ${euro(k.hinta.aikuinen)}` : varaa(k.kesto)}>
                <b>{k.kesto}</b>{k.hinta && <span>{euro(k.hinta.aikuinen)}</span>}
              </AffiliateCTA>
            ))}
          </div>
          <p>{hinta?.lapsi ? `${t.lapsetAlkaen.replace('{x}', euro(hinta.lapsi))} ${t.kumppanilinkki}` : t.kumppanilinkki}</p>
        </>
      ) : t.kumppanilinkki}
      hinta={hinta && { ennen: t.alkaen, arvo: euro(hinta.aikuinen), jalkeen: t.henkilo }}
      nappi={
        <AffiliateCTA partner="activities" sid={`${sid}_t${paa?.id ?? retki.id}`} destination={`-t${paa?.id ?? retki.id}`} className="rk-nappi" aria-label={varaa(paa?.kesto)}>
          {hinta ? t.varaa : t.katsoHinta}
        </AffiliateCTA>
      }
    />
  );
}
