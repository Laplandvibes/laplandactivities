import { Backpack, BedDouble, CalendarDays, ListChecks, Plane, Snowflake, Sun, TrainFront, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { CategoryGuide } from '../../data/guideI18n';
import { kortinTeksti } from '../../lib/virkkeet';
import type { KauppaCopy } from '../../locales/kauppa';
import { sidoLuvut } from '../osat/apu';

/** Rivit kuvakkeineen, yksi asia rivillä (Hero 1.1.2027: Vesa on hylännyt tekstilaatikot, joissa on eri määrä sisältöä). */
function Rivit({ rivit }: { rivit: readonly (readonly [LucideIcon, string, string, ReactNode?])[] }) {
  return (
    <ul className={rivit.length === 3 ? 'kk-rivit kk-rivit--3' : 'kk-rivit'}>
      {rivit.map(([Ikoni, nimi, teksti, lisa]) => (
        <li key={nimi}><i aria-hidden="true"><Ikoni /></i><div><h3>{nimi}</h3><p>{sidoLuvut(teksti)}</p>{lisa}</div></li>
      ))}
    </ul>
  );
}

/** Kohde: talvi, kesä, perille ja kesto. */
export default function KohdeRivit({ slug, t }: { slug: string; t: KauppaCopy }) {
  const r = t.rivit[slug];
  if (!r) return null;
  return <Rivit rivit={[[Snowflake, t.kohde.talvella, r[0]], [Sun, t.kohde.kesalla, r[1]], [slug === 'rovaniemi' ? TrainFront : Plane, t.kohde.perille, r[2]], [BedDouble, t.kesto, r[3]]]} />;
}

/** Oppaan kappaleen alku kokonaisina virkkeinä, jotta rivit ovat samanmittaisia. Koko teksti on hakukoneen HTML:ssä (data/guides). */
const alku = (teksti: string): string => kortinTeksti(teksti, 125).alku;

/** Laji: valinta, ajankohta ja mukaan otettavat. */
export function LajiRivit({ guide, t, lisa }: { guide: CategoryGuide; t: KauppaCopy; lisa?: ReactNode }) {
  return <Rivit rivit={[[ListChecks, t.opas.valinta, alku(guide.choosing)], [CalendarDays, t.opas.milloin, alku(guide.whenToGo)], [Backpack, t.opas.mukaan, alku(guide.bring), lisa]]} />;
}
