import test from 'node:test';
import assert from 'node:assert/strict';
import { validateConsultationForm } from './formValidation';
import { processChatInput } from './chatbotLogic';
import { PRODUCTS } from '../data/products';
import { COMBOS } from '../data/combos';
import { RECIPES } from '../data/recipes';

test('validateConsultationForm rejects empty inputs', () => {
  const result = validateConsultationForm({
    fullName: '',
    phone: '',
    email: '',
    interestedProducts: [],
    contactChannel: 'phone',
    note: '',
    agreedToPolicy: false,
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.agreedToPolicy);
});

test('validateConsultationForm accepts valid Vietnamese phone number and consent', () => {
  const result = validateConsultationForm({
    fullName: 'Nguyễn Văn A',
    phone: '0987654321',
    email: 'nguyenvana@gmail.com',
    interestedProducts: ['dau-gac-ep-lanh'],
    contactChannel: 'zalo',
    note: 'Cần tư vấn combo quà tết',
    agreedToPolicy: true,
  });

  assert.equal(result.isValid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test('validateConsultationForm flags invalid email and phone', () => {
  const result = validateConsultationForm({
    fullName: 'Trần Thị B',
    phone: '12345',
    email: 'invalid-email',
    interestedProducts: [],
    contactChannel: 'phone',
    note: '',
    agreedToPolicy: true,
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
});

test('processChatInput triggers explore_products flow correctly', () => {
  const { reply } = processChatInput('', {}, 'explore_products');
  assert.ok(reply.text.includes('Dầu Gấc Ép Lạnh'));
  assert.ok(reply.quickReplies && reply.quickReplies.length > 0);
});

test('processChatInput recommends recipe when product and dish category are provided', () => {
  const { reply } = processChatInput('', {}, 'dish_category_selected', 'thit-gac-tuoi:mon-chinh');
  assert.ok(reply.recipeRecommendation);
  assert.equal(reply.recipeRecommendation.id, 'xoi-gac-nuoc-cot-dua');
});

test('processChatInput responds to Tet 2027 gift box queries with Hộp Quà Tết 2027', () => {
  const { reply } = processChatInput('Tôi muốn xem hộp quà tết 2027', {});
  assert.ok(reply.text.includes('Hộp Quà Tết 2027'));
  assert.ok(reply.text.includes('Đinh Mùi 2027'));
  assert.ok(reply.quickReplies?.some(qr => qr.action === 'navigate_combos'));
});

test('explicit actions override keywords in product and consultation prompts', () => {
  for (const product of PRODUCTS) {
    const { reply } = processChatInput(`Gợi ý món ăn với ${product.name}`, {}, 'select_product_for_recipe', product.id);
    const expected = RECIPES.filter((r) => r.productId === product.id).map((r) => r.id);
    assert.deepEqual(reply.quickReplies?.map((item) => item.payload), expected);
  }
  const gifts = processChatInput('Hộp quà Tết', {}).reply;
  const request = gifts.quickReplies?.find((item) => item.action === 'contact_advisor');
  assert.ok(request);
  const result = processChatInput(request.label, {}, request.action).reply;
  assert.ok(result.quickReplies?.some((item) => item.action === 'navigate_contact'));
});

test('each recipe detail prompt and exact title return tips for that dish', () => {
  for (const recipe of RECIPES) {
    const result = processChatInput(`Mẹo nấu ${recipe.title}`, {}, 'recipe_tips', recipe.id).reply;
    assert.equal(result.recipeRecommendation?.id, recipe.id);
    assert.ok(result.text.includes(recipe.chefTips[0]));
    const typed = processChatInput(`Công thức ${recipe.title}`, {}).reply;
    assert.equal(typed.recipeRecommendation?.id, recipe.id);
  }
  assert.equal(processChatInput('Cach nau chao tom', {}).reply.recipeRecommendation?.id, 'chao-tom-hat-sen-dau-gac');
  assert.equal(processChatInput('nau chay', {}).reply.recipeRecommendation?.id, 'dau-hu-sot-nam-tuong-gac');
});

test('chatbot quotes current product and gift prices, names and stock', () => {
  const catalog = {
    products: [{ ...PRODUCTS[0], name: 'Dầu gấc mùa mới', expectedPrice: 123_000, stock: 0 }],
    combos: [{ ...COMBOS[0], name: 'Hộp quà mùa mới', price: 456_000 }],
  };
  const price = processChatInput('Gia dau gac bao nhieu?', {}, undefined, undefined, catalog).reply;
  assert.match(price.text, /Dầu gấc mùa mới.*123\.000₫.*Hết hàng/);
  assert.equal(price.recipeRecommendation, undefined);
  const combo = processChatInput('combo', {}, undefined, undefined, catalog).reply;
  assert.match(combo.text, /Hộp quà mùa mới.*456\.000₫/);
});

test('chatbot guides buyers to a Zalo consultation and keeps the chosen item', () => {
  const request = processChatInput('Tôi muốn mua dầu gấc', {}).reply;
  assert.match(request.text, /nhắn tin qua Zalo/);
  assert.equal(request.quickReplies?.find((item) => item.action === 'navigate_contact')?.payload, 'dau-gac-ep-lanh');
  const gift = processChatInput('tu van combo 02', {}).reply;
  assert.equal(gift.quickReplies?.find((item) => item.action === 'navigate_contact')?.payload, 'combo-2');
  const contact = processChatInput('tu van hop qua tet doanh nghiep', {}).reply;
  assert.ok(contact.quickReplies?.some((item) => item.action === 'navigate_contact'));
});

test('price follow-ups remember the most recent selection and distinguish Vietnamese phrases', () => {
  const oil = processChatInput('dầu gấc bao nhiêu?', {});
  const followUp = processChatInput('mình muốn tư vấn', oil.newContext).reply;
  assert.equal(followUp.quickReplies?.find((item) => item.action === 'navigate_contact')?.payload, 'dau-gac-ep-lanh');
  const gift = processChatInput('giá combo 03', oil.newContext);
  assert.match(gift.reply.text, /COMBO 03/);
  assert.doesNotMatch(gift.reply.text, /COMBO 02/);
  const help = processChatInput('tư vấn giúp mình', gift.newContext).reply;
  assert.equal(help.quickReplies?.find((item) => item.action === 'navigate_contact')?.payload, 'combo-3');
  const meal = processChatInput('nấu xôi gấc cho gia đình', {}).reply;
  assert.equal(meal.recipeRecommendation?.id, 'xoi-gac-nuoc-cot-dua');
});

