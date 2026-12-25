import { RECIPES } from '../data/recipes';

const key = 'viora_saved_recipes_v1';
export function getSavedRecipeIds():string[] {
  try {
    const parsed:unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if(!Array.isArray(parsed)) return [];
    return RECIPES.filter(r=>parsed.includes(r.id)).map(r=>r.id);
  } catch {
    return [];
  }
}

export function saveRecipeIds(ids:string[]) {
  try {
    localStorage.setItem(key,JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}
