import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLang, useLocalePath } from '../i18n/useLang';
import { EI_VALINTOJA, kirjoitaValinnat, type Valinnat } from '../lib/kauppa';
import { kauppaCopy } from '../locales/kauppa';
import AffiliateCTA from './AffiliateCTA';

/**
 * "Selaa retkiä": oma retkilista valmiilla valinnoilla. Sivustolta poistutaan vasta yksittäisestä retkestä. Kieli, jolla
 * retkikauppaa ei ole vielä, avaa kumppanin listan kuten ennen (`destination`).
 */
export default function SelaaRetkia({ sid, destination, valinnat, className, children }: {
  sid: string; destination: string; valinnat?: Partial<Valinnat>; className?: string; children: ReactNode;
}) {
  const lang = useLang();
  const to = useLocalePath();
  if (!kauppaCopy(lang)) return <AffiliateCTA partner="activities" sid={sid} destination={destination} className={className}>{children}</AffiliateCTA>;
  const kysely = kirjoitaValinnat({ ...EI_VALINTOJA, ...valinnat }).toString();
  return <Link to={`${to('/tours')}/${kysely ? `?${kysely}` : ''}`} className={className}>{children}</Link>;
}
