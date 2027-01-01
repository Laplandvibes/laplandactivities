import type { Lang } from '../i18n/useLang';
import type { KauppaPaikka } from './kauppa';

/**
 * Majoitukset osioon "Yöpaikka ja auto" (components/BookingCTA.tsx). Kun kaupassa on valittu paikkakunta, osio näyttää sen majoitukset
 * (Vesa 1.1.2027: "tarvitsee freshausta, pitäisi olla visuaalisempi, tekstit paremmin").
 *
 * Hotellit: tunnisteet hoteldealsin propertyBooking.ts:stä, ja syy on luettu Sembon hotellisivulta 1.1.2027 (kuitit
 * Shared/aktiviteettikauppa-20261225/lahteet-d/sembo-*.txt). Hintaa ei ole, koska sitä ei vielä lueta tänne joka päivä.
 * Mökit: nimi, kuva, koko ja henkilömäärä luetaan Lomarenkaan syötteestä sivun auetessa. Tunnisteet tarkistaa öisin lv-opsin
 * scripts/audit_cabins_live.mjs: kun lista täällä muuttuu, se muutetaan myös siellä.
 */
export interface Hotelli {
  avain: string; nimi: string; kuva: string; haku: string;
  trip?: readonly [string, string]; sembo: readonly [string, string];
  syy: Partial<Record<Lang, string>> & { fi: string };
}

const H = {
  levinIglut: {
    avain: 'levin_iglut', nimi: 'Golden Crown Levin Iglut', kuva: '/images/sembo/levinIglut-1.webp', haku: 'Golden Crown Levin Iglut, Levi, Finland', trip: ['38182', '9528161'], sembo: ['2512109', '360006'],
    syy: {
      fi: 'Lämmin lasi-iglu Utsuvaaran laella. Näet taivaan sängystä.', en: 'A heated glass igloo on top of Utsuvaara fell. You see the sky from your bed.', sv: 'En uppvärmd glasiglo på toppen av Utsuvaara. Du ser himlen från sängen.',
      de: 'Ein beheiztes Glasiglu auf dem Fjäll Utsuvaara. Sie sehen den Himmel vom Bett aus.', nl: 'Een verwarmde glazen iglo op de top van de Utsuvaara. U ziet de lucht vanuit uw bed.', fr: 'Un igloo de verre chauffé au sommet du mont Utsuvaara. Vous voyez le ciel depuis votre lit.',
      it: 'Un igloo di vetro riscaldato in cima all’Utsuvaara. Vede il cielo dal letto.', es: 'Un iglú de cristal con calefacción en lo alto del monte Utsuvaara. Ve el cielo desde la cama.', 'pt-BR': 'Um iglu de vidro aquecido no alto do monte Utsuvaara. Você vê o céu da cama.',
      ja: 'ウツヴァーラの丘の上にある暖房付きガラスイグルー。ベッドから空が見えます。', ko: '우츠바라 언덕 위의 난방되는 유리 이글루입니다. 침대에서 하늘이 보입니다.', 'zh-CN': '位于乌楚瓦拉山顶的供暖玻璃冰屋，躺在床上就能看到天空。',
    },
  },
  arcticTreeHouse: {
    avain: 'arctic_treehouse', nimi: 'Arctic TreeHouse Hotel', kuva: '/images/sembo/arcticTreeHouse-1.webp', haku: 'Arctic TreeHouse Hotel, Rovaniemi, Finland', trip: ['1794', '10035619'], sembo: ['922953', '360732'],
    syy: {
      fi: 'Ikkuna metsään Rovaniemellä. Joulupukin kylään ajat 4\u00A0minuutissa.', en: 'A window onto the forest in Rovaniemi. Santa Claus Village is a 4-minute drive away.', sv: 'Ett fönster mot skogen i Rovaniemi. Till Jultomtens by kör du på 4\u00A0minuter.',
      de: 'Ein Fenster zum Wald in Rovaniemi. Zum Weihnachtsmanndorf fahren Sie 4\u00A0Minuten.', nl: 'Een raam op het bos in Rovaniemi. Naar het dorp van de Kerstman rijdt u in 4\u00A0minuten.', fr: 'Une fenêtre sur la forêt à Rovaniemi. Le village du Père Noël est à 4\u00A0minutes en voiture.',
      it: 'Una finestra sul bosco a Rovaniemi. Il villaggio di Babbo Natale è a 4\u00A0minuti di auto.', es: 'Una ventana al bosque en Rovaniemi. El pueblo de Papá Noel está a 4\u00A0minutos en coche.', 'pt-BR': 'Uma janela para a floresta em Rovaniemi. A Vila do Papai Noel fica a 4\u00A0minutos de carro.',
      ja: 'ロヴァニエミの森に面した大きな窓。サンタクロース村まで車で4分です。', ko: '로바니에미의 숲이 보이는 창. 산타클로스 마을까지 차로 4분입니다.', 'zh-CN': '罗瓦涅米的林景大窗，开车4分钟到圣诞老人村。',
    },
  },
  arcticSnowHotel: { avain: 'arctic_snowhotel', nimi: 'Arctic SnowHotel & Glass Igloos', kuva: '/images/sembo/arcticSnowHotel-1.webp', haku: 'Arctic SnowHotel, Rovaniemi, Finland', trip: ['1794', '8197351'], sembo: ['FI-1040', '360732'], syy: { fi: 'Lasi-iglu ja sauna 27\u00A0kilometriä Rovaniemen keskustasta.' } },
  leviHotelSpa: { avain: 'levi_hotel_spa', nimi: 'Levi Hotel Spa', kuva: '/images/sembo/leviHotelSpa-1.webp', haku: 'Levi Hotel Spa, Levi, Finland', trip: ['38182', '2164910'], sembo: ['24638', '360006'], syy: { fi: 'Kylpylä ja lastenallas. Gondolihissille kävelet 400\u00A0metriä.' } },
  yllaskaltio: { avain: 'yllaskaltio', nimi: 'Lapland Hotels Ylläskaltio', kuva: '/images/sembo/yllaskaltio-2.webp', haku: 'Lapland Hotels Ylläskaltio, Äkäslompolo, Finland', trip: ['9274', '2150123'], sembo: ['34815', '360523'], syy: { fi: 'Äkäslompolossa. Kansallispuistoon on 3\u00A0kilometriä.' } },
  kakslauttanen: { avain: 'kakslauttanen', nimi: 'Kakslauttanen Arctic Resort', kuva: '/images/sembo/kakslauttanen-4.webp', haku: 'Kakslauttanen Arctic Resort, Saariselkä, Finland', trip: ['56309', '8669535'], sembo: ['1679682', '360014'], syy: { fi: 'Huskytarhalle ja kansallispuistoon kävelet 5\u00A0minuutissa.' } },
  northernLightsVillage: { avain: 'nl_village', nimi: 'Northern Lights Village Saariselkä', kuva: '/images/sembo/northernLightsVillage-4.webp', haku: 'Northern Lights Village Saariselkä, Finland', trip: ['38225', '10754001'], sembo: ['1595628', '360532'], syy: { fi: 'Oma mökki, jossa on lasikatto sängyn yläpuolella.' } },
  wildernessInari: { avain: 'wild_inari', nimi: 'Wilderness Hotel Inari & Igloos', kuva: '/images/sembo/wildernessInari-1.webp', haku: 'Wilderness Hotel Inari, Finland', trip: ['38225', '10871588'], sembo: ['766602', '360410'], syy: { fi: 'Järven rannalla. Saamelaiskulttuurikeskus Sajokseen on alle 4\u00A0kilometriä.' } },
  hotelInari: { avain: 'hotel_inari', nimi: 'Hotel Inari', kuva: '/images/sembo/hotelInari-2.webp', haku: 'Hotel Inari, Inari, Finland', trip: ['38225', '9838611'], sembo: ['681034', '360410'], syy: { fi: 'Inarijärven rannalla. Talossa on sauna ja ravintola.' } },
  santasAurora: { avain: 'santas_aurora', nimi: 'Santa’s Hotel Aurora & Igloos', kuva: '/images/sembo/santasAurora-4.webp', haku: "Santa's Hotel Aurora, Luosto, Finland", trip: ['9888', '3176942'], sembo: ['282349', '360048'], syy: { fi: 'Luostolla. Ametistikaivokselle ajat 9\u00A0minuutissa.' } },
  hotelPyhatunturi: { avain: 'pyhatunturi', nimi: 'Hotel Pyhätunturi', kuva: '/images/sembo/hotelPyhatunturi-3.webp', haku: 'Hotel Pyhätunturi, Pyhä, Finland', sembo: ['480856', '360643'], syy: { fi: 'Hotellista pääsee suoraan rinteeseen.' } },
} satisfies Record<string, Hotelli>;

