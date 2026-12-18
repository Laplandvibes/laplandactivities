/**
 * Pehmeä tavuviiva pitkien yhdyssanojen saumaan kapeassa kortissa. Chrome ei tavuta suomea itse, joten "moottorikelkkareitit" katkesi
 * puhelimella keskeltä sanaa ("Moottorikelkkare / itit", mitattu 18.12.2026). Muut kielet tavuttaa selain (hyphens: auto).
 */
const SAUMA = /(moottori|kelkka|revontuli|lumikenkä|jäänmurtaja|kuningas|hiihto|huippu|aktiviteetti)(?=\p{L}{4,})/giu;
export const tavuta = (s: string, lang: string): string => (lang === 'fi' ? s.replace(SAUMA, '$1\u00AD') : s);
