import { useLang } from '../i18n/useLang';
import { Fragment } from 'react';
import { JA, LOGOT, MAINOS, YHTEISTYOSSA, type KumppaniId } from '../i18n/yhteistyossa';
import './yhteistyossa.css';

/**
 * Kumppanin merkintä koko verkostoon: "Yhteistyössä", kumppanin virallinen logo omilla väreillään ja Mainos (Vesa 1.1.2027: pelkkä
 * nimi, kuten "Sembo", ei kerro lukijalle mitään; Heron malli Shared/aktiviteettikauppa-20261225/malli-majoitus-auto-20270101).
 * Sana Mainos on mukana aina, koska sana yhteistyö ja logo eivät yksin riitä mainoksen merkinnäksi (sääntö 144).
 *   `malli="nappi"`   napin alla, keskellä
 *   `malli="otsikko"` otsikon vieressä tai heti sen alla. Sembon ehdoissa merkintä on ylimpänä, joten majoituskortti käyttää tätä.
 * Yhden varauslinkin vieressä kortissa riittää sana Mainoslinkki (i18n/kumppanilinkki.ts).
 * Logojen lähteet: Sembo, Trip.com ja DiscoverCars samat tiedostot kuin sovelluksessa (PartnerLogo.tsx, haettu 19.12.2026), Lomarengas,
 * GetYourGuide ja Scandinavian Outdoor sivuston omat kumppanilogot.
 */
export default function Yhteistyossa({ kumppanit, malli = 'nappi' }: { kumppanit: readonly KumppaniId[]; malli?: 'nappi' | 'otsikko' }) {
  const lang = useLang();
  return (
    <p className={`yt yt--${malli}`}>
      <span>{YHTEISTYOSSA[lang]}</span>
      {kumppanit.map((k, i) => {
        const l = LOGOT[k];
        return (
          <Fragment key={k}>
            {i > 0 && <span>{JA[lang]}</span>}
            <img src={l.src} alt={l.nimi} translate="no" width={Math.round((l.k * l.w) / l.h)} height={l.k} style={{ height: l.k }} loading="lazy" decoding="async" />
          </Fragment>
        );
      })}
      <b>{MAINOS[lang]}</b>
    </p>
  );
}
