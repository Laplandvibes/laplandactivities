import { useState, type ImgHTMLAttributes, type ReactNode } from 'react';
import Varauskortti, { type VarauskortinTieto } from '../varauskortti/Varauskortti';
import { TANAAN_PAIKAT, type TanaanPaikka, type TanaanVastaus } from './retket.ts';
import { lahinPaikka, suomenPaiva, valitse, type Ehdotus, type Paikka } from './saannot.ts';
import type { TanaanTekstit } from './tekstit.ts';
import { euroa, isolla, kello, kesto, kilometrit, lampotila, maara } from './muotoilut.ts';
import './tanaan.css';

/** Mitä kortti näyttää retkestä: kutsujan omat kuva, nimi, järjestäjä ja varausnappi (luokka vk-nappi). */
export interface TanaanKortti { nimi: string; kuka: string; kuva: ImgHTMLAttributes<HTMLImageElement>; kuvanPaalla?: ReactNode; nappi: ReactNode; /** Hinnan viereen: kenen kautta varataan ja mainoksen merkintä. */ myyja?: ReactNode }

function syyLause(e: Ehdotus, t: TanaanTekstit, locale: string): string {
  if (e.syy === 'edullisin') return t.halvin;
  if (e.syy === 'lapset') {
    return e.retki.ika ? t.ikaraja.replace('{n}', String(e.retki.ika)) : t.kaikenikaisille;
  }
  const s = e.saaSyy;
  if (!s) return '';
  if (s.laji === 'revontulet') return t.revontulet.replace('{n}', String(s.pct));
  const lause = s.laji === 'tuuli' ? (e.retki.saa === 'metsa' ? t.tuuliMetsa : t.tuuli) : s.laji === 'tyyni' ? (s.wind <= 3 ? t.tyyni : t.eiTuulta) : t[s.laji];
  return lause.replace('{n}', String(s.wind)).replace('{x}', lampotila(t, s.temp, locale));
}

/**
 * MITÄ TÄNÄÄN? Kolme retkeä, joissa on tilaa, ja jokaisella oma syy. Sama osa retkikaupassa ja sovelluksessa: kutsuja antaa
 * tekstit, kortin osat ja linkit. Sijaintia kysytään vain, kun kävijä painaa Lähelläni, eikä sitä lähetetä minnekään.
 * `kysymys` on paikka vapaalle kysymykselle ("meitä on kaksi ja lapsi, mitä illalla"), jota ei ole vielä.
 */
