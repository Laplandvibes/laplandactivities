import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang, useLocalePath } from '../i18n/useLang';
import { PORTAL_ORIGIN, portalFrameUrl, portalHeight, portalMessage, type BookingEntry } from '../lib/externalBooking';
import { kauppaCopy } from '../locales/kauppa';
import { VARAA } from '../locales/varaa';

/** The same permissions as the app's booking window: the portal's own scripts, forms and its payment window. */
const SANDBOX = 'allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox';

/**
 * A trip booked in the portal's own calendar, in this site's address (Hero 1.1.2027, choice A). The portal draws the booking page
 * without its own bar when it is framed with `src=hub`, and tells its height, so the page has one bar and no scroll area of its own.
 * Read from the frame, and only from the portal's origin: the height, the request to close and the state of a finished booking.
 */
export default function PortaalinVaraus({ id, title, entry, onDone }: { id: string; title: string; entry: BookingEntry; onDone: (status: string) => void }) {
  const lang = useLang();
  const to = useLocalePath();
  const navigate = useNavigate();
  const kauppa = kauppaCopy(lang);
  // Kielellä, jolla kauppa ei ole vielä julki, lista on paikallisten yritysten sivu.
  const lista = kauppa ? `${to('/tours')}/` : to('/local-tours');
  const [height, setHeight] = useState<number | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      const m = portalMessage(e.origin, e.data);
      if (!m) return;
      if (m.type === 'height') setHeight(portalHeight(m.height));
      else if (m.type === 'close') void navigate(lista);
      else {
        done.current(m.status);
        // The confirmation is at the top of the frame, and the traveller is at the button under a long form.
        frame.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [navigate, lista]);

  return (
    <>
      <div className="vr-portaali" data-portal-booking>
        <iframe
          ref={frame} src={portalFrameUrl(id, entry, lang)} title={title} sandbox={SANDBOX} referrerPolicy="strict-origin-when-cross-origin"
          scrolling={height === null ? undefined : 'no'} style={height === null ? undefined : { height }} data-portal={PORTAL_ORIGIN}
        />
      </div>
      <p className="vr-portaali-muut"><Link to={lista} className="lvy-nappi lvy-nappi--sini">{kauppa?.muitaAktiviteetteja ?? VARAA[lang].allTrips} <ArrowRight aria-hidden="true" /></Link></p>
    </>
  );
}
