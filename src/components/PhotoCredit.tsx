import { useEffect, useSyncExternalStore } from 'react';
import { ChevronDown } from 'lucide-react';
import { creditFor, PHOTO_CREDITS } from '../data/photoCredits';
import { useLang } from '../i18n/useLang';
import { Erotinrivi } from '../shared/Erotin';

/**
 * Kuvan tekijä ja lisenssi (+ linkit). CC BY / CC BY-SA -lisenssit vaativat tekijän, lisenssin JA lisenssilinkin
 * (CC BY-SA 4.0 §3(a)(1)(C)). Merkintä ei ole kuvan päällä eikä sen alla, vaan aina sivun lopun avattavassa luettelossa.
 * Koko sivuston kuvat ovat Tietoja-sivulla (<PhotoCreditList />).
 */
// "Public domain" on kuvaus, ei lisenssin nimi, joten se sanotaan lukijan kielellä (gate:a11y-nimet 24.10.2026).
// CC-nimet ("CC BY 2.0", "CC0") ovat nimiä ja pysyvät sellaisinaan. Sama sanasto kuin hubin photoCredits.ts.
const PUBLIC_DOMAIN: Record<string, string> = {
  en: 'Public domain', fi: 'Tekijänoikeuksista vapaa', sv: 'Allmän egendom', de: 'Gemeinfrei',
  es: 'Dominio público', fr: 'Domaine public', it: 'Pubblico dominio', nl: 'Publiek domein',
  ja: 'パブリックドメイン', ko: '퍼블릭 도메인', 'zh-CN': '公有领域', 'pt-BR': 'Domínio público',
};
const licenseLabel = (license: string, lang: string) =>
  /^public domain$/i.test(license.trim()) ? (PUBLIC_DOMAIN[lang] ?? license) : license;
// Kuvaluettelon tiedostonimen perään merkitty muutos ("· cropped") lukijan kielellä; tiedostonimi on nimi (translate="no").
const CROPPED: Record<string, string> = {
  en: 'cropped', fi: 'rajattu', sv: 'beskuren', de: 'zugeschnitten', es: 'recortada', fr: 'recadrée',
  it: 'ritagliata', nl: 'bijgesneden', ja: 'トリミング', ko: '일부 자름', 'zh-CN': '已裁剪', 'pt-BR': 'recortada',
};

/**
 * Sivulla näkyvien kuvien tekijät. Hero 18.12.2026 (SAANNOT.md kohta 15): tekijätiedot eivät ole kuvan päällä vaan sivun lopussa
 * yhdessä luettelossa (<PagePhotoCredits />). Jokainen <PhotoCredit src /> ilmoittaa kuvansa tähän, joten luettelo on aina sama kuin
 * sivun kuvat. Oma kuva ei tarvitse merkintää.
 */
const sivunKuvat = new Map<string, number>();
const kuuntelijat = new Set<() => void>();
let luettelo: readonly string[] = [];
let ajastettu = false;
function ilmoita() {
  if (ajastettu) return;
  ajastettu = true;
  queueMicrotask(() => { ajastettu = false; luettelo = [...sivunKuvat.keys()]; kuuntelijat.forEach((f) => f()); });
}
const tilaa = (f: () => void) => { kuuntelijat.add(f); return () => { kuuntelijat.delete(f); }; };

/** Ilmoittaa kuvan sivun lopun luetteloon. Ei piirrä mitään kuvan kohdalle. */
export default function PhotoCredit({ src }: { src?: string }) {
  const c = creditFor(src);
  const avain = c && c.kind !== 'own' ? src!.split('?')[0] : null;
  useEffect(() => {
    if (!avain) return;
    sivunKuvat.set(avain, (sivunKuvat.get(avain) ?? 0) + 1);
    ilmoita();
    return () => {
      const n = (sivunKuvat.get(avain) ?? 1) - 1;
      if (n > 0) sivunKuvat.set(avain, n); else sivunKuvat.delete(avain);
      ilmoita();
    };
  }, [avain]);
  return null;
}

