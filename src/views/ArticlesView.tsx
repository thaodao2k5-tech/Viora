import React, { useState, useMemo } from 'react';
import { Article, ArticleCategory } from '../types';
import { ArticleCard } from '../components/ArticleCard';
import { Search, X, RotateCcw, BookOpen } from 'lucide-react';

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
          a.categoryLabel.toLowerCase().includes(q)
      );
    }
    if (selectedCategory !== 'all') {
      result = result.filter((a) => a.category === selectedCategory);
    }
    return result;
  }, [articles, searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-[#B62429] uppercase tracking-widest">
          Góc chuyên môn & Cảm hứng
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">
          Tin Tức & Kiến Thức Về Gấc
        </h1>
        <p className="text-stone-600 text-sm">
          Tổng hợp những hiểu biết khoa học, mẹo chế biến ẩm thực và câu chuyện thương hiệu VIORA
          đồng hành cùng bữa cơm gia đình.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-[#EAE4DF] p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm bài viết..."
              className="w-full bg-[#FFF8F3]/60 focus:bg-white border border-[#EAE4DF] focus:border-[#B62429] rounded-xl pl-10 pr-10 py-2.5 text-sm text-stone-900 outline-none transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-[#EAE4DF]/60 text-xs">
          <span className="text-stone-500 font-medium">Chủ đề:</span>
          {[
            { id: 'all', label: 'Tất cả' },
            { id: 'kien-thuc', label: 'Kiến thức về gấc' },
            { id: 'nau-an', label: 'Ứng dụng trong nấu ăn' },
            { id: 'bao-quan', label: 'Sử dụng & bảo quản' },
            { id: 'cau-chuyen', label: 'Câu chuyện VIORA' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#B62429] text-white shadow-sm'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} onSelect={onSelectArticle} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#EAE4DF] p-12 text-center max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF8F3] text-[#B62429] flex items-center justify-center">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-lg text-stone-900">Không tìm thấy bài viết</h3>
          <p className="text-stone-500 text-sm">
            Thử tìm với từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ danh mục bài viết.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="inline-flex items-center gap-2 bg-[#B62429] hover:bg-[#8F1B20] text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Đặt lại</span>
          </button>
        </div>
      )}
    </div>
  );
};
