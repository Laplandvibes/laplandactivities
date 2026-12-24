import { lueTanaan } from '../../src/shared/tanaan/lue.ts';

/**
 * Mitä tänään? Vapaat lähdöt, sää ja revontuliarvio yhtenä vastauksena (src/shared/tanaan). Vastaus on kaikille sama, ja se säilyy
 * reunalla kymmenen minuuttia, joten järjestäjien kalentereita luetaan korkeintaan kuusi kertaa tunnissa. Selain näyttää vapaan
 * paikan vain, jos lukemisesta on alle 15 minuuttia (saannot.ts).
 */
const SAILYY_S = 600;
const LUVAT = { 'Access-Control-Allow-Origin': 'https://app.laplandvibes.com', Vary: 'Origin' };

export async function onRequestGet({ request, waitUntil }) {
  const avain = new Request(new URL('/api/tanaan', request.url).toString());
  const vanha = await caches.default.match(avain);
  if (vanha) return vanha;
  try {
    const v = await lueTanaan((url, init) => fetch(url, init));
    const onnistui = v.luetut.length > 0;
    const res = new Response(JSON.stringify(v), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': onnistui ? `public, max-age=60, s-maxage=${SAILYY_S}` : 'no-store', ...LUVAT },
    });
    if (onnistui) waitUntil(caches.default.put(avain, res.clone()));
    return res;
  } catch {
    // Sivu toimii ilman tätä osaa: kun lähtöjä ei saada, niitä ei näytetä.
    return new Response(JSON.stringify({ luettu: new Date().toISOString(), lahdot: [], luetut: [], saa: {}, revontulet: {} }), {
      status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...LUVAT },
    });
  }
}
