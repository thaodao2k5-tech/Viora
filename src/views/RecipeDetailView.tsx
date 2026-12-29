import React, { useState } from 'react';
import { Recipe, Product } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import {
  ArrowRight,
  Bookmark,
  Bot,
  Check,
  ChefHat,
  ChevronRight,
  Clock,
  Flame,
  Hourglass,
  Lightbulb,
  MoveRight,
  RotateCcw,
  Users,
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
  savedRecipeIds?: string[];
}

function extractRecipeTimes(recipe: Recipe): {
  prep: string;
  cook: string;
  wait: string | null;
  active: string;
  totalWithWait: string;
} {
  let wait: string | null = null;
  let prep = recipe.prepTime;
  let cook = recipe.cookTime;

  const parenWaitRegex = /\(([^)]*(?:ướp|ủ|ngâm|làm nguội|làm lạnh|chờ)[^)]*)\)/i;
  const prepWaitMatch = prep.match(parenWaitRegex);
  if (prepWaitMatch) {
    wait = prepWaitMatch[1].trim();
    prep = prep.replace(parenWaitRegex, '').trim();
  } else {
    const leadingWait = prep.match(/^((?:Ngâm|Ủ|Ướp)[^,]+),\s*(.+)$/i);
    if (leadingWait) {
      wait = leadingWait[1].trim();
      prep = leadingWait[2].replace(/^(?:chuẩn bị|chế biến)\s*/i, '').trim();
    }
  }

  const parenCookMatch = prep.match(/\((nấu\s+[^)]+)\)/i);
  if (parenCookMatch) {
    prep = prep.replace(/\((nấu\s+[^)]+)\)/i, '').trim();
    if (/^(?:Làm lạnh|Ủ|Ngâm)/i.test(cook.trim())) {
      wait = wait ? `${wait}; ${cook.trim()}` : cook.trim();
      cook = parenCookMatch[1].replace(/^nấu\s+/i, '').trim();
    }
  }

  const cookWaitMatch = cook.match(parenWaitRegex);
  if (cookWaitMatch) {
    wait = wait ? `${wait}; ${cookWaitMatch[1].trim()}` : cookWaitMatch[1].trim();
    cook = cook.replace(parenWaitRegex, '').trim();
  } else if (/^(?:Làm lạnh|Ủ|Ngâm)/i.test(cook.trim())) {
    wait = wait ? `${wait}; ${cook.trim()}` : cook.trim();
    cook = '0 phút';
  }

  const totalOverrides: Record<string, { active: string; totalWithWait: string }> = {
    'canh-ga-nuong-tuong-gac': { active: '45–50 phút', totalWithWait: '75–80 phút' },
    'xoi-gac-nuoc-cot-dua': { active: '50 phút', totalWithWait: 'Khoảng 7–9 giờ' },
    'che-troi-nuoc-gac': { active: '60 phút', totalWithWait: 'Khoảng 3 giờ' },
    'banh-bao-gac-nhan-thit': { active: '55–60 phút', totalWithWait: 'Khoảng 2 giờ 15 phút' },
    'bo-kho-gac': { active: '110–140 phút', totalWithWait: 'Khoảng 2,5 giờ' },
    'sua-chua-gac-trai-cay': { active: '20 phút', totalWithWait: recipe.totalTime },
    'panna-cotta-sot-gac': { active: '15 phút', totalWithWait: recipe.totalTime },
    'banh-flan-gac': { active: '45–55 phút', totalWithWait: recipe.totalTime },
  };

  const override = totalOverrides[recipe.id];
  return {
    prep,
    cook,
    wait,
    active: override?.active ?? recipe.totalTime,
    totalWithWait: override?.totalWithWait ?? recipe.totalTime,
  };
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
  savedRecipeIds = [],
}) => {
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [activeImage, setActiveImage] = useState<string>(recipe.image);

  React.useEffect(() => {
    setActiveImage(recipe.image);
    setCheckedIngredients([]);
  }, [recipe.id, recipe.image]);

  const toggleIngredientCheck = (idx: number) => {
    setCheckedIngredients((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const otherRecipes = allRecipes.filter((r) => r.id !== recipe.id).slice(0, 3);
  const galleryImages = recipe.gallery && recipe.gallery.length > 0 ? recipe.gallery : [recipe.image];
  const times = extractRecipeTimes(recipe);
  const checkedCount = checkedIngredients.length;
  const totalCount = recipe.ingredients.length;
  const progressPct = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;

  return (
    <div className="font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-10">
        {/* 1. Breadcrumb */}
        <nav aria-label="Đường dẫn công thức" className="flex items-center gap-2 text-xs text-stone-500">
          <button
            type="button"
            onClick={onBackToRecipes}
            className="min-h-10 hover:text-[#971921] transition-colors"
          >
            Công thức
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          <span className="text-[#971921] font-medium">{recipe.categoryLabel}</span>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          <span className="text-stone-800 font-semibold truncate max-w-[200px] sm:max-w-none">
            {recipe.title}
          </span>
        </nav>

        {/* 2. Intro: Image Left + Info Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Recipe Image (no overlay badge) */}
          <div className="lg:col-span-6 space-y-3">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#FAF2E9]">
              <img
                src={activeImage}
                alt={recipe.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {galleryImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImage === img
                        ? 'border-[#971921] ring-2 ring-[#971921]/20'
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
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectProduct(recipe.productId)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#971921] hover:underline"
              >
                <span>Sản phẩm VIORA: {product?.name ?? recipe.productName}</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#8F1B20] leading-snug">
                {recipe.title}
              </h1>

              <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                {recipe.description}
              </p>
            </div>

            {/* Quick Info Stats with Icons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl bg-[#FFF8F3] p-4">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#971921] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="text-[11px] text-stone-500 block">Chuẩn bị</span>
                  <span className="font-semibold text-[#36231D] text-xs sm:text-sm">{times.prep}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Flame className="w-4 h-4 text-[#971921] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="text-[11px] text-stone-500 block">Chế biến</span>
                  <span className="font-semibold text-[#36231D] text-xs sm:text-sm">{times.cook}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ChefHat className="w-4 h-4 text-[#971921] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="text-[11px] text-stone-500 block">Độ khó</span>
                  <span className="font-semibold text-[#36231D] text-xs sm:text-sm">{recipe.difficulty}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#971921] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="text-[11px] text-stone-500 block">Khẩu phần</span>
                  <span className="font-semibold text-[#36231D] text-xs sm:text-sm">{recipe.servings}</span>
                </div>
              </div>

              {times.wait && (
                <div className="col-span-2 sm:col-span-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pt-2.5 border-t border-[#EAE4DF] text-xs">
                  <span className="inline-flex items-center gap-1.5 text-stone-600">
                    <Hourglass className="w-3.5 h-3.5 text-[#8A6220]" aria-hidden="true" />
                    <span>Ướp / chờ: <strong className="text-[#36231D]">{times.wait}</strong></span>
                  </span>
                  <span className="text-stone-500">
                    Thao tác: <strong className="text-[#36231D]">{times.active}</strong>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    Tổng (gồm chờ): <strong className="text-[#36231D]">{times.totalWithWait}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={(e) => onToggleSave(recipe.id, e)}
                className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                  isSaved
                    ? 'bg-[#971921] text-white hover:bg-[#7A131A]'
                    : 'bg-[#FFF8F3] text-[#36231D] border border-[#EAE4DF] hover:border-[#971921] hover:text-[#971921]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                <span>{isSaved ? 'Đã lưu công thức' : 'Lưu vào sổ tay'}</span>
              </button>

              <button
                type="button"
                onClick={() => onAskAiAboutDish(recipe)}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#FFF8F3] border border-[#971921]/30 px-5 text-sm font-semibold text-[#971921] transition-colors hover:bg-[#F7EAE0]"
              >
                <Bot className="w-4 h-4" aria-hidden="true" />
                <span>Hỏi Trợ lý VIORA</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Main Recipe Body: Ingredients (Left / Sticky on Desktop) + Steps (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
          {/* Ingredients Checklist */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-[#FFF8F3] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-sans text-lg font-bold text-[#8F1B20]">
                Nguyên liệu chuẩn bị
              </h2>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedIngredients([])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#971921] hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Đặt lại</span>
                </button>
              )}
            </div>

            {/* Prep Progress */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-stone-600">
                <span>Tiến độ chuẩn bị</span>
                <span className="font-semibold text-[#36231D]">
                  {checkedCount}/{totalCount} mục
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAE4DF]">
                <div
                  className="h-full rounded-full bg-[#971921] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Clean Divider Checklist */}
            <ul className="divide-y divide-[#EAE4DF]">
              {recipe.ingredients.map((ing, idx) => {
                const isChecked = checkedIngredients.includes(idx);
                return (
                  <li key={idx}>
                    <label className="flex items-start justify-between gap-3 py-2.5 cursor-pointer select-none text-sm">
                      <span className="flex items-start gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleIngredientCheck(idx)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            isChecked
                              ? 'border-[#971921] bg-[#971921] text-white'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3" />}
                        </span>
                        <span
                          className={`font-medium transition-colors ${
                            isChecked ? 'text-stone-400 line-through' : 'text-[#36231D]'
                          }`}
                        >
                          {ing.name}
                        </span>
                      </span>
                      <span className="shrink-0 text-right text-xs sm:text-sm font-semibold text-[#971921]">
                        {ing.amount}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            {/* Compact Product Link (no price) */}
            {product && (
              <div className="pt-3 border-t border-[#EAE4DF]">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product.id)}
                  className="flex w-full items-center gap-3 rounded-xl bg-white/80 p-3 text-left transition-colors hover:bg-white group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-11 w-11 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs sm:text-sm font-semibold text-[#36231D] group-hover:text-[#971921]">
                      {product.name}
                    </div>
                    <div className="text-xs text-stone-500">
                      {product.spec.replace(/^Khối lượng tịnh:\s*/i, '')}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#971921] transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </aside>

          {/* Steps & Unified Chef Tips */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-sans text-xl font-bold text-[#8F1B20] mb-4">
                Các bước thực hiện
              </h2>

              <ol className="divide-y divide-[#EAE4DF]">
                {recipe.steps.map((st) => (
                  <li key={st.stepNumber} className="flex gap-4 py-5 first:pt-2 last:pb-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#971921] text-sm font-bold text-white mt-0.5">
                      {st.stepNumber}
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <h3 className="font-sans text-base font-semibold text-[#36231D]">
                        {st.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-stone-700 leading-[1.75]">
                        {st.instruction}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Unified Mẹo nhỏ từ bếp VIORA */}
            {recipe.chefTips && recipe.chefTips.length > 0 && (
              <div className="rounded-2xl bg-[#FFF8EC] border border-[#C89B3C]/25 p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 font-sans text-sm sm:text-base font-bold text-[#8A6220]">
                  <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Mẹo nhỏ từ bếp VIORA</span>
                </div>
                <ul className="space-y-2 text-sm text-stone-700 leading-relaxed">
                  {recipe.chefTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6220]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. Related Recipes */}
      {otherRecipes.length > 0 && (
        <section className="border-t border-[#EAE4DF] bg-[#FFF8F3]/60 py-11 sm:py-12">
          <div className="shop-container">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="font-sans text-2xl font-bold tracking-tight text-[#971921] sm:text-3xl">
                Khám phá thêm món ngon
              </h2>
            </div>

            <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
              {otherRecipes.map((r) => (
                <RecipeCard
                  key={r.id}
                  recipe={r}
                  isSaved={savedRecipeIds.includes(r.id)}
                  onToggleSave={onToggleSave}
                  onSelect={onSelectRecipe}
                />
              ))}
            </div>

            <div className="mt-9 text-center">
              <a href="/cong-thuc" className="viora-home-recipe-all">
                <span>Xem tất cả công thức</span>
                <MoveRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};


