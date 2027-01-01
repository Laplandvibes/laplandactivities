import { useEffect, useId, useRef, useState, type CSSProperties, type ImgHTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import './valitsin.css';

/**
 * Haun ja varauksen valinta omassa ilmeessä, yhteinen koko verkostolle (Vesa 1.1.2027 puhelimen omasta luettelosta: "valikko aukeaa
 * rumasti", sääntö 147). Puhelimella valinnat nousevat alhaalta paneelina, tietokoneella sama sisältö aukeaa kentän alle.
 *
 * Paneeli on selaimen oma <dialog> ylimmässä kerroksessa: evästeikkuna jää sen alle, kohdistus pysyy paneelissa, Esc sulkee sen ja
 * kohdistus palaa kenttään. Puhelimella avaaminen lisää historiaan yhden askeleen, joten takaisin-nappi sulkee paneelin eikä sivua.
 *
 * Vain ulkoasu ja käytös: kutsuja antaa tekstit lukijan kielellä, määrät omasta datastaan ja kentän luokan.
 */
export interface ValitsimenKohta {
  arvo: string;
  nimi: string;
  /** Kuva painikkeen yläosaan (src, srcSet, sizes, style). */
  kuva?: ImgHTMLAttributes<HTMLImageElement>;
  /** Kuvan päälle, esimerkiksi kuvakuitti. Ei linkkejä, koska kohta on painike. */
  kuvanPaalla?: ReactNode;
  /** Tällä valinnalla ei ole mitään näytettävää: himmeä eikä painettavissa. */
  tyhja?: boolean;
}

/** Leveys, josta alkaen paneeli aukeaa kentän alle. Sama luku on tiedostossa valitsin.css. */
const LEVEA = '(min-width: 768px)';

export default function Valitsin({ nimi, otsikko, kohdat, arvo, vaihda, kaikki, palstat = 3, sulje, nayta, kunNaytetaan, heti = false, luokka = '', piilonimi = false }: {
  /** Kentän nimi ("Milloin") ja paneelin otsikko ("Milloin tulet?"). */
  nimi: string;
  otsikko: string;
  kohdat: readonly ValitsimenKohta[];
  /** Valitun kohdan arvo, '' = ei valintaa. */
  arvo: string;
  vaihda: (arvo: string) => void;
  /** Ei valintaa -painikkeen teksti ("Milloin vain"). Ilman tätä jokin kohta on aina valittuna. */
  kaikki?: string;
  palstat?: 1 | 2 | 3;
  sulje: string;
  /** Paneelin nappi kertoo tuloksen valinnan jälkeen: "Näytä 8 huskyretkeä". */
  nayta?: string;
  /** Napin painamisen jälkeen, kun paneeli on kiinni. */
  kunNaytetaan?: () => void;
  /** Valinta sulkee paneelin heti (järjestys). */
  heti?: boolean;
  luokka?: string;
  /** Kentän nimi vain ruudunlukijalle. */
  piilonimi?: boolean;
}) {
  const id = useId();
  const nappi = useRef<HTMLButtonElement>(null);
  const ikkuna = useRef<HTMLDialogElement>(null);
  const [auki, setAuki] = useState(false);
  const [paikka, setPaikka] = useState<CSSProperties>();
  /** Avoimen paneelin askel historiassa, viimeisin valinta ja se, mitä tehdään, kun askel on purettu. */
  const askel = useRef(false);
  const valittu = useRef<string | null>(null);
  const lopuksi = useRef<(() => void) | null>(null);
  const vaihdaNyt = useRef(vaihda);
  useEffect(() => { vaihdaNyt.current = vaihda; });

  const avaa = () => {
    const d = ikkuna.current;
    const r = nappi.current?.getBoundingClientRect();
    if (!d || !r || auki) return;
    valittu.current = null;
    if (window.matchMedia(LEVEA).matches) {
      const leveys = Math.max(r.width, kohdat.some((k) => k.kuva) ? 620 : heti ? 240 : 460);
      const vasen = Math.max(16, Math.min(r.left, document.documentElement.clientWidth - leveys - 16));
      setPaikka({ top: r.bottom + window.scrollY + 8, left: vasen + window.scrollX, width: leveys });
    } else {
      setPaikka(undefined);
      window.history.pushState(window.history.state, '');
      askel.current = true;
      document.documentElement.classList.add('va-lukittu');
    }
    setAuki(true);
  };

  // Avataan vasta, kun sisältö on piirretty: kohdistus menee valittuun kohtaan, ja tietokoneella sivu vierii sen verran, että nappi näkyy.
  useEffect(() => {
    const d = ikkuna.current;
    if (!auki || !d || d.open) return;
    d.showModal();
    d.querySelector<HTMLElement>('[aria-pressed="true"]:not(:disabled)')?.focus({ preventScroll: true });
    if (paikka) d.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [auki, paikka]);

  useEffect(() => {
    if (!auki) return;
    /** Takaisin-nappi, tai oma history.back() paneelin sulkeuduttua. Edellisellä askeleella on vanha osoite, joten valinta tehdään siihen uudelleen. */
    const takaisin = () => {
      askel.current = false;
      ikkuna.current?.close();
      const v = valittu.current;
      window.setTimeout(() => { if (v !== null) vaihdaNyt.current(v); lopuksi.current?.(); lopuksi.current = null; setAuki(false); }, 0);
    };
    window.addEventListener('popstate', takaisin);
    return () => window.removeEventListener('popstate', takaisin);
  }, [auki]);

  // Sivu vaihtui paneelin ollessa auki.
  useEffect(() => () => document.documentElement.classList.remove('va-lukittu'), []);

  const suljettu = () => {
    document.documentElement.classList.remove('va-lukittu');
    nappi.current?.focus({ preventScroll: true });
    if (askel.current) { window.history.back(); return; }
    if (paikka) { lopuksi.current?.(); lopuksi.current = null; setAuki(false); }
  };
  const valitse = (a: string) => {
    valittu.current = a;
    // Puhelimella järjestys vaihdetaan vasta, kun historian askel on purettu, joten se tehdään vain kerran.
    if (!heti || !askel.current) vaihda(a);
    if (heti) ikkuna.current?.close();
  };

  // Paneelin saa kiinni myös vetämällä sitä kahvasta alas.
  const veto = useRef<number | null>(null);
  const vedetaan = (e: PointerEvent<HTMLElement>) => {
    if (veto.current === null || !ikkuna.current) return;
    ikkuna.current.style.transform = `translateY(${Math.max(0, e.clientY - veto.current)}px)`;
  };
  const vetoLoppui = (e: PointerEvent<HTMLElement>) => {
    if (veto.current === null || !ikkuna.current) return;
    const matka = e.clientY - veto.current;
    veto.current = null;
    ikkuna.current.style.transform = '';
    if (matka > 70) ikkuna.current.close();
  };

  const nyt = kohdat.find((k) => k.arvo === arvo);
  const painike = (k: ValitsimenKohta, koko: boolean) => (
    <button
      key={k.arvo} type="button" aria-pressed={k.arvo === arvo} disabled={k.tyhja && k.arvo !== arvo} onClick={() => valitse(k.arvo)}
      className={`va-kohta${koko ? ' va-kohta--koko' : ''}${k.kuva ? ' va-kohta--kuva' : ''}`}
    >
      {k.kuva && <span className="va-kuva"><img alt="" loading="lazy" decoding="async" {...k.kuva} />{k.kuvanPaalla}</span>}
      <span>{k.nimi}</span>
    </button>
  );

  return (
    <>
      <button
        ref={nappi} type="button" className={`va-kentta ${luokka}`} onClick={avaa} aria-haspopup="dialog" aria-expanded={auki}
        aria-labelledby={`${id}n ${id}a`} data-valittu={(kaikki !== undefined && arvo !== '') || undefined}
      >
        <span id={`${id}n`} className={piilonimi ? 'va-piilo' : 'va-nimi'}>{nimi}</span>
        <span id={`${id}a`} className="va-arvo">{nyt?.nimi ?? kaikki}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <dialog
        ref={ikkuna} className={`va-paneeli${paikka ? ' va-paneeli--alla' : ''}`} style={paikka} aria-labelledby={`${id}o`} onClose={suljettu}
        onClick={(e) => { if (e.target === e.currentTarget) ikkuna.current?.close(); }}
      >
        {auki && (
          <div className="va-sisus">
            <header
              onPointerDown={(e) => { if (!paikka && !(e.target as HTMLElement).closest('button')) { veto.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); } }}
              onPointerMove={vedetaan} onPointerUp={vetoLoppui} onPointerCancel={vetoLoppui}
            >
              <h2 id={`${id}o`}>{otsikko}</h2>
              <button type="button" className="va-sulje" onClick={() => ikkuna.current?.close()}>{sulje}</button>
            </header>
            <div className="va-kohdat" data-palstat={palstat}>
              {kaikki !== undefined && painike({ arvo: '', nimi: kaikki }, true)}
              {kohdat.map((k) => painike(k, false))}
            </div>
            {nayta && (
              <p className="va-alas">
                <button type="button" onClick={() => { lopuksi.current = kunNaytetaan ?? null; ikkuna.current?.close(); }}><span aria-live="polite">{nayta}</span></button>
              </p>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
