import React, { useEffect, useRef } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import { ComboCard } from '../components/ComboCard';
import { money } from '../store';
import type { Combo } from '../types';

interface CombosViewProps {
  combos: Combo[];
  onConsultCombo: (combo: Combo) => void;
  selectedComboId?: string;
  onSelectCombo: (id?: string) => void;
}

export function CombosView({ combos, onConsultCombo, selectedComboId, onSelectCombo }: CombosViewProps) {
  const selected = combos.find((combo) => combo.id === selectedComboId);
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl space-y-3 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#B62429]">Tết Đinh Mùi 2027</p>
        <h1 className="font-serif text-3xl font-bold text-[#36231D] sm:text-4xl">Hộp quà Tết VIORA</h1>
        <p className="text-sm leading-relaxed text-stone-600">
          Chọn vị gấc cho mâm cỗ sum vầy hay gửi một hộp quà đỏ thắm đến gia đình, bạn bè và đối tác.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {combos.map((combo) => (
          <ComboCard key={combo.id} combo={combo} onSelect={onSelectCombo} onConsult={onConsultCombo} />
        ))}
      </div>
      <p className="text-center text-sm text-stone-600">
        Hình ảnh chỉ để minh họa. Giá bán hiện tại được ghi bên dưới mỗi hộp quà.
      </p>
      {selected && (
        <ComboDialog key={selected.id} combo={selected} onClose={() => onSelectCombo()}
          onConsult={() => onConsultCombo(selected)} />
      )}
    </div>
  );
}

function ComboDialog({ combo, onClose, onConsult }: { combo: Combo; onClose: () => void; onConsult: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      dialog.close();
    };
  }, []);

  return (
    <dialog ref={dialogRef} aria-labelledby="combo-name" onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[94vw] max-w-4xl overflow-hidden rounded-3xl bg-white text-[#36231D] shadow-xl backdrop:bg-[#21120d]/65">
      <div className="relative">
        <button type="button" onClick={onClose} aria-label="Đóng chi tiết hộp quà"
          className="absolute right-2 top-2 z-10 grid size-11 place-items-center rounded-full bg-white/95 shadow-sm hover:bg-[#FFF8F3]">
          <X size={21} />
        </button>
        <div className="grid max-h-[92dvh] overflow-y-auto overscroll-contain md:grid-cols-2">
          <div className="bg-[#FFF8F3] md:sticky md:top-0 md:self-start">
            <img src={combo.image} alt={combo.name} className="aspect-[4/3] w-full object-contain" />
            <p className="px-5 py-3 text-xs leading-relaxed text-stone-600">
              Ảnh minh họa. Nhắn VIORA để xác nhận giá và số lượng hộp quà.
            </p>
          </div>
          <div className="space-y-5 p-5 sm:p-8">
            <div className="space-y-2">
              <div className="text-xs font-bold tracking-wider text-[#B62429]">{combo.code}</div>
              <h2 id="combo-name" className="font-serif text-2xl font-bold">{combo.name}</h2>
              <p className="text-2xl font-bold text-[#B62429]">{money(combo.price)}</p>
              <p className="text-sm leading-relaxed text-stone-600">{combo.description}</p>
            </div>
            {combo.stock === 0 && <p className="text-sm font-semibold text-stone-600">Tạm hết hàng</p>}
            <button type="button" onClick={onConsult}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#B62429] text-sm font-semibold text-white transition-colors hover:bg-[#8F1B20]">
              <MessageCircle size={17} /> Nhận tư vấn hộp quà
            </button>
            <div className="space-y-3 border-t border-[#EAE4DF] pt-5">
              <h3 className="font-bold">Bên trong hộp quà</h3>
              <ul className="space-y-3">
                {combo.items.map(({ name, quantity }) => (
                  <li key={name} className="flex items-start gap-2 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#B62429]" />
                    <span>{name} <span className="text-stone-500">· {quantity}</span></span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="rounded-xl bg-[#FFF8F3] p-4 text-sm leading-relaxed">{combo.bestFor}</p>
            <details className="text-sm">
              <summary className="min-h-11 cursor-pointer py-3 font-semibold">Điểm nổi bật</summary>
              <ul className="list-disc space-y-2 pl-5">
                {combo.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </dialog>
  );
}
