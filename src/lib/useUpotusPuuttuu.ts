import { useEffect, useState, type RefObject } from 'react';

/** Markkinointilupa (src/shared/evasteet/lupa.ts). Kävijä voi antaa sen myös erikseen asetusten kytkimestä. */
const lupa = (): boolean => window.lvLupa?.salli('marketing') ?? false;

/**
 * Näytetäänkö GetYourGuide-upotuksen tilalla oma sisältö? Upotus latautuu vasta, kun lukija on sallinut markkinoinnin evästeet,
 * joten ilman lupaa oma sisältö on heti paikallaan eikä kohta ole hetkeäkään tyhjä (SAANNOT.md kohta 47). Luvan
 * jälkeen upotusta odotetaan: jos mainosesto pysäyttää sen, oma sisältö tulee 2,5 sekunnin päästä ja väistyy, jos upotus ehtii.
 */
export function useUpotusPuuttuu(ref: RefObject<HTMLElement | null>, avain: string): boolean {
  // Alkaa aina varapolulla: tyhjaa widget-laatikkoa ei nakya hetkeakaan (SAANNOT 47). Jos iframe on jo
  // piirtynyt, alla oleva efekti vaihtaa widgettiin heti; muuten oma sisalto on paikallaan.
  const [puuttuu, setPuuttuu] = useState(() => true);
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
    const onIframe = () => !!ref.current?.querySelector('iframe');
    setPuuttuu(!onIframe());
    if (lupa() && !onIframe()) katso(1000);
    // Lupa annettu tällä sivulla: oma sisältö pysyy, kunnes upotus on piirtynyt.
    const lupaTuli = () => { if (!lupa()) return; clearTimeout(ajastin); odotettu = 0; katso(1000); };
    window.addEventListener('lv-consent-change', lupaTuli);
    return () => { clearTimeout(ajastin); window.removeEventListener('lv-consent-change', lupaTuli); };
  }, [ref, avain]);
  return puuttuu;
}
