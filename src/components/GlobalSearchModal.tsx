import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowRight, BookOpen, Gift, Package, Search, Utensils, X } from 'lucide-react';
import type { Article, Combo, Product, Recipe } from '../types';
import { searchGlobal } from '../utils/filterAndSearch';
import { giftDisplayNames } from './ComboCard';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  combos: Combo[];
  recipes: Recipe[];
  articles: Article[];
  onSelectProduct: (id: string) => void;
  onSelectCombo: (id: string) => void;
  onSelectRecipe: (id: string) => void;
  onSelectArticle: (id: string) => void;
}

type SearchTab = 'all' | 'products' | 'combos' | 'recipes' | 'articles';

interface ResultRow {
  id: string;
  title: string;
  image: string;
  detail: string;
}

interface ResultGroup {
  key: Exclude<SearchTab, 'all'>;
  label: string;
  pluralNoun: string;
  icon: typeof Package;
  select: (id: string) => void;
  rows: ResultRow[];
}

function shortProductName(name: string) {
  return name
    .replace(/\s*VIORA\b/gi, '')
    .replace(/\s*[–—-]\s*\d+\s*(?:g|kg|ml|l)\b/gi, '')
    .trim();
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  products,
  combos,
  recipes,
  articles,
  onSelectProduct,
  onSelectCombo,
  onSelectRecipe,
  onSelectArticle,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [query, activeTab]);

  function close() {
    dialogRef.current?.close();
    setQuery('');
    setActiveTab('all');
    onClose();
  }

  // Keep real buttons for Tab/Shift+Tab, and let arrow keys move between results.
  function navigateResults(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing || !listRef.current) return;
    const buttons = Array.from(listRef.current.querySelectorAll<HTMLButtonElement>('button[data-result]'));
    if (!buttons.length) return;
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (event.target !== inputRef.current && index < 0) return;
    if (event.key === 'Enter' && index < 0) {
      event.preventDefault();
      buttons[0].click();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = index + (event.key === 'ArrowDown' ? 1 : -1);
      if (next === -1 || next === buttons.length) inputRef.current?.focus();
      else buttons[next < 0 ? buttons.length - 1 : next].focus();
    }
  }

  if (!isOpen) return null;

  const result = searchGlobal(query, products, recipes, articles, combos);
  const groups: ResultGroup[] = [
    {
      key: 'products',
      label: 'Sản phẩm',
      pluralNoun: 'sản phẩm',
      icon: Package,
      select: onSelectProduct,
      rows: result.products.map((p) => ({
        id: p.id,
        title: shortProductName(p.name),
        detail: p.spec.replace(/^Khối lượng tịnh:\s*/i, ''),
        image: p.image,
      })),
    },
    {
      key: 'combos',
      label: 'Hộp quà',
      pluralNoun: 'hộp quà',
      icon: Gift,
      select: onSelectCombo,
      rows: result.combos.map((c) => ({
        id: c.id,
        title: giftDisplayNames[c.id] ?? c.name.replace(/^Hộp Quà Tết VIORA\s*-\s*/i, 'Hộp quà '),
        detail: 'Bộ sưu tập quà Tết 2027',
        image: c.image.replace(/\.png$/i, '-clean.jpg'),
      })),
    },
    {
      key: 'recipes',
      label: 'Công thức',
      pluralNoun: 'công thức',
      icon: Utensils,
      select: onSelectRecipe,
      rows: result.recipes.map((r) => ({
        id: r.id,
        title: r.title,
        detail: r.totalTime,
        image: r.image,
      })),
    },
    {
      key: 'articles',
      label: 'Bài viết',
      pluralNoun: 'bài viết',
      icon: BookOpen,
      select: onSelectArticle,
      rows: result.articles.map((a) => ({
        id: a.id,
        title: a.title,
        detail: `${a.categoryLabel} · ${a.readTime}`,
        image: a.image,
      })),
    },
  ];

  const visible = groups.filter((group) => group.rows.length && (activeTab === 'all' || activeTab === group.key));
  const count = visible.reduce((total, group) => total + group.rows.length, 0);
  const tabs: { key: SearchTab; label: string; count: number }[] = [
    { key: 'all', label: 'Tất cả', count: result.totalCount },
    ...groups.map(({ key, label, rows }) => ({ key, label, count: rows.length })),
  ];

  function changeQuery(value: string) {
    setQuery(value);
    if (!value.trim()) setActiveTab('all');
    inputRef.current?.focus();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Tìm kiếm trên website VIORA"
      onKeyDown={navigateResults}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="font-sans mx-auto mt-[8dvh] w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-[740px] rounded-2xl shadow-xl bg-white text-stone-900 overflow-hidden backdrop:bg-[#21120d]/35 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex flex-col max-h-[80dvh]">
        {/* Fixed Search Header */}
        <div className="flex shrink-0 items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 border-b border-[#EAE4DF]">
          <Search className="w-5 h-5 text-[#971921] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            enterKeyHint="search"
            aria-label="Tìm sản phẩm, hộp quà, món ăn hoặc bài viết"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
            placeholder="Tìm sản phẩm, hộp quà, món ăn..."
            className="min-w-0 flex-1 outline-none text-sm sm:text-base text-[#36231D] placeholder:text-stone-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => changeQuery('')}
              className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-stone-500 hover:bg-stone-100 hover:text-stone-800 transition-colors"
              aria-label="Xóa từ khóa"
            >
              Xóa
            </button>
          )}
          <span className="h-5 w-px bg-[#EAE4DF] shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={close}
            title="Đóng (Esc)"
            aria-label="Đóng tìm kiếm"
            className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full text-stone-500 hover:bg-[#FFF8F3] hover:text-[#971921] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Fixed Filter Pills */}
        {query.trim() && (
          <div className="flex shrink-0 flex-nowrap items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-4 py-2.5 sm:px-5 border-b border-[#EAE4DF] text-xs">
            {tabs.map(({ key, label, count: tabCount }) => (
              <button
                key={key}
                type="button"
                aria-pressed={activeTab === key}
                onClick={() => setActiveTab(key)}
                className="shrink-0 px-3.5 py-1.5 rounded-full font-medium transition-colors text-[#36231D] bg-[#FFF8F3] border border-[#EAE4DF] hover:border-[#971921]/40 hover:text-[#971921] aria-pressed:bg-[#971921] aria-pressed:text-white aria-pressed:border-[#971921]"
              >
                {label} ({tabCount})
              </button>
            ))}
          </div>
        )}

        <span role="status" className="sr-only">
          {query.trim() && `${count} kết quả`}
        </span>

        {/* Scrollable Results Area */}
        <div ref={listRef} className="overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-5">
          {!query.trim() ? (
            <div className="py-2 text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Gợi ý tìm kiếm
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Thịt gấc tươi', 'Dầu gấc', 'Xôi gấc', 'Tương gấc cay', 'Hộp quà Tết 2027'].map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => changeQuery(label)}
                    className="rounded-full bg-[#FFF8F3] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#971921] border border-[#971921]/20 transition-colors hover:bg-[#971921] hover:text-white hover:border-[#971921]"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ) : count === 0 ? (
            <div className="text-center py-8 space-y-3">
              <p className="font-semibold text-sm text-[#36231D]">Không tìm thấy kết quả phù hợp</p>
              <button
                type="button"
                onClick={() => (result.totalCount ? setActiveTab('all') : changeQuery(''))}
                className="text-xs font-semibold text-[#971921] bg-[#FFF8F3] border border-[#971921]/25 px-4 py-2 rounded-full hover:bg-[#971921] hover:text-white transition-colors"
              >
                {result.totalCount ? 'Xem tất cả kết quả' : 'Xóa tìm kiếm'}
              </button>
            </div>
          ) : (
            visible.map(({ key, label, pluralNoun, icon: Icon, rows, select }) => {
              const isAllMode = activeTab === 'all';
              const shownRows = isAllMode ? rows.slice(0, 3) : rows;
              const hasMore = isAllMode && rows.length > 3;

              return (
                <section key={key} className="space-y-1.5">
                  <h2 className="flex items-center gap-2 text-xs font-bold text-[#971921] uppercase tracking-wider px-2">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {label} ({rows.length})
                    </span>
                  </h2>

                  <div>
                    {shownRows.map((row) => (
                      <button
                        key={row.id}
                        type="button"
                        data-result
                        onClick={() => {
                          close();
                          select(row.id);
                        }}
                        className="flex items-center w-full text-left gap-3.5 p-2 rounded-xl transition-colors hover:bg-[#FFF8F3] focus-visible:bg-[#FFF8F3] focus-visible:outline-[#971921] group"
                      >
                        <img
                          src={row.image}
                          alt=""
                          loading="lazy"
                          className="w-14 h-14 object-cover rounded-lg shrink-0 bg-[#FAF2E9]"
                        />
                        <span className="flex-1 min-w-0">
                          <span className="block font-semibold text-sm text-[#36231D] group-hover:text-[#971921] truncate">
                            {row.title}
                          </span>
                          <span className="block text-xs text-stone-500 truncate mt-0.5">
                            {row.detail}
                          </span>
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0 text-stone-400 group-hover:text-[#971921] group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>

                  {hasMore && (
                    <div className="px-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab(key)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#971921] hover:underline"
                      >
                        <span>Xem tất cả {rows.length} {pluralNoun}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>
      </div>
    </dialog>
  );
}
