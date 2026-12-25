import React, { useState, useMemo } from 'react';
import { Recipe, RecipeCategory } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import { filterRecipes } from '../utils/filterAndSearch';
import {
  Search,
  Bookmark,
  Utensils,
  X,
  RotateCcw,
  BookMarked,
} from 'lucide-react';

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
  const [selectedProduct, setSelectedProduct] = useState<string | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory | 'all'>('all');
  const [localSavedOnly, setLocalSavedOnly] = useState(initialShowSaved);
  const showSavedOnly = onShowSavedChange ? initialShowSaved : localSavedOnly;
  const setShowSavedOnly = onShowSavedChange ?? setLocalSavedOnly;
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

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedProduct('all');
    setSelectedCategory('all');
    if (showSavedOnly) setShowSavedOnly(false);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedProduct !== 'all' ||
    selectedCategory !== 'all' ||
    showSavedOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-[#B62429] uppercase tracking-widest">
          Sổ tay ẩm thực
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">
          Thư Viện Công Thức Món Ngon
        </h1>
        <p className="text-stone-600 text-sm">
          Khám phá những món ăn truyền thống và hiện đại với màu sắc đỏ tươi tự nhiên cùng hương vị
          thanh lành từ các dòng sản phẩm gấc VIORA.
        </p>
      </div>

      {/* Main Mode Tabs: Tất cả công thức VS Công thức đã lưu */}
      <div className="flex justify-center">
        <div className="inline-flex bg-stone-100 p-1 rounded-2xl border border-stone-200">
          <button
            type="button"
            aria-pressed={!showSavedOnly}
            onClick={() => setShowSavedOnly(false)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              !showSavedOnly
                ? 'bg-white text-[#B62429] shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Tất cả công thức ({recipes.length})</span>
          </button>

          <button
            type="button"
            aria-pressed={showSavedOnly}
            onClick={() => setShowSavedOnly(true)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              showSavedOnly
                ? 'bg-[#B62429] text-white shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Công thức đã lưu ({savedCount})</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-[#EAE4DF] p-4 sm:p-5 shadow-sm space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Tìm công thức"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên món (xôi gấc, sườn rim, súp, bánh bao...)"
            className="w-full bg-[#FFF8F3]/60 focus:bg-white border border-[#EAE4DF] focus:border-[#B62429] rounded-xl pl-10 pr-10 py-2.5 text-sm text-stone-900 outline-none transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Xóa từ khóa"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter categories */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[#EAE4DF]/60 text-xs">
          {/* By Dish Category */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-stone-500 font-medium">Loại món:</span>
            {([
              { id: 'all', label: 'Tất cả' },
              { id: 'mon-chinh', label: 'Món chính' },
              { id: 'an-nhe', label: 'Món ăn nhẹ' },
              { id: 'banh-trang-mieng', label: 'Bánh & tráng miệng' },
              { id: 'do-uong', label: 'Đồ uống' },
            ] as const).map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#B62429] text-white shadow-sm'
                    : 'bg-[#FFF8F3] hover:bg-[#FBE9DF] text-stone-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* By Gac Product Used */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-stone-500 font-medium">Sản phẩm gấc:</span>
            {[
              { id: 'all', label: 'Tất cả sản phẩm' },
              { id: 'thit-gac-tuoi', label: 'Thịt gấc tươi' },
              { id: 'dau-gac-ep-lanh', label: 'Dầu gấc' },
              { id: 'tuong-ot-gac', label: 'Tương gấc cay' },
              { id: 'gac-co-dac', label: 'Gấc cô đặc' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={selectedProduct === p.id}
                onClick={() => setSelectedProduct(p.id)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  selectedProduct === p.id
                    ? 'bg-[#B62429] text-white shadow-sm'
                    : 'bg-[#FFF8F3] hover:bg-[#FBE9DF] text-stone-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Counter & Clear Filter */}
        <div className="flex items-center justify-between pt-2 text-xs">
          <span role="status" className="font-semibold text-stone-800">
            Hiển thị {filteredRecipes.length} công thức
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-[#B62429] hover:underline font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Xóa bộ lọc</span>
            </button>
          )}
        </div>
      </div>

      {/* Recipe Grid */}
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isSaved={savedRecipeIds.includes(recipe.id)}
              onToggleSave={onToggleSaveRecipe}
              onSelect={onSelectRecipe}
            />
          ))}
        </div>
      ) : showSavedOnly && savedCount === 0 ? (
        /* Empty state specifically for Saved recipes */
        <div className="bg-white rounded-3xl border border-[#EAE4DF] p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF8F3] text-[#B62429] flex items-center justify-center">
            <BookMarked className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-lg text-stone-900">Bạn chưa lưu công thức nào</h3>
          <p className="text-stone-500 text-sm">
            Nhấn vào biểu tượng đánh dấu trên mỗi thẻ công thức để lưu lại món ăn bạn yêu thích và
            xem lại tiện lợi bất kỳ lúc nào.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 bg-[#B62429] hover:bg-[#8F1B20] text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <Utensils className="w-4 h-4" />
            <span>Khám phá công thức ngay</span>
          </button>
        </div>
      ) : (
        /* Empty state for search */
        <div className="bg-white rounded-3xl border border-[#EAE4DF] p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF8F3] text-[#B62429] flex items-center justify-center">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-lg text-stone-900">Không tìm thấy công thức</h3>
          <p className="text-stone-500 text-sm">
            Thử tìm kiếm với tên nguyên liệu khác hoặc làm mới bộ lọc.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 bg-[#B62429] hover:bg-[#8F1B20] text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Đặt lại bộ lọc</span>
          </button>
        </div>
      )}

    </div>
  );
};
