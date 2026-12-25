import { Fragment } from 'react'
import { ExternalLink, ShoppingBag } from 'lucide-react'
import type { Lang } from '../i18n/useLang'

/**
 * Nappi laplandgifts.comin Varusteet Lappiin -kategorian hyllylle (29.11.2026).
 *
 * Sijoitetaan siihen kohtaan, jossa sivu itse puhuu vaatteista tai varusteista, ja
 * teksti kertoo mitä hyllyllä on lukijan tilanteesta käsin (lv_permanent_rules §20).
 * Tekstit natiivikirjoittajilta 12 kielellä; ne eivät lupaa mitään, mitä hyllyllä ei ole.
 *
 * Linkki on verkoston oma sivusto, ei kumppanilinkki: ei Workeria, ei sponsored-merkintää.
 * Klikki mitataan Umamiin attribuutilla (gifts_gear_link + hylly + pinta).
 * giftsin URL-etuliitteet: en ilman, pt-BR = br, ko = kr, zh-CN = cn; polku päättyy kauttaviivaan.
 */
export type GearShelf = 'slopes' | 'layers' | 'cold'
export type GearLabel = 'slopes' | 'layersOverall' | 'layersGloves' | 'cold'

const GIFTS_PREFIX: Record<Lang, string> = {
  en: '', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'br', 'zh-CN': 'cn', ko: 'kr', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
}

const SHELF_OF: Record<GearLabel, GearShelf> = {
  slopes: 'slopes',
  layersOverall: 'layers',
  layersGloves: 'layers',
  cold: 'cold',
}

function giftsGearUrl(lang: Lang, shelf: GearShelf): string {
  const p = GIFTS_PREFIX[lang] ?? ''
  return `https://laplandgifts.com${p ? `/${p}` : ''}/gear/#${shelf}`
}

const LABEL: Record<GearLabel, Record<Lang, string>> = {
  slopes: {
    en: 'Goggles, helmets and ski wear',
    fi: 'Laskettelulasit, kypärät ja lasketteluvaatteet',
    de: 'Skibrillen, Helme und Skikleidung',
    ja: 'ゴーグル、ヘルメット、スキーウェア',
    es: 'Gafas de esquí, cascos y ropa de esquí',
    'pt-BR': 'Óculos de esqui, capacetes e roupa de esqui',
    'zh-CN': '雪镜、头盔、滑雪服',
    ko: '고글, 헬멧, 스키복',
    fr: 'Masques, casques et vêtements de ski',
    it: 'Maschere, caschi e abbigliamento da sci',
    nl: 'Skibrillen, helmen en skikleding',
    sv: 'Skidglasögon, hjälmar och skidkläder',
  },
  layersOverall: {
    en: 'Base layers for under the overall',
    fi: 'Kerrastot haalarin alle',
    de: 'Thermounterwäsche für unter den Overall',
    ja: '防寒つなぎの下のベースレイヤー',
    es: 'Capas base para debajo del mono',
    'pt-BR': 'Segunda pele para usar sob o macacão',
    'zh-CN': '连体服里面穿的内层衣',
    ko: '방한복 안에 입는 베이스 레이어',
    fr: 'Sous-vêtements thermiques sous la combinaison',
    it: 'Strati base da mettere sotto la tuta',
    nl: 'Onderkleding onder het thermopak',
    sv: 'Underställ under overallen',
  },
  layersGloves: {
    en: 'Base layers and thin merino gloves',
    fi: 'Kerrastot ja ohuet sormikkaat',
    de: 'Thermounterwäsche und dünne Merinohandschuhe',
    ja: 'ベースレイヤーと薄手の手袋',
    es: 'Capas base y guantes finos de merino',
    'pt-BR': 'Segunda pele e luvas finas de merino',
    'zh-CN': '内层衣和薄手套',
    ko: '베이스 레이어와 얇은 장갑',
    fr: 'Sous-vêtements et gants fins en mérinos',
    it: 'Strati base e guanti sottili',
    nl: 'Onderkleding en dunne merinohandschoenen',
    sv: 'Underställ och tunna handskar',
  },
  cold: {
    en: 'Hand warmers, flasks and headlamps',
    fi: 'Kädenlämmittimet, termospullot ja otsalamput',
    de: 'Handwärmer, Thermosflasche, Stirnlampe',
    ja: 'ハンドウォーマー、保温ボトル、ヘッドランプ',
    es: 'Calentadores de manos, termos y linternas frontales',
    'pt-BR': 'Aquecedores de mão, garrafas térmicas e lanternas de cabeça',
    'zh-CN': '暖手宝、保温杯、头灯',
    ko: '핸드 워머, 보온병, 헤드램프',
    fr: 'Chaufferettes, thermos et lampes frontales',
    it: 'Scaldamani, thermos e lampade frontali',
    nl: 'Handwarmers, thermosflessen en hoofdlampen',
    sv: 'Handvärmare, termos och pannlampor',
  },
}

function gearLabel(label: GearLabel, lang: Lang): string {
  return LABEL[label][lang] ?? LABEL[label].en
}

// ja, zh ja ko: rivi saa vaihtua vain luettelon välimerkin kohdalta, ei kesken sanan
// (mitattu 29.11.: "スノースー / ツ", "ヘルメ / ット", "겨울 / 부츠"). Muut kielet rivittyvät
// sanaväleistä tasapainotettuna.
const CJK: Partial<Record<Lang, true>> = { ja: true, 'zh-CN': true, ko: true }

function chunks(text: string, lang: Lang): string[] {
  return CJK[lang] ? text.split(/(?<=[、，,])\s*/) : [text]
}

export default function GiftsGearLink({ lang, label, surface }: { lang: Lang; label: GearLabel; surface: string }) {
  const shelf = SHELF_OF[label]
  const parts = chunks(gearLabel(label, lang), lang)
  return (
    <a
      href={giftsGearUrl(lang, shelf)}
      target="_blank"
      rel="noopener"
      data-umami-event="gifts_gear_link"
      data-umami-event-shelf={shelf}
      data-umami-event-surface={surface}
      className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-white/25 bg-white/[0.06] px-5 py-3 text-left text-sm font-semibold leading-snug text-white transition-colors hover:border-white/45 hover:bg-white/10"
    >
      <ShoppingBag className="h-4 w-4 shrink-0 text-vibe-pink" aria-hidden="true" />
      <span
        className={lang === 'ko' ? '[word-break:keep-all]' : lang === 'ja' ? '[word-break:auto-phrase]' : undefined}
        style={{ textWrap: 'balance' }}
      >
        {parts.length === 1
          ? parts[0]
          : parts.map((p, i) => (
              <Fragment key={i}>
                {i > 0 && (lang === 'ko' ? ' ' : <wbr />)}
                <span className="whitespace-nowrap">{p}</span>
              </Fragment>
            ))}
      </span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/60" aria-hidden="true" />
    </a>
  )
}
