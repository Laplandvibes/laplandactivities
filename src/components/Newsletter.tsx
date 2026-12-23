import { useLang } from '../i18n/useLang';
import { trackNewsletterSignup } from '../lib/analytics';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';
import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';

/** Uutiskirje sivun lopussa: verkoston yhteinen kortti, sama kuin laplandvibes.comissa. Lähdetunnus on entinen, joten tilausluvut jatkuvat. */
export default function Newsletter() {
  return (
    <UutiskirjeKortti
      siteId="laplandactivities" source="laplandactivities-inline" lang={useLang()}
      supabaseUrl={SUPABASE_URL} supabaseAnonKey={SUPABASE_ANON_KEY} onSubscribed={trackNewsletterSignup}
    />
  );
}
