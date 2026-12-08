import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ListChecks, ArrowRight } from 'lucide-react';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { withReferral } from '../lib/referral';
import { lukupaivaKielella, luottamusTieto } from '../data/luottamus';
import { hintaRivi } from '../data/hintaRivi';

/**
 * [LV-FUNNEL] Paikallinen Umami-apuri (ei jaettua importtia). Ei saa koskaan rikkoa korttia.
 * Standardi: muistin _jobs/06-mittaus.md.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

/**
 * Luku ja sitä seuraava sana samalle riville (sitova väli): "140 cm", "950 €", "€ 336,92", "4–5 tuntia".
 * Mitattu 5.12.2026: puhelimella "140 / cm" katkesi kahdelle riville.
 */
function sido(teksti: string): string {
  return teksti.replace(/(\d) (?=[^\s\d])/g, '$1\u00A0').replace(/€ (?=\d)/g, '€\u00A0');
}

/**
 * Pitkä arvo virkkeittäin omille riveilleen: selaimen tasaus (text-wrap: balance) toimii enintään kuuden rivin
 * tekstiin, ja kolmen virkkeen ikärajarivi on puhelimella pidempi, jolloin viimeiselle riville jäi yksi sana
 * (mitattu 5.12.2026: 7 kohtaa fi/es/fr). Lyhyt arvo pysyy yhtenä kappaleena.
 */
function virkkeet(arvo: string): string[] {
  if (arvo.length < 110) return [arvo];
  // Ei takaperin katsovaa lauseketta: vanhat Safarit (< 16.4) kaatavat koko paketin jäsennysvirheeseen.
  // Virke vaihtuu, kun pistettä edeltää muu kuin numero (ei "€336.92", "4.1.2027", "4. Januar") ja seuraa iso kirjain.
  return arvo
    .replace(/([^\d\s]\.)\s+(?=\p{Lu})/gu, '$1\u0000')
    .replace(/(。)(?=[^\s)）])/g, '$1\u0000')
    .split('\u0000')
    .map((v) => v.trim())
    .filter(Boolean);
}

/**
 * [LV-LUOTTAMUS] 5.12.2026: tarkistetun kortin faktapaneeli. Korvaa kortin kaksi korostussirua
 * (samalla korkeudella suljettuna), joten sisarkorttien napit pysyvät samalla rivillä.
 * Avattuna: järjestäjä, hinta (vain ≤ 7 pv lukupäivästä), kesto, ikäraja, ryhmäkoko,
 * "ei sovi" -lista ja lähde + lukupäivä. Puuttuva tieto = "ei kerrottu".
 * Data: src/data/luottamus.ts (kieletön) + copy.<kieli>.ts trust.facts (teksti).
 * Palauttaa null kortille, jolla ei ole tarkistettuja tietoja.
 */
export default function TrustFacts({ activityId, avoinna = false, menetelmaLinkki = true }: {
  activityId: string;
  /** Menetelmäsivun esimerkki: paneeli auki valmiiksi. */
  avoinna?: boolean;
  /** Menetelmäsivulla linkki osoittaisi sivuun itseensä. */
  menetelmaLinkki?: boolean;
}) {
  const lang = useLang();
  const to = useLocalePath();
  const t = COPY[lang].trust;
  const tieto = luottamusTieto(activityId);
  const f = t.facts[activityId];
  const opened = useRef(false);
  if (!tieto || !f) return null;

  // [LV-HINNAT] 8.12.2026: hinta viikkoajon luvuista (src/data/hinnat.ts), vain ≤ 7 pv lukupäivästä.
  const hinta = hintaRivi(activityId, lang, t.prices);
  const pvm = lukupaivaKielella(tieto.luettu, lang);
  const [ennen, jalkeen = ''] = t.source.split('{host}');
  const rows: { label: string; value: string | null; alarivi?: string }[] = [
    { label: t.operator, value: tieto.jarjestaja },
    { label: t.price, value: hinta ? hinta.teksti : t.priceAged, alarivi: hinta ? t.priceRead.replace('{date}', hinta.luettu) : undefined },
    { label: t.duration, value: f.duration },
    { label: t.age, value: f.age },
    { label: t.group, value: f.group },
  ];

  return (
    <details
      open={avoinna || undefined}
      className="lv-faktat group/faktat mb-4 rounded-xl border border-white/15 bg-white/[0.03] open:bg-white/[0.05]"
      onToggle={(e) => {
        if (!(e.currentTarget as HTMLDetailsElement).open || opened.current) return;
        opened.current = true;
        track('facts_open', { activity: activityId, lang });
      }}
    >
      <summary className="lv-tap flex items-center justify-between gap-3 min-h-11 px-3 py-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-xl">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-snow text-balance">
          <ListChecks className="w-4 h-4 shrink-0 text-vibe-pink" aria-hidden="true" />
          {t.toggle}
        </span>
        <ChevronDown className="w-4 h-4 shrink-0 text-snow/70 transition-transform duration-200 group-open/faktat:rotate-180" aria-hidden="true" />
      </summary>

      <div className="px-3 pb-4 pt-1 text-left">
        <dl className="divide-y divide-white/10">
          {rows.map((r) => (
            <div key={r.label} className="py-2">
              <dt className="text-[13px] font-semibold text-snow/70">{r.label}</dt>
              <dd className={`text-base leading-snug text-balance ${r.value ? 'text-snow' : 'text-snow/75 italic'}`}>
                {r.value ? virkkeet(r.value).map((v) => <span key={v} className="block">{sido(v)}</span>) : t.notStated}
                {r.alarivi && <span className="block mt-0.5 text-[15px] text-snow/70">{sido(r.alarivi)}</span>}
              </dd>
            </div>
          ))}
        </dl>

        {f.notFor.length > 0 && (
          <div className="mt-3">
            <p className="text-[13px] font-semibold text-snow/70">{t.notFor}</p>
            <ul className="mt-1 space-y-1.5 list-disc pl-5 marker:text-snow/50">
              {f.notFor.map((n) => (
                <li key={n} className="text-base leading-snug text-snow text-balance">{sido(n)}</li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-4 text-base leading-snug text-snow/80 text-balance">
          {ennen.replace('{date}', pvm)}
          <a
            href={withReferral(tieto.lahde, 'laplandactivities_lahde')}
            target="_blank"
            rel="noopener"
            className="text-vibe-pink underline underline-offset-2 hover:no-underline"
            data-umami-event="facts_source"
            data-umami-event-activity={activityId}
          >
            {tieto.lahdeNimi}
          </a>
          {jalkeen.replace('{date}', pvm)}
        </p>
        <p className="mt-2 text-base leading-snug text-snow/80 text-balance">{sido(t.bookingNote)}</p>
        {menetelmaLinkki && <Link
          to={to('/how-we-compare')}
          className="lv-tap mt-3 inline-flex items-center gap-1.5 min-h-11 text-base font-semibold text-vibe-pink hover:underline"
          data-umami-event="facts_method"
          data-umami-event-activity={activityId}
        >
          {t.methodLink} <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>}
      </div>
    </details>
  );
}
