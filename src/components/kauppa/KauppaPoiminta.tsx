import { Link } from 'react-router-dom';
import { useLocalePath } from '../../i18n/useLang';
import { useKauppa } from '../../lib/useKauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import { Nuoli, OsionOtsikko } from '../osat/osat';
import KauppaKortti from './KauppaKortti';
import './kauppa.css';

/** Neljä retkeä omasta listasta hakemistosivun lopussa, ja linkki kaikkiin. */
export default function KauppaPoiminta({ t, otsikko, sid }: { t: KauppaCopy; otsikko: string; sid: string }) {
  const to = useLocalePath();
  const { osumat, yhteensa } = useKauppa();
  return (
    <section className="ev-osio">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={otsikko}>
          <Link to={`${to('/tours')}/`} className="ev-linkki">{t.kaikki.replace('{n}', String(yhteensa))}<Nuoli /></Link>
        </OsionOtsikko>
        <div className="kp-ruudukko">
          {osumat.filter((k) => k.tuote).slice(0, 4).map((k) => (
            <div key={k.avain} className="col-span-6 xl:col-span-3"><KauppaKortti retki={k.tuote!} t={t} sid={sid} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
