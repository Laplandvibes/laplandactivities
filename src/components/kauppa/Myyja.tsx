import { LOGOT } from '../../i18n/yhteistyossa';
import type { KauppaCopy } from '../../locales/kauppa';

/** Lapsen hinnan paikalla kumppanin kortissa: kenen kautta varataan, ja mainoksen merkintä heti logon vieressä (sääntö 144). */
export default function Myyja({ t }: { t: KauppaCopy }) {
  const l = LOGOT.getyourguide;
  return <span className="kp-myyja"><img src={l.src} alt={l.nimi} translate="no" width={39} height={30} loading="lazy" decoding="async" />{t.kumppanilinkki}</span>;
}
