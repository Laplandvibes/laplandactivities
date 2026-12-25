/**
 * GENEROITU viikkotarkistuksesta. Sama tiedosto laplanddealsissa, laplandactivitiesissa ja sovelluksessa. Älä muokkaa käsin.
 *
 * Aikuisen normaalihinta GetYourGuidessa, johon varausnappi vie. Järjestäjän oman kalenterin hinta voi olla eri (jääkarting 95 ja 115 euroa),
 * joten kortissa näytetään hinta vain, kun luvut ovat samat ja tarkistus on enintään 8 päivää vanha. Muuten "Hinta näkyy varaussivulla".
 */
import type { Lahto } from './retket.ts';

export const GYG_TARKISTETTU = '2026-12-25';
export const GYG_AIKUINEN: Readonly<Record<string, number>> = {
  '300556': 87,
  '437502': 209, // kalenterissa 189
  '195392': 89,
  '349531': 145,
  '486232': 119,
  '1120706': 159, // kalenterissa 135
  '495459': 115, // kalenterissa 95
  '672280': 119,
  '96006': 259,
  '97047': 89,
  '1106609': 77, // kalenterissa 70
  '1103626': 116, // kalenterissa 105
  '1107299': 175, // kalenterissa 159
  '673126': 140, // kalenterissa 149
  '1134130': 89, // kalenterissa 85
  '509765': 255,
  '654057': 155,
  '1107156': 187,
  '1107170': 132,
  '1107191': 44,
};
const VOIMASSA_MS = 8 * 86_400_000;

/** Hinta, jonka saa näyttää kortissa, tai null. */
export const naytettavaHinta = (l: Lahto, nyt: number): number | null =>
  GYG_AIKUINEN[l.id] === l.aikuinen && nyt - Date.parse(`${GYG_TARKISTETTU}T00:00:00Z`) < VOIMASSA_MS ? l.aikuinen : null;
