import React, { useState } from 'react';
import { Product, Recipe } from '../types';
import { ProductCard } from '../components/ProductCard';
import { money } from '../store';
import {
  Bookmark,
  ChevronRight,
  Clock,
  MessageCircle,
  Minus,
  MoveRight,
  Plus,
  ShieldCheck,
  Utensils,
} from 'lucide-react';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  relatedRecipes: Recipe[];
  savedRecipeIds: string[];
  onToggleSaveRecipe: (id: string, e: React.MouseEvent) => void;
  onSelectRecipe: (recipeId: string) => void;
  onSelectProduct: (productId: string) => void;
  onBackToProducts: () => void;
  onAskAiForRecipe?: (product: Product) => void;
  onConsultProduct: (id: string) => void;
  onNavigateToAboutMoocos: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  relatedRecipes,
  savedRecipeIds,
  onToggleSaveRecipe,
  onSelectRecipe,
  onSelectProduct,
  onBackToProducts,
  onConsultProduct,
  onNavigateToAboutMoocos,
}) => {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState<'intro' | 'ingredients' | 'usage' | 'storage' | 'origin'>('intro');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const otherProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 3);
  const shownRecipes = relatedRecipes.slice(0, 4);
  const highlights = product.ingredients
    .filter((item) => !/^(quy cách|khối lượng|nguồn cung)/i.test(item.trim()))
    .slice(0, 2);

  const scrollToRecipes = () => {
    document.getElementById('product-related-recipes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-14">
      {/* 1. BREADCRUMB */}
      <nav aria-label="Đường dẫn trang" className="flex items-center gap-2 text-xs text-stone-500">
        <button
          type="button"
          onClick={onBackToProducts}
          className="min-h-10 hover:text-[#971921] transition-colors"
        >
          Sản phẩm
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="hidden text-[#971921] font-medium sm:inline">{product.categoryLabel}</span>
        <ChevronRight className="hidden w-3.5 h-3.5 text-stone-400 sm:inline" />
        <span className="text-stone-800 font-semibold truncate max-w-[200px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* 2. MAIN PRODUCT SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery Column */}
        <div className="min-w-0 lg:col-span-6 space-y-4">
          <div className="bg-[#FFF8F3] rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-contain transition-all duration-300"
            />
          </div>

          {/* Thumbnails */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={selectedImage === img}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl p-2 bg-[#FFF8F3] border transition-all shrink-0 ${
                    selectedImage === img
                      ? 'border-[#971921] ring-2 ring-[#971921]/20'
                      : 'border-[#EAE4DF] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} góc ${idx + 1}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2.125rem] font-bold text-[#8F1B20] leading-tight">
              {product.name}
            </h1>

            <div className="text-2xl sm:text-3xl font-bold text-[#971921]">
              {money(product.expectedPrice)}
              {product.stock === 0 && (
                <span className="ml-3 inline-block text-sm font-semibold text-stone-600">Tạm hết hàng</span>
              )}
            </div>

            <p className="text-stone-700 text-base leading-relaxed">{product.shortDescription}</p>
          </div>

          {/* Quick Spec & Highlights */}
          <dl className="grid grid-cols-1 gap-2 rounded-2xl bg-[#FFF8F3] p-4 text-sm text-stone-700">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold text-[#36231D]">Quy cách:</dt>
              <dd>{product.spec.replace(/^Khối lượng tịnh:\s*/i, '')}</dd>
            </div>
            {highlights.map((item, idx) => {
              const [label, ...rest] = item.split(':');
              return rest.length > 0 ? (
                <div key={idx} className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-[#36231D]">{label}:</dt>
                  <dd>{rest.join(':').trim()}</dd>
                </div>
              ) : (
                <div key={idx}>{item}</div>
              );
            })}
          </dl>

          <div className="border-y border-[#EAE4DF] py-5">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onConsultProduct(product.id)}
                className="inline-flex min-h-12 grow items-center justify-center gap-2 rounded-full bg-[#971921] px-6 text-sm font-semibold text-[#FFF8F3] transition-colors hover:bg-[#7A131A]"
              >
                <MessageCircle size={18} />
                <span>Nhận tư vấn</span>
              </button>
              {shownRecipes.length > 0 && (
                <button
                  type="button"
                  onClick={scrollToRecipes}
                  className="inline-flex min-h-12 grow items-center justify-center gap-2 rounded-full border border-[#971921]/30 bg-[#FFF8F3] px-6 text-sm font-semibold text-[#971921] transition-colors hover:bg-[#F7EAE0]"
                >
                  <Utensils size={17} />
                  <span>Xem công thức</span>
                </button>
              )}
            </div>
          </div>

          {/* Partner & Transparency */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#971921]" />
              <span>Đối tác cung ứng: <strong className="text-[#36231D]">Moocos</strong></span>
            </span>
            <button
              type="button"
              onClick={onNavigateToAboutMoocos}
              className="inline-flex items-center gap-1 text-[#971921] hover:underline font-semibold"
            >
              <span>Xem chi tiết nguồn gốc</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. TABS: GIỚI THIỆU, THÀNH PHẦN, CÁCH SỬ DỤNG, BẢO QUẢN, NGUỒN GỐC */}
      <section aria-label="Thông tin chi tiết sản phẩm" className="pt-2">
        <div className="flex border-b border-[#EAE4DF] overflow-x-auto overflow-y-hidden lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden gap-1 sm:gap-2">
          {([
            { id: 'intro', label: 'Giới thiệu' },
            { id: 'ingredients', label: 'Thành phần' },
            { id: 'usage', label: 'Cách sử dụng' },
            { id: 'storage', label: 'Bảo quản' },
            { id: 'origin', label: 'Nguồn gốc' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-semibold transition-colors shrink-0 border-b-2 ${
                activeTab === tab.id
                  ? 'border-[#971921] text-[#971921]'
                  : 'border-transparent text-stone-500 hover:text-[#36231D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pt-6 text-[15px] text-stone-700 leading-[1.75]">
          {activeTab === 'intro' && (
            <div className="max-w-3xl">
              <p className="whitespace-pre-line">{product.fullDescription}</p>
            </div>
          )}

          {activeTab === 'ingredients' && (
            <ul className="space-y-2.5 max-w-3xl">
              {product.ingredients.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#971921] mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'usage' && (
            <ul className="space-y-3 max-w-3xl">
              {product.usageSuggestions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Utensils className="w-4 h-4 text-[#971921] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'storage' && (
            <ul className="space-y-2.5 max-w-3xl">
              {product.storageInstructions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#971921] mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'origin' && (
            <div className="max-w-3xl">
              <p>{product.originInfo}</p>
            </div>
          )}
        </div>
      </section>

      {/* 4. PRODUCT-SPECIFIC FAQS (ACCORDION) */}
      {product.faqs && product.faqs.length > 0 && (
        <section className="pt-4 border-t border-[#EAE4DF]">
          <h2 className="font-sans text-xl sm:text-2xl font-bold text-[#8F1B20] mb-4">
            Câu hỏi thường gặp
          </h2>

          <div className="divide-y divide-[#EAE4DF] max-w-3xl">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left font-sans text-sm sm:text-base font-semibold text-[#36231D] hover:text-[#971921] transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 shrink-0 text-[#971921]" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4 shrink-0 text-stone-500" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 pr-6 text-sm text-stone-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. RELATED RECIPES */}
      {shownRecipes.length > 0 && (
        <section id="product-related-recipes" className="pt-6 border-t border-[#EAE4DF]">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#971921] sm:text-3xl lg:text-[2rem]">
              Món ngon cùng sản phẩm
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {shownRecipes.map((r) => {
              const saved = savedRecipeIds.includes(r.id);
              return (
                <article
                  key={r.id}
                  className="viora-home-recipe"
                  onClick={() => onSelectRecipe(r.id)}
                >
                  <div className="viora-home-recipe-media">
                    <img src={r.image} alt={r.title} loading="lazy" />
                    <button
                      type="button"
                      onClick={(e) => onToggleSaveRecipe(r.id, e)}
                      aria-label={saved ? `Bỏ lưu công thức ${r.title}` : `Lưu công thức ${r.title}`}
                      className={`viora-home-recipe-save${saved ? ' is-saved' : ''}`}
                    >
                      <Bookmark size={15} className={saved ? 'fill-current' : ''} />
                    </button>
                  </div>

                  <div className="viora-home-recipe-body">
                    <h3 className="viora-home-recipe-title">
                      <button
                        type="button"
                        className="text-left"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectRecipe(r.id);
                        }}
                      >
                        {r.title}
                      </button>
                    </h3>
                    <div className="viora-home-recipe-meta">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} aria-hidden="true" />
                        {r.totalTime}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{r.difficulty}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <a
              href={`/cong-thuc?san-pham=${encodeURIComponent(product.id)}`}
              className="viora-home-recipe-all"
            >
              <span>Xem tất cả công thức</span>
              <MoveRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      )}

      {/* 6. RELATED PRODUCTS */}
      <section className="pt-6 border-t border-[#EAE4DF]">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-sans text-2xl font-bold tracking-tight text-[#971921] sm:text-3xl lg:text-[2rem]">
            Khám phá thêm sản phẩm
          </h2>
        </div>

        <div className="mx-auto mt-8 grid max-w-[920px] grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:gap-6">
          {otherProducts.map((p) => (
            <ProductCard key={p.id} product={p} onSelect={onSelectProduct} />
          ))}
        </div>
      </section>
    </div>
  );
};
