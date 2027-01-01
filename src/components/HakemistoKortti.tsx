import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { focalFor } from '../data/images';
import { respImg } from '../lib/respImg';
import PhotoCredit from './PhotoCredit';
import { LAATTA } from './Kuvalaatta';
import { sidoLuvut } from './osat/apu';

/**
 * Kohteet- ja Kategoriat-sivun kortti: kuva kokonaan näkyvissä ja teksti sen alla valkoisella (19.12.2026). Ennen teksti oli kuvan
 * päällä tummassa harsossa, joka peitti kuvasta yli puolet ja katkaisi kuvauksen kesken lauseen (SAANNOT.md kohdat 7, 10 ja 57).
 * `vaaka`: koko rivin kortti, kuva vasemmalla ja teksti oikealla tabletista ylöspäin.
 */
export default function HakemistoKortti({ to, kuva, koko, nimi, paikka, lause, kuvaus, maara, cta, taso: Otsikko = 'h2', vaaka = false, heti = false, className = '' }: {
  to: string; kuva: string; koko: 'hero' | 'half' | 'card'; nimi: string;
  /** Miten perille pääsee. */ paikka?: string; lause?: string; kuvaus?: string; /** Ei kaupan kielellä: sivun retket tulevat kaupasta, ja vanha aktiviteettien määrä olisi eri luku kuin sivulla (Hero 1.1.2027). */ maara?: string; /** Puuttuu etusivulta, jossa koko kortti on linkki ja nuoli riittää. */ cta?: string; taso?: 'h2' | 'h3';
  vaaka?: boolean;
  /** Sivun ensimmäinen kuva: ladataan heti. */ heti?: boolean; className?: string;
}) {
  return (
    <Link to={to} className={`${LAATTA} flex-col ${vaaka ? 'md:flex-row' : ''} ${className}`}>
      <div className={`relative shrink-0 overflow-hidden bg-[#DCE4EE] ${vaaka ? 'h-56 sm:h-72 md:h-auto md:min-h-80 md:w-3/5' : 'h-48 sm:h-52 lg:h-56'}`}>
        <img src={kuva} {...respImg(kuva, koko)} alt={nimi} width="800" height="600" loading={heti ? 'eager' : 'lazy'} fetchPriority={heti ? 'high' : undefined} decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" style={{ objectPosition: focalFor(kuva) }} />
        <PhotoCredit src={kuva} />
      </div>
      <div className={`flex min-w-0 flex-1 flex-col p-5 ${vaaka ? 'md:justify-center md:p-8 lg:p-10' : ''}`}>
        <Otsikko className={`font-body font-bold leading-tight text-[#0F172A] ${vaaka ? 'text-[26px] lg:text-[32px]' : 'text-[22px]'}`}>{nimi}</Otsikko>
        {lause && <p className="mt-1 text-base font-semibold leading-snug text-[#002F6C]">{lause}</p>}
        {kuvaus && <p className="mt-2 text-base leading-normal text-[#0F172A] [text-wrap:pretty]">{kuvaus}</p>}
        {paikka && <p className="mt-2 flex items-start gap-1.5 text-base leading-snug text-[#334155]"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span className="[text-wrap:balance]">{sidoLuvut(paikka)}</span></p>}
        <div className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-4 ${vaaka ? 'md:justify-start md:gap-x-6' : 'mt-auto'}`}>
          {maara && <span className="text-[0.9375rem] text-[#334155]">{maara}</span>}
          <span className="inline-flex items-center gap-1.5 text-base font-bold text-[#002F6C]">{cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  );
}
