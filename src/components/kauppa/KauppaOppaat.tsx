import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { focalFor, imageForCategory } from '../../data/images';
import { useLang, useLocalePath } from '../../i18n/useLang';
import { localizeCategory } from '../../locales/data';
import { respImg } from '../../lib/respImg';
import { tavuta } from '../../lib/tavut';
import PhotoCredit from '../PhotoCredit';
import { Nuoli, OsionOtsikko } from '../osat/osat';

/** Oppaat retkilistan alla: yksi rivi lajia kohden, kuva vasemmalla. Listasta pääsee lukemaan ennen varausta. */
export default function KauppaOppaat({ otsikko, johdanto }: { otsikko: string; johdanto: string }) {
  const lang = useLang();
  const to = useLocalePath();
  return (
    <section className="ev-osio">
      <div className="ev-sisus">
        <OsionOtsikko otsikko={otsikko} johdanto={johdanto} />
        <ul className="kp-oppaat">
          {categories.map((c) => {
            const kuva = imageForCategory(c.slug);
            return (
              <li key={c.slug}>
                <Link to={to(`/categories/${c.slug}`)}>
                  <img src={kuva} {...respImg(kuva, 'card')} sizes="160px" alt="" width={160} height={107} loading="lazy" decoding="async" style={{ objectPosition: focalFor(kuva) }} />
                  <PhotoCredit src={kuva} />
                  <span>{tavuta(localizeCategory(c, lang).name, lang)}</span>
                  <Nuoli />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
