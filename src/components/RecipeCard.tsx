import React, { useState } from 'react';
import { Recipe } from '../types';
import { Clock, ChefHat, Bookmark, Heart } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  isSaved: boolean;
  onToggleSave: (recipeId: string, e: React.MouseEvent) => void;
  onSelect: (recipeId: string) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  isSaved,
  onToggleSave,
  onSelect,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={() => onSelect(recipe.id)}
      className="group bg-white rounded-2xl border border-[#EAE4DF] overflow-hidden hover:border-[#B62429]/40 hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer relative"
    >
      {/* Save Button */}
      <button
        type="button"
        onClick={(e) => onToggleSave(recipe.id, e)}
        aria-label={isSaved ? `Bỏ lưu công thức ${recipe.title}` : `Lưu công thức ${recipe.title}`}
        className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-sm ${
          isSaved
            ? 'bg-[#B62429] text-white hover:bg-[#8F1B20]'
            : 'bg-white/85 text-stone-600 hover:text-[#B62429] hover:bg-white'
        }`}
      >
        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
      </button>

      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
        {recipe.categoryLabel}
      </div>

      {/* Image container */}
      <div className="relative aspect-[16/10] w-full bg-stone-100 overflow-hidden">
        {imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-stone-400 bg-stone-100">
            <ChefHat className="w-8 h-8 mb-1 text-stone-300" />
            <span className="text-xs">Ảnh món ăn</span>
          </div>
        ) : (
          <img
            src={recipe.image}
            alt={recipe.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Product Tag */}
          <div className="inline-block text-xs font-medium text-[#B62429] bg-[#FFF8F3] px-2.5 py-1 rounded-md mb-2">
            {recipe.productName}
          </div>

          <h3 className="font-bold text-base text-stone-900 group-hover:text-[#B62429] transition-colors line-clamp-2 leading-snug mb-2">
            <button type="button" className="text-left" onClick={(event) => { event.stopPropagation(); onSelect(recipe.id); }}>{recipe.title}</button>
          </h3>

          <p className="text-stone-600 text-xs line-clamp-2 leading-relaxed mb-4">
            {recipe.description}
          </p>
        </div>

        {/* Metadata footer */}
        <div className="pt-3 border-t border-[#EAE4DF]/70 flex items-center justify-between text-xs text-stone-500">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            <span>{recipe.totalTime}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                recipe.difficulty === 'Dễ'
                  ? 'bg-emerald-50 text-emerald-700'
                  : recipe.difficulty === 'Trung bình'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {recipe.difficulty}
            </span>
            <span>• {recipe.servings}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
