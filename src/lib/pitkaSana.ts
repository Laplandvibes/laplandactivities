import type { CSSProperties } from 'react';

/**
 * Otsikoita ei tavuteta, joten puhelimen kahden palstan kortissa pitkä sana ("Weihnachtsmanndorf") pienentää kirjainta, kunnes se mahtuu
 * riville. Tyyli on index.css:n luokassa .pitka-sana, ja --sana on pisimmän sanan merkkimäärä. Lyhyille sanoille ei palauteta mitään.
 */
export function pitkaSana(otsikko: unknown): { className: string; style: CSSProperties } | null {
  const n = typeof otsikko === 'string' ? Math.max(...otsikko.split(/[\s-]+/).map((s) => s.length)) : 0;
  return n > 13 ? { className: 'pitka-sana', style: { '--sana': n } as CSSProperties } : null;
}
