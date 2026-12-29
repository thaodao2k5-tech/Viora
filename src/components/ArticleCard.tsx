import React, { useState } from 'react';
import { Article } from '../types';
import { BookOpen, Calendar, Clock } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onSelect: (articleId: string) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onClick={() => onSelect(article.id)}
      className="viora-journal-card font-sans"
    >
      <div className="viora-journal-media">
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF2E9] text-stone-400">
            <BookOpen className="mb-1 h-8 w-8 text-stone-300" />
            <span className="text-xs">Bài viết VIORA</span>
          </div>
        ) : (
          <img
            src={article.image}
            alt={article.title}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        )}
      </div>

      <div className="viora-journal-body">
        <span className="viora-journal-category">{article.categoryLabel}</span>
        <h3 className="viora-journal-title">
          <button
            type="button"
            className="text-left"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(article.id);
            }}
          >
            {article.title}
          </button>
        </h3>
        <div className="viora-journal-meta mt-auto pt-2.5 flex-wrap">
          {article.date && (
            <>
              <span className="inline-flex items-center gap-1">
                <Calendar size={13} aria-hidden="true" />
                {article.date}
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock size={13} aria-hidden="true" />
            {article.readTime}
          </span>
        </div>
      </div>
    </article>
  );
};
