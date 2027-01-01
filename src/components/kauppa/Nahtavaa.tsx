import { ExternalLink } from 'lucide-react';
import { getActivityById, OFFICIAL_SITE } from '../../data/activities';
import { focalFor, imageForActivity } from '../../data/images';
import { NAHTAVAA } from '../../data/kohdeNahtavaa';
import { useLang } from '../../i18n/useLang';
import { respImg } from '../../lib/respImg';
import { localizeActivity } from '../../locales/data';
import type { KauppaCopy } from '../../locales/kauppa';
import PhotoCredit from '../PhotoCredit';
import { sidoLuvut } from '../osat/apu';

const KAIKKI = Object.values(NAHTAVAA).flat();

/** Paikat, joihin mennään ilman varattavaa retkeä. Kortti vie paikan omalle sivulle. Paikka, jonka omaa sivua ei tiedetä, jää pois. */
export default function Nahtavaa({ idt, t }: { idt: readonly string[]; t: KauppaCopy }) {
  const lang = useLang();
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
            <span><b>{a.title}</b><span>{sidoLuvut(a.description)}</span><i>{t.kohde.sivulle} <ExternalLink aria-hidden="true" /></i></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
