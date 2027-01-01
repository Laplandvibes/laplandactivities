import type { Valinnat } from '../lib/kauppa';
import { KAUPPA_RETKET } from './kauppa';

/**
 * Kategoriasivun valintakortit (components/LajiOpas.tsx). Kesto, hinta ja kausi lasketaan kaupan retkistä (data/kauppa.ts ja
 * shared/tanaan/gygHinnat.ts), joten ne pysyvät samoina kuin retkikorteissa. Laji, josta ei ole retkeä myynnissä, ei ole täällä:
 * jääkiipeily ja koskenlasku puuttuvat, koska niiden tuotteet ovat poistuneet myynnistä (data/activities.ts GYG_BROWSE).
 *
 * Tekstit ovat data/guides.<kieli>.ts:n `kortit`-kentässä. Ikärajat ja vaatimukset luettu järjestäjien sivuilta 1.1.2027: Safartica
 * (kelkan ikäraja, reki, ajokortti), Access Lapland ja Icekarting Levi (jääkarting), Wild About Lapland (pilkki 4 v, Korouoma 8 v ja
 * 5 km), Visit Finland ja Visit Rovaniemi (Sampon kellunta 140 cm), Arctic SnowHotel (yöpyminen, lämpötila). Kuitit
 * Shared/aktiviteettikauppa-20261225/lahteet-i.
 */
export type LajiKohde =
  | { tyyppi: 'kauppa'; valinnat: Partial<Valinnat> }
  /** Sivun oma lista rajattuna yläosan valinnalla (data/categoryChoices.ts). */
  | { tyyppi: 'sivu'; valinta: string }
  | { tyyppi: 'varaus'; id: string };
export interface LajiKortti { avain: string; kuva: string; ids: readonly string[]; kohde: LajiKohde; /** Kesto sanoina, kun retki on yöpyminen. */ kesto?: string }

const kelkat = KAUPPA_RETKET.filter((r) => r.lajit[0] === 'snowmobile' && (r.kesto?.[1] ?? 0) < 1440).map((r) => r.id);
export const LUETTU = '2027-01-01';
export const LAJI_OPAS: Record<string, readonly LajiKortti[]> = {
  adventure: [
    { avain: 'kelkka', kuva: '/images/activities/winter/snowmobile-saariselka.webp', ids: kelkat, kohde: { tyyppi: 'kauppa', valinnat: { kind: 'snowmobile' } } },
    { avain: 'karting', kuva: '/images/retket/jaarata-aurattu.webp', ids: ['311913', '495459'], kohde: { tyyppi: 'sivu', valinta: 'karting' } },
    { avain: 'pilkki', kuva: '/images/retket/pilkkija-jaalla.webp', ids: ['195392', '468799', '539112', '865688', '1187391'], kohde: { tyyppi: 'kauppa', valinnat: { kind: 'fishing' } } },
    { avain: 'murtaja', kuva: '/images/retket/sampo-ilta-aurinko.webp', ids: ['504004', '727868', '727384'], kohde: { tyyppi: 'kauppa', valinnat: { kind: 'ice', place: 'tornio' } } },
    { avain: 'putous', kuva: '/images/activities/adventure/korouoma-frozen.webp', ids: ['349531', '495118', '462678', '830206'], kohde: { tyyppi: 'kauppa', valinnat: { kind: 'nature', place: 'posio', month: 2 } } },
    { avain: 'lumihotelli', kuva: '/images/activities/culture/ice-architecture.webp', ids: ['1074394'], kohde: { tyyppi: 'varaus', id: '1074394' }, kesto: 'Yksi yö' },
  ],
};
/** Halvin retki, jonka hintaa kysymys "Mitä moottorikelkkasafari maksaa" kysyy. */
export const HINTAKYSYMYS: Record<string, readonly string[]> = { adventure: kelkat };
