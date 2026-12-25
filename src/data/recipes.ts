import { Recipe } from '../types';

export const RECIPES: Recipe[] = [
  // ==========================================
  // 1. TƯƠNG GẤC CAY VIORA (01 - 05)
  // ==========================================
  {
    id: 'canh-ga-nuong-tuong-gac',
    title: 'Cánh gà nướng tương gấc cay',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/canh-ga-nuong-tuong-gac.jpg',
    productId: 'tuong-ot-gac',
    productName: 'Tương Gấc Cay VIORA (230 g)',
    prepTime: '15 phút (ướp 30 phút)',
    cookTime: '25–35 phút',
    totalTime: '45–50 phút',
    servings: '3 phần',
    difficulty: 'Dễ',
    description:
      'Lớp sốt tương gấc cay giúp cánh gà có vị đậm đà và màu sắc ấm áp. Công thức kết hợp mật ong vừa phải, phết sốt ở cuối để mặt cánh bóng mà ít bị cháy. Ăn cùng cơm và rau luộc cho một bữa tối gọn nhẹ.',
    ingredients: [
      { name: 'Cánh gà (chia khúc)', amount: '600 g' },
      { name: 'Tương gấc cay VIORA', amount: '45 g' },
      { name: 'Mật ong nguyên chất', amount: '15 g' },
      { name: 'Nước mắm truyền thống', amount: '10 ml' },
      { name: 'Tỏi băm nhuyễn', amount: '10 g' },
      { name: 'Dầu ăn', amount: '10 ml' },
      { name: 'Nước lọc', amount: '15 ml' },
      { name: 'Tiêu xay', amount: '1/4 thìa cà phê' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Chuẩn bị cánh gà',
        instruction:
          'Thấm khô cánh gà bằng giấy dùng cho thực phẩm. Dùng dao và thớt riêng cho thịt sống; không rửa gà dưới vòi nước vì dễ làm bắn nước nhiễm bẩn.',
      },
      {
        stepNumber: 2,
        title: 'Pha hai phần sốt',
        instruction:
          'Trộn tương gấc cay VIORA, mật ong, nước mắm, tỏi, dầu ăn và nước lọc. Múc riêng khoảng 1/3 sốt vào bát sạch để phết cuối; phần còn lại trộn đều với gà và tiêu.',
      },
      {
        stepNumber: 3,
        title: 'Ướp lạnh',
        instruction:
          'Đậy kín cánh gà, để ngăn mát tủ lạnh 30 phút cho ngấm gia vị. Làm nóng nồi chiên không dầu ở 180°C trong 5 phút. Xếp cánh thành một lớp đều, không chồng lên nhau.',
      },
      {
        stepNumber: 4,
        title: 'Nướng và trở mặt',
        instruction:
          'Nướng 12 phút ở 180°C, trở mặt rồi nướng thêm 10–15 phút. Phết phần sốt sạch đã giữ lại ở bước 2, nướng thêm 3–5 phút; giảm nhiệt nếu mặt cánh sẫm nhanh.',
      },
      {
        stepNumber: 5,
        title: 'Kiểm tra trước khi dùng',
        instruction:
          'Đo phần thịt dày nhất tránh chạm xương: gà cần đạt ít nhất 74°C. Nếu chưa đạt, nướng tiếp từng đợt 3 phút. Có thể dùng lò nướng 190°C khoảng 30–40 phút và kiểm tra tương tự.',
      },
    ],
    chefTips: [
      'Không dùng lại phần sốt đã tiếp xúc với gà sống để phết lên món gà đã chín.',
      'Thời gian nướng có thể thay đổi tùy theo kích cỡ cánh gà và công suất nồi chiên/lò nướng.',
      'Thành phẩm: Cánh gà chín mềm mọng bên trong, mặt ngoài ráo bóng, sốt bám mỏng đẹp mắt không đen cháy.',
    ],
    tags: ['Cánh gà nướng', 'Tương gấc cay', 'Món chính', 'Nồi chiên không dầu'],
  },
  {
    id: 'suon-sot-chua-ngot-tuong-gac',
    title: 'Sườn sốt chua ngọt tương gấc',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/suon-sot-chua-ngot-tuong-gac.jpg',
    gallery: ['/assets/recipes/suon-sot-chua-ngot-tuong-gac.jpg'],
    productId: 'tuong-ot-gac',
    productName: 'Tương Gấc Cay VIORA (230 g)',
    prepTime: '15 phút',
    cookTime: '40–50 phút',
    totalTime: '50 phút',
    servings: '3 phần',
    difficulty: 'Dễ',
    description:
      'Món sườn quen thuộc được đổi vị bằng tương gấc cay. Sườn được rim mềm trước khi cô sốt, giúp miếng thịt thấm gia vị mà không phải chiên ngập dầu. Vị chua được thêm từ từ để cân bằng với vị sẵn có của tương.',
    ingredients: [
      { name: 'Sườn non (chặt miếng 3–4 cm)', amount: '600 g' },
      { name: 'Tương gấc cay VIORA', amount: '40 g' },
      { name: 'Giấm gạo', amount: '15 ml' },
      { name: 'Đường cát', amount: '15 g' },
      { name: 'Nước mắm', amount: '10 ml' },
      { name: 'Tỏi băm nhuyễn', amount: '10 g' },
      { name: 'Hành tím băm nhỏ', amount: '10 g' },
      { name: 'Dầu ăn', amount: '15 ml' },
      { name: 'Nước nóng', amount: '250 ml' },
      { name: 'Hành lá, tiêu tùy thích', amount: '5 g' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Sơ chế sườn',
        instruction:
          'Kiểm tra và loại bỏ vụn xương, thấm khô sườn non. Cắt hành lá, để riêng với hành tím và tỏi băm.',
      },
      {
        stepNumber: 2,
        title: 'Áp chảo sườn',
        instruction:
          'Làm nóng dầu, áp chảo sườn 6–8 phút, trở đều các mặt đến khi mặt ngoài hơi xém vàng. Gắp ra đĩa; giữ lại khoảng 1 thìa cà phê dầu trong chảo.',
      },
      {
        stepNumber: 3,
        title: 'Rim sườn mềm',
        instruction:
          'Phi hành tím và tỏi khoảng 30 giây cho dậy mùi thơm. Cho sườn, 250 ml nước nóng và nước mắm vào. Đậy nắp kín, rim lửa nhỏ 25–35 phút; thêm từng ít nước nóng nếu cạn sớm.',
      },
      {
        stepNumber: 4,
        title: 'Thêm sốt tương gấc',
        instruction:
          'Khuấy tương gấc cay VIORA với đường và 10 ml giấm gạo. Cho vào chảo khi sườn đã mềm. Mở nắp, đảo nhẹ tay 5–7 phút để sốt sánh lại và áo đều quanh miếng sườn.',
      },
      {
        stepNumber: 5,
        title: 'Cân bằng vị và hoàn thiện',
        instruction:
          'Nếm phần sốt đã nấu chín, thêm tối đa 5 ml giấm còn lại nếu cần. Rắc hành lá thái nhỏ rồi tắt bếp; không cô đến mức sốt khô dính đáy chảo.',
      },
    ],
    chefTips: [
      'Tương gấc đã có sẵn vị hài hòa nên hãy nêm nhạt trước. Nếu sốt quá gắt, thêm 1–2 thìa canh nước nóng rồi đun lại thay vì chỉ cho thêm đường.',
      'Thành phẩm: Sườn mềm dóc xương, nước sốt chua ngọt dịu và cay nhẹ ấm áp, màu đỏ gấc bóng mượt.',
    ],
    tags: ['Sườn sốt chua ngọt', 'Tương gấc cay', 'Món chính', 'Cơm nhà'],
  },
  {
    id: 'tom-sot-bo-toi-tuong-gac',
    title: 'Tôm sốt bơ tỏi tương gấc cay',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/tom-sot-bo-toi-tuong-gac.jpg',
    gallery: ['/assets/recipes/tom-sot-bo-toi-tuong-gac.jpg'],
    productId: 'tuong-ot-gac',
    productName: 'Tương Gấc Cay VIORA (230 g)',
    prepTime: '15 phút',
    cookTime: '10 phút',
    totalTime: '25 phút',
    servings: '2 phần',
    difficulty: 'Dễ',
    description:
      'Tôm ngọt thịt, bơ thơm và tương gấc cay tạo nên phần sốt dễ ăn cùng cơm hoặc bánh mì. Chỉ cần một chiếc chảo và vài phút nấu, món ăn đã sẵn sàng cho những hôm không có nhiều thời gian.',
    ingredients: [
      { name: 'Tôm bóc vỏ, bỏ chỉ lưng', amount: '350 g' },
      { name: 'Tương gấc cay VIORA', amount: '30 g' },
      { name: 'Bơ lạt', amount: '20 g' },
      { name: 'Tỏi băm nhuyễn', amount: '10 g' },
      { name: 'Dầu ăn', amount: '5 ml' },
      { name: 'Nước mắm', amount: '5 ml' },
      { name: 'Nước lọc', amount: '30 ml' },
      { name: 'Đường cát (tùy chọn)', amount: '3 g' },
      { name: 'Hành lá, tiêu xay', amount: '5 g' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Làm ráo tôm',
        instruction:
          'Rửa tôm nhanh bằng nước sạch, để thật ráo và thấm khô. Tôm còn nhiều nước sẽ làm chảo giảm nhiệt và khiến nước sốt bị loãng.',
      },
      {
        stepNumber: 2,
        title: 'Pha nền sốt',
        instruction:
          'Khuấy đều tương gấc cay VIORA, nước mắm và 30 ml nước lọc. Chưa cho đường vội; để nếm ở bước hoàn thiện vì tương gấc đã có vị ngọt tự nhiên.',
      },
      {
        stepNumber: 3,
        title: 'Áp chảo tôm',
        instruction:
          'Làm nóng dầu ở lửa vừa, cho tôm vào xếp một lớp. Áp mỗi mặt khoảng 1–2 phút đến khi thịt tôm vừa săn và gần chín, gắp tạm ra đĩa sạch.',
      },
      {
        stepNumber: 4,
        title: 'Nấu bơ tỏi thơm',
        instruction:
          'Hạ nhỏ lửa, cho bơ và tỏi vào chảo. Đảo 30–45 giây đến khi tỏi dậy mùi thơm nức, không để tỏi bị nâu đen. Rót hỗn hợp sốt vào, đun sôi lăn tăn nhẹ.',
      },
      {
        stepNumber: 5,
        title: 'Hoàn thiện món tôm',
        instruction:
          'Cho tôm trở lại chảo, đảo đều 1–2 phút đến khi thịt tôm chín trắng đục hoàn toàn. Nếm và thêm chút đường nếu cần. Rắc hành hoa, tiêu xay rồi dùng ngay.',
      },
    ],
    chefTips: [
      'Không đun tôm quá lâu sau khi đã chín vì thịt tôm sẽ bị dai và mất độ mọng nước tự nhiên.',
      'Nếu sốt quá đặc, thêm 1 thìa canh nước nóng trước khi cho tôm trở lại chảo. Chuẩn bị bánh mì giòn ăn kèm rất ngon.',
    ],
    tags: ['Tôm sốt bơ tỏi', 'Tương gấc cay', 'Hải sản', 'Nhanh gọn'],
  },
  {
    id: 'dau-hu-sot-nam-tuong-gac',
    title: 'Đậu hũ sốt nấm tương gấc cay',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/dau-hu-sot-nam-tuong-gac.jpg',
    productId: 'tuong-ot-gac',
    productName: 'Tương Gấc Cay VIORA (230 g)',
    prepTime: '10 phút',
    cookTime: '20 phút',
    totalTime: '30 phút',
    servings: '2–3 phần',
    difficulty: 'Dễ',
    description:
      'Đậu hũ chắc được chiên vàng nhẹ rồi rim với nấm và tương gấc, tạo món ăn mềm bên trong, đậm vị bên ngoài. Công thức không dùng thịt, thuận tiện cho những bữa muốn thay đổi nguồn nguyên liệu.',
    ingredients: [
      { name: 'Đậu hũ trắng loại chắc', amount: '400 g' },
      { name: 'Nấm đùi gà hoặc nấm hương tươi', amount: '150 g' },
      { name: 'Tương gấc cay VIORA', amount: '30 g' },
      { name: 'Nước tương ngon', amount: '10 ml' },
      { name: 'Đường cát', amount: '5 g' },
      { name: 'Tỏi băm nhuyễn', amount: '5 g' },
      { name: 'Hành lá cắt khúc', amount: '5 g' },
      { name: 'Dầu ăn', amount: '20 ml' },
      { name: 'Nước lọc', amount: '120 ml' },
      { name: 'Bột bắp (hòa với 15 ml nước)', amount: '3 g' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Sơ chế nguyên liệu',
        instruction:
          'Thấm khô miếng đậu, cắt khối vuông khoảng 3 cm. Nấm bỏ phần gốc già, rửa nhanh, để ráo rồi cắt lát vừa ăn.',
      },
      {
        stepNumber: 2,
        title: 'Chiên vàng đậu hũ',
        instruction:
          'Làm nóng dầu trong chảo chống dính. Chiên đậu lửa vừa 6–8 phút, trở nhẹ tay để các mặt đậu vàng rơm nhạt rồi gắp ra đĩa.',
      },
      {
        stepNumber: 3,
        title: 'Xào nấm thơm',
        instruction:
          'Chừa lại ít dầu trong chảo, phi thơm tỏi băm 20–30 giây. Thêm nấm vào, đảo 3–4 phút đến khi nấm chín mềm và thơm.',
      },
      {
        stepNumber: 4,
        title: 'Rim với tương gấc',
        instruction:
          'Thêm tương gấc cay VIORA, nước tương, đường và 120 ml nước. Khi sốt sôi, cho đậu vào, rim nhỏ lửa 5–7 phút. Lắc nhẹ chảo để đậu không bị nát.',
      },
      {
        stepNumber: 5,
        title: 'Tạo độ sánh và hoàn thiện',
        instruction:
          'Khuấy lại bát bột bắp đã hòa, rót từng ít vào sốt đang sôi nhẹ. Dừng lại khi sốt bám màng mỏng bóng lên đậu; đun thêm 1 phút rồi rắc hành lá.',
      },
    ],
    chefTips: [
      'Nếu dùng cho bữa ăn chay, hãy kiểm tra thành phần tương gấc và nước tương để bảo đảm phù hợp với chế độ ăn.',
      'Không cần dùng hết bột bắp nếu phần sốt rim đã tự sánh mượt.',
    ],
    tags: ['Đậu hũ sốt nấm', 'Tương gấc cay', 'Món chay / Đổi vị', 'Món chính'],
  },
  {
    id: 'banh-mi-nuong-sot-tuong-gac',
    title: 'Bánh mì nướng sốt tương gấc cay',
    category: 'an-nhe',
    categoryLabel: 'Món ăn nhẹ',
    image: '/assets/recipes/banh-mi-nuong-sot-tuong-gac.jpg',
    productId: 'tuong-ot-gac',
    productName: 'Tương Gấc Cay VIORA (230 g)',
    prepTime: '10 phút',
    cookTime: '6–10 phút',
    totalTime: '20 phút',
    servings: '2 phần',
    difficulty: 'Dễ',
    description:
      'Bánh mì giòn, lớp sốt cay nhẹ và chà bông tạo thành món ăn vặt dễ làm tại nhà. Tương gấc được dùng trong lớp phết, giúp đổi vị mà không cần pha nhiều loại gia vị.',
    ingredients: [
      { name: 'Bánh mì nhỏ', amount: '2 ổ (~180 g)' },
      { name: 'Tương gấc cay VIORA', amount: '30 g' },
      { name: 'Bơ lạt (làm mềm)', amount: '20 g' },
      { name: 'Đường cát (tùy chọn)', amount: '5 g' },
      { name: 'Chà bông heo/gà', amount: '20 g' },
      { name: 'Hành lá thái nhỏ', amount: '10 g' },
      { name: 'Dầu ăn', amount: '10 ml' },
      { name: 'Nước lọc', amount: '10 ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pha sốt phết',
        instruction:
          'Khuấy bơ mềm, tương gấc cay VIORA và nước lọc thành hỗn hợp sánh mịn dễ phết. Nếm thử trước khi thêm chút đường.',
      },
      {
        stepNumber: 2,
        title: 'Làm mỡ hành xanh',
        instruction:
          'Rửa sạch và thái nhỏ hành lá. Làm nóng dầu trong chảo nhỏ, cho hành vào đảo nhanh 10–15 giây rồi tắt bếp ngay; tránh để hành bị cháy sẫm.',
      },
      {
        stepNumber: 3,
        title: 'Chuẩn bị bánh mì',
        instruction:
          'Ép nhẹ ổ bánh mì cho hơi dẹt hoặc bổ đôi theo chiều dọc. Phết một lớp sốt tương gấc mỏng đều hai mặt, tránh làm bánh bị ướt sũng.',
      },
      {
        stepNumber: 4,
        title: 'Nướng bánh giòn rụm',
        instruction:
          'Làm nóng nồi chiên không dầu 160°C trong 3 phút. Nướng bánh 4 phút, kiểm tra rồi nướng thêm 2–4 phút. Với lò nướng, dùng 170°C khoảng 7–10 phút.',
      },
      {
        stepNumber: 5,
        title: 'Thêm topping và thưởng thức',
        instruction:
          'Cắt bánh thành từng miếng vừa ăn, rưới chút mỡ hành thơm rồi rắc chà bông lên trên. Dùng ngay khi còn nóng giòn.',
      },
    ],
    chefTips: [
      'Chà bông và tương gấc đều đã có sẵn vị mặn đậm đà nên tuyệt đối không cần thêm muối.',
      'Nướng từng mẻ nhỏ nếu dung tích nồi chiên hẹp, không xếp bánh đè lên nhau.',
    ],
    tags: ['Bánh mì nướng', 'Tương gấc cay', 'Ăn vặt', 'Món ăn nhẹ'],
  },

  // ==========================================
  // 2. GẤC CÔ ĐẶC VIORA (06 - 10)
  // ==========================================
  {
    id: 'soda-gac-chanh-tuoi',
    title: 'Soda gấc chanh tươi',
    category: 'do-uong',
    categoryLabel: 'Đồ uống',
    image: '/assets/recipes/soda-gac-chanh-tuoi.jpg',
    productId: 'gac-co-dac',
    productName: 'Gấc Cô Đặc VIORA (280 g)',
    prepTime: '5 phút',
    cookTime: '0 phút',
    totalTime: '5 phút',
    servings: '1 ly lớn',
    difficulty: 'Dễ',
    description:
      'Gấc cô đặc giúp ly soda có thêm vị chua ngọt và sắc gấc. Chanh chỉ đóng vai trò bổ sung hương thơm, vì bản thân sản phẩm đã có thành phần trái cây chua. Đây là món pha nhanh để dùng ngay sau khi hoàn thành.',
    ingredients: [
      { name: 'Gấc cô đặc VIORA', amount: '30 g' },
      { name: 'Soda không đường (làm lạnh)', amount: '180 ml' },
      { name: 'Nước lọc', amount: '20 ml' },
      { name: 'Nước cốt chanh tươi', amount: '5–10 ml' },
      { name: 'Đá sạch tinh khiết', amount: '100 g' },
      { name: 'Lát chanh tươi trang trí', amount: '1 lát' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Chuẩn bị ly',
        instruction:
          'Dùng ly thủy tinh dung tích khoảng 400 ml. Rửa sạch chanh, cắt một lát mỏng trang trí, vắt phần còn lại lấy nước cốt lọc bỏ hạt.',
      },
      {
        stepNumber: 2,
        title: 'Hòa tan cốt gấc',
        instruction:
          'Cho gấc cô đặc VIORA vào ly cùng 20 ml nước lọc, khuấy đều đến khi không còn phần siro đặc bám ở đáy ly.',
      },
      {
        stepNumber: 3,
        title: 'Điều chỉnh vị chua',
        instruction:
          'Cho 5 ml nước cốt chanh vào. Khuấy đều; nếu khẩu vị thích dịu có thể giảm lượng chanh vì gấc cô đặc vốn đã có độ chua thanh nhẹ.',
      },
      {
        stepNumber: 4,
        title: 'Thêm soda và đá lạnh',
        instruction:
          'Cho đá viên vào đầy ly, rót từ từ soda lạnh dọc theo thành ly. Dùng thìa dài khuấy nhẹ 1–2 vòng để màu sắc và bọt ga hòa quyện.',
      },
      {
        stepNumber: 5,
        title: 'Thưởng thức sảng khoái',
        instruction:
          'Gài lát chanh lên miệng ly. Nếm thử và có thể thêm chút gấc cô đặc nếu muốn vị đậm hơn; thưởng thức ngay khi bọt ga còn sủi tăm.',
      },
    ],
    chefTips: [
      'Tuyệt đối không lắc soda trong bình shaker kín vì áp lực khí ga sẽ bung nắp.',
      'Tránh vắt mạnh tay vào vỏ chanh để tinh dầu không làm đắng nước soda. Không mặc định thêm đường trước khi nếm.',
    ],
    tags: ['Soda gấc', 'Gấc cô đặc', 'Đồ uống', 'Giải khát'],
  },
  {
    id: 'sua-chua-gac-trai-cay',
    title: 'Sữa chua gấc trái cây',
    category: 'an-nhe',
    categoryLabel: 'Món ăn nhẹ',
    image: '/assets/recipes/sua-chua-gac-trai-cay.jpg',
    productId: 'gac-co-dac',
    productName: 'Gấc Cô Đặc VIORA (280 g)',
    prepTime: '10 phút',
    cookTime: '0 phút',
    totalTime: '10 phút',
    servings: '2 phần',
    difficulty: 'Dễ',
    description:
      'Sữa chua, trái cây chín và gấc cô đặc kết hợp thành một bữa phụ không cần nấu. Các loại hạt tạo độ giòn để món ăn có nhiều kết cấu hơn. Công thức dùng hạt thông thường, không chỉ định thương hiệu và không dùng granola.',
    ingredients: [
      { name: 'Sữa chua không đường', amount: '200 g' },
      { name: 'Gấc cô đặc VIORA', amount: '30 g' },
      { name: 'Thịt xoài chín (cắt hạt lựu)', amount: '100 g' },
      { name: 'Chuối chín (cắt khoanh)', amount: '1 quả nhỏ (~80 g)' },
      { name: 'Hạt rang không muối (đập nhỏ)', amount: '20 g' },
      { name: 'Nước lọc (làm loãng sốt nếu cần)', amount: '10 ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Sơ chế trái cây tươi',
        instruction:
          'Rửa sạch xoài, gọt vỏ, cắt thịt xoài thành hạt lựu vừa ăn. Bóc vỏ chuối và cắt khoanh tròn ngay trước khi trộn để chuối không bị thâm.',
      },
      {
        stepNumber: 2,
        title: 'Chuẩn bị hạt dinh dưỡng',
        instruction:
          'Chọn các loại hạt rang thơm giòn (hạnh nhân, óc chó, hạt điều), đập nhỏ vừa ăn. Để nguội hoàn toàn nếu vừa rang.',
      },
      {
        stepNumber: 3,
        title: 'Pha sốt gấc sánh',
        instruction:
          'Khuấy gấc cô đặc VIORA với 1 thìa sữa chua lấy từ lượng đã chuẩn bị. Nếu hỗn hợp quá đặc, thêm từng thìa cà phê nước lọc.',
      },
      {
        stepNumber: 4,
        title: 'Xếp lớp vào bát',
        instruction:
          'Chia phần sữa chua còn lại vào hai bát sạch, xếp xoài và chuối lên mặt. Rưới sốt gấc cô đặc lên trên; có thể dùng thìa kéo nhẹ tạo vân cẩm thạch bắt mắt.',
      },
      {
        stepNumber: 5,
        title: 'Hoàn thiện',
        instruction:
          'Rắc hạt đập nhỏ lên trên cùng ngay trước khi ăn để giữ trọn độ giòn rụm. Trộn nhẹ và thưởng thức bữa phụ lành mạnh.',
      },
    ],
    chefTips: [
      'Công thức này dành cho người lớn hoặc trẻ ăn được hạt; không dùng nguyên hạt cứng cho trẻ nhỏ.',
      'Nếu chuẩn bị trước, nên để riêng trái cây, sốt gấc và hạt, chỉ xếp và rưới sốt trước khi thưởng thức 2 phút.',
    ],
    tags: ['Sữa chua gấc', 'Gấc cô đặc', 'Bữa phụ', 'Eat clean'],
  },
  {
    id: 'sinh-to-gac-xoai',
    title: 'Sinh tố gấc xoài',
    category: 'do-uong',
    categoryLabel: 'Đồ uống',
    image: '/assets/recipes/sinh-to-gac-xoai.jpg',
    productId: 'gac-co-dac',
    productName: 'Gấc Cô Đặc VIORA (280 g)',
    prepTime: '10 phút',
    cookTime: '0 phút',
    totalTime: '10 phút',
    servings: '2 ly nhỏ',
    difficulty: 'Dễ',
    description:
      'Xoài chín tạo độ sánh, sữa chua làm nền vị dịu và gấc cô đặc mang đến nét chua ngọt riêng. Món sinh tố phù hợp để đổi vị cho bữa phụ, với độ ngọt điều chỉnh dựa trên trái cây thực tế.',
    ingredients: [
      { name: 'Thịt xoài chín ngọt', amount: '250 g' },
      { name: 'Gấc cô đặc VIORA', amount: '30 g (thêm 5–10 g tùy khẩu vị)' },
      { name: 'Sữa chua không đường', amount: '100 g' },
      { name: 'Nước lọc lạnh', amount: '60 ml' },
      { name: 'Đá viên nhỏ', amount: '80 g' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Chuẩn bị xoài',
        instruction:
          'Rửa quả trước khi gọt, lấy phần thịt xoài vàng mọng và cắt khối nhỏ. Chọn xoài chín thơm, không bị ủng dập.',
      },
      {
        stepNumber: 2,
        title: 'Xay nền sinh tố',
        instruction:
          'Cho nước lạnh, sữa chua, thịt xoài và 30 g gấc cô đặc VIORA vào cối máy xay. Đậy nắp kín, xay khoảng 30 giây cho hòa quyện mịn màng.',
      },
      {
        stepNumber: 3,
        title: 'Làm lạnh',
        instruction:
          'Thêm đá viên nhỏ phù hợp công suất máy xay, tiếp tục xay 20–30 giây. Nếu máy công suất nhỏ, hãy dùng xoài ướp lạnh và bỏ đá.',
      },
      {
        stepNumber: 4,
        title: 'Chỉnh độ sánh mịn',
        instruction:
          'Tắt máy trước khi mở nắp. Nếu sinh tố quá đặc, thêm mỗi lần 15 ml nước rồi nhấn xay thêm một nhịp ngắn. Nếm và bổ sung gấc cô đặc nếu thích chua ngọt đậm.',
      },
      {
        stepNumber: 5,
        title: 'Rót ly và thưởng thức',
        instruction:
          'Chia sinh tố ra hai ly thủy tinh và dùng ngay. Không để sinh tố lâu ở nhiệt độ phòng vì có thành phần sữa chua và trái cây tươi.',
      },
    ],
    chefTips: [
      'Gấc cô đặc đã có vị chua ngọt tự nhiên nên không cần thêm chanh hay đường cát.',
      'Dùng lượng đá vừa đủ để ly sinh tố không bị loãng và tách nước khi đá tan.',
    ],
    tags: ['Sinh tố gấc', 'Gấc cô đặc', 'Xoài chín', 'Đồ uống healthy'],
  },
  {
    id: 'tra-gac-cam-sa',
    title: 'Trà gấc cam sả',
    category: 'do-uong',
    categoryLabel: 'Đồ uống',
    image: '/assets/recipes/tra-gac-cam-sa.jpg',
    productId: 'gac-co-dac',
    productName: 'Gấc Cô Đặc VIORA (280 g)',
    prepTime: '10 phút',
    cookTime: '10 phút (làm nguội 15 phút)',
    totalTime: '35 phút',
    servings: '2 ly',
    difficulty: 'Dễ',
    description:
      'Hương sả kết hợp cùng trà và cam tạo nền thơm cho gấc cô đặc. Cho cam và gấc vào sau khi trà nguội giúp dễ điều chỉnh vị, đồng thời giữ mùi trái cây tươi rõ hơn.',
    ingredients: [
      { name: 'Gấc cô đặc VIORA', amount: '40 g' },
      { name: 'Túi trà đen', amount: '2 túi (~4 g)' },
      { name: 'Cây sả (đập dập, cắt khúc)', amount: '2 cây (~30 g)' },
      { name: 'Nước đun sôi', amount: '400 ml' },
      { name: 'Nước cam tươi (lọc hạt)', amount: '100 ml' },
      { name: 'Đá sạch', amount: '160 g' },
      { name: 'Lát cam tươi trang trí', amount: '2 lát' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Nấu nước sả thơm',
        instruction:
          'Sả bóc bỏ lá già, rửa sạch, đập dập và cắt khúc. Đun sôi với 400 ml nước trong 5 phút lửa nhỏ cho tinh dầu sả tiết ra nước.',
      },
      {
        stepNumber: 2,
        title: 'Ủ trà đen',
        instruction:
          'Tắt bếp, thả 2 túi trà đen vào nước sả nóng. Đậy nắp ủ 3–5 phút; sau đó lấy túi trà ra nhẹ nhàng, tránh vắt mạnh làm đắng trà.',
      },
      {
        stepNumber: 3,
        title: 'Làm nguội nước trà',
        instruction:
          'Lọc bỏ bã sả. Đặt bình trà vào chậu nước mát để trà nhanh nguội về nhiệt độ phòng. Vắt nước cam và lọc bỏ hạt trong lúc chờ.',
      },
      {
        stepNumber: 4,
        title: 'Pha gấc cô đặc và nước cam',
        instruction:
          'Khi nước trà sả đã nguội, khuấy gấc cô đặc VIORA vào cho tan đều rồi rót tiếp nước cam tươi. Nếm lại độ chua ngọt trước khi cho đá.',
      },
      {
        stepNumber: 5,
        title: 'Phục vụ',
        instruction:
          'Chia đá vào hai ly, rót trà cam gấc sả vào và cài thêm lát cam tươi. Dùng ngay để thưởng thức trọn vẹn hương vị thảo mộc thanh lành.',
      },
    ],
    chefTips: [
      'Ủ trà quá lâu sẽ khiến nước trà bị chát. Trà có chứa caffeine tự nhiên nên không dùng cho trẻ ăn dặm.',
      'Để trà thật nguội mới cho nước cam và gấc cô đặc vào để giữ trọn vẹn hương vị hoa quả tươi.',
    ],
    tags: ['Trà cam sả', 'Trà gấc', 'Gấc cô đặc', 'Đồ uống thanh mát'],
  },
  {
    id: 'panna-cotta-sot-gac',
    title: 'Panna cotta sốt gấc',
    category: 'banh-trang-mieng',
    categoryLabel: 'Bánh & tráng miệng',
    image: '/assets/recipes/panna-cotta-sot-gac.jpg',
    productId: 'gac-co-dac',
    productName: 'Gấc Cô Đặc VIORA (280 g)',
    prepTime: '10 phút (nấu 5 phút)',
    cookTime: 'Làm lạnh ít nhất 4 giờ',
    totalTime: '4 giờ 15 phút',
    servings: '4 cốc',
    difficulty: 'Trung bình',
    description:
      'Phần kem sữa mềm được phủ một lớp gấc cô đặc chua ngọt ngay trước khi dùng. Để sốt riêng giúp dễ cân bằng vị và tránh đưa nguyên liệu có tính axit vào hỗn hợp sữa đang nóng.',
    ingredients: [
      { name: 'Kem tươi whipping cream', amount: '250 ml' },
      { name: 'Sữa tươi không đường', amount: '200 ml' },
      { name: 'Đường cát', amount: '35 g' },
      { name: 'Gelatin bột (~200 bloom)', amount: '5 g' },
      { name: 'Nước lạnh ngâm gelatin', amount: '25 ml' },
      { name: 'Tinh chất vani', amount: '2.5 ml' },
      { name: 'Gấc cô đặc VIORA', amount: '60 g' },
      { name: 'Nước đun sôi để nguội', amount: '15–25 ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Ngâm gelatin nở',
        instruction:
          'Rắc bột gelatin lên 25 ml nước lạnh, để 5–10 phút cho nở hoàn toàn. Chuẩn bị sẵn 4 cốc thủy tinh sạch dung tích khoảng 150 ml.',
      },
      {
        stepNumber: 2,
        title: 'Hâm nóng kem sữa',
        instruction:
          'Cho whipping cream, sữa tươi và đường vào nồi nhỏ, đun lửa nhỏ và khuấy nhẹ cho tan đường đến khi hỗn hợp ấm bốc hơi nhẹ. Không đun sôi bùng.',
      },
      {
        stepNumber: 3,
        title: 'Hòa tan gelatin',
        instruction:
          'Tắt bếp, cho gelatin đã ngâm nở và vani vào, khuấy nhẹ tay cho tan hoàn toàn. Rây hỗn hợp qua rây mịn vào ca rót để loại bỏ bọt khí và cặn.',
      },
      {
        stepNumber: 4,
        title: 'Đổ khuôn và làm đông',
        instruction:
          'Chia đều kem sữa vào 4 cốc, để nguội bớt rồi bọc màng bọc thực phẩm và cho vào ngăn mát tủ lạnh ít nhất 4 giờ đến khi kem đông mềm núng nính.',
      },
      {
        stepNumber: 5,
        title: 'Phủ sốt gấc cô đặc',
        instruction:
          'Khuấy đều gấc cô đặc VIORA với 15 ml nước lọc đun sôi để nguội. Khi ăn, rưới khoảng 15 g sốt gấc lên trên mặt mỗi cốc panna cotta và thưởng thức mát lạnh.',
      },
    ],
    chefTips: [
      'Không đun sôi mạnh kem sữa vì nhiệt độ quá cao sẽ làm biến tính chất béo và làm giảm khả năng đông kết của gelatin.',
      'Sốt gấc chua ngọt tương phản hoàn hảo với vị béo bùi ngậy của kem sữa; bảo quản lạnh và dùng trong 24–48 giờ.',
    ],
    tags: ['Panna cotta', 'Gấc cô đặc', 'Tráng miệng', 'Bánh & ngọt'],
  },

  // ==========================================
  // 3. THỊT GẤC TƯƠI THANH TRÙNG VIORA (11 - 15)
  // ==========================================
  {
    id: 'xoi-gac-nuoc-cot-dua',
    title: 'Xôi gấc nước cốt dừa',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/xoi-gac-nuoc-cot-dua.jpg',
    gallery: ['/assets/recipes/xoi-gac-nuoc-cot-dua.jpg'],
    productId: 'thit-gac-tuoi',
    productName: 'Thịt Gấc Tươi Thanh Trùng VIORA (280 g)',
    prepTime: 'Ngâm nếp 6–8 giờ, chuẩn bị 15 phút',
    cookTime: '35–45 phút',
    totalTime: '50 phút',
    servings: '4–5 phần',
    difficulty: 'Dễ',
    description:
      'Xôi gấc là cách quen thuộc để đưa gấc vào bữa ăn. Thịt gấc thanh trùng giúp bỏ qua công đoạn bổ quả, tách hạt; lượng nước cốt dừa được thêm sau để hạt nếp có thời gian chín và giữ độ ráo.',
    ingredients: [
      { name: 'Gạo nếp cái hoa vàng', amount: '500 g' },
      { name: 'Thịt gấc tươi thanh trùng VIORA', amount: '140 g (1/2 túi)' },
      { name: 'Nước cốt dừa', amount: '100 ml' },
      { name: 'Đường cát', amount: '35 g (điều chỉnh theo vị)' },
      { name: 'Muối hạt tinh khiết', amount: '2 g' },
      { name: 'Dầu ăn thông thường', amount: '10 ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Ngâm và để ráo nếp',
        instruction:
          'Vo nhẹ gạo nếp, ngâm 6–8 giờ trong ngăn mát tủ lạnh, sau đó xả nhanh dưới vòi nước và để ráo 20 phút. Trộn đều 2 g muối vào gạo nếp.',
      },
      {
        stepNumber: 2,
        title: 'Trộn đều thịt gấc tươi',
        instruction:
          'Kiểm tra thịt gấc tươi VIORA không còn mảnh hạt cứng. Dùng tay đeo găng trộn gấc và 10 ml dầu ăn với nếp đến khi màu đỏ cam phân bố đều quanh từng hạt nếp.',
      },
      {
        stepNumber: 3,
        title: 'Hấp xôi lần đầu',
        instruction:
          'Đun sôi nước trong xửng hấp. Dàn nếp tơi xốp, chừa vài lỗ thông hơi giữa bề mặt; nước trong nồi không chạm đáy lớp nếp. Hấp lửa vừa 25–30 phút, xới nhẹ một lần.',
      },
      {
        stepNumber: 4,
        title: 'Rưới nước cốt dừa',
        instruction:
          'Hâm ấm nước cốt dừa với đường cho tan hoàn toàn. Khi hạt nếp đã chín mềm 80%, rưới từng ít nước cốt dừa lên xôi và xới nhẹ đều tay, không đổ dồn vào một chỗ.',
      },
      {
        stepNumber: 5,
        title: 'Hấp hoàn thiện',
        instruction:
          'Đậy nắp hấp tiếp 10–15 phút. Nếm thử hạt nếp: bên trong không còn lõi trắng sượng, hạt nếp nở căng bóng dẻo thì tắt bếp. Để nghỉ 5 phút rồi xới ra đĩa.',
      },
    ],
    chefTips: [
      'Tỷ lệ 140 g thịt gấc tươi cho 500 g gạo nếp giúp xôi đạt sắc đỏ son rực rỡ và độ bùi béo lý tưởng.',
      'Không nén chặt nếp trong xửng; xới tơi nếp giúp hạt xôi chín đều và dẻo mượt từ sáng tới chiều.',
    ],
    tags: ['Xôi gấc', 'Thịt gấc tươi', 'Món cỗ', 'Món truyền thống'],
  },
  {
    id: 'che-troi-nuoc-gac',
    title: 'Chè trôi nước gấc nhân đậu xanh',
    category: 'banh-trang-mieng',
    categoryLabel: 'Bánh & tráng miệng',
    image: '/assets/recipes/che-troi-nuoc-gac.jpg',
    productId: 'thit-gac-tuoi',
    productName: 'Thịt Gấc Tươi Thanh Trùng VIORA (280 g)',
    prepTime: 'Ngâm đậu 2 giờ, chế biến 60 phút',
    cookTime: '25 phút',
    totalTime: '60 phút',
    servings: '4 phần (~12 viên)',
    difficulty: 'Trung bình',
    description:
      'Thịt gấc được nhào vào bột nếp để tạo lớp vỏ đỏ cam ôm lấy nhân đậu xanh. Nước gừng nóng và chút cốt dừa giúp bát chè có hương thơm gần gũi, thích hợp dùng như món tráng miệng.',
    ingredients: [
      { name: 'Bột nếp', amount: '200 g' },
      { name: 'Thịt gấc tươi VIORA', amount: '60 g' },
      { name: 'Nước ấm nhào vỏ', amount: '120–150 ml' },
      { name: 'Đậu xanh cà vỏ', amount: '80 g' },
      { name: 'Đường cát cho nhân', amount: '25 g' },
      { name: 'Dầu ăn, nhúm muối', amount: '5 ml' },
      { name: 'Đường cho nước chè', amount: '80 g' },
      { name: 'Nước lọc nấu nước chè', amount: '700 ml' },
      { name: 'Gừng tươi thái sợi', amount: '15 g' },
      { name: 'Nước cốt dừa, mè rang', amount: '100 ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Nấu và sên nhân đậu xanh',
        instruction:
          'Ngâm đậu xanh 2 giờ, xả sạch rồi hấp 20–25 phút đến khi chín bở. Nghiền nhuyễn với 25 g đường, dầu ăn và nhúm muối; sên trên chảo 3–5 phút cho ráo dẻo. Để nguội, vo thành 12 viên tròn.',
      },
      {
        stepNumber: 2,
        title: 'Nhào bột vỏ bánh gấc',
        instruction:
          'Trộn bột nếp với thịt gấc tươi VIORA. Rót trước 100 ml nước ấm, nhào rồi thêm từng 5–10 ml đến khi khối bột dẻo mịn, không dính tay và không nứt. Đậy khăn ẩm nghỉ 15 phút.',
      },
      {
        stepNumber: 3,
        title: 'Bọc nhân bánh',
        instruction:
          'Chia khối bột thành 12 phần, ấn dẹt mép mỏng hơn giữa, đặt viên nhân đậu xanh vào giữa rồi túm kín mí bột lại. Vê tròn nhẹ nhàng trong lòng bàn tay.',
      },
      {
        stepNumber: 4,
        title: 'Luộc chín bánh',
        instruction:
          'Đun sôi nồi nước riêng, nhẹ nhàng thả từng viên bánh vào, khuấy nhẹ đáy nồi tránh dính. Khi bánh nổi lên mặt nước, nấu thêm 3–5 phút cho vỏ chín thấu hoàn toàn.',
      },
      {
        stepNumber: 5,
        title: 'Nấu nước đường gừng và hoàn thiện',
        instruction:
          'Đun 700 ml nước với 80 g đường và gừng thái sợi trong 5 phút cho thơm. Vớt các viên bánh sang nồi nước đường, đun liu riu 3 phút cho ngấm. Múc ra bát, chan nước cốt dừa và rắc mè rang.',
      },
    ],
    chefTips: [
      'Độ ẩm của thịt gấc quyết định lượng nước nhào nên không đổ ồ ạt nước ấm cùng lúc.',
      'Vỏ bánh quá mỏng dễ nứt vỡ khi luộc, quá dày dễ bị sượng ở giữa. Dùng chè khi còn ấm nóng thơm cay mùi gừng.',
    ],
    tags: ['Chè trôi nước', 'Thịt gấc tươi', 'Tráng miệng', 'Món truyền thống'],
  },
  {
    id: 'banh-bao-gac-nhan-thit',
    title: 'Bánh bao gấc nhân thịt',
    category: 'an-nhe',
    categoryLabel: 'Món ăn nhẹ',
    image: '/assets/recipes/banh-bao-gac-nhan-thit.jpg',
    productId: 'thit-gac-tuoi',
    productName: 'Thịt Gấc Tươi Thanh Trùng VIORA (280 g)',
    prepTime: '35 phút (ủ 70–100 phút)',
    cookTime: '20–25 phút',
    totalTime: '90 phút',
    servings: '8 bánh',
    difficulty: 'Cầu kỳ',
    description:
      'Vỏ bánh có thêm thịt gấc, bên trong là thịt heo, mộc nhĩ và trứng cút. Đây là phiên bản nhân mặn phát triển từ cách phối gấc vào bột bánh bao; chú ý độ ẩm bột để bánh giữ dáng sau khi hấp.',
    ingredients: [
      { name: 'Bột mì đa dụng', amount: '300 g' },
      { name: 'Thịt gấc tươi VIORA', amount: '80 g' },
      { name: 'Sữa tươi không đường (ấm nhẹ)', amount: '100–120 ml' },
      { name: 'Men instant', amount: '4 g' },
      { name: 'Đường cát trắng', amount: '25 g' },
      { name: 'Muối, dầu ăn', amount: '12 g' },
      { name: 'Thịt heo nạc xay', amount: '200 g' },
      { name: 'Mộc nhĩ khô (ngâm nở, băm nhỏ)', amount: '5 g' },
      { name: 'Hành tây băm', amount: '30 g' },
      { name: 'Trứng cút luộc chín bóc vỏ', amount: '8 quả' },
      { name: 'Nước mắm, tiêu xay', amount: '10 ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Nhào bột vỏ gấc và ủ lần 1',
        instruction:
          'Trộn bột mì, men, đường, muối; thêm thịt gấc tươi VIORA, dầu ăn và trước 100 ml sữa ấm. Nhào 12–15 phút cho khối bột mịn dẻo không dính. Đậy kín, ủ 50–70 phút đến khi bột nở gần gấp đôi.',
      },
      {
        stepNumber: 2,
        title: 'Trộn nhân thịt mộc nhĩ',
        instruction:
          'Ngâm mộc nhĩ với nước mát đến nở, rửa sạch bỏ chân rồi băm nhỏ. Trộn đều thịt xay, mộc nhĩ, hành tây, nước mắm và tiêu. Giữ lạnh trong lúc chờ bột nở.',
      },
      {
        stepNumber: 3,
        title: 'Tạo hình bánh bao',
        instruction:
          'Ấn xẹp bọt khí, chia bột thành 8 phần bằng nhau. Cán mỏng mép dày ở giữa, đặt nhân thịt và 1 quả trứng cút vào giữa rồi túm mí hoa văn kín miệng. Đặt từng bánh lên giấy nến cắt nhỏ.',
      },
      {
        stepNumber: 4,
        title: 'Ủ lần hai',
        instruction:
          'Xếp bánh vào khay cách nhau ít nhất 3 cm, phủ khăn ẩm ủ 20–30 phút cho bánh nở phồng căng xốp. Không ủ quá lâu làm bánh chảy mất dáng.',
      },
      {
        stepNumber: 5,
        title: 'Hấp chín bánh bao',
        instruction:
          'Đặt xửng lên nồi nước đang sôi, hấp lửa vừa 20–25 phút. Kiểm tra tâm nhân đạt ít nhất 71°C. Tắt bếp, chờ 3 phút rồi hé mở nắp từ từ để vỏ bánh không bị xẹp.',
      },
    ],
    chefTips: [
      'Sữa tươi chỉ ấm nhẹ khoảng 35°C, không quá nóng làm hỏng hoạt tính men nở.',
      'Phủ một lớp khăn vải sạch dưới nắp nồi hấp để ngăn nước nhỏ giọt xuống làm rỗ mặt bánh.',
    ],
    tags: ['Bánh bao gấc', 'Thịt gấc tươi', 'Bữa sáng', 'Món ăn nhẹ'],
  },
  {
    id: 'bo-kho-gac',
    title: 'Bò kho gấc',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/bo-kho-gac.jpg',
    productId: 'thit-gac-tuoi',
    productName: 'Thịt Gấc Tươi Thanh Trùng VIORA (280 g)',
    prepTime: '20 phút (ướp 30 phút)',
    cookTime: '90–120 phút',
    totalTime: '120 phút',
    servings: '4 phần',
    difficulty: 'Trung bình',
    description:
      'Thịt gấc tạo màu cho nước bò kho, đi cùng sả và gừng để giữ hương vị món mặn quen thuộc. Nấu chậm giúp phần gân mềm; cà rốt được cho vào sau để không nát trước khi thịt đạt độ mềm mong muốn.',
    ingredients: [
      { name: 'Bắp bò (cắt khối 3–4 cm)', amount: '600 g' },
      { name: 'Thịt gấc tươi VIORA', amount: '100 g' },
      { name: 'Cà rốt gọt vỏ cắt khoanh', amount: '250 g' },
      { name: 'Sả cây (đập dập)', amount: '2 cây' },
      { name: 'Gừng, tỏi, hành tím băm', amount: '35 g' },
      { name: 'Nước mắm truyền thống', amount: '15 ml' },
      { name: 'Đường cát, muối', amount: '10 g' },
      { name: 'Ngũ vị hương', amount: '1 g' },
      { name: 'Dầu ăn', amount: '15 ml' },
      { name: 'Nước nóng hầm thịt', amount: '900 ml' },
      { name: 'Bột năng hòa nước (tùy chọn)', amount: '10 g' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Ướp bắp bò',
        instruction:
          'Trộn đều thịt bắp bò với thịt gấc tươi VIORA, nước mắm, đường, ngũ vị hương và một nửa lượng hành tỏi băm. Đậy kín ướp trong ngăn mát 30 phút.',
      },
      {
        stepNumber: 2,
        title: 'Xào săn thịt bò',
        instruction:
          'Làm nóng dầu ăn, phi thơm hành tỏi còn lại cùng gừng và sả đập dập khoảng 1 phút. Trút thịt bò vào đảo đều tay trên lửa lớn 5–7 phút đến khi thớ thịt săn lại.',
      },
      {
        stepNumber: 3,
        title: 'Hầm thịt bò mềm',
        instruction:
          'Thêm 900 ml nước nóng và muối. Đun sôi bùng, hớt sạch bọt rồi đậy hé vung, hạ lửa nhỏ liu riu hầm 70–90 phút. Giữ nước luôn xâm xấp thịt.',
      },
      {
        stepNumber: 4,
        title: 'Thêm cà rốt',
        instruction:
          'Khi thịt bò bắt đầu mềm, cho cà rốt vào hầm tiếp 20–30 phút cho đến khi cả thịt bò và cà rốt đều đạt độ mềm như ý.',
      },
      {
        stepNumber: 5,
        title: 'Chỉnh sốt và thưởng thức',
        instruction:
          'Nếm lại nước bò kho. Nếu thích nước sốt sánh mượt, khuấy bát nước bột năng rót từ từ vào nồi đang sôi và nấu thêm 1–2 phút rồi tắt bếp. Dùng nóng cùng bánh mì hoặc bún tươi.',
      },
    ],
    chefTips: [
      'Thời gian hầm có thể thay đổi tùy theo phần bắp gân hay nạm bò.',
      'Sử dụng dầu ăn thường ở bước xào ban đầu, màu đỏ tươi tự nhiên từ thịt gấc sẽ hòa tan vào mỡ bò tạo màu nâu đỏ thắm rất bắt mắt.',
    ],
    tags: ['Bò kho gấc', 'Thịt gấc tươi', 'Món chính', 'Cơm nhà & Bánh mì'],
  },
  {
    id: 'banh-flan-gac',
    title: 'Bánh flan gấc',
    category: 'banh-trang-mieng',
    categoryLabel: 'Bánh & tráng miệng',
    image: '/assets/recipes/banh-flan-gac.jpg',
    gallery: ['/assets/recipes/banh-flan-gac.jpg'],
    productId: 'thit-gac-tuoi',
    productName: 'Thịt Gấc Tươi Thanh Trùng VIORA (280 g)',
    prepTime: '20 phút',
    cookTime: 'Hấp 25–35 phút (làm lạnh 3 giờ)',
    totalTime: '3 giờ 45 phút',
    servings: '6 khuôn 100 ml',
    difficulty: 'Trung bình',
    description:
      'Một lượng nhỏ thịt gấc được xay và lọc để thêm màu cam nhẹ vào bánh flan. Đây là biến tấu đề xuất trên nền flan trứng sữa; lọc kỹ và hấp nhẹ giúp kết cấu mịn, hạn chế lớp xơ gấc lắng xuống.',
    ingredients: [
      { name: 'Trứng gà (3 quả + 1 lòng đỏ)', amount: '~170 g' },
      { name: 'Sữa tươi không đường', amount: '350 ml' },
      { name: 'Thịt gấc tươi VIORA', amount: '40 g' },
      { name: 'Đường cho trứng sữa', amount: '40 g' },
      { name: 'Đường làm caramel', amount: '50 g' },
      { name: 'Nước lọc cho caramel', amount: '25 ml' },
      { name: 'Tinh chất vani', amount: '2.5 ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Nấu caramel',
        instruction:
          'Đun 50 g đường với 25 ml nước trên lửa vừa đến khi chuyển màu hổ phách nhạt thơm dịu. Trút nhanh một lớp mỏng vào đáy 6 khuôn chịu nhiệt rồi để nguội cho đông lại.',
      },
      {
        stepNumber: 2,
        title: 'Xay và lọc nước sữa gấc',
        instruction:
          'Xay thịt gấc tươi VIORA cùng 100 ml sữa tươi. Lọc qua rây mịn 2 lần để loại bỏ hoàn toàn phần xơ thô. Thêm phần sữa còn lại và 40 g đường, hâm ấm nhẹ cho tan đường.',
      },
      {
        stepNumber: 3,
        title: 'Trộn hỗn hợp trứng sữa gấc',
        instruction:
          'Khuấy đều trứng gà và lòng đỏ nhẹ tay, tránh đánh tạo bọt khí. Rót từ từ sữa gấc ấm vào bát trứng, vừa rót vừa khuấy nhẹ đều tay. Thêm vani, rây lọc lại và hớt sạch bọt trên bề mặt.',
      },
      {
        stepNumber: 4,
        title: 'Hấp cách thủy lửa nhỏ',
        instruction:
          'Rót hỗn hợp vào các khuôn caramel, đậy nắp hoặc bọc giấy bạc. Đặt vào xửng có nước sôi lăn tăn, đậy nắp hấp lửa nhỏ 25–35 phút; tuyệt đối không để nước sôi bùng.',
      },
      {
        stepNumber: 5,
        title: 'Làm lạnh và thưởng thức',
        instruction:
          'Bánh chín khi tâm vừa đông, rung nhẹ nhưng không còn lỏng (đạt ít nhất 71°C). Lấy ra để nguội rồi cho vào ngăn mát tủ lạnh ít nhất 3 giờ trước khi thưởng thức.',
      },
    ],
    chefTips: [
      'Phải lọc sữa gấc thật kỹ qua rây mịn trước khi hòa trứng để bánh flan đạt độ mịn màng như lụa, không bị gợn xơ.',
      'Màu bánh flan lên sắc cam pastel rất tao nhã, thưởng thức mát lạnh trong vòng 24–48 giờ.',
    ],
    tags: ['Bánh flan', 'Thịt gấc tươi', 'Tráng miệng', 'Caramel'],
  },

  // ==========================================
  // 4. DẦU GẤC ÉP LẠNH VIORA (16 - 20)
  // ==========================================
  {
    id: 'chao-ga-bi-do-dau-gac',
    title: 'Cháo gà bí đỏ dầu gấc',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/chao-ga-bi-do-dau-gac.jpg',
    gallery: ['/assets/recipes/chao-ga-bi-do-dau-gac.jpg'],
    productId: 'dau-gac-ep-lanh',
    productName: 'Dầu Gấc Ép Lạnh VIORA (60 ml)',
    prepTime: '15 phút',
    cookTime: '40–50 phút',
    totalTime: '50 phút',
    servings: '2 phần người lớn',
    difficulty: 'Dễ',
    description:
      'Bí đỏ làm cháo mềm và có vị ngọt dịu, thịt gà xé giúp món dễ ăn. Dầu gấc được thêm vào từng bát sau khi nấu xong, để người dùng dễ kiểm soát lượng theo hướng dẫn sản phẩm.',
    ingredients: [
      { name: 'Gạo tẻ', amount: '80 g' },
      { name: 'Thịt gà không xương', amount: '180 g' },
      { name: 'Bí đỏ gọt vỏ, bỏ hạt', amount: '200 g' },
      { name: 'Nước luộc gà và nấu cháo', amount: '1–1.2 lít' },
      { name: 'Gừng lát, hành lá', amount: '2 lát' },
      { name: 'Nước mắm truyền thống', amount: '5 ml' },
      { name: 'Dầu gấc ép lạnh VIORA', amount: 'Đong theo nhãn từng khẩu phần' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Chuẩn bị nguyên liệu',
        instruction:
          'Vo sạch gạo tẻ, để ráo. Cắt bí đỏ thành miếng nhỏ 1–2 cm. Dùng thớt và dao riêng cho thịt gà và rau củ.',
      },
      {
        stepNumber: 2,
        title: 'Luộc thịt gà',
        instruction:
          'Cho gà, 2 lát gừng và 1 lít nước vào nồi. Đun sôi nhẹ 15–20 phút đến khi thịt gà chín tới (đạt 74°C). Vớt gà ra đĩa sạch, để bớt nóng rồi xé sợi nhỏ.',
      },
      {
        stepNumber: 3,
        title: 'Nấu nhừ cháo',
        instruction:
          'Cho gạo vào nước luộc gà, nấu nhỏ lửa 20 phút, thỉnh thoảng khuấy đáy nồi chống dính. Bổ sung thêm nước nóng nếu cháo đặc nhanh.',
      },
      {
        stepNumber: 4,
        title: 'Nấu chín bí đỏ và gà',
        instruction:
          'Cho bí đỏ vào nồi cháo, nấu 10–15 phút đến khi bí chín mềm; dùng thìa tán nhuyễn một phần bí để cháo sánh vàng. Thêm thịt gà xé, nước mắm và hành lá, đun sôi lại 2–3 phút.',
      },
      {
        stepNumber: 5,
        title: 'Thêm dầu gấc ép lạnh',
        instruction:
          'Tắt bếp, múc cháo nóng ra từng bát. Đong Dầu gấc ép lạnh VIORA đúng theo lượng hướng dẫn trên nhãn, trộn đều và thưởng thức khi cháo ấm vừa miệng.',
      },
    ],
    chefTips: [
      'Đây là công thức định lượng cho người lớn, không tự chuyển nguyên công thức sang cho trẻ nhỏ.',
      'Không dùng dầu gấc ép lạnh để xào nấu ở nhiệt độ cao; chỉ thêm vào cháo sau khi đã tắt bếp múc ra bát.',
    ],
    tags: ['Cháo gà bí đỏ', 'Dầu gấc ép lạnh', 'Món chính', 'Món ấm'],
  },
  {
    id: 'sup-khoai-tay-ca-rot-dau-gac',
    title: 'Súp khoai tây cà rốt dầu gấc',
    category: 'an-nhe',
    categoryLabel: 'Món ăn nhẹ',
    image: '/assets/recipes/sup-khoai-tay-ca-rot-dau-gac.jpg',
    productId: 'dau-gac-ep-lanh',
    productName: 'Dầu Gấc Ép Lạnh VIORA (60 ml)',
    prepTime: '10 phút',
    cookTime: '25 phút',
    totalTime: '35 phút',
    servings: '3 phần người lớn',
    difficulty: 'Dễ',
    description:
      'Khoai tây tạo độ sánh tự nhiên, cà rốt giúp súp có vị dịu. Dầu gấc được thêm ở bước cuối vào từng phần súp, phù hợp khi muốn dùng một món khai vị ấm hoặc bữa nhẹ kèm bánh mì.',
    ingredients: [
      { name: 'Khoai tây (gọt vỏ cắt khối 1 cm)', amount: '300 g' },
      { name: 'Cà rốt (cắt khối)', amount: '150 g' },
      { name: 'Hành tây băm nhỏ', amount: '60 g' },
      { name: 'Bơ lạt', amount: '10 g' },
      { name: 'Nước dùng rau củ ít muối', amount: '600 ml' },
      { name: 'Sữa tươi không đường', amount: '100 ml' },
      { name: 'Muối, tiêu tùy khẩu vị', amount: '1–2 g' },
      { name: 'Dầu gấc ép lạnh VIORA', amount: 'Theo hướng dẫn nhãn' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Sơ chế rau củ',
        instruction:
          'Gọt vỏ khoai tây và cà rốt, rửa sạch, cắt khối vuông khoảng 1 cm. Không sử dụng củ khoai tây có vỏ xanh hoặc mọc mầm. Băm nhỏ hành tây.',
      },
      {
        stepNumber: 2,
        title: 'Xào bơ hành tây thơm',
        instruction:
          'Đun chảy bơ lạt ở lửa nhỏ, cho hành tây vào đảo 2–3 phút đến khi hành trong suốt và thơm. Thêm khoai tây và cà rốt vào đảo sơ thêm 1 phút.',
      },
      {
        stepNumber: 3,
        title: 'Nấu mềm củ quả',
        instruction:
          'Rót nước dùng rau củ vào, đun sôi rồi hạ nhỏ lửa nấu 15–20 phút. Khi thìa ép nhẹ miếng cà rốt và khoai tây nát nhừ thì tắt bếp.',
      },
      {
        stepNumber: 4,
        title: 'Xay nhuyễn và hâm ấm',
        instruction:
          'Dùng máy xay cầm tay xay nhuyễn mịn súp trong nồi. Rót sữa tươi không đường vào rồi hâm ấm lại, nêm chút muối tiêu vừa miệng.',
      },
      {
        stepNumber: 5,
        title: 'Hoàn thiện với dầu gấc',
        instruction:
          'Tắt bếp, chia súp ra ba bát sâu lòng. Rưới lượng Dầu gấc ép lạnh VIORA theo chỉ dẫn nhãn vào từng bát và khuấy đều trước khi dùng kèm bánh mì nướng giòn.',
      },
    ],
    chefTips: [
      'Xay khoai tây vừa đủ mịn; tránh xay quá lâu ở tốc độ cao sẽ làm tinh bột khoai bị dẻo dính.',
      'Súp mượt mà, chảy chậm khỏi thìa, màu vàng cam ấm áp kết hợp vài giọt dầu gấc ruby tạo điểm nhấn trang nhã.',
    ],
    tags: ['Súp khoai tây cà rốt', 'Dầu gấc ép lạnh', 'Khai vị', 'Món ăn nhẹ'],
  },
  {
    id: 'chao-yen-mach-thit-bam-dau-gac',
    title: 'Cháo yến mạch thịt bằm dầu gấc',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/chao-yen-mach-thit-bam-dau-gac.jpg',
    productId: 'dau-gac-ep-lanh',
    productName: 'Dầu Gấc Ép Lạnh VIORA (60 ml)',
    prepTime: '10 phút',
    cookTime: '15–20 phút',
    totalTime: '25 phút',
    servings: '2 phần người lớn',
    difficulty: 'Dễ',
    description:
      'Yến mạch cán dẹt rút ngắn thời gian nấu so với cháo gạo, phù hợp bữa sáng tại nhà. Thịt bằm và cà rốt được nấu chín trước khi hoàn thiện bằng dầu gấc.',
    ingredients: [
      { name: 'Yến mạch cán dẹt', amount: '80 g' },
      { name: 'Thịt heo nạc bằm', amount: '120 g' },
      { name: 'Cà rốt thái hạt lựu nhỏ (3–4 mm)', amount: '60 g' },
      { name: 'Hành tím băm, hành lá', amount: '15 g' },
      { name: 'Nước lọc', amount: '700 ml' },
      { name: 'Dầu ăn thường', amount: '5 ml' },
      { name: 'Nước mắm, tiêu xay', amount: '5 ml' },
      { name: 'Dầu gấc ép lạnh VIORA', amount: 'Theo hướng dẫn nhãn' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Chuẩn bị nguyên liệu',
        instruction:
          'Thái cà rốt thật nhỏ khoảng 3–4 mm để nhanh chín mềm. Băm nhỏ hành tím, thái nhỏ hành lá.',
      },
      {
        stepNumber: 2,
        title: 'Xào tơi thịt bằm',
        instruction:
          'Đun nóng dầu ăn thường, phi thơm hành tím 20–30 giây. Cho thịt heo bằm vào đảo tơi 3–4 phút, dằm kỹ không để thịt vón cục lớn.',
      },
      {
        stepNumber: 3,
        title: 'Nấu chín cà rốt',
        instruction:
          'Thêm 700 ml nước và cà rốt vào nồi thịt, đun sôi rồi hạ nhỏ lửa nấu khoảng 5–7 phút cho cà rốt gần mềm.',
      },
      {
        stepNumber: 4,
        title: 'Thêm yến mạch',
        instruction:
          'Rắc từ từ yến mạch vào nồi, khuấy nhẹ và nấu nhỏ lửa 5–10 phút đến khi yến mạch nở mềm sánh. Đảm bảo thịt bằm chín kỹ đạt ít nhất 71°C.',
      },
      {
        stepNumber: 5,
        title: 'Nêm vị và thêm dầu gấc',
        instruction:
          'Nêm nước mắm, cho hành lá vào đun sôi 1 phút rồi tắt bếp. Múc cháo ra bát, đong Dầu gấc ép lạnh VIORA theo lượng hướng dẫn và trộn đều.',
      },
    ],
    chefTips: [
      'Không dùng yến mạch nguyên hạt để thay thế nếu giữ nguyên thời gian nấu.',
      'Cháo yến mạch sẽ đặc thêm nhanh chóng khi nguội bớt, vì vậy nên tắt bếp khi cháo ở độ hơi lỏng hơn mong muốn.',
    ],
    tags: ['Cháo yến mạch', 'Thịt bằm', 'Dầu gấc ép lạnh', 'Bữa sáng nhanh'],
  },
  {
    id: 'bot-an-dam-thit-heo-rau-ngot-dau-gac',
    title: 'Bột ăn dặm thịt heo rau ngót dầu gấc cho bé',
    category: 'an-nhe',
    categoryLabel: 'Món ăn nhẹ',
    image: '/assets/recipes/bot-an-dam-thit-heo-rau-ngot-dau-gac.jpg',
    productId: 'dau-gac-ep-lanh',
    productName: 'Dầu Gấc Ép Lạnh VIORA (60 ml)',
    prepTime: '10 phút',
    cookTime: '15 phút',
    totalTime: '25 phút',
    servings: '1 bát nhỏ chia theo sức ăn của bé',
    difficulty: 'Dễ',
    description:
      'Bột gạo kết hợp thịt heo và rau ngót tạo một lựa chọn thay đổi thực đơn ăn dặm. Dành cho bé khoảng từ 6 tháng đã sẵn sàng ăn dặm và đã làm quen từng nguyên liệu; điều chỉnh độ mịn, độ đặc và lượng ăn theo kỹ năng của bé.',
    ingredients: [
      { name: 'Bột gạo tẻ nguyên chất (cần nấu chín)', amount: '15 g' },
      { name: 'Thịt heo nạc xay thật nhỏ', amount: '15 g' },
      { name: 'Lá rau ngót non (bỏ cọng)', amount: '10 g' },
      { name: 'Nước sạch', amount: '180–220 ml' },
      { name: 'Dầu gấc ép lạnh VIORA', amount: 'Chỉ dùng khi nhãn xác nhận độ tuổi, đong lượng đúng nhãn' },
      { name: 'Gia vị nêm', amount: 'Tuyệt đối không thêm muối, mắm, đường, mật ong' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Chuẩn bị an toàn vệ sinh',
        instruction:
          'Rửa sạch tay và tiệt trùng dụng cụ nấu của bé. Nhặt lá rau ngót non, rửa sạch nhiều lần rồi băm hoặc xay thật nhỏ. Giữ thịt sống tách biệt khỏi đồ đã chín.',
      },
      {
        stepNumber: 2,
        title: 'Nấu chín thịt và rau',
        instruction:
          'Hòa thịt xay với 30 ml nước nguội cho tơi hoàn toàn. Đun cùng 80 ml nước, khuấy và nấu sôi nhẹ 5 phút; thêm rau ngót vào nấu 3–5 phút cho chín kỹ (thịt đạt ít nhất 71°C).',
      },
      {
        stepNumber: 3,
        title: 'Nấu bột gạo chín',
        instruction:
          'Hòa tan 15 g bột gạo với 70 ml nước nguội cho tan hết vón. Rót vào nồi thịt rau, khuấy liên tục đều tay trên lửa nhỏ 5–7 phút đến khi bột chín trong và mịn màng.',
      },
      {
        stepNumber: 4,
        title: 'Điều chỉnh kết cấu theo tháng tuổi',
        instruction:
          'Với bé mới tập ăn dặm, xay hoặc rây nhuyễn mịn hỗn hợp; tăng dần độ thô phù hợp kỹ năng nhai nuốt của bé. Không ép bé ăn hết khẩu phần.',
      },
      {
        stepNumber: 5,
        title: 'Thêm dầu gấc an toàn',
        instruction:
          'Tắt bếp, múc lượng bột bé sẽ ăn ra bát riêng. Thêm Dầu gấc ép lạnh VIORA theo đúng hướng dẫn độ tuổi trên nhãn. Để bột nguội đến mức ấm dễ chịu rồi cho bé ăn có người lớn giám sát.',
      },
    ],
    chefTips: [
      'Tuân thủ khuyến cáo của NHS: Không nêm muối, nước mắm, đường, bột ngọt hay mật ong vào thức ăn của trẻ dưới 1 tuổi.',
      'Sữa mẹ hoặc sữa công thức vẫn là nguồn dinh dưỡng chính. Không dùng liều lượng dầu gấc của người lớn cho bé.',
    ],
    tags: ['Ăn dặm cho bé', 'Dầu gấc ép lạnh', 'Bột thịt rau ngót', 'Dinh dưỡng'],
  },
  {
    id: 'chao-tom-hat-sen-dau-gac',
    title: 'Cháo tôm hạt sen dầu gấc',
    category: 'mon-chinh',
    categoryLabel: 'Món chính',
    image: '/assets/recipes/chao-tom-hat-sen-dau-gac.jpg',
    gallery: ['/assets/recipes/chao-tom-hat-sen-dau-gac.jpg'],
    productId: 'dau-gac-ep-lanh',
    productName: 'Dầu Gấc Ép Lạnh VIORA (60 ml)',
    prepTime: '15 phút',
    cookTime: '45–55 phút',
    totalTime: '55 phút',
    servings: '2–3 phần người lớn',
    difficulty: 'Dễ',
    description:
      'Hạt sen bùi và tôm ngọt tạo món cháo ấm cho bữa ăn gia đình. Dầu gấc được thêm sau cùng theo từng khẩu phần. Nấu hạt sen đủ mềm trước khi cho tôm giúp tránh làm tôm dai vì đun quá lâu.',
    ingredients: [
      { name: 'Gạo tẻ', amount: '100 g' },
      { name: 'Tôm đã bóc vỏ, bỏ chỉ lưng', amount: '200 g' },
      { name: 'Hạt sen tươi (đã bỏ tâm đắng)', amount: '100 g' },
      { name: 'Nước nấu cháo', amount: '1.2–1.4 lít' },
      { name: 'Hành tím băm, hành lá', amount: '15 g' },
      { name: 'Dầu ăn thường', amount: '5 ml' },
      { name: 'Nước mắm truyền thống', amount: '5–10 ml' },
      { name: 'Dầu gấc ép lạnh VIORA', amount: 'Theo lượng khẩu phần trên nhãn' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Sơ chế nguyên liệu',
        instruction:
          'Vo sạch gạo. Rửa hạt sen và kiểm tra kỹ để loại bỏ tâm sen đắng. Tôm rửa nhanh, để ráo rồi băm vừa miếng; giữ lạnh đến lúc nấu.',
      },
      {
        stepNumber: 2,
        title: 'Nấu nền cháo và hạt sen',
        instruction:
          'Cho gạo, hạt sen và 1.2 lít nước vào nồi. Đun sôi rồi hạ nhỏ lửa, đun 35–45 phút, thỉnh thoảng khuấy đều đáy nồi để hạt sen chín mềm bở.',
      },
      {
        stepNumber: 3,
        title: 'Xào thơm tôm',
        instruction:
          'Phi thơm hành tím với 5 ml dầu ăn thường, trút tôm băm vào đảo nhanh 1–2 phút cho vừa chuyển màu hồng nhạt rồi tắt bếp.',
      },
      {
        stepNumber: 4,
        title: 'Nấu chín tôm trong cháo',
        instruction:
          'Khi cháo và hạt sen đã nhừ nhuyễn, trút phần tôm vào nồi cháo. Đun sôi 3–5 phút, khuấy đều đến khi tôm chín trắng đục hoàn toàn. Nêm nước mắm và rắc hành lá.',
      },
      {
        stepNumber: 5,
        title: 'Thêm dầu gấc ép lạnh',
        instruction:
          'Tắt bếp, chia cháo nóng ra từng bát. Đong Dầu gấc ép lạnh VIORA theo lượng chỉ dẫn trên nhãn vào từng bát, trộn đều và thưởng thức ngay.',
      },
    ],
    chefTips: [
      'Nấu hạt sen thật mềm bở bằng thìa trước khi cho tôm vào, vì tôm đun lâu sẽ bị dai và khô xác.',
      'Công thức cho gia đình người lớn; không phục vụ món này cho người có tiền sử dị ứng tôm hải sản.',
    ],
    tags: ['Cháo tôm hạt sen', 'Dầu gấc ép lạnh', 'Món chính', 'Bổ dưỡng'],
  },
];