export default function Tanaan({ tieto, tila, nyt, t, locale, paikka: aloitus, kortti, lista, kysymys, jatko, paikkanapit = true }: {
  tieto: TanaanVastaus | null; tila: 'haetaan' | 'valmis' | 'virhe'; nyt: number; t: TanaanTekstit; locale: string;
  paikka: TanaanPaikka;
  /** `pv` on lähdön päivä (2026-12-28) varauslinkkiin, ja `hinta` kertoo, näkyykö kortissa hinta. */
  kortti: (id: string, pv: string, hinta: boolean) => TanaanKortti | null;
  /** Linkki koko listaan, kun vapaita lähtöjä ei ole. */
  lista: (p: TanaanPaikka) => ReactNode;
  kysymys?: ReactNode;
  /** Osan jatko korttien alla samassa kehyksessä, esimerkiksi yritysten ilmoittamat viime hetken paikat. */
  jatko?: ReactNode;
  /** Paikkakuntien napit. Pois, kun samalla näkymällä on jo paikan valinta, kuten sovelluksen rulla. Lähelläni jää. */
  paikkanapit?: boolean;
}) {
  const [valittu, setValittu] = useState<TanaanPaikka | null>(null);
  const [oma, setOma] = useState<Paikka | null>(null);
  const [haku, setHaku] = useState<'ei' | 'haetaan' | 'eiLupaa' | 'kaukana'>('ei');
  const paikka = valittu ?? aloitus;
  const tulos = valitse(tieto, oma ?? TANAAN_PAIKAT[paikka], nyt);
  const tama = suomenPaiva(new Date(nyt));

  const lahella = () => {
    if (!('geolocation' in navigator)) { setHaku('eiLupaa'); return; }
    setHaku('haetaan');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const p = { lat: coords.latitude, lng: coords.longitude };
        const l = lahinPaikka(p);
        if (l) { setOma(p); setValittu(l); setHaku('ei'); } else { setOma(null); setHaku('kaukana'); }
      },
      () => { setOma(null); setHaku('eiLupaa'); },
      { maximumAge: 10 * 60_000, timeout: 10_000 },
    );
  };

  const saa = tieto?.saa[paikka]?.find((h) => Date.parse(h.t) + 3_600_000 > nyt);
  const taivas = saa && saa.cloud !== null ? t.taivas[saa.cloud < 30 ? 'selkea' : saa.cloud < 70 ? 'puoli' : 'pilvi'] : '';
  const saaLause = saa && saa.temp !== null
    ? (taivas ? t.nytTaivas : t.nyt).replace('{paikka}', t.paikat[paikka].missa).replace('{x}', lampotila(t, saa.temp, locale)).replace('{taivas}', taivas)
    : '';
  const tarjolla = tulos.ehdotukset.length === 0 ? '' : tulos.tanaan > 0 ? ((tulos.tanaan === 1 && t.tarjollaTanaanYksi) || t.tarjollaTanaan).replace('{n}', String(tulos.tanaan)) : tulos.huomenna > 0 ? t.tarjollaHuomenna.replace('{n}', String(tulos.huomenna)) : t.tarjollaMyohemmin;
  const paiva = (e: Ehdotus) => (e.paivia === 0 ? t.tanaan : e.paivia === 1 ? t.huomenna : isolla(new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: 'UTC' }).format(new Date(`${e.lahto.pv}T12:00:00Z`)), locale));
  const matka = (e: Ehdotus) => (oma ? t.matkaSinusta.replace('{matka}', kilometrit(Math.max(1, e.km), locale)) : e.km <= 2 ? t.lahtoKeskustasta.replace('{x}', t.paikat[paikka].mista) : t.matkaPaikasta.replace('{matka}', kilometrit(e.km, locale)).replace('{x}', t.paikat[paikka].mista));

  return (
    <div className="tn-kehys">
    <div className={paikkanapit ? 'tn' : 'tn tn--yksi'} data-tanaan={tama}>
      <div className="tn-yla">
        <div>
          <h2>{t.otsikko}</h2>
          <p>{[saaLause, tarjolla].filter(Boolean).join(' ') || t.johdanto}</p>
        </div>
        <div className="tn-paikat" role="group" aria-label={t.valitse}>
          <button type="button" className="tn-oma" aria-pressed={oma !== null} onClick={oma && !paikkanapit ? () => { setOma(null); setValittu(null); } : lahella}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></svg>
            {haku === 'haetaan' ? t.haetaan : t.lahella}
          </button>
          {paikkanapit && (Object.keys(TANAAN_PAIKAT) as TanaanPaikka[]).map((p) => (
            <button key={p} type="button" aria-pressed={!oma && p === paikka} onClick={() => { setOma(null); setValittu(p); setHaku('ei'); }}>{t.paikat[p].nimi}</button>
          ))}
        </div>
      </div>
      {(haku === 'eiLupaa' || haku === 'kaukana') && <p className="tn-viesti" role="status">{haku === 'eiLupaa' ? t.eiLupaa : t.kaukana}</p>}
      {kysymys}

      {tulos.ehdotukset.length > 0 ? (
        <ul className="tn-kortit" data-maara={tulos.ehdotukset.length}>
          {tulos.ehdotukset.map((e) => {
            const k = kortti(e.retki.id, e.lahto.pv, e.hinta !== null);
            if (!k) return null;
            const syy = syyLause(e, t, locale);
            const tiedot: VarauskortinTieto[] = [
              { ikoni: 'kello', arvo: `${paiva(e)} ${t.klo.replace('{x}', kello(e.lahto.klo, locale))}` },
              { ikoni: 'paikat', nimi: e.lahto.paikkoja === null ? t.paikkoja : t.vapaana, arvo: e.lahto.paikkoja === null ? t.tilaa : maara(t.paikkaa, e.lahto.paikkoja, locale) },
            ];
            return (
              <li key={e.retki.id} className="vk-solu">
                <Varauskortti
                  data-tanaan-syy={e.syy}
                  kuva={k.kuva} kuvanPaalla={k.kuvanPaalla}
                  merkki={t.syy[e.syy]} nimi={k.nimi} kuka={k.kuka} tiedot={tiedot}
                  lisa={<>{syy && <p className="tn-syy"><b>{syy}</b></p>}<p className="tn-syy">{t.kestoJaMatka.replace('{x}', kesto(e.retki.kesto, locale)).replace('{matka}', matka(e))}</p>{e.hinta === null && <p className="tn-merkinta">{t.hintaVaraussivulla}</p>}</>}
                  hinnat={e.hinta === null ? [] : [{ arvo: euroa(e.hinta, locale), alla: t.henkilo.replace(/^\/\s*/, '') }]} myyja={k.myyja}
                  nappi={k.nappi}
                />
              </li>
            );
          })}
        </ul>
      ) : tila === 'haetaan' ? (
        <div className="tn-kortit" aria-hidden="true">{[0, 1, 2].map((i) => <div key={i} className="tn-skeleton" />)}</div>
      ) : (
        <div className="tn-ei"><p>{tila === 'virhe' ? t.virhe : t.eiMitaan}</p>{lista(paikka)}</div>
      )}

      <details className="tn-saannot">
        <summary>{t.naotsikko}<i aria-hidden="true" /></summary>
        <ul>{t.saannot.map((s) => <li key={s}>{s}</li>)}</ul>
      </details>
      {tieto && tulos.ehdotukset.length > 0 && <p className="tn-pieni">{t.luettu.replace('{x}', t.klo.replace('{x}', new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Helsinki' }).format(new Date(tieto.luettu))))}</p>}

      {/* Jatko on viimeisenä: säännöt ja lukuaika koskevat vain yllä olevia retkiä. */}
      {jatko}
    </div>
    </div>
  );
}
