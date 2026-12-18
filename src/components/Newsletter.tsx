import { useLang, useLocalePath } from '../i18n/useLang';
import { trackNewsletterSignup } from '../lib/analytics';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';
import SharedNewsletterInline from '../shared/NewsletterInline';
import { POPUP_COPY } from './newsletterPopupSite';

/**
 * Uutiskirje sivun lopussa: verkoston yhteinen kortti. Lähdetunniste on sama kuin ennen (laplandactivities-inline), jotta tilausluvut
 * jatkuvat. Otsikko on verkoston "Lappi postiisi" ja teksti sama kuin kirjekutsussa, ilman esittelyä, koska Vesa on kortissa nimellä.
 */
export default function Newsletter() {
  const lang = useLang();
  const to = useLocalePath();
  return (
    <SharedNewsletterInline
      siteId="laplandactivities"
      lang={lang}
      texts={{ sub: POPUP_COPY[lang]?.description?.replace(/^[^.。]*[.。]\s*/, '') }}
      privacyHref={to('/privacy/')}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
      onSubscribed={trackNewsletterSignup}
    />
  );
}