/** Sivun kuvien tekijät yhtenä avattavana luettelona alatunnisteen yläpuolella. Ilman ilmoitettuja kuvia mitään ei piirry. */
export function PagePhotoCredits({ embedded = false }: { embedded?: boolean } = {}) {
  const lang = useLang();
  const kuvat = useSyncExternalStore(tilaa, () => luettelo, () => luettelo);
  if (kuvat.length === 0) return null;
  return (
    <details data-photo-credits className={embedded ? "" : "bg-[#F1F6FC] px-4 sm:px-6 text-[#0F172A]"}>
      <summary className="mx-auto flex min-h-12 max-w-7xl cursor-pointer list-none items-center gap-2 text-[15px] font-semibold text-[#002F6C] [&::-webkit-details-marker]:hidden">
        {LIST_TITLE[lang] ?? LIST_TITLE.en} ({kuvat.length}) <ChevronDown className="h-4 w-4 transition-transform [details[open]_&]:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="mx-auto max-w-7xl gap-8 pb-6 text-[14px] leading-relaxed text-[#334155] sm:columns-2 lg:columns-3">
        {kuvat.map((src) => {
          const c = creditFor(src)!;
          const licence = licenseLabel(c.license, lang);
          const nimi = c.title?.replace(/ · cropped$/, '').replace(/\.(jpe?g|png|webp)$/i, '');
          return (
            <li key={src} className="mb-1.5 break-inside-avoid [overflow-wrap:anywhere]">
              {c.pageUrl ? <a href={c.pageUrl} target="_blank" rel="noopener" className="text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4"><span translate="no">{nimi || c.author}</span></a> : nimi || c.place}
              {nimi && `, ${c.author}`}{', '}
              {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="license noopener" className="whitespace-nowrap text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4">{licence}</a> : licence}
              {croppedLabel(c.title, lang) && `, ${croppedLabel(c.title, lang)}`}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

const LIST_TITLE: Record<string, string> = {
  en: 'Photo credits', fi: 'Kuvat ja lisenssit', de: 'Bildnachweise', sv: 'Bildkällor', ja: '写真クレジット',
  es: 'Créditos fotográficos', 'pt-BR': 'Créditos das fotos', 'zh-CN': '图片来源', ko: '사진 출처',
  fr: 'Crédits photo', it: 'Crediti fotografici', nl: 'Fotoverantwoording',
};
const LIST_LEAD: Record<string, string> = {
  en: "Some of the photos are our own. The photos below are from Wikimedia Commons. The link shows the original photo and its licence.",
  fi: "Osa kuvista on omiamme. Alla olevat kuvat ovat Wikimedia Commonsista. Linkistä näet alkuperäisen kuvan ja lisenssin.",
  de: "Einige Bilder sind unsere eigenen. Die Bilder unten stammen von Wikimedia Commons. Über den Link sehen Sie das Originalbild und die Lizenz.",
  sv: "En del av bilderna är våra egna. Bilderna nedan kommer från Wikimedia Commons. Via länken ser du originalbilden och licensen.",
  ja: "写真の一部は当サイトのものです。以下の写真はWikimedia Commonsのものです。リンクから元の写真とライセンスを確認できます。",
  es: "Algunas fotos son nuestras. Las de abajo son de Wikimedia Commons. En el enlace puede ver la foto original y su licencia.",
  'pt-BR': "Algumas fotos são nossas. As fotos abaixo são do Wikimedia Commons. Pelo link, você vê a foto original e a licença.",
  'zh-CN': "部分照片是我们自己的。下面的照片来自 Wikimedia Commons。通过链接可以查看原图和许可协议。",
  ko: "일부 사진은 저희 사진입니다. 아래 사진은 Wikimedia Commons에서 가져왔습니다. 링크를 누르면 원본 사진과 라이선스를 볼 수 있습니다.",
  fr: "Certaines photos sont les nôtres. Les photos ci-dessous viennent de Wikimedia Commons. Le lien vous montre la photo d’origine et sa licence.",
  it: "Alcune foto sono nostre. Quelle qui sotto vengono da Wikimedia Commons. Dal link può vedere la foto originale e la licenza.",
  nl: "Een deel van de foto’s is van onszelf. De foto’s hieronder komen van Wikimedia Commons. Via de link ziet u de originele foto en de licentie.",
};

/** Commonsin tiedostonimi on nimi (translate="no"); perään merkitty "· cropped" lukijan kielellä. */
function FileTitle({ title = '' }: { title?: string }) {
  const m = title.match(/^(.*) · cropped$/);
  return <span translate="no">{m ? m[1] : title}</span>;
}
/** "· cropped" omaksi kohdakseen Erotinriviin (Vesa 9.11.2026: piste ei saa jäädä irralleen rivinvaihdossa). */
const croppedLabel = (title = '', lang: string) => (/ · cropped$/.test(title) ? (CROPPED[lang] ?? CROPPED.en) : null);

/** Tietoja-sivun kuvaluettelo: kaikki Commons-kuvat tekijöineen ja lisenssilinkkeineen. */
export function PhotoCreditList() {
  const lang = useLang();
  const entries = Object.entries(PHOTO_CREDITS_COMMONS());
  return (
    // Suljettuna: lähes sata riviä teki puhelimella viisi ruutua luetteloa sivun loppuun. Kaikki rivit ovat sivun koodissa.
    <details className="mt-12 rounded-2xl border border-[#9DB4D2] bg-white px-4 sm:px-6">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <h2 className="font-heading text-xl text-[#0F172A]">{LIST_TITLE[lang] ?? LIST_TITLE.en} ({entries.length})</h2>
        <ChevronDown className="h-5 w-5 shrink-0 text-[#002F6C] transition-transform [details[open]_&]:rotate-180" aria-hidden="true" />
      </summary>
      <p className="mb-4 text-base leading-relaxed text-[#0F172A]">{LIST_LEAD[lang] ?? LIST_LEAD.en}</p>
      <ul className="columns-1 gap-6 pb-5 text-[14px] leading-relaxed text-[#334155] sm:columns-2 lg:columns-3">
        {entries.map(([src, c]) => (
          <li key={src} className="break-inside-avoid mb-1">
            <Erotinrivi as="span" osat={[
              <a href={c.pageUrl} target="_blank" rel="noopener" className="text-[#002F6C] hover:underline"><FileTitle title={c.title} /></a>,
              croppedLabel(c.title, lang),
              c.author,
              // "Tekijänoikeuksista vapaa" ei ole lisenssi, joten sillä ei ole osoitetta: tyhjä href avaisi saman sivun uudelleen.
              c.licenseUrl
                ? <a href={c.licenseUrl} target="_blank" rel="license noopener" className="whitespace-nowrap hover:underline">{licenseLabel(c.license, lang)}</a>
                : licenseLabel(c.license, lang),
            ]} />
          </li>
        ))}
      </ul>
    </details>
  );
}

function PHOTO_CREDITS_COMMONS() {
  return Object.fromEntries(Object.entries(PHOTO_CREDITS).filter(([, c]) => c.kind === 'commons')) as Record<string, { pageUrl?: string; title?: string; author: string; license: string; licenseUrl?: string }>;
}
