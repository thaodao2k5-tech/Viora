import React, { useState, useMemo } from 'react';
import { Article, ArticleCategory } from '../types';
import { ArticleCard } from '../components/ArticleCard';
import { BookOpen, RotateCcw, Search, X } from 'lucide-react';

const articleCategories: { id: ArticleCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'kien-thuc', label: 'Kiến thức về gấc' },
  { id: 'nau-an', label: 'Ứng dụng trong nấu ăn' },
  { id: 'bao-quan', label: 'Sử dụng & bảo quản' },
  { id: 'cau-chuyen', label: 'Câu chuyện VIORA' },
];

const chipClass =
  'px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors text-[#36231D] bg-[#FFF8F3] border border-[#EAE4DF] hover:border-[#971921]/40 hover:text-[#971921] aria-pressed:bg-[#971921] aria-pressed:text-white aria-pressed:border-[#971921]';

interface ArticlesViewProps {
  articles: Article[];
  onSelectArticle: (articleId: string) => void;
}

export const ArticlesView: React.FC<ArticlesViewProps> = ({ articles, onSelectArticle }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');

  const filteredArticles = useMemo(() => {
    let result = [...articles];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.categoryLabel.toLowerCase().includes(q),
      );
    }
    if (selectedCategory !== 'all') {
      result = result.filter((a) => a.category === selectedCategory);
    }
    return result;
  }, [articles, searchQuery, selectedCategory]);

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-[#971921]">
          Góc bếp VIORA
        </h1>
      </div>

      {/* Category Pills + Compact Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Chủ đề bài viết">
          {articleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={chipClass}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            aria-label="Tìm kiếm bài viết"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm bài viết..."
            className="w-full bg-[#FFF8F3]/70 focus:bg-white border border-[#EAE4DF] focus:border-[#971921] rounded-full pl-9 pr-9 py-2 text-xs sm:text-sm text-stone-900 outline-none transition-colors"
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

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} onSelect={onSelectArticle} />
          ))}
        </div>
      ) : (
        <div className="bg-[#FFF8F3] rounded-2xl p-10 text-center max-w-md mx-auto space-y-3.5">
          <div className="w-14 h-14 mx-auto rounded-full bg-white text-[#971921] flex items-center justify-center">
            <BookOpen className="w-7 h-7" />
          </div>
          <h3 className="font-bold text-lg text-[#36231D]">Không tìm thấy bài viết</h3>
          <p className="text-stone-600 text-sm">
            Thử tìm với từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ bài viết.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="inline-flex items-center gap-2 bg-[#971921] hover:bg-[#7A131A] text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Đặt lại</span>
          </button>
        </div>
      )}
    </div>
  );
};
