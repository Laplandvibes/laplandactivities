import { Helmet } from 'react-helmet-async';
import { Navigate } from 'react-router-dom';
import PageBreadcrumb from '../components/PageBreadcrumb';
import KauppaTulokset from '../components/kauppa/Kauppa';
import KauppaHaku from '../components/kauppa/KauppaHaku';
import KauppaOppaat from '../components/kauppa/KauppaOppaat';
import LajiLaatat from '../components/kauppa/LajiLaatat';
import '../components/kauppa/kauppa.css';
import { useLang, useLocalePath } from '../i18n/useLang';
import { useKauppa } from '../lib/useKauppa';
import { kauppaCopy, type KauppaCopy } from '../locales/kauppa';

function Lista({ t }: { t: KauppaCopy }) {
  const to = useLocalePath();
  const kauppa = useKauppa();
  return (
    <>
    <div className="kp kp--lista min-h-screen">
      <Helmet>
        <title>{t.lista.title}</title>
        <meta name="description" content={t.lista.description} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`https://laplandactivities.fi${to('/tours')}/`} />
      </Helmet>
      <div className="ev-sisus">
        <header className="kp-listaots">
          <PageBreadcrumb variant="inline" />
          <h1>{t.lista.h1}</h1>
          <p>{t.lista.lead}</p>
        </header>
        <KauppaHaku kauppa={kauppa} t={t} sivu="lista" />
        <LajiLaatat kauppa={kauppa} t={t} />
        <div data-retkilista><KauppaTulokset kauppa={kauppa} t={t} sivu="lista" /></div>
      </div>
    </div>
    <KauppaOppaat otsikko={t.oppaat.otsikko} johdanto={t.oppaat.johdanto} />
    </>
  );
}

/** Kaikki retket yhdessä listassa. Kieli, jolla kaupan tekstejä ei ole vielä, ohjataan etusivulleen. */
export default function ToursPage() {
  const lang = useLang();
  const to = useLocalePath();
  const t = kauppaCopy(lang);
  return t ? <Lista t={t} /> : <Navigate to={to('/')} replace />;
}
