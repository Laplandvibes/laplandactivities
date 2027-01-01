import { BedDouble, Plane, Snowflake, Sun, TrainFront, type LucideIcon } from 'lucide-react';
import type { KauppaCopy } from '../../locales/kauppa';
import { sidoLuvut } from '../osat/apu';

/** Kohteen neljä riviä kuvakkeineen, yksi asia rivillä (Hero 1.1.2027: Vesa on hylännyt tekstilaatikot, joissa on eri määrä sisältöä). */
export default function KohdeRivit({ slug, t }: { slug: string; t: KauppaCopy }) {
  const r = t.rivit[slug];
  if (!r) return null;
  const rivit: readonly [LucideIcon, string, string][] = [
    [Snowflake, t.kohde.talvella, r[0]], [Sun, t.kohde.kesalla, r[1]], [slug === 'rovaniemi' ? TrainFront : Plane, t.kohde.perille, r[2]], [BedDouble, t.kesto, r[3]],
  ];
  return (
    <ul className="kk-rivit">
      {rivit.map(([Ikoni, nimi, teksti]) => (
        <li key={nimi}><i aria-hidden="true"><Ikoni /></i><div><h3>{nimi}</h3><p>{sidoLuvut(teksti)}</p></div></li>
      ))}
    </ul>
  );
}
