import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Product } from '../types';
import { href } from '../routes';
import { money } from '../store';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  onConsultProduct?: (productId: string) => void;
}

const consultClass = 'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#B62429] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#8F1B20]';

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, onConsultProduct }) => (
  <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EAE4DF] bg-white transition hover:border-[#B62429]/40 hover:shadow-md">
    <button type="button" onClick={() => onSelect(product.id)}
      aria-label={'Xem chi tiết ' + product.name}
      className="flex w-full min-w-0 flex-1 flex-col text-left focus-visible:outline-offset-[-3px]">
      <img src={product.image} alt={product.name} loading="lazy"
        className="aspect-square w-full bg-[#FFF8F3] object-contain" />
      <span className="flex w-full flex-1 flex-col gap-2 px-4 pt-4 sm:px-5 sm:pt-5">
        <span className="flex flex-wrap items-center justify-between gap-1 text-xs text-stone-600">
          <span className="font-semibold text-[#B62429]">{product.categoryLabel}</span>
          <span>{product.spec.replace('Khối lượng tịnh: ', '')}</span>
        </span>
        <span className="text-lg font-bold leading-snug text-[#36231D] transition group-hover:text-[#B62429]">
          {product.name}
        </span>
        <span className="mb-2 text-sm leading-relaxed text-stone-600">{product.shortDescription}</span>
        {product.stock === 0 && <span className="text-sm font-semibold text-stone-600">Tạm hết hàng</span>}
        <span className="mt-auto flex w-full flex-wrap items-center justify-between gap-1 py-3">
          <span className="text-lg font-bold text-[#B62429]">{money(product.expectedPrice)}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-700">
            Chi tiết <ArrowUpRight size={15} />
          </span>
        </span>
      </span>
    </button>
    <div className="flex px-4 pb-4 sm:px-5 sm:pb-5">
      {onConsultProduct ? (
        <button type="button" className={consultClass} onClick={() => onConsultProduct(product.id)}
          aria-label={'Nhận tư vấn ' + product.name}>
          <MessageCircle size={17} /> Nhận tư vấn
        </button>
      ) : (
        <a href={href('contact', product.id)} className={consultClass}
          aria-label={'Nhận tư vấn ' + product.name}>
          <MessageCircle size={17} /> Nhận tư vấn
        </a>
      )}
    </div>
  </article>
);
