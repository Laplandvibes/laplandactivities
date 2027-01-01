import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import PageBreadcrumb from '../components/PageBreadcrumb';
import { PhotoCreditList } from '../components/PhotoCredit';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import './tietoja.css';

/**
 * Tietoja-sivu uusiksi 19.9.2026. Vesa: "tämä sivuhan on käytännössä ihan turha ja
 * geneerinen, ihan kuin sitä ei olisi koskaan tehtykään." Vanha sivu kertoi neljä
 * abstraktia lupausta ilman yhtään tarkistettavaa faktaa. Uusi sivu vastaa neljään
 * kysymykseen, jotka lukija ja kumppani oikeasti kysyvät: kuka, miten valitaan,
 * mitä emme tee ja mistä meidät tavoittaa. Ansaintaa ei selitetä täällä (Vesa 1.1.2027, sääntö 144), vaan käyttöehdoissa. Yritystiedot (LaPeso Oy, Y-tunnus 3309136-7)
 * näkyvät, ja perustajan oma valokuva on aito (public/vesa-pesola-2026.webp; 19.9.2026 LinkedIn-kuva,
 * tiedostonimi vaihdettiin koska sama nimi jäi selainten välimuistiin).
 * Copy 12 kielellä copy.<lang>.ts `about`.
 */
export default function AboutPage() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].about;
  const path = to('/about');

  return (
    <>
      <Helmet>
        <title>{c.metaTitle}</title>
        <meta name="description" content={c.metaDescription} />
        <link rel="canonical" href={`https://laplandactivities.fi${path}`.replace(/\/?$/, '/')} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: c.h1,
          url: `https://laplandactivities.fi${path}`.replace(/\/?$/, '/'),
          inLanguage: lang,
          mainEntity: {
            '@type': 'Organization',
            name: 'LaplandActivities',
            legalName: 'LaPeso Oy',
            url: 'https://laplandactivities.fi',
            email: 'info@laplandvibes.com',
            founder: { '@type': 'Person', name: 'Vesa Pesola' },
            address: { '@type': 'PostalAddress', addressCountry: 'FI' },
            identifier: { '@type': 'PropertyValue', propertyID: 'Y-tunnus', value: '3309136-7' },
            parentOrganization: { '@type': 'Organization', name: 'LaplandVibes', url: 'https://laplandvibes.com' },
          },
        })}</script>
      </Helmet>

      <main className="pt-16 pb-16 bg-deep-night min-h-screen">
        <PageBreadcrumb />
        <div className="ev-sisus ts">
          {/* Kuka: aito valokuva perustajasta, ei kuvituskuvaa. Otsikko ja esittely kuvan vieressä, joten tyhjää palstaa ei jää. */}
          <section className="ts-yla">
            <div>
              <h1>{c.h1}</h1>
              <p className="ts-johdanto">{c.lead}</p>
              <h2>{c.whoH2}</h2>
              <p>{c.whoBody}</p>
            </div>
            <img src="/vesa-pesola-2026.webp" alt="Vesa Pesola" width={480} height={480} loading="eager" decoding="async" />
          </section>

          <div className="ts-parit">
            <section className="ts-kortti">
              <h2>{c.howH2}</h2>
              <ul>{c.howItems.map((x) => <li key={x}>{x}</li>)}</ul>
              {/* [LV-LUOTTAMUS] 5.12.2026: menetelmä lähteistä, lukupäivistä ja "ei kerrottu" -merkinnästä. */}
              <Link to={to('/how-we-compare')} className="ts-linkki" data-umami-event="about_method">{c.methodLink} <ArrowRight aria-hidden="true" /></Link>
            </section>
            <section className="ts-kortti">
              <h2>{c.notH2}</h2>
              <ul>{c.notItems.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
            <section className="ts-kortti">
              <h2>{c.contactH2}</h2>
              <p>{c.contactBody}</p>
              <a href="mailto:info@laplandvibes.com" className="lvy-nappi"><Mail aria-hidden="true" /> info@laplandvibes.com</a>
            </section>
            <section className="ts-kortti">
              <h2>{c.factsH2}</h2>
              <dl>
                {c.facts.filter((f) => !f.value.includes('@')).map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
              <p className="ts-ehdot">{c.termsLead}{' '}<Link to={to('/terms')}>{c.termsLink}</Link>{c.termsAfter}</p>
            </section>
          </div>

          <PhotoCreditList />
        </div>
      </main>
    </>
  );
}
