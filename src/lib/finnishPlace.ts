/**
 * Finnish locative forms for Lapland place names — "missä?" (where).
 *
 * Finnish place names take either the inessive (-ssa/-ssä) or the adessive
 * (-lla/-llä), and which one is NOT derivable from the name: Kemi**ssä** but
 * Levi**llä**, Kuusamo**ssa** but Posio**lla**. Several also change stem:
 * Ylläs → Ylläksellä, Rovaniemi → Rovaniemellä, Utsjoki → Utsjoella.
 *
 * Concatenating a suffix in a template produced real, visible errors:
 * "Yllässsa" and "Rovaniemillä" (the second had been live for a while). A
 * native speaker reads those as broken immediately — and this app's whole
 * promise is local credibility (see the finnish_voice_rule memory).
 *
 * Hand-written per destination, covering every name in the app's data/places.ts (this file is the app's lib/finnishPlace.ts). Unknown
 * names fall back to a safe preposition-free phrasing at the call site.
 */

const LOCATIVE: Record<string, string> = {
  Rovaniemi: "Rovaniemellä",
  Enontekiö: "Enontekiöllä",
  Levi: "Levillä",
  Ylläs: "Ylläksellä",
  Saariselkä: "Saariselällä",
  Kemi: "Kemissä",
  Sodankylä: "Sodankylässä",
  Kittilä: "Kittilässä",
  Ivalo: "Ivalossa",
  Inari: "Inarissa",
  Muonio: "Muoniossa",
  Posio: "Posiolla",
  Tornio: "Torniossa",
  Keminmaa: "Keminmaassa",
  Simo: "Simossa",
  Tervola: "Tervolassa",
  Ylitornio: "Ylitorniossa",
  Pello: "Pellossa",
  Kolari: "Kolarissa",
  Kilpisjärvi: "Kilpisjärvellä",
  Hetta: "Hetassa",
  Pyhä: "Pyhällä",
  Luosto: "Luostolla",
  Pelkosenniemi: "Pelkosenniemellä",
  Savukoski: "Savukoskella",
  Salla: "Sallassa",
  Kemijärvi: "Kemijärvellä",
  Ranua: "Ranualla",
  Utsjoki: "Utsjoella",
  Ruka: "Rukalla",
  Kuusamo: "Kuusamossa",
  Taivalkoski: "Taivalkoskella",
  Pudasjärvi: "Pudasjärvellä",
};

/** "Levillä" / "Kemissä". Returns null when we don't know the form. */
export function locative(dest: string): string | null {
  return LOCATIVE[dest] ?? null;
}

/**
 * Locative when we know it, otherwise a phrasing that needs no inflection
 * ("kohteessa Muonio") — never an invented suffix.
 */
export function inPlace(dest: string): string {
  return LOCATIVE[dest] ?? `kohteessa ${dest}`;
}
