// Móng Hà — Vietnamese-only content. Single-page LP for an individual nail tech.

export const studio = {
  name: 'Móng Hà',
  tagline: 'Tiệm móng nhỏ, tay nghề Hàn Quốc',
  district: 'Quận 3, TP. Hồ Chí Minh',
  phone: '+84 28 3930 4567',
  zalo: '+84 28 3930 4567',
  instagram: '@mong.ha.studio',
  email: 'hello@mong-ha-demo.vercel.app',
  address: '47/12 Trần Quốc Toản, Phường 8, Quận 3, TP. HCM',
  hours: [
    { d: 'Thứ Hai – Thứ Bảy', t: '10:00 – 19:00' },
    { d: 'Chủ Nhật', t: '11:00 – 17:00' },
    { d: 'Thứ Năm', t: 'Nghỉ' },
  ],
  // Embed src for an HCMC point — generic, not the real address
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.567!2d106.685!3d10.785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ3JzA2LjAiTiAxMDbCsDQxJzA2LjAiRQ!5e0!3m2!1svi!2svn!4v1700000000000',
};

export const hero = {
  eyebrow: 'TIỆM MÓNG · QUẬN 3 · SÀI GÒN',
  titleSerif: 'Bàn tay đẹp,',
  titleItalic: 'mỗi ngày một niềm vui nhỏ',
  body:
    'Tiệm móng cá nhân của Hà — học nghề một năm tại Seoul, trở về Sài Gòn mở studio nhỏ. Mỗi tuần chỉ nhận 25 khách để giữ trọn thời gian cho từng đôi tay.',
  cta: { primary: 'Đặt lịch qua Zalo', secondary: 'Xem bảng giá' },
};

export const about = {
  eyebrow: 'VỀ HÀ',
  titleSerif: 'Một đôi tay,',
  titleItalic: 'một câu chuyện',
  paragraphs: [
    'Hà bắt đầu làm móng từ năm 19 tuổi tại một tiệm nhỏ ở Bình Thạnh. Sau ba năm, Hà sang Seoul để học K-Beauty Nail tại Gangnam — nơi mỗi bộ móng được xem như một tác phẩm nhỏ, được hoàn thiện trong yên lặng và sự kiên nhẫn.',
    'Năm 2024, Hà trở về Sài Gòn và mở studio đầu tiên của mình tại Quận 3 — một không gian chỉ có hai chiếc ghế, một cửa sổ nhỏ nhìn ra cây bàng, và mùi tinh dầu cam bergamot quen thuộc.',
    'Hà tin rằng làm móng không chỉ là làm đẹp. Đó là 90 phút bạn được ngồi yên, được chăm sóc, được lắng nghe. Mỗi khách hàng đều có một khay riêng, một cuộc trò chuyện riêng, và một bộ móng được làm chậm rãi.',
  ],
  stats: [
    { n: '5', l: 'năm kinh nghiệm' },
    { n: '1 năm', l: 'đào tạo tại Seoul' },
    { n: '25', l: 'khách / tuần (giới hạn)' },
  ],
};

export const menu = {
  eyebrow: 'BẢNG GIÁ',
  titleSerif: 'Dịch vụ',
  titleItalic: '& giá rõ ràng',
  intro:
    'Mọi giá đã bao gồm tháo móng cũ, dưỡng da tay, và một ly trà sen. Không phụ phí, không gói bí mật.',
  groups: [
    {
      label: 'Cơ bản',
      items: [
        { n: 'Cắt da & sơn móng tay thường', d: '60 phút', p: '180.000đ' },
        { n: 'Cắt da & sơn móng chân thường', d: '70 phút', p: '220.000đ' },
        { n: 'Sơn gel cơ bản (1 màu)', d: '75 phút', p: '320.000đ' },
        { n: 'Sơn gel chân (1 màu)', d: '85 phút', p: '380.000đ' },
      ],
    },
    {
      label: 'Nail Art Hàn Quốc',
      items: [
        { n: 'Gel Art mức nhẹ — đính 2-4 chi tiết', d: '90 phút', p: '450.000đ' },
        { n: 'Gel Art mức vừa — vẽ tay 1-2 ngón', d: '105 phút', p: '600.000đ' },
        { n: 'Gel Art kỳ công — toàn bộ 10 ngón', d: '150 phút', p: '900.000đ' },
        { n: 'Magnetic Cat-Eye / Chrome', d: '90 phút', p: '500.000đ' },
      ],
    },
    {
      label: 'Chăm sóc & đắp móng',
      items: [
        { n: 'Đắp gel cứng (extension nhẹ)', d: '120 phút', p: '650.000đ' },
        { n: 'Đắp bột acrylic (dài hơn 2-3mm)', d: '140 phút', p: '800.000đ' },
        { n: 'Spa tay & paraffin dưỡng', d: '40 phút', p: '180.000đ' },
        { n: 'Spa chân & ngâm muối hồng', d: '50 phút', p: '220.000đ' },
      ],
    },
  ],
  note:
    'Combo tay + chân giảm 10%. Khách quay lại trong 14 ngày để dặm gel: miễn phí.',
};

export const gallery = {
  eyebrow: 'TÁC PHẨM GẦN ĐÂY',
  titleSerif: 'Một số bộ móng',
  titleItalic: 'Hà đã làm',
  intro:
    'Phần lớn khách của Hà chọn tông nude, kem, hoặc burgundy — kín đáo, đi làm văn phòng được, đi tiệc cũng được.',
  // Unsplash placeholders — replace with real photos when available
  items: [
    { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80', cap: 'Nude Glaze · Gel Art nhẹ' },
    { src: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80', cap: 'Cat-Eye Burgundy · Magnetic' },
    { src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80', cap: 'Pearl French · Hàn Quốc' },
    { src: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=900&q=80', cap: 'Chrome Mocha · Vẽ tay' },
    { src: 'https://images.unsplash.com/photo-1610992015734-a594be24a3c0?auto=format&fit=crop&w=900&q=80', cap: 'Milky White · Tối giản' },
    { src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=80', cap: 'Floral Detail · Cô dâu' },
  ],
};

export const visit = {
  eyebrow: 'ĐẶT LỊCH & GHÉ THĂM',
  titleSerif: 'Hẹn Hà',
  titleItalic: 'một buổi nhỏ',
  intro:
    'Studio chỉ có hai ghế, vì vậy Hà nhận lịch trước qua Zalo hoặc gọi điện. Đặt trước 1-2 ngày là đủ; cuối tuần nên đặt từ thứ Tư.',
  bookingNote:
    'Ưu tiên đặt qua Zalo — Hà trả lời nhanh nhất từ 10:00 đến 19:00.',
  thingsToKnow: [
    'Studio nằm trong hẻm yên tĩnh, khách có thể gửi xe miễn phí ngay trước cửa.',
    'Có Wi-Fi và đồ uống nhẹ (trà sen, cà phê, nước lọc).',
    'Vui lòng đến đúng giờ — Hà đã chuẩn bị riêng cho bạn.',
    'Nếu cần đổi lịch, báo trước ít nhất 4 tiếng giúp Hà nhé.',
  ],
};

export const meta = {
  title: 'Móng Hà — Tiệm móng cá nhân tại Quận 3, Sài Gòn',
  description:
    'Tiệm móng cá nhân của Hà tại Quận 3, TP. HCM. Tay nghề K-Beauty từ Seoul, không gian yên tĩnh, mỗi tuần chỉ nhận 25 khách. Đặt lịch qua Zalo.',
  ogImage: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
};
