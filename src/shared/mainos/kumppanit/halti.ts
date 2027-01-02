// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosTiedot } from '../Mainos';
import { HINTAPAIVA, euroa, hintaTuore, kauppalinkki, kuva, paiva, type Kieli, type Kielilla } from '../sanat';

const AVAIN = 'halti';
const LUETTU = '2027-01-02';
export const HALTI_KIELET: readonly Kieli[] = ['fi', 'en'];
type Id = 'kerrasto' | 'valitakki' | 'liivi' | 'housut' | 'takki';
const TUOTTEET: Record<Id, { sku: string; hinta: number; url: string }> = {
  kerrasto: { sku: 'shopify_ZZ_6767508488239_47034238533957', hinta: 60, url: 'http://www.halti.fi/products/neva-naisten-kerrasto?&variant=47034238533957' },
  valitakki: { sku: 'shopify_ZZ_14994257543493_54420492943685', hinta: 50, url: 'http://www.halti.fi/products/soolo-valitakki-naisten?&variant=54420492943685' },
  liivi: { sku: 'shopify_ZZ_15264904806725_55532774359365', hinta: 180, url: 'http://www.halti.fi/products/huippu-hybrid-untuvaliivi-naisten?&variant=55532774359365' },
  housut: { sku: 'shopify_ZZ_15370041229637_55983095349573', hinta: 130, url: 'http://www.halti.fi/products/vuoksi-ii-short-dx-kuorihousut-miesten?&variant=55983095349573' },
  takki: { sku: 'shopify_ZZ_8834110193989_47675612594501', hinta: 160, url: 'http://www.halti.fi/products/pallas-evo-plus-x-stretch-takki-naisten?&variant=47675612594501' },
};
const NIMET: Kielilla<Record<Id, string>> = {
  fi: { kerrasto: 'Merinokerrasto', valitakki: 'Välitakki', liivi: 'Untuvaliivi', housut: 'Kuorihousut', takki: 'Takki' },
  en: { kerrasto: 'Merino set', valitakki: 'Mid layer', liivi: 'Down vest', housut: 'Shell trousers', takki: 'Jacket' },
  sv: { kerrasto: 'Merinoset', valitakki: 'Mellanlager', liivi: 'Dunväst', housut: 'Skalbyxor', takki: 'Jacka' },
  de: { kerrasto: 'Merino-Set', valitakki: 'Midlayer', liivi: 'Daunenweste', housut: 'Shellhose', takki: 'Jacke' },
  nl: { kerrasto: 'Merinoset', valitakki: 'Tussenlaag', liivi: 'Donsvest', housut: 'Shellbroek', takki: 'Jas' },
  fr: { kerrasto: 'Set mérinos', valitakki: 'Couche médiane', liivi: 'Gilet duvet', housut: 'Surpantalon', takki: 'Veste' },
  it: { kerrasto: 'Set merino', valitakki: 'Secondo strato', liivi: 'Gilet piuma', housut: 'Sovrapantaloni', takki: 'Giacca' },
  es: { kerrasto: 'Set merino', valitakki: 'Capa media', liivi: 'Chaleco pluma', housut: 'Cubrepantalón', takki: 'Chaqueta' },
  'pt-BR': { kerrasto: 'Kit merino', valitakki: 'Camada média', liivi: 'Colete pluma', housut: 'Calça shell', takki: 'Jaqueta' },
  ja: { kerrasto: 'メリノ上下', valitakki: '中間着', liivi: 'ダウンベスト', housut: 'シェルパンツ', takki: 'ジャケット' },
  ko: { kerrasto: '메리노 세트', valitakki: '미드 레이어', liivi: '다운 조끼', housut: '셸 팬츠', takki: '재킷' },
  'zh-CN': { kerrasto: '美利奴套装', valitakki: '中间层', liivi: '羽绒背心', housut: '冲锋裤', takki: '外套' },
};
const YHTEISET: Kielilla<{ otsikko: string; lause: string; nappi: string; alt: string }> = {
  fi: { otsikko: 'Ulkoiluvaatteet pohjoiseen säähän', lause: 'Kerrastot, välikerrokset ja kuoritakit, jotka on tehty pohjoisen talveen.', nappi: 'Katso valikoima', alt: 'Lumisia puita ja aamurusko' },
  en: { otsikko: 'Outdoor clothing for northern weather', lause: 'Base layers, mid layers and shell jackets made for a northern winter.', nappi: 'See the range', alt: 'Snow-covered trees at sunrise' },
  sv: { otsikko: 'Friluftskläder för nordligt väder', lause: 'Underställ, mellanlager och skaljackor för en nordlig vinter.', nappi: 'Se sortimentet', alt: 'Snötäckta träd i gryningen' },
  de: { otsikko: 'Outdoorkleidung für nordisches Wetter', lause: 'Thermowäsche, Midlayer und Shelljacken für einen nordischen Winter.', nappi: 'Sortiment ansehen', alt: 'Verschneite Bäume im Morgenrot' },
  nl: { otsikko: 'Outdoorkleding voor noordelijk weer', lause: 'Thermo-ondergoed, tussenlagen en shelljassen voor een noordelijke winter.', nappi: 'Bekijk het aanbod', alt: 'Besneeuwde bomen bij zonsopgang' },
  fr: { otsikko: 'Des vêtements pour le climat du Nord', lause: 'Sous-vêtements chauds, couches intermédiaires et vestes pour un hiver nordique.', nappi: 'Voir la gamme', alt: 'Arbres enneigés au lever du soleil' },
  it: { otsikko: 'Abbigliamento per il clima del Nord', lause: 'Intimo termico, strati intermedi e giacche per un inverno nordico.', nappi: 'Scopra la gamma', alt: 'Alberi innevati all’alba' },
  es: { otsikko: 'Ropa para el clima del norte', lause: 'Ropa térmica, capas intermedias y chaquetas para un invierno nórdico.', nappi: 'Ver la gama', alt: 'Árboles nevados al amanecer' },
  'pt-BR': { otsikko: 'Roupas para o clima do norte', lause: 'Segunda pele, camadas intermediárias e jaquetas para um inverno nórdico.', nappi: 'Ver a linha', alt: 'Árvores com neve ao nascer do sol' },
  ja: { otsikko: '北国の天気のためのアウトドアウェア', lause: '北国の冬のために作られたベースレイヤー、中間着、シェルジャケット。', nappi: '商品を見る', alt: '朝焼けと雪をかぶった木々' },
  ko: { otsikko: '북쪽 날씨에 맞는 아웃도어 의류', lause: '북쪽의 겨울을 위해 만든 베이스 레이어, 미드 레이어, 셸 재킷입니다.', nappi: '상품 보기', alt: '아침노을과 눈 덮인 나무' },
  'zh-CN': { otsikko: '适合北方天气的户外服装', lause: '为北方冬季打造的内层、中间层和冲锋衣。', nappi: '查看商品', alt: '朝霞中的积雪树林' },
};

