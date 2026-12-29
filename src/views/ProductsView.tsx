import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { filterProducts, PRICE_RANGES } from '../utils/filterAndSearch';
import { Search, X, RotateCcw } from 'lucide-react';

const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'dau-gac', label: 'Dầu gấc' },
  { id: 'tuong-gac', label: 'Tương gấc' },
  { id: 'thit-gac', label: 'Thịt gấc tươi' },
  { id: 'gac-co-dac', label: 'Gấc cô đặc' },
] as const;

const chipClass =
  'px-4 py-2 rounded-full text-sm font-medium transition-colors text-[#36231D] bg-[#FFF8F3] border border-[#EAE4DF] hover:border-[#971921]/40 hover:text-[#971921] aria-pressed:bg-[#971921] aria-pressed:text-white aria-pressed:border-[#971921]';

interface ProductsViewProps {
  products: Product[];
  onSelectProduct: (productId: string) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({ products, onSelectProduct }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [priceIndex, setPriceIndex] = useState(0);
  const [sortBy, setSortBy] = useState<'name-asc' | 'price-asc' | 'price-desc' | 'default'>('default');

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-[#971921]">
          Khám phá sản phẩm VIORA
        </h1>
      </div>

      {/* Category Tabs + Compact Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Danh mục sản phẩm">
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

        <div className="relative w-full md:w-64 shrink-0">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            aria-label="Tìm sản phẩm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm sản phẩm..."
            className="w-full bg-[#FFF8F3]/70 focus:bg-white border border-[#EAE4DF] focus:border-[#971921] rounded-full pl-9 pr-9 py-2 text-sm text-stone-900 outline-none transition-colors"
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
      </div>

      {/* Product List */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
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
