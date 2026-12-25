import React, { useState } from 'react';
import { Article } from '../types';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onSelect: (articleId: string) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={() => onSelect(article.id)}
      className="group bg-white rounded-2xl border border-[#EAE4DF] overflow-hidden hover:border-[#B62429]/40 hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full bg-stone-100 overflow-hidden">
        <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-semibold px-2.5 py-1 rounded-full border border-stone-200">
          {article.categoryLabel}
        </div>

        {imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-stone-400 bg-stone-100">
            <BookOpen className="w-8 h-8 mb-1 text-stone-300" />
            <span className="text-xs">Bài viết VIORA</span>
          </div>
        ) : (
          <img
            src={article.image}
            alt={article.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-xs text-stone-400 mb-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h3 className="font-bold text-base text-stone-900 group-hover:text-[#B62429] transition-colors line-clamp-2 leading-snug mb-2">
            <button type="button" className="text-left" onClick={(event) => { event.stopPropagation(); onSelect(article.id); }}>{article.title}</button>
          </h3>

          <p className="text-stone-600 text-xs line-clamp-3 leading-relaxed mb-4">
            {article.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-[#EAE4DF]/70 flex items-center justify-between text-xs font-semibold text-[#B62429] group-hover:text-[#8F1B20]">
          <span>Đọc bài viết</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};
