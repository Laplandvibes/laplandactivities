import { ChevronRight } from 'lucide-react';
import type { Choice } from '../data/categoryChoices';

export interface ChoiceItem {
  choice: Choice;
  label: string;
  sub: string;
  count: string;
}

/** "Minkä eläimen haluat tavata?": the choice in the hero. A press narrows the list below and takes the reader to it. */
export function ChoiceList({ question, items, onPick }: { question: string; items: readonly ChoiceItem[]; onPick: (key: string) => void }) {
  return (
    <div className="lv-vaalea mt-6" role="group" aria-labelledby="valinta-kysymys">
      <p id="valinta-kysymys" className="text-base font-bold text-[#002F6C] text-balance">{question}</p>
      <div className="mt-3 grid gap-2">
        {items.map(({ choice, label, sub, count }) => (
          <button
            key={choice.key}
            type="button"
            data-valinta={choice.key}
            onClick={() => onPick(choice.key)}
            className="grid min-h-[66px] grid-cols-[64px_minmax(0,1fr)_22px] items-center gap-3 rounded-[18px] border-[1.5px] border-[#9DB4D2] bg-white p-2 pr-3 text-left text-[#0F172A] transition-[border-color,box-shadow] hover:border-[#002F6C] hover:shadow-[0_14px_28px_-20px_rgba(0,47,108,0.7)] sm:grid-cols-[64px_minmax(0,1fr)_auto_22px] sm:gap-4"
          >
            <span className="block h-[50px] w-16 overflow-hidden rounded-xl bg-[#C9D6E6]">
              <img
                src={choice.img}
                alt="" loading="eager" decoding="async" width="64" height="50"
                className="h-full w-full object-cover"
                style={{ objectPosition: choice.at, transform: choice.zoom ? `scale(${choice.zoom})` : undefined, transformOrigin: choice.at }}
              />
            </span>
            <span className="min-w-0">
              <span className="block text-[19px] font-bold leading-tight tracking-[-0.02em] text-balance">{label}</span>
              <span className="mt-0.5 block text-[15px] leading-snug text-[#334155] text-balance">{sub}</span>
              <span className="sr-only sm:hidden">{count}</span>
            </span>
            <span className="hidden whitespace-nowrap text-[15px] font-semibold text-[#002F6C] sm:block">{count}</span>
            <ChevronRight className="h-[22px] w-[22px] text-[#002F6C]" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** The same choice above the narrowed list, so it can be changed or undone without going back up. */
export function ChoiceBar({ question, items, all, total, picked, onPick }: {
  question: string; items: readonly { key: string; label: string; n: number }[]; all: string; total: number; picked: string; onPick: (key: string | null) => void;
}) {
  return (
    <div className="lv-vaalea mb-8 flex flex-wrap gap-2" role="group" aria-label={question}>
      {[{ key: '', label: all, n: total }, ...items].map((x) => {
        const on = x.key === picked;
        return (
          <button
            key={x.key || 'all'}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(x.key || null)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] px-4 text-[15px] font-semibold transition-colors ${on ? 'border-[#002F6C] bg-[#002F6C] text-white' : 'border-[#9DB4D2] bg-white text-[#0F172A] hover:border-[#002F6C]'}`}
          >
            {x.label} <span className={on ? 'text-white' : 'text-[#334155]'}>{x.n}</span>
          </button>
        );
      })}
    </div>
  );
}
