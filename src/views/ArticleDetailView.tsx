import React from 'react';
import { Article, Product } from '../types';
import { ArticleCard } from '../components/ArticleCard';
import { ProductCard } from '../components/ProductCard';
import { Calendar, ChevronRight, Clock, MoveRight } from 'lucide-react';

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
  const verifiedRefs = (article.references ?? []).filter((ref) =>
    /https?:\/\/|doi:|isbn|\b(19|20)\d{2}\b/i.test(ref),
  );
  const relatedArticles = otherArticles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="font-sans">
      <article className="mx-auto max-w-[820px] px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Đường dẫn bài viết" className="flex items-center gap-2 text-xs text-stone-500">
          <button
            type="button"
            onClick={onBackToArticles}
            className="min-h-10 hover:text-[#971921] transition-colors"
          >
            Góc bếp
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          <span className="text-[#971921] font-medium">{article.categoryLabel}</span>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
          <span className="text-stone-800 font-semibold truncate max-w-[200px] sm:max-w-none">
            {article.title}
          </span>
        </nav>

        {/* Header */}
        <header className="space-y-3.5">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#971921]">
            {article.categoryLabel}
          </span>

          <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2.375rem] font-bold text-[#8F1B20] leading-[1.22] tracking-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-stone-500 pt-1">
            {article.date && (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  <span>{article.date}</span>
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </header>

        {/* Cover Image (16:9, rounded-2xl = 16px, no heavy shadow) */}
        <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#FAF2E9]">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="space-y-7 pt-2">
          <p className="text-[17px] sm:text-[18px] font-medium text-[#36231D] leading-[1.7]">
            {article.summary}
          </p>

          {article.content.map((sec, idx) => (
            <section key={idx} className="space-y-3.5">
              {sec.heading && (
                <h2 className="font-sans text-[22px] sm:text-[24px] font-bold text-[#8F1B20] leading-snug pt-2">
                  {sec.heading}
                </h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base text-stone-700 leading-[1.8]">
                  {p}
                </p>
              ))}
            </section>
          ))}

          {verifiedRefs.length > 0 && (
            <div className="pt-6 border-t border-[#EAE4DF] text-xs text-stone-500 space-y-1">
              <span className="font-semibold block text-[#36231D]">Nguồn tham khảo:</span>
              {verifiedRefs.map((ref, idx) => (
                <div key={idx}>• {ref}</div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="pt-10 border-t border-[#EAE4DF]">
            <h2 className="text-center font-sans text-2xl sm:text-[1.75rem] font-bold text-[#971921]">
              Sản phẩm từ gấc VIORA
            </h2>

            <div className="mt-7 flex flex-wrap justify-center gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <div key={p.id} className="w-[calc(50%-0.5rem)] sm:w-[285px] shrink-0 flex">
                  <ProductCard product={p} onSelect={onSelectProduct} />
                </div>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-[#EAE4DF] bg-[#FFF8F3] py-12">
          <div className="shop-container">
            <h2 className="text-center font-sans text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#971921]">
              Khám phá thêm Góc bếp
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {relatedArticles.map((item) => (
                <ArticleCard key={item.id} article={item} onSelect={onSelectArticle} />
              ))}
            </div>

            <div className="mt-9 text-center">
              <a href="/bai-viet" className="viora-home-recipe-all">
                <span>Xem tất cả bài viết</span>
                <MoveRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
