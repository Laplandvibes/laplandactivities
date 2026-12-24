/**
 * SAMA RETKI ON YKSI KORTTI. Yritys voi myydä saman retken eri mittaisina, esimerkiksi huskyajelun 15, 30 ja 60 minuutin kestolla.
 * Portaalissa ne ovat omia retkiään, mutta kävijälle ne ovat yksi kortti, jossa näkyy alin hinta ja jokainen kesto.
 * Vain esitystapa: tietoihin ja varaukseen ei kosketa, ja jokainen kesto vie omaan varaukseensa.
 *
 * Retket ovat sama, kun yritys, laji, paikka, hintatapa ja kausi ovat samat ja nimi on sama ilman mittaa ("Huskyajelu 15 min" ja
 * "Huskyajelu 1 tunti"). Jokaisella pitää olla eri kesto, muuten ne pysyvät omina kortteinaan. Testit: scripts/kauppa.test.mjs.
 */
import type { OwnTrip } from './ownTrips.ts';

// Ennen sanaa on rivin alku tai muu merkki kuin kirjain. Taaksepäin katsovaa lauseketta ei käytetä, koska vanha Safari kaatuu siihen.
const LUKU = '(?:\\d+(?:[.,]\\d+)?|puoli|puolen|puolentoista|yhden|kahden|kolmen|neljän|viiden|kuuden|half|one|two|three|four|five|six)';
const YKSIKKO = '(?:min(?:uut(?:ti|in|tia|ia)|utes?|s)?|tun(?:ti|tia|nin)|hours?|hrs?|h|t|km|kilometri(?:n|ä|t)?|kilometers?|kilometres?)';
const MITTA = new RegExp(`(^|[^\\p{L}\\d])(?:${LUKU}\\s*[–-]\\s*)?(?:${LUKU}[\\s-]*${YKSIKKO}|tunnin)(?![\\p{L}\\d])`, 'giu');

/** Retken nimi ilman mittaa, isolla alkukirjaimella: "30 minuutin huskyajelu" on "Huskyajelu". */
export function nimiIlmanMittaa(nimi: string): string {
  const s = nimi.replace(MITTA, '$1').replace(/\(\s*\)/g, ' ').replace(/\s+([,.])/g, '$1').replace(/\s{2,}/g, ' ').replace(/^[\s,.·|–-]+|[\s,.·|–-]+$/g, '');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Retket ryhminä alkuperäisessä järjestyksessä. Ryhmässä on yksi retki tai saman retken kestot lyhimmästä pisimpään. */
export function samatRetket(retket: readonly OwnTrip[]): OwnTrip[][] {
  const ryhmat = new Map<string, OwnTrip[]>();
  for (const r of retket) {
    const runko = nimiIlmanMittaa(r.title).toLowerCase();
    const avain = r.durationMinutes === null || runko.length < 4 ? r.id : JSON.stringify([r.company, r.category, r.dest, r.per, r.seasonFrom, r.seasonTo, runko]);
    const ryhma = ryhmat.get(avain);
    if (ryhma) ryhma.push(r); else ryhmat.set(avain, [r]);
  }
  return [...ryhmat.values()].flatMap((ryhma) => {
    const kestot = new Set(ryhma.map((r) => r.durationMinutes));
    return ryhma.length > 1 && kestot.size === ryhma.length ? [[...ryhma].sort((a, b) => a.durationMinutes! - b.durationMinutes!)] : ryhma.map((r) => [r]);
  });
}