export interface Valikoima { hotellit: readonly Hotelli[]; /** Lomarenkaan mökkien tunnisteet. */ mokit: readonly string[] }

/** Ilman paikkaa: kolme tapaa yöpyä, yksi kutakin. Kaikilla kielillä. */
export const YLEISET: Valikoima = { hotellit: [H.levinIglut, H.arcticTreeHouse], mokit: ['17439'] };
/** Paikkakunnan omat. Paikka, jota täällä ei ole, näyttää yleiset, ja alin nappi hakee silti sen paikan majoitukset. */
export const PAIKAN_MAJOITUKSET: Partial<Record<KauppaPaikka, Valikoima>> = {
  rovaniemi: { hotellit: [H.arcticTreeHouse, H.arcticSnowHotel], mokit: ['17439'] },
  levi: { hotellit: [H.levinIglut, H.leviHotelSpa], mokit: ['17156'] },
  yllas: { hotellit: [H.yllaskaltio], mokit: ['15152', '15375'] },
  saariselka: { hotellit: [H.kakslauttanen, H.northernLightsVillage], mokit: ['16388'] },
  inari: { hotellit: [H.wildernessInari, H.hotelInari], mokit: [] },
  'pyha-luosto': { hotellit: [H.santasAurora, H.hotelPyhatunturi], mokit: [] },
  ruka: { hotellit: [], mokit: ['14569', '12866', '16815'] },
};
/** Lähin lentokenttä, jolta auto haetaan. */
export const PAIKAN_KENTTA: Partial<Record<KauppaPaikka, string>> = { levi: 'KTT', yllas: 'KTT', kilpisjarvi: 'KTT', saariselka: 'IVL', inari: 'IVL', kirkkoniemi: 'IVL', ruka: 'KAO', posio: 'KAO', tornio: 'KEM' };
/** Hakusana paikan majoituksiin. */
export const PAIKAN_HAKU: Record<KauppaPaikka, string> = {
  rovaniemi: 'Rovaniemi, Finland', levi: 'Levi, Finland', yllas: 'Ylläs, Finland', saariselka: 'Saariselkä, Finland', inari: 'Inari, Finland', ruka: 'Ruka, Finland', posio: 'Posio, Finland',
  tornio: 'Tornio, Finland', 'pyha-luosto': 'Pyhä, Finland', kilpisjarvi: 'Kilpisjärvi, Finland', kirkkoniemi: 'Kirkenes, Norway',
};
