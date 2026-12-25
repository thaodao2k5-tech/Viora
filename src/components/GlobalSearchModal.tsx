import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Search, X, ArrowRight, Utensils, Package, BookOpen, Gift } from 'lucide-react';
import type { Product, Combo, Recipe, Article } from '../types';
import { searchGlobal } from '../utils/filterAndSearch';
import { money } from '../store';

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
  price?: string;
}

interface ResultGroup {
  key: Exclude<SearchTab, 'all'>;
  label: string;
  icon: typeof Package;
  select: (id: string) => void;
  rows: ResultRow[];
}

export function GlobalSearchModal({
  isOpen, onClose, products, combos, recipes, articles,
  onSelectProduct, onSelectCombo, onSelectRecipe, onSelectArticle,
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
      key: 'products', label: 'Sản phẩm', icon: Package, select: onSelectProduct,
      rows: result.products.map((p) => ({
        id: p.id, title: p.name, detail: p.spec, image: p.image,
        price: p.stock === 0 ? 'Hết hàng' : money(p.expectedPrice),
      })),
    },
    {
      key: 'combos', label: 'Hộp quà', icon: Gift, select: onSelectCombo,
      rows: result.combos.map((c) => ({
        id: c.id, title: c.name, detail: c.code, image: c.image,
        price: c.stock === 0 ? 'Hết hàng' : money(c.price),
      })),
    },
    {
      key: 'recipes', label: 'Công thức', icon: Utensils, select: onSelectRecipe,
      rows: result.recipes.map((r) => ({
        id: r.id, title: r.title, detail: `${r.totalTime} · ${r.productName}`, image: r.image,
      })),
    },
    {
      key: 'articles', label: 'Bài viết', icon: BookOpen, select: onSelectArticle,
      rows: result.articles.map((a) => ({
        id: a.id, title: a.title, detail: a.summary, image: a.image,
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
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      className="mx-auto mt-[8dvh] w-[calc(100%-2rem)] max-w-2xl rounded-2xl shadow-2xl bg-white text-stone-900 overflow-hidden backdrop:bg-stone-950/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col max-h-[84dvh]">
        <div className="flex items-center gap-2 p-3 sm:p-4 border-b border-[#EAE4DF]">
          <Search className="w-5 h-5 text-[#B62429] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            enterKeyHint="search"
            aria-label="Tìm sản phẩm, hộp quà, món ăn hoặc bài viết"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
            placeholder="Tìm sản phẩm, hộp quà, món ăn…"
            className="min-w-0 flex-1 outline-none text-base"
          />
          {query && (
            <button type="button" onClick={() => changeQuery('')} className="text-stone-500 p-2" aria-label="Xóa từ khóa">
              <X className="w-4 h-4" />
            </button>
          )}
          <button type="button" onClick={close} className="shrink-0 text-xs font-medium text-[#B62429] bg-[#FFF8F3] px-3 py-2 rounded-lg">
            Đóng<span className="hidden sm:inline"> (Esc)</span>
          </button>
        </div>
        {query.trim() && (
          <div className="flex shrink-0 flex-wrap gap-1.5 px-3 py-2.5 border-b border-[#EAE4DF] text-xs">
            {tabs.map(({ key, label, count }) => (
              <button
                key={key}
                type="button"
                aria-pressed={activeTab === key}
                onClick={() => setActiveTab(key)}
                className="px-2.5 py-2 rounded-full font-medium text-stone-700 bg-[#FFF8F3] aria-pressed:bg-[#B62429] aria-pressed:text-white"
              >
                {label} ({count})
              </button>
            ))}
          </div>
        )}
        <span role="status" className="sr-only">{query.trim() && `${count} kết quả`}</span>
        <div ref={listRef} className="overflow-y-auto overscroll-contain p-3 sm:p-4 space-y-5">
          {!query.trim() ? (
            <div className="text-center py-6">
              <p className="text-sm text-stone-600">Gợi ý tìm kiếm</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {['Thịt gấc tươi', 'Dầu gấc', 'Xôi gấc', 'Tương gấc cay', 'Hộp quà Tết 2027'].map((label) => (
                  <button key={label} type="button" onClick={() => changeQuery(label)}
                    className="text-xs bg-[#FFF8F3] hover:bg-[#B62429] hover:text-white text-[#B62429] px-3 py-2 rounded-full border border-[#B62429]/20">
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ) : count === 0 ? (
            <div className="text-center py-8">
              <p className="font-semibold text-sm">Không tìm thấy kết quả phù hợp</p>
              <button
                type="button"
                onClick={() => result.totalCount ? setActiveTab('all') : changeQuery('')}
                className="mt-4 text-xs font-semibold text-[#B62429] bg-[#FFF8F3] px-4 py-2 rounded-xl"
              >
                {result.totalCount ? 'Xem tất cả kết quả' : 'Xóa tìm kiếm'}
              </button>
            </div>
          ) : visible.map(({ key, label, icon: Icon, rows, select }) => (
            <section key={key}>
              <h2 className="flex items-center gap-2 text-xs font-bold text-[#B62429] uppercase tracking-wider mb-1">
                <Icon className="w-4 h-4" /> {label} ({rows.length})
              </h2>
              {rows.map((row) => (
                <button
                  key={row.id}
                  type="button"
                  data-result
                  onClick={() => { close(); select(row.id); }}
                  className="flex items-center w-full text-left gap-3 p-2 rounded-xl hover:bg-[#FFF8F3] focus-visible:bg-[#FFF8F3] focus-visible:outline-[#B62429]"
                >
                  <img src={row.image} alt="" loading="lazy" className="w-12 h-12 object-cover rounded-lg shrink-0" />
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-sm">{row.title}</span>
                    <span className="block text-xs text-stone-600 truncate mt-1">{row.detail}</span>
                  </span>
                  {row.price
                    ? <span className="text-xs font-bold text-[#B62429] shrink-0">{row.price}</span>
                    : <ArrowRight className="w-4 h-4 shrink-0 text-stone-500" />}
                </button>
              ))}
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}
