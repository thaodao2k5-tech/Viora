import type { ChatMessage, Combo, Product, Recipe } from '../types';
import { PRODUCTS } from '../data/products';
import { COMBOS } from '../data/combos';
import { RECIPES } from '../data/recipes';
import { normalizeSearch } from './filterAndSearch';
import { money } from '../store';

export interface ChatbotContext {
  selectedProduct?: string;
  selectedGift?: string;
  awaitingDishCategoryFor?: string;
}

type Choices = NonNullable<ChatMessage['quickReplies']>;
interface Catalog {
  products: Product[];
  combos: Combo[];
}

const productsLink = { label: 'Xem sản phẩm', action: 'navigate_products' };
const combosLink = { label: 'Xem hộp quà', action: 'navigate_combos' };
const contactLink = { label: 'Mở trang liên hệ', action: 'navigate_contact' };
const recipesLink = { label: 'Gợi ý món ăn', action: 'recommend_recipes' };
const consultationLink = { label: 'Cách mua sản phẩm', action: 'how_to_buy' };

const topics: Choices = [
  { label: 'Xem giá sản phẩm', action: 'explore_products' },
  { label: 'Hộp quà Tết 2027', action: 'explore_combos' },
  recipesLink, consultationLink, contactLink,
];

function currentTime() {
  return new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

export const INITIAL_BOT_MESSAGE: ChatMessage = {
  id: 'msg-welcome',
  sender: 'bot',
  text: 'Chào bạn! Bạn muốn xem giá, tìm công thức hay cần tư vấn qua Zalo?',
  timestamp: currentTime(),
  quickReplies: topics,
};

function describePrice(price: number, stock?: number | null) {
  return `${money(price)}${stock === 0 ? ' · Hết hàng' : ''}`;
}

// Keep the existing action payloads usable alongside direct recipe IDs.
const legacyKeys: Record<string, string> = {
  'mon-chinh': 'xoi-gac-nuoc-cot-dua', banh: 'banh-bao-gac-nhan-thit',
  flan: 'banh-flan-gac', 'yen-mach': 'chao-yen-mach-thit-bam-dau-gac',
  'an-dam': 'bot-an-dam-thit-heo-rau-ngot-dau-gac',
};

function recipeForChoice(payload = '') {
  const [productId, key] = payload.split(':');
  if (!key) return RECIPES.find((r) => r.id === payload);
  return RECIPES.find((r) => r.productId === productId &&
    (r.id === legacyKeys[key] || r.id.startsWith(`${key}-`)));
}

const aliases: Record<string, string[]> = {
  'dau-hu-sot-nam-tuong-gac': ['dau phu', 'chay'],
  'suon-sot-chua-ngot-tuong-gac': ['suon'],
  'xoi-gac-nuoc-cot-dua': ['xoi'],
  'canh-ga-nuong-tuong-gac': ['ga nuong'],
  'che-troi-nuoc-gac': ['troi nuoc'],
  'banh-flan-gac': ['flan'],
  'soda-gac-chanh-tuoi': ['soda'],
  'chao-yen-mach-thit-bam-dau-gac': ['yen mach'],
  'sup-khoai-tay-ca-rot-dau-gac': ['sup'],
  'tom-sot-bo-toi-tuong-gac': ['bo toi'],
};

export function processChatInput(
  rawInput: string,
  context: ChatbotContext,
  action?: string,
  payload?: string,
  { products, combos }: Catalog = { products: PRODUCTS, combos: COMBOS },
): { reply: ChatMessage; newContext: ChatbotContext } {
  const q = ` ${normalizeSearch(rawInput)} `;
  const has = (...phrases: string[]) => phrases.some((phrase) => q.includes(` ${phrase} `));
  const next = { ...context };
  const reply = (text: string, quickReplies: Choices, recipe?: Recipe) => {
    const message: ChatMessage = {
      id: `bot-${Date.now()}`, sender: 'bot', timestamp: currentTime(), text, quickReplies,
    };
    if (recipe) {
      message.recipeRecommendation = {
        id: recipe.id, title: recipe.title, image: recipe.image, time: recipe.totalTime || recipe.cookTime,
      };
    }
    return { reply: message, newContext: next };
  };

  const chooseProduct = () => reply(
    'Chọn nguyên liệu bạn đang có để xem món phù hợp.',
    [
      ...products.map((p) => ({ label: p.name, action: 'select_product_for_recipe', payload: p.id })),
      { label: 'Món ăn dặm', action: 'recipe_baby' },
      { label: 'Món tiệc & mâm cỗ', action: 'recipe_party' },
    ],
  );

  function listRecipes(product?: Product) {
    if (!product) return chooseProduct();
    next.selectedGift = undefined;
    next.selectedProduct = next.awaitingDishCategoryFor = product.id;
    return reply(`Bạn muốn nấu món nào với ${product.name}?`,
      RECIPES.filter((r) => r.productId === product.id)
        .map((r) => ({ label: r.title, action: 'recipe_tips', payload: r.id })));
  }

  function recommend(recipe?: Recipe) {
    if (!recipe) return chooseProduct();
    next.selectedGift = undefined;
    next.selectedProduct = recipe.productId;
    next.awaitingDishCategoryFor = undefined;
    const product = products.find((p) => p.id === recipe.productId);
    const choices: Choices = [{ label: 'Xem công thức', action: 'open_recipe', payload: recipe.id }];
    if (product) choices.push(
      { label: product.name, action: 'select_product', payload: product.id },
      { label: 'Nhận tư vấn qua Zalo', action: 'navigate_contact', payload: product.id },
    );
    choices.push(recipesLink);
    return reply([recipe.title, ...recipe.chefTips].join('\n\n'), choices, recipe);
  }

  const contact = (item?: Product | Combo) => reply(
    'Hãy để lại họ tên và số điện thoại Zalo tại trang Liên hệ. Bạn có thể chọn sản phẩm và ghi thêm số lượng hoặc câu hỏi. Nhân viên VIORA sẽ nhắn tin qua Zalo để tư vấn và chốt đơn cùng bạn.',
    [{ ...contactLink, payload: item?.id }, productsLink, combosLink],
  );
  function listGifts(gift?: Combo) {
    next.selectedProduct = undefined;
    next.selectedGift = gift?.id;
    const items = gift ? [gift] : combos;
    return reply(
      ['Hộp Quà Tết 2027 · Đinh Mùi 2027', ...items.map((c) =>
        `${c.code} · ${c.name} — ${describePrice(c.price, c.stock)}`)].join('\n\n'),
      [combosLink, { label: 'Tư vấn quà Tết doanh nghiệp', action: 'contact_advisor', payload: gift?.id }],
    );
  }
  function prices(items: Product[]) {
    next.selectedProduct = items.length === 1 ? items[0].id : undefined;
    next.selectedGift = undefined;
    return reply(
      items.map((p) => `${p.name} · ${describePrice(p.expectedPrice, p.stock)}`).join('\n') || 'Danh mục đang được cập nhật.',
      [...items.map((p) => ({ label: p.name, action: 'select_product', payload: p.id })), productsLink,
        { ...contactLink, payload: next.selectedProduct }],
    );
  }
  const party = () => reply(
    'Thử xôi gấc nước cốt dừa, bò kho gấc hoặc cánh gà nướng cho bữa tiệc gia đình.',
    [
      { label: 'Xôi gấc', action: 'open_recipe', payload: 'xoi-gac-nuoc-cot-dua' },
      { label: 'Bò kho gấc', action: 'open_recipe', payload: 'bo-kho-gac' },
      { label: 'Cánh gà nướng', action: 'open_recipe', payload: 'canh-ga-nuong-tuong-gac' },
    ],
    recipeForChoice('xoi-gac-nuoc-cot-dua'),
  );
  const baby = () => recommend(recipeForChoice('bot-an-dam-thit-heo-rau-ngot-dau-gac'));

  const previous = products.find((p) => p.id === context.selectedProduct);
  const previousGift = combos.find((c) => c.id === context.selectedGift);
  // Handle the selected action before interpreting its human-readable label.
  switch (action) {
    case 'contact_advisor': return contact(combos.find((c) => c.id === payload));
    case 'how_to_buy': return contact(previous ?? previousGift);
    case 'explore_combos': return listGifts();
    case 'explore_products': return prices(products);
    case 'recommend_recipes': return chooseProduct();
    case 'select_product_for_recipe': return listRecipes(products.find((p) => p.id === payload));
    case 'recipe_tips':
    case 'dish_category_selected': return recommend(recipeForChoice(payload));
    case 'recipe_baby': return baby();
    case 'recipe_party': return party();
  }

  if (has('chua benh', 'thuoc', 'dieu tri', 'di ung', 'lieu dung', 'an kieng')) {
    return reply('Trợ lý chỉ hướng dẫn nấu ăn và mua hàng. Bạn có thể xem thành phần trên nhãn và hỏi chuyên gia y tế về tình trạng của mình.', [productsLink, contactLink]);
  }
  const product = products.find((p) => has(normalizeSearch(p.name), normalizeSearch(p.categoryLabel), normalizeSearch(p.id), normalizeSearch(p.category)));
  const gift = combos.find((c) => has(normalizeSearch(c.name), normalizeSearch(c.code), normalizeSearch(c.id)));
  const wantsGifts = Boolean(gift) || has('combo', 'hop qua', 'qua tet', 'tet 2027', 'qua bieu');
  if (has('mua', 'dat hang', 'lien he', 'tu van', 'gap nguoi that', 'nhan vien', 'sdt', 'hotline', 'doanh nghiep', 'so luong lon', 'zalo', 'nhan tin')) {
    return contact(wantsGifts ? gift : product ?? previous ?? previousGift);
  }
  if (wantsGifts) return listGifts(gift);
  if ((has('gia') && !has('gia dinh', 'gia vi')) || has('bao nhieu tien', 'bao nhieu dong', 'bao nhieu mot')
    || (has('bao nhieu') && (product || previous || previousGift))) {
    if (previousGift && !product && !has('san pham', 'bang gia')) return listGifts(previousGift);
    const selected = product ?? (has('bang gia', 'cac san pham') ? undefined : previous);
    return prices(selected ? [selected] : products);
  }
  if (has('bao quan', 'cach dung', 'su dung')) {
    const selected = product ?? previous;
    if (!selected) return reply('Bạn muốn tìm hiểu sản phẩm nào? Mở trang sản phẩm để xem hướng dẫn.', [productsLink]);
    const details = has('bao quan') ? selected.storageInstructions : selected.usageSuggestions;
    return reply([selected.name, ...details].join('\n'), [{ label: 'Xem sản phẩm', action: 'select_product', payload: selected.id }]);
  }
  if (has('an dam', 'em be', 'cho be')) return baby();

  const dish = RECIPES.find((r) => has(normalizeSearch(r.title))) ??
    RECIPES.find((r) => has(normalizeSearch(r.title).split(' ').slice(0, 2).join(' '), ...(aliases[r.id] ?? [])));
  if (dish) return recommend(dish);
  if (has('tiec', 'mam co', 'dam gio', 'tet')) return party();
  if (product) return listRecipes(product);
  if (has('goi y', 'cong thuc', 'mon an', 'nau gi', 'mon khac')) return listRecipes(previous);
  if (has('san pham')) return prices(products);
  return reply('Bạn có thể hỏi “Giá dầu gấc bao nhiêu?”, “Cách nấu cháo tôm” hoặc chọn một chủ đề bên dưới.', topics);
}
