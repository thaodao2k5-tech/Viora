import React, { useState } from 'react';
import { Product, Recipe } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import { ProductCard } from '../components/ProductCard';
import { money } from '../store';
import {
  ChevronRight,
  Sparkles,
  Bot,
  MessageCircle,
  ShieldCheck,
  HelpCircle,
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
  onAskAiForRecipe: (product: Product) => void;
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
  onAskAiForRecipe,
  onConsultProduct,
  onNavigateToAboutMoocos,
}) => {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState<'intro' | 'ingredients' | 'usage' | 'storage' | 'origin'>('intro');

  const otherProducts = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* 1. BREADCRUMB */}
      <nav aria-label="Đường dẫn trang" className="flex items-center gap-2 text-xs text-stone-500">
        <button
          type="button"
          onClick={onBackToProducts}
          className="min-h-11 hover:text-[#B62429] transition-colors"
        >
          Sản phẩm
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="hidden text-[#B62429] font-medium sm:inline">{product.categoryLabel}</span>
        <ChevronRight className="hidden w-3.5 h-3.5 text-stone-400 sm:inline" />
        <span className="text-stone-800 font-semibold truncate max-w-[200px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* 2. MAIN PRODUCT SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Gallery Column */}
        <div className="min-w-0 lg:col-span-6 space-y-4">
          <div className="bg-[#FFF8F3] rounded-3xl border border-[#EAE4DF] aspect-square flex items-center justify-center relative overflow-hidden shadow-sm">
            {product.badge && (
              <div className="absolute top-4 left-4 z-10 bg-[#B62429] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {product.badge}
              </div>
            )}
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
                      ? 'border-[#B62429] shadow-md ring-2 ring-[#B62429]/20'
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
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-[#B62429] bg-[#FFF8F3] px-2.5 py-1 rounded-md">
                {product.categoryLabel}
              </span>
              <span className="text-xs font-medium text-stone-500 bg-stone-100 px-2.5 py-1 rounded-md">
                {product.spec}
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 leading-tight">
              {product.name}
            </h1>
          </div>

          <div className="text-3xl font-bold text-[#B62429]">
            {money(product.expectedPrice)}
            {product.stock === 0 && <span className="ml-3 inline-block text-sm font-semibold text-stone-600">Tạm hết hàng</span>}
          </div>
          <p className="text-stone-600 text-base leading-relaxed">{product.shortDescription}</p>

          <div className="space-y-3 border-y border-[#EAE4DF] py-5">
            <p className="text-sm leading-relaxed text-stone-600">
              Nhắn VIORA để được tư vấn cách dùng và xác nhận số lượng bạn cần.
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => onConsultProduct(product.id)}
                className="inline-flex min-h-12 grow items-center justify-center gap-2 rounded-xl bg-[#B62429] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#8F1B20]">
                <MessageCircle size={18} /> Nhận tư vấn
              </button>
              <button type="button" onClick={() => onAskAiForRecipe(product)}
                className="inline-flex min-h-11 grow items-center justify-center gap-2 rounded-xl bg-[#FFF8F3] px-4 text-sm font-semibold text-[#B62429] hover:bg-[#FCE9DB]">
                <Bot size={18} /> Gợi ý món ngon
              </button>
            </div>
          </div>

          {/* Partner & Transparency Tag */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 bg-stone-50 p-3 rounded-xl border border-stone-200/80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B62429]" />
              <span>Đối tác cung ứng: <strong>Moocos</strong></span>
            </div>
            <button
              type="button"
              onClick={onNavigateToAboutMoocos}
              className="min-h-11 text-[#B62429] hover:underline font-semibold"
            >
              Xem chi tiết nguồn gốc &gt;
            </button>
          </div>
        </div>
      </div>

      {/* 3. TABS: THÀNH PHẦN, SỬ DỤNG, BẢO QUẢN, NGUỒN GỐC */}
      <div className="bg-white rounded-3xl border border-[#EAE4DF] overflow-hidden shadow-sm">
        {/* Tab Headers */}
        <div className="flex border-b border-[#EAE4DF] overflow-x-auto bg-[#FFF8F3]/50">
          {([
            { id: 'intro', label: 'Giới thiệu' },
            { id: 'ingredients', label: 'Thành phần' },
            { id: 'usage', label: 'Gợi ý sử dụng' },
            { id: 'storage', label: 'Hướng dẫn bảo quản' },
            { id: 'origin', label: 'Nguồn gốc minh bạch' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3.5 text-xs sm:text-sm font-semibold transition-colors shrink-0 ${
                activeTab === tab.id
                  ? 'border-b-2 border-[#B62429] text-[#B62429] bg-white'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 text-sm text-stone-700 leading-relaxed">
          {activeTab === 'intro' && (
            <div className="space-y-4 max-w-3xl">
              <h3 className="font-bold text-stone-900 text-base">Tổng quan sản phẩm</h3>
              <p className="whitespace-pre-line">{product.fullDescription}</p>
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="space-y-4 max-w-3xl">
              <h3 className="font-bold text-stone-900 text-base">Bảng thành phần</h3>
              <ul className="space-y-2">
                {product.ingredients.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B62429] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'usage' && (
            <div className="space-y-4 max-w-3xl">
              <h3 className="font-bold text-stone-900 text-base">Ứng dụng trong gian bếp</h3>
              <ul className="space-y-2.5">
                {product.usageSuggestions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-[#FFF8F3] p-3 rounded-xl border border-[#EAE4DF]/60">
                    <Utensils className="w-4 h-4 text-[#B62429] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'storage' && (
            <div className="space-y-4 max-w-3xl">
              <h3 className="font-bold text-stone-900 text-base">Bảo quản đúng cách</h3>
              <ul className="space-y-2">
                {product.storageInstructions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'origin' && (
            <div className="space-y-4 max-w-3xl">
              <h3 className="font-bold text-stone-900 text-base">Nguồn gốc & Đối tác cung ứng</h3>
              <p>{product.originInfo}</p>
            </div>
          )}
        </div>
      </div>

      {/* 4. PRODUCT-SPECIFIC FAQS */}
      {product.faqs && product.faqs.length > 0 && (
        <div className="bg-white rounded-3xl border border-[#EAE4DF] p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-stone-900 font-bold text-lg">
            <HelpCircle className="w-5 h-5 text-[#B62429]" />
            <h3>Câu hỏi thường gặp về {product.name}</h3>
          </div>

          <div className="space-y-3 pt-2">
            {product.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#FFF8F3]/60 border border-[#EAE4DF]/80">
                <div className="font-semibold text-sm text-stone-900 mb-1.5">
                  {faq.question}
                </div>
                <div className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. RECIPES USING THIS PRODUCT */}
      {relatedRecipes.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#B62429] uppercase tracking-widest block">
                Vào bếp cùng VIORA
              </span>
              <h2 className="font-serif text-2xl font-extrabold text-stone-900">
                Công thức chế biến với {product.name}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isSaved={savedRecipeIds.includes(recipe.id)}
                onToggleSave={onToggleSaveRecipe}
                onSelect={onSelectRecipe}
              />
            ))}
          </div>
        </div>
      )}

      {/* 6. RELATED PRODUCTS */}
      <div className="space-y-6 pt-6 border-t border-[#EAE4DF]">
        <h2 className="font-serif text-2xl font-extrabold text-stone-900">
          Sản phẩm liên quan khác
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProducts.map((p) => (
            <ProductCard key={p.id} product={p} onSelect={onSelectProduct} onConsultProduct={onConsultProduct} />
          ))}
        </div>
      </div>
    </div>
  );
};
