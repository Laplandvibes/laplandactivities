import { useEffect, useState, type RefObject } from 'react';

const lupa = (): boolean => {
  try { return localStorage.getItem('laplandactivities_cookie_consent') === 'accepted'; } catch { return false; }
};

/**
 * Näytetäänkö GetYourGuide-upotuksen tilalla oma sisältö? Upotus latautuu vasta, kun lukija on hyväksynyt evästeet (index.html
 * lvLoadGyg), joten ilman lupaa oma sisältö on heti paikallaan eikä kohta ole hetkeäkään tyhjä (SAANNOT.md kohta 47). Luvan
 * jälkeen upotusta odotetaan: jos mainosesto pysäyttää sen, oma sisältö tulee 2,5 sekunnin päästä ja väistyy, jos upotus ehtii.
 */
export function useUpotusPuuttuu(ref: RefObject<HTMLElement | null>, avain: string): boolean {
  const [puuttuu, setPuuttuu] = useState(() => !lupa());
  useEffect(() => {
    let ajastin: ReturnType<typeof setTimeout> | undefined;
    let odotettu = 0;
    const katso = (viive: number) => {
      ajastin = setTimeout(() => {
        odotettu += viive;
        if (ref.current?.querySelector('iframe')) { setPuuttuu(false); return; }
        setPuuttuu(true);
        if (odotettu < 12000) katso(1000);
      }, viive);
    };
    setPuuttuu(!lupa());
    if (lupa()) katso(2500);
    // Lupa annettu tällä sivulla: oma sisältö pysyy, kunnes upotus on piirtynyt.
    const lupaTuli = () => { if (!lupa()) return; clearTimeout(ajastin); odotettu = 0; katso(1000); };
    window.addEventListener('lv-consent-change', lupaTuli);
    return () => { clearTimeout(ajastin); window.removeEventListener('lv-consent-change', lupaTuli); };
  }, [ref, avain]);
  return puuttuu;
}
