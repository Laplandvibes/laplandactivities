import { KAUPPA_RETKET } from '../data/kauppa';
import { useHtmlLang, useLang, useLocalePath } from '../i18n/useLang';
import { gygAvailable } from '../shared/gyg/picks';
import { alinHinta } from '../lib/useKauppa';
import { kauppaCopy } from '../locales/kauppa';
import Mainos from '../shared/mainos/Mainos';
import { tuisku } from '../shared/mainos/kumppanit/tuisku';
import { euroa } from '../shared/tanaan/muotoilut';

/** Kokeen vertailuversio (11.1.2027 alkaen): ?hahmo=0 näyttää saman mainoksen tavallisella kuvalla. */
const ilmanHahmoa = (): boolean => typeof window !== 'undefined' && ['0', 'false'].includes(new URLSearchParams(window.location.search).get('hahmo') ?? '');
const VERTAILUKUVA = { src: '/images/heroes/slider-10-husky-team-768.webp', srcSet: '/images/heroes/slider-10-husky-team-768.webp 768w, /images/heroes/slider-10-husky-team-1280.webp 1280w', w: 1280, h: 853, alt: '' };

/**
 * Eläinsafarien sivu, retkilistan jälkeen: Tuisku ja huskyretket omassa retkilistassa. Hahmo on LaplandVibesin tekoälyhahmo, ei suosittele
 * eikä väitä kokeilleensa. Kortti vie omaan listaan, joten se ei ole kumppanin mainos. Määrä, hinta ja paikat luetaan samasta listasta.
 */
export default function TuiskuMainos() {
  const lang = useLang();
  const locale = useHtmlLang();
  const to = useLocalePath();
  const kauppa = kauppaCopy(lang);
  if (!kauppa) return null;
  const retket = KAUPPA_RETKET.filter((r) => r.lajit.includes('husky') && gygAvailable(`-t${r.id}`, lang));
  const hinnat = retket.flatMap((r) => alinHinta(r)?.euroa ?? []);
  const ilman = ilmanHahmoa();
  const tiedot = tuisku({
    lang, lause: kauppa.tuisku.teksti, huomautus: kauppa.tuisku.huom, nappi: { teksti: kauppa.tuisku.nappi, href: `${to('/tours')}/?kind=husky` },
    retkia: retket.length, hinta: hinnat.length > 0 ? euroa(Math.min(...hinnat), locale) : undefined, paikkoja: new Set(retket.map((r) => r.paikat[0])).size,
  });
  return (
    <div data-hahmo-ad="tuisku" data-ad-variant={ilman ? 'control-no-character' : 'character-tuisku'}>
      <Mainos koko="levea" lang={lang} {...tiedot} kuva={ilman ? VERTAILUKUVA : tiedot.kuva} />
    </div>
  );
}
