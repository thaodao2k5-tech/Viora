import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bookmark, ChevronDown, Menu, MessageCircle, Search, X } from 'lucide-react';
import type { CurrentPage } from '../types';
import { href } from '../routes';
import { PRODUCTS } from '../data/products';

interface Props {
  currentPage: CurrentPage;
  onOpenSearch: () => void;
  savedCount: number;
}

const leftMenu: [CurrentPage, string][] = [
  ['home', 'Trang chủ'],
  ['products', 'Sản phẩm'],
  ['combos', 'Hộp quà Tết'],
  ['recipes', 'Công thức'],
];

const rightMenu: [CurrentPage, string][] = [
  ['articles', 'Góc bếp'],
  ['about', 'Về VIORA'],
  ['faq', 'Hỏi đáp'],
];

const allMenu: [CurrentPage, string][] = [...leftMenu, ...rightMenu];

const sections: Partial<Record<CurrentPage, CurrentPage>> = {
  'product-detail': 'products',
  'recipe-detail': 'recipes',
  'article-detail': 'articles',
};

export function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="VIORA — Trang chủ">
      VI
      <span>
        O
        <svg aria-hidden="true" viewBox="0 0 31 18">
          <path d="M1 17Q4 5 1 2q13 5 10 15ZM13 15Q15 1 30 1Q25 16 13 15Z" fill="currentColor" />
        </svg>
      </span>
      RA
    </a>
  );
}

