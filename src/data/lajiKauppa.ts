import { KAUPPA_RETKET, type KauppaLaji, type KauppaRetki } from './kauppa';

/**
 * Kategoriasivu kaupan retkilistalla (components/LajiKauppa.tsx). Sivun yläosan valinta, opaskortti ja lista käyttävät samaa ryhmää, joten
 * sama luku on joka kohdassa (Hero 1.1.2027: "samalla sivulla on kaksi eri lukua samasta asiasta"). Retki voi olla kahdessa ryhmässä,
 * esimerkiksi kelkkaretki, jolla pilkitään. Ryhmää, josta ei ole retkeä myynnissä, ei ole.
 * Tekstit ovat data/guides.fi.ts:n `kortit`-kentässä samalla avaimella.
 */
export interface LajiRyhma {
  avain: string;
  mukana: (r: KauppaRetki) => boolean;
  kuva: string;
  /** Rajaus, jotta laji ja ihminen näkyvät isona: kohta ja suurennos. Kuvatiedostoa ei muuteta. */
  at: string;
  zoom?: number;
}

const idt = (...ids: string[]) => (r: KauppaRetki) => ids.includes(r.id);
export const LAJI_RYHMAT: Record<string, readonly LajiRyhma[]> = {
  adventure: [
    { avain: 'kelkka', mukana: (r) => r.lajit.includes('snowmobile'), kuva: '/images/retket/kelkka-kodalla.webp', at: '50% 50%', zoom: 1.15 },
    { avain: 'pilkki', mukana: (r) => r.lajit.includes('fishing') && !r.lajit.includes('food'), kuva: '/images/retket/pilkkijat.webp', at: '80% 55%', zoom: 1.5 },
    { avain: 'murtaja', mukana: idt('504004', '727868', '727384', '486232', '97086'), kuva: '/images/retket/jaakellunta-kaksi.webp', at: '100% 74%', zoom: 2.1 },
    { avain: 'putous', mukana: idt('349531', '495118', '462678', '830206'), kuva: '/images/retket/korouoma-retkeilija.webp', at: '62% 62%', zoom: 1.7 },
    { avain: 'karting', mukana: idt('311913', '495459'), kuva: '/images/retket/jaakarting.webp', at: '43% 62%', zoom: 2.4 },
  ],
};
/** Listan kärki kategorian omista lajeista: seikkailusivu ei ala huskyretkellä, jolla on myös kelkka-ajelu. */
export const LAJIN_ETURIVI: Record<string, readonly KauppaLaji[]> = { adventure: ['snowmobile', 'ice', 'fishing', 'nature', 'snowmobile', 'snowmobile', 'ice', 'snowmobile'] };
/** Sivun kaikki retket, kukin kerran. */
export const lajinRetket = (slug: string): KauppaRetki[] => KAUPPA_RETKET.filter((r) => (LAJI_RYHMAT[slug] ?? []).some((g) => g.mukana(r)));
