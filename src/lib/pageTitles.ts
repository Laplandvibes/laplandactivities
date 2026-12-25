/**
 * Localized <title> builders for destination and category pages.
 *
 * [LV-DUP 2026-09-06] "Levi · LaplandActivities" was the title of /destinations/levi
 * in 11 locales — the destination name is a proper noun, so nothing in the title
 * changed with the language. OpenSEO flagged 94 duplicate titles on this site.
 * Categories collided only where two languages share a word (es/pt "Aventura").
 * Shared by scripts/generate-prerender-meta.mjs (served HTML, loaded through
 * Vite SSR) and the React pages (hydrated), so the two never drift.
 */
// No " · LaplandActivities" suffix since 2026-09-22 (Vesa: the domain already shows it).

const DEST_TAIL: Record<string, string> = {
  en: 'activities and tours',
  fi: 'aktiviteetit ja retket',
  sv: 'aktiviteter och turer',
  de: 'Aktivitäten und Touren',
  fr: 'activités et excursions',
  es: 'actividades y excursiones',
  it: 'attività ed escursioni',
  nl: 'activiteiten en tours',
  'pt-BR': 'atividades e passeios',
  ja: 'アクティビティとツアー',
  ko: '액티비티와 투어',
  'zh-CN': '活动与旅行团',
};

const IN_LAPLAND: Record<string, string> = {
  en: 'in Lapland',
  fi: 'Lapissa',
  sv: 'i Lappland',
  de: 'in Lappland',
  fr: 'en Laponie',
  es: 'en Laponia',
  it: 'in Lapponia',
  nl: 'in Lapland',
  'pt-BR': 'na Lapônia',
};

/** Tornion nimessä on jo pilkkuja, joten sillä on oma muoto (SEO-asiantuntija 18.12.2026). */
const TORNIO: Record<string, string> = {
  'pt-BR': 'Atividades e passeios em Tornio, Haparanda e Kemi',
  de: 'Aktivitäten und Touren in Tornio, Haparanda und Kemi',
  en: 'Activities and tours in Tornio, Haparanda & Kemi',
  es: 'Actividades y excursiones en Tornio, Haparanda y Kemi',
  fi: 'Tornion, Haaparannan ja Kemin aktiviteetit ja retket',
  fr: 'Activités et excursions à Tornio, Haparanda et Kemi',
  it: 'Attività ed escursioni a Tornio, Haparanda e Kemi',
  nl: 'Activiteiten en tours in Tornio, Haparanda en Kemi',
  sv: 'Aktiviteter och turer i Torneå, Haparanda och Kemi',
};

/** "Levi, aktiviteetit ja retket". Ei kaksoispistettä otsikossa (Vesa). */
export function destinationTitle(name: string, lang: string): string {
  const tail = DEST_TAIL[lang] ?? DEST_TAIL.en;
  if (lang === 'ja') return `${name}の${tail}`;
  if (lang === 'zh-CN') return `${name}${tail}`;
  if (lang === 'ko') return `${name} ${tail}`;
  if (name.includes(', ') && TORNIO[lang]) return TORNIO[lang];
  return `${name}, ${tail}`;
}

/** Saman kategorian H1 retkihaun mukaan. Näkyvä nimi (category.name) pysyy ennallaan valikossa ja korteissa. */
const CATEGORY_H1: Record<string, Record<string, string>> = {
  'northern-lights': {
    fi: "Revontuliretket",
    en: "Northern Lights Tours",
    sv: "Norrskensturer",
    de: "Polarlicht-Touren",
    es: "Excursiones de auroras boreales",
    fr: "Excursions aurores boréales",
    it: "Tour per l’aurora boreale",
    nl: "Noorderlichttochten",
    'pt-BR': "Passeios para ver a aurora boreal",
    ja: "オーロラツアー",
    ko: "오로라 투어",
    'zh-CN': "极光团",
  },
};
export const categoryH1 = (name: string, lang: string, slug: string): string => CATEGORY_H1[slug]?.[lang] ?? name;

/** Kategoria, joka myy retkiä: hakusana on retki, ei ilmiö (SEO-asiantuntija 25.12.2026). Näkyvä nimi pysyy ennallaan. */
const CATEGORY_TITLE: Record<string, Record<string, string>> = {
  'northern-lights': {
    fi: "Revontuliretket Lapissa",
    en: "Northern Lights Tours in Lapland",
    sv: "Norrskensturer i Lappland",
    de: "Polarlicht-Touren in Lappland",
    es: "Excursiones para ver auroras boreales en Laponia",
    fr: "Excursions aurores boréales en Laponie",
    it: "Tour per l’aurora boreale in Lapponia",
    nl: "Noorderlichttochten in Lapland",
    'pt-BR': "Passeios para ver a aurora boreal na Lapônia",
    ja: "ラップランドのオーロラツアー",
    ko: "라플란드 오로라 투어",
    'zh-CN': "拉普兰极光团",
  },
};

/** "Seikkailu Lapissa" */
export function categoryTitle(name: string, lang: string, slug = ''): string {
  const oma = CATEGORY_TITLE[slug]?.[lang];
  if (oma) return oma;
  if (lang === 'ja') return `ラップランドの${name}`;
  if (lang === 'zh-CN') return `拉普兰${name}`;
  if (lang === 'ko') return `라플란드 ${name}`;
  return `${name} ${IN_LAPLAND[lang] ?? IN_LAPLAND.en}`;
}
