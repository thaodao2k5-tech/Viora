const sections = [
  {
    id: 'quy-trinh-tu-van',
    title: 'Quy trình tư vấn và đặt mua',
    body: [
      'VIORA nhận yêu cầu tư vấn qua biểu mẫu trên website và trả lời bằng tin nhắn Zalo. Website không có giỏ hàng và không thu tiền trực tuyến.',
      'Sau khi bạn gửi biểu mẫu, hệ thống cấp mã dạng TV-XXXXXXXXXXXX. VIORA nhắn lại để tư vấn, báo giá, thống nhất số lượng, cách giao nhận và hình thức thanh toán. Đơn chỉ được chốt khi hai bên đã xác nhận trong cuộc trao đổi.',
      'Giá hiển thị trên website là giá tham khảo tại thời điểm xem. Tình trạng hàng và giá cuối cùng được xác nhận khi VIORA nhắn tin.',
    ],
  },
  {
    id: 'giao-nhan',
    title: 'Giao nhận và đổi trả',
    body: [
      'Phí giao hàng, thời gian giao và cách nhận hàng được thỏa thuận riêng với từng khách trước khi chốt đơn.',
      'Nếu sản phẩm gặp vấn đề về chất lượng hoặc giao sai, hãy nhắn cho VIORA qua chính cuộc trò chuyện Zalo đã tư vấn, kèm mã TV- và hình ảnh. Hai bên sẽ thống nhất cách xử lý. Chính sách đổi trả chi tiết sẽ được bổ sung khi nhóm hoàn tất quy trình vận hành.',
    ],
  },
  {
    id: 'quyen-rieng-tu',
    title: 'Quyền riêng tư và dữ liệu cá nhân',
    body: [
      'VIORA thu thập họ tên, số Zalo, email (nếu bạn nhập), sản phẩm quan tâm và nội dung ghi chú. Thông tin chỉ dùng để liên hệ tư vấn cho đúng yêu cầu của bạn và chỉ được xử lý khi bạn tích đồng ý trên biểu mẫu.',
      'Thông tin này chỉ thành viên VIORA được cấp quyền quản trị mới xem được. VIORA không bán hay chia sẻ cho bên thứ ba vì mục đích quảng cáo.',
      'Yêu cầu tư vấn được lưu tối đa 12 tháng, sau đó bị xóa. Bạn có thể yêu cầu xóa sớm hơn bất cứ lúc nào bằng cách nhắn cho VIORA qua Zalo kèm mã TV- của mình.',
      'Website ghi lại số liệu truy cập ẩn danh (trang đã xem, lượt mở biểu mẫu) bằng mã phiên ngẫu nhiên, không kèm tên, số điện thoại hay địa chỉ IP, và có thể dùng Google Analytics để đo hiệu quả. Nếu trình duyệt bật Do Not Track hoặc Global Privacy Control, VIORA không ghi các số liệu này.',
      'Danh sách công thức đã lưu chỉ nằm trong trình duyệt của bạn, không gửi lên máy chủ.',
    ],
  },
];

export function PolicyView() {
  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-3 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#B62429]">Minh bạch với khách hàng</p>
        <h1 className="font-serif text-3xl font-bold text-[#36231D] sm:text-4xl">Chính sách cửa hàng</h1>
        <nav aria-label="Mục lục" className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
          {sections.map(section => <a key={section.id} className="text-link" href={'#' + section.id}>{section.title}</a>)}
        </nav>
      </header>
      {sections.map(section => (
        <section key={section.id} id={section.id} className="scroll-mt-24 space-y-3 rounded-3xl border border-[#EAE4DF] bg-white p-6 sm:p-8">
          <h2 className="font-serif text-xl font-bold text-[#36231D]">{section.title}</h2>
          {section.body.map(paragraph => <p key={paragraph} className="text-sm leading-relaxed text-stone-700">{paragraph}</p>)}
        </section>
      ))}
      <p className="text-center text-sm text-stone-600">
        Cần hỗ trợ thêm? <a className="text-link" href="/lien-he">Gửi yêu cầu tư vấn</a>
      </p>
    </div>
  );
}
