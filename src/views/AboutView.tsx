import React from 'react';
import { BRAND_CONFIG } from '../data/config';
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Award,
  Sparkles,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { CurrentPage } from '../types';

interface AboutViewProps {
  onNavigate: (page: CurrentPage) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* 1. Header Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#FFF8F3] px-3.5 py-1.5 rounded-full border border-[#EAE4DF] text-xs font-semibold text-[#B62429]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>VỀ THƯƠNG HIỆU VIORA</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 leading-tight">
          Gìn giữ giá trị gấc Việt, làm mới cách sử dụng mỗi ngày
        </h1>

        <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
          Gấc từ lâu đã gắn liền với ẩm thực Việt Nam, nhưng nhiều người vẫn chỉ sử dụng trong những món ăn truyền thống hoặc dịp đặc biệt. VIORA mong muốn thay đổi điều đó bằng những sản phẩm gấc chế biến sẵn, tiện lợi và phù hợp với gian bếp hiện đại. Hợp tác cùng Moocos, chúng tôi chú trọng cung cấp thông tin rõ ràng về nguồn gốc, thành phần và cách sử dụng, đồng thời chia sẻ những công thức chế biến thiết thực để gấc trở thành nguyên liệu quen thuộc hơn trong bữa ăn hằng ngày.
        </p>

