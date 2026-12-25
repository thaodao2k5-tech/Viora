import { Article } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'kien-thuc-sac-to-carotenoid-trong-gac',
    title: 'Sắc đỏ của trái gấc và những dưỡng chất tự nhiên quý giá',
    category: 'kien-thuc',
    categoryLabel: 'Kiến thức về gấc',
    slug: 'sac-do-trai-gac-va-duong-chat-tu-nhien',
    image: '/assets/recipes/sinh-to-gac-xoai.jpg',
    summary:
      'Tìm hiểu nguồn gốc sắc đỏ thắm đặc trưng của trái gấc tự nhiên, sự dồi dào của hợp chất beta-carotene, lycopene và cách cơ thể hấp thu tối ưu.',
    date: '24/10/2026',
    readTime: '4 phút đọc',
    content: [
      {
        heading: 'Sắc tố tự nhiên làm nên tên gọi "trái từ thiên đường"',
        paragraphs: [
          'Trái gấc (Momordica cochinchinensis) từ lâu đã gắn bó sâu sắc với văn hóa ẩm thực truyền thống Việt Nam, đặc biệt là sắc đỏ thắm không thể thiếu trong các mâm xôi ngày Tết và lễ cưới hỏi tượng trưng cho sự may mắn, đủ đầy.',
          'Điểm đặc biệt tạo nên màu đỏ son óng ánh của màng gấc chính là hàm lượng cao các sắc tố thuộc nhóm carotenoid tự nhiên, nổi bật nhất là beta-carotene (tiền vitamin A) và lycopene.',
        ],
      },
      {
        heading: 'Đặc tính hòa tan trong dầu và hấp thu',
        paragraphs: [
          'Các vi chất carotenoid trong gấc là hợp chất tan trong chất béo. Do đó, khi chế biến gấc cùng chút dầu thực vật, mỡ lành mạnh hoặc thưởng thức kèm các món ăn có chất béo tự nhiên, cơ thể sẽ hấp thu các dưỡng chất này một cách dễ dàng và hiệu quả hơn.',
          'Đây cũng là lý do vì sao phương pháp đồ xôi truyền thống thường có bước rưới chút mỡ gà hoặc nước cốt dừa sau cùng – vừa giúp xôi bóng hạt, vừa hỗ trợ hấp thu dưỡng chất.',
        ],
      },
      {
        heading: 'Ghi nhận về chăm sóc sức khỏe khoa học',
        paragraphs: [
          'Gấc là nguồn thực phẩm tự nhiên giàu dinh dưỡng bổ sung cho chế độ ăn uống thường nhật. VIORA trân trọng giá trị ẩm thực này và mang đến các định dạng tiện lợi, hỗ trợ bạn dễ dàng bổ sung màu sắc và vi chất tự nhiên vào bữa cơm gia đình.',
        ],
      },
    ],
    references: ['Tài liệu nghiên cứu thành phần dinh dưỡng quả gấc Việt Nam, Viện Dinh Dưỡng Quốc Gia.'],
    relatedProductIds: ['dau-gac-ep-lanh', 'thit-gac-tuoi'],
  },
  {
    id: 'meo-nau-xoi-gac-do-tuoi-khong-bi-xin-mau',
    title: 'Mẹo đồ xôi gấc lên màu đỏ tươi, dẻo bóng suốt cả ngày',
    category: 'nau-an',
    categoryLabel: 'Ứng dụng nấu ăn',
    slug: 'meo-do-xoi-gac-len-mau-do-tuoi',
    image: '/assets/recipes/xoi-gac-nuoc-cot-dua.jpg',
    summary:
      'Bí quyết nhỏ từ gian bếp truyền thống: Tại sao nên bóp thịt gấc cùng một chút rượu trắng trước khi trộn nếp và thời điểm rưới nước cốt dừa lý tưởng.',
    date: '18/10/2026',
    readTime: '3 phút đọc',
    content: [
      {
        heading: 'Bí quyết kích hoạt sắc đỏ cùng rượu trắng',
        paragraphs: [
          'Nhiều người thường thắc mắc vì sao xôi gấc sau khi đồ đôi khi bị ngả sang màu cam nhạt hoặc sẫm tối thay vì màu đỏ son tươi tắn. Bí quyết nằm ở một thìa rượu trắng.',
          'Khi bóp màng gấc với rượu trắng khoảng 5 phút trước khi trộn vào gạo nếp, nồng độ cồn nhẹ sẽ giúp hòa tan và giải phóng tối đa sắc tố màng gấc, giúp màu sắc bám chặt vào từng hạt nếp và giữ sắc đỏ tươi bền bỉ qua nhiệt độ cao.',
        ],
      },
      {
        heading: 'Kỹ thuật đồ 2 lần lửa cho hạt nếp ngậm no hơi',
        paragraphs: [
          'Lần 1: Đồ xôi khoảng 25-30 phút cho nếp chín tới, sau đó mở vung xới đều.',
          'Lần 2: Pha nước cốt dừa cùng chút đường cát và dầu ăn, rưới đều lên mặt xôi, xới tơi rồi đồ thêm 10 phút. Hạt xôi sẽ nở căng, bóng bẩy và mềm dẻo từ sáng đến tối.',
        ],
      },
    ],
    relatedProductIds: ['thit-gac-tuoi', 'dau-gac-ep-lanh'],
  },
  {
    id: 'huong-dan-bao-quan-cac-dong-san-pham-gac',
    title: 'Cách bảo quản dầu gấc và thịt gấc đúng cách để giữ trọn độ tươi',
    category: 'bao-quan',
    categoryLabel: 'Sử dụng & bảo quản',
    slug: 'cach-bao-quan-cac-dong-san-pham-gac-viora',
    image: '/assets/viora/product-dau-gac.png',
    summary:
      'Những lưu ý quan trọng về nhiệt độ, ánh sáng và cách đậy kín nắp giúp dầu gấc không bị oxy hóa và thịt gấc tươi bảo toàn hương vị tự nhiên.',
    date: '12/10/2026',
    readTime: '3 phút đọc',
    content: [
      {
        heading: 'Đối với Dầu gấc ép lạnh',
        paragraphs: [
          'Dầu gấc rất nhạy cảm với ánh sáng mặt trời trực tiếp và nhiệt độ cao. Vì thế, chai dầu gấc VIORA được thiết kế dạng thủy tinh tối màu để hạn chế tia UV.',
          'Sau mỗi lần sử dụng, cần lau sạch miệng chai và vặn chặt nắp. Bảo quản ở nơi râm mát trong gian bếp, tránh đặt cạnh bếp nấu phát nhiệt.',
        ],
      },
      {
        heading: 'Đối với Thịt gấc tươi và Gấc cô đặc',
        paragraphs: [
          'Sau khi mở nắp vặn túi tiện lợi, nếu không dùng hết trong một lần, hãy xoay nắp kín ngay lập tức.',
          'Nếu dự định dùng trong vòng 1-2 tuần, bảo quản ở ngăn mát tủ lạnh (dưới 4°C). Nếu muốn lưu giữ lâu hơn (3-6 tháng), hãy cất túi thịt gấc vào ngăn đông lạnh. Khi dùng chỉ cần để xuống ngăn mát trước vài giờ hoặc rã đông tự nhiên ở nhiệt độ phòng.',
        ],
      },
    ],
    relatedProductIds: ['dau-gac-ep-lanh', 'thit-gac-tuoi', 'gac-co-dac'],
  },
  {
    id: 'cau-chuyen-thuong-hieu-viora',
    title: 'Câu chuyện VIORA: Khát vọng đưa sắc đỏ gấc Việt vào bữa ăn hiện đại',
    category: 'cau-chuyen',
    categoryLabel: 'Câu chuyện VIORA',
    slug: 'cau-chuyen-thuong-hieu-viora-sac-gac-tu-nhien',
    image: '/assets/viora/viora-hero-cover.png',
    summary:
      'Hành trình từ sự trăn trở với trái gấc quê hương đến việc phát triển những sản phẩm tiện lợi, dễ sử dụng cho gia đình bận rộn.',
    date: '05/10/2026',
    readTime: '4 phút đọc',
    content: [
      {
        heading: 'Từ ký ức mâm cỗ quê đến nhịp sống thành thị',
        paragraphs: [
          'Trái gấc với mỗi người Việt Nam gắn liền với những sớm mẹ dậy nhóm bếp đồ xôi ngày lễ Tết, với màu đỏ thắm của niềm vui và đoàn tụ gia đình.',
          'Thế nhưng trong nhịp sống hiện đại vội vã, việc tìm mua một quả gấc chín, bổ tách hạt, dính màu đỏ lên tay và sơ chế công phu khiến nhiều người đành ngậm ngùi bỏ qua món ăn truyền thống này trong bữa cơm hằng ngày.',
        ],
      },
      {
        heading: 'Giải pháp ẩm thực tiện lợi từ VIORA',
        paragraphs: [
          'VIORA ra đời với mong muốn giải phóng công sức cho người nội trợ: giữ nguyên độ tươi ngon nguyên bản từ quả gấc Việt qua các quy cách tiện dụng như túi nắp vặn, chai thủy tinh thanh lịch.',
          'Chúng tôi tin rằng ẩm thực truyền thống chỉ thực sự bền vững khi nó dễ dàng hòa vào nhịp sống thường nhật của mọi gia đình.',
        ],
      },
    ],
    relatedProductIds: ['dau-gac-ep-lanh', 'tuong-ot-gac', 'thit-gac-tuoi', 'gac-co-dac'],
  },
  {
    id: 'sang-tao-am-thuc-cung-tuong-ot-gac',
    title: 'Sáng tạo ẩm thực: Khi tương ớt kết hợp vị ngọt bùi của gấc',
    category: 'nau-an',
    categoryLabel: 'Ứng dụng nấu ăn',
    slug: 'sang-tao-am-thuc-cung-tuong-ot-gac',
    image: '/assets/recipes/canh-ga-nuong-tuong-gac.jpg',
    summary:
      'Không chỉ đơn thuần là gia vị chấm cay thông thường, tương ớt gấc VIORA mở ra vô vàn cảm hứng nêm nếm cho các món rim, sốt và ướp nướng.',
    date: '28/09/2026',
    readTime: '3 phút đọc',
    content: [
      {
        heading: 'Hương vị cay hài hòa không gắt',
        paragraphs: [
          'Điểm đặc trưng nhất của tương ớt gấc là vị cay êm đằm, không cay xé cổ họng như ớt thông thường nhờ có chất béo bùi tự nhiên từ thịt quả gấc trung hòa vị cay.',
          'Chính nhờ sự cân bằng này, tương ớt gấc có thể ứng dụng đa dạng vào các món sườn rim, gà kho cay ngọt, sốt spaghetti kiểu Á hoặc làm gia vị chấm đồ chiên cho cả gia đình.',
        ],
      },
    ],
    relatedProductIds: ['tuong-ot-gac'],
  },
];
