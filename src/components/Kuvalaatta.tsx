import type { ReactNode } from 'react';
import { focalFor } from '../data/images';
import { respImg } from '../lib/respImg';
import { tavuta } from '../lib/tavut';
import { useLang } from '../i18n/useLang';
import PhotoCredit from './PhotoCredit';

/** Kortin kehys: sama reuna, kulma ja varjo kaikissa etusivun kuvakorteissa. */
export const LAATTA = 'group flex h-full overflow-hidden rounded-2xl border border-[#9DB4D2] bg-white text-[#0F172A] no-underline shadow-[0_2px_4px_rgb(0_47_108/0.07),0_22px_34px_-22px_rgb(0_47_108/0.5)] transition-colors hover:border-[#002F6C]';

/**
 * Kuvakortin sisältö. Vesa 18.12.2026: kortti, joka kertoo eläimestä, autosta, reitistä tai vuodenajasta, näyttää siitä valokuvan
 * eikä viivaikonia laatikossa (SAANNOT.md kohdat 55 ja 56).
 * `rivi`: puhelimella kuva on vasemmalla ja teksti vieressä, tabletista ylöspäin kuva on päällä.
 */
export default function Kuvalaatta({ kuva, alt, nimi, taso = 'h3', rivi = false, oma, children }: {
  kuva: string; alt: string; nimi: ReactNode; taso?: 'h3' | 'p'; rivi?: boolean;
  /** Kumppanin syötteestä tuleva kuva: ei omia kokoja eikä tekijämerkintää. */
  oma?: boolean;
  children?: ReactNode;
}) {
  const Nimi = taso;
  const lang = useLang();
  return (
    <>
      <div className={`block shrink-0 overflow-hidden bg-[#DCE4EE] ${rivi ? 'max-sm:w-[118px] sm:aspect-[3/2] sm:w-full' : 'aspect-[3/2] w-full'}`}>
        <img
          src={kuva}
          {...(oma ? {} : respImg(kuva, 'card'))}
          alt={alt}
          width={600}
          height={400}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={oma ? undefined : { objectPosition: focalFor(kuva) }}
        />
      </div>
      {!oma && <PhotoCredit src={kuva} />}
      <div className={`flex min-w-0 flex-1 flex-col ${rivi ? 'px-3.5 py-3 max-sm:justify-center' : 'p-3.5 sm:p-4'}`}>
        <Nimi className="font-body text-[17px] font-bold leading-snug text-[#0F172A] text-balance hyphens-auto [hyphenate-limit-chars:12_4_4] [overflow-wrap:break-word] max-sm:leading-[1.22]">{typeof nimi === 'string' ? tavuta(nimi, lang) : nimi}</Nimi>
        {children}
      </div>
    </>
  );
}
