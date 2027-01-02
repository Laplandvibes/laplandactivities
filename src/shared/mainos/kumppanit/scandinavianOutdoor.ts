// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosTiedot } from '../Mainos';
import { HINTAPAIVA, euroa, hintaTuore, kauppalinkki, kuva, paiva, type Kieli, type Kielilla } from '../sanat';

const AVAIN = 'scandinavianoutdoor';
const LUETTU = '2027-01-02';
export const SCANDINAVIAN_OUTDOOR_KIELET: readonly Kieli[] = ['fi'];
const KERRASTOT = 'https://scandinavianoutdoor.fi/vaatteet/alus-ja-valiasut/merinovilla-alusasut/';
const NAISTEN = { sku: 'hossa_n', hinta: 119.9, url: 'https://scandinavianoutdoor.fi/halti/vaatteet/alus-ja-valiasut/merinovilla-alusasut/hossa-ii-w-set/', kuva: { src: '/images/ads/so-kerrasto-naiset.webp', w: 331, h: 420 } };
const MIESTEN = { sku: 'hossa_m', hinta: 119.9, url: 'https://scandinavianoutdoor.fi/halti/vaatteet/alus-ja-valiasut/merinovilla-alusasut/hossa-ii-set/' };
const SUKAT = { sku: 'merinofrotee', hinta: 8.9, url: 'https://scandinavianoutdoor.fi/greengo/vaatteet/sukat/merinovillasukat/jar-x-merinofrotee/', kuva: { src: '/images/ads/so-merinosukat.webp', w: 315, h: 420 } };
const LAPASET = { sku: '7332540711997', hinta: 44.9, url: 'https://scandinavianoutdoor.fi/hestra/vaatteet/kasineet/basic-wool-mitt/', kuva: { src: '/images/ads/so-villalapaset-rajattu.webp', w: 300, h: 300 } };

