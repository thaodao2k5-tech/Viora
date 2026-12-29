import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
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
  const hasSocials = Boolean(settings.facebook || settings.zalo);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 36" preserveAspectRatio="none">
          <path d="M0,24 C320,4 720,38 1440,12 L1440,36 L0,36 Z" fill="currentColor" />
        </svg>
      </div>
      <footer className="shop-footer">
        <div className="shop-container">
          <div className="foot-grid">
            <div className="viora-footer-brand">
              <Wordmark />
              <p className="viora-footer-slogan">Sắc đỏ Gấc Việt</p>
              <p className="viora-footer-desc">
                Tinh túy gấc Việt nguyên bản, mang sắc đỏ tự nhiên và sự tiện lợi vào từng bữa cơm gia đình.
              </p>
              {hasSocials && (
                <div className="viora-footer-socials" aria-label="Kênh chính thức của VIORA">
                  {settings.facebook && (
                    <a
                      href={settings.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook VIORA"
                      className="viora-footer-social-btn"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2Z" />
                      </svg>
                    </a>
                  )}
                  {settings.zalo && (
                    <a
                      href={settings.zalo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Zalo VIORA"
                      className="viora-footer-social-btn"
                    >
                      <span className="text-[11px] font-bold leading-none">Zalo</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div>
              <h2>Khám phá VIORA</h2>
              <nav aria-label="Khám phá VIORA">
                <a href="/ve-viora">Về VIORA</a>
                <a href="/san-pham">Sản phẩm</a>
                <a href="/hop-qua">Hộp quà Tết</a>
                <a href="/cong-thuc">Công thức món ngon</a>
                <a href="/bai-viet">Góc bếp VIORA</a>
              </nav>
            </div>

            <div>
              <h2>Hỗ trợ khách hàng</h2>
              <nav aria-label="Hỗ trợ khách hàng">
                <a href="/hoi-dap">Câu hỏi thường gặp</a>
                <a href="/chinh-sach">Quy trình tư vấn</a>
                <a href="/chinh-sach#quyen-rieng-tu">Chính sách bảo mật</a>
              </nav>
            </div>

            <div>
              <h2>Kết nối với VIORA</h2>
              {(settings.hotline || settings.email || settings.address) && (
                <div className="viora-footer-contacts">
                  {settings.hotline && (
                    <a href={'tel:' + settings.hotline.replace(/\s/g, '')}>
                      <Phone size={15} aria-hidden="true" />
                      <span>{settings.hotline}</span>
                    </a>
                  )}
                  {settings.email && (
                    <a href={'mailto:' + settings.email}>
                      <Mail size={15} aria-hidden="true" />
                      <span>{settings.email}</span>
                    </a>
                  )}
                  {settings.address && (
                    <span className="viora-footer-address">
                      <MapPin size={15} aria-hidden="true" />
                      <span>{settings.address}</span>
                    </span>
                  )}
                </div>
              )}
              <a href="/lien-he" className="viora-footer-cta">
                <span>Liên hệ tư vấn</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="foot-line">
            <span>© {new Date().getFullYear()} VIORA. Tinh túy gấc Việt.</span>
            <button type="button" onClick={scrollToTop} className="viora-footer-top">
              <span>Về đầu trang</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