        {/* Hai nhãn thông tin bên dưới */}
        <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold text-stone-700">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-[#EAE4DF] shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#B62429]" />
            <span>Nguồn gốc sản phẩm minh bạch từ Moocos</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-[#EAE4DF] shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Thông tin thành phần và hướng dẫn sử dụng rõ ràng</span>
          </div>
        </div>
      </div>

      {/* Official Cover Banner Artwork */}
      <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-stone-200/80 bg-[#8B181B] relative">
        <div className="absolute inset-0 ring-1 ring-inset ring-amber-400/20 pointer-events-none z-10" />
        <img
          src="/assets/viora/viora-hero-cover.png"
          alt="VIORA – Sắc đỏ Gấc Việt - Nghệ thuật gấc Việt"
          className="w-full h-auto object-cover max-h-[420px]"
          loading="lazy"
        />
      </div>

      {/* 2. Brand Story & Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <span className="text-xs font-bold text-[#B62429] uppercase tracking-widest block">
            Định hướng phát triển
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900 leading-snug">
            Đưa hương vị gấc thân thuộc vào gian bếp hiện đại
          </h2>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Trong ký ức của nhiều thế hệ người Việt, trái gấc luôn hiện diện trong những dịp quan trọng với sắc đỏ tươi tắn biểu trưng cho điềm lành và sum vầy. Tuy nhiên, các công đoạn sơ chế thủ công như chọn quả, bổ vỏ và tách hạt thường tốn nhiều thì giờ.
          </p>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            VIORA mang đến các sản phẩm chế biến sẵn chất lượng cao: từ chai dầu gấc ép lạnh cho cháo, súp, tương gấc cay thơm nhẹ chấm món chiên, đến túi thịt gấc tươi đồ xôi chuẩn vị và gấc cô đặc chua ngọt dễ pha chế. Tất cả đều đi kèm hướng dẫn chi tiết giúp việc vào bếp trở nên nhẹ nhàng, thuận tiện.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-stone-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Sản phẩm chế biến sẵn, tiện sử dụng</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Hướng dẫn chế biến và bảo quản chi tiết</span>
            </div>
          </div>
        </div>

        <div className="bg-[#FFF8F3] p-8 rounded-3xl border border-[#EAE4DF] relative">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#B62429] text-white flex items-center justify-center font-bold text-xl shadow-md">
              V
            </div>

            <h3 className="font-bold text-stone-900 text-lg">
              3 Nguyên tắc cốt lõi của VIORA
            </h3>

            <div className="space-y-3 pt-2 text-xs sm:text-sm text-stone-700">
              <div className="p-3.5 bg-white rounded-xl border border-[#EAE4DF]/70">
                <strong className="text-stone-900 block mb-1">1. Tự nhiên & Lành tính</strong>
                Tôn trọng trọn vẹn màu sắc tự nhiên và dưỡng chất vốn có của quả gấc, chú trọng an toàn và sức khỏe gia đình.
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-[#EAE4DF]/70">
                <strong className="text-stone-900 block mb-1">2. Tiện lợi trong từng thao tác</strong>
                Bao bì thiết kế thông minh, chế biến sẵn tiện sử dụng, dễ dàng định lượng và bảo quản sạch sẽ trong tủ lạnh.
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-[#EAE4DF]/70">
                <strong className="text-stone-900 block mb-1">3. Trung thực & Minh bạch</strong>
                Cung cấp thông tin chuẩn xác về nguồn gốc Moocos, thành phần thực tế và hướng dẫn sử dụng chi tiết cho từng sản phẩm.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. TRANSPARENCY & MOOCOS PARTNERSHIP */}
      <section
        id="minh-bach-nguon-goc"
        className="bg-white rounded-3xl border border-[#EAE4DF] p-8 sm:p-12 shadow-sm space-y-8"
      >
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#B62429] uppercase tracking-wider bg-[#FFF8F3] px-3 py-1 rounded-md">
            <ShieldCheck className="w-4 h-4" />
            <span>Nguồn gốc & Minh bạch thông tin</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            Hợp tác cung ứng cùng Moocos
          </h2>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Nhằm đảm bảo sự minh bạch cao nhất đối với người tiêu dùng và khách hàng:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-[#FFF8F3]/60 rounded-2xl border border-[#EAE4DF] space-y-3">
            <div className="flex items-center gap-2 font-bold text-stone-900 text-sm">
              <HeartHandshake className="w-5 h-5 text-[#B62429]" />
              <span>Vai trò của thương hiệu VIORA</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              VIORA là thương hiệu phát triển ý tưởng, xây dựng bộ giải pháp ẩm thực và phân phối các
              dòng sản phẩm gấc dưới bao bì, nhãn hiệu riêng. Chúng tôi tập trung nghiên cứu khẩu vị,
              tiện ích bao bì và các công thức ứng dụng vào đời sống thường nhật.
            </p>
          </div>

          <div className="p-6 bg-[#FFF8F3]/60 rounded-2xl border border-[#EAE4DF] space-y-3">
            <div className="flex items-center gap-2 font-bold text-stone-900 text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <span>Đối tác cung ứng Moocos</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Moocos là đối tác cung ứng nguồn nguyên liệu gấc và hỗ trợ kỹ thuật chiết xuất/tiệt trùng
              theo định hướng thỏa thuận của dự án. Sự hợp tác này đảm bảo nguồn gấc dồi dào, ổn định
              chất lượng màng gấc tươi trước khi đóng gói thương phẩm.
            </p>
          </div>
        </div>

        {/* Value Highlights */}
        <div className="pt-6 border-t border-[#EAE4DF] grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-[#EAE4DF] bg-[#FFF8F3]/40 text-center space-y-2">
            <FileText className="w-8 h-8 text-[#B62429] mx-auto" />
            <div className="font-semibold text-xs text-stone-800">Nguồn gốc rõ ràng</div>
            <div className="text-[12px] text-stone-600">
              Nguyên liệu tuyển chọn từ vùng trồng gấc Việt hợp tác cùng Moocos.
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-[#EAE4DF] bg-[#FFF8F3]/40 text-center space-y-2">
            <Award className="w-8 h-8 text-[#B62429] mx-auto" />
            <div className="font-semibold text-xs text-stone-800">Quy trình chọn lọc</div>
            <div className="text-[12px] text-stone-600">
              Công nghệ ép lạnh và tiệt trùng tiên tiến hạn chế tác động nhiệt.
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-[#EAE4DF] bg-[#FFF8F3]/40 text-center space-y-2">
            <Sparkles className="w-8 h-8 text-[#B62429] mx-auto" />
            <div className="font-semibold text-xs text-stone-800">Hướng dẫn sử dụng chi tiết</div>
            <div className="text-[12px] text-stone-600">
              Đi kèm định lượng, cách bảo quản và công thức nấu nướng phong phú.
            </div>
          </div>
        </div>
      </section>

      {/* 4. Contact CTA */}
      <div className="text-center bg-[#FFF8F3] p-8 sm:p-10 rounded-3xl border border-[#EAE4DF] space-y-4">
        <h3 className="font-serif text-2xl font-bold text-stone-900">
          Cần thêm thông tin về sản phẩm hoặc hợp tác?
        </h3>
        <p className="text-stone-600 text-sm max-w-xl mx-auto">
          Đội ngũ VIORA luôn sẵn lòng hỗ trợ giải đáp mọi thắc mắc của bạn về sản phẩm gấc và các bộ hộp quà Tết 2027.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-2 bg-[#B62429] hover:bg-[#8F1B20] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl shadow-sm transition-all"
        >
          <span>Liên hệ với đội ngũ VIORA</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