interface Teksti { otsikko: string; lause: string; naisten: string; miesten: string; sukat: string; lapaset: string; nappi: string; alt: string }
const TEKSTI: Kielilla<Teksti> = {
  fi: { otsikko: 'Haalarin saat lainaksi. Kerraston tuot itse.', lause: 'Huskyajelulla istut paikallasi pakkasessa, joten lämpö on kiinni siitä, mitä puet alle.', naisten: 'Naisten setti', miesten: 'Miesten setti', sukat: 'Merinosukat', lapaset: 'Villalapaset', nappi: 'Katso kerrastot', alt: 'Kolme lumista kuusta ja punertava aamutaivas' },
  en: { otsikko: 'You can borrow the snowsuit. Bring your own base layers.', lause: 'On a husky ride you sit still in the cold, so your warmth depends on what you wear underneath.', naisten: 'Women’s set', miesten: 'Men’s set', sukat: 'Merino socks', lapaset: 'Wool mittens', nappi: 'See base layers', alt: 'Three snowy spruces against a pink morning sky' },
  sv: { otsikko: 'Overallen får du låna. Underställ tar du med själv.', lause: 'På hundspannsturen sitter du stilla i kylan, så värmen beror på vad du har under.', naisten: 'Damset', miesten: 'Herrset', sukat: 'Merinostrumpor', lapaset: 'Ullvantar', nappi: 'Se underställ', alt: 'Tre snöiga granar mot en rosa morgonhimmel' },
  de: { otsikko: 'Den Overall leihen Sie. Die Thermowäsche bringen Sie mit.', lause: 'Auf dem Huskyschlitten sitzen Sie still in der Kälte, also zählt, was Sie darunter tragen.', naisten: 'Damen-Set', miesten: 'Herren-Set', sukat: 'Merinosocken', lapaset: 'Wollfäustlinge', nappi: 'Thermowäsche ansehen', alt: 'Drei verschneite Fichten vor rosafarbenem Morgenhimmel' },
  nl: { otsikko: 'Het thermopak krijgt u te leen. Thermo-ondergoed neemt u zelf mee.', lause: 'Tijdens de huskytocht zit u stil in de vrieskou, dus warm blijven hangt af van wat u eronder draagt.', naisten: 'Damesset', miesten: 'Herenset', sukat: 'Merinosokken', lapaset: 'Wollen wanten', nappi: 'Bekijk thermo-ondergoed', alt: 'Drie besneeuwde sparren tegen een roze ochtendlucht' },
  fr: { otsikko: 'On vous prête la combinaison. Apportez vos sous-couches chaudes.', lause: 'En traîneau à huskies, vous restez assis dans le froid, et la chaleur dépend de ce que vous portez dessous.', naisten: 'Set femme', miesten: 'Set homme', sukat: 'Chaussettes', lapaset: 'Moufles laine', nappi: 'Voir les sous-couches', alt: 'Trois épicéas enneigés devant un ciel rose du matin' },
  it: { otsikko: 'La tuta è in prestito. L’intimo termico lo porta Lei.', lause: 'Sulla slitta con gli husky si sta seduti al gelo, quindi conta ciò che si indossa sotto.', naisten: 'Set donna', miesten: 'Set uomo', sukat: 'Calze merino', lapaset: 'Muffole lana', nappi: 'Scopra l’intimo termico', alt: 'Tre abeti innevati contro un cielo rosa del mattino' },
  es: { otsikko: 'El mono se lo prestan. La ropa térmica la lleva usted.', lause: 'En el trineo de huskies va sentado a bajo cero, así que cuenta lo que lleve debajo.', naisten: 'Set mujer', miesten: 'Set hombre', sukat: 'Calcetines', lapaset: 'Manoplas lana', nappi: 'Ver ropa térmica', alt: 'Tres abetos nevados ante un cielo rosado al amanecer' },
  'pt-BR': { otsikko: 'O macacão é emprestado. A segunda pele é por sua conta.', lause: 'No trenó de huskies você fica sentado no frio, então o que conta é o que você veste por baixo.', naisten: 'Kit feminino', miesten: 'Kit masculino', sukat: 'Meias merino', lapaset: 'Luvas de lã', nappi: 'Ver segunda pele', alt: 'Três abetos com neve diante de um céu rosado da manhã' },
  ja: { otsikko: '防寒つなぎは借りられます。下に着るものはご持参ください。', lause: '犬ぞりでは氷点下の中でじっと座るので、暖かさは中に着るもので決まります。', naisten: '女性用セット', miesten: '男性用セット', sukat: 'メリノ靴下', lapaset: 'ウールミトン', nappi: 'ベースレイヤーを見る', alt: '朝焼けの空と雪をかぶった三本のトウヒ' },
  ko: { otsikko: '방한복은 빌릴 수 있습니다. 안에 입을 옷은 직접 챙기세요.', lause: '허스키 썰매에서는 영하의 추위에 가만히 앉아 있어서, 안에 입는 옷이 중요합니다.', naisten: '여성용 세트', miesten: '남성용 세트', sukat: '메리노 양말', lapaset: '울 벙어리장갑', nappi: '베이스 레이어 보기', alt: '분홍빛 아침 하늘과 눈 덮인 가문비나무 세 그루' },
  'zh-CN': { otsikko: '连体防寒服可以借，贴身保暖衣请自带。', lause: '坐哈士奇雪橇时要在严寒中静坐，暖不暖取决于里面穿什么。', naisten: '女款套装', miesten: '男款套装', sukat: '美利奴袜', lapaset: '羊毛手套', nappi: '查看保暖内衣', alt: '粉色晨空下三棵积雪的云杉' },
};

export function scandinavianOutdoor(sid: string, lang: Kieli, nyt?: number): MainosTiedot {
  const t = TEKSTI[lang], tuore = hintaTuore(LUETTU, nyt);
  const tuote = (x: { sku: string; hinta: number; url: string }, teksti: string) => ({ teksti, href: kauppalinkki(AVAIN, `${sid}_${x.sku}`, x.url), avain: AVAIN, sid: `${sid}_${x.sku}`, arvo: tuore ? euroa(x.hinta, lang) : undefined });
  const miesten = tuote(MIESTEN, t.miesten);
  return {
    nimi: 'Scandinavian Outdoor',
    kuva: kuva('varusteet-lumimetsa', 986, t.alt, '0% 62%'),
    otsikko: t.otsikko, lause: t.lause,
    tuotteet: [{ ...tuote(NAISTEN, t.naisten), kuva: NAISTEN.kuva }, { ...tuote(SUKAT, t.sukat), kuva: SUKAT.kuva }, { ...tuote(LAPASET, t.lapaset), kuva: LAPASET.kuva }],
    nappi: { teksti: t.nappi, href: kauppalinkki(AVAIN, `${sid}_all`, KERRASTOT), avain: AVAIN, sid: `${sid}_all` },
    logot: [{ src: '/images/partners/scandinavianoutdoor.png', nimi: 'Scandinavian Outdoor', w: 300, h: 100, k: 36 }],
    pieni: tuore ? HINTAPAIVA[lang].replace('{pvm}', paiva(LUETTU, lang)) : undefined,
    pienetLinkit: [{ ...miesten, teksti: miesten.arvo ? `${miesten.teksti} ${miesten.arvo}` : miesten.teksti }],
  };
}
