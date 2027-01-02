// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosTieto, MainosTiedot } from '../Mainos';
import { kuva, type Kieli, type Kielilla } from '../sanat';

const TEKSTI: Kielilla<{ otsikko: string; retkia: string; alkaen: string; paikkoja: string; alt: string }> = {
  fi: { otsikko: 'Tuisku on husky, mutta töissä toimistolla. Rekeä vetävät oikeat koirat.', retkia: 'Huskyretkiä', alkaen: 'Alkaen', paikkoja: 'Paikkoja', alt: 'Tuisku, paperista taiteltu husky pinkissä kaulahuivissa' },
  en: { otsikko: 'Tuisku is a husky with a desk job. Real dogs pull the sleds.', retkia: 'Husky tours', alkaen: 'From', paikkoja: 'Places', alt: 'Tuisku, a folded-paper husky in a pink scarf' },
  sv: { otsikko: 'Tuisku är en husky med kontorsjobb. Släden dras av riktiga hundar.', retkia: 'Huskyturer', alkaen: 'Från', paikkoja: 'Orter', alt: 'Tuisku, en husky av vikt papper i rosa halsduk' },
  de: { otsikko: 'Tuisku ist ein Husky mit Bürojob. Den Schlitten ziehen echte Hunde.', retkia: 'Huskytouren', alkaen: 'Ab', paikkoja: 'Orte', alt: 'Tuisku, ein Husky aus gefaltetem Papier mit rosa Schal' },
  nl: { otsikko: 'Tuisku is een husky met een kantoorbaan. Echte honden trekken de slee.', retkia: 'Huskytochten', alkaen: 'Vanaf', paikkoja: 'Plaatsen', alt: 'Tuisku, een husky van gevouwen papier met een roze sjaal' },
  fr: { otsikko: 'Tuisku, un husky, travaille au bureau. De vrais chiens tirent le traîneau.', retkia: 'Sorties husky', alkaen: 'Dès', paikkoja: 'Lieux', alt: 'Tuisku, un husky en papier plié avec une écharpe rose' },
  it: { otsikko: 'Tuisku è un husky, ma lavora in ufficio. La slitta la tirano cani veri.', retkia: 'Gite husky', alkaen: 'Da', paikkoja: 'Località', alt: 'Tuisku, un husky di carta piegata con una sciarpa rosa' },
  es: { otsikko: 'Tuisku es un husky de oficina. Del trineo tiran perros de verdad.', retkia: 'Excursiones', alkaen: 'Desde', paikkoja: 'Lugares', alt: 'Tuisku, un husky de papel plegado con bufanda rosa' },
  'pt-BR': { otsikko: 'Tuisku é um husky de escritório. Quem puxa o trenó são cães de verdade.', retkia: 'Passeios', alkaen: 'A partir de', paikkoja: 'Locais', alt: 'Tuisku, um husky de papel dobrado com cachecol rosa' },
  ja: { otsikko: 'Tuiskuはハスキーですが、オフィス勤めです。そりを引くのは本物の犬たちです。', retkia: '犬ぞりツアー', alkaen: '最低料金', paikkoja: '開催地', alt: 'ピンクのマフラーを巻いた折り紙風のハスキー、Tuisku' },
  ko: { otsikko: 'Tuisku는 허스키지만 사무실에서 일합니다. 썰매는 진짜 개들이 끕니다.', retkia: '허스키 투어', alkaen: '최저가', paikkoja: '장소', alt: '분홍 목도리를 두른 종이 허스키 Tuisku' },
  'zh-CN': { otsikko: 'Tuisku 是一只坐办公室的哈士奇。拉雪橇的是真正的雪橇犬。', retkia: '哈士奇行程', alkaen: '起价', paikkoja: '地点', alt: '围着粉色围巾的折纸哈士奇 Tuisku' },
};
export function tuisku({ lang, lause, nappi, huomautus, retkia, hinta, paikkoja }: { lang: Kieli; lause: string; nappi: { teksti: string; href: string }; huomautus: string; retkia?: number; hinta?: string; paikkoja?: number }): MainosTiedot {
  const t = TEKSTI[lang], tieto = (n: string, a?: string | number): MainosTieto => (a ? [n, String(a)] : null);
  return {
    nimi: 'LaplandVibes', merkki: 'LaplandVibes', kuva: kuva('tuisku', 892, t.alt, '42% 60%'), otsikko: t.otsikko, lause,
    tiedot: [tieto(t.retkia, retkia), tieto(t.alkaen, hinta), tieto(t.paikkoja, paikkoja)], nappi: { ...nappi, oma: true },
    logot: [{ src: '/images/mainos/laplandvibes.svg', nimi: 'LaplandVibes', w: 1179, h: 147, k: 14 }], pieni: huomautus,
  };
}
