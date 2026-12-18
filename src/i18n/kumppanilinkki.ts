import type { Lang } from './useLang';

/**
 * Pieni sana varausnapin alla. Vesa 18.12.2026 (SAANNOT.md kohta 63): kumppanilinkeistä kertova lause on sivun alhaalla alatunnisteessa,
 * ei irrallaan kesken sivua. Sanat ovat samoja kuin sivuston entisissä selosteissa.
 */
export const KUMPPANILINKKI: Record<Lang, string> = {
  en: 'Affiliate link', fi: 'Kumppanilinkki', de: 'Affiliate-Link', ja: 'アフィリエイトリンク', es: 'Enlace de afiliación', 'pt-BR': 'Link de afiliado',
  'zh-CN': '联盟链接', ko: '제휴 링크', fr: 'Lien d’affiliation', it: 'Link di affiliazione', nl: 'Affiliatelink', sv: 'Affiliatelänk',
};
