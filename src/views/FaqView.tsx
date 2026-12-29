import React, { useMemo, useState } from 'react';
import { Bot, MessageCircle, Minus, Plus } from 'lucide-react';
import type { CurrentPage, FaqItem } from '../types';

type FaqFilter = 'all' | 'san-pham' | 'mua-hang' | 'cong-thuc';

const faqFilters: { id: FaqFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'san-pham', label: 'Sản phẩm' },
  { id: 'mua-hang', label: 'Mua hàng & tư vấn' },
  { id: 'cong-thuc', label: 'Công thức & trợ lý' },
];

function classifyFaq(faq: FaqItem): Exclude<FaqFilter, 'all'> {
  const cat = faq.category.toLowerCase();
  if (cat.includes('tư vấn') || cat.includes('hỗ trợ') || cat.includes('mua')) {
    return 'mua-hang';
  }
  if (cat.includes('công thức') || cat.includes('trợ lý') || cat.includes('tính năng')) {
    return 'cong-thuc';
  }
  return 'san-pham';
}

const chipClass =
  'px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors text-[#36231D] bg-[#FFF8F3] border border-[#EAE4DF] hover:border-[#971921]/40 hover:text-[#971921] aria-pressed:bg-[#971921] aria-pressed:text-white aria-pressed:border-[#971921]';

interface FaqViewProps {
  faqs: FaqItem[];
  onNavigate: (page: CurrentPage) => void;
  onOpenChat?: () => void;
}

export const FaqView: React.FC<FaqViewProps> = ({ faqs, onNavigate, onOpenChat }) => {
  const [selectedFilter, setSelectedFilter] = useState<FaqFilter>('all');
  const [openIds, setOpenIds] = useState<string[]>([]);

  const filteredFaqs = useMemo(() => {
    if (selectedFilter === 'all') return faqs;
    return faqs.filter((faq) => classifyFaq(faq) === selectedFilter);
  }, [faqs, selectedFilter]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const openChatbot = () => {
    if (onOpenChat) {
      onOpenChat();
      return;
    }
    document.querySelector<HTMLButtonElement>('button[aria-label="Mở Trợ lý VIORA"]')?.click();
  };

  return (
    <div className="font-sans mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-9">
      {/* Title */}
      <header className="text-center space-y-2.5">
        <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#971921]">
          Câu hỏi thường gặp
        </h1>
        <p className="mx-auto max-w-xl text-sm sm:text-base text-stone-600">
          Giải đáp nhanh về sản phẩm gấc VIORA, cách nhận tư vấn, công thức nấu ăn và trợ lý hỗ trợ.
        </p>
      </header>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Phân loại câu hỏi">
        {faqFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={selectedFilter === filter.id}
            onClick={() => setSelectedFilter(filter.id)}
            className={chipClass}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Minimalist Accordion List */}
      <div className="divide-y divide-[#EAE4DF] border-y border-[#EAE4DF]">
        {filteredFaqs.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          const panelId = `faq-panel-${faq.id}`;
          return (
            <div key={faq.id}>
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={`flex w-full items-center justify-between gap-4 py-4.5 text-left text-base sm:text-[17px] font-semibold transition-colors ${
                  isOpen ? 'text-[#971921]' : 'text-[#36231D] hover:text-[#971921]'
                }`}
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <Minus className="h-4 w-4 shrink-0 text-[#971921]" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
                )}
              </button>

              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 pr-8 text-sm sm:text-[15px] leading-[1.75] text-stone-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Support CTA */}
      <section className="rounded-2xl bg-[#FFF8F3] px-6 py-8 sm:px-8 sm:py-10 text-center space-y-5">
        <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#971921]">
          Bạn vẫn còn thắc mắc?
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#971921] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#7A131A]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Nhận tư vấn</span>
          </button>

          <button
            type="button"
            onClick={openChatbot}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#971921] px-6 text-sm font-semibold text-[#971921] transition-colors hover:bg-[#971921]/8"
          >
            <Bot className="h-4 w-4" aria-hidden="true" />
            <span>Hỏi Trợ lý VIORA</span>
          </button>
        </div>
      </section>
    </div>
  );
};
