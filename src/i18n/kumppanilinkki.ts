import type { Lang } from './useLang';
import { MAINOSMERKINTA } from '../shared/mainosmerkinta';

/**
 * Pieni sana varausnapin alla. Vesa 18.12.2026 (SAANNOT.md kohta 63): linkeistä kertova lause on sivun alhaalla alatunnisteessa,
 * ei irrallaan kesken sivua. 1.1.2027 sana on Mainoslinkki (sääntö 144), ja se tulee verkoston yhteisestä tiedostosta.
 */
export const KUMPPANILINKKI = Object.fromEntries(Object.entries(MAINOSMERKINTA).map(([k, m]) => [k, m.linkki])) as Record<Lang, string>;
