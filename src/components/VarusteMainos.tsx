import { lukupaiva, hintaTuore } from '../shared/ads/ProductRail';
import Yhteistyossa from './Yhteistyossa';
import './varustemainos.css';

const REL = 'sponsored nofollow noopener';
const KERRASTOT = 'https://scandinavianoutdoor.fi/vaatteet/alus-ja-valiasut/merinovilla-alusasut/';
const linkki = (sid: string, kohde: string): string => `https://go.laplandvibes.com/go/scandinavianoutdoor?${new URLSearchParams({ sid, dest: kohde })}`;
const euroa = (n: number): string => new Intl.NumberFormat('fi', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 === 0 ? 0 : 2, minimumFractionDigits: n % 1 === 0 ? 0 : 2 }).format(n);

interface Linkki { sku: string; teksti: string; hinta: number; url: string }
interface Vaate { nimi: string; syy: string; kuva: string; w: number; h: number; linkit: readonly Linkki[] }

/**
 * Hinnat ja saatavuus luettu kaupan tuotesivuilta 1.1.2027. Hinta näkyy viikon (shared/ads/ProductRail hintaTuore), sen jälkeen osio
 * on ilman hintoja, kunnes ne luetaan uudelleen.
 */
const LUETTU = '2027-01-01';
const VAATTEET: readonly Vaate[] = [
  {
    nimi: 'Paita ja alushousut', syy: 'Merinovilla lämmittää, vaikka se kostuisi.', kuva: '/images/ads/so-kerrasto-naiset.webp', w: 331, h: 420,
    linkit: [
      { sku: 'hossa_n', teksti: 'Naisten setti', hinta: 119.9, url: 'https://scandinavianoutdoor.fi/halti/vaatteet/alus-ja-valiasut/merinovilla-alusasut/hossa-ii-w-set/' },
      { sku: 'hossa_m', teksti: 'Miesten setti', hinta: 119.9, url: 'https://scandinavianoutdoor.fi/halti/vaatteet/alus-ja-valiasut/merinovilla-alusasut/hossa-ii-set/' },
    ],
  },
  {
    nimi: 'Merinofrotee\u00ADsukat', syy: 'Kaikki yritykset eivät anna villasukkia.', kuva: '/images/ads/so-merinosukat.webp', w: 315, h: 420,
    linkit: [{ sku: 'merinofrotee', teksti: 'Merinofrotee\u00ADsukat', hinta: 8.9, url: 'https://scandinavianoutdoor.fi/greengo/vaatteet/sukat/merinovillasukat/jar-x-merinofrotee/' }],
  },
  {
    nimi: 'Villalapaset', syy: 'Hyvä varapari, jos hanskat kastuvat.', kuva: '/images/ads/so-villalapaset-rajattu.webp', w: 300, h: 300,
    linkit: [{ sku: '7332540711997', teksti: 'Hestran lapaset', hinta: 44.9, url: 'https://scandinavianoutdoor.fi/hestra/vaatteet/kasineet/basic-wool-mitt/' }],
  },
];

/**
 * Scandinavian Outdoorin mainos vastaa ensin lukijan kysymykseen: mitä safarihaalarin alle puetaan (Vesa 1.1.2027 entisestä: "ei tämä
 * kerro mitään, se ei anna turistille mitään"). Heron malli Shared/aktiviteettikauppa-20261225/malli-majoitus-auto-20270101.
 * Mitä retkeltä saa ja mitä tuodaan itse on luettu 1.1.2027 kuuden yrityksen omilta sivuilta (kuitit Shared/aktiviteettikauppa-20261225/
 * lahteet-d/LUE.md): kaikki antavat haalarin, kelkkaretkille kypärän, ja kaikilla oma kerrasto puetaan alle. Villasukissa ja
 * käsineissä on eroja. Ohjelma on Suomen kaupan, joten mainos näkyy vain suomeksi ja talviretkien yhteydessä (pages/Home.tsx).
 */
export default function VarusteMainos({ sid, onCtaClick, tiivis = false, otsikko, lisaksi }: { sid: string; /** Sivun oma otsikko, kun sivu kertoo itse, mitä haalarin alle puetaan. Silloin vastausta ei toisteta. */ otsikko?: string; /** Muut mukaan otettavat tavarat, joita ei myydä tässä. */ lisaksi?: readonly string[]; /** Kapeassa palstassa vaatteet ovat riveinä myös tietokoneella. */ tiivis?: boolean; onCtaClick?: (kumppani: string, sid: string, href: string) => void }) {
  const tuore = hintaTuore(LUETTU);
  const kaikki = `${sid}_all`;
  const kaikkiHref = linkki(kaikki, KERRASTOT);
  const klikki = (s: string, href: string) => () => onCtaClick?.('scandinavianoutdoor', s, href);
  return (
    <aside className={tiivis ? 'vm vm--tiivis' : 'vm'} aria-labelledby="vm-otsikko">
      <h2 id="vm-otsikko">{otsikko ?? 'Mitä haalarin alle puetaan?'}</h2>
      {!otsikko && <p className="vm-vastaus">Haalarin saat retkeltä lainaksi, yleensä myös kengät. Nämä kolme tuot itse, jotta reessä istuessa ei tule kylmä. Kovalla pakkasella lisää väliin fleece tai villapaita.</p>}
      <ol>
        {VAATTEET.map((v) => (
          <li key={v.nimi}>
            <img src={v.kuva} alt="" width={v.w} height={v.h} loading="lazy" decoding="async" />
            <div>
              <h3><span>{v.nimi}</span></h3>
              <p>{v.syy}</p>
              <p className="vm-linkit">
                {v.linkit.map((l) => {
                  const s = `${sid}_${l.sku}`;
                  const href = linkki(s, l.url);
                  return <a key={l.sku} href={href} target="_blank" rel={REL} onClick={klikki(s, href)}><span>{l.teksti}</span>{tuore && <b>{euroa(l.hinta)}</b>}</a>;
                })}
              </p>
            </div>
          </li>
        ))}
      </ol>
      {lisaksi && <ul className="vm-lisaksi">{lisaksi.map((x) => <li key={x}>{x}</li>)}</ul>}
      {tuore && !otsikko && <p className="vm-summa">Merinosetti ja sukat maksavat yhteensä <b>{euroa(VAATTEET[0].linkit[0].hinta + VAATTEET[1].linkit[0].hinta)}</b></p>}
      <a className="lvy-nappi vm-nappi" href={kaikkiHref} target="_blank" rel={REL} onClick={klikki(kaikki, kaikkiHref)}>Katso talven kerrastot</a>
      <Yhteistyossa kumppanit={['scandinavianoutdoor']} />
      <p className="vm-pieni">{tuore ? `Hinnat on luettu kaupan sivuilta ${lukupaiva(LUETTU, 'fi')}. ` : ''}{'Toimitus kestää Suomessa 2\u2060–\u20604\u00A0arkipäivää ja Pohjois-Suomeen noin viisi.'}</p>
    </aside>
  );
}
