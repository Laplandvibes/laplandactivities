import type { KauppaPaikka, KauppaRetki } from '../../data/kauppa';
import type { KauppaCopy } from '../../locales/kauppa';
import KauppaKortti from './KauppaKortti';

/** Kumppanin retket isoina kortteina: yksi palsta puhelimella, kaksi 900 px:stä, ja pariton viimeinen täyttää rivin. `puhelin` = montako näkyy alle 640 px leveällä. */
export default function KauppaRuudukko({ retket, t, sid, kohde, puhelin = Infinity }: { retket: readonly KauppaRetki[]; t: KauppaCopy; sid: string; kohde?: KauppaPaikka; puhelin?: number }) {
  return (
    <div className="kp-kortit">
      {retket.map((r, i) => <div key={r.id} className={i >= puhelin ? 'vk-solu max-sm:hidden' : 'vk-solu'}><KauppaKortti retki={r} t={t} sid={sid} kohde={kohde} /></div>)}
    </div>
  );
}
