import { Link } from 'react-router-dom';
import { useLocalePath } from '../../i18n/useLang';
import { useKauppa } from '../../lib/useKauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import { Nuoli, OsionOtsikko } from '../osat/osat';
import KauppaRuudukko from './KauppaRuudukko';
import { MuutRetket, OmatEnsin } from './MuutRetket';
import './kauppa.css';

/** Neljä retkeä omasta listasta hakemistosivun lopussa, ja linkki kaikkiin. */
export default function KauppaPoiminta({ t, otsikko, sid, omatYlla = false }: {
  t: KauppaCopy; otsikko: string; sid: string;
  /** Yritysten omat retket ovat jo ylempänä samalla sivulla. */
  omatYlla?: boolean;
}) {
  const to = useLocalePath();
  const { osumat, yhteensa } = useKauppa();
  const omat = osumat.flatMap((k) => (k.oma ? [k.oma] : []));
  const muut = osumat.flatMap((k) => (k.tuote ? [k.tuote] : []));
  return (
    <section className="ev-osio">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={otsikko}>
          <Link to={`${to('/tours')}/`} className="ev-linkki">{t.kaikki.replace('{n}', String(yhteensa))}<Nuoli /></Link>
        </OsionOtsikko>
        {omat.length > 0 ? (
          <>
            {!omatYlla && <OmatEnsin trips={omat.slice(0, 2)} t={t} sid={sid} />}
            <MuutRetket retket={muut.slice(0, 4)} t={t} sid={sid} />
          </>
        ) : (
          <KauppaRuudukko retket={muut.slice(0, 4)} t={t} sid={sid} />
        )}
      </div>
    </section>
  );
}
