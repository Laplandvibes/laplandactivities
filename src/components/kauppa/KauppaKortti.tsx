import type { KauppaPaikka, KauppaRetki } from '../../data/kauppa';
import { KAUPPA_KUVAT, KUVA_RAJAUS } from '../../data/kauppaKuvat';
import { LISATIETO_IKONI, RETKI_LISATIETO } from '../../data/retkiTiedot';
import { useHtmlLang, useLang } from '../../i18n/useLang';
import { alinHinta, retkenHinta } from '../../lib/useKauppa';
import { rajattuKuva } from '../../lib/rajattuKuva';
import { tavuta } from '../../lib/tavut';
import type { KauppaCopy } from '../../locales/kauppa';
import { euroa } from '../../shared/tanaan/muotoilut';
import Varauskortti, { type VarauskortinTieto } from '../../shared/varauskortti/Varauskortti';
import AffiliateCTA from '../AffiliateCTA';
import PhotoCredit from '../PhotoCredit';
import { sido } from '../osat/apu';
import { kestoTeksti, kestotTeksti, paikkaTeksti, retkenNimi } from './apu';
import Myyja from './Myyja';

/**
 * Yksi kumppanin retki. Koko kortti on linkki juuri tähän retkeen, ei koskaan listaan. Hinta on aikuisen hinta sillä sivulla,
 * jolle nappi vie, ja se näkyy vain, kun se on katsottu viimeisten kahdeksan päivän aikana (shared/tanaan/gygHinnat.ts).
 * Kun sama retki on eri mittaisina, jokainen kesto on linkki omaan varaukseensa ja kortin nappi vie halvimpaan.
 */
export default function KauppaKortti({ retki, t, sid, kohde }: {
  retki: KauppaRetki; t: KauppaCopy;
  /** Paikka, jossa kortti on: klikkaukset erotetaan sen mukaan. */
  sid: string;
  /** Kohdesivun oma paikka, jota kortti ei toista. */
  kohde?: KauppaPaikka;
}) {
  const lang = useLang();
  const locale = useHtmlLang();
  const euro = (n: number) => euroa(n, locale);
  const hinta = alinHinta(retki);
  const kuva = KAUPPA_KUVAT[retki.id];
  const paikka = paikkaTeksti(retki, t, kohde);
  const nimi = retkenNimi(retki, t);
  const nimet = retki.kestot && kestotTeksti(retki.kestot.map((k) => k.min), locale);
  const kestot = retki.kestot?.map((k, i) => ({ id: k.id, kesto: nimet![i], hinta: retkenHinta(k.id) }));
  const paa = kestot?.find((k) => hinta && k.hinta?.euroa === hinta.euroa) ?? kestot?.[0];
  const varaa = (kesto?: string) => t.varaaNimi.replace('{nimi}', kesto ? `${nimi}, ${kesto}` : nimi);
  const tiedot: VarauskortinTieto[] = [];
  if (!kestot && retki.kesto) tiedot.push({ ikoni: 'kello', arvo: kestoTeksti(retki.kesto, locale) });
  const lisatieto = RETKI_LISATIETO[retki.id];
  if (!kestot && lisatieto !== undefined) {
    tiedot.push(typeof lisatieto === 'number' ? { ikoni: LISATIETO_IKONI.ika, arvo: t.ikaraja.replace('{n}', String(lisatieto)) } : { ikoni: LISATIETO_IKONI[lisatieto], arvo: t.lisatieto[lisatieto] });
  }
  return (
    <Varauskortti
      data-kauppa={retki.id}
      kuva={rajattuKuva(kuva, KUVA_RAJAUS[retki.id], 330)}
      kuvanPaalla={<PhotoCredit src={kuva} />}
      nimi={tavuta(sido(nimi), lang)}
      kuka={[retki.kuka, paikka].filter(Boolean).join(t.pilkku) || undefined}
      tiedot={tiedot}
      lisa={kestot && (
        <div className="kp-mitat" role="group" aria-label={t.valitseKesto}>
          {kestot.map((k) => (
            <AffiliateCTA key={k.id} partner="activities" sid={`${sid}_t${k.id}`} destination={`-t${k.id}`} aria-label={k.hinta ? `${varaa(k.kesto)}, ${euro(k.hinta.euroa)}` : varaa(k.kesto)}>
              <b>{k.kesto}</b>{k.hinta && <span>{euro(k.hinta.euroa)}</span>}
            </AffiliateCTA>
          ))}
        </div>
      )}
      hinnat={hinta ? [{ ennen: hinta.alkaen ? t.alkaen : undefined, arvo: euro(hinta.euroa), alla: t.henkilo }] : []}
      // Lapsen hinnan paikalla lukee, kenen kautta varataan, ja mainoksen merkintä on sen vieressä (sääntö 144).
      myyja={<Myyja t={t} />}
      nappi={
        <AffiliateCTA partner="activities" sid={`${sid}_t${paa?.id ?? retki.id}`} destination={`-t${paa?.id ?? retki.id}`} className="vk-nappi" aria-label={varaa(paa?.kesto)}>
          {hinta ? t.varaa : t.katsoHinta}
        </AffiliateCTA>
      }
    />
  );
}
