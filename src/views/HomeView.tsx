import { useMemo } from 'react';
import { ArrowRight, Bookmark, Clock, MoveRight } from 'lucide-react';
import { HeroCarousel } from '../components/HeroCarousel';
import { ProductCard } from '../components/ProductCard';
import { href } from '../routes';
import { useReveal } from '../utils/useReveal';
import type { Product, Combo, Recipe, Article } from '../types';

interface HomeProps {
  products: Product[];
  recipes: Recipe[];
  combos: Combo[];
  articles: Article[];
  savedRecipeIds: string[];
  onToggleSaveRecipe: (recipeId: string, e: React.MouseEvent) => void;
  onSelectProduct: (id: string) => void;
  onSelectRecipe: (id: string) => void;
  onSelectCombo: (id: string) => void;
  onConsultCombo: (combo: Combo) => void;
}

function Heading({ title, link, label }: { title: string; link: string; label: string }) {
  return (
    <div className="collection-heading">
      <h2 className="font-serif">{title}</h2>
      <a className="text-link" href={link}>
        {label}
        <MoveRight size={20} aria-hidden="true" />
      </a>
    </div>
  );
}

const defaultFavoriteIds = [
  'xoi-gac-nuoc-cot-dua',
  'canh-ga-nuong-tuong-gac',
  'soda-gac-chanh-tuoi',
  'chao-ga-bi-do-dau-gac',
];

const giftDisplayNames: Record<string, string> = {
  'combo-1': 'Hộp quà Trọn vị sum vầy',
  'combo-2': 'Hộp quà Bếp ấm vị ngon',
  'combo-3': 'Hộp quà Tết an khang',
};

