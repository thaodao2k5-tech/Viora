import React, { useState } from 'react';
import { Recipe, Product } from '../types';
import {
  ChevronRight,
  Clock,
  ChefHat,
  Bookmark,
  Users,
  Bot,
  Lightbulb,
  CheckCircle2,
  Package,
  ArrowRight,
  Share2,
} from 'lucide-react';

interface RecipeDetailViewProps {
  recipe: Recipe;
  product?: Product;
  isSaved: boolean;
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onBackToRecipes: () => void;
  onSelectProduct: (productId: string) => void;
  onAskAiAboutDish: (recipe: Recipe) => void;
  allRecipes: Recipe[];
  onSelectRecipe: (id: string) => void;
}

export const RecipeDetailView: React.FC<RecipeDetailViewProps> = ({
  recipe,
  product,
  isSaved,
  onToggleSave,
  onBackToRecipes,
  onSelectProduct,
  onAskAiAboutDish,
  allRecipes,
  onSelectRecipe,
}) => {
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [activeImage, setActiveImage] = useState<string>(recipe.image);

  // Sync activeImage whenever recipe changes
  React.useEffect(() => {
    setActiveImage(recipe.image);
    setCheckedIngredients([]);
  }, [recipe.id, recipe.image]);

  const toggleIngredientCheck = (idx: number) => {
    setCheckedIngredients((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const otherRecipes = allRecipes.filter((r) => r.id !== recipe.id).slice(0, 3);
  const galleryImages = recipe.gallery && recipe.gallery.length > 0 ? recipe.gallery : [recipe.image];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* 1. Breadcrumb */}
      <nav aria-label="Đường dẫn công thức" className="flex items-center gap-2 text-xs text-stone-500">
        <button
          type="button"
          onClick={onBackToRecipes}
          className="hover:text-[#B62429] transition-colors"
        >
          Công thức
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="text-[#B62429] font-medium">{recipe.categoryLabel}</span>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="text-stone-800 font-semibold truncate max-w-[200px] sm:max-w-none">
          {recipe.title}
        </span>
      </nav>

      {/* 2. Hero Header with Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Recipe Image */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-lg border border-[#EAE4DF] bg-stone-100">
            <img
              src={activeImage}
              alt={recipe.title}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              {recipe.categoryLabel}
            </div>
          </div>

          {/* Optional thumbnails if multiple images exist in PDF */}
          {galleryImages.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImage === img
                      ? 'border-[#B62429] ring-2 ring-[#B62429]/20'
                      : 'border-stone-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${recipe.title} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Recipe Header Details & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-block text-xs font-semibold text-[#B62429] bg-[#FFF8F3] px-3 py-1 rounded-md mb-2">
              🌱 Sản phẩm VIORA: {recipe.productName}
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900 leading-snug">
              {recipe.title}
            </h1>
          </div>

          <p className="text-stone-600 text-sm leading-relaxed">
            {recipe.description}
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-3 gap-3 bg-[#FFF8F3] p-4 rounded-2xl border border-[#EAE4DF]">
            <div className="text-center">
              <span className="text-xs text-stone-500 block mb-1">Chuẩn bị</span>
              <span className="font-bold text-stone-800 text-xs sm:text-sm">{recipe.prepTime}</span>
            </div>
            <div className="text-center border-x border-[#EAE4DF]">
              <span className="text-xs text-stone-500 block mb-1">Nấu & hoàn thiện</span>
              <span className="font-bold text-stone-800 text-xs sm:text-sm">{recipe.cookTime}</span>
            </div>
            <div className="text-center">
              <span className="text-xs text-stone-500 block mb-1">Khẩu phần</span>
              <span className="font-bold text-stone-800 text-xs sm:text-sm">{recipe.servings}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={(e) => onToggleSave(recipe.id, e)}
              className={`flex-1 flex items-center justify-center gap-2 font-semibold text-sm py-3.5 px-4 rounded-xl shadow-sm transition-all ${
                isSaved
                  ? 'bg-[#B62429] text-white hover:bg-[#8F1B20]'
                  : 'bg-white text-stone-800 border border-[#EAE4DF] hover:border-[#B62429] hover:text-[#B62429]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Đã lưu công thức' : 'Lưu vào sổ tay'}</span>
            </button>

            <button
              type="button"
              onClick={() => onAskAiAboutDish(recipe)}
              className="flex-1 flex items-center justify-center gap-2 bg-[#FFF8F3] hover:bg-stone-100 text-[#B62429] border border-[#B62429]/30 font-semibold text-sm py-3.5 px-4 rounded-xl transition-all"
            >
              <Bot className="w-4 h-4" />
              <span>Hỏi Trợ lý VIORA</span>
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {recipe.tags.map((t, idx) => (
              <span key={idx} className="text-[11px] bg-stone-100 text-stone-600 px-2.5 py-1 rounded-md">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Main Recipe Body: Ingredients & Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Ingredients Checklist (Left) */}
        <div className="lg:col-span-5 bg-[#FFF8F3]/60 p-6 sm:p-8 rounded-3xl border border-[#EAE4DF] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-stone-900 text-lg flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-[#B62429]" />
              <span>Nguyên liệu chuẩn bị</span>
            </h2>
            <span className="text-xs text-stone-500">({recipe.ingredients.length} mục)</span>
          </div>

          <p className="text-xs text-stone-500">
            Mẹo: Nhấn vào nguyên liệu để đánh dấu những thứ bạn đã có sẵn trong bếp.
          </p>

          <ul className="space-y-2.5 pt-2">
            {recipe.ingredients.map((ing, idx) => {
              const isChecked = checkedIngredients.includes(idx);
              return (
                <li
                  key={idx}
                  onClick={() => toggleIngredientCheck(idx)}
                  className={`flex items-start justify-between gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none text-xs sm:text-sm ${
                    isChecked
                      ? 'bg-emerald-50/80 border-emerald-200 text-stone-500 line-through'
                      : 'bg-white border-[#EAE4DF] text-stone-800 hover:border-[#B62429]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                        isChecked
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-stone-300 bg-white'
                      }`}
                    >
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </span>
                    <span className="font-medium">{ing.name}</span>
                  </div>
                  <span className="text-xs text-[#B62429] font-semibold shrink-0">{ing.amount}</span>
                </li>
              );
            })}
          </ul>

          {/* Featured Product Callout */}
          {product && (
            <div className="mt-6 pt-6 border-t border-[#EAE4DF]">
              <span className="text-[11px] font-bold text-[#B62429] uppercase tracking-wider block mb-2">
                Sản phẩm khuyên dùng cho món này
              </span>
              <div
                onClick={() => onSelectProduct(product.id)}
                className="bg-white p-4 rounded-2xl border border-[#EAE4DF] hover:border-[#B62429] flex items-center gap-3 cursor-pointer shadow-sm group transition-all"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-14 h-14 object-contain bg-[#FFF8F3] rounded-xl p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-xs sm:text-sm text-stone-900 group-hover:text-[#B62429] truncate">
                    {product.name}
                  </div>
                  <div className="text-xs text-stone-500">{product.spec} • {product.expectedPriceFormatted}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#B62429] shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          )}
        </div>

        {/* Steps and Chef Tips (Right) */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="font-bold text-stone-900 text-xl mb-6">
              Các bước thực hiện chi tiết
            </h2>

            <div className="space-y-6">
              {recipe.steps.map((st) => (
                <div key={st.stepNumber} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#B62429] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm mt-0.5">
                    {st.stepNumber}
                  </div>
                  <div className="flex-1 bg-white p-5 rounded-2xl border border-[#EAE4DF] shadow-sm space-y-1.5">
                    <h3 className="font-bold text-stone-900 text-sm sm:text-base">
                      {st.title}
                    </h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                      {st.instruction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chef Tips */}
          {recipe.chefTips && recipe.chefTips.length > 0 && (
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>Mẹo nhỏ từ bếp VIORA</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
                {recipe.chefTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-4 bg-[#FFF8F3] rounded-xl text-xs text-stone-600 border border-[#EAE4DF]">
            Mẹo nhỏ: Bạn có thể chủ động gia giảm định lượng gia vị cho phù hợp nhất với khẩu vị của gia đình.
          </div>
        </div>
      </div>

      {/* 4. Other Recommended Recipes */}
      {otherRecipes.length > 0 && (
        <div className="pt-8 border-t border-[#EAE4DF] space-y-6">
          <h2 className="font-serif text-2xl font-extrabold text-stone-900">
            Công thức món ngon khác
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherRecipes.map((r) => (
              <div
                key={r.id}
                onClick={() => onSelectRecipe(r.id)}
                className="group bg-white rounded-2xl border border-[#EAE4DF] overflow-hidden hover:border-[#B62429] p-4 flex gap-4 cursor-pointer transition-all"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-20 h-20 object-cover rounded-xl shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-[#B62429] block">
                      {r.categoryLabel}
                    </span>
                    <h4 className="font-bold text-stone-900 text-xs sm:text-sm group-hover:text-[#B62429] transition-colors line-clamp-2">
                      {r.title}
                    </h4>
                  </div>
                  <span className="text-xs text-stone-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {r.totalTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
