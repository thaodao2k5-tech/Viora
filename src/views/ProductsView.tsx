import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { filterProducts, PRICE_RANGES } from '../utils/filterAndSearch';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ArrowUpDown,
} from 'lucide-react';

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'dau-gac', label: 'Dầu gấc' },
  { id: 'tuong-gac', label: 'Tương gấc' },
  { id: 'thit-gac', label: 'Thịt gấc tươi' },
  { id: 'gac-co-dac', label: 'Gấc cô đặc' },
] as const;

const chipClass = 'px-3 py-2 rounded-lg font-medium transition-colors text-stone-700 bg-[#FFF8F3] hover:bg-[#FBE9DF] aria-pressed:bg-[#B62429] aria-pressed:text-white';

interface ProductsViewProps {
  products: Product[];
  onSelectProduct: (productId: string) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({ products, onSelectProduct }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [priceIndex, setPriceIndex] = useState(0);
  const [sortBy, setSortBy] = useState<'name-asc' | 'price-asc' | 'price-desc' | 'default'>('default');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const { minPrice, maxPrice } = PRICE_RANGES[priceIndex];

  const filteredProducts = useMemo(() => {
    return filterProducts(products, {
      query: searchQuery,
      category: selectedCategory,
      minPrice,
      maxPrice,
      sortBy,
    });
  }, [products, searchQuery, selectedCategory, minPrice, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceIndex(0);
    setSortBy('default');
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    priceIndex !== 0 ||
    sortBy !== 'default';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-[#B62429] uppercase tracking-widest">
          Sản phẩm thiên nhiên
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">
          Danh Mục Sản Phẩm VIORA
        </h1>
        <p className="text-stone-600 text-sm">
          Các dòng sản phẩm nguyên chất từ quả gấc Việt với quy cách đóng gói tiện dụng, bảo toàn tối
          đa vi chất và màu sắc tự nhiên.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-[#EAE4DF] p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Tìm sản phẩm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên sản phẩm hoặc từ khóa..."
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

          {/* Sort Control */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white border border-[#EAE4DF] rounded-xl px-3 py-2 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-500" />
              <span className="text-stone-500 shrink-0">Sắp xếp:</span>
              <select
                aria-label="Sắp xếp sản phẩm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent font-medium text-stone-800 outline-none cursor-pointer pr-1"
              >
                <option value="default">Mặc định</option>
                <option value="name-asc">Tên A – Z</option>
                <option value="price-asc">Giá tăng dần</option>
                <option value="price-desc">Giá giảm dần</option>
              </select>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              type="button"
              aria-expanded={isMobileFilterOpen}
              aria-controls="product-filters"
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="md:hidden flex items-center gap-1.5 bg-[#FFF8F3] text-[#B62429] border border-[#B62429]/30 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Bộ lọc</span>
            </button>
          </div>
        </div>

        <div
          id="product-filters"
          className={`${isMobileFilterOpen ? 'flex' : 'hidden'} md:flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#EAE4DF]/60 text-xs`}
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-stone-600 font-medium">Loại sản phẩm</span>
            {categories.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={selectedCategory === id}
                onClick={() => setSelectedCategory(id)}
                className={chipClass}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-stone-600 font-medium">Mức giá</span>
            {PRICE_RANGES.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={priceIndex === index}
                onClick={() => setPriceIndex(index)}
                className={chipClass}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters & Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span role="status" className="font-semibold text-stone-800">
              Hiển thị {filteredProducts.length} sản phẩm
            </span>

            {selectedCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="bg-[#FFF8F3] text-[#B62429] border border-[#B62429]/30 px-2.5 py-1 rounded-full flex items-center gap-1"
              >
                <span className="sr-only">Bỏ lọc </span>
                {categories.find((category) => category.id === selectedCategory)?.label}
                <X className="w-3 h-3" />
              </button>
            )}
            {priceIndex !== 0 && (
              <button
                type="button"
                onClick={() => setPriceIndex(0)}
                className="bg-[#FFF8F3] text-[#B62429] border border-[#B62429]/30 px-2.5 py-1 rounded-full flex items-center gap-1"
              >
                <span className="sr-only">Bỏ lọc </span>
                {PRICE_RANGES[priceIndex].label}
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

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

      {/* Product List */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#EAE4DF] p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF8F3] text-[#B62429] flex items-center justify-center">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-lg text-stone-900">Không tìm thấy sản phẩm phù hợp</h3>
          <p className="text-stone-500 text-sm">
            Rất tiếc, không có sản phẩm nào khớp với tiêu chí lọc hiện tại của bạn.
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
