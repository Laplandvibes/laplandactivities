// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosLinkki, MainosTiedot } from '../Mainos';
import { kuva, type Kieli, type Kielilla } from '../sanat';

interface Teksti { otsikko: string; lause: string; tiedot: readonly [readonly [string, string], readonly [string, string], readonly [string, string]]; alt: string }
const TEKSTI: Kielilla<Teksti> = {
  fi: { otsikko: 'Auto lentoasemalta', lause: 'Vertaat monen vuokraamon hintoja yhdellä haulla.', tiedot: [['Nouto', 'Lentoasema'], ['Peruutus', 'Usein 0 €'], ['Hinnat', 'Rinnakkain']], alt: 'Luminen tie Tenon varrella talviauringossa' },
  en: { otsikko: 'A car from the airport', lause: 'One search compares prices from many rental companies.', tiedot: [['Pick-up', 'Airport'], ['Cancellation', 'Mostly free'], ['Prices', 'Side by side']], alt: 'A snowy road by the Teno river in winter sun' },
  sv: { otsikko: 'Bil från flygplatsen', lause: 'Du jämför priser från många uthyrare med en sökning.', tiedot: [['Hämtning', 'Flygplats'], ['Avbokning', 'Oftast gratis'], ['Priser', 'Sida vid sida']], alt: 'En snöig väg vid Tana älv i vintersol' },
  de: { otsikko: 'Ein Auto ab Flughafen', lause: 'Mit einer Suche vergleichen Sie die Preise vieler Vermieter.', tiedot: [['Abholung', 'Flughafen'], ['Stornierung', 'Meist gratis'], ['Preise', 'Im Vergleich']], alt: 'Eine verschneite Straße am Teno-Fluss in der Wintersonne' },
  nl: { otsikko: 'Een auto vanaf de luchthaven', lause: 'Met één zoekopdracht vergelijkt u prijzen van veel verhuurders.', tiedot: [['Ophalen', 'Luchthaven'], ['Annuleren', 'Meestal gratis'], ['Prijzen', 'Naast elkaar']], alt: 'Een besneeuwde weg langs de Teno in de winterzon' },
  fr: { otsikko: 'Une voiture à l’aéroport', lause: 'Une seule recherche compare les prix de nombreux loueurs.', tiedot: [['Retrait', 'Aéroport'], ['Annulation', 'Souvent 0 €'], ['Prix', 'Comparés']], alt: 'Une route enneigée au bord du Teno sous le soleil d’hiver' },
  it: { otsikko: 'Un’auto dall’aeroporto', lause: 'Con una sola ricerca confronta i prezzi di molti autonoleggi.', tiedot: [['Ritiro', 'Aeroporto'], ['Cancellazione', 'Spesso 0 €'], ['Prezzi', 'A confronto']], alt: 'Una strada innevata lungo il Teno nel sole invernale' },
  es: { otsikko: 'Un coche desde el aeropuerto', lause: 'Con una búsqueda compara precios de muchas empresas de alquiler.', tiedot: [['Recogida', 'Aeropuerto'], ['Cancelación', 'A menudo 0 €'], ['Precios', 'Comparados']], alt: 'Una carretera nevada junto al río Teno al sol de invierno' },
  'pt-BR': { otsikko: 'Um carro no aeroporto', lause: 'Com uma busca você compara os preços de várias locadoras.', tiedot: [['Retirada', 'Aeroporto'], ['Cancelamento', 'Em geral 0 €'], ['Preços', 'Lado a lado']], alt: 'Uma estrada com neve às margens do rio Teno no sol de inverno' },
  ja: { otsikko: '空港で借りる車', lause: '一度の検索で多くのレンタカー会社の料金を比べられます。', tiedot: [['受け取り', '空港'], ['キャンセル', 'ほぼ無料'], ['料金', '一覧で比較']], alt: '冬の日差しの中、テノ川沿いの雪道' },
  ko: { otsikko: '공항에서 받는 차', lause: '한 번의 검색으로 여러 렌터카 업체의 가격을 비교합니다.', tiedot: [['인수', '공항'], ['취소', '대부분 무료'], ['가격', '한눈에 비교']], alt: '겨울 햇살 속 테노강 옆의 눈길' },
  'zh-CN': { otsikko: '机场取车', lause: '一次搜索即可比较多家租车公司的价格。', tiedot: [['取车', '机场'], ['取消', '大多免费'], ['价格', '并列比较']], alt: '冬日阳光下特诺河边的雪路' },
};
export function discoverCars({ lang, nappi, otsikko, asemat, asemienAlku }: { lang: Kieli; nappi: { teksti: string; href: string; sid: string }; otsikko?: string; asemat?: readonly MainosLinkki[]; asemienAlku?: string }): MainosTiedot {
  const t = TEKSTI[lang];
  return { nimi: 'DiscoverCars', kuva: kuva('auto-tenon-tie', 987, t.alt, '50% 60%'), otsikko: otsikko ?? t.otsikko, lause: t.lause, tiedot: t.tiedot, nappi: { ...nappi, avain: 'discovercars' }, pienetLinkit: asemat, pienenAlku: asemat ? asemienAlku : undefined };
}
