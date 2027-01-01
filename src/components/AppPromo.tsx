/**
 * laplandactivities-new: appimainoksen aihe. Komponentti on jaettu — src/shared/appPromo/ on lv-opsin shared/appPromo/:n vendoroitu
 * kopio, jota ei muokata täällä (gate:apppromo-kopiot vertaa tavuilleen; muutos kanoniseen ja `node scripts/rollout_apppromo.mjs`).
 * Sivustokohtainen valinta kuuluu tähän tiedostoon. Aihe on kirjattu lv-opsin scripts/sivustot.json:iin (appiAihe).
 */
import { useSovelluskortinPaikka } from '../lib/retkilistaOhi';
import { AppPromoHero as Hero, AppPromoNudge as Nudge } from '../shared/appPromo/AppPromo';

const FOCUS = 'do';

export function AppPromoHero() {
  return <Hero focus={FOCUS} />;
}

/** Nurkkakortti peitti puhelimella lajivalinnat ja tietokoneella listan reunan (Hero 1.1.2027), joten se odottaa
 *  listan ja mainosten osion loppua. Muidenkin mainosten kohdalla se on piilossa ja palaa niiden jälkeen (Hero 2.1.2027). */
export function AppPromoNudge() {
  const { ohi, tiella } = useSovelluskortinPaikka();
  if (!ohi) return null;
  return <div style={tiella ? { visibility: 'hidden' } : undefined}><Nudge focus={FOCUS} /></div>;
}

/** Revontuliyksikkö: nappi avaa appin revontulinäkymän (laplandvisit 8.9.2026, revontulisivuille 19.10.2026). */
export function AppPromoAurora({ placement }: { placement: string }) {
  return <Hero focus="aurora" placement={placement} />;
}
