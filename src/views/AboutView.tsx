import React from 'react';
import { Clock, Leaf, MoveRight, ShieldCheck } from 'lucide-react';
import { useReveal } from '../utils/useReveal';
import type { CurrentPage } from '../types';

interface AboutViewProps {
  onNavigate: (page: CurrentPage) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const introReveal = useReveal<HTMLElement>(0.12);
  const storyReveal = useReveal<HTMLElement>(0.12);
  const directionReveal = useReveal<HTMLElement>(0.12);
  const valuesReveal = useReveal<HTMLElement>(0.12);
  const partnerReveal = useReveal<HTMLElement>(0.12);

  return (
    <div className="font-sans">
      {/* Section 1 – Hero thương hiệu */}
      <section className="w-full bg-[#8B181B] lg:-mt-2">
        <img
          src="/assets/viora/viora-hero-cover.png"
          alt="VIORA – Sắc đỏ Gấc Việt"
          className="block w-full h-auto"
        />
      </section>

      {/* Section 2 – Giới thiệu thương hiệu */}
      <section
        ref={introReveal.ref}
        className={`w-full bg-[#FFF8F3] py-16 lg:py-24 reveal-block${introReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#971921]">
            Gìn giữ tinh hoa gấc Việt
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-[1.8] text-[#36231D]">
            Từ hương vị truyền thống đến gian bếp hiện đại, VIORA mong muốn đưa trái gấc Việt trở thành
            nguyên liệu quen thuộc, tiện lợi trong mỗi bữa ăn gia đình.
          </p>
        </div>
      </section>

      {/* Section 3 – Câu chuyện của VIORA */}
      <section
        ref={storyReveal.ref}
        className={`w-full bg-white py-16 lg:py-24 reveal-block${storyReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#FAF2E9]">
              <img
                src="/assets/viora/article-gac-fruit.jpg"
                alt="Trái gấc tươi bổ đôi với lớp màng gấc đỏ tự nhiên"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="space-y-5">
              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#8F1B20]">
                Khởi nguồn từ trái gấc Việt
              </h2>
              <p className="text-base leading-[1.8] text-stone-700">
                Trong ký ức của nhiều thế hệ người Việt, trái gấc luôn gắn liền với mâm cỗ ngày Tết và
                những dịp sum vầy, mang sắc đỏ thắm tượng trưng cho điềm lành và sự đủ đầy.
              </p>
              <p className="text-base leading-[1.8] text-stone-700">
                Tuy nhiên, các công đoạn sơ chế thủ công như chọn quả, bổ vỏ và tách hạt thường tốn
                nhiều thời gian. VIORA mong muốn gìn giữ sắc đỏ và hương vị quen thuộc ấy dưới hình thức
                gọn nhẹ, dễ sử dụng hơn trong đời sống hiện đại.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 – Định hướng phát triển */}
      <section
        ref={directionReveal.ref}
        className={`w-full bg-white pb-16 lg:pb-24 reveal-block${directionReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 space-y-5 lg:order-1">
              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#8F1B20]">
                Hương vị truyền thống, cách dùng hiện đại
              </h2>
              <p className="text-base leading-[1.8] text-stone-700">
                VIORA phát triển các dòng sản phẩm tiện dụng từ gấc gồm dầu gấc ép lạnh, tương gấc cay,
                thịt gấc tươi và gấc cô đặc, phù hợp cho cả món mặn, món ngọt lẫn thức uống hằng ngày.
              </p>
              <p className="text-base leading-[1.8] text-stone-700">
                Mỗi sản phẩm đều đi kèm hướng dẫn sử dụng và bảo quản cụ thể cùng bộ công thức gợi ý,
                giúp việc đưa sắc gấc vào bữa cơm gia đình trở nên nhẹ nhàng và gần gũi hơn.
              </p>
              <div className="pt-1">
                <a
                  href="/san-pham"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('products');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#971921] hover:underline underline-offset-4"
                >
                  <span>Khám phá sản phẩm</span>
                  <MoveRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="order-1 aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#FAF2E9] lg:order-2">
              <img
                src="/assets/viora/article-xoi-gac-prep.jpg"
                alt="Xôi gấc đỏ tươi đồ trong xửng tre truyền thống"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 – Giá trị thương hiệu */}
      <section
        ref={valuesReveal.ref}
        className={`w-full bg-[#FAF0E2] py-16 lg:py-24 reveal-block${valuesReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#971921]">
            Giá trị VIORA theo đuổi
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
            <div className="space-y-3 text-center">
              <Leaf className="mx-auto text-[#971921]" size={36} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-sans text-lg font-semibold text-[#36231D]">
                Trân trọng tự nhiên
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-stone-700">
                Gìn giữ sắc đỏ và hương vị đặc trưng vốn có của màng gấc Việt trong từng sản phẩm.
              </p>
            </div>

            <div className="space-y-3 text-center">
              <Clock className="mx-auto text-[#971921]" size={36} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-sans text-lg font-semibold text-[#36231D]">
                Tiện lợi mỗi ngày
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-stone-700">
                Quy cách đóng gói gọn gàng, chế biến sẵn giúp tiết kiệm thời gian sơ chế mà vẫn tròn vị.
              </p>
            </div>

            <div className="space-y-3 text-center">
              <ShieldCheck className="mx-auto text-[#971921]" size={36} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-sans text-lg font-semibold text-[#36231D]">
                Trung thực và minh bạch
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-stone-700">
                Chia sẻ rõ ràng thông tin nguồn cung ứng, thành phần và cách bảo quản cho từng sản phẩm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 – Đồng hành cùng Moocos */}
      <section
        id="minh-bach-nguon-goc"
        ref={partnerReveal.ref}
        className={`w-full bg-white py-16 lg:py-24 reveal-block${partnerReveal.visible ? ' is-visible' : ''}`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#8F1B20]">
            Đồng hành cùng Moocos
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#EAE4DF]">
            <div className="space-y-3 md:pr-10 lg:pr-14">
              <h3 className="font-sans text-lg font-semibold text-[#971921]">
                Vai trò của thương hiệu VIORA
              </h3>
              <p className="text-base leading-[1.8] text-stone-700">
                VIORA là thương hiệu phát triển ý tưởng, xây dựng bộ giải pháp ẩm thực và phân phối các
                dòng sản phẩm gấc dưới bao bì, nhãn hiệu riêng, đồng thời chia sẻ các công thức ứng
                dụng vào bữa ăn thường nhật.
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#EAE4DF] md:border-t-0 md:pt-0 md:pl-10 lg:pl-14">
              <h3 className="font-sans text-lg font-semibold text-[#971921]">
                Đối tác cung ứng Moocos
              </h3>
              <p className="text-base leading-[1.8] text-stone-700">
                Moocos là đối tác cung ứng nguồn nguyên liệu gấc và hỗ trợ kỹ thuật chiết xuất/tiệt trùng
                theo định hướng thỏa thuận của dự án, đảm bảo nguồn gấc ổn định và minh bạch trước khi
                đóng gói thương phẩm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 – CTA cuối trang */}
      <section className="w-full border-t border-[#EAE4DF] bg-[#FFF8F3] py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#971921]">
            Mang sắc đỏ gấc Việt vào bữa cơm nhà
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/san-pham"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('products');
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#971921] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#7A131A]"
            >
              <span>Khám phá sản phẩm</span>
              <MoveRight size={17} aria-hidden="true" />
            </a>

            <a
              href="/lien-he"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#971921] px-7 text-sm font-semibold text-[#971921] transition-colors hover:bg-[#971921]/8"
            >
              Liên hệ VIORA
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