export function Navbar({ currentPage, onOpenSearch, savedCount }: Props) {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(currentPage !== 'home');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dropdownWrap = useRef<HTMLDivElement>(null);
  const dropdownToggle = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    const evaluate = () => {
      if (currentPage !== 'home') {
        setPastHero(true);
        return;
      }
      const hero = document.querySelector('.hero-carousel');
      const next = hero ? hero.getBoundingClientRect().bottom <= 88 : window.scrollY > 180;
      setPastHero(prev => (prev === next ? prev : next));
    };
    evaluate();
    window.addEventListener('scroll', evaluate, { passive: true });
    window.addEventListener('resize', evaluate, { passive: true });
    return () => {
      window.removeEventListener('scroll', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, [currentPage]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', close);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!dropdownWrap.current?.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        dropdownToggle.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const openDropdown = () => {
    clearCloseTimer();
    if (!dropdownOpen) hoverOpenedAt.current = Date.now();
    setDropdownOpen(true);
  };
  const scheduleCloseDropdown = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setDropdownOpen(false), 180);
  };

  const focusDropdownItem = (index: number) => {
    const items = dropdownWrap.current?.querySelectorAll<HTMLAnchorElement>('.nav-dropdown-panel a');
    if (!items || !items.length) return;
    const bounded = (index + items.length) % items.length;
    items[bounded]?.focus();
  };

  const onDropdownKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(dropdownWrap.current?.querySelectorAll<HTMLAnchorElement>('.nav-dropdown-panel a') ?? []);
    const currentIndex = items.findIndex(el => el === document.activeElement);
    if (e.key === 'ArrowDown' || (e.key === 'ArrowRight' && dropdownOpen)) {
      e.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
        requestAnimationFrame(() => focusDropdownItem(0));
      } else {
        focusDropdownItem(currentIndex + 1);
      }
    } else if ((e.key === 'ArrowUp' || e.key === 'ArrowLeft') && dropdownOpen) {
      e.preventDefault();
      focusDropdownItem(currentIndex <= 0 ? items.length - 1 : currentIndex - 1);
    }
  };

  const active = sections[currentPage] || currentPage;
  const isTransparent = currentPage === 'home' && !pastHero;

  return (
    <>
      {currentPage !== 'home' && <div className="header-spacer" aria-hidden="true" />}
      <header
        className={`shop-header ${isTransparent ? 'is-transparent' : 'is-solid'}`}
        onClick={e => {
          if ((e.target as HTMLElement).closest('a')) {
            setOpen(false);
            setDropdownOpen(false);
          }
        }}
      >
        <svg
          className="header-shape"
          viewBox="0 0 1440 88"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="header-shape-fill"
            d="M0,0 L1440,0 L1440,68 L900,68 C815,68 785,85 720,85 C655,85 625,68 540,68 L0,68 Z"
          />
          <path
            className="header-shape-stroke"
            d="M0,68 L540,68 C625,68 655,85 720,85 C785,85 815,68 900,68 L1440,68"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="shop-container nav-inner">
          {/* Trái: Hamburger trên Mobile / 4 mục điều hướng bên trái Logo trên Desktop */}
          <div className="nav-left-slot">
            <button
              ref={menuButton}
              type="button"
              className="nav-icon nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              aria-label={open ? 'Đóng menu' : 'Mở menu'}
              onClick={() => setOpen(prev => !prev)}
            >
              {open ? <X /> : <Menu />}
            </button>

            <nav className="nav-desktop-group" aria-label="Điều hướng chính bên trái">
              {leftMenu.map(([page, label]) =>
                page === 'products' ? (
                  <div
                    key={page}
                    ref={dropdownWrap}
                    className="nav-dropdown-wrap"
                    data-open={dropdownOpen}
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                    onBlur={e => {
                      if (!dropdownWrap.current?.contains(e.relatedTarget as Node)) {
                        setDropdownOpen(false);
                      }
                    }}
                    onKeyDown={onDropdownKeyDown}
                  >
                    <a
                      className="nav-link"
                      href={href(page)}
                      aria-current={page === active ? 'page' : undefined}
                    >
                      {label}
                    </a>
                    <button
                      ref={dropdownToggle}
                      type="button"
                      className="nav-chevron"
                      aria-label="Mở danh mục sản phẩm"
                      aria-expanded={dropdownOpen}
                      aria-controls="nav-products-menu"
                      onClick={e => {
                        if (e.detail > 0 && Date.now() - hoverOpenedAt.current < 350) {
                          hoverOpenedAt.current = 0;
                          setDropdownOpen(true);
                          return;
                        }
                        setDropdownOpen(prev => !prev);
                      }}
                    >
                      <ChevronDown size={15} aria-hidden="true" />
                    </button>
                    <div
                      id="nav-products-menu"
                      className="nav-dropdown-panel"
                      aria-hidden={!dropdownOpen}
                    >
                      <div className="nav-mega-grid">
                        {PRODUCTS.map(product => (
                          <a
                            key={product.id}
                            href={href('product-detail', product.id)}
                            className="nav-mega-item"
                            tabIndex={dropdownOpen ? undefined : -1}
                          >
                            <div className="nav-mega-media">
                              <img
                                src={product.image}
                                alt={product.categoryLabel}
                                className="nav-mega-img"
                                loading="lazy"
                              />
                            </div>
                            <span className="nav-mega-label">{product.categoryLabel}</span>
                          </a>
                        ))}
                      </div>
                      <div className="nav-mega-footer">
                        <a
                          href={href('products')}
                          className="nav-dropdown-footer"
                          tabIndex={dropdownOpen ? undefined : -1}
                        >
                          <span>Xem tất cả sản phẩm</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={page}
                    className="nav-link"
                    href={href(page)}
                    aria-current={page === active ? 'page' : undefined}
                  >
                    {label}
                  </a>
                ),
              )}
            </nav>
          </div>

          {/* Giữa: Logo VIORA nổi bật trên đường cong mềm mại của cạnh dưới header */}
          <div className="nav-center-logo">
            <Wordmark />
          </div>

          {/* Phải: 3 mục điều hướng bên phải + Tìm kiếm, Đã lưu, Nhận tư vấn */}
          <div className="nav-right-slot">
            <nav className="nav-desktop-group" aria-label="Điều hướng chính bên phải">
              {rightMenu.map(([page, label]) => (
                <a
                  key={page}
                  className="nav-link"
                  href={href(page)}
                  aria-current={page === active ? 'page' : undefined}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="nav-tools">
              <button
                type="button"
                className="nav-icon"
                onClick={() => {
                  setOpen(false);
                  setDropdownOpen(false);
                  onOpenSearch();
                }}
                title="Tìm kiếm (Ctrl + K)"
                aria-label="Tìm kiếm"
              >
                <Search />
              </button>
              <a
                className="nav-icon bookmark"
                href="/da-luu"
                aria-label={'Công thức đã lưu (' + savedCount + ')'}
                title="Công thức đã lưu"
              >
                <Bookmark />
                {savedCount > 0 && <b>{savedCount}</b>}
              </a>
              <a className="nav-bag" href="/lien-he">
                <MessageCircle size={17} />
                <span>Nhận tư vấn</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className={`mobile-scrim${open ? ' is-open' : ''}`}
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu điện thoại"
          aria-hidden={!open}
          className={`mobile-nav${open ? ' is-open' : ''}`}
        >
          {([...allMenu, ['saved', 'Công thức đã lưu (' + savedCount + ')'], ['contact', 'Nhận tư vấn']] as typeof allMenu).map(
            ([page, label]) =>
              page === 'products' ? (
                <div key={page} className="mobile-nav-group">
                  <div className="mobile-nav-row">
                    <a
                      aria-current={page === active ? 'page' : undefined}
                      href={href(page)}
                      tabIndex={open ? undefined : -1}
                    >
                      {label}
                    </a>
                    <button
                      type="button"
                      className="mobile-subnav-toggle"
                      aria-expanded={mobileProductsOpen}
                      aria-controls="mobile-products-subnav"
                      aria-label={mobileProductsOpen ? 'Thu gọn danh mục sản phẩm' : 'Mở rộng danh mục sản phẩm'}
                      tabIndex={open ? undefined : -1}
                      onClick={() => setMobileProductsOpen(prev => !prev)}
                    >
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <div
                    id="mobile-products-subnav"
                    className={`mobile-subnav${mobileProductsOpen ? ' is-open' : ''}`}
                    aria-hidden={!mobileProductsOpen}
                  >
                    {PRODUCTS.map(product => (
                      <a
                        key={product.id}
                        href={href('product-detail', product.id)}
                        tabIndex={open && mobileProductsOpen ? undefined : -1}
                      >
                        {product.categoryLabel}
                      </a>
                    ))}
                    <a
                      href={href('products')}
                      className="mobile-subnav-all"
                      tabIndex={open && mobileProductsOpen ? undefined : -1}
                    >
                      Xem tất cả sản phẩm →
                    </a>
                  </div>
                </div>
              ) : (
                <a
                  key={page}
                  aria-current={page === active ? 'page' : undefined}
                  href={href(page)}
                  tabIndex={open ? undefined : -1}
                >
                  {label}
                </a>
              ),
          )}
        </nav>
      </header>
    </>
  );
}
