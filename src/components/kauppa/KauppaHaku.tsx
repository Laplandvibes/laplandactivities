import type { ReactNode } from 'react';
import { ArrowDown, ChevronDown } from 'lucide-react';
import { KAUPPA_LAJIT, KAUPPA_PAIKAT, type KauppaLaji, type KauppaPaikka } from '../../data/kauppa';
import { useHtmlLang } from '../../i18n/useLang';
import { trackEvent } from '../../lib/analytics';
import { HINTARAJAT, KESTOT, type KestoValinta } from '../../lib/kauppa';
import type { Kauppa } from '../../lib/useKauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import { maaraTeksti } from './apu';

/** Valintakenttä: nimi ja arvo samassa laatikossa, jonka koko ala avaa luettelon. */
function Kentta({ id, nimi, arvo, vaihda, children }: { id: string; nimi: string; arvo: string; vaihda: (v: string) => void; children: ReactNode }) {
  return (
    <div className="kp-kentta" data-valittu={arvo !== '' || undefined}>
      <label htmlFor={id}>{nimi}</label>
      <select id={id} value={arvo} onChange={(e) => vaihda(e.target.value)}>{children}</select>
      <ChevronDown aria-hidden="true" />
    </div>
  );
}

/**
 * Retkikaupan haku: kaikki valinnat ovat täällä, eikä niitä toisteta listan yläpuolella (Vesa 1.1.2027: "menee vähän sekavaksi,
 * 43 retkeä, kaikki kestot, alla on paikkakunta"). Valinta vaihtaa kortit heti, ja nappi vie alas listaan.
 */
export default function KauppaHaku({ kauppa, t, sivu }: { kauppa: Kauppa; t: KauppaCopy; sivu: 'etusivu' | 'lista' }) {
  const locale = useHtmlLang();
  const { valinnat: v, aseta, osumat, lahin, maara } = kauppa;
  const nyt = new Date().getMonth();
  const kuuNimi = new Intl.DateTimeFormat(locale, { month: 'long' });
  const kuut = Array.from({ length: 12 }, (_, i) => ((nyt + i) % 12) + 1).map((m) => {
    const n = kuuNimi.format(new Date(2026, m - 1, 15));
    return { m, nimi: n.charAt(0).toLocaleUpperCase(locale) + n.slice(1) };
  });
  // Määrä on muissa vaihtoehdoissa. Valitun määrä lukee napissa, ja pisinkin nimi mahtuu kenttään puhelimella.
  const maarat = (n: number, valittu: boolean) => (n > 0 && !valittu ? ` (${n})` : '');
  const teksti = maaraTeksti(lahin ? t.retkia : t.nayta, osumat.length, locale);
  const mittaa = () => trackEvent('shop_search', { kind: v.kind ?? 'all', place: v.place ?? 'all', month: v.month ?? 0, max: v.max ?? 0, results: osumat.length, page: sivu });
  return (
    <div className="kp-haku" role="search">
      <Kentta id="kp-mita" nimi={t.mita} arvo={v.kind ?? ''} vaihda={(x) => aseta({ kind: (x || null) as KauppaLaji | null })}>
        <option value="">{t.kaikkiLajit}</option>
        {KAUPPA_LAJIT.map((l) => <option key={l} value={l}>{t.laji[l]}{maarat(maara({ kind: l }), v.kind === l)}</option>)}
      </Kentta>
      <Kentta id="kp-missa" nimi={t.missa} arvo={v.place ?? ''} vaihda={(x) => aseta({ place: (x || null) as KauppaPaikka | null })}>
        <option value="">{t.kokoLappi}</option>
        {KAUPPA_PAIKAT.map((p) => <option key={p} value={p}>{t.paikka[p]}{maarat(maara({ place: p }), v.place === p)}</option>)}
      </Kentta>
      <Kentta id="kp-milloin" nimi={t.milloin} arvo={v.month ? String(v.month) : ''} vaihda={(x) => aseta({ month: x ? Number(x) : null })}>
        <option value="">{t.milloinVain}</option>
        {kuut.map(({ m, nimi }) => <option key={m} value={m}>{nimi}</option>)}
      </Kentta>
      <Kentta id="kp-kesto" nimi={t.kesto} arvo={v.time ?? ''} vaihda={(x) => aseta({ time: (x || null) as KestoValinta | null })}>
        <option value="">{t.kestot.all}</option>
        {KESTOT.map((k) => <option key={k} value={k}>{t.kestot[k]}{maarat(maara({ time: k }), v.time === k)}</option>)}
      </Kentta>
      <Kentta id="kp-hinta" nimi={t.hinta} arvo={v.max ? String(v.max) : ''} vaihda={(x) => aseta({ max: x ? Number(x) : null })}>
        <option value="">{t.eiRajaa}</option>
        {HINTARAJAT.map((h) => <option key={h} value={h}>{h} €</option>)}
      </Kentta>
      <button type="button" className="lvy-nappi kp-hae" onClick={() => { mittaa(); document.getElementById('kp-tulokset')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); }}>{teksti} <ArrowDown aria-hidden="true" /></button>
    </div>
  );
}
