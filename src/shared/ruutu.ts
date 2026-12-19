/**
 * Ensimmäinen ruutu kuuluu lukijalle (Vesa 18.12.2026, verkosto-kuntoon/SAANNOT.md kohta 8): evästekortti, sovelluskutsu ja
 * uutiskirjekutsu eivät peitä sen tekstiä eivätkä nappeja. Tämä tiedosto kertoo, missä on tilaa ja milloin ensimmäinen ruutu
 * on ohitettu. Kanoninen lv-opsin shared/ruutu.ts, sivustoilla vendoroitu kopio.
 */
import { useEffect, useState, type RefObject } from 'react';

const nakyy = (el: Element | null): boolean =>
  !!el && (el as Element & { checkVisibility?: (o: object) => boolean })
    .checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false;

/** Näkyvän tekstin ja nappien laatikot ruudulla. Tekstistä mitataan kirjoitetut rivit, ei palstan leveyttä. */
function esteet(oma: string): DOMRect[] {
  const ulos: DOMRect[] = [];
  const lisaa = (el: Element | null, r: DOMRect) => {
    if (r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < window.innerHeight && !el?.closest(oma) && nakyy(el)) ulos.push(r);
  };
  document.querySelectorAll('a,button,input,select,textarea').forEach((el) => lisaa(el, el.getBoundingClientRect()));
  const tekstit = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const alue = document.createRange();
  for (let n = tekstit.nextNode(); n; n = tekstit.nextNode()) {
    if (!n.nodeValue?.trim()) continue;
    alue.selectNodeContents(n);
    lisaa(n.parentElement, alue.getBoundingClientRect());
  }
  return ulos;
}

export type Kohta = { vasen: number; alas: number };

/**
 * Paikka, jossa kortti ei peitä tekstiä eikä nappeja: vasen tai oikea alakulma, tarvittaessa hieman ylempänä (kuvateksti
 * kulmassa). Ei koskaan keskellä ruutua, koska siellä kortti peittäisi pääkuvan aiheen. Puhelimella kortti on ruudun
 * levyinen, joten vaihtoehtoja on yksi. Jos tilaa ei ole, palauttaa null.
 */
export function vapaaKohta(leveys: number, korkeus: number, reuna: number, oma: string): Kohta | null {
  const [w, h] = [window.innerWidth, window.innerHeight];
  const laatikot = esteet(oma);
  const oikea = w - leveys - reuna;
  const sarakkeet = oikea - reuna > 40 ? [reuna, oikea] : [reuna];
  for (let alas = reuna; alas <= reuna + 72; alas += 24) {
    for (const vasen of sarakkeet) {
      const yla = h - alas - korkeus;
      const osuu = laatikot.some((r) => r.left < vasen + leveys + 8 && r.right > vasen - 8 && r.top < h - alas + 8 && r.bottom > yla - 8);
      if (!osuu) return { vasen, alas };
    }
    if (sarakkeet.length === 1) break;
  }
  return null;
}

/** Ensimmäinen ruutu on ohitettu, kun sitä on jäljellä alle kolmannes tai lyhyt sivu on vieritetty loppuun. */
export function ensiruutuOhi(): boolean {
  if (typeof window === 'undefined') return false;
  const { scrollY, innerHeight } = window;
  return scrollY > innerHeight * 0.7 || (scrollY > 60 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4);
}

/** Kuinka suuri osa sivun sisällöstä on vieritetty, 0–1. Alatunnistetta ei lasketa: puhelimella se on 3–4 ruutua, joten 75 % koko
 *  sivusta tuli vasta sivun oman uutiskirjeosion kohdalla eikä kutsu näkynyt koskaan. */
export function luettuOsuus(): number {
  const ala = document.querySelector('footer[data-fv]');
  const loppu = ala ? ala.getBoundingClientRect().top + window.scrollY : document.documentElement.scrollHeight;
  const matka = loppu - window.innerHeight;
  return matka > 0 ? window.scrollY / matka : 0;
}

/** Päivittyy vierittäessä, joten ylös palatessa vastaus on taas ei. */
export function useEnsiruutuOhi(): boolean {
  const [ohi, setOhi] = useState(ensiruutuOhi);
  useEffect(() => {
    const paivita = () => setOhi(ensiruutuOhi());
    paivita();
    window.addEventListener('scroll', paivita, { passive: true });
    window.addEventListener('resize', paivita);
    return () => {
      window.removeEventListener('scroll', paivita);
      window.removeEventListener('resize', paivita);
    };
  }, []);
  return ohi;
}

/** Varaa sivun loppuun kortin korkuisen tilan, jotta viimeinenkin rivi tulee näkyviin kortin takaa. */
export function useVaraTila(ref: RefObject<HTMLElement | null>, nakyvissa: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!nakyvissa || !el) return;
    const ennen = document.body.style.paddingBottom;
    document.body.style.paddingBottom = `${Math.ceil(el.getBoundingClientRect().height) + 20}px`;
    return () => { document.body.style.paddingBottom = ennen; };
  }, [ref, nakyvissa]);
}

/** Onko kutsun paikalla jo jotain kiinteää (varausnappi, evästekortti, toinen kutsu) tai ikkuna auki? Kutsu on puhelimella
 *  ruudun levyinen ja leveämmällä oikeassa alakulmassa (perhe.css .lvy-kutsu). */
export function alareunaVarattu(oma: Element | null): boolean {
  if (document.querySelector('[data-lv-cookie-prompt], [role="dialog"][aria-modal="true"]')) return true;
  if ([...document.querySelectorAll('.lvy-kutsu:not([hidden])')].some((k) => k !== oma)) return true;
  const [w, h] = [window.innerWidth, window.innerHeight];
  const kohdat = w < 640 ? [w * 0.15, w * 0.5, w * 0.85] : [w - 380, w - 200, w - 40];
  return kohdat.some((x) =>
    document.elementsFromPoint(x, h - 40).some((el) => {
      if (oma?.contains(el)) return false;
      for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
        const tyyli = getComputedStyle(e);
        // Koko ruudun korkuinen kiinteä taustakuva ei ole palkki.
        if (tyyli.position === 'fixed' && tyyli.pointerEvents !== 'none') return e.getBoundingClientRect().height < h * 0.5;
      }
      return false;
    }),
  );
}

/** Vain näkyvään tekstiin: luku ja sen yksikkö samalle riville ("18 vuotta") ja & tai + seuraavan sanan mukaan. */
export const sido = (s: string): string => s.replace(/(\d) (?=[\p{L}%°€])/gu, '$1\u00A0').replace(/ ([&+]) /g, ' $1\u00A0');

/** Mediaehto Reactissa. Sivut piirtyvät vain selaimessa, joten ensimmäinenkin arvo on oikea. */
export function useMedia(ehto: string): boolean {
  const [osuu, setOsuu] = useState(() => typeof window !== 'undefined' && window.matchMedia(ehto).matches);
  useEffect(() => {
    const mq = window.matchMedia(ehto);
    const paivita = () => setOsuu(mq.matches);
    paivita();
    mq.addEventListener('change', paivita);
    return () => mq.removeEventListener('change', paivita);
  }, [ehto]);
  return osuu;
}
