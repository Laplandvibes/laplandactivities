import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang, useLocalePath } from '../i18n/useLang';
import { RETKET_KUMPPANILLA } from '../i18n/yhteistyossa';
import { EI_VALINTOJA, kirjoitaValinnat, type Valinnat } from '../lib/kauppa';
import { kauppaCopy } from '../locales/kauppa';
import AffiliateCTA from './AffiliateCTA';

/**
 * Nappi retkilistaan. Kun kielellä on retkikauppa, se avaa oman listan valmiilla valinnoilla, ja `children` kertoo, mitä siellä on.
 * Muilla kielillä se avaa kumppanin listan (`destination`), ja nappi sanoo sen: "See tours on GetYourGuide". `lyhyt` on yläpalkille,
 * jossa koko teksti ei mahdu: siinä on ulos vievä nuoli, ja koko teksti on ruudunlukijalle ja vihjeenä.
 */
export default function SelaaRetkia({ sid, destination, valinnat, className, lyhyt, children }: {
  sid: string; destination: string; valinnat?: Partial<Valinnat>; className?: string; lyhyt?: string; children: ReactNode;
}) {
  const lang = useLang();
  const to = useLocalePath();
  if (!kauppaCopy(lang)) {
    const koko = RETKET_KUMPPANILLA[lang];
    return (
      <AffiliateCTA partner="activities" sid={sid} destination={destination} className={className} {...(lyhyt ? { 'aria-label': koko, title: koko } : {})}>
        {lyhyt ?? koko} <ExternalLink className="ml-1 inline-block h-4 w-4 shrink-0 align-[-2px]" aria-hidden="true" />
      </AffiliateCTA>
    );
  }
  const kysely = kirjoitaValinnat({ ...EI_VALINTOJA, ...valinnat }).toString();
  return <Link to={`${to('/tours')}/${kysely ? `?${kysely}` : ''}`} className={className} data-umami-event={sid}>{children}</Link>;
}