export function HomeView(props: HomeProps) {
  const { products, recipes, combos, articles } = props;

  const productsReveal = useReveal<HTMLElement>(0.1);
  const recipesReveal = useReveal<HTMLElement>(0.12);
  const giftsReveal = useReveal<HTMLElement>(0.12);
  const journalReveal = useReveal<HTMLElement>(0.12);

  const shownRecipes = useMemo(() => {
    const picked = defaultFavoriteIds
      .map(id => recipes.find(r => r.id === id))
      .filter((r): r is Recipe => Boolean(r));
    return picked.length ? picked : recipes.slice(0, 4);
  }, [recipes]);

  const featuredArticles = articles.slice(0, 3);

  return (
    <>
      {/* 1. HERO CAROUSEL 5 BANNER */}
      <HeroCarousel products={products} onSelectProduct={props.onSelectProduct} />

      {/* 2. DANH SÁCH 4 SẢN PHẨM TỐI GIẢN — KEM NGÀ */}
      <section
        ref={productsReveal.ref}
        className={`section-cream reveal-block${productsReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="shop-container">
          <Heading title="Tinh túy từ Gấc Việt" label="Xem tất cả sản phẩm" link="/san-pham" />

          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {products.map((p, index) => (
              <div
                key={p.id}
                className="stagger-item flex"
                style={{ '--stagger-i': index } as React.CSSProperties}
              >
                <ProductCard product={p} onSelect={props.onSelectProduct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MÓN NGON CÙNG VIORA — 4 CÔNG THỨC NỔI BẬT */}
      <section
        ref={recipesReveal.ref}
        className={`section-recipes reveal-block${recipesReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="shop-container">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#B62429] sm:text-3xl lg:text-[2rem]">
              Món ngon cùng VIORA
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {shownRecipes.map((r, index) => {
              const saved = props.savedRecipeIds.includes(r.id);
              return (
                <article
                  key={r.id}
                  className="viora-home-recipe stagger-item"
                  style={{ '--stagger-i': index } as React.CSSProperties}
                  onClick={() => props.onSelectRecipe(r.id)}
                >
                  <div className="viora-home-recipe-media">
                    <img src={r.image} alt={r.title} loading="lazy" />
                    <button
                      type="button"
                      onClick={e => props.onToggleSaveRecipe(r.id, e)}
                      aria-label={saved ? `Bỏ lưu công thức ${r.title}` : `Lưu công thức ${r.title}`}
                      className={`viora-home-recipe-save${saved ? ' is-saved' : ''}`}
                    >
                      <Bookmark size={15} className={saved ? 'fill-current' : ''} />
                    </button>
                  </div>

                  <div className="viora-home-recipe-body">
                    <h3 className="viora-home-recipe-title">
                      <button
                        type="button"
                        className="text-left"
                        onClick={e => {
                          e.stopPropagation();
                          props.onSelectRecipe(r.id);
                        }}
                      >
                        {r.title}
                      </button>
                    </h3>
                    <div className="viora-home-recipe-meta">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} aria-hidden="true" />
                        {r.totalTime}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{r.difficulty}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <a href="/cong-thuc" className="viora-home-recipe-all">
              <span>Khám phá tất cả công thức</span>
              <MoveRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. BỘ SƯU TẬP QUÀ TẾT 2027 */}
      <section
        ref={giftsReveal.ref}
        className={`section-gifts reveal-block${giftsReveal.visible ? ' is-visible' : ''}`}
      >
        <svg className="gifts-decor-mai gifts-decor-left" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.25">
            <path d="M60 22c7 0 12 8 10 18-8-2-15-9-10-18Z" />
            <path d="M96 48c-2 7-11 10-20 5 4-7 13-11 20-5Z" />
            <path d="M82 90c-7 2-14-4-15-14 8-1 16 5 15 14Z" />
            <path d="M38 90c-1-9 7-15 15-14-1 10-8 16-15 14Z" />
            <path d="M24 48c7-6 16-2 20 5-9 5-18 2-20-5Z" />
            <circle cx="60" cy="60" r="5" />
          </g>
        </svg>
        <svg className="gifts-decor-mai gifts-decor-right" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.25">
            <path d="M60 22c7 0 12 8 10 18-8-2-15-9-10-18Z" />
            <path d="M96 48c-2 7-11 10-20 5 4-7 13-11 20-5Z" />
            <path d="M82 90c-7 2-14-4-15-14 8-1 16 5 15 14Z" />
            <path d="M38 90c-1-9 7-15 15-14-1 10-8 16-15 14Z" />
            <path d="M24 48c7-6 16-2 20 5-9 5-18 2-20-5Z" />
            <circle cx="60" cy="60" r="5" />
          </g>
        </svg>

        <div className="shop-container relative z-10">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#971921] sm:text-3xl lg:text-[2rem]">
              Bộ sưu tập quà Tết 2027
            </h2>
            <p className="mt-2 font-sans text-sm font-medium tracking-wide text-[#8A6220] sm:text-base">
              Trao sắc đỏ – Gửi lời an khang
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
            {combos.slice(0, 3).map((c, index) => {
              const giftTitle = giftDisplayNames[c.id] ?? c.name.replace(/^Hộp Quà Tết VIORA\s*-\s*/i, 'Hộp quà ');
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => props.onSelectCombo(c.id)}
                  className="viora-gift-card stagger-item"
                  style={{ '--stagger-i': index } as React.CSSProperties}
                >
                  <div className="viora-gift-media">
                    <img src={c.image.replace(/\.png$/i, '-clean.jpg')} alt={giftTitle} loading="lazy" />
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
            })}
          </div>

          <div className="mt-10 text-center">
            <a href="/hop-qua" className="viora-gift-all">
              <span>Khám phá bộ sưu tập quà Tết</span>
              <MoveRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. GÓC BẾP VIORA — EDITORIAL */}
      <section
        ref={journalReveal.ref}
        className={`section-journal reveal-block${journalReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="shop-container">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#971921] sm:text-3xl lg:text-[2rem]">
              Góc bếp VIORA
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
            {featuredArticles.map((a, index) => (
              <a
                key={a.id}
                href={href('article-detail', a.id)}
                className="viora-journal-card stagger-item"
                style={{ '--stagger-i': index } as React.CSSProperties}
              >
                <div className="viora-journal-media">
                  <img src={a.image} alt={a.title} loading="lazy" />
                </div>
                <div className="viora-journal-body">
                  <span className="viora-journal-category">{a.categoryLabel}</span>
                  <h3 className="viora-journal-title">{a.title}</h3>
                  <span className="viora-journal-meta">
                    <Clock size={13} aria-hidden="true" />
                    <span>{a.readTime}</span>
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href="/bai-viet" className="viora-journal-all">
              <span>Xem tất cả bài viết</span>
              <MoveRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
