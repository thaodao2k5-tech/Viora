import React, { useState, useMemo } from 'react';
import { Recipe, RecipeCategory } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import { filterRecipes } from '../utils/filterAndSearch';
import {
  Bookmark,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Utensils,
  X,
} from 'lucide-react';

const PAGE_SIZE = 12;

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'mon-chinh', label: 'Món chính' },
  { id: 'an-nhe', label: 'Món ăn nhẹ' },
  { id: 'banh-trang-mieng', label: 'Bánh & tráng miệng' },
  { id: 'do-uong', label: 'Đồ uống' },
] as const;

const productOptions = [
  { id: 'all', label: 'Tất cả sản phẩm' },
  { id: 'thit-gac-tuoi', label: 'Thịt gấc tươi' },
  { id: 'dau-gac-ep-lanh', label: 'Dầu gấc' },
  { id: 'tuong-ot-gac', label: 'Tương gấc cay' },
  { id: 'gac-co-dac', label: 'Gấc cô đặc' },
] as const;

const chipClass =
  'px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors text-[#36231D] bg-[#FFF8F3] border border-[#EAE4DF] hover:border-[#971921]/40 hover:text-[#971921] aria-pressed:bg-[#971921] aria-pressed:text-white aria-pressed:border-[#971921]';

interface RecipesViewProps {
  recipes: Recipe[];
  savedRecipeIds: string[];
  onToggleSaveRecipe: (id: string, e: React.MouseEvent) => void;
  onSelectRecipe: (recipeId: string) => void;
  initialShowSaved?: boolean;
  onShowSavedChange?: (saved: boolean) => void;
}

export const RecipesView: React.FC<RecipesViewProps> = ({
  recipes,
  savedRecipeIds,
  onToggleSaveRecipe,
  onSelectRecipe,
  initialShowSaved = false,
  onShowSavedChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<string | 'all'>(() => {
    const param = new URLSearchParams(window.location.search).get('san-pham');
    return param || 'all';
  });
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory | 'all'>('all');
  const [localSavedOnly, setLocalSavedOnly] = useState(initialShowSaved);
  const [currentPage, setCurrentPage] = useState(1);

  const showSavedOnly = onShowSavedChange ? initialShowSaved : localSavedOnly;
  const setShowSavedOnly = (next: boolean) => {
    setCurrentPage(1);
    if (onShowSavedChange) onShowSavedChange(next);
    else setLocalSavedOnly(next);
  };

  const savedCount = recipes.filter((recipe) => savedRecipeIds.includes(recipe.id)).length;

  const filteredRecipes = useMemo(() => {
    return filterRecipes(recipes, {
      query: searchQuery,
      category: selectedCategory,
      productId: selectedProduct,
      savedIds: savedRecipeIds,
      onlySaved: showSavedOnly,
    });
  }, [recipes, searchQuery, selectedCategory, selectedProduct, savedRecipeIds, showSavedOnly]);

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedRecipes = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredRecipes.slice(start, start + PAGE_SIZE);
  }, [filteredRecipes, safePage]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedProduct('all');
    setSelectedCategory('all');
    setCurrentPage(1);
    if (showSavedOnly) setShowSavedOnly(false);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 space-y-7">
      {/* Header & Mode Switch */}
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-[#971921]">
          Món ngon cùng VIORA
        </h1>

        <div className="inline-flex rounded-full bg-[#FFF8F3] p-1 border border-[#EAE4DF]">
          <button
            type="button"
            aria-pressed={!showSavedOnly}
            onClick={() => setShowSavedOnly(false)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              !showSavedOnly
                ? 'bg-[#971921] text-white'
                : 'text-[#36231D] hover:text-[#971921]'
            }`}
          >
            <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tất cả công thức ({recipes.length})</span>
          </button>

          <button
            type="button"
            aria-pressed={showSavedOnly}
            onClick={() => setShowSavedOnly(true)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              showSavedOnly
                ? 'bg-[#971921] text-white'
                : 'text-[#36231D] hover:text-[#971921]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Công thức đã lưu ({savedCount})</span>
          </button>
        </div>
      </div>

      {/* Clean Filter Bar (No heavy box/shadow) */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Pills */}
        <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Loại món">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setCurrentPage(1);
              }}
              className={chipClass}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Dropdown + Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <select
            aria-label="Lọc theo sản phẩm VIORA"
            value={selectedProduct}
            onChange={(e) => {
              setSelectedProduct(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-full border border-[#EAE4DF] bg-[#FFF8F3] px-4 py-2 text-xs sm:text-sm font-medium text-[#36231D] outline-none focus:border-[#971921] cursor-pointer"
          >
            {productOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              aria-label="Tìm công thức"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Tìm công thức..."
              className="w-full bg-[#FFF8F3]/70 focus:bg-white border border-[#EAE4DF] focus:border-[#971921] rounded-full pl-9 pr-9 py-2 text-xs sm:text-sm text-stone-900 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Xóa từ khóa"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Recipe Grid */}
      {pagedRecipes.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {pagedRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isSaved={savedRecipeIds.includes(recipe.id)}
                onToggleSave={onToggleSaveRecipe}
                onSelect={onSelectRecipe}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Phân trang công thức" className="flex items-center justify-center gap-1.5 pt-4">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => goToPage(safePage - 1)}
                aria-label="Trang trước"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE4DF] text-[#36231D] transition-colors hover:border-[#971921] hover:text-[#971921] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft size={17} />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  aria-current={safePage === page ? 'page' : undefined}
                  onClick={() => goToPage(page)}
                  className={`inline-flex h-10 min-w-10 px-3 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                    safePage === page
                      ? 'bg-[#971921] text-white'
                      : 'border border-[#EAE4DF] text-[#36231D] hover:border-[#971921] hover:text-[#971921]'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => goToPage(safePage + 1)}
                aria-label="Trang sau"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE4DF] text-[#36231D] transition-colors hover:border-[#971921] hover:text-[#971921] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronRight size={17} />
              </button>
            </nav>
          )}
        </>
      ) : showSavedOnly && savedCount === 0 ? (
        <div className="bg-[#FFF8F3] rounded-2xl p-10 text-center max-w-md mx-auto space-y-3.5">
          <div className="w-14 h-14 mx-auto rounded-full bg-white text-[#971921] flex items-center justify-center">
            <BookMarked className="w-7 h-7" />
          </div>
          <h3 className="font-bold text-lg text-[#36231D]">Bạn chưa lưu công thức nào</h3>
          <p className="text-stone-600 text-sm">
            Nhấn biểu tượng đánh dấu trên mỗi món để lưu lại công thức yêu thích của bạn.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 bg-[#971921] hover:bg-[#7A131A] text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
          >
            <Utensils className="w-4 h-4" />
            <span>Khám phá công thức ngay</span>
          </button>
        </div>
      ) : (
        <div className="bg-[#FFF8F3] rounded-2xl p-10 text-center max-w-md mx-auto space-y-3.5">
          <div className="w-14 h-14 mx-auto rounded-full bg-white text-[#971921] flex items-center justify-center">
            <Search className="w-7 h-7" />
          </div>
          <h3 className="font-bold text-lg text-[#36231D]">Không tìm thấy công thức</h3>
          <p className="text-stone-600 text-sm">
            Thử tìm kiếm với tên món khác hoặc đặt lại bộ lọc.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 bg-[#971921] hover:bg-[#7A131A] text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Đặt lại bộ lọc</span>
          </button>
        </div>
      )}
    </div>
  );
};
