import type { Article, Combo, Product, ProductCategory, Recipe, RecipeCategory } from '../types';

export function normalizeSearch(value: string): string {
  return value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function matches(query: string, ...fields: string[]) {
  return fields.some((field) => normalizeSearch(field).includes(query));
}

// Inclusive integer bounds keep the price groups disjoint at both limits.
export const PRICE_RANGES = [
  { label: 'Tất cả giá', minPrice: undefined, maxPrice: undefined },
  { label: 'Dưới 100.000đ', minPrice: undefined, maxPrice: 99_999 },
  { label: '100.000đ – 180.000đ', minPrice: 100_000, maxPrice: 180_000 },
  { label: 'Trên 180.000đ', minPrice: 180_001, maxPrice: undefined },
];

export interface ProductFilterOptions {
  query?: string;
  category?: ProductCategory | 'all';
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'name-asc' | 'price-asc' | 'price-desc' | 'default';
}

export function filterProducts(products: Product[], options: ProductFilterOptions): Product[] {
  let result = [...products];

  // 1. Text Query
  const q = normalizeSearch(options.query ?? '');
  if (q) {
    result = result.filter((p) =>
      matches(q, p.name, p.id, p.spec, p.categoryLabel, p.shortDescription, ...p.ingredients));
  }

  // 2. Category
  if (options.category && options.category !== 'all') {
    result = result.filter((p) => p.category === options.category);
  }

  // 3. Price Range
  if (typeof options.minPrice === 'number') {
    result = result.filter((p) => p.expectedPrice >= (options.minPrice ?? 0));
  }
  if (typeof options.maxPrice === 'number') {
    result = result.filter((p) => p.expectedPrice <= (options.maxPrice ?? Infinity));
  }

  // 4. Sort
  if (options.sortBy === 'name-asc') {
    result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  } else if (options.sortBy === 'price-asc') {
    result.sort((a, b) => a.expectedPrice - b.expectedPrice);
  } else if (options.sortBy === 'price-desc') {
    result.sort((a, b) => b.expectedPrice - a.expectedPrice);
  }

  return result;
}

export interface RecipeFilterOptions {
  query?: string;
  category?: RecipeCategory | 'all';
  productId?: string | 'all';
  savedIds?: string[];
  onlySaved?: boolean;
}

export function filterRecipes(recipes: Recipe[], options: RecipeFilterOptions): Recipe[] {
  let result = [...recipes];

  // 1. Only Saved
  if (options.onlySaved) {
    result = result.filter((r) => options.savedIds?.includes(r.id));
  }

  // 2. Query
  const q = normalizeSearch(options.query ?? '');
  if (q) {
    result = result.filter((r) =>
      matches(q, r.title, r.description, r.productName, ...r.tags, ...r.ingredients.map((i) => i.name)));
  }

  // 3. Recipe Category
  if (options.category && options.category !== 'all') {
    result = result.filter((r) => r.category === options.category);
  }

  // 4. Product Used
  if (options.productId && options.productId !== 'all') {
    result = result.filter((r) => r.productId === options.productId);
  }

  return result;
}

export interface GlobalSearchResults {
  products: Product[];
  combos: Combo[];
  recipes: Recipe[];
  articles: Article[];
  totalCount: number;
}

export function searchGlobal(
  query: string,
  products: Product[],
  recipes: Recipe[],
  articles: Article[],
  combos: Combo[] = []
): GlobalSearchResults {
  const q = normalizeSearch(query);
  if (!q) {
    return { products: [], combos: [], recipes: [], articles: [], totalCount: 0 };
  }

  const matchedProducts = filterProducts(products, { query: q });
  const matchedCombos = combos.filter((c) =>
    matches(q, c.id, c.code, c.name, c.tagline, c.description, 'Hộp quà Tết 2027', ...c.items.map((i) => i.name)));
  const matchedRecipes = filterRecipes(recipes, { query: q });
  const matchedArticles = articles.filter((a) => matches(q, a.title, a.summary, a.categoryLabel));

  return {
    products: matchedProducts,
    combos: matchedCombos,
    recipes: matchedRecipes,
    articles: matchedArticles,
    totalCount: matchedProducts.length + matchedCombos.length + matchedRecipes.length + matchedArticles.length,
  };
}
