import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';
import './varauskortti.css';

/**
 * Varauskortti, verkoston yhteinen (Vesan hyväksymä malli 1.1.2027, Shared/rivitys-20270101/malli-varauskortti). Kuva, nimi, tekijä,
 * kaksi tietoa kuvakkeineen, hinnat vierekkäin ja yksi nappi. Puhelimella kuva on ylhäällä, leveässä solussa vasemmalla.
 *
 * Vain ulkoasu: kutsuja hakee tiedot, muotoilee ne lukijan kielelle ja antaa napin valmiina linkkinä (luokka vk-nappi), joten linkit,
 * rel-määreet ja seuranta pysyvät kutsujan omina. Puuttuvaa tietoa ei piirretä tyhjänä. Kortin kehyksellä on luokka vk-solu.
 */
export type VarauskortinIkoni = 'kello' | 'ika' | 'kausi' | 'ohjaa' | 'ruoka' | 'juoma' | 'haku' | 'paikat' | 'vaatimus';
export interface VarauskortinTieto { ikoni: VarauskortinIkoni; /** Ruudunlukijalle, kun arvo ei yksin riitä. */ nimi?: string; arvo: string }
export interface VarauskortinHinta { /** "alkaen" */ ennen?: string; arvo: string; /** Kenen hinta: aikuinen, lapsi 4–11 v, / henkilö. */ alla?: ReactNode }

const IKONIT: Record<VarauskortinIkoni, ReactNode> = {
  kello: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  ika: <><circle cx="9" cy="7.5" r="3.2" /><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20" /><circle cx="17.5" cy="11.5" r="2.2" /><path d="M17.5 16.2a3.6 3.6 0 0 1 3.3 3.6V20" /></>,
  kausi: <><rect x="4" y="5.5" width="16" height="14.5" rx="2.5" /><path d="M4 10.5h16M8.5 3v4M15.5 3v4" /></>,
  ohjaa: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="2.2" /><path d="M3.8 10.6 9.9 12M20.2 10.6 14.1 12M12 14.2v6.2" /></>,
  ruoka: <path d="M6.5 3.5v6a2.5 2.5 0 0 0 5 0v-6M9 12v8.5M9 3.5V9M17.5 20.5v-7M17.5 13.5c-2 0-2.5-2-2.5-4.5s1-5.5 2.5-5.5z" />,
  juoma: <path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v2.5M12.5 3v2.5" />,
  haku: <><path d="M4 16.5v-9a2 2 0 0 1 2-2h9l4.5 5v6H4z" /><circle cx="8" cy="17" r="2" /><circle cx="16" cy="17" r="2" /><path d="M4 10.5h15" /></>,
  vaatimus: <><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><circle cx="8.8" cy="11" r="2" /><path d="M5.8 15.8a3.2 3.2 0 0 1 6 0M14.5 10h3M14.5 13.5h3" /></>,
  paikat: <path d="M4 8.5a1.5 1.5 0 0 0 1.5-1.5h13A1.5 1.5 0 0 0 20 8.5v2a1.5 1.5 0 0 0 0 3v2a1.5 1.5 0 0 0-1.5 1.5h-13A1.5 1.5 0 0 0 4 15.5v-2a1.5 1.5 0 0 0 0-3zM14 7.5v9" />,
};

export default function Varauskortti({ kuva, kuvanPaalla, merkki, nimi, nimenKieli, otsikko: Otsikko = 'h3', kuka, tiedot = [], lisa, hinnat = [], myyja, nappi, ...juuri }: {
  /** Kuvan määreet sellaisenaan (src, srcSet, sizes, alt). null: ei kuvaa, sävytetty pohja. */
  kuva: ImgHTMLAttributes<HTMLImageElement> | null;
  kuvanPaalla?: ReactNode;
  /** Merkki nimen yllä, esimerkiksi Suora varaus. */
  merkki?: string;
  nimi: string;
  nimenKieli?: string;
  /** Otsikkotaso, yksi alempi kuin osion otsikko. */
  otsikko?: 'h3' | 'h4';
  /** Järjestäjä ja paikka. */
  kuka?: ReactNode;
  /** Enintään kaksi tietoa. */
  tiedot?: readonly VarauskortinTieto[];
  /** Lisärivi tietojen alla, esimerkiksi eri kestot omina linkkeinään. */
  lisa?: ReactNode;
  /** Aikuisen hinta ja lapsen hinta. */
  hinnat?: readonly VarauskortinHinta[];
  /** Hintojen viereen lapsen hinnan paikalle, kun lapsen hintaa ei ole: kenen kautta varataan ja mainoksen merkintä. */
  myyja?: ReactNode;
  nappi: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>) {
  return (
    <article {...juuri} className={`vk ${juuri.className ?? ''}`}>
      <div className="vk-kuva">
        {kuva && <img loading="lazy" decoding="async" width={800} height={500} {...kuva} alt={kuva.alt ?? ''} />}
        {kuvanPaalla && <div className="vk-paalla">{kuvanPaalla}</div>}
      </div>
      <div className="vk-levy">
        {merkki && <p className="vk-merkki">{merkki}</p>}
        <Otsikko lang={nimenKieli}>{nimi}</Otsikko>
        {kuka && <p className="vk-kuka">{kuka}</p>}
        {tiedot.length > 0 && (
          <ul className="vk-tiedot">
            {tiedot.slice(0, 2).map((t) => <li key={t.ikoni}><svg viewBox="0 0 24 24" aria-hidden="true">{IKONIT[t.ikoni]}</svg>{t.nimi && <span className="vk-piilo">{t.nimi} </span>}{t.arvo}</li>)}
          </ul>
        )}
        {lisa && <div className="vk-lisa">{lisa}</div>}
        {(hinnat.length > 0 || myyja) && (
          <div className="vk-hinnat">
            {hinnat.slice(0, 2).map((h) => <p key={h.arvo + String(h.ennen)}><b>{h.ennen && <small>{h.ennen} </small>}{h.arvo}</b>{h.alla && <span>{h.alla}</span>}</p>)}
            {myyja && hinnat.length < 2 && <div>{myyja}</div>}
          </div>
        )}
        {nappi}
      </div>
    </article>
  );
}
