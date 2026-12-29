import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../types';

interface HeroCarouselProps {
  products: Product[];
  onSelectProduct: (id: string) => void;
}

const SLIDE_COUNT = 5;
const AUTOPLAY_MS = 5000;

export function HeroCarousel({ products, onSelectProduct }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const p0 = products[0];
  const p1 = products[1] ?? products[0];
  const duo = products.slice(2, 4).length > 0 ? products.slice(2, 4) : products.slice(0, 2);

  const goTo = useCallback((next: number) => {
    setIndex(((next % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT);
  }, []);

  const nextSlide = useCallback(() => goTo(index + 1), [goTo, index]);
  const prevSlide = useCallback(() => goTo(index - 1), [goTo, index]);

  // Tự động chuyển banner mỗi 5 giây, không dừng khi hover, lặp vô hạn.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIndex(curr => (curr + 1) % SLIDE_COUNT);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (t) touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Banner quảng cáo thương hiệu VIORA"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <h1 className="sr-only">VIORA – Sắc đỏ Gấc Việt</h1>

      <div className="hero-track-viewport">
        <div
          className="hero-track"
          style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
        >
          {/* BANNER 1: Hình ảnh thương hiệu VIORA nguyên bản, tràn chiều rộng */}
          <div className="hero-slide hero-slide-brand" aria-hidden={index !== 0}>
            <img
              src="/assets/viora/viora-hero-cover.png"
              alt="VIORA – Sắc đỏ Gấc Việt"
              className="hero-brand-cover"
              fetchPriority="high"
              width="2056"
              height="765"
            />
          </div>

          {/* BANNER 2: Bộ sưu tập nghệ thuật 4 sản phẩm VIORA */}
          <div className="hero-slide hero-slide-collection" aria-hidden={index !== 1}>
            <div className="hero-decor-gac" aria-hidden="true">
              <svg viewBox="0 0 240 240" fill="none">
                <circle cx="120" cy="120" r="108" fill="currentColor" />
              </svg>
            </div>
            <div className="hero-decor-leaf-left" aria-hidden="true">
              <svg viewBox="0 0 200 200" fill="none">
                <path d="M20 175C28 84 95 28 184 22c-16 86-68 142-164 153Z" fill="currentColor" />
              </svg>
            </div>
            <div className="hero-ad-canvas hero-ad-collection">
              {products.slice(0, 4).map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  tabIndex={index === 1 ? undefined : -1}
                  onClick={() => onSelectProduct(p.id)}
                  aria-label={p.name}
                  className={`hero-art-piece hero-art-piece-${i + 1} hero-float-${(i % 4) + 1}`}
                >
                  <img src={p.image} alt={p.name} className="hero-art-img" loading="eager" />
                </button>
              ))}
            </div>
          </div>

          {/* BANNER 3: Quảng cáo Dầu Gấc Ép Lạnh VIORA */}
          <div className="hero-slide hero-slide-oil" aria-hidden={index !== 2}>
            <div className="hero-decor-leaf-right" aria-hidden="true">
              <svg viewBox="0 0 220 220" fill="none">
                <path d="M18 190C30 92 102 32 202 24c-16 94-76 154-184 166Z" fill="currentColor" />
              </svg>
            </div>
            <div className="hero-decor-gac-left" aria-hidden="true">
              <svg viewBox="0 0 180 180" fill="none">
                <circle cx="90" cy="90" r="82" fill="currentColor" />
              </svg>
            </div>
            {p0 && (
              <div className="hero-ad-canvas hero-ad-single">
                <button
                  type="button"
                  tabIndex={index === 2 ? undefined : -1}
                  onClick={() => onSelectProduct(p0.id)}
                  aria-label={p0.name}
                  className="hero-spotlight-visual hero-float-slow"
                >
                  <img src={p0.image} alt={p0.name} className="hero-spotlight-img" loading="eager" />
                </button>
              </div>
            )}
          </div>

          {/* BANNER 4: Quảng cáo Tương Gấc Cay VIORA */}
          <div className="hero-slide hero-slide-sauce" aria-hidden={index !== 3}>
            <div className="hero-decor-sun" aria-hidden="true" />
            <div className="hero-decor-leaf-left" aria-hidden="true">
              <svg viewBox="0 0 200 200" fill="none">
                <path d="M20 175C28 84 95 28 184 22c-16 86-68 142-164 153Z" fill="currentColor" />
              </svg>
            </div>
            {p1 && (
              <div className="hero-ad-canvas hero-ad-single">
                <button
                  type="button"
                  tabIndex={index === 3 ? undefined : -1}
                  onClick={() => onSelectProduct(p1.id)}
                  aria-label={p1.name}
                  className="hero-spotlight-visual hero-drift-slow"
                >
                  <img src={p1.image} alt={p1.name} className="hero-spotlight-img" loading="eager" />
                </button>
              </div>
            )}
          </div>

          {/* BANNER 5: Quảng cáo Thịt Gấc Tươi & Gấc Cô Đặc */}
          <div className="hero-slide hero-slide-duo" aria-hidden={index !== 4}>
            <div className="hero-decor-leaf-right" aria-hidden="true">
              <svg viewBox="0 0 220 220" fill="none">
                <path d="M18 190C30 92 102 32 202 24c-16 94-76 154-184 166Z" fill="currentColor" />
              </svg>
            </div>
            <div className="hero-ad-canvas hero-ad-duo">
              {duo.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={index === 4 ? undefined : -1}
                  onClick={() => onSelectProduct(item.id)}
                  aria-label={item.name}
                  className={`hero-duo-visual ${i === 0 ? 'hero-duo-visual-a hero-float-1' : 'hero-duo-visual-b hero-float-2'}`}
                >
                  <img src={item.image} alt={item.name} className="hero-duo-photo" loading="eager" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Nút điều hướng trái / phải */}
        <button
          type="button"
          className="hero-nav-arrow hero-nav-prev"
          onClick={prevSlide}
          aria-label="Banner trước"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="hero-nav-arrow hero-nav-next"
          onClick={nextSlide}
          aria-label="Banner tiếp theo"
        >
          <ChevronRight size={22} />
        </button>

        {/* Thanh chỉ báo slide */}
        <div className="hero-dots" role="tablist" aria-label="Chọn banner">
          {[
            'Thương hiệu VIORA',
            'Bộ sưu tập VIORA',
            'Dầu Gấc Ép Lạnh',
            'Tương Gấc Cay',
            'Thịt Gấc & Gấc Cô Đặc',
          ].map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Banner ${i + 1}: ${label}`}
              onClick={() => goTo(i)}
              className={`hero-dot${index === i ? ' is-active' : ''}`}
            />
          ))}
        </div>
      </div>

      <svg
        className="hero-wave-divider"
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,18 C360,44 1080,0 1440,26 L1440,44 L0,44 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
