import type { Lang } from '../i18n/useLang';

/**
 * Osion "Yöpaikka ja auto" tekstit (components/BookingCTA.tsx). Väitteet luettu kumppaneilta 1.1.2027: DiscoverCarsin Rovaniemen sivu
 * näyttää monen vuokraamon hinnat ja ilmaisen peruutuksen useimmissa autoissa. Talvirenkaista sivulla ei puhuta, joten niitä ei luvata.
 * {minne}, {kenen} ja {kentta} ovat paikkakunnan ja lentoaseman nimi taivutettuna, {n} henkilömäärä ja {m} neliöt.
 */
export interface MajoitusCopy {
  otsikko: string; johdanto: string; kysymys: string;
  mokki: string; kaikki: string;
  auto: string; autoEdut: readonly [string, string]; autoNappi: string; kentat: string;
  ehto: string;
  /** Vain kielellä, jolla kaupasta voi valita paikkakunnan. */
  paikka?: { otsikko: string; kaikki: string; auto: string; kentat: Record<'RVN' | 'KTT' | 'IVL' | 'KAO' | 'KEM', string> };
}

export const MAJOITUS: Record<Lang, MajoitusCopy> = {
  fi: {
    otsikko: 'Yöpaikka ja auto Lappiin', johdanto: 'Valitse yöpaikka läheltä retkiä ja nouda auto lentoasemalta.', kysymys: 'Missä haluat yöpyä?',
    mokki: 'Koko mökki {n}\u00A0hengelle, {m} m².', kaikki: 'Katso Lapin yöpaikat',
    auto: 'Auto lentoasemalta', autoEdut: ['Useimmissa autoissa on ilmainen peruutus', 'Vertaat monen vuokraamon hintoja'], autoNappi: 'Vertaa autojen hintoja', kentat: 'Valitse lentoasema',
    ehto: 'Teet sopimuksen suoraan yrityksen kanssa. LaplandVibes ei järjestä matkoja.',
    paikka: { otsikko: 'Yöpaikka ja auto {minne}', kaikki: 'Katso {kenen} yöpaikat', auto: 'Auto {kentta} lentoasemalta', kentat: { RVN: 'Rovaniemen', KTT: 'Kittilän', IVL: 'Ivalon', KAO: 'Kuusamon', KEM: 'Kemi-Tornion' } },
  },
  en: {
    otsikko: 'A place to stay and a car in Lapland', johdanto: 'Choose a place to stay near the tours and pick up your car at the airport.', kysymys: 'Where would you like to stay?',
    mokki: 'A whole cabin for {n}, {m} m².', kaikki: 'See places to stay in Lapland',
    auto: 'A car from the airport', autoEdut: ['Most cars come with free cancellation', 'You compare prices from many rental companies'], autoNappi: 'Compare car prices', kentat: 'Choose an airport',
    ehto: 'Your contract is directly with the company. LaplandVibes does not organise trips.',
  },
  sv: {
    otsikko: 'Boende och bil i Lappland', johdanto: 'Välj ett boende nära turerna och hämta bilen på flygplatsen.', kysymys: 'Var vill du bo?',
    mokki: 'En hel stuga för {n}\u00A0personer, {m} m².', kaikki: 'Se boenden i Lappland',
    auto: 'Bil från flygplatsen', autoEdut: ['De flesta bilar har gratis avbokning', 'Du jämför priser från många uthyrare'], autoNappi: 'Jämför bilpriser', kentat: 'Välj flygplats',
    ehto: 'Avtalet ingår du direkt med företaget. LaplandVibes arrangerar inga resor.',
  },
  de: {
    otsikko: 'Unterkunft und Auto in Lappland', johdanto: 'Wählen Sie eine Unterkunft in der Nähe der Touren und holen Sie Ihr Auto am Flughafen ab.', kysymys: 'Wo möchten Sie übernachten?',
    mokki: 'Eine ganze Hütte für {n}\u00A0Personen, {m} m².', kaikki: 'Unterkünfte in Lappland ansehen',
    auto: 'Ein Auto ab Flughafen', autoEdut: ['Die meisten Autos können Sie kostenlos stornieren', 'Sie vergleichen die Preise vieler Vermieter'], autoNappi: 'Autopreise vergleichen', kentat: 'Flughafen wählen',
    ehto: 'Den Vertrag schließen Sie direkt mit dem Unternehmen. LaplandVibes veranstaltet keine Reisen.',
  },
  nl: {
    otsikko: 'Een verblijf en een auto in Lapland', johdanto: 'Kies een verblijf dicht bij de tours en haal uw auto op bij de luchthaven.', kysymys: 'Waar wilt u overnachten?',
    mokki: 'Een hele hut voor {n}\u00A0personen, {m} m².', kaikki: 'Bekijk verblijven in Lapland',
    auto: 'Een auto vanaf de luchthaven', autoEdut: ['De meeste auto’s kunt u gratis annuleren', 'U vergelijkt prijzen van veel verhuurders'], autoNappi: 'Vergelijk autoprijzen', kentat: 'Kies een luchthaven',
    ehto: 'U sluit de overeenkomst rechtstreeks met het bedrijf. LaplandVibes organiseert geen reizen.',
  },
  fr: {
    otsikko: 'Un logement et une voiture en Laponie', johdanto: 'Choisissez un logement près des excursions et récupérez votre voiture à l’aéroport.', kysymys: 'Où souhaitez-vous dormir ?',
    mokki: 'Un chalet entier pour {n}\u00A0personnes, {m} m².', kaikki: 'Voir les logements en Laponie',
    auto: 'Une voiture à l’aéroport', autoEdut: ['La plupart des voitures s’annulent gratuitement', 'Vous comparez les prix de nombreux loueurs'], autoNappi: 'Comparer les prix des voitures', kentat: 'Choisissez un aéroport',
    ehto: 'Vous concluez le contrat directement avec l’entreprise. LaplandVibes n’organise pas de voyages.',
  },
  it: {
    otsikko: 'Alloggio e auto in Lapponia', johdanto: 'Scelga un alloggio vicino alle escursioni e ritiri l’auto in aeroporto.', kysymys: 'Dove vuole dormire?',
    mokki: 'Una baita intera per {n}\u00A0persone, {m} m².', kaikki: 'Veda gli alloggi in Lapponia',
    auto: 'Un’auto dall’aeroporto', autoEdut: ['La maggior parte delle auto ha la cancellazione gratuita', 'Confronta i prezzi di molti autonoleggi'], autoNappi: 'Confronti i prezzi delle auto', kentat: 'Scelga un aeroporto',
    ehto: 'Lei conclude il contratto direttamente con l’azienda. LaplandVibes non organizza viaggi.',
  },
  es: {
    otsikko: 'Alojamiento y coche en Laponia', johdanto: 'Elija un alojamiento cerca de las excursiones y recoja el coche en el aeropuerto.', kysymys: '¿Dónde quiere alojarse?',
    mokki: 'Una cabaña entera para {n}\u00A0personas, {m} m².', kaikki: 'Ver alojamientos en Laponia',
    auto: 'Un coche desde el aeropuerto', autoEdut: ['La mayoría de los coches tienen cancelación gratuita', 'Compara precios de muchas empresas de alquiler'], autoNappi: 'Comparar precios de coches', kentat: 'Elija un aeropuerto',
    ehto: 'El contrato lo hace directamente con la empresa. LaplandVibes no organiza viajes.',
  },
  'pt-BR': {
    otsikko: 'Hospedagem e carro na Lapônia', johdanto: 'Escolha uma hospedagem perto dos passeios e retire o carro no aeroporto.', kysymys: 'Onde você quer se hospedar?',
    mokki: 'Uma cabana inteira para {n}\u00A0pessoas, {m} m².', kaikki: 'Ver hospedagens na Lapônia',
    auto: 'Um carro no aeroporto', autoEdut: ['A maioria dos carros tem cancelamento grátis', 'Você compara preços de várias locadoras'], autoNappi: 'Comparar preços de carros', kentat: 'Escolha um aeroporto',
    ehto: 'O contrato é feito direto com a empresa. O LaplandVibes não organiza viagens.',
  },
  ja: {
    otsikko: 'ラップランドの宿と車', johdanto: 'ツアーの近くの宿を選び、車は空港で受け取れます。', kysymys: 'どこに泊まりますか？',
    mokki: '{n}人用の一棟貸しコテージ、{m} m²。', kaikki: 'ラップランドの宿を見る',
    auto: '空港で借りる車', autoEdut: ['ほとんどの車は無料でキャンセル可能', '多くのレンタカー会社の料金を比較'], autoNappi: '車の料金を比べる', kentat: '空港を選ぶ',
    ehto: '契約は各社と直接結びます。LaplandVibesは旅行を手配しません。',
  },
  ko: {
    otsikko: '라플란드 숙소와 렌터카', johdanto: '투어와 가까운 숙소를 고르고 차는 공항에서 받으세요.', kysymys: '어디에서 묵으시겠어요?',
    mokki: '{n}명이 묵는 독채 오두막, {m} m².', kaikki: '라플란드 숙소 보기',
    auto: '공항에서 받는 차', autoEdut: ['대부분의 차는 무료로 취소할 수 있습니다', '여러 렌터카 업체의 가격을 비교합니다'], autoNappi: '렌터카 가격 비교', kentat: '공항 선택',
    ehto: '계약은 해당 업체와 직접 맺습니다. LaplandVibes는 여행을 운영하지 않습니다.',
  },
  'zh-CN': {
    otsikko: '拉普兰的住宿和租车', johdanto: '选择离行程近的住处，在机场取车。', kysymys: '您想住在哪里？',
    mokki: '可住{n}人的整栋小屋，{m} m²。', kaikki: '查看拉普兰的住宿',
    auto: '机场取车', autoEdut: ['大多数车辆可免费取消', '可比较多家租车公司的价格'], autoNappi: '比较租车价格', kentat: '选择机场',
    ehto: '合同由您与相应公司直接签订。LaplandVibes 不组织旅行。',
  },
};
