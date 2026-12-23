import type { CSSProperties, FormEvent, ReactNode } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import "./kirje.css";
import merkki from "./merkki/laplandvibes-vaalealle.svg";

/** Hubin rivi lomakkeen alla (newsletter.json, privacyNote) sanasta sanaan. */
// eslint-disable-next-line react-refresh/only-export-components
export const KIRJEEN_ALARIVI: Record<string, string> = {
  "en": "No spam. Unsubscribe anytime.",
  "fi": "Ei roskapostia. Voit perua tilauksen milloin vain.",
  "de": "Kein Spam. Jederzeit abbestellbar.",
  "ja": "スパムなし。いつでも配信停止できます。",
  "es": "Sin spam. Dese de baja cuando quiera.",
  "pt-BR": "Sem spam. Cancele quando quiser.",
  "zh-CN": "绝无垃圾邮件，随时可退订。",
  "ko": "스팸 없음. 언제든 구독 해지 가능.",
  "fr": "Pas de spam. Désabonnement à tout moment.",
  "it": "Niente spam. Può disiscriversi quando vuole.",
  "nl": "Geen spam. U kunt zich altijd weer uitschrijven.",
  "sv": "Ingen spam. Avsluta prenumerationen när du vill.",
};

/**
 * Uutiskirjekortti samalla rakenteella kuin laplandvibes.comin etusivulla (components/Newsletter.tsx, `kortti`). Sama tiedosto kaikilla
 * uuden ilmeen sivustoilla: vain tekstit, lahja ja lähetys tulevat sivustolta. Vertailu: lv-ops scripts/check_uusi_ilme_osat.mjs.
 */
export default function KirjeKortti(p: {
  otsikko: string; johdanto: ReactNode; perustaja: ReactNode;
  /** Kiitosnäkymä lomakkeen tilalle, kun tilaus on tehty. */
  valmis?: ReactNode;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void; onEstetty: (e: FormEvent<HTMLFormElement>) => void; onAloitus: () => void;
  ansa?: ReactNode;
  sahkoposti: string; onSahkoposti: (v: string) => void; kentanNimi: string; esimerkki: string; kielihuomautus?: string;
  suostumus: boolean; onSuostumus: (v: boolean) => void; suostumusTeksti: string; tietosuoja: { href: string; teksti: string };
  nappi: string; odotus: string; lahettaa: boolean; alarivi: string; virhe?: string;
}) {
  // Yhdelle riville: koko palstan leveydestä otsikon merkkimäärän mukaan (Schibsted Grotesk 740, noin 0,53 em merkki, CJK 1 em).
  const leveys = [...p.otsikko].reduce((s, m) => s + (/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(m) ? 1.02 : 0.545), 0);
  return (
    <div className="ev-sisus">
      <div className="ev-paneeli ev-kirje-jako">
        <div className="ev-kirje-vasen" style={{ "--kirje-koko": `${(98 / leveys).toFixed(2)}cqi` } as CSSProperties}>
          <div className="ev-kirje-otsikko">
            <img src={merkki} alt="" width={1179} height={147} className="ev-sanamerkki" />
            <h2 className="ev-h2" id="ev-kirje-otsikko">{p.otsikko}</h2>
          </div>
          <p>{p.johdanto}</p>
          <div className="ev-perustaja">{p.perustaja}</div>
        </div>
        {p.valmis ? (
          <div className="ev-kirje-oikea ev-kirje-valmis" role="status">{p.valmis}</div>
        ) : (
          <form onSubmit={p.onSubmit} onInvalidCapture={p.onEstetty} className="ev-kirje-oikea">
            {p.ansa}
            <div className="ev-kentta">
              <label htmlFor="nl-inline-email">{p.kentanNimi}</label>
              {p.kielihuomautus && <p id="nl-inline-email-lang" className="ev-kirje-kieli">{p.kielihuomautus}</p>}
              <input
                id="nl-inline-email" type="email" autoComplete="email" required value={p.sahkoposti} placeholder={p.esimerkki}
                aria-describedby={p.kielihuomautus ? "nl-inline-email-lang" : undefined} disabled={p.lahettaa}
                onFocus={p.onAloitus} onChange={(e) => p.onSahkoposti(e.target.value)}
              />
            </div>
            <label className="ev-suostumus">
              <input type="checkbox" required checked={p.suostumus} onFocus={p.onAloitus} onChange={(e) => p.onSuostumus(e.target.checked)} />
              <span>{p.suostumusTeksti}{" "}<a href={p.tietosuoja.href} target="_blank" rel="noopener">{p.tietosuoja.teksti}</a></span>
            </label>
            <button type="submit" disabled={p.lahettaa} className="ev-nappi ev-nappi--teko">
              {p.lahettaa && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              {p.lahettaa ? p.odotus : p.nappi}
            </button>
            <p>{p.alarivi}</p>
            {p.virhe && <p role="alert" className="ev-virhe"><AlertCircle aria-hidden="true" />{p.virhe}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
