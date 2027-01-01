import { ArrowDown } from 'lucide-react';
import { KAUPPA_LAJIT, KAUPPA_PAIKAT, type KauppaLaji, type KauppaPaikka } from '../../data/kauppa';
import { LAJIKUVAT } from '../../data/kauppaKuvat';
import { focalFor } from '../../data/images';
import { useHtmlLang } from '../../i18n/useLang';
import { trackEvent } from '../../lib/analytics';
import { HINTARAJAT, KESTOT, type KestoValinta } from '../../lib/kauppa';
import { respImg } from '../../lib/respImg';
import type { Kauppa } from '../../lib/useKauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import Valitsin from '../../shared/valitsin/Valitsin';
import PhotoCredit from '../PhotoCredit';
import { maaraTeksti } from './apu';

/**
 * Retkikaupan haku: kaikki valinnat ovat täällä, eikä niitä toisteta listan yläpuolella (Vesa 1.1.2027: "menee vähän sekavaksi,
 * 43 retkeä, kaikki kestot, alla on paikkakunta"). Valinta vaihtaa kortit heti, ja nappi vie alas listaan. Kohta, jolla ei muiden
 * valintojen kanssa ole yhtään retkeä, on paneelissa himmeä.
 */
export default function KauppaHaku({ kauppa, t, sivu }: { kauppa: Kauppa; t: KauppaCopy; sivu: 'etusivu' | 'lista' }) {
  const locale = useHtmlLang();
  const { valinnat: v, aseta, osumat, lahin, maara } = kauppa;
  const kuuNimi = new Intl.DateTimeFormat(locale, { month: 'long' });
  const kuut = Array.from({ length: 12 }, (_, i) => {
    const n = kuuNimi.format(new Date(2026, i, 15));
    return { arvo: String(i + 1), nimi: n.charAt(0).toLocaleUpperCase(locale) + n.slice(1), tyhja: maara({ month: i + 1 }) === 0 };
  });
  const teksti = maaraTeksti(lahin ? t.retkia : t.nayta, osumat.length, locale);
  const nayta = lahin ? t.naytaLahimmat : t.naytaX.replace('{x}', maaraTeksti(v.kind ? t.lajinRetkia[v.kind] : t.retkia, osumat.length, locale));
  const listaan = () => {
    trackEvent('shop_search', { kind: v.kind ?? 'all', place: v.place ?? 'all', month: v.month ?? 0, max: v.max ?? 0, results: osumat.length, page: sivu });
    document.getElementById('kp-tulokset')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  };
  const yhteiset = { luokka: 'kp-kentta', sulje: t.sulje, nayta, kunNaytetaan: listaan };
  return (
    <div className="kp-haku" role="search">
      <Valitsin
        {...yhteiset} nimi={t.mita} otsikko={t.kysy.mita} kaikki={t.kaikkiLajit} arvo={v.kind ?? ''} vaihda={(x) => aseta({ kind: (x || null) as KauppaLaji | null })}
        kohdat={KAUPPA_LAJIT.map((l) => ({
          arvo: l, nimi: t.laji[l], tyhja: maara({ kind: l }) === 0, kuvanPaalla: <PhotoCredit src={LAJIKUVAT[l]} />,
          kuva: { src: LAJIKUVAT[l], ...respImg(LAJIKUVAT[l], 'card'), sizes: '200px', width: 200, height: 133, style: { objectPosition: focalFor(LAJIKUVAT[l]) } },
        }))}
      />
      <Valitsin
        {...yhteiset} nimi={t.missa} otsikko={t.kysy.missa} kaikki={t.kokoLappi} palstat={2} arvo={v.place ?? ''} vaihda={(x) => aseta({ place: (x || null) as KauppaPaikka | null })}
        kohdat={KAUPPA_PAIKAT.map((p) => ({ arvo: p, nimi: t.paikka[p], tyhja: maara({ place: p }) === 0 }))}
      />
      <Valitsin {...yhteiset} nimi={t.milloin} otsikko={t.kysy.milloin} kaikki={t.milloinVain} arvo={v.month ? String(v.month) : ''} vaihda={(x) => aseta({ month: x ? Number(x) : null })} kohdat={kuut} />
      <Valitsin
        {...yhteiset} nimi={t.kesto} otsikko={t.kysy.kesto} kaikki={t.kestot.all} palstat={1} arvo={v.time ?? ''} vaihda={(x) => aseta({ time: (x || null) as KestoValinta | null })}
        kohdat={KESTOT.map((k) => ({ arvo: k, nimi: t.kestot[k], tyhja: maara({ time: k }) === 0 }))}
      />
      <Valitsin
        {...yhteiset} nimi={t.hinta} otsikko={t.kysy.hinta} kaikki={t.eiRajaa} palstat={2} arvo={v.max ? String(v.max) : ''} vaihda={(x) => aseta({ max: x ? Number(x) : null })}
        kohdat={HINTARAJAT.map((h) => ({ arvo: String(h), nimi: `${h}\u00A0€`, tyhja: maara({ max: h }) === 0 }))}
      />
      <button type="button" className="lvy-nappi kp-hae" onClick={listaan}>{teksti} <ArrowDown aria-hidden="true" /></button>
    </div>
  );
}
