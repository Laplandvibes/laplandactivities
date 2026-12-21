import { useEffect, useMemo, useState } from 'react';
import type { Lang } from '../i18n/useLang';
import { inOrder, parseTrips, type OwnTrip } from './ownTrips.ts';

/** Sama originin valitys (functions/api/public/activities.js): selaimelle ei CORS-virhetta. */
const OWN_TRIPS_URL = '/api/public/activities';

const TIMEOUT_MS = 8000;
/** One read per visit, shared by every place that lists the trips. A failed read is tried again by the next page. */
let reading: Promise<unknown> | null = null;

function read(): Promise<unknown> {
  if (reading) return reading;
  const ctl = new AbortController();
  const timer = window.setTimeout(() => ctl.abort(), TIMEOUT_MS);
  reading = fetch(OWN_TRIPS_URL, { credentials: 'omit', signal: ctl.signal })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
    .catch(() => { reading = null; return null; })
    .finally(() => window.clearTimeout(timer));
  return reading;
}

/** The approved trips in the reader's language. `loaded` is false until the portal has answered or failed to (`failed`): nothing is said before that. */
export function useOwnTrips(lang: Lang): { trips: OwnTrip[]; loaded: boolean; failed: boolean } {
  const [body, setBody] = useState<{ value: unknown } | null>(null);
  useEffect(() => {
    let alive = true;
    void read().then((value) => { if (alive) setBody({ value }); });
    return () => { alive = false; };
  }, []);
  const trips = useMemo(() => (body ? inOrder(parseTrips(body.value, lang), new Date().getMonth() + 1) : []), [body, lang]);
  return { trips, loaded: body !== null, failed: body !== null && body.value === null };
}
