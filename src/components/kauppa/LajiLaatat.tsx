import { KAUPPA_LAJIT } from '../../data/kauppa';
import { LAJIKUVAT } from '../../data/kauppaKuvat';
import { focalFor } from '../../data/images';
import { trackEvent } from '../../lib/analytics';
import { respImg } from '../../lib/respImg';
import type { Kauppa } from '../../lib/useKauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import PhotoCredit from '../PhotoCredit';

/** Retkien lajit kuvina. Napautus rajaa kortit samalla sivulla, toinen napautus poistaa valinnan. Puhelimella rivi vierii sormella. */
export default function LajiLaatat({ kauppa, t }: { kauppa: Kauppa; t: KauppaCopy }) {
  const { valinnat: v, aseta } = kauppa;
  return (
    <div className="kp-lajit" role="group" aria-label={t.lajit}>
      {KAUPPA_LAJIT.map((l) => (
        <button
          key={l} type="button" aria-pressed={v.kind === l}
          onClick={() => { aseta({ kind: v.kind === l ? null : l }); trackEvent('shop_kind', { kind: l }); }}
        >
          <img src={LAJIKUVAT[l]} {...respImg(LAJIKUVAT[l], 'card')} sizes="200px" alt="" width={200} height={133} decoding="async" style={{ objectPosition: focalFor(LAJIKUVAT[l]) }} />
          <PhotoCredit src={LAJIKUVAT[l]} />
          <span>{t.laji[l]}</span>
        </button>
      ))}
    </div>
  );
}
