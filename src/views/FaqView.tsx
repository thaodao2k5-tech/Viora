import React, { useState } from 'react';
import { FaqItem, CurrentPage } from '../types';
import { HelpCircle, ChevronDown, Sparkles, PhoneCall, ArrowRight } from 'lucide-react';

interface FaqViewProps {
  faqs: FaqItem[];
  onNavigate: (page: CurrentPage) => void;
}

export const FaqView: React.FC<FaqViewProps> = ({ faqs, onNavigate }) => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-2']);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-[#B62429] uppercase tracking-widest">
          Giải đáp thắc mắc
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">
          Câu Hỏi Thường Gặp (FAQ)
        </h1>
        <p className="text-stone-600 text-sm">
          Những câu hỏi phổ biến nhất về các dòng sản phẩm gấc VIORA, cách mua hàng, công thức và
          chính sách tư vấn.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-3.5">
        {faqs.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          return (
            <div
              key={faq.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-white border-[#B62429]/40 shadow-sm'
                  : 'bg-white/80 border-[#EAE4DF] hover:border-stone-300'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={isOpen}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-stone-900 text-sm sm:text-base focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#B62429] shrink-0" />
                  <span>{faq.question}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#B62429]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-[#EAE4DF]/60 bg-[#FFF8F3]/30">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Prompt */}
      <div className="bg-[#FFF8F3] p-6 sm:p-8 rounded-3xl border border-[#EAE4DF] text-center space-y-4">
        <h3 className="font-bold text-stone-900 text-base">
          Bạn chưa tìm thấy câu trả lời mong muốn?
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
          Hãy để lại câu hỏi cho đội ngũ tư vấn VIORA hoặc trò chuyện cùng Trợ lý VIORA ở góc dưới màn
          hình nhé!
        </p>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-2 bg-[#B62429] hover:bg-[#8F1B20] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Gửi câu hỏi tư vấn</span>
        </button>
      </div>
    </div>
  );
};
