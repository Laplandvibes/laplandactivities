import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { getActivityById, OFFICIAL_SITE } from '../../data/activities';
import { focalFor, imageForActivity } from '../../data/images';
import { LIPUT, LIPUT_VOIMASSA, NAHTAVAA } from '../../data/kohdeNahtavaa';
import { useHtmlLang, useLang } from '../../i18n/useLang';
import { respImg } from '../../lib/respImg';
import { localizeActivity } from '../../locales/data';
import type { KauppaCopy } from '../../locales/kauppa';
import { RETKET } from '../../locales/retket';
import { euroa } from '../../shared/tanaan/muotoilut';
import PhotoCredit from '../PhotoCredit';
import { sidoLuvut } from '../osat/apu';

const KAIKKI = Object.values(NAHTAVAA).flat();

/** Paikat, joihin mennään ilman varattavaa retkeä. Kortti vie paikan omalle sivulle. Paikka, jonka omaa sivua ei tiedetä, jää pois. */
export default function Nahtavaa({ idt, t }: { idt: readonly string[]; t: KauppaCopy }) {
  const lang = useLang();
  const locale = useHtmlLang();
  const [nyt] = useState(() => new Date());
  const kesa = nyt.getMonth() >= 4 && nyt.getMonth() <= 8;
  const lippu = (id: string) => {
    const l = LIPUT[id];
    if (!l || nyt.toISOString().slice(0, 10) > LIPUT_VOIMASSA) return null;
    if (l.euroa === 0) return t.maksuton;
    const adult = RETKET[lang].adult;
    return `${adult.charAt(0).toLocaleUpperCase(locale)}${adult.slice(1)} ${l.alkaen ? `${t.alkaen} ` : ''}${euroa(kesa && l.kesalla ? l.kesalla : l.euroa, locale)}`;
  };
  const paikat = idt.flatMap((id) => {
    const a = getActivityById(id);
    const oma = KAIKKI.find((x) => x.id === id);
    // Suomeksi paikan suomenkielinen sivu, muilla kielillä englanninkielinen, jos sellainen on.
    const osoite = (lang === 'fi' ? oma?.osoite : oma?.en ?? OFFICIAL_SITE[id]) ?? oma?.osoite ?? OFFICIAL_SITE[id];
    return a && osoite ? [{ id, osoite, kuva: oma?.kuva ?? imageForActivity(a), a: localizeActivity(a, lang) }] : [];
  });
  if (paikat.length === 0) return null;
  return (
    <ul className="kk-nahtavaa">
      {paikat.map(({ id, osoite, a, kuva }) => (
        <li key={id}>
          <a href={osoite} target="_blank" rel="noopener" data-umami-event={`nahtavaa_${id}`}>
            <img src={kuva} {...respImg(kuva, 'card')} alt="" width={600} height={400} loading="lazy" decoding="async" style={{ objectPosition: focalFor(kuva) }} />
            <PhotoCredit src={kuva} />
            <span><b>{t.nahtavat[id]?.nimi ?? a.title}</b><span>{sidoLuvut(t.nahtavat[id]?.tieto ?? a.description)}</span>{lippu(id) && <em>{lippu(id)}</em>}<i>{t.kohde.sivulle} <ExternalLink aria-hidden="true" /></i></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
