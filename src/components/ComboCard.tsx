import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Combo } from '../types';

export const giftDisplayNames: Record<string, string> = {
  'combo-1': 'Hộp quà Trọn vị sum vầy',
  'combo-2': 'Hộp quà Bếp ấm vị ngon',
  'combo-3': 'Hộp quà Tết an khang',
  'combo-4': 'Hộp quà Tinh hoa ẩm thực',
  'combo-5': 'Hộp quà Bếp Việt đón xuân',
  'combo-6': 'Hộp quà Xuân thanh vị',
};

interface ComboCardProps {
  combo: Combo;
  onSelect: (comboId: string) => void;
  onConsult?: (combo: Combo) => void;
}

export const ComboCard: React.FC<ComboCardProps> = ({ combo, onSelect }) => {
  const giftTitle = giftDisplayNames[combo.id] ?? combo.name.replace(/^Hộp Quà Tết VIORA\s*-\s*/i, 'Hộp quà ');
  const cleanImage = combo.image.replace(/\.png$/i, '-clean.jpg');

  return (
    <button
      type="button"
      onClick={() => onSelect(combo.id)}
      aria-label={`Xem chi tiết ${giftTitle}`}
      className="viora-gift-card"
    >
      <div className="viora-gift-media">
        <img src={cleanImage} alt={giftTitle} loading="lazy" />
      </div>
      <div className="viora-gift-body">
        <h3 className="viora-gift-title">{giftTitle}</h3>
        <span className="viora-gift-link">
          <span>Xem chi tiết</span>
          <ArrowRight size={15} className="viora-gift-arrow" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
};
