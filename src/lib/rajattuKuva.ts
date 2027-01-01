import type { CSSProperties } from 'react';
import { focalFor } from '../data/images';
import { respImg } from './respImg';

/**
 * Kortin kuva rajattuna niin, että sen aihe on isona. Suurennettu kuva haetaan suurempana, joten se pysyy terävänä. `leveys` on kuvan
 * leveys kortissa: pikseleinä vähintään 900 px leveällä näytöllä, puhelimella kortti on ruudun levyinen.
 */
export function rajattuKuva(src: string, rajaus: { at: string; zoom?: number } | undefined, leveys: number, puhelin = '100vw'): { src: string; srcSet?: string; sizes: string; style: CSSProperties } {
  const z = rajaus?.zoom ?? 1;
  const at = rajaus?.at ?? focalFor(src);
  return {
    src, ...respImg(src, 'card'), sizes: `(min-width: 900px) ${Math.round(leveys * z)}px, calc(${puhelin} * ${z})`,
    style: z > 1 ? { objectPosition: at, transform: `scale(${z})`, transformOrigin: at } : { objectPosition: at },
  };
}
