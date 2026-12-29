import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  onConsultProduct?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const specText = product.spec.replace('Khối lượng tịnh: ', '');
  const displayName = product.name
    .replace(/\s*VIORA\b/gi, '')
    .replace(/\s*[–—-]\s*\d+\s*(?:g|kg|ml|l)\b/gi, '')
    .trim();

  return (
    <button
      type="button"
      onClick={() => onSelect(product.id)}
      aria-label={`Xem chi tiết ${product.name}`}
      className="viora-product-card group"
    >
      <div className="viora-product-media">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="viora-product-img"
        />
      </div>

      <div className="viora-product-body">
        <span className="viora-product-spec">{specText}</span>
        <h3 className="viora-product-title">{displayName}</h3>
        <span className="viora-product-link">
          <span>Xem chi tiết</span>
          <ArrowRight size={15} className="viora-product-arrow" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
};
