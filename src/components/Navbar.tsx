import { useEffect, useRef, useState } from 'react';
import { Bookmark, Menu, MessageCircle, Search, X } from 'lucide-react';
import type { CurrentPage } from '../types';
import { href } from '../routes';

interface Props {
  currentPage: CurrentPage;
  onOpenSearch: () => void;
  savedCount: number;
}

const menu: [CurrentPage, string][] = [
  ['home','Trang chủ'],['products','Sản phẩm'],['combos','Hộp quà Tết'],['recipes','Công thức'],
  ['articles','Góc bếp'],['about','Về VIORA'],['faq','Hỏi đáp'],
];
const sections: Partial<Record<CurrentPage, CurrentPage>> = {
  'product-detail':'products','recipe-detail':'recipes','article-detail':'articles',
};

export function Wordmark() {
  return <a className="wordmark" href="/" aria-label="VIORA — Trang chủ">VI<span>O<svg aria-hidden="true" viewBox="0 0 31 18">
    <path d="M1 17Q4 5 1 2q13 5 10 15ZM13 15Q15 1 30 1Q25 16 13 15Z" fill="currentColor" />
  </svg></span>RA</a>;
}

export function Navbar({currentPage, onOpenSearch, savedCount}:Props) {
  const [open,setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!open) return;
    function close(e:KeyboardEvent) {
      if(e.key === 'Escape') {setOpen(false);menuButton.current?.focus()}
    }
    document.addEventListener('keydown',close);
    return ()=>document.removeEventListener('keydown', close);
  },[open]);
  const active = sections[currentPage] || currentPage;
  return <header className="shop-header" onClick={e=>{if((e.target as HTMLElement).closest('a')) setOpen(false)}}>
    <div className="shop-container nav-inner">
      <Wordmark/>
      <nav className="nav-desktop" aria-label="Điều hướng chính">{menu.map(([page,label]) =>
        <a key={page} href={href(page)} aria-current={page === active ? 'page' : undefined}>{label}</a>
      )}</nav>
      <div className="nav-tools">
        <button className="nav-icon" onClick={()=>{setOpen(false);onOpenSearch()}} title="Tìm kiếm (Ctrl + K)" aria-label="Tìm kiếm"><Search/></button>
        <a className="nav-icon bookmark" href="/da-luu" aria-label={'Công thức đã lưu ('+savedCount+')'} title="Công thức đã lưu"><Bookmark/>{savedCount>0 && <b>{savedCount}</b>}</a>
        <a className="nav-bag" href="/lien-he"><MessageCircle size={19}/><span>Nhận tư vấn</span></a>
        <button ref={menuButton} className="nav-icon nav-toggle" aria-expanded={open} aria-label={open?'Đóng menu':'Mở menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
    {open && <><div className="mobile-scrim" onClick={()=>setOpen(false)}/>
      <nav aria-label="Menu điện thoại" className="mobile-nav">
        {([...menu,['saved','Công thức đã lưu ('+savedCount+')'],['contact','Liên hệ']] as typeof menu).map(([page,label])=>
          <a key={page} aria-current={page===active?'page':undefined} href={href(page)}>{label}</a>)}
      </nav></>}
  </header>;
}
