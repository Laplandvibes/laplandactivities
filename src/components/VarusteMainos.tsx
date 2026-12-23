import type { SoTuote } from '../shared/ads/KampanjaKortti';
import { hintaTuore, lukupaiva } from '../shared/ads/ProductRail';
import './varustemainos.css';

const REL = 'sponsored nofollow noopener';
const KERRASTOT = 'https://scandinavianoutdoor.fi/vaatteet/alus-ja-valiasut/merinovilla-alusasut/';
const linkki = (sid: string, kohde: string): string => `https://go.laplandvibes.com/go/scandinavianoutdoor?${new URLSearchParams({ sid, dest: kohde })}`;
const hinta = (n: number): string => new Intl.NumberFormat('fi', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 === 0 ? 0 : 2 }).format(n);

/**
 * Scandinavian Outdoorin mainos verkoston leveän mainoksen rakenteella (Shared/mainokset-kuvina-20261223, tyo/uusi/perhe3.html):
 * kuva on kokonainen ja omassa ruudussaan, ei irti leikattu hahmo liukuvärin päällä (Vesa 23.12.2026). Mainos täyttää sivun palstan.
 * Kuva on tuotteen oma valokuva kaupan syötteestä. Ohjelma on Suomen kaupan, joten mainos näkyy vain suomeksi.
 */
export default function VarusteMainos({ sid, fetchedAt, items, onCtaClick }: {
  sid: string; fetchedAt: string; items: readonly SoTuote[]; onCtaClick?: (kumppani: string, sid: string, href: string) => void;
}) {
  const tuore = hintaTuore(fetchedAt);
  const kaikki = `${sid}_all`;
  const kaikkiHref = linkki(kaikki, KERRASTOT);
  return (
    <aside className="vm" aria-labelledby="vm-otsikko">
      <div className="vm-kuva">
        <img
          src="/images/ads/so-devold-kerrasto.webp" srcSet="/images/ads/so-devold-kerrasto-768.webp 768w, /images/ads/so-devold-kerrasto.webp 1280w"
          sizes="(max-width: 1023px) 100vw, 700px" width={1280} height={768} alt="Musta merinovillainen kerrasto ja vihreä pipo naisen päällä" loading="lazy" decoding="async"
        />
        <span className="vm-merkki">Mainos Scandinavian Outdoor</span>
      </div>
      <div className="vm-sisus">
        <h2 id="vm-otsikko">Haalarin saat lainaksi. <span>Kerraston tuot&nbsp;itse.</span></h2>
        <p>Huskyajelulla istut paikallasi pakkasessa, joten lämpö on kiinni siitä, mitä puet alle.</p>
        <ul>
          {items.slice(0, 3).map((t) => {
            const tSid = `${sid}_${t.sku}`;
            const href = linkki(tSid, t.url);
            return (
              <li key={t.sku}>
                <a href={href} target="_blank" rel={REL} onClick={() => onCtaClick?.('scandinavianoutdoor', tSid, href)}>
                  <img src={t.image} alt="" loading="lazy" decoding="async" />
                  <span>{t.title}</span>
                  {tuore && <b>{hinta(t.price)}</b>}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="vm-teko">
          <a className="ev-nappi ev-nappi--teko" href={kaikkiHref} target="_blank" rel={REL} onClick={() => onCtaClick?.('scandinavianoutdoor', kaikki, kaikkiHref)}>Katso kerrastot</a>
          <img src="/images/partners/scandinavianoutdoor.png" alt="Scandinavian Outdoor" loading="lazy" decoding="async" />
        </div>
        <p className="vm-pieni">{tuore ? `Hinnat kaupan sivuilta ${lukupaiva(fetchedAt, 'fi')}. ` : ''}Saamme palkkion ostosta.</p>
      </div>
    </aside>
  );
}
