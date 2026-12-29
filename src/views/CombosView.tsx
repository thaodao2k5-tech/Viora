import { useEffect } from 'react';
import { Check, ChevronRight, MessageCircle, MoveRight } from 'lucide-react';
import { ComboCard, giftDisplayNames } from '../components/ComboCard';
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

  if (selected) {
    return (
      <ComboDetailPage
        combo={selected}
        otherCombos={combos.filter((c) => c.id !== selected.id).slice(0, 3)}
        onBack={() => onSelectCombo()}
        onSelectCombo={(id) => onSelectCombo(id)}
        onConsult={() => onConsultCombo(selected)}
      />
    );
  }

  return (
    <div className="font-sans">
      {/* Catalogue Header & 6-Gift Grid */}
      <section className="relative overflow-hidden bg-[#FAF0E2] py-12 sm:py-16">
        <svg className="gifts-decor-mai gifts-decor-left" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.25">
            <path d="M60 22c7 0 12 8 10 18-8-2-15-9-10-18Z" />
            <path d="M96 48c-2 7-11 10-20 5 4-7 13-11 20-5Z" />
            <path d="M82 90c-7 2-14-4-15-14 8-1 16 5 15 14Z" />
            <path d="M38 90c-1-9 7-15 15-14-1 10-8 16-15 14Z" />
            <path d="M24 48c7-6 16-2 20 5-9 5-18 2-20-5Z" />
            <circle cx="60" cy="60" r="5" />
          </g>
        </svg>
        <svg className="gifts-decor-mai gifts-decor-right" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.25">
            <path d="M60 22c7 0 12 8 10 18-8-2-15-9-10-18Z" />
            <path d="M96 48c-2 7-11 10-20 5 4-7 13-11 20-5Z" />
            <path d="M82 90c-7 2-14-4-15-14 8-1 16 5 15 14Z" />
            <path d="M38 90c-1-9 7-15 15-14-1 10-8 16-15 14Z" />
            <path d="M24 48c7-6 16-2 20 5-9 5-18 2-20-5Z" />
            <circle cx="60" cy="60" r="5" />
          </g>
        </svg>

        <div className="shop-container relative z-10">
          <header className="mx-auto max-w-xl text-center">
            <h1 className="font-sans text-2xl font-bold tracking-tight text-[#971921] sm:text-3xl lg:text-[2.25rem]">
              Bộ sưu tập quà Tết 2027
            </h1>
            <p className="mt-2 font-sans text-sm font-medium tracking-wide text-[#8A6220] sm:text-base">
              Trao sắc đỏ – Gửi lời an khang
            </p>
          </header>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {combos.map((combo) => (
              <ComboCard key={combo.id} combo={combo} onSelect={onSelectCombo} />
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-stone-600">
            Hình ảnh mang tính chất minh họa. Nhấn vào từng hộp quà để xem thành phần và giá bán chi tiết.
          </p>
        </div>
      </section>

      {/* Bottom Consultation Section */}
      <section className="border-t border-[#C89B3C]/20 bg-[#FFF8F3] py-7 sm:py-8">
        <div className="shop-container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <h2 className="font-sans text-lg font-bold text-[#971921] sm:text-xl">
            Bạn cần tư vấn lựa chọn quà Tết?
          </h2>
          <a href="/lien-he" className="viora-gift-all shrink-0">
            <span>Liên hệ VIORA</span>
            <MoveRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}

const comboMeaningDescriptions: Record<string, string> = {
  'combo-1':
    'Thiết kế bao bì đỏ thắm tinh xảo cùng lời chúc Tết trọn vẹn yêu thương, mang sắc đỏ may mắn và sự sum vầy đủ đầy đến từng gia đình.',
  'combo-2':
    'Món quà ý nghĩa dành cho những căn bếp hiện đại đổi vị mỗi ngày đầu xuân, gắn kết niềm vui nấu nướng và sẻ chia cùng người thân, bạn bè.',
  'combo-3':
    'Lựa chọn quà Tết tinh gọn, gửi gắm đủ đầy sắc đỏ may mắn cho mâm cơm sum vầy đầu năm mà vẫn tối ưu ngân sách biếu tặng.',
  'combo-4':
    'Sự phối hợp hài hòa mang thông điệp chăm sóc sức khỏe và vị ngon tròn đầy, thích hợp gửi tặng gia đình và người thân dịp đầu năm mới.',
  'combo-5':
    'Món quà thiết thực dành riêng cho người nội trợ chu đáo, giúp chuẩn bị mâm cỗ Tất niên và Tân niên đỏ thắm, ấm áp mà không tốn công sơ chế.',
  'combo-6':
    'Lựa chọn quà tặng thanh nhã mang hương vị gấc tự nhiên, phù hợp cho những ai yêu thích chăm sóc bữa ăn và thức uống lành mạnh mỗi ngày.',
};

function normalizeComboItem(name: string, quantity: string) {
  const lower = name.toLowerCase();
  if (lower.includes('dầu gấc')) {
    return {
      name: 'Dầu Gấc Ép Lạnh VIORA',
      quantity: quantity.trim() === '1 chai' ? '1 chai (60 ml)' : quantity,
    };
  }
  if (lower.includes('tương gấc')) {
    return { name: 'Tương Gấc Cay VIORA', quantity };
  }
  if (lower.includes('thịt gấc')) {
    return { name: 'Thịt Gấc Tươi Thanh Trùng VIORA', quantity };
  }
  if (lower.includes('gấc cô đặc')) {
    return { name: 'Gấc Cô Đặc VIORA', quantity };
  }
  return { name, quantity };
}

function ComboDetailPage({
  combo,
  otherCombos,
  onBack,
  onSelectCombo,
  onConsult,
}: {
  combo: Combo;
  otherCombos: Combo[];
  onBack: () => void;
  onSelectCombo: (id: string) => void;
  onConsult: () => void;
}) {
  const giftTitle = giftDisplayNames[combo.id] ?? combo.name.replace(/^Hộp Quà Tết VIORA\s*-\s*/i, 'Hộp quà ');
  const cleanImage = combo.image.replace(/\.png$/i, '-clean.jpg');
  const shortIntro = comboMeaningDescriptions[combo.id] ?? combo.description;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [combo.id]);

  return (
    <div className="font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Đường dẫn trang" className="flex items-center gap-2 text-xs text-stone-500">
          <button
            type="button"
            onClick={onBack}
            className="min-h-10 hover:text-[#971921] transition-colors"
          >
            Hộp quà Tết
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          <span className="text-stone-800 font-semibold truncate">{giftTitle}</span>
        </nav>

        {/* Main 2-Column Gift Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Clean Image */}
          <div className="min-w-0 lg:col-span-6 space-y-2.5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FAF0E2]">
              <img
                src={cleanImage}
                alt={giftTitle}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-xs text-stone-500">
              Hình ảnh mang tính chất minh họa. Nhắn VIORA để xác nhận thành phần và giá bán thực tế.
            </p>
          </div>

          {/* Right: Gift Info */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#8A6220] sm:text-sm">
                {combo.tagline}
              </p>
              <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2.125rem] font-bold text-[#8F1B20] leading-tight">
                {giftTitle}
              </h1>
              <div className="text-2xl sm:text-3xl font-bold text-[#971921]">
                {money(combo.price)}
                {combo.stock === 0 && (
                  <span className="ml-3 inline-block text-sm font-semibold text-stone-600">Tạm hết hàng</span>
                )}
              </div>
              <p className="text-stone-700 text-base leading-relaxed">{shortIntro}</p>
            </div>

            {/* Items Inside */}
            <div className="space-y-2.5 rounded-2xl bg-[#FFF8F3] p-5">
              <h2 className="font-sans text-sm font-bold text-[#8F1B20]">
                Thành phần bên trong hộp quà
              </h2>
              <ul className="space-y-2">
                {combo.items.map(({ name, quantity }) => {
                  const item = normalizeComboItem(name, quantity);
                  return (
                    <li key={name} className="flex items-start gap-2.5 text-sm text-stone-700">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#971921]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-[#36231D]">{item.name}</strong>
                        <span className="text-stone-500"> — {item.quantity}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={onConsult}
              className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#971921] px-8 text-sm font-semibold text-[#FFF8F3] transition-colors hover:bg-[#7A131A]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Nhận tư vấn hộp quà</span>
            </button>
          </div>
        </div>

        {/* Audience & Highlights (2 balanced columns below main section) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 border-t border-[#EAE4DF] pt-6 text-sm text-stone-700">
          <div>
            <h2 className="font-sans text-sm font-bold text-[#8F1B20]">Đối tượng biếu tặng</h2>
            <p className="mt-1.5 leading-relaxed text-stone-600">{combo.bestFor}</p>
          </div>
          <div>
            <h2 className="font-sans text-sm font-bold text-[#8F1B20]">Điểm nổi bật</h2>
            <ul className="mt-1.5 space-y-1.5 text-stone-600">
              {combo.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#971921]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Gifts */}
      <section className="border-t border-[#C89B3C]/25 bg-[#FAF0E2] py-10 sm:py-12">
        <div className="shop-container">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#971921] sm:text-3xl">
              Khám phá thêm bộ sưu tập quà Tết
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
            {otherCombos.map((other) => (
              <ComboCard key={other.id} combo={other} onSelect={onSelectCombo} />
            ))}
          </div>

          <div className="mt-9 text-center">
            <a href="/hop-qua" className="viora-gift-all">
              <span>Xem tất cả hộp quà</span>
              <MoveRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
