import type { ReactNode } from 'react';
import { sido, sidoLuvut } from './apu';

/** Sivun osat hubin järjestelmästä (shared/uusiIlme/osat.css, luokat ev-*). Sivuston omat tyylit ovat etusivu.css:ssä (ak-*). */
const NUOLI = { oikea: 'M5 12h14M13 6l6 6-6 6', ulos: 'M7 17 17 7M8 7h9v9' } as const;
export function Nuoli({ suunta = 'oikea' }: { suunta?: keyof typeof NUOLI }) {
  return (
    <svg className="ev-nuoli" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={NUOLI[suunta]} />
    </svg>
  );
}

/** Osion otsikko kuten hubissa: otsikko, pinkki viiva ja selitys samasta vasemmasta reunasta, linkki tai nappi rivin oikeassa päässä. */
export function OsionOtsikko({ id, otsikko, johdanto, children }: { id?: string; otsikko: ReactNode; johdanto?: string; children?: ReactNode }) {
  return (
    <header className="ev-ots">
      <div>
        <h2 id={id}>{typeof otsikko === 'string' ? sido(otsikko) : otsikko}</h2>
        {johdanto && <p className="ev-ots-johdanto">{sidoLuvut(johdanto)}</p>}
      </div>
      {children && <div className="ev-ots-oikea">{children}</div>}
    </header>
  );
}

/** Hakemistosivun pääotsikko: sama rakenne kuin osion otsikolla, samasta vasemmasta reunasta kuin alla olevat kortit. */
export function SivunOtsikko({ otsikko, johdanto }: { otsikko: ReactNode; johdanto: string }) {
  return (
    <header className="ak-sivuots">
      <h1>{otsikko}</h1>
      <p>{sidoLuvut(johdanto)}</p>
    </header>
  );
}

/** Opasteksti koko palstan levyisessä kortissa: isolla näytöllä kappaleet vierekkäin, joten rivit eivät veny. */
export function OpasKortti({ otsikko, kappaleet, className = '' }: { otsikko: string; kappaleet: readonly string[]; className?: string }) {
  return (
    <section className={`ak-opas ${className}`}>
      <h2>{sido(otsikko)}</h2>
      <div>{kappaleet.map((k) => <p key={k.slice(0, 40)}>{sidoLuvut(k)}</p>)}</div>
    </section>
  );
}

/** Usein kysytyt: kaksi palstaa. Parittomassa määrässä ensimmäinen on koko leveä ja valmiiksi auki, joten viimeinen rivi on täysi. */
export function Kysymykset({ items }: { items: readonly { q: string; a: ReactNode }[] }) {
  const pariton = items.length % 2 === 1;
  return (
    <div className="ak-ukk">
      {items.map((f, i) => (
        <details key={f.q} className={pariton && i === 0 ? 'ak-ukk-leve' : undefined} open={pariton && i === 0 ? true : undefined}>
          <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
          <div>{f.a}</div>
        </details>
      ))}
    </div>
  );
}
