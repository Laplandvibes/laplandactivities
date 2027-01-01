import { MAINOS } from '../i18n/yhteistyossa';
import type { Lang } from '../i18n/useLang';
import type { Partner } from '../shared/PartnerSlot';

/** Myydyn paikan merkintä on Mainos eikä Premium: kumppanuuden taso ei kerro lukijalle, että kortti on mainos (sääntö 144, Hero 1.1.2027). */
export const mainoksena = <T extends Partner | null | undefined>(partner: T, lang: Lang): T => (partner ? { ...partner, badgeLabel: MAINOS[lang] } : partner);
