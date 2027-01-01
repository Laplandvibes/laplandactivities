import type { Lang } from './useLang';

/** Kumppanin merkinnän sanat ja logot (components/Yhteistyossa.tsx). */
export type KumppaniId = 'sembo' | 'trip' | 'discovercars' | 'lomarengas' | 'getyourguide' | 'scandinavianoutdoor';

export const LOGOT: Record<KumppaniId, { src: string; nimi: string; w: number; h: number; /** Näkyvä korkeus. */ k: number }> = {
  sembo: { src: '/images/partners/sembo.webp', nimi: 'Sembo', w: 590, h: 156, k: 20 },
  trip: { src: '/images/partners/tripcom.webp', nimi: 'Trip.com', w: 282, h: 68, k: 18 },
  discovercars: { src: '/images/partners/discovercars.svg', nimi: 'DiscoverCars', w: 160, h: 36, k: 20 },
  lomarengas: { src: '/images/partners/lomarengas.png', nimi: 'Lomarengas', w: 472, h: 150, k: 30 },
  getyourguide: { src: '/images/partners/getyourguide.svg', nimi: 'GetYourGuide', w: 774, h: 600, k: 34 },
  scandinavianoutdoor: { src: '/images/partners/scandinavianoutdoor.png', nimi: 'Scandinavian Outdoor', w: 300, h: 100, k: 34 },
};

export const YHTEISTYOSSA: Record<Lang, string> = {
  en: 'In partnership with', fi: 'Yhteistyössä', sv: 'I samarbete med', de: 'In Kooperation mit', nl: 'In samenwerking met', fr: 'En partenariat avec',
  it: 'In collaborazione con', es: 'En colaboración con', 'pt-BR': 'Em parceria com', ja: '提携先', ko: '제휴사', 'zh-CN': '合作伙伴',
};

export const JA: Record<Lang, string> = { en: 'and', fi: 'ja', sv: 'och', de: 'und', nl: 'en', fr: 'et', it: 'e', es: 'y', 'pt-BR': 'e', ja: 'と', ko: '및', 'zh-CN': '和' };
/** Samat sanat kuin verkoston mainospaikoissa (shared/ads/AdUnit.tsx). */
export const MAINOS: Record<Lang, string> = { en: 'Ad', fi: 'Mainos', sv: 'Annons', de: 'Anzeige', nl: 'Advertentie', fr: 'Publicité', it: 'Pubblicità', es: 'Anuncio', 'pt-BR': 'Anúncio', ja: '広告', ko: '광고', 'zh-CN': '广告' };

/** Majoitushaun kumppani lukijan kielellä: Worker vie suomen, ruotsin, saksan ja englannin Semboon, muut kielet Trip.comiin. */
export const majoitusKumppanit = (lang: Lang): KumppaniId[] => (lang === 'en' ? ['sembo', 'trip'] : ['fi', 'sv', 'de'].includes(lang) ? ['sembo'] : ['trip']);

/** Napin teksti, kun napista avautuu kumppanin retkilista eikä oma kauppa (Hero 1.1.2027: teksti kertoo, mitä napin takaa avautuu). */
export const RETKET_KUMPPANILLA: Record<Lang, string> = {
  en: 'See tours on GetYourGuide', fi: 'Katso retket GetYourGuidessa', sv: 'Se turer på GetYourGuide', de: 'Touren auf GetYourGuide ansehen', nl: 'Bekijk tours op GetYourGuide', fr: 'Voir les excursions sur GetYourGuide',
  it: 'Veda le escursioni su GetYourGuide', es: 'Ver excursiones en GetYourGuide', 'pt-BR': 'Ver passeios no GetYourGuide', ja: 'GetYourGuideでツアーを見る', ko: 'GetYourGuide에서 투어 보기', 'zh-CN': '在 GetYourGuide 查看行程',
};
