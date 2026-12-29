import React, { useState } from 'react';
import { Recipe } from '../types';
import { Bookmark, ChefHat, Clock } from 'lucide-react';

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
    <article
      onClick={() => onSelect(recipe.id)}
      className="viora-home-recipe font-sans"
    >
      <div className="viora-home-recipe-media" style={{ aspectRatio: '4 / 3' }}>
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF2E9] text-stone-400">
            <ChefHat className="mb-1 h-8 w-8 text-stone-300" />
            <span className="text-xs">Ảnh món ăn</span>
          </div>
        ) : (
          <img
            src={recipe.image}
            alt={recipe.title}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(recipe.id, e);
          }}
          aria-label={isSaved ? `Bỏ lưu công thức ${recipe.title}` : `Lưu công thức ${recipe.title}`}
          className={`viora-home-recipe-save${isSaved ? ' is-saved' : ''}`}
        >
          <Bookmark size={15} className={isSaved ? 'fill-current' : ''} />
        </button>
      </div>

      <div className="viora-home-recipe-body">
        <h3 className="viora-home-recipe-title !text-[17px] lg:!text-[18px]">
          <button
            type="button"
            className="text-left"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(recipe.id);
            }}
          >
            {recipe.title}
          </button>
        </h3>

        <div className="viora-home-recipe-meta">
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Clock size={13} aria-hidden="true" />
            {recipe.totalTime}
          </span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">{recipe.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">{recipe.servings}</span>
        </div>
      </div>
    </article>
  );
};
