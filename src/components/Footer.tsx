import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import type { ShopSettings } from '../store';
import { Wordmark } from './Navbar';

export function Contacts({settings:s}:{settings:ShopSettings}){
  return <div className="shop-contacts">
    {s.hotline && <a href={'tel:'+s.hotline.replace(/\s/g,'')}><Phone/>{s.hotline}</a>}
    {s.email && <a href={'mailto:'+s.email}><Mail/>{s.email}</a>}
    {s.address && <span><MapPin/>{s.address}</span>}
    {s.facebook && <a href={s.facebook} target="_blank" rel="noopener noreferrer">Facebook<ArrowUpRight/></a>}
    {s.zalo && <a href={s.zalo} target="_blank" rel="noopener noreferrer">Zalo<ArrowUpRight/></a>}
  </div>;
}

export function Footer({settings}:{settings:ShopSettings}) {
  return <footer className="shop-footer">
    <div className="shop-container">
      <div className="foot-grid">
        <div><Wordmark/><p>Sắc đỏ gấc Việt trong căn bếp<br/> của mỗi gia đình.</p></div>
        <div><h2>Khám phá</h2><a href="/san-pham">Sản phẩm</a><a href="/hop-qua">Hộp quà Tết</a><a href="/cong-thuc">Công thức</a><a href="/da-luu">Công thức đã lưu</a><a href="/bai-viet">Góc bếp</a></div>
        <div><h2>Hỗ trợ</h2><a href="/hoi-dap">Câu hỏi thường gặp</a><a href="/chinh-sach">Quy trình tư vấn</a><a href="/chinh-sach#quyen-rieng-tu">Quyền riêng tư</a></div>
        <div><h2>Liên hệ VIORA</h2><a href="/ve-viora">Về thương hiệu</a><a href="/lien-he">Gửi yêu cầu tư vấn <ArrowUpRight size={16}/></a><Contacts settings={settings}/></div>
      </div>
      <div className="foot-line">© {new Date().getFullYear()} VIORA <a href="/">Về trang chủ ↑</a></div>
    </div>
  </footer>;
}
