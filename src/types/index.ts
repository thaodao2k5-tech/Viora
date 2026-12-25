export type ProductCategory = 'dau-gac' | 'tuong-gac' | 'thit-gac' | 'gac-co-dac';

export interface Product {
  stock?: number | null;
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  categoryLabel: string;
  spec: string;
  expectedPrice: number;
  expectedPriceFormatted: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  badge?: string;
  ingredients: string[];
  usageSuggestions: string[];
  storageInstructions: string[];
  originInfo: string;
  relatedRecipeIds: string[];
  faqs: { question: string; answer: string }[];
}

export interface Combo {
  stock?: number | null;
  id: string;
  name: string;
  code: string;
  price: number;
  priceFormatted: string;
  image: string;
  tagline: string;
  description: string;
  items: { name: string; quantity: string }[];
  highlights: string[];
  bestFor: string;
}

export type RecipeCategory = 'mon-chinh' | 'an-nhe' | 'banh-trang-mieng' | 'do-uong';

export interface RecipeIngredient {
  name: string;
  amount: string;
}

export interface RecipeStep {
  stepNumber: number;
  title: string;
  instruction: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: RecipeCategory;
  categoryLabel: string;
  image: string;
  gallery?: string[];
  productId: string;
  productName: string;
  prepTime: string;
  cookTime: string;
  totalTime: string;
  servings: string;
  difficulty: 'Dễ' | 'Trung bình' | 'Cầu kỳ';
  description: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  chefTips: string[];
  tags: string[];
}

export type ArticleCategory = 'kien-thuc' | 'nau-an' | 'bao-quan' | 'cau-chuyen';

export interface ArticleContentSection {
  heading?: string;
  paragraphs: string[];
}

export interface Article {
  id: string;
  title: string;
  category: ArticleCategory;
  categoryLabel: string;
  slug: string;
  image: string;
  summary: string;
  date: string;
  readTime: string;
  content: ArticleContentSection[];
  references?: string[];
  relatedProductIds: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  relatedProductId?: string;
}

export interface ConsultationFormData {
  fullName: string;
  phone: string;
  email: string;
  interestedProducts: string[];
  contactChannel: 'phone' | 'zalo';
  note: string;
  agreedToPolicy: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  quickReplies?: { label: string; action: string; payload?: string }[];
  recipeRecommendation?: {
    id: string;
    title: string;
    image: string;
    time: string;
  };
  productRecommendation?: {
    id: string;
    name: string;
    image: string;
    spec: string;
  };
}

export type CurrentPage =
  | 'admin'
  | 'policies'
  | 'saved'
  | 'not-found'
  | 'home'
  | 'products'
  | 'product-detail'
  | 'recipes'
  | 'recipe-detail'
  | 'combos'
  | 'articles'
  | 'article-detail'
  | 'about'
  | 'contact'
  | 'faq';
