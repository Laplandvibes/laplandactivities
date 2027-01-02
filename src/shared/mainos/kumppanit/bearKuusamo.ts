// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosLinkki, MainosTiedot } from '../Mainos';
import { HUBIN_ALKU, LUE_JUTTU, type Kieli, type Kielilla } from '../sanat';

const KIELIVERSIOT: readonly Kieli[] = ['fi', 'de', 'fr', 'es', 'it', 'nl'];
export const bearLinkki = (sid: string, lang: Kieli): string => `https://go.laplandvibes.com/go/bearkuusamo?sid=${encodeURIComponent(sid)}${KIELIVERSIOT.includes(lang) ? `&dest=${encodeURIComponent(`https://bearkuusamo.com/${lang}/`)}` : ''}`;
export const bearJuttu = (lang: Kieli): MainosLinkki => ({ teksti: LUE_JUTTU[lang], href: `https://laplandvibes.com/${HUBIN_ALKU[lang]}blog/bear-kuusamo/`, juttu: true });

interface Teksti { otsikko: string; lause: string; kokemus: readonly [string, string]; kojut: string; retket: readonly [string, string]; nappi: string; alt: string }
const TEKSTI: Kielilla<Teksti> = {
  fi: { otsikko: 'Yö karhukojulla, aivan Lapin rajalla', lause: 'Katsele villejä ruskeakarhuja, ahmoja ja merikotkia kuvauskojusta.', kokemus: ['Kokemus', 'Yli 20 vuotta'], kojut: 'Kuvauskojuja', retket: ['Retket', 'Ilta ja yö'], nappi: 'Varaa yökatselusi', alt: 'Emokarhu ja kaksi pentua kesäyön vastavalossa' },
  en: { otsikko: 'A night in a bear hide, on the edge of Lapland', lause: 'Watch wild brown bears, wolverine and sea eagles from a photography hide.', kokemus: ['Experience', 'Over 20 yrs'], kojut: 'Photo hides', retket: ['Tours', 'Eve and night'], nappi: 'Book your bear watching', alt: 'A mother brown bear and two cubs in the backlight of a summer night' },
  sv: { otsikko: 'En natt i ett björngömsle, vid Lapplands gräns', lause: 'Se vilda brunbjörnar, järv och havsörnar från ett fotogömsle.', kokemus: ['Erfarenhet', 'Över 20 år'], kojut: 'Fotogömslen', retket: ['Turer', 'Kväll och natt'], nappi: 'Boka din björnskådning', alt: 'En björnhona med två ungar i motljus en sommarnatt' },
  de: { otsikko: 'Eine Nacht in der Bärenbeobachtungshütte, am Rand Lapplands', lause: 'Beobachten Sie wilde Braunbären, Vielfraße und Seeadler aus einem Fotoversteck.', kokemus: ['Erfahrung', 'Über 20 Jahre'], kojut: 'Fotoverstecke', retket: ['Touren', 'Abend, Nacht'], nappi: 'Bärenbeobachtung buchen', alt: 'Eine Bärenmutter mit zwei Jungen im Gegenlicht einer Sommernacht' },
  nl: { otsikko: 'Een nacht in een berenkijkhut, aan de rand van Lapland', lause: 'Bekijk wilde bruine beren, veelvraten en zeearenden vanuit een fotohut.', kokemus: ['Ervaring', 'Ruim 20 jaar'], kojut: 'Fotohutten', retket: ['Tochten', 'Avond, nacht'], nappi: 'Boek uw berenobservatie', alt: 'Een berenmoeder met twee jongen in tegenlicht op een zomernacht' },
  fr: { otsikko: 'Une nuit dans un affût à ours, en lisière de Laponie', lause: 'Observez des ours bruns sauvages, des gloutons et des pygargues depuis un affût photo.', kokemus: ['Expérience', 'Plus de 20 ans'], kojut: 'Affûts photo', retket: ['Sorties', 'Soir et nuit'], nappi: 'Réserver l’observation', alt: 'Une ourse brune et deux oursons à contre-jour par une nuit d’été' },
  it: { otsikko: 'Una notte in un capanno degli orsi, ai margini della Lapponia', lause: 'Osservi orsi bruni selvatici, ghiottoni e aquile di mare da un capanno fotografico.', kokemus: ['Esperienza', 'Oltre 20 anni'], kojut: 'Capanni foto', retket: ['Uscite', 'Sera e notte'], nappi: 'Prenota l’osservazione', alt: 'Un’orsa bruna con due cuccioli in controluce in una notte d’estate' },
  es: { otsikko: 'Una noche en un puesto de observación de osos, al borde de Laponia', lause: 'Observe osos pardos salvajes, glotones y pigargos desde un puesto para fotógrafos.', kokemus: ['Experiencia', 'Más de 20 años'], kojut: 'Puestos foto', retket: ['Salidas', 'Tarde y noche'], nappi: 'Reservar la observación', alt: 'Una osa parda con dos crías a contraluz en una noche de verano' },
  'pt-BR': { otsikko: 'Uma noite em um esconderijo de observação de ursos, na borda da Lapônia', lause: 'Observe ursos-pardos selvagens, carcajus e águias-rabalvas de um esconderijo fotográfico.', kokemus: ['Experiência', '+ de 20 anos'], kojut: 'Esconderijos', retket: ['Passeios', 'Tarde e noite'], nappi: 'Reserve a observação', alt: 'Uma ursa-parda com dois filhotes em contraluz numa noite de verão' },
  ja: { otsikko: 'ラップランドとの境で過ごす、クマの観察小屋での一夜', lause: '撮影用の観察小屋から野生のヒグマ、クズリ、オジロワシを観察できます。', kokemus: ['実績', '20年以上'], kojut: '観察小屋', retket: ['ツアー', '夕方と夜'], nappi: 'クマ観察を予約する', alt: '夏の夜の逆光の中の母グマと二頭の子グマ' },
  ko: { otsikko: '라플란드 가장자리, 곰 관찰용 은신처에서 보내는 하룻밤', lause: '촬영용 은신처에서 야생 불곰, 울버린, 흰꼬리수리를 관찰하세요.', kokemus: ['경력', '20년 이상'], kojut: '촬영 은신처', retket: ['투어', '저녁과 밤'], nappi: '곰 관찰 예약하기', alt: '여름밤 역광 속의 어미 불곰과 새끼 두 마리' },
  'zh-CN': { otsikko: '在拉普兰边缘的观熊隐蔽屋过一夜', lause: '从摄影隐蔽屋观察野生棕熊、貂熊和白尾海雕。', kokemus: ['经验', '超过20年'], kojut: '摄影隐蔽屋', retket: ['行程', '傍晚和夜间'], nappi: '预订观熊之夜', alt: '夏夜逆光中的母熊和两只幼崽' },
};

export function bearKuusamo(sid: string, lang: Kieli, { juttu = bearJuttu(lang), kuvaLinkkina = false }: { juttu?: MainosLinkki; kuvaLinkkina?: boolean } = {}): MainosTiedot {
  const t = TEKSTI[lang];
  return {
    nimi: 'Bear Kuusamo', premium: true, kuvaLinkkina,
    kuva: { src: '/images/activities/bear-kuusamo/bear-hero-768.webp', srcSet: '/images/activities/bear-kuusamo/bear-hero-768.webp 768w, /images/activities/bear-kuusamo/bear-hero-1280.webp 1280w, /images/activities/bear-kuusamo/bear-hero.webp 1600w', w: 1600, h: 1068, alt: t.alt, kohta: '50% 100%' },
    otsikko: t.otsikko, lause: t.lause,
    tiedot: [t.kokemus, [t.kojut, '7'], t.retket],
    nappi: { teksti: t.nappi, href: bearLinkki(sid, lang), avain: 'bearkuusamo', sid },
    logot: [{ src: '/images/partners/bearkuusamo.png', nimi: 'Bear Kuusamo', w: 520, h: 229, k: 66, reuna: [45, 55, 60, 43] }],
    pienetLinkit: [juttu],
  };
}
