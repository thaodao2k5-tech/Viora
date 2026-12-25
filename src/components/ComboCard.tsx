import React from 'react';
import { ArrowUpRight, Gift, MessageCircle } from 'lucide-react';
import type { Combo } from '../types';
import { money } from '../store';

interface ComboCardProps {
  combo: Combo;
  onSelect: (comboId: string) => void;
  onConsult: (combo: Combo) => void;
}

export const ComboCard: React.FC<ComboCardProps> = ({ combo, onSelect, onConsult }) => (
  <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EAE4DF] bg-white transition hover:border-[#B62429]/40 hover:shadow-md">
    <button type="button" onClick={() => onSelect(combo.id)} aria-label={'Xem chi tiết ' + combo.name}
      className="flex w-full min-w-0 flex-1 flex-col text-left focus-visible:outline-offset-[-3px]">
      <img src={combo.image} alt={combo.name} loading="lazy" className="aspect-[4/3] w-full bg-[#FFF8F3] object-contain" />
      <span className="flex w-full flex-1 flex-col gap-2 px-4 pt-4 sm:px-5 sm:pt-5">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#B62429]">
          <Gift size={15} /> {combo.code}
        </span>
        <span className="text-lg font-bold leading-snug text-[#36231D] transition group-hover:text-[#B62429]">
          {combo.name}
        </span>
        <span className="mb-2 line-clamp-3 text-sm leading-relaxed text-stone-600">{combo.description}</span>
        {combo.stock === 0 && <span className="text-sm font-semibold text-stone-600">Tạm hết hàng</span>}
        <span className="mt-auto flex w-full flex-wrap items-center justify-between gap-1 py-3">
          <span className="text-xl font-bold text-[#B62429]">{money(combo.price)}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700">
            Chi tiết <ArrowUpRight size={15} />
          </span>
        </span>
      </span>
    </button>
    <div className="flex flex-wrap items-stretch gap-2 px-4 pb-4 sm:px-5 sm:pb-5">
      <button type="button" onClick={() => onConsult(combo)}
        aria-label={'Nhận tư vấn ' + combo.name}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#B62429] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#8F1B20]">
        <MessageCircle size={17} /> Nhận tư vấn hộp quà
      </button>
    </div>
  </article>
);
