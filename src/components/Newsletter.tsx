import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle } from 'lucide-react';
import { useLang, useLocalePath } from '../i18n/useLang';
import { trackNewsletterSignup } from '../lib/analytics';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';
import FounderByline from '../shared/FounderByline';
import KirjeKortti, { KIRJEEN_ALARIVI } from '../shared/uusiIlme/KirjeKortti';
import { KIRJETEKSTIT } from './kirjeTekstit';

/** Sama lähdetunniste kuin ennen, jotta tilausluvut jatkuvat. */
const LAHDE = 'laplandactivities-inline';

function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* mittaus ei saa rikkoa lomaketta */ }
}

/**
 * Uutiskirje sivun lopussa: täsmälleen sama kortti kuin laplandvibes.comissa ja stayinlapland.comissa (sääntö 118, Vesa 23.12.2026).
 * Kortti on shared/uusiIlme/KirjeKortti, ja lähetys menee verkoston yhteiseen tilaukseen kuten ennen.
 */
export default function Newsletter() {
  const lang = useLang();
  const to = useLocalePath();
  const t = KIRJETEKSTIT[lang];
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // ansa boteille, ihminen jättää tyhjäksi
  const [consented, setConsented] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'already' | 'error'>('idle');
  // view = osio näkyviin (kerran), start = ensimmäinen fokus, blocked = kerran yhtä lähetysyritystä kohti.
  const data = { surface: 'inline', lang };
  const osio = useRef<HTMLElement | null>(null);
  const aloitettu = useRef(false);
  const estetty = useRef(false);
  useEffect(() => {
    const el = osio.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) { track('nl_view', data); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const laheta = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !consented || status === 'loading') {
      if (status !== 'loading') track('nl_blocked', { ...data, reason: !email ? 'email' : 'consent' });
      return;
    }
    setStatus('loading');
    track('nl_submit', data);
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/send-welcome-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
        body: JSON.stringify({
          email, source: LAHDE, website, site: 'laplandactivities', language: lang, channel: 'inline',
          // Palvelin vaatii suostumuksen ja ikävahvistuksen. consentText on teksti, jonka tilaaja näki omalla kielellään.
          consent: true, ageConfirmed: true, consentText: t.suostumus,
        }),
      });
      const vastaus = await res.json();
      if (!res.ok) throw new Error(vastaus.error);
      if (vastaus.alreadySubscribed) {
        setStatus('already');
        track('nl_success', { ...data, already: true });
      } else {
        setStatus('success');
        track('nl_success', data);
        trackNewsletterSignup(LAHDE);
      }
      setEmail('');
    } catch {
      setStatus('error');
      track('nl_error', data);
    }
  };

  return (
    <section className="ev-osio ev-kirje" ref={osio} id="newsletter" aria-labelledby="ev-kirje-otsikko">
      <KirjeKortti
        otsikko={t.otsikko} johdanto={t.johdanto} perustaja={<FounderByline tone="light" lang={lang} />}
        valmis={status === 'success' || status === 'already' ? <><CheckCircle aria-hidden="true" /><p>{status === 'success' ? t.valmis : t.jo}</p></> : undefined}
        onSubmit={laheta}
        onEstetty={(e) => {
          if (estetty.current) return;
          estetty.current = true;
          window.setTimeout(() => { estetty.current = false; }, 400);
          track('nl_blocked', { ...data, reason: (e.target as HTMLInputElement).type === 'checkbox' ? 'consent' : 'email' });
        }}
        onAloitus={() => { if (!aloitettu.current) { aloitettu.current = true; track('nl_start', data); } }}
        ansa={
          <input
            type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
          />
        }
        sahkoposti={email} onSahkoposti={setEmail} kentanNimi={t.posti} esimerkki={t.esimerkki} kielihuomautus={t.kielihuomautus}
        suostumus={consented} onSuostumus={setConsented} suostumusTeksti={t.suostumus} tietosuoja={{ href: to('/privacy/'), teksti: t.tietosuoja }}
        nappi={t.nappi} odotus={t.odotus} lahettaa={status === 'loading'} alarivi={KIRJEEN_ALARIVI[lang] ?? KIRJEEN_ALARIVI.en}
        virhe={status === 'error' ? t.virhe : undefined}
      />
    </section>
  );
}
