import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProducts, filterRecipes, searchGlobal, PRICE_RANGES } from './filterAndSearch';
import { PRODUCTS } from '../data/products';
import { COMBOS } from '../data/combos';
import { RECIPES } from '../data/recipes';
import { ARTICLES } from '../data/articles';

test('filterProducts returns all products with default options', () => {
  const result = filterProducts(PRODUCTS, {});
  assert.equal(result.length, 4);
});

test('filterProducts filters by category accurately', () => {
  const result = filterProducts(PRODUCTS, { category: 'dau-gac' });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'dau-gac-ep-lanh');
});

test('filterProducts sorts by price ascending and descending', () => {
  const asc = filterProducts(PRODUCTS, { sortBy: 'price-asc' });
  assert.ok(asc[0].expectedPrice <= asc[asc.length - 1].expectedPrice);

  const desc = filterProducts(PRODUCTS, { sortBy: 'price-desc' });
  assert.ok(desc[0].expectedPrice >= desc[desc.length - 1].expectedPrice);
});

test('filterRecipes filters by productId and category', () => {
  const xoiRecipes = filterRecipes(RECIPES, { productId: 'thit-gac-tuoi' });
  assert.ok(xoiRecipes.length >= 1);
  assert.ok(xoiRecipes.some((r) => r.id === 'xoi-gac-nuoc-cot-dua'));
});

test('searchGlobal matches queries across products, recipes and articles', () => {
  const results = searchGlobal('gấc', PRODUCTS, RECIPES, ARTICLES);
  assert.ok(results.totalCount > 0);
  assert.ok(results.products.length > 0);
  assert.ok(results.recipes.length > 0);
  assert.ok(results.articles.length > 0);
});

test('Vietnamese search works without accents and with decomposed Unicode', () => {
  const query = '  DAU    GAC   EP LANH  ';
  assert.equal(filterProducts(PRODUCTS, { query })[0].id, 'dau-gac-ep-lanh');
  const expected = filterRecipes(RECIPES, { query: 'đậu hũ'.normalize('NFD') });
  assert.ok(expected.some((r) => r.id === 'dau-hu-sot-nam-tuong-gac'));
  assert.deepEqual(filterRecipes(RECIPES, { query: 'dau hu' }), expected);
  assert.equal(searchGlobal('  ', PRODUCTS, RECIPES, ARTICLES, COMBOS).totalCount, 0);
});

test('global search includes all Tet gifts, exact codes and correct totals', () => {
  const search = (query: string) => searchGlobal(query, PRODUCTS, RECIPES, ARTICLES, COMBOS);
  const gifts = search('hop qua tet 2027');
  assert.equal(gifts.combos.length, COMBOS.length);
  assert.equal(gifts.totalCount, gifts.combos.length + gifts.articles.length + gifts.recipes.length + gifts.products.length);
  assert.deepEqual(search('combo 02').combos.map((c) => c.id), ['combo-2']);
  assert.deepEqual(search('combo-2').combos.map((c) => c.id), ['combo-2']);
});

test('price ranges cover current items and classify each boundary exactly once', () => {
  const ranges = PRICE_RANGES.slice(1);
  assert.ok(ranges.every((range) => filterProducts(PRODUCTS, range).length > 0));
  for (const expectedPrice of [99_999, 100_000, 180_000, 180_001]) {
    const item = { ...PRODUCTS[0], expectedPrice };
    assert.equal(ranges.flatMap((range) => filterProducts([item], range)).length, 1);
  }
});

test('saved filter never shows unsaved dishes, including when storage is empty', () => {
  assert.deepEqual(filterRecipes(RECIPES, { onlySaved: true }), []);
  const saved = [RECIPES[0].id];
  assert.deepEqual(filterRecipes(RECIPES, { onlySaved: true, savedIds: saved }), [RECIPES[0]]);
  assert.deepEqual(filterRecipes(RECIPES, { onlySaved: true, savedIds: saved, query: 'chao tom' }), []);
});