export interface HaltiAihe { tuotteet: readonly [Id, Id, Id]; teksti?: Partial<Kielilla<{ otsikko: string; lause: string }>> }
export const HALTI_AIHEET = {
  yleinen: { tuotteet: ['kerrasto', 'valitakki', 'takki'] },
  revontulet: { tuotteet: ['kerrasto', 'valitakki', 'liivi'], teksti: {
    fi: { otsikko: 'Revontuliyö on tunteja paikallaan pakkasessa', lause: 'Merinokerrasto, välitakki ja untuvaliivi ratkaisevat, kuinka kauan jaksat odottaa.' },
    en: { otsikko: 'An aurora night means hours standing still in the cold', lause: 'Merino base layers, a mid layer and a down vest decide how long you can wait.' } } },
  talviurheilu: { tuotteet: ['kerrasto', 'housut', 'takki'], teksti: {
    fi: { otsikko: 'Rinteeseen, laduille tai fatbikelle pakkasessa?', lause: 'Kerrastot, välikerrokset ja kuoritakit, jotka on tehty pohjoisen talveen.' },
    en: { otsikko: 'Slopes, ski tracks or a fat bike in the cold?', lause: 'Base layers, mid layers and shell jackets made for a northern winter.' } } },
  seikkailu: { tuotteet: ['kerrasto', 'valitakki', 'takki'], teksti: {
    fi: { otsikko: 'Kelkan selässä tai jääseinällä tuuli puree ensin', lause: 'Tuulenpitävät kuorivaatteet ja kerrastot safaripäivään. Haalarin saat järjestäjältä.' },
    en: { otsikko: 'On a snowmobile or an ice wall the wind bites first', lause: 'Windproof shells and base layers for a safari day. Your operator lends you the snowsuit.' } } },
} as const satisfies Record<string, HaltiAihe>;

export function halti(sid: string, lang: Kieli, aihe: keyof typeof HALTI_AIHEET = 'yleinen', nyt?: number): MainosTiedot {
  const y = YHTEISET[lang], a: HaltiAihe = HALTI_AIHEET[aihe], t = a.teksti?.[lang] ?? y, tuore = hintaTuore(LUETTU, nyt);
  return {
    nimi: 'Halti',
    kuva: kuva('halti-aamurusko', 987, y.alt, '50% 70%'),
    otsikko: t.otsikko, lause: t.lause,
    tuotteet: a.tuotteet.map((id) => { const x = TUOTTEET[id]; return { teksti: NIMET[lang][id], href: kauppalinkki(AVAIN, `${sid}_${x.sku}`, x.url), avain: AVAIN, sid: `${sid}_${x.sku}`, arvo: tuore ? euroa(x.hinta, lang) : undefined, kuva: { src: `/images/partners/halti/${x.sku}.webp`, w: 640, h: 640 } }; }),
    nappi: { teksti: y.nappi, href: kauppalinkki(AVAIN, `${sid}_all`, 'https://www.halti.fi/'), avain: AVAIN, sid: `${sid}_all` },
    logot: [{ src: '/images/partners/halti/logo.png', nimi: 'Halti', w: 307, h: 88, k: 28 }],
    pieni: tuore ? HINTAPAIVA[lang].replace('{pvm}', paiva(LUETTU, lang)) : undefined,
  };
}
