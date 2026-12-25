import React from 'react';
import { Article, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ChevronRight, Calendar, Clock, BookOpen, ArrowLeft, ArrowRight } from 'lucide-react';

interface ArticleDetailViewProps {
  article: Article;
  relatedProducts: Product[];
  otherArticles: Article[];
  onBackToArticles: () => void;
  onSelectProduct: (productId: string) => void;
  onSelectArticle: (articleId: string) => void;
}

export const ArticleDetailView: React.FC<ArticleDetailViewProps> = ({
  article,
  relatedProducts,
  otherArticles,
  onBackToArticles,
  onSelectProduct,
  onSelectArticle,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Đường dẫn bài viết" className="flex items-center gap-2 text-xs text-stone-500">
        <button
          type="button"
          onClick={onBackToArticles}
          className="hover:text-[#B62429] transition-colors"
        >
          Tin tức
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="text-[#B62429] font-medium">{article.categoryLabel}</span>
        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        <span className="text-stone-800 font-semibold truncate max-w-[200px] sm:max-w-none">
          {article.title}
        </span>
      </nav>

      {/* Header */}
      <div className="space-y-4">
        <div className="inline-block bg-[#FFF8F3] text-[#B62429] text-xs font-semibold px-3 py-1 rounded-full border border-[#B62429]/20">
          {article.categoryLabel}
        </div>

        <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
          {article.title}
        </h1>

        <div className="flex items-center gap-4 text-xs text-stone-500 pt-1 border-b border-stone-200 pb-4">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-stone-400" />
            {article.date}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            {article.readTime}
          </span>
        </div>
      </div>

      {/* Cover Image */}
      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-md border border-[#EAE4DF]">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Body */}
      <div className="space-y-8 text-stone-700 leading-relaxed text-sm sm:text-base">
        <div className="bg-[#FFF8F3] p-5 rounded-2xl border-l-4 border-[#B62429] text-stone-800 font-medium italic text-sm">
          {article.summary}
        </div>

        {article.content.map((sec, idx) => (
          <div key={idx} className="space-y-3">
            {sec.heading && (
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 pt-3">
                {sec.heading}
              </h2>
            )}
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        ))}

        {/* References */}
        {article.references && article.references.length > 0 && (
          <div className="mt-8 pt-4 border-t border-stone-200 text-xs text-stone-500 space-y-1">
            <span className="font-semibold block text-stone-700">Nguồn tham khảo:</span>
            {article.references.map((ref, idx) => (
              <div key={idx}>• {ref}</div>
            ))}
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-[#EAE4DF] space-y-6">
          <div>
            <span className="text-xs font-bold text-[#B62429] uppercase tracking-wider block">
              Gợi ý từ bài viết
            </span>
            <h3 className="font-serif text-2xl font-extrabold text-stone-900">
              Sản phẩm liên quan
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} onSelect={onSelectProduct} />
            ))}
          </div>
        </div>
      )}

      {/* Back Button */}
      <div className="pt-4">
        <button
          type="button"
          onClick={onBackToArticles}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#B62429] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh mục tin tức</span>
        </button>
      </div>
    </div>
  );
};
