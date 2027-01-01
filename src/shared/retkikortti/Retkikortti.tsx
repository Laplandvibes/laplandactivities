import { pitkaSana } from '../../lib/pitkaSana';
import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';
import './retkikortti.css';

/**
 * Retkikortti, verkoston yhteinen (Vesa 18.12.2026, verkosto-kuntoon/SAANNOT.md kohta 37). Kanoninen lv-opsin
 * shared/retkikortti/, sivustoilla ja sovelluksessa vendoroitu kopio.
 *
 * Vain ulkoasu: kutsuja hakee tiedot, muotoilee ne lukijan kielelle ja antaa napin valmiina linkkinä (luokka rk-nappi), joten
 * linkit, rel-määreet ja seuranta pysyvät kutsujan omina. Puuttuvaa tietoa ei piirretä tyhjänä ruutuna.
 */
/** Tietoruutu: kuvake, nimi ja arvo (Kesto, 3 tuntia) tai pelkkä arvo (Lämpimät varusteet), jonka edessä on pallo. */
export type RetkiTieto = { ikoni?: 'kello' | 'ika' | 'kausi' | 'ohjaa' | 'ruoka' | 'juoma' | 'haku'; nimi?: string; arvo: string };

const IKONIT: Record<NonNullable<RetkiTieto['ikoni']>, ReactNode> = {
  kello: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  ika: <><circle cx="9" cy="7.5" r="3.2" /><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20" /><circle cx="17.5" cy="11.5" r="2.2" /><path d="M17.5 16.2a3.6 3.6 0 0 1 3.3 3.6V20" /></>,
  kausi: <><rect x="4" y="5.5" width="16" height="14.5" rx="2.5" /><path d="M4 10.5h16M8.5 3v4M15.5 3v4" /></>,
  ohjaa: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="2.2" /><path d="M3.8 10.6 9.9 12M20.2 10.6 14.1 12M12 14.2v6.2" /></>,
  ruoka: <><path d="M6.5 3.5v6a2.5 2.5 0 0 0 5 0v-6M9 12v8.5M9 3.5V9" /><path d="M17.5 20.5v-7M17.5 13.5c-2 0-2.5-2-2.5-4.5s1-5.5 2.5-5.5z" /></>,
  juoma: <><path d="M5 9.5h11.5v6a4.5 4.5 0 0 1-4.5 4.5H9.5a4.5 4.5 0 0 1-4.5-4.5z" /><path d="M16.5 11h1.5a2.5 2.5 0 0 1 0 5h-1.5M8.5 3.5v2.5M12.5 3.5v2.5" /></>,
  haku: <><path d="M4 16.5v-9a2 2 0 0 1 2-2h9l4.5 5v6H4z" /><circle cx="8" cy="17" r="2" /><circle cx="16" cy="17" r="2" /><path d="M4 10.5h15" /></>,
};

export default function Retkikortti({ kuva, kuvanPaalla, laji, nimi, nimenKieli, kuka, arvio, teksti, levea, tiedot = [], lisa, hinta, nappi, ...juuri }: {
  /** Kuvan määreet sellaisenaan (src, srcSet, sizes, alt). null: ei kuvaa, sävytetty pohja. */
  kuva: ImgHTMLAttributes<HTMLImageElement> | null;
  /** Kuvan päälle: kuvakuitti tai muu oma pieni osa. */
  kuvanPaalla?: ReactNode;
  /** Laji kuvan kulmassa: teksti tai valmis linkki (luokka rk-laji). */
  laji?: ReactNode;
  nimi: string;
  /** Nimen kieli, jos se on muu kuin sivun kieli. */
  nimenKieli?: string;
  /** Paikka ja järjestäjä yhdellä rivillä. */
  kuka?: ReactNode;
  /** Arvosana ja arvioiden määrä valmiina tekstinä. Vain luvallisesta ja tuoreesta lähteestä, muuten jätetään pois. */
  arvio?: ReactNode;
  /** Lyhyt kuvaus, jos kortilla on sellainen. Näkyy kokonaan, joten kutsuja antaa kokonaisia virkkeitä. */
  teksti?: ReactNode;
  /** Yksinäinen kortti täyttää rivin: kuva vasemmalla, tiedot oikealla. md = 768–1023 px, lg = 1024 px ja yli. Teksti näkyy vain leveässä. */
  levea?: { md?: boolean; lg?: boolean; teksti?: ReactNode };
  /** Enintään kaksi tietoruutua. */
  tiedot?: readonly RetkiTieto[];
  /** Lisärivi, esimerkiksi myyjätieto ja seuraava lähtö. */
  lisa?: ReactNode;
  /** "alkaen", "115 €", "/ henkilö". Ilman hintaa nappi on palkin levyinen. */
  hinta?: { ennen?: string; arvo: string; jalkeen?: string } | null;
  nappi: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>) {
  return (
    <article {...juuri} className={['rk', levea?.md && 'rk--levea-md', levea?.lg && 'rk--levea-lg', juuri.className].filter(Boolean).join(' ')}>
      <div className="rk-kuva">
        {kuva && <img loading="lazy" decoding="async" width={800} height={533} {...kuva} alt={kuva.alt ?? ''} />}
        {typeof laji === 'string' ? <span className="rk-laji">{laji}</span> : laji}
        {kuvanPaalla && <div className="rk-paalla">{kuvanPaalla}</div>}
      </div>
      <div className="rk-levy">
        <div className="rk-nimi">
          <h3 lang={nimenKieli} {...pitkaSana(nimi)}>{nimi}</h3>
          {kuka && <p className="rk-kuka">{kuka}</p>}
          {arvio && <p className="rk-arvio">{arvio}</p>}
          {teksti && <p className="rk-teksti">{teksti}</p>}
          {levea?.teksti && <p className="rk-levateksti" lang={nimenKieli}>{levea.teksti}</p>}
        </div>
        {tiedot.length > 0 && (
          <div className="rk-tiedot">
            {tiedot.slice(0, 2).map((t) => (
              <div key={t.arvo}>
                {t.ikoni ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{IKONIT[t.ikoni]}</svg> : <i aria-hidden="true" />}
                <span>{t.nimi && <small>{t.nimi}</small>}<b>{t.arvo}</b></span>
              </div>
            ))}
          </div>
        )}
        {lisa && <div className="rk-lisa">{lisa}</div>}
      </div>
      <div className={`rk-hinta${hinta ? '' : ' rk-hinta--nappi'}`}>
        {hinta && <p>{hinta.ennen}{' '}<b>{hinta.arvo} {hinta.jalkeen && <span>{hinta.jalkeen}</span>}</b></p>}
        {nappi}
      </div>
    </article>
  );
}
