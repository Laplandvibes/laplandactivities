import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { OwnTripCard } from '../components/OwnTrips';
import { listanSolu } from '../lib/taysiRivi';
import { LIST_AD } from '../data/listAd';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { inPlace } from '../lib/finnishPlace';
import { TRIP_CATEGORIES, tripInSeason, type TripCategory } from '../lib/ownTrips';
import { respImg } from '../lib/respImg';
import { useOwnTrips } from '../lib/useOwnTrips';
import { RETKET } from '../locales/retket';
import { adLocaleEnabled, adSlotsCopy, mediaSiteUrl } from '../shared/adSlotsCopy';
import '../styles/varaus.css';

/**
 * [LV-OMAT-RETKET] Every trip local companies sell through LaplandVibes, with a choice of place, month and kind: the one list on this
 * site that also has the places without a page of their own (Kilpisjärvi, Muonio…). The list is read in the visitor's browser, so the
 * page is `noindex` and outside the sitemap (scripts/routes.json); every choice is in the address, so it can be linked to.
 * The kinds are the same ones in the same order whatever the place, each with the number of trips behind it.
 */
export default function LocalToursPage() {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const t = RETKET[lang];
  const { trips, loaded, failed } = useOwnTrips(lang);
  const [params, setParams] = useSearchParams();

  /** The preview for businesses, the same address as in the app: the unsold advertising place is drawn only here. */
  const preview = params.get('esikatselu') === '1';

  const places = [...new Set(trips.map((x) => x.dest))].sort((a, b) => a.localeCompare(b, lang));
  const kinds = TRIP_CATEGORIES.filter((c) => trips.some((x) => x.category === c));
  const askedPlace = params.get('place');
  const place = askedPlace && places.includes(askedPlace) ? askedPlace : null;
  const askedMonth = Number(params.get('month'));
  const month = Number.isInteger(askedMonth) && askedMonth >= 1 && askedMonth <= 12 ? askedMonth : null;
  const askedKind = params.get('kind') as TripCategory | null;
  const kind = askedKind && kinds.includes(askedKind) ? askedKind : null;

  const here = trips.filter((x) => (!place || x.dest === place) && (!month || tripInSeason(x, month)));
  const shown = kind ? here.filter((x) => x.category === kind) : here;
  const choose = (key: 'place' | 'month' | 'kind', value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const now = new Date().getMonth();
  const monthName = new Intl.DateTimeFormat(locale, { month: 'long' });
  const months = Array.from({ length: 12 }, (_, i) => ((now + i) % 12) + 1).map((m) => {
    const name = monthName.format(new Date(2026, m - 1, 15));
    return { m, name: name.charAt(0).toLocaleUpperCase(locale) + name.slice(1) };
  });
  const title = place ? t.titleIn.replace('{place}', lang === 'fi' ? inPlace(place) : place) : t.title;
  const count = (new Intl.PluralRules(locale).select(shown.length) === 'one' ? t.countOne : t.countOther).replace('{n}', String(shown.length));

  return (
    <div className="vr-sivu vr-lista min-h-screen">
      <Helmet>
        <title>{`${title} | LaplandActivities`}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="vr-ruudukko">
        <aside>
          <div className="vr-valinnat" data-own-places>
            <div className="vr-palkki">
              <div className="vr-kentta">
                <label htmlFor="lv-missa">{t.where}</label>
                <select id="lv-missa" value={place ?? ''} onChange={(e) => choose('place', e.target.value)}>
                  <option value="">{t.allPlaces}</option>
                  {places.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
                <ChevronDown aria-hidden="true" />
              </div>
              <div className="vr-kentta">
                <label htmlFor="lv-milloin">{t.when}</label>
                <select id="lv-milloin" value={month ?? ''} onChange={(e) => choose('month', e.target.value)}>
                  <option value="">{t.anytime}</option>
                  {months.map(({ m, name }) => <option key={m} value={m}>{name}</option>)}
                </select>
                <ChevronDown aria-hidden="true" />
              </div>
              {kinds.length > 1 && (
                <div className="vr-kentta vr-mitakentta">
                  <label htmlFor="lv-mita-kentta">{t.what}</label>
                  <select id="lv-mita-kentta" value={kind ?? ''} onChange={(e) => choose('kind', e.target.value)}>
                    <option value="">{`${t.allKinds} (${here.length})`}</option>
                    {kinds.map((c) => <option key={c} value={c}>{`${t.cat[c]} (${here.filter((x) => x.category === c).length})`}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" />
                </div>
              )}
            </div>
            {kinds.length > 1 && (
              <div className="vr-mita" role="group" aria-labelledby="lv-mita">
                <p id="lv-mita">{t.what}</p>
                <div className="vr-lajit">
                  <button type="button" aria-pressed={kind === null} onClick={() => choose('kind', '')}>{t.allKinds}<span>{here.length}</span></button>
                  {kinds.map((c) => (
                    <button key={c} type="button" aria-pressed={c === kind} onClick={() => choose('kind', c)}>{t.cat[c]}<span>{here.filter((x) => x.category === c).length}</span></button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        <div>
          <div className="vr-listaotsikko">
            <h1>{title}</h1>
            {shown.length > 0 && <p aria-live="polite">{count}</p>}
          </div>
          {shown.length > 0 ? (
            <>
              <div className="vr-kortit">
                {shown.map((trip, i) => (
                  <div key={trip.id} className={listanSolu(i, shown.length)}>
                    <OwnTripCard trip={trip} placement="local_tours" showPlace={!place} wide={{ md: false, lg: false }} />
                  </div>
                ))}
              </div>
              <ListAd preview={preview} />
              <p className="vr-pieni">{t.lead}</p>
            </>
          ) : loaded ? (
            <section className="vr-osa max-w-xl" data-own-empty>
              <h2>{failed ? t.failed : trips.length > 0 ? t.noneTitle : t.emptyTitle}</h2>
              {!failed && trips.length === 0 && <p>{t.emptyBody}</p>}
              {trips.length > 0
                ? <button type="button" onClick={() => setParams(preview ? { esikatselu: '1' } : {}, { replace: true, preventScrollReset: true })} className="vr-nappi">{t.showAll}</button>
                : <Link to={to('/destinations')} className="vr-nappi">{t.emptyLink}</Link>}
            </section>
          ) : (
            <div className="vr-kortit" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="aspect-[5/6] md:col-span-3 xl:col-span-2 animate-pulse rounded-[20px] border-[1.5px] border-[#9DB4D2] bg-[#FFFFFF] motion-reduce:animate-none" />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * The list's one advertising place, below the trips so that it never cuts the list. A sold one says "Mainos" and every reader sees
 * it; an unsold one invites a company to it and is drawn only in the preview for businesses (?esikatselu=1; Hero 18.12.2026: no
 * traveller sees "Mainospaikka vapaana").
 */
function ListAd({ preview }: { preview: boolean }) {
  const lang = useLang();
  const t = RETKET[lang];
  const ad = LIST_AD;
  if (!ad && (!preview || !adLocaleEnabled(lang))) return null;
  const image = ad?.image ?? '/images/heroes/saariselka-fell.webp';
  return (
    <section className="vr-mainos" data-list-ad={ad ? 'sold' : 'open'}>
      <img src={image} {...(ad ? {} : respImg(image, 'card'))} alt="" width={592} height={344} loading="lazy" decoding="async" />
      <small>{ad ? t.adSold : adSlotsCopy(lang).slotOpen}</small>
      <div>
        <h2>{ad ? ad.title : t.adTitle}</h2>
        <p>{ad ? ad.body : t.adBody}</p>
        {ad
          ? <a href={ad.href} target="_blank" rel="sponsored noopener">{ad.cta}</a>
          : <a href={mediaSiteUrl('laplandactivities', lang)}>{adSlotsCopy(lang).bookCta.replace(/\s*→\s*$/, '')}</a>}
      </div>
    </section>
  );
}
