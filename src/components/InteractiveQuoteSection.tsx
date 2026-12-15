import React, { useState, useEffect, useRef, useId } from 'react';
import quotesData from '../data/quotes.json';
import { useLanguage } from '../contexts/LanguageContext';
import { encodeMediaPath } from '../utils/media';
import ViewportVideo from './ViewportVideo';
import {
  decodeQuoteToken,
  isShortQuoteId,
  verifyAdminPasscode,
  type CareTier,
  type DeliveryTier,
  type PhotoTier,
  type QuotePresetOption,
  type QuoteServiceKey,
  type StoredQuotePayload,
  type TokenClientProfile,
  type TokenSelections,
  type WebsiteTier
} from '../utils/quoteToken';
import type { RemoteQuoteState } from '../App';

interface SavedAdminQuote {
  id: string;
  clientName: string;
  businessName?: string;
  quoteNumber: string;
  url: string;
  createdAt: string;
}

const ADMIN_STORAGE_KEY = 'tym_admin_saved_quotes_v1';
const ADMIN_SESSION_KEY = 'tym_admin_unlocked';
const ADMIN_PASS_SESSION_KEY = 'tym_admin_pass_session';
const DEFAULT_DEPOSIT_PERCENT = 30;
const DEFAULT_BALANCE_PERCENT = 100 - DEFAULT_DEPOSIT_PERCENT;

interface ClientProfile {
  id: string;
  quoteNumber: string;
  date: string;
  clientName: string;
  businessName?: string;
  address: string;
  phone: string;
  depositPercent: number;
  validityDays: number;
}

interface QuoteSelections {
  staticMenuPages: number;
  animatedMenuScreens: number;
  decalPanels: number;
  decalDesignCount: number;
  tvComboSelected: boolean;
  tvSize?: '55' | '65';
  tvExtraClips: number;
  basicClips: number;
  influencerClips: number;
  websiteSelected: boolean;
  websiteTier: WebsiteTier;
  deliveryTier: DeliveryTier;
  photoTier: PhotoTier;
  careTier: CareTier;
}

const ZERO_SELECTIONS: QuoteSelections = {
  staticMenuPages: 0,
  animatedMenuScreens: 0,
  decalPanels: 0,
  decalDesignCount: 0,
  tvComboSelected: false,
  tvSize: '55',
  tvExtraClips: 0,
  basicClips: 0,
  influencerClips: 0,
  websiteSelected: false,
  websiteTier: 'none',
  deliveryTier: 'none',
  photoTier: 'none',
  careTier: 'none'
};

const copyText = {
  vi: {
    badge: 'TYM PRODUCTION • BÁO GIÁ TƯƠNG TÁC & TRỰC QUAN',
    brandSubtitle: 'Dịch vụ thiết kế & sản xuất hình ảnh chuyên nghiệp',
    quoteTitle: 'BẢNG BÁO GIÁ DỊCH VỤ',
    dateLabel: 'Ngày:',
    quoteNumLabel: 'Số BG:',
    recipientHeader: 'KÍNH GỬI:',
    addressLabel: 'Địa chỉ:',
    phoneLabel: 'Số điện thoại:',
    introText:
      'TYM Production trân trọng gửi đến Quý khách hàng bảng báo giá tương tác kèm sản phẩm minh họa thực tế. Quý khách có thể bấm xem trực tiếp video mẫu và tùy chỉnh số lượng từng hạng mục để ước tính ngân sách:',
    standardClientName: 'Bảng Giá Chuẩn Tham Khảo',
    standardRecipientTag: 'DỊCH VỤ THIẾT KẾ & SẢN XUẤT HÌNH ẢNH',
    btnCopyEstimate: '🔗 Copy Dự Toán Đang Chọn',
    adminBadge: '🔑 TYM ADMIN CONSOLE',
    adminUnlockBtn: '🔑 Mở Khóa Quản Trị',
    adminLockBtn: '🔒 Khóa Admin',
    adminPinTitle: 'Xác Thực Quản Trị Viên TYM Production',
    adminPinDesc: 'Nhập mã PIN quản trị để tạo và quản lý link báo giá riêng tư cho từng khách hàng.',
    adminPinPlaceholder: 'Nhập mã PIN quản trị',
    adminPinWrong: 'Mã PIN không đúng. Vui lòng thử lại.',
    adminUnlockSubmit: 'Mở Khóa',
    adminSavedTitle: 'Khách hàng đã tạo (chỉ lưu trên thiết bị này):',
    adminIncludeSelections: 'Đính kèm các mục đang chọn bên dưới (tắt để khách tự chọn từ 0)',
    adminResetStandard: 'Về Bảng Chuẩn',
    createNewClientBtn: '+ Tạo Link Cho Khách Mới',
    scrollToPortfolioBtn: 'Xem thêm Portfolio bên dưới ↓',
    expandMediaBtn: '⤢ Phóng to xem rõ',
    expandAudioVideoBtn: '⤢ Phóng to (có âm thanh)',
    closeModalBtn: 'Đóng',
    item1Title: '1. Thiết kế & Đồng bộ Menu',
    item1Subtitle: 'Menu Tĩnh (In ấn / TV) & Menu Động 4K (Animation từng món)',
    item1TabAnimated: '▶ Xem Video Menu Động ($350)',
    item1TabStatic: '🖼 Xem Mẫu Menu Tĩnh ($200)',
    item1Bullets: [
      'Phân chia, sắp xếp bố cục món ăn/giá khoa học; thiết kế dựa trên bộ nhận diện và mẫu (template) có sẵn của tiệm.',
      'Menu tĩnh ($200.00 / mặt): Áp dụng cho 1 mặt hiển thị màn hình (16:9) hoặc 1 mặt giấy khổ Letter / A4; bàn giao file chuẩn in ấn hoặc hiển thị TV sắc nét.',
      'Menu động ($350.00 / mặt màn hình): Thiết kế bảng menu trình chiếu TV hoàn chỉnh (đầy đủ danh sách nhiều món ăn, giá bán và khu vực ưu đãi nổi bật), làm hiệu ứng chuyển động (animation) riêng cho từng món ăn.',
      'Lưu ý: Nội dung chữ (tên món, giá) do tiệm cung cấp; bao gồm tối đa 02 lần chỉnh sửa; chưa bao gồm chi phí in ấn/ép nhựa (đối với menu giấy).'
    ],
    item1CtrlStatic: 'Số mặt Menu Tĩnh ($200/mặt)',
    item1CtrlAnimated: 'Số mặt Menu Động ($350/mặt)',
    item2Title: '2. Gói Combo: Lắp đặt TV & Sản xuất Video',
    item2Subtitle: 'Digital Signage Mặt Tiền (Chỉ nhận lắp TV theo gói Combo trọn gói)',
    item2TabRealTV: '▶ TV 55" thực tế tại tiệm',
    item2TabSampleClip: '▶ Mẫu Clip 20s trong Loop',
    item2Bullets: [
      'Áp dụng theo gói Combo trọn gói (không nhận thi công lắp đặt TV riêng lẻ).',
      'Khảo sát vị trí, thi công lắp đặt 1 TV 55 inch tại cửa kính mặt tiền, đi dây gọn gàng và cài đặt chế độ phát lặp tự động (auto-loop).',
      'Tùy chọn nâng cấp TV 65 inch: Nếu Quý khách chọn lắp đặt TV 65 inch, chi phí thi công lắp đặt cộng thêm +$150.00 extra (tổng gói Combo TV 65 inch là $600.00).',
      'Sản xuất chuỗi video quảng cáo chạy lặp (tổng thời lượng 1 phút, gồm tối đa 3 clip ngắn riêng lẻ, mỗi clip 20 giây).',
      'Nội dung mỗi clip 20 giây: Tập trung giới thiệu 01 món ăn/thức uống hoặc 01 thông điệp ưu đãi nổi bật với chuyển động đơn giản, không bao gồm thiết kế danh sách nhiều món & bảng giá chi tiết như Menu Động.',
      'Tùy chọn thêm (Extra clip): Làm thêm clip với chi phí $100.00 / clip (20 giây/clip, không giới hạn số lượng).',
      'Lưu ý: Chưa bao gồm chi phí mua TV, khung đỡ/giá treo TV (và dây kéo/ổ cắm điện mới nếu vị trí lắp chưa có sẵn nguồn điện).'
    ],
    item2CtrlCombo: 'Chọn Gói Combo Lắp TV + 3 Clip Loop',
    item2Opt55: 'TV 55" ($450)',
    item2Opt65: 'TV 65" (+$150 = $600)',
    item2CtrlExtra: 'Số lượng Extra Clip làm thêm ($100/clip 20s)',
    item3Title: '6. Sáng tạo Clip Cơ bản',
    item3Subtitle: 'Video quảng cáo ngắn 20 giây cho TV hoặc Mạng xã hội (Reels / TikTok)',
    item3Bullets: [
      'Sản xuất 01 clip quảng cáo ngắn (20 giây) tập trung làm nổi bật 01 món ăn/sản phẩm hoặc 01 chương trình khuyến mãi (lên ý tưởng ngắn, hiệu ứng chuyển động cơ bản trên 1 chủ thể, tiêu đề ngắn & nhạc nền).',
      'Thực hiện dựa trên hình ảnh/video gốc do tiệm cung cấp hoặc hình ảnh món ăn được xử lý nâng cấp sắc nét.',
      'Bàn giao 01 định dạng khung hình theo nhu cầu: khổ ngang (16:9) cho TV hoặc khổ dọc (9:16) đăng mạng xã hội (Facebook, Instagram Reels, TikTok).',
      'Lưu ý: Bao gồm tối đa 02 lần chỉnh sửa chi tiết chữ/nhịp điệu.'
    ],
    item3CtrlClips: 'Số lượng Clip Cơ bản 20s ($100/clip)',
    item4Title: '7. Video Quảng Cáo Influencer / UGC Review Trải Nghiệm',
    item4Subtitle: 'Clip Reels / TikTok có người review thử món thực tế tại tiệm (30–35 giây / clip)',
    item4Bullets: [
      'Xây dựng kịch bản & lời thoại tự nhiên theo phong cách UGC / Influencer review: cảnh mở hộp, cầm sản phẩm cận cảnh và ăn thử trực tiếp trên khung hình kèm biểu cảm chân thực.',
      'Cắt dựng nhịp nhanh bắt mắt chuẩn mạng xã hội, lồng ghép thanh theo dõi các phần nổi bật (hook mở đầu, khoảnh khắc ăn thử ASMR, đánh giá 10/10) trong vùng hiển thị an toàn của Reels / TikTok.',
      'Thiết kế đồ họa chữ động thu hút: tiêu đề lớn đầu clip, tag nhấn mạnh thành phần đặc trưng của món, phụ đề song ngữ FR/EN đồng bộ khớp lời thoại cùng hiệu ứng sticker & âm thanh ASMR + nhạc nền.',
      'Chèn thanh thông tin chốt đơn & kêu gọi ghé quán (tên tiệm, giá món, địa chỉ, số điện thoại, giờ mở cửa). Bàn giao file dọc Full HD 9:16, thời lượng chuẩn 30–35 giây/clip (kèm tối đa 02 lần chỉnh sửa; video bên cạnh là mẫu 20s minh họa phong cách thực tế).'
    ],
    item4CtrlClips: 'Số lượng Video UGC / Influencer Review 30–35s ($200/clip)',
    item5Title: '8. Thi công Decal Kính Mặt Tiền',
    item5Subtitle: 'Đo đạc & thi công dán hoàn thiện tại mặt bằng (Tối thiểu 02 mặt kính)',
    item5Bullets: [
      'Đo đạc kích thước thực tế tại mặt bằng, vệ sinh bề mặt kính và thi công dán decal kính mặt tiền hoàn thiện (phẳng đẹp, thẩm mỹ).',
      'Áp dụng tối thiểu: Nhận thi công từ 02 mặt kính trở lên (đơn thi công tối thiểu $200.00).',
      'Lưu ý: Đơn giá $100.00/mặt kính chỉ bao gồm công đo đạc và thi công dán; chưa bao gồm chi phí in ấn vật tư decal.',
      'Chi phí thiết kế decal (nếu tiệm chưa có file sẵn): Tính theo đơn giá thiết kế đồ họa tĩnh tương đương Mục 1 ($200.00 / mặt thiết kế).'
    ],
    item5CtrlPanels: 'Số mặt kính thi công ($100/mặt, tối thiểu 2)',
    item5CtrlDesign: 'Số mặt cần Thiết kế Decal mới ($200/mặt)',
    item6Title: '3. Website Chuyển Đổi Đa Ngôn Ngữ — 3 Mức Linh Hoạt',
    item6Subtitle: 'Đủ Xương sống Cốt lõi ở mọi mức giá: Mobile 390px, FR/EN, SEO sạch, GA4 & Luật 25 (Mẫu: patisseriedzung.ca)',
    item6TabHome: '🌐 Trang chủ thực tế',
    item6TabMenu: '🍽️ Menu 41 món & Bộ lọc',
    item6LiveLabel: '🌐 Xem web mẫu thực tế: patisseriedzung.ca ↗',
    item6Bullets: [
      'Mức 1 · Starter ($900 — Cốt lõi đủ chuẩn): Web 1 trang Mobile-First 390px gọn đẹp, song ngữ FR/EN chuẩn OQLF Québec, Menu/Bảng giá rõ ràng, nút Gọi điện/Chỉ đường/Đặt hàng 1 chạm, Technical SEO sạch (H1, Schema, Sitemap không rác), GA4 (Consent Mode v2) & Banner Cookie Luật 25.',
      'Mức 2 · Pro / Growth ($2,250 — Phổ biến nhất): Toàn bộ Starter + Định hướng Nhận diện 360°, Thực đơn tương tác 40+ món & bộ lọc dị ứng, dọn sạch nền tảng/sitemap lỗi cũ, nhúng Reels, kết nối sâu PikaPoint/OpenTable/Booking, bản đồ nhiệt Microsoft Clarity + 5 link UTM (/ig, /fb, /maps, /qr) & tặng Quick-Fix Google Maps + IG Bio.',
      'Mức 3 · Flagship ($2,850 — Toàn diện / Đa chi nhánh): Toàn bộ Pro + kiến trúc 5 khu vực như Pâtisserie Dzung (3–4 ngôn ngữ FR/EN/VI/ZH), trang Đặt tiệc Catering 3 bước / Tuyển dụng / Landing QR bao bì riêng, hỗ trợ nhiều chi nhánh & tối ưu A/B testing.',
      'Triển khai & bàn giao vận hành: Đưa web lên chạy ổn định trên tên miền riêng .ca/.com (miễn phí hosting tĩnh tiêu chuẩn) kèm tối đa 02 vòng chỉnh sửa. TYM Production lưu trữ & quản lý mã nguồn (chưa gồm phí tên miền ~$15–$25/năm & cổng thanh toán POS/online).'
    ],
    item6CtrlPackage: 'Chọn mức Website phù hợp ngân sách',
    item6OptStarter: 'Starter ($900)',
    item6OptPro: 'Pro ($2,250)',
    item6OptFlagship: 'Flagship ($2,850)',
    item7Title: '4. Tối Ưu Giao Hàng 5 Lớp (Uber Eats · DoorDash · Đặt Trực Tiếp)',
    item7Subtitle: 'Tối ưu doanh thu App, Upsell Add-on & Thiết kế ngôn ngữ Bill vào Bếp (POS/KDS)',
    item7TabMenu: '🍽️ Menu & Upsell Add-on',
    item7TabHero: '🍜 Ảnh Món & Hero App',
    item7Bullets: [
      '1. Xóa "đặt hàng mù" (Hình ảnh & Hero): Chuẩn hóa ảnh món & cắt lại Hero Banner sắc nét cho Uber Eats, DoorDash & kênh đặt trực tiếp.',
      '2. Mô tả song ngữ FR/EN chuẩn Montréal: Sửa sạch lỗi dịch máy, làm rõ thành phần & dị ứng để khách bản xứ tự tin đặt món.',
      '3. Cấu trúc giá bảo vệ biên lời: Cân đối mức giá trực tiếp vs App giao hàng để không bị lỗ ẩn trước phí hoa hồng 25–30%.',
      '4. Hệ thống Upselling & Add-on từng món: Gắn cây lựa chọn tăng giá trị đơn AOV (đổi size, thêm thịt/topping, ghép khai vị, đồ uống & Combo).',
      '5. Thiết kế ngôn ngữ Bill vào Bếp (POS/KDS): Chuẩn hóa mã món & tên in bếp ngắn gọn dễ đọc nhất (tách tên đẹp FR/EN cho khách với tên in bếp + cảnh báo dị ứng IN HOA), giúp bếp ra món nhanh giờ cao điểm & giảm sai sót/refund.'
    ],
    item7CtrlTier: 'Chọn mức Tối ưu Giao hàng 5 Lớp',
    item7OptCore: 'Mức 1 · Chuẩn hóa 5 Lớp ($350)',
    item7OptFull: 'Mức 2 · Full + Chụp ảnh món & QR ($650)',
    item8Title: '5. Chụp Ảnh Thương Mại Chuyên Nghiệp Tại Tiệm',
    item8Subtitle: 'Món ăn / Bộ Nail / Không gian · Hậu kỳ đồng bộ cho Web, Maps, Uber Eats & Social',
    item8TabBts: '📸 Hậu trường & Ảnh món',
    item8TabFood: '🥢 Ảnh thương mại hoàn thiện',
    item8Bullets: [
      'Mini Shoot kèm dự án ($250): Chụp trực tiếp tại tiệm & hậu kỳ chuẩn màu 8–10 ảnh món chủ lực / bộ nail signature giúp xóa ngay tình trạng trống ảnh.',
      'Full Shoot chuyên nghiệp ($350): Chụp toàn diện 15–20 ảnh hậu kỳ (món ăn, đồ uống, không gian, mặt tiền) đồng bộ ánh sáng & góc máy chuẩn editorial.',
      'Lưu ý: Nguyên liệu món ăn hoặc mẫu dịch vụ do tiệm chuẩn bị; bàn giao ảnh độ phân giải cao sẵn dùng cho mọi nền tảng.'
    ],
    item8CtrlTier: 'Chọn gói Chụp ảnh Thương mại',
    item8OptMini: 'Mini Shoot 8–10 ảnh ($250)',
    item8OptFull: 'Full Shoot 15–20 ảnh ($350)',
    item9Title: '9. Hậu Dự Án & Chăm Sóc Tăng Trưởng (Tùy Chọn — Không Ràng Buộc)',
    item9Subtitle: 'Hỗ trợ bởi quy trình AI + Kiểm duyệt trực tiếp · Chọn đúng nhu cầu sau khi Web/App đã chạy',
    item9Bullets: [
      'Mức 1 · Care & Maps ($180/tháng): Giữ Web mượt, cập nhật giá/món mới (2 lần/tháng), soạn trả lời Google Reviews FR/EN + cảnh báo review xấu, 2 bài Google Maps & báo cáo GA4 1 trang.',
      'Mức 2 · Chiến dịch Theo Mùa ($300/đợt — Không phí tháng): Trọn gói các dịp lễ Tết/Valentine/Hè/Noel gồm Banner Web/Maps/App + 4–6 bài FR/EN + 1 clip 20s + file in Poster/Standee CMYK.',
      'Mức 3 · Growth Có Quay Chụp ($750/tháng): Toàn bộ Mức 1 + 1 buổi trực tiếp tới tiệm quay/chụp mới hàng tháng + 8 bài & 2 Reels FR/EN + tối ưu khuyến mãi App + báo cáo ROI.'
    ],
    item9CtrlTier: 'Chọn gói Chăm sóc (Tùy chọn)',
    item9OptCare: 'Care & Maps ($180/tháng)',
    item9OptSeasonal: 'Gói Mùa Lễ ($300/đợt)',
    item9OptGrowth: 'Growth + Quay chụp ($750/tháng)',
    coreGuaranteeNote: 'Cam kết Cốt lõi TYM: Dù chọn gói Tiết kiệm nhất, mọi dự án Website đều giữ nguyên Mobile 390px chuẩn, Song ngữ FR/EN, Technical SEO sạch, GA4 & Luật 25 Québec.',
    defaultPresetsHeading: 'Chọn nhanh theo mức ngân sách (bấm để tự cấu hình, vẫn tùy chỉnh thêm/bớt bên dưới):',
    presetTier1Label: '🟢 Gói 1 · Starter (Web Cốt Lõi FR/EN + Luật 25)',
    presetTier1Tag: '$900 CAD',
    presetTier2Label: '🟠 Gói 2 · Growth ★ (Web Pro $2,250 + Delivery 5 Lớp $650)',
    presetTier2Tag: '$2,900 CAD',
    presetTier3Label: '⚫ Gói 3 · Flagship 360° (Gói 2 + TV 55" & TYM Screen +$450)',
    presetTier3Tag: '$3,350 CAD',
    row1aTitle: '1A. Thiết kế Menu Tĩnh (In ấn Letter/A4 hoặc TV)',
    row1bTitle: '1B. Thiết kế Menu Động 4K (Animation từng món)',
    row3Title: '6. Sáng tạo Video Clip Cơ bản (20 giây/clip)',
    row4Title: '7. Video Quảng Cáo UGC / Influencer Review (30–35 giây/clip)',
    row5Title: '8. Thi công Decal Kính Mặt Tiền (Tối thiểu 2 mặt)',
    row6Title: '3. Thiết kế & Xây dựng Website Chuyển Đổi (FR/EN + Luật 25)',
    row6UnitLabel: '$900 / $2,250 / $2,850',
    row7Title: '4. Tối ưu Giao Hàng 5 Lớp (Uber Eats · DoorDash · POS/KDS)',
    row7UnitLabel: '$350 (Chuẩn hóa) / $650 (Full + Ảnh & QR)',
    row8Title: '5. Chụp Ảnh Thương Mại Tại Tiệm',
    row8UnitLabel: '$250 (Mini) / $350 (Full)',
    row9Title: '9. Hậu Dự Án & Chăm Sóc Tăng Trưởng (Tùy chọn)',
    row9UnitLabel: '$180/tháng · $300/đợt · $750/tháng',
    summaryCaption: 'Bảng Tổng Hợp & Dự Toán Chi Phí Dịch Vụ',
    colService: 'Hạng Mục Dịch Vụ',
    colUnitPrice: 'Đơn Giá Chuẩn',
    colQty: 'Số Lượng Đang Chọn',
    colSubtotal: 'Thành Tiền',
    totalSelectedLabel: 'TỔNG CHI PHÍ DỰ KIẾN (THEO MỤC ĐÃ CHỌN)',
    depositLabel: `Tạm ứng khi xác nhận đơn hàng (${DEFAULT_DEPOSIT_PERCENT}%)`,
    balanceLabel: `Thanh toán khi nghiệm thu / bàn giao (${DEFAULT_BALANCE_PERCENT}%)`,
    termsTitle: 'Điều Khoản & Lưu Ý Chung',
    termValidity: 'Hiệu lực báo giá: Có giá trị trong vòng 30 ngày kể từ ngày phát hành.',
    termPayment: `Thanh toán: Tạm ứng ${DEFAULT_DEPOSIT_PERCENT}% khi xác nhận đơn hàng, thanh toán ${DEFAULT_BALANCE_PERCENT}% còn lại sau khi nghiệm thu/bàn giao.`,
    termExclusions: 'Chi phí vật tư & thiết bị: Báo giá chưa bao gồm chi phí in ấn (menu giấy, decal kính) và chưa bao gồm chi phí mua TV, khung treo TV.',
    termRevisions: 'Chỉnh sửa thiết kế: Bao gồm tối đa 02 vòng chỉnh sửa miễn phí (trên nội dung chữ, giá món và phong cách đã chốt trước khi làm). Quý khách vui lòng gom góp ý thành 01 danh sách/vòng sau bản Demo 1 & Demo 2; từ vòng thứ 3 hoặc đổi toàn bộ ý tưởng/nội dung sau khi đã duyệt sẽ phụ thu $35–$50/vòng (hoặc báo phí theo khối lượng).',
    termDelivery: `Bản Demo & Bàn giao: Các bản gửi duyệt sẽ gắn dấu chìm (PREVIEW). File gốc chất lượng cao (4K / chuẩn in ấn, không dấu chìm) được bàn giao đầy đủ ngay sau khi chốt bản cuối và hoàn tất ${DEFAULT_BALANCE_PERCENT}% còn lại.`,
    termDepositPolicy: `Xác nhận & Tiền cọc: Khoản tạm ứng ${DEFAULT_DEPOSIT_PERCENT}% không hoàn lại sau khi dự án đã bắt đầu lên thiết kế đầu tiên. Bản duyệt gửi quá 07 ngày làm việc chưa có phản hồi được xem là đã chấp thuận cho giai đoạn đó.`,
    btnPrintPdf: 'Xuất / Tải Bản PDF Báo Giá',
    btnSendSms: 'Chốt Báo Giá Qua SMS',
    btnSendEmail: 'Gửi Xác Nhận Qua Email',
    btnCopyLink: '🔗 Copy Link Báo Giá Này',
    copiedLinkMsg: '✓ Đã copy link báo giá!',
    generatorTitle: 'Tạo Nhanh Link Báo Giá Ngắn Cho Khách Hàng Mới',
    generatorDesc: 'Điền thông tin khách hàng bên dưới. Hệ thống sẽ lưu riêng tư lên máy chủ và tạo ngay 1 link ngắn (~39 ký tự) gửi cho khách.',
    fieldClientName: 'Tên khách hàng (VD: Chị Lan / Anh Minh)',
    fieldBusiness: 'Tên tiệm / Nhà hàng (Tùy chọn)',
    fieldAddress: 'Địa chỉ tiệm',
    fieldPhone: 'Số điện thoại',
    fieldQuoteNum: 'Mã số báo giá',
    btnApplyAndCopy: 'Lưu & Copy Link Ngắn Gửi Khách',
    savingShortLinkBtn: 'Đang tạo link ngắn...',
    saveSelectionsBtn: '💾 Lưu Lựa Chọn Lên Link Này',
    savedSelectionsMsg: '✓ Đã cập nhật lên link!',
    loadingRemoteQuote: 'Đang tải báo giá riêng tư...',
    quoteNotFoundMsg: 'Không tìm thấy mã báo giá này hoặc liên kết đã hết hạn.',
    storageUnavailableErr: 'Kho lưu trữ trên máy chủ chưa được kết nối. Vui lòng kết nối Vercel Blob Storage rồi thử lại.',
    saveFailedErr: 'Không thể lưu báo giá lên máy chủ. Vui lòng thử lại.',
    presetsHeading: 'Gói gợi ý chọn nhanh cho nhu cầu của bạn (bấm để thử tính ngay):',
    presetResetBtn: 'Đặt lại về 0',
    expandOtherServicesBtn: '+ Xem thêm dịch vụ khác (Lắp đặt TV, Video TikTok, Decal kính, Website)',
    collapseOtherServicesBtn: 'Thu gọn về phần báo giá trọng tâm ↑',
    fieldFocusNote: 'Ghi chú nhu cầu riêng (hiển thị nổi bật cho khách)',
    adminTvContentFocus: 'Tập trung Nội dung TV (chỉ hiện Menu TV & Clip 16:9, ẩn Lắp TV / TikTok / Decal)',
    yesSelected: 'Đã chọn (1 gói)',
    notSelected: 'Chưa chọn',
    unitStaticPage: '/ mặt tĩnh',
    unitAnimatedScreen: '/ mặt động 4K',
    unitTvCombo55: '/ Combo TV 55"',
    unitTvUpgrade65: '/ nâng cấp TV 65"',
    unitExtraClip: '/ extra clip 20s',
    unitTurnkeySite: '/ trọn gói',
    unitBasicClip: '/ clip (20 giây)',
    unitInfluencerClip: '/ clip (30–35s)',
    unitDecalPanel: '/ mặt kính (tối thiểu 2)',
    rateStaticMenu: '$200.00 / mặt',
    rateAnimatedMenu: '$350.00 / mặt màn hình',
    row2TitlePrefix: '2. Gói Combo: Lắp đặt TV',
    row2TitleSuffix: '& Loop 3 Clip (1 phút)',
    rateTvCombo: '$450.00 / gói (TV 65": +$150 | Extra clip: +$100)',
    qtyCombo55: '1 gói Combo TV 55"',
    qtyCombo65: '1 gói Combo TV 65" (+$150)',
    extraClipUnit: 'extra clip',
    rateBasicClip: '$100.00 / clip',
    rateClipSuffix: '/ clip',
    rateDecal: '$100.00 / mặt kính',
    unitPageWord: 'mặt',
    unitScreenWord: 'mặt',
    unitClipWord: 'clip',
    unitDecalWord: 'mặt kính',
    decalDesignWord: 'mẫu thiết kế',
    confirmHeader: 'TYM Production - Xác nhận Báo Giá',
    confirmClientLabel: 'Khách hàng',
    confirmTotalLabel: 'Tổng dự kiến',
    confirmDepositWord: 'Tạm ứng',
    confirmSubjectPrefix: 'Xác nhận Báo Giá'
  },
  en: {
    badge: 'TYM PRODUCTION • INTERACTIVE VISUAL QUOTATION',
    brandSubtitle: 'Professional Design & Visual Production Services',
    quoteTitle: 'SERVICE QUOTATION',
    dateLabel: 'Date:',
    quoteNumLabel: 'Quote #:',
    recipientHeader: 'PREPARED FOR:',
    addressLabel: 'Address:',
    phoneLabel: 'Phone:',
    introText:
      'TYM Production is pleased to present this interactive visual quotation with live work samples. Preview our video demos directly below and adjust quantities to estimate your project budget:',
    standardClientName: 'Standard Service Rate Card',
    standardRecipientTag: 'CREATIVE DESIGN & VISUAL PRODUCTION',
    btnCopyEstimate: '🔗 Copy This Estimate',
    adminBadge: '🔑 TYM ADMIN CONSOLE',
    adminUnlockBtn: '🔑 Unlock Studio Admin',
    adminLockBtn: '🔒 Lock Admin',
    adminPinTitle: 'TYM Production Admin Access',
    adminPinDesc: 'Enter your studio passcode to generate private, single-client quotation links.',
    adminPinPlaceholder: 'Enter studio passcode',
    adminPinWrong: 'Incorrect passcode. Please try again.',
    adminUnlockSubmit: 'Unlock',
    adminSavedTitle: 'Private links created on this device:',
    adminIncludeSelections: 'Pre-fill with selected items below (leave unchecked to start at 0)',
    adminResetStandard: 'Reset to Standard',
    createNewClientBtn: '+ Create Private Client Link',
    scrollToPortfolioBtn: 'Explore Full Portfolio Below ↓',
    expandMediaBtn: '⤢ Fullscreen Preview',
    expandAudioVideoBtn: '⤢ Fullscreen (with Audio)',
    closeModalBtn: 'Close',
    item1Title: '1. Menu Design & Synchronization',
    item1Subtitle: 'Static Menu (Print / TV) & 4K Animated Digital Menu Board',
    item1TabAnimated: '▶ Watch Animated Menu ($350)',
    item1TabStatic: '🖼 View Static Menu ($200)',
    item1Bullets: [
      'Structured layout of dishes and pricing based on your restaurant’s brand identity and existing templates.',
      'Static Menu ($200.00 / page): Applies to 1 screen display (16:9) or 1 Letter / A4 print page; delivered in print-ready or crisp TV resolution.',
      'Animated Menu ($350.00 / screen): Full digital menu board displaying multiple dishes, pricing, and special offer highlights, with custom animation for each individual dish.',
      'Note: Text content (item names, prices) provided by client; includes up to 02 revisions; excludes printing/lamination costs.'
    ],
    item1CtrlStatic: 'Static Menu Pages ($200/page)',
    item1CtrlAnimated: 'Animated Menu Screens ($350/screen)',
    item2Title: '2. Combo Package: TV Installation & Video Production',
    item2Subtitle: 'Storefront Digital Signage (TV installation available exclusively as a Combo)',
    item2TabRealTV: '▶ Real 55" TV Installed On-Site',
    item2TabSampleClip: '▶ Sample 20s Loop Clip',
    item2Bullets: [
      'Available exclusively as a complete Combo Package (standalone TV installation is not offered).',
      'Site survey and installation of 1x 55-inch TV at the storefront window, clean cable routing, and auto-loop playback setup.',
      '65-inch TV Upgrade Option: If selecting a 65-inch TV, an additional +$150.00 installation fee applies ($600.00 total for the 65" TV Combo).',
      'Production of a 1-minute promotional video loop (up to 3 individual short clips, 20 seconds each).',
      'Each 20s clip: Highlights 01 featured dish/drink or 01 promotional message with clean motion effects (does not include multi-item full menu board layouts like Item 1).',
      'Add-on (Extra clip): $100.00 / clip (20 seconds/clip, unlimited quantity).',
      'Note: Excludes the cost of purchasing the TV, TV mount/bracket, and new electrical outlet wiring if not already available near the mounting spot.'
    ],
    item2CtrlCombo: 'Select TV Installation + 3-Clip Loop Combo',
    item2Opt55: '55" TV ($450)',
    item2Opt65: '65" TV (+$150 = $600)',
    item2CtrlExtra: 'Extra 20s Clips ($100/clip)',
    item3Title: '6. Basic Promotional Video Clip',
    item3Subtitle: '20-second spotlight video clip for TV Display or Social Media (Reels / TikTok)',
    item3Bullets: [
      'Production of 01 short promotional clip (20 seconds) spotlighting 01 dish/product or 01 promotion (concept, single-subject motion animation, title overlay & background music).',
      'Created from client-provided photos/footage or AI-enhanced high-resolution food imagery.',
      'Delivered in 01 aspect ratio of choice: Landscape (16:9) for TV or Vertical (9:16) for Social Media (Instagram Reels, TikTok, Facebook).',
      'Note: Includes up to 02 revisions for text/timing details.'
    ],
    item3CtrlClips: 'Basic 20s Video Clips ($100/clip)',
    item4Title: '7. Influencer / UGC Tasting Review Ad Video',
    item4Subtitle: 'Social Reels / TikTok ad featuring on-camera product tasting & review (30–35 sec / clip)',
    item4Bullets: [
      'Scripted UGC / Influencer tasting production: attention-grabbing opening hook, unboxing, close-up food showcase, and authentic on-camera reaction & first bite.',
      'Fast-paced Reels / TikTok editing with top safe-zone story progress pills (hook, texture showcase, ASMR crunch bite, 10/10 verdict) engineered for high watch time.',
      'Animated motion-graphics typography: bold dish headline & price callouts, floating ingredient tags, synchronized bilingual FR/EN subtitles, expressive effects, ASMR audio cues, and background soundtrack.',
      'Branded storefront closing CTA bar (shop name, dish price, street address, phone, opening hours). Delivered in 9:16 Full HD, 30–35 seconds/clip (includes up to 02 revisions; preview shows a 20s format demo).'
    ],
    item4CtrlClips: 'UGC / Influencer Review Ad Clips 30–35s ($200/clip)',
    item5Title: '8. Storefront Window Decal Installation',
    item5Subtitle: 'On-site measurement, surface prep & installation (Minimum 02 glass panels)',
    item5Bullets: [
      'On-site measurement, glass surface cleaning, and professional storefront decal installation.',
      'Minimum order: Minimum 02 glass panels required ($200.00 minimum installation fee).',
      'Note: $100.00/panel covers measurement and installation labor only; excludes decal printing material costs.',
      'Decal graphic design fee (if artwork is not provided): Charged at the Static Design rate from Item 1 ($200.00 / design layout).'
    ],
    item5CtrlPanels: 'Glass Panels to Install ($100/panel, min 2)',
    item5CtrlDesign: 'New Decal Design Layouts ($200/layout)',
    item6Title: '3. Multilingual Conversion Website — 3 Flexible Tiers',
    item6Subtitle: 'Core essentials guaranteed at every tier: Mobile 390px, FR/EN, Clean SEO, GA4 & Law 25 (Ref: patisseriedzung.ca)',
    item6TabHome: '🌐 Live Hero View',
    item6TabMenu: '🍽️ 41-Dish Menu & Filters',
    item6LiveLabel: '🌐 View live example: patisseriedzung.ca ↗',
    item6Bullets: [
      'Tier 1 · Starter ($900 — Core Essentials): Crisp single-page Mobile-First 390px site, bilingual FR/EN (Québec OQLF), clear menu/pricing, 1-tap Call/Directions/Order CTAs, clean Technical SEO (H1, Schema, clean sitemap), GA4 (Consent Mode v2) & Law 25 Cookie/Privacy compliance.',
      'Tier 2 · Pro / Growth ($2,250 — Most Popular): Everything in Starter + 360° Brand Direction, 40+ dish interactive menu with allergen filters, legacy platform/sitemap cleanup, embedded Reels, deep PikaPoint/OpenTable/Booking wiring, Microsoft Clarity + 5 UTM short links & Google Maps/IG Bio Quick-Fix.',
      'Tier 3 · Flagship ($2,850 — Full / Multi-Site): Everything in Pro + full 5-view architecture (3–4 languages FR/EN/VI/ZH), 3-step Catering & Events / Careers / O2O QR packaging pages, multi-location support & conversion A/B testing.',
      'Managed launch: Deployed on your .ca/.com domain (free standard static hosting) with up to 02 revision rounds. TYM Production hosts & manages source code (excludes ~$15–$25/yr domain renewal & paid POS/online payment gateways).'
    ],
    item6CtrlPackage: 'Select Website Tier for Your Budget',
    item6OptStarter: 'Starter ($900)',
    item6OptPro: 'Pro ($2,250)',
    item6OptFlagship: 'Flagship ($2,850)',
    item7Title: '4. 5-Layer Delivery Apps Optimization (Uber Eats · DoorDash · Direct)',
    item7Subtitle: 'Front-End Revenue & Upsell Add-Ons + Back-End Kitchen Bill (POS/KDS) Engineering',
    item7TabMenu: '🍽️ Menu & Upsell Add-Ons',
    item7TabHero: '🍜 Food Photos & App Hero',
    item7Bullets: [
      '1. End Blind Ordering (Photos & Hero): Standardize dish photography and hero banner framing across Uber Eats, DoorDash & Direct ordering.',
      '2. Natural Montréal FR/EN Menu Copy: Fix machine translations and highlight ingredients/allergens so local diners order with confidence.',
      '3. Margin-Safe Pricing Architecture: Align dine-in, direct pickup, and delivery app prices to protect margins against 25–30% commissions.',
      '4. Modifier & Add-On Upsell Trees: Engineer smart upsells (size upgrades, extra protein, side appetizers, drinks & combos) to lift average order value (AOV).',
      '5. Kitchen Bill & POS/KDS Language Design: Map customer-facing FR/EN titles to ultra-fast, short kitchen ticket aliases & UPPERCASE allergen alerts so your kitchen executes peak rush orders faster with fewer errors/refunds.'
    ],
    item7CtrlTier: 'Select 5-Layer Delivery Tier',
    item7OptCore: 'Tier 1 · 5-Layer Setup ($350)',
    item7OptFull: 'Tier 2 · Full + Photo Shoot & QR ($650)',
    item8Title: '5. On-Site Commercial Photography Session',
    item8Subtitle: 'Food / Nail Art / Interior · Color-graded for Website, Maps, Uber Eats & Social',
    item8TabBts: '📸 Studio Lighting & BTS',
    item8TabFood: '🥢 Final Commercial Shots',
    item8Bullets: [
      'Mini Shoot Add-On ($250): On-site shoot & retouching of 8–10 signature dishes or nail sets to immediately eliminate missing menu photos.',
      'Full Commercial Shoot ($350): Comprehensive 15–20 retouched editorial shots (dishes, drinks, interior, storefront) with consistent studio lighting.',
      'Note: Food ingredients or service models provided by client; delivered in high resolution ready for web, print, and delivery apps.'
    ],
    item8CtrlTier: 'Select Photography Tier',
    item8OptMini: 'Mini Shoot 8–10 photos ($250)',
    item8OptFull: 'Full Shoot 15–20 photos ($350)',
    item9Title: '9. Post-Launch Care & Growth (Optional — Zero Lock-In)',
    item9Subtitle: 'AI-assisted workflows + Founder creative QA · Available anytime after launch',
    item9Bullets: [
      'Tier 1 · Care & Maps ($180/mo): Site upkeep, price/menu updates (2x/mo), FR/EN Google Review reply drafts + negative review alerts, 2 Maps posts & 1-page GA4 report.',
      'Tier 2 · Seasonal Campaign Pack ($300/campaign — No monthly fee): Holiday/launch sprint (Lunar New Year, Valentine, Summer, Christmas) with Web/Maps/App banners + 4–6 FR/EN posts + 1x 20s clip + CMYK print Poster/Standee file.',
      'Tier 3 · Monthly Growth + On-Site Shoot ($750/mo): Everything in Care + 1 monthly on-site photo/video session + 8 FR/EN posts & 2 Reels + delivery promo tuning + ROI report.'
    ],
    item9CtrlTier: 'Select Optional Care Tier',
    item9OptCare: 'Care & Maps ($180/mo)',
    item9OptSeasonal: 'Seasonal Pack ($300/run)',
    item9OptGrowth: 'Growth + Shoot ($750/mo)',
    coreGuaranteeNote: 'TYM Core Guarantee: Even at our most affordable Starter tier, every website includes Mobile-First 390px UX, FR/EN bilingual compliance, clean SEO, GA4 & Québec Law 25.',
    defaultPresetsHeading: 'Quick budget presets (1-click estimate — customize any item freely below):',
    presetTier1Label: '🟢 Tier 1 · Starter (Core Website FR/EN + Law 25)',
    presetTier1Tag: '$900 CAD',
    presetTier2Label: '🟠 Tier 2 · Growth ★ (Web Pro $2,250 + 5-Layer Delivery $650)',
    presetTier2Tag: '$2,900 CAD',
    presetTier3Label: '⚫ Tier 3 · Flagship 360° (Growth + 55" TV & TYM Screen +$450)',
    presetTier3Tag: '$3,350 CAD',
    row1aTitle: '1A. Static Menu Design (Letter/A4 Print or TV)',
    row1bTitle: '1B. Animated Digital Menu 4K (Per-Dish Animation)',
    row3Title: '6. Basic Promotional Video Clip (20s / clip)',
    row4Title: '7. Influencer / UGC Tasting Review Video (30–35s / clip)',
    row5Title: '8. Storefront Window Decal Installation (Min. 2 panels)',
    row6Title: '3. Multilingual Conversion Website (FR/EN + Law 25)',
    row6UnitLabel: '$900 / $2,250 / $2,850',
    row7Title: '4. 5-Layer Delivery Apps Optimization (Uber Eats · DoorDash · POS/KDS)',
    row7UnitLabel: '$350 (Setup) / $650 (Full + Photo & QR)',
    row8Title: '5. On-Site Commercial Photography Session',
    row8UnitLabel: '$250 (Mini) / $350 (Full)',
    row9Title: '9. Post-Launch Care & Growth (Optional)',
    row9UnitLabel: '$180/mo · $300/run · $750/mo',
    summaryCaption: 'Quotation Summary & Live Budget Estimator',
    colService: 'Service Item',
    colUnitPrice: 'Standard Rate',
    colQty: 'Selected Qty',
    colSubtotal: 'Subtotal',
    totalSelectedLabel: 'ESTIMATED TOTAL (SELECTED ITEMS)',
    depositLabel: `Deposit upon order confirmation (${DEFAULT_DEPOSIT_PERCENT}%)`,
    balanceLabel: `Balance upon completion & handover (${DEFAULT_BALANCE_PERCENT}%)`,
    termsTitle: 'Terms & General Notes',
    termValidity: 'Quote Validity: Valid for 30 days from the issue date.',
    termPayment: `Payment Terms: ${DEFAULT_DEPOSIT_PERCENT}% deposit upon confirmation, ${DEFAULT_BALANCE_PERCENT}% balance upon completion/handover.`,
    termExclusions: 'Hardware & Printing Exclusions: Prices exclude physical printing costs (paper menus, vinyl decals) and exclude TV & TV mount hardware costs.',
    termRevisions: 'Design Revisions: Includes up to 02 complimentary revision rounds (based on text, pricing, and style approved before production). Feedback should be consolidated into 01 list per round after Demo 1 & Demo 2; round 3+ or full post-approval content/concept changes incur $35–$50/round (or scoped quote).',
    termDelivery: `Proofs & Final Handover: Drafts sent for review include a PREVIEW watermark. Clean high-resolution final files (4K / print-ready) are delivered upon final sign-off and receipt of the remaining ${DEFAULT_BALANCE_PERCENT}% balance.`,
    termDepositPolicy: `Milestone Sign-Off & Deposit: The ${DEFAULT_DEPOSIT_PERCENT}% deposit is non-refundable once production or the initial draft begins. Proofs left without feedback after 07 business days are deemed approved for that stage.`,
    btnPrintPdf: 'Export / Print PDF Quote',
    btnSendSms: 'Confirm Quote via SMS',
    btnSendEmail: 'Confirm via Email',
    btnCopyLink: '🔗 Copy Quote Link',
    copiedLinkMsg: '✓ Quote link copied!',
    generatorTitle: 'Create Short Private Client Quote Link',
    generatorDesc: 'Enter client details below. Data is saved privately in cloud storage and returns a short ~39-character personalized quote URL.',
    fieldClientName: 'Client Name (e.g. Ms. Lan / Mr. Minh)',
    fieldBusiness: 'Business / Restaurant Name (Optional)',
    fieldAddress: 'Business Address',
    fieldPhone: 'Phone Number',
    fieldQuoteNum: 'Quote Number',
    btnApplyAndCopy: 'Save & Copy Short Client Link',
    savingShortLinkBtn: 'Creating short link...',
    saveSelectionsBtn: '💾 Save Selections to Link',
    savedSelectionsMsg: '✓ Saved to link!',
    loadingRemoteQuote: 'Loading private quotation...',
    quoteNotFoundMsg: 'This quotation link was not found or has been removed.',
    storageUnavailableErr: 'Server storage is not connected on this deployment yet. Connect Vercel Blob Storage and retry.',
    saveFailedErr: 'Unable to save quote to server. Please retry.',
    presetsHeading: 'Recommended packages for your setup (1-click preview):',
    presetResetBtn: 'Reset to 0',
    expandOtherServicesBtn: '+ View other services (TV Install, Influencer Video, Window Decal, Website)',
    collapseOtherServicesBtn: 'Show focused items only ↑',
    fieldFocusNote: 'Client scope highlight note (optional)',
    adminTvContentFocus: 'Focus on TV Content only (Menu & 16:9 Clips; hide TV Install / TikTok / Decal)',
    yesSelected: 'Selected (1 pkg)',
    notSelected: 'Not selected',
    unitStaticPage: '/ static page',
    unitAnimatedScreen: '/ 4K screen',
    unitTvCombo55: '/ 55" TV Combo',
    unitTvUpgrade65: '/ 65" TV upgrade',
    unitExtraClip: '/ extra 20s clip',
    unitTurnkeySite: '/ turnkey site',
    unitBasicClip: '/ clip (20s)',
    unitInfluencerClip: '/ clip (30–35s)',
    unitDecalPanel: '/ glass panel (min. 2)',
    rateStaticMenu: '$200.00 / page',
    rateAnimatedMenu: '$350.00 / screen',
    row2TitlePrefix: '2. Combo Package: Storefront TV',
    row2TitleSuffix: '& 3-Clip Loop (1 min)',
    rateTvCombo: '$450.00 / pkg (65" TV: +$150 | Extra clip: +$100)',
    qtyCombo55: '1x 55" TV Combo',
    qtyCombo65: '1x 65" TV Combo (+$150)',
    extraClipUnit: 'extra clip',
    rateBasicClip: '$100.00 / clip',
    rateClipSuffix: '/ clip',
    rateDecal: '$100.00 / glass panel',
    unitPageWord: 'pages',
    unitScreenWord: 'screens',
    unitClipWord: 'clip(s)',
    unitDecalWord: 'glass panel(s)',
    decalDesignWord: 'design layout(s)',
    confirmHeader: 'TYM Production - Quotation Confirmation',
    confirmClientLabel: 'Client',
    confirmTotalLabel: 'Estimated Total',
    confirmDepositWord: 'Deposit',
    confirmSubjectPrefix: 'Quotation Confirmation'
  },
  fr: {
    badge: 'TYM PRODUCTION • DEVIS VISUEL INTERACTIF',
    brandSubtitle: 'Services professionnels de design et production visuelle',
    quoteTitle: 'DEVIS DE SERVICES',
    dateLabel: 'Date :',
    quoteNumLabel: 'N° Devis :',
    recipientHeader: 'PRÉPARÉ POUR :',
    addressLabel: 'Adresse :',
    phoneLabel: 'Téléphone :',
    introText:
      'TYM Production a le plaisir de vous présenter ce devis interactif accompagné d’exemples réels. Visionnez nos démos vidéo ci-dessous et ajustez les quantités pour estimer votre budget :',
    standardClientName: 'Grille Tarifaire Standard',
    standardRecipientTag: 'CONCEPTION & PRODUCTION VISUELLE',
    btnCopyEstimate: '🔗 Copier cette Estimation',
    adminBadge: '🔑 CONSOLE ADMIN TYM',
    adminUnlockBtn: '🔑 Déverrouiller Admin',
    adminLockBtn: '🔒 Verrouiller',
    adminPinTitle: 'Accès Administrateur TYM Production',
    adminPinDesc: 'Entrez votre code secret pour créer des liens de devis privés par client.',
    adminPinPlaceholder: 'Code secret',
    adminPinWrong: 'Code incorrect. Veuillez réessayer.',
    adminUnlockSubmit: 'Déverrouiller',
    adminSavedTitle: 'Liens privés enregistrés sur cet appareil :',
    adminIncludeSelections: 'Pré-remplir avec les quantités actuelles (décoché = départ à 0)',
    adminResetStandard: 'Grille Standard',
    createNewClientBtn: '+ Créer un Lien Privé Client',
    scrollToPortfolioBtn: 'Voir le Portfolio complet ci-dessous ↓',
    expandMediaBtn: '⤢ Plein écran',
    expandAudioVideoBtn: '⤢ Plein écran (avec son)',
    closeModalBtn: 'Fermer',
    item1Title: '1. Conception & Synchronisation de Menu',
    item1Subtitle: 'Menu Statique (Impression / TV) & Menu Dynamique 4K (Animation par plat)',
    item1TabAnimated: '▶ Voir Menu Animé (350 $)',
    item1TabStatic: '🖼 Voir Menu Statique (200 $)',
    item1Bullets: [
      'Mise en page structurée des plats et tarifs selon l’identité visuelle et le gabarit existant du restaurant.',
      'Menu statique (200,00 $ / face) : Pour 1 écran (16:9) ou 1 page format Lettre / A4 ; fichier haute résolution prêt pour impression ou TV.',
      'Menu animé (350,00 $ / écran) : Tableau de menu TV complet (liste de plats, prix et encart promotionnel) avec animation individuelle pour chaque plat.',
      'Note : Textes (noms, prix) fournis par le client ; inclut jusqu’à 02 révisions ; frais d’impression/plastification non inclus.'
    ],
    item1CtrlStatic: 'Faces de Menu Statique (200 $/face)',
    item1CtrlAnimated: 'Écrans de Menu Animé (350 $/écran)',
    item2Title: '2. Forfait Combo : Installation TV & Production Vidéo',
    item2Subtitle: 'Affichage Numérique Vitrine (Installation TV offerte uniquement en forfait Combo)',
    item2TabRealTV: '▶ TV 55" installée en vitrine',
    item2TabSampleClip: '▶ Exemple de Clip 20s',
    item2Bullets: [
      'Offert exclusivement en forfait Combo complet (aucune installation de TV seule).',
      'Installation d’un téléviseur 55 pouces en vitrine, passage des câbles et configuration de la lecture en boucle (auto-loop).',
      'Option TV 65 pouces : Pour l’installation d’un téléviseur 65 pouces, un supplément de pose de +150,00 $ s’applique (600,00 $ au total pour le Combo TV 65").',
      'Production d’une boucle vidéo promotionnelle d’une minute (jusqu’à 3 clips individuels de 20 secondes chacun).',
      'Contenu par clip de 20s : Met en valeur 01 plat/boisson ou 01 promotion avec animation simple (n’inclut pas une grille complète de menu comme l’article 1).',
      'Option supplémentaire (Extra clip) : 100,00 $ / clip (20 secondes/clip, sans limite).',
      'Note : N’inclut pas l’achat du téléviseur, du support mural/plafond ni l’installation d’une nouvelle prise électrique.'
    ],
    item2CtrlCombo: 'Forfait Combo Pose TV + 3 Clips',
    item2Opt55: 'TV 55" (450 $)',
    item2Opt65: 'TV 65" (+150 $ = 600 $)',
    item2CtrlExtra: 'Clips supplémentaires 20s (100 $/clip)',
    item3Title: '6. Création de Clip Vidéo de Base',
    item3Subtitle: 'Clip promotionnel de 20 secondes pour TV ou Réseaux Sociaux (Reels / TikTok)',
    item3Bullets: [
      'Production d’un clip court (20 secondes) mettant en vedette 01 plat/produit ou 01 promotion (concept, animation de base sur 1 sujet, titrage et musique).',
      'Réalisé à partir des photos/vidéos du restaurant ou d’images culinaires optimisées haute définition.',
      'Livré en 01 format au choix : Horizontal (16:9) pour TV ou Vertical (9:16) pour Instagram Reels, TikTok, Facebook.',
      'Note : Inclut jusqu’à 02 révisions de détails.'
    ],
    item3CtrlClips: 'Nombre de Clips de Base 20s (100 $/clip)',
    item4Title: '7. Vidéo Publicitaire UGC / Influenceur Dégustation',
    item4Subtitle: 'Clip Reels / TikTok avec dégustation & réaction authentique face caméra (30–35 s / clip)',
    item4Bullets: [
      'Scénario et tournage style UGC / Influenceur : accroche visuelle dès les premières secondes, ouverture du plat, gros plans gourmands et réaction authentique à la dégustation.',
      'Montage dynamique optimisé pour Reels / TikTok avec barre de progression en zone sécurisée (accroche, texture, bouchée ASMR, note 10/10) pour maximiser la rétention.',
      'Habillage graphique animé : titres d’accroche et prix, étiquettes flottantes des ingrédients, sous-titres bilingues FR/EN synchronisés, effets visuels, bruitages ASMR et musique rythmée.',
      'Bandeau final complet du commerce (nom, tarif du plat, adresse, téléphone, heures d’ouverture). Format vertical 9:16 Full HD, durée standard 30–35 secondes/clip (jusqu’à 02 révisions incluses ; l’aperçu montre une démo de 20s).'
    ],
    item4CtrlClips: 'Nombre de Vidéos UGC / Influenceur 30–35s (200 $/clip)',
    item5Title: '8. Pose de Décalque sur Vitrine',
    item5Subtitle: 'Prise de mesures, nettoyage et pose sur vitrine (Minimum 02 panneaux)',
    item5Bullets: [
      'Prise de mesures sur place, nettoyage des vitres et pose professionnelle de décalque en façade.',
      'Minimum requis : Pose à partir de 02 panneaux vitrés (forfait minimum de pose de 200,00 $).',
      'Note : Le tarif de 100,00 $/vitre couvre uniquement la main-d’œuvre de pose ; frais d’impression du vinyle non inclus.',
      'Frais de création graphique (si aucun fichier prêt à imprimer) : Tarif équivalent au design statique de l’article 1 (200,00 $ / maquette).'
    ],
    item5CtrlPanels: 'Vitres à poser (100 $/vitre, min 2)',
    item5CtrlDesign: 'Nouvelles maquettes de décalque (200 $/maquette)',
    item6Title: '3. Site Web de Conversion Multilingue — 3 Niveaux Flexibles',
    item6Subtitle: 'Essentiels garantis à chaque niveau : Mobile 390px, FR/EN, SEO propre, GA4 & Loi 25 (Réf. : patisseriedzung.ca)',
    item6TabHome: '🌐 Accueil en direct',
    item6TabMenu: '🍽️ Menu 41 plats & Filtres',
    item6LiveLabel: '🌐 Voir le site réel : patisseriedzung.ca ↗',
    item6Bullets: [
      'Niveau 1 · Starter (900 $ — Essentiel complet) : Site 1 page Mobile-First 390px, bilingue FR/EN conforme OQLF, menu/tarifs clairs, boutons Appel/Itinéraire/Commande en 1 clic, SEO technique propre (H1, Schema, Sitemap sain), GA4 (Consent Mode v2) & bannière Loi 25 Québec.',
      'Niveau 2 · Pro / Croissance (2 250 $ — Le plus populaire) : Tout Starter + Direction de Marque 360°, Menu interactif 40+ plats avec filtres allergènes, nettoyage d’ancien site/sitemap, intégration Reels, connexion PikaPoint/OpenTable/Réservation, Microsoft Clarity + 5 liens UTM & Quick-Fix Google Maps/IG.',
      'Niveau 3 · Flagship (2 850 $ — Complet / Multi-succursales) : Tout Pro + architecture 5 vues (3–4 langues FR/EN/VI/ZH), page Traiteur 3 étapes / Carrières / QR emballage, support multi-adresses & tests A/B.',
      'Mise en ligne gérée : Déployé sur votre domaine .ca/.com (hébergement statique standard gratuit) avec 02 séries de révisions. TYM Production gère le code source (hors renouvellement domaine ~15–25 $/an et passerelle POS/paiement).'
    ],
    item6CtrlPackage: 'Choisir le niveau Site Web selon votre budget',
    item6OptStarter: 'Starter (900 $)',
    item6OptPro: 'Pro (2 250 $)',
    item6OptFlagship: 'Flagship (2 850 $)',
    item7Title: '4. Optimisation Livraison 5 Couches (Uber Eats · DoorDash · Direct)',
    item7Subtitle: 'Revenus Front-End, Upsell Add-on & Langage des Billets Cuisine (POS/KDS)',
    item7TabMenu: '🍽️ Menu & Upsell Add-on',
    item7TabHero: '🍜 Photos Plats & Bannière',
    item7Bullets: [
      '1. Finir la commande à l’aveugle (Photos & Hero) : Photos de plats uniformisées et bannière Hero recadrée sur Uber Eats, DoorDash & commande directe.',
      '2. Rédaction FR/EN naturelle (Montréal) : Correction des erreurs de traduction, ingrédients et allergènes clairs pour rassurer les clients locaux.',
      '3. Structure tarifaire protégeant vos marges : Équilibrage prix sur place vs applis pour éviter les pertes liées aux commissions de 25–30 %.',
      '4. Arbre d’Upsell & Add-ons par plat : Options intelligentes (format, extra viande, entrées, boissons & combos) pour augmenter le panier moyen (AOV).',
      '5. Langage des Billets Cuisine (POS/KDS) : Séparation entre le nom séduisant FR/EN client et l’alias court/lisible imprimé en cuisine + alertes allergènes EN MAJUSCULES pour accélérer le service et réduire les erreurs/remboursements.'
    ],
    item7CtrlTier: 'Choisir le niveau Livraison 5 Couches',
    item7OptCore: 'Niveau 1 · Config 5 Couches (350 $)',
    item7OptFull: 'Niveau 2 · Complet + Photos & QR (650 $)',
    item8Title: '5. Séance Photo Commerciale Sur Place',
    item8Subtitle: 'Plats / Ongles / Ambiance · Retouche homogène pour Web, Maps, Uber Eats & Réseaux',
    item8TabBts: '📸 Éclairage Studio & Coulisses',
    item8TabFood: '🥢 Photos Finales Commerciales',
    item8Bullets: [
      'Mini Shoot (250 $) : Prise de vue sur place et retouche de 8–10 plats ou poses phares pour combler immédiatement les visuels manquants.',
      'Full Shoot Commercial (350 $) : 15–20 photos éditoriales retouchées (plats, boissons, salle, façade) avec éclairage studio uniforme.',
      'Note : Ingrédients ou modèles fournis par le commerce ; remise en haute résolution prête pour web, impression et applis.'
    ],
    item8CtrlTier: 'Choisir le forfait Photo',
    item8OptMini: 'Mini Shoot 8–10 photos (250 $)',
    item8OptFull: 'Full Shoot 15–20 photos (350 $)',
    item9Title: '9. Suivi Après-Lancement & Croissance (Optionnel — Sans Engagement)',
    item9Subtitle: 'Assisté par IA + Validation créative directe · Flexible selon votre saison',
    item9Bullets: [
      'Niveau 1 · Care & Maps (180 $/mois) : Maintien du site, mises à jour prix/menu (2x/mois), réponses aux avis Google FR/EN + alertes avis négatifs, 2 publications Maps & rapport GA4.',
      'Niveau 2 · Pack Saisonnier (300 $/campagne — Sans abonnement) : Campagne clé en main (Fêtes, Saint-Valentin, Été) : bannières Web/Maps/App + 4–6 posts FR/EN + 1 clip 20s + fichier CMYK Affiche/Chevalet.',
      'Niveau 3 · Croissance + Tournage Sur Place (750 $/mois) : Tout Care + 1 séance photo/vidéo mensuelle sur place + 8 posts & 2 Reels FR/EN + promos applis + rapport ROI.'
    ],
    item9CtrlTier: 'Choisir le suivi optionnel',
    item9OptCare: 'Care & Maps (180 $/mois)',
    item9OptSeasonal: 'Pack Saisonnier (300 $/camp.)',
    item9OptGrowth: 'Croissance + Shoot (750 $/mois)',
    coreGuaranteeNote: 'Garantie Essentielle TYM : Même au niveau Starter, chaque site inclut Mobile 390px, bilinguisme FR/EN OQLF, SEO technique propre, GA4 et conformité Loi 25 Québec.',
    defaultPresetsHeading: 'Sélection rapide par budget (1 clic — personnalisable librement ci-dessous) :',
    presetTier1Label: '🟢 Forfait 1 · Starter (Site Web Cœur FR/EN + Loi 25)',
    presetTier1Tag: '900 $ CAD',
    presetTier2Label: '🟠 Forfait 2 · Croissance ★ (Web Pro 2 250 $ + Livraison 5 Couches 650 $)',
    presetTier2Tag: '2 900 $ CAD',
    presetTier3Label: '⚫ Forfait 3 · Flagship 360° (Forfait 2 + TV 55" & TYM Screen +450 $)',
    presetTier3Tag: '3 350 $ CAD',
    row1aTitle: '1A. Conception Menu Statique (Impression Lettre/A4 ou TV)',
    row1bTitle: '1B. Conception Menu Animé 4K (Animation par plat)',
    row3Title: '6. Création de Clip Vidéo de Base (20s / clip)',
    row4Title: '7. Vidéo Publicitaire UGC / Influenceur (30–35s / clip)',
    row5Title: '8. Pose de Décalque sur Vitrine (Min. 2 vitres)',
    row6Title: '3. Site Web de Conversion Multilingue (FR/EN + Loi 25)',
    row6UnitLabel: '900 $ / 2 250 $ / 2 850 $',
    row7Title: '4. Optimisation Livraison 5 Couches (Uber Eats · DoorDash · POS/KDS)',
    row7UnitLabel: '350 $ (Config) / 650 $ (Complet + Photos & QR)',
    row8Title: '5. Séance Photo Commerciale Sur Place',
    row8UnitLabel: '250 $ (Mini) / 350 $ (Full)',
    row9Title: '9. Suivi Après-Lancement & Croissance (Optionnel)',
    row9UnitLabel: '180 $/mois · 300 $/camp. · 750 $/mois',
    summaryCaption: 'Récapitulatif du Devis & Calculateur de Budget',
    colService: 'Service',
    colUnitPrice: 'Tarif Unitaire',
    colQty: 'Quantité Choisie',
    colSubtotal: 'Sous-total',
    totalSelectedLabel: 'TOTAL ESTIMÉ (SELON SÉLECTION)',
    depositLabel: `Acompte à la confirmation (${DEFAULT_DEPOSIT_PERCENT} %)`,
    balanceLabel: `Solde à la livraison / réception (${DEFAULT_BALANCE_PERCENT} %)`,
    termsTitle: 'Conditions & Notes Générales',
    termValidity: 'Validité du devis : Valable 30 jours à compter de la date d’émission.',
    termPayment: `Modalités de paiement : Acompte de ${DEFAULT_DEPOSIT_PERCENT} % à la confirmation, solde de ${DEFAULT_BALANCE_PERCENT} % à la livraison.`,
    termExclusions: 'Exclusions : Les tarifs n’incluent pas les frais d’impression (menus, vinyles) ni l’achat du téléviseur et de son support.',
    termRevisions: 'Révisions du design : Inclut jusqu’à 02 séries de révisions gratuites (sur les textes, tarifs et style validés avant production). Merci de regrouper vos retours en 01 liste par série après la Démo 1 et la Démo 2 ; dès la 3e série ou en cas de refonte après validation, un supplément de 35 $–50 $/série (ou sur devis) s’applique.',
    termDelivery: `Maquettes & Livraison : Les maquettes envoyées pour validation portent un filigrane PREVIEW. Les fichiers finaux haute résolution (4K / prêts à imprimer, sans filigrane) sont remis dès l’accord final et le paiement du solde de ${DEFAULT_BALANCE_PERCENT} %.`,
    termDepositPolicy: `Validation & Acompte : L’acompte de ${DEFAULT_DEPOSIT_PERCENT} % est non remboursable dès le début de la création. Toute maquette restée sans réponse pendant 07 jours ouvrables est réputée validée pour l’étape concernée.`,
    btnPrintPdf: 'Exporter / Imprimer en PDF',
    btnSendSms: 'Confirmer par SMS',
    btnSendEmail: 'Confirmer par Email',
    btnCopyLink: '🔗 Copier le Lien du Devis',
    copiedLinkMsg: '✓ Lien copié !',
    generatorTitle: 'Créer un Lien Court de Devis Client',
    generatorDesc: 'Saisissez les coordonnées du client pour enregistrer ce devis de façon privée et générer un lien court (~39 caractères).',
    fieldClientName: 'Nom du client (ex: Mme Lan)',
    fieldBusiness: 'Nom du commerce / restaurant (Optionnel)',
    fieldAddress: 'Adresse du commerce',
    fieldPhone: 'Numéro de téléphone',
    fieldQuoteNum: 'Numéro de devis',
    btnApplyAndCopy: 'Enregistrer & Copier le Lien Court',
    savingShortLinkBtn: 'Création du lien court...',
    saveSelectionsBtn: '💾 Enregistrer sur ce lien',
    savedSelectionsMsg: '✓ Lien mis à jour !',
    loadingRemoteQuote: 'Chargement du devis privé...',
    quoteNotFoundMsg: 'Ce lien de devis est introuvable ou a expiré.',
    storageUnavailableErr: 'Le stockage cloud n’est pas encore connecté sur ce déploiement.',
    saveFailedErr: 'Impossible d’enregistrer le devis. Veuillez réessayer.',
    presetsHeading: 'Forfaits suggérés selon votre besoin :',
    presetResetBtn: 'Réinitialiser à 0',
    expandOtherServicesBtn: '+ Voir les autres services (Pose TV, Vidéo Influenceur, Décalque, Site Web)',
    collapseOtherServicesBtn: 'Revenir à l’essentiel ↑',
    fieldFocusNote: 'Note de besoin client (optionnel)',
    adminTvContentFocus: 'Centré Contenu TV uniquement (Menu & Clips 16:9)',
    yesSelected: 'Inclus (1 forfait)',
    notSelected: 'Non sélectionné',
    unitStaticPage: '/ face statique',
    unitAnimatedScreen: '/ écran 4K',
    unitTvCombo55: '/ Combo TV 55"',
    unitTvUpgrade65: '/ option TV 65"',
    unitExtraClip: '/ clip supp. 20s',
    unitTurnkeySite: '/ site clé en main',
    unitBasicClip: '/ clip (20s)',
    unitInfluencerClip: '/ clip (30–35 s)',
    unitDecalPanel: '/ vitre (min. 2)',
    rateStaticMenu: '200,00 $ / face',
    rateAnimatedMenu: '350,00 $ / écran',
    row2TitlePrefix: '2. Forfait Combo : Pose TV',
    row2TitleSuffix: '& Boucle 3 Clips (1 min)',
    rateTvCombo: '450,00 $ / forfait (TV 65" : +150 $ | Clip supp. : +100 $)',
    qtyCombo55: '1 forfait Combo TV 55"',
    qtyCombo65: '1 forfait Combo TV 65" (+150 $)',
    extraClipUnit: 'clip supp.',
    rateBasicClip: '100,00 $ / clip',
    rateClipSuffix: '/ clip',
    rateDecal: '100,00 $ / vitre',
    unitPageWord: 'face(s)',
    unitScreenWord: 'écran(s)',
    unitClipWord: 'clip(s)',
    unitDecalWord: 'vitre(s)',
    decalDesignWord: 'maquette(s)',
    confirmHeader: 'TYM Production - Confirmation de Devis',
    confirmClientLabel: 'Client',
    confirmTotalLabel: 'Total estimé',
    confirmDepositWord: 'Acompte',
    confirmSubjectPrefix: 'Confirmation de Devis'
  }
};

export default function InteractiveQuoteSection({
  isDedicatedClientMode = false,
  isExpanded = true,
  onToggleExpand,
  remoteQuoteState,
  onScrollToPortfolio
}: {
  isDedicatedClientMode?: boolean;
  isExpanded?: boolean;
  onToggleExpand?: (open: boolean) => void;
  remoteQuoteState?: RemoteQuoteState;
  onScrollToPortfolio?: () => void;
}) {
  const { language } = useLanguage();
  const c = copyText[language] || copyText.vi;

  const toClientProfile = (p: TokenClientProfile): ClientProfile => ({
    id: 'client',
    quoteNumber: p.quoteNumber,
    date: p.date,
    clientName: p.clientName,
    businessName: p.businessName || '',
    address: p.address || '',
    phone: p.phone || '',
    depositPercent: DEFAULT_DEPOSIT_PERCENT,
    validityDays: 30
  });

  const toQuoteSelections = (s?: TokenSelections): QuoteSelections => {
    const resolvedWebTier: WebsiteTier =
      s?.websiteTier === 'starter' ||
      s?.websiteTier === 'pro' ||
      s?.websiteTier === 'flagship' ||
      s?.websiteTier === 'none'
        ? s.websiteTier
        : s?.websiteSelected
          ? 'starter'
          : 'none';
    return {
      ...ZERO_SELECTIONS,
      staticMenuPages: Number(s?.staticMenuPages ?? 0),
      animatedMenuScreens: Number(s?.animatedMenuScreens ?? 0),
      decalPanels: Number(s?.decalPanels ?? 0),
      decalDesignCount: Number(s?.decalDesignCount ?? 0),
      tvComboSelected: Boolean(s?.tvComboSelected),
      tvSize: s?.tvSize === '65' ? '65' : '55',
      tvExtraClips: Number(s?.tvExtraClips ?? 0),
      basicClips: Number(s?.basicClips ?? 0),
      influencerClips: Number(s?.influencerClips ?? 0),
      websiteSelected: resolvedWebTier !== 'none',
      websiteTier: resolvedWebTier,
      deliveryTier:
        s?.deliveryTier === 'core' || s?.deliveryTier === 'full' ? s.deliveryTier : 'none',
      photoTier: s?.photoTier === 'mini' || s?.photoTier === 'full' ? s.photoTier : 'none',
      careTier:
        s?.careTier === 'care' || s?.careTier === 'seasonal' || s?.careTier === 'growth'
          ? s.careTier
          : 'none'
    };
  };

  // Determine initial quote strictly from signed ?q= token, short ID, or public Standard Rate Card (ZERO client PII in bundle)
  const buildStandardProfile = (langCode: string = language): ClientProfile => {
    const stdTitle =
      langCode === 'en'
        ? 'Standard Service Rate Card'
        : langCode === 'fr'
          ? 'Grille Tarifaire Standard'
          : 'Bảng Giá Chuẩn Tham Khảo';
    return {
      id: 'standard',
      quoteNumber: 'TYM-2026-STD',
      date: new Intl.DateTimeFormat('en-GB').format(new Date()),
      clientName: stdTitle,
      businessName: '',
      address: 'Montréal & Rive-Sud, QC, Canada',
      phone: '',
      depositPercent: DEFAULT_DEPOSIT_PERCENT,
      validityDays: 30
    };
  };

  const getInitialClientFromUrl = (): {
    profile: ClientProfile;
    selections: QuoteSelections;
    activeToken: string | null;
    hasAdminParam: boolean;
    focusNote: string;
    visibleItems: QuoteServiceKey[] | null;
    presets: QuotePresetOption[];
  } => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const token = params.get('q')?.trim() ?? null;
      const hasAdminParam = params.get('admin') === '1';

      if (token) {
        const decoded = decodeQuoteToken(token);
        if (decoded) {
          return {
            activeToken: token,
            hasAdminParam,
            profile: toClientProfile(decoded.profile),
            selections: toQuoteSelections(decoded.selections),
            focusNote: '',
            visibleItems: null,
            presets: []
          };
        }
        if (remoteQuoteState?.status === 'ready' && remoteQuoteState.data) {
          return {
            activeToken: remoteQuoteState.shortId || token,
            hasAdminParam,
            profile: toClientProfile(remoteQuoteState.data.profile),
            selections: toQuoteSelections(remoteQuoteState.data.selections),
            focusNote: remoteQuoteState.data.focusNote || '',
            visibleItems: remoteQuoteState.data.visibleItems || null,
            presets: remoteQuoteState.data.presets || []
          };
        }
      }

      // Allow anonymous numeric estimate links only (?smenu=...&web=pro&deliv=full...), keeping zero client identity
      const rawWeb = params.get('web');
      const webTierParam: WebsiteTier =
        rawWeb === 'starter' || rawWeb === 'pro' || rawWeb === 'flagship'
          ? rawWeb
          : rawWeb === '1'
            ? 'starter'
            : 'none';
      const rawDeliv = params.get('deliv');
      const delivTierParam: DeliveryTier =
        rawDeliv === 'core' || rawDeliv === 'full' ? rawDeliv : 'none';
      const rawPhoto = params.get('photo');
      const photoTierParam: PhotoTier =
        rawPhoto === 'mini' || rawPhoto === 'full' ? rawPhoto : 'none';
      const rawCare = params.get('care');
      const careTierParam: CareTier =
        rawCare === 'care' || rawCare === 'seasonal' || rawCare === 'growth' ? rawCare : 'none';

      return {
        activeToken: null,
        hasAdminParam,
        profile: buildStandardProfile(),
        focusNote: '',
        visibleItems: null,
        presets: [],
        selections: {
          staticMenuPages: Number(params.get('smenu') ?? 0),
          animatedMenuScreens: Number(params.get('amenu') ?? 0),
          decalPanels: Number(params.get('decal') ?? 0),
          decalDesignCount: Number(params.get('ddesign') ?? 0),
          tvComboSelected: params.get('tv') === '1',
          tvSize: params.get('tvsize') === '65' ? '65' : '55',
          tvExtraClips: Number(params.get('extra') ?? 0),
          basicClips: Number(params.get('clip') ?? 0),
          influencerClips: Number(params.get('uclip') ?? 0),
          websiteSelected: webTierParam !== 'none',
          websiteTier: webTierParam,
          deliveryTier: delivTierParam,
          photoTier: photoTierParam,
          careTier: careTierParam
        }
      };
    }

    return {
      activeToken: null,
      hasAdminParam: false,
      profile: buildStandardProfile(),
      selections: { ...ZERO_SELECTIONS },
      focusNote: '',
      visibleItems: null,
      presets: []
    };
  };

  const initialData = getInitialClientFromUrl();
  const [clientProfile, setClientProfile] = useState<ClientProfile>(initialData.profile);
  const [selections, setSelections] = useState<QuoteSelections>(initialData.selections);
  const [activeToken, setActiveToken] = useState<string | null>(initialData.activeToken);
  const [focusNote, setFocusNote] = useState<string>(initialData.focusNote);
  const [visibleItems, setVisibleItems] = useState<QuoteServiceKey[] | null>(
    initialData.visibleItems
  );
  const [presets, setPresets] = useState<QuotePresetOption[]>(initialData.presets);
  const [showAllServices, setShowAllServices] = useState(false);
  const hasAdminParam = initialData.hasAdminParam;

  const isItemVisible = (key: QuoteServiceKey) =>
    !visibleItems || visibleItems.length === 0 || showAllServices || visibleItems.includes(key);

  const applyStoredQuote = (id: string, payload: StoredQuotePayload) => {
    setActiveToken(id);
    setClientProfile(toClientProfile(payload.profile));
    setSelections(toQuoteSelections(payload.selections));
    setFocusNote(payload.focusNote || '');
    setVisibleItems(payload.visibleItems && payload.visibleItems.length > 0 ? payload.visibleItems : null);
    setPresets(payload.presets || []);
    setShowAllServices(false);
  };

  // Admin state: strictly locked unless unlocked in this browser session via valid passcode
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminPinError, setAdminPinError] = useState(false);
  const [isSavingQuote, setIsSavingQuote] = useState(false);
  const [saveQuoteError, setSaveQuoteError] = useState<string | null>(null);
  const [savedSelectionsMsgVisible, setSavedSelectionsMsgVisible] = useState(false);
  const [savedAdminQuotes, setSavedAdminQuotes] = useState<SavedAdminQuote[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }
    try {
      if (sessionStorage.getItem(ADMIN_SESSION_KEY) !== '1') {
        return [];
      }
      const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [includeCurrentSelections, setIncludeCurrentSelections] = useState(false);

  // Sync fetched short-link quote into local state once API response arrives
  useEffect(() => {
    if (remoteQuoteState?.status === 'ready' && remoteQuoteState.data && remoteQuoteState.shortId) {
      applyStoredQuote(remoteQuoteState.shortId, remoteQuoteState.data);
    }
  }, [remoteQuoteState]);

  // Keep standard card localized when switching VI / EN / FR on generic view
  useEffect(() => {
    setClientProfile((prev) => (prev.id === 'standard' ? buildStandardProfile(language) : prev));
  }, [language]);

  // Media preview tabs inside Card 1, Card 2 (TV Combo), Card 3 (Website), Card 4 (Delivery), Card 5 (Photo)
  const [item1MediaTab, setItem1MediaTab] = useState<'animated' | 'static'>('animated');
  const [tvMediaTab, setTvMediaTab] = useState<'realtv' | 'sampleclip'>('realtv');
  const [item6MediaTab, setItem6MediaTab] = useState<'home' | 'menu'>('home');
  const [deliveryMediaTab, setDeliveryMediaTab] = useState<'menu' | 'hero'>('menu');
  const [photoMediaTab, setPhotoMediaTab] = useState<'bts' | 'food'>('bts');

  // Copy link notification state
  const [copiedLink, setCopiedLink] = useState(false);

  // Native <dialog> refs & IDs (following light-dismiss-a-dialog guidance)
  const previewDialogRef = useRef<HTMLDialogElement>(null);
  const generatorDialogRef = useRef<HTMLDialogElement>(null);
  const pinDialogRef = useRef<HTMLDialogElement>(null);
  const previewDialogTitleId = useId();
  const generatorDialogTitleId = useId();
  const pinDialogTitleId = useId();
  const tableCaptionId = useId();

  const [previewMedia, setPreviewMedia] = useState<{
    title: string;
    type: 'video' | 'image';
    src: string;
  } | null>(null);

  // New client form state inside generator modal
  const [newClientForm, setNewClientForm] = useState({
    clientName: '',
    businessName: '',
    address: '',
    phone: '',
    quoteNumber: 'TYM-2611-002',
    focusNote: '',
    focusTvContentOnly: false
  });

  // Fallback for browsers without native dialog.closedBy support (e.g. Safari)
  useEffect(() => {
    const dialogs = [
      previewDialogRef.current,
      generatorDialogRef.current,
      pinDialogRef.current
    ].filter(Boolean) as HTMLDialogElement[];

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const handlers = dialogs.map((dialog) => {
        const handler = (event: MouseEvent) => {
          if (event.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          const isDialogContent =
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width;
          if (isDialogContent) return;
          dialog.close();
        };
        dialog.addEventListener('click', handler);
        return { dialog, handler };
      });

      return () => {
        handlers.forEach(({ dialog, handler }) => dialog.removeEventListener('click', handler));
      };
    }
  }, [isAdminUnlocked]);

  const handleResetToStandard = () => {
    setActiveToken(null);
    setClientProfile(buildStandardProfile());
    setSelections({ ...ZERO_SELECTIONS });
    setFocusNote('');
    setVisibleItems(null);
    setPresets([]);
    setShowAllServices(false);
  };

  const openMediaModal = (title: string, type: 'video' | 'image', src: string) => {
    setPreviewMedia({ title, type, src });
    previewDialogRef.current?.showModal();
  };

  const openPinModal = () => {
    setAdminPinInput('');
    setAdminPinError(false);
    pinDialogRef.current?.showModal();
  };

  const getSessionPasscode = () =>
    typeof window !== 'undefined' ? sessionStorage.getItem(ADMIN_PASS_SESSION_KEY) || '' : '';

  const openGeneratorModal = () => {
    setSaveQuoteError(null);
    if (!isAdminUnlocked || !getSessionPasscode()) {
      openPinModal();
      return;
    }
    generatorDialogRef.current?.showModal();
  };

  const handleUnlockAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyAdminPasscode(adminPinInput)) {
      setAdminPinError(true);
      return;
    }
    sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    sessionStorage.setItem(ADMIN_PASS_SESSION_KEY, adminPinInput.trim());
    setIsAdminUnlocked(true);
    setAdminPinError(false);
    setAdminPinInput('');
    try {
      const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
      setSavedAdminQuotes(raw ? JSON.parse(raw) : []);
    } catch {
      setSavedAdminQuotes([]);
    }
    pinDialogRef.current?.close();
  };

  const handleLockAdmin = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    sessionStorage.removeItem(ADMIN_PASS_SESSION_KEY);
    setIsAdminUnlocked(false);
    setSavedAdminQuotes([]);
    if (clientProfile.id === 'client' && !activeToken) {
      handleResetToStandard();
    }
  };

  const deleteSavedAdminQuote = async (id: string) => {
    const next = savedAdminQuotes.filter((q) => q.id !== id);
    setSavedAdminQuotes(next);
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
    const passcode = getSessionPasscode();
    if (passcode && isShortQuoteId(id)) {
      try {
        await fetch(`/api/quotes?id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { 'x-admin-passcode': passcode }
        });
      } catch {
        // local cleanup already completed
      }
    }
  };

  const loadSavedAdminQuote = async (saved: SavedAdminQuote) => {
    try {
      const urlObj = new URL(saved.url);
      const tok = urlObj.searchParams.get('q')?.trim();
      if (!tok) return;

      const decoded = decodeQuoteToken(tok);
      if (decoded) {
        applyStoredQuote(tok, {
          profile: decoded.profile,
          selections: decoded.selections
        });
        return;
      }

      if (isShortQuoteId(tok)) {
        const res = await fetch(`/api/quotes?id=${encodeURIComponent(tok)}`, {
          cache: 'no-store'
        });
        if (!res.ok) return;
        const json = (await res.json()) as { id?: string; quote?: StoredQuotePayload };
        if (json?.quote?.profile) {
          applyStoredQuote(json.id || tok, json.quote);
        }
      }
    } catch {
      // ignore malformed URL
    }
  };

  // Pricing calculations (ordered 1..5 to match quotation cards & summary table)
  const rates = quotesData.pricing;
  const staticMenuSubtotal = selections.staticMenuPages * rates.staticMenuPerPage;
  const animatedMenuSubtotal = selections.animatedMenuScreens * rates.animatedMenuPerScreen;
  const item1Subtotal = staticMenuSubtotal + animatedMenuSubtotal;

  const tvSizeExtra =
    selections.tvComboSelected && selections.tvSize === '65' ? rates.tv65InchExtra : 0;
  const tvBaseSubtotal = selections.tvComboSelected ? rates.tvComboPackage + tvSizeExtra : 0;
  const tvExtraSubtotal = selections.tvExtraClips * rates.tvExtraClip;
  const item2Subtotal = tvBaseSubtotal + tvExtraSubtotal;

  const item3Subtotal = selections.basicClips * rates.basicClip20s;
  const item4Subtotal = selections.influencerClips * rates.influencerClipPerVideo;

  const decalInstallSubtotal = selections.decalPanels * rates.decalPerPanel;
  const decalDesignSubtotal = selections.decalDesignCount * rates.decalDesignPerLayout;
  const item5Subtotal = decalInstallSubtotal + decalDesignSubtotal;
  const item6Subtotal =
    selections.websiteTier === 'flagship'
      ? rates.websiteFlagship
      : selections.websiteTier === 'pro'
        ? rates.websitePro
        : selections.websiteTier === 'starter'
          ? rates.websiteStarter
          : 0;
  const item7Subtotal =
    selections.deliveryTier === 'full'
      ? rates.deliveryFull
      : selections.deliveryTier === 'core'
        ? rates.deliveryCore
        : 0;
  const item8Subtotal =
    selections.photoTier === 'full'
      ? rates.photoFull
      : selections.photoTier === 'mini'
        ? rates.photoMini
        : 0;
  const item9Subtotal =
    selections.careTier === 'growth'
      ? rates.careGrowthMonthly
      : selections.careTier === 'seasonal'
        ? rates.careSeasonal
        : selections.careTier === 'care'
          ? rates.careMonthly
          : 0;

  const grandTotal =
    item1Subtotal +
    item2Subtotal +
    item3Subtotal +
    item4Subtotal +
    item5Subtotal +
    item6Subtotal +
    item7Subtotal +
    item8Subtotal +
    item9Subtotal;
  const depositAmount = Math.round(grandTotal * (clientProfile.depositPercent / 100) * 100) / 100;
  const balanceAmount = Math.round((grandTotal - depositAmount) * 100) / 100;

  // Handle Decal Panels stepper (0 or >= 2 panels due to 2-panel minimum rule)
  const adjustDecalPanels = (delta: number) => {
    setSelections((prev) => {
      const current = prev.decalPanels;
      let next = current + delta;
      if (delta > 0 && current === 0) next = 2; // Jump straight to minimum 2 panels
      if (delta < 0 && current === 2) next = 0; // Drop back to 0 if deselected below 2
      return { ...prev, decalPanels: Math.max(0, next) };
    });
  };

  // Build shareable URL (signed opaque ?q= token for clients, or numeric-only budget link for anonymous standard view)
  const buildShareableUrl = (tokenOverride?: string | null) => {
    const url = new URL(window.location.origin + window.location.pathname);
    const tok = tokenOverride !== undefined ? tokenOverride : activeToken;
    if (tok) {
      url.searchParams.set('q', tok);
      return url.toString();
    }
    url.searchParams.set('smenu', String(selections.staticMenuPages));
    url.searchParams.set('amenu', String(selections.animatedMenuScreens));
    url.searchParams.set('tv', selections.tvComboSelected ? '1' : '0');
    url.searchParams.set('tvsize', selections.tvSize === '65' ? '65' : '55');
    url.searchParams.set('extra', String(selections.tvExtraClips));
    url.searchParams.set('clip', String(selections.basicClips));
    url.searchParams.set('uclip', String(selections.influencerClips));
    url.searchParams.set('decal', String(selections.decalPanels));
    url.searchParams.set('ddesign', String(selections.decalDesignCount));
    if (selections.websiteTier !== 'none') {
      url.searchParams.set('web', selections.websiteTier);
    }
    if (selections.deliveryTier !== 'none') {
      url.searchParams.set('deliv', selections.deliveryTier);
    }
    if (selections.photoTier !== 'none') {
      url.searchParams.set('photo', selections.photoTier);
    }
    if (selections.careTier !== 'none') {
      url.searchParams.set('care', selections.careTier);
    }
    url.hash = encodeURIComponent('section-Pricing & Services');
    return url.toString();
  };

  const handleCopyQuoteLink = (tokenOverride?: string | null) => {
    const link = buildShareableUrl(tokenOverride);
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCreateNewClientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdminUnlocked || !newClientForm.clientName.trim() || isSavingQuote) return;
    const passcode = getSessionPasscode();
    if (!passcode) {
      generatorDialogRef.current?.close();
      openPinModal();
      return;
    }

    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
    const qnum = newClientForm.quoteNumber.trim() || 'TYM-2611-002';
    const tokenProfile: TokenClientProfile = {
      quoteNumber: qnum,
      date: dateStr,
      clientName: newClientForm.clientName.trim(),
      businessName: newClientForm.businessName.trim(),
      address: newClientForm.address.trim() || 'Québec, Canada',
      phone: newClientForm.phone.trim()
    };
    const nextSelections = includeCurrentSelections ? { ...selections } : { ...ZERO_SELECTIONS };

    setIsSavingQuote(true);
    setSaveQuoteError(null);
    try {
      const focusNoteTrimmed = newClientForm.focusNote.trim();
      const focusVisibleItems: QuoteServiceKey[] | undefined = newClientForm.focusTvContentOnly
        ? ['menu', 'basicClip']
        : undefined;

      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': passcode
        },
        body: JSON.stringify({
          profile: tokenProfile,
          ...(includeCurrentSelections ? { selections: nextSelections } : {}),
          ...(focusNoteTrimmed ? { focusNote: focusNoteTrimmed } : {}),
          ...(focusVisibleItems ? { visibleItems: focusVisibleItems } : {})
        })
      });

      if (res.status === 401) {
        handleLockAdmin();
        generatorDialogRef.current?.close();
        openPinModal();
        return;
      }
      if (res.status === 503) {
        setSaveQuoteError(c.storageUnavailableErr);
        return;
      }
      if (!res.ok) {
        setSaveQuoteError(c.saveFailedErr);
        return;
      }

      const data = (await res.json()) as { id: string; quote: StoredQuotePayload };
      const shortId = data.id;
      applyStoredQuote(shortId, data.quote);
      const createdProfile = toClientProfile(data.quote.profile);

      const shareUrl = `${window.location.origin}${window.location.pathname}?q=${encodeURIComponent(shortId)}`;
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);

      const newEntry: SavedAdminQuote = {
        id: shortId,
        clientName: createdProfile.clientName,
        businessName: createdProfile.businessName,
        quoteNumber: createdProfile.quoteNumber,
        url: shareUrl,
        createdAt: dateStr
      };
      const updatedList = [newEntry, ...savedAdminQuotes.filter((q) => q.id !== shortId)];
      setSavedAdminQuotes(updatedList);
      try {
        localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(updatedList));
      } catch {
        // ignore storage quota
      }
      generatorDialogRef.current?.close();
    } catch {
      setSaveQuoteError(c.saveFailedErr);
    } finally {
      setIsSavingQuote(false);
    }
  };

  const handleSaveUpdatedSelections = async () => {
    if (!isAdminUnlocked || !activeToken || !isShortQuoteId(activeToken) || isSavingQuote) return;
    const passcode = getSessionPasscode();
    if (!passcode) {
      openPinModal();
      return;
    }

    setIsSavingQuote(true);
    try {
      const res = await fetch(`/api/quotes?id=${encodeURIComponent(activeToken)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': passcode
        },
        body: JSON.stringify({
          profile: {
            quoteNumber: clientProfile.quoteNumber,
            date: clientProfile.date,
            clientName: clientProfile.clientName,
            businessName: clientProfile.businessName || '',
            address: clientProfile.address,
            phone: clientProfile.phone
          },
          selections,
          ...(focusNote ? { focusNote } : {}),
          ...(visibleItems ? { visibleItems } : {}),
          ...(presets.length > 0 ? { presets } : {})
        })
      });
      if (res.status === 401) {
        handleLockAdmin();
        openPinModal();
        return;
      }
      if (res.ok) {
        setSavedSelectionsMsgVisible(true);
        setTimeout(() => setSavedSelectionsMsgVisible(false), 2500);
      }
    } finally {
      setIsSavingQuote(false);
    }
  };

  // Pre-filled SMS / Email body for quick client confirmation
  const buildConfirmationBody = () => {
    const lines = [
      `${c.confirmHeader} (${clientProfile.quoteNumber})`,
      `${c.confirmClientLabel}: ${clientProfile.clientName}`,
      `${c.confirmTotalLabel}: $${grandTotal.toFixed(2)} (${c.confirmDepositWord} ${clientProfile.depositPercent}%: $${depositAmount.toFixed(2)})`
    ];
    return encodeURIComponent(lines.join('\n'));
  };

  // Media paths
  const mediaMenuAnimated = '/Media/quote-showcase/menu-dong-demo.mp4';
  const mediaMenuStatic = '/Media/quote-showcase/menu-tinh-demo.webp';
  const mediaDecalStorefront = '/Media/quote-showcase/decal-kinh-demo.jpg';
  const mediaRealTV = '/Media/quote-showcase/real-tv-demo.mp4';
  const mediaSampleLoopClip = encodeMediaPath(
    '/Media/videography and editing/Project 9 - Ai generated Video for public Screen TV/House Grill Vermicelli Chicken 720p.mp4'
  );
  const mediaSampleLoopPoster = encodeMediaPath(
    '/Media/posters/House Grill Vermicelli Chicken 720p.jpg'
  );
  const mediaBasicClip = encodeMediaPath(
    '/Media/videography and editing/Project 9 - Ai generated Video for public Screen TV/Animated_Curry_Maison_720p.mp4'
  );
  const mediaBasicClipPoster = encodeMediaPath('/Media/posters/Animated_Curry_Maison_720p.jpg');
  const mediaInfluencerClip = '/Media/quote-showcase/clip-influencer-demo.mp4';
  const mediaWebsiteHome = '/Media/quote-showcase/patisserie-dzung-home.jpg';
  const mediaWebsiteMenu = '/Media/quote-showcase/patisserie-dzung-menu.jpg';
  const mediaDeliveryHero = '/Media/posters/Pho_Soupe_720p.jpg';
  const mediaPhotoBts = '/Media/posters/studio-bts-food-closeup.jpg';
  const mediaPhotoFood = encodeMediaPath(
    '/Media/AI Graphic Design and Photo Shoot/Project 4 - food photography and ai poster create/2025 Nov 06 - SHUSHUTO Spring Menu Set0229.jpg'
  );
  const mediaCareGrowth = '/Media/quote-showcase/patisserie-dzung-instagram.jpg';

  const defaultDynamicPresets: QuotePresetOption[] = [
    {
      label: c.presetTier1Label,
      priceTag: c.presetTier1Tag,
      selections: { websiteSelected: true, websiteTier: 'starter' }
    },
    {
      label: c.presetTier2Label,
      priceTag: c.presetTier2Tag,
      selections: { websiteSelected: true, websiteTier: 'pro', deliveryTier: 'full' }
    },
    {
      label: c.presetTier3Label,
      priceTag: c.presetTier3Tag,
      selections: {
        websiteSelected: true,
        websiteTier: 'pro',
        deliveryTier: 'full',
        tvComboSelected: true,
        tvSize: '55'
      }
    }
  ];
  const activePresets = presets.length > 0 ? presets : defaultDynamicPresets;

  const teaserCopy =
    language === 'fr'
      ? {
          kicker: 'TYM PRODUCTION · GRILLE TARIFAIRE INTERACTIVE',
          title: 'Besoin d’un devis visuel ou web pour votre restaurant à Montréal ?',
          desc: 'Estimez votre projet en 60 secondes avec nos démos vidéo en direct : menus animés 4K, affichage TV vitrine 55", clips Reels, décalques et site web multilingue.',
          ctaOpen: 'Ouvrir la Grille Tarifaire ↓',
          ctaInquiry: 'Demande directe par courriel',
          collapseBtn: 'Réduire ↑'
        }
      : language === 'vi'
        ? {
            kicker: 'TYM PRODUCTION · BẢNG BÁO GIÁ TƯƠNG TÁC',
            title: 'Cần dự toán hình ảnh, TV Menu hoặc Website cho nhà hàng tại Montréal?',
            desc: 'Tự chọn hạng mục và xem ngay demo thực tế trong 60 giây: Menu động 4K, lắp đặt TV 55", Reels quảng cáo, decal mặt tiền và website đa ngôn ngữ.',
            ctaOpen: 'Mở Bảng Báo Giá Tương Tác ↓',
            ctaInquiry: 'Gửi yêu cầu trực tiếp',
            collapseBtn: 'Thu gọn ↑'
          }
        : {
            kicker: 'TYM PRODUCTION · INTERACTIVE RATE CARD',
            title: 'Building a hospitality or retail brand in Montréal?',
            desc: 'Preview live demos and build a tailored estimate in 60 seconds — covering 4K animated menus, 55" storefront TV signage, Reels ads, window decals, and multilingual websites.',
            ctaOpen: 'Launch Interactive Rate Card ↓',
            ctaInquiry: 'Send Direct Inquiry',
            collapseBtn: 'Collapse ↑'
          };

  if (!isDedicatedClientMode && !isExpanded && onToggleExpand) {
    return (
      <section
        id="section-Pricing & Services"
        className="interactive-quote-section interactive-quote-collapsed container no-print"
      >
        <div className="quote-teaser-card">
          <div className="quote-teaser-copy">
            <span className="studio-editorial-kicker">{teaserCopy.kicker}</span>
            <h2 className="quote-teaser-title">{teaserCopy.title}</h2>
            <p className="quote-teaser-desc">{teaserCopy.desc}</p>
          </div>
          <div className="quote-teaser-actions">
            <button
              type="button"
              className="studio-btn-primary"
              aria-expanded={false}
              onClick={() => onToggleExpand(true)}
            >
              {teaserCopy.ctaOpen}
            </button>
            <a href="mailto:lebachanhtruc@gmail.com" className="studio-btn-ghost">
              {teaserCopy.ctaInquiry}
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="section-Pricing & Services" className="interactive-quote-section container">
      {/* Top Toolbar: Public visitors see ONLY badge & copy estimate; Admin controls remain strictly hidden unless ?admin=1 unlocked */}
      <div className="quote-top-toolbar no-print">
        <div className="quote-mode-pills">
          <span className="quote-badge-label">{c.badge}</span>
          {hasAdminParam && !isAdminUnlocked && (
            <button type="button" className="quote-action-pill" onClick={openPinModal}>
              {c.adminUnlockBtn}
            </button>
          )}
        </div>

        <div className="quote-toolbar-actions">
          <button type="button" className="quote-action-pill" onClick={() => handleCopyQuoteLink()}>
            {copiedLink
              ? c.copiedLinkMsg
              : clientProfile.id === 'client'
                ? c.btnCopyLink
                : c.btnCopyEstimate}
          </button>
          {!isDedicatedClientMode && onToggleExpand && (
            <button
              type="button"
              className="quote-action-pill"
              aria-expanded={true}
              onClick={() => onToggleExpand(false)}
            >
              {teaserCopy.collapseBtn}
            </button>
          )}
          {isDedicatedClientMode && onScrollToPortfolio && (
            <button
              type="button"
              className="quote-action-pill highlight"
              onClick={onScrollToPortfolio}
            >
              {c.scrollToPortfolioBtn}
            </button>
          )}
        </div>
      </div>

      {/* Private Studio Admin Bar (only rendered in unlocked browser session on admin's device) */}
      {isAdminUnlocked && (
        <div className="quote-admin-strip no-print">
          <div className="quote-admin-header-row">
            <span className="quote-admin-badge">{c.adminBadge}</span>
            <div className="quote-admin-actions">
              <button
                type="button"
                className="quote-switch-btn create-new-btn"
                onClick={openGeneratorModal}
              >
                {c.createNewClientBtn}
              </button>
              {clientProfile.id === 'client' && activeToken && isShortQuoteId(activeToken) && (
                <button
                  type="button"
                  className="quote-switch-btn"
                  disabled={isSavingQuote}
                  onClick={handleSaveUpdatedSelections}
                >
                  {savedSelectionsMsgVisible ? c.savedSelectionsMsg : c.saveSelectionsBtn}
                </button>
              )}
              {clientProfile.id === 'client' && (
                <button
                  type="button"
                  className="quote-switch-btn"
                  onClick={handleResetToStandard}
                >
                  {c.adminResetStandard}
                </button>
              )}
              <button type="button" className="quote-switch-btn" onClick={handleLockAdmin}>
                {c.adminLockBtn}
              </button>
            </div>
          </div>

          {savedAdminQuotes.length > 0 && (
            <div className="quote-admin-saved-row">
              <span className="admin-saved-label">{c.adminSavedTitle}</span>
              <div className="admin-saved-chips">
                {savedAdminQuotes.map((sq) => (
                  <div key={sq.id} className="admin-saved-chip">
                    <button
                      type="button"
                      className="admin-chip-load"
                      onClick={() => loadSavedAdminQuote(sq)}
                    >
                      {sq.clientName} ({sq.quoteNumber})
                    </button>
                    <button
                      type="button"
                      className="admin-chip-copy"
                      onClick={() => {
                        navigator.clipboard.writeText(sq.url);
                        setCopiedLink(true);
                        setTimeout(() => setCopiedLink(false), 2000);
                      }}
                      title={c.btnCopyLink}
                    >
                      🔗
                    </button>
                    <button
                      type="button"
                      className="admin-chip-del"
                      onClick={() => deleteSavedAdminQuote(sq.id)}
                      aria-label={`Remove ${sq.clientName}`}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Quotation Document Container */}
      <div className="quote-document-card glass-panel">
        {/* Document Header */}
        <div className="quote-doc-header">
          <div className="quote-brand-col">
            <h2 className="quote-brand-name">TYM PRODUCTION</h2>
            <p className="quote-brand-sub">{c.brandSubtitle}</p>
          </div>
          <div className="quote-meta-col">
            <h3 className="quote-doc-title">{c.quoteTitle}</h3>
            <div className="quote-meta-line">
              <span>{c.dateLabel}</span>
              <strong>{clientProfile.date}</strong>
            </div>
            <div className="quote-meta-line">
              <span>{c.quoteNumLabel}</span>
              <strong>{clientProfile.quoteNumber}</strong>
            </div>
          </div>
        </div>

        {/* Client Recipient Box (Only renders customer info when valid private token/short-id ?q= is opened) */}
        <div className="quote-recipient-banner">
          {remoteQuoteState?.status === 'loading' ? (
            <div className="recipient-main-name">{c.loadingRemoteQuote}</div>
          ) : (
            <>
              {(remoteQuoteState?.status === 'not_found' ||
                remoteQuoteState?.status === 'error') && (
                <p className="admin-pin-error" style={{ marginBottom: '0.5rem' }}>
                  {c.quoteNotFoundMsg}
                </p>
              )}
              <div className="recipient-tag">
                {clientProfile.id === 'client' ? c.recipientHeader : c.standardRecipientTag}
              </div>
              <div className="recipient-main-name">
                {clientProfile.clientName}
                {clientProfile.businessName ? ` — ${clientProfile.businessName}` : ''}
              </div>
              {clientProfile.address && (
                <div className="recipient-sub-line">
                  <span>{c.addressLabel}</span> {clientProfile.address}
                </div>
              )}
              {clientProfile.id === 'client' && clientProfile.phone && (
                <div className="recipient-sub-line">
                  <span>{c.phoneLabel}</span> {clientProfile.phone}
                </div>
              )}
              {focusNote && <div className="recipient-focus-note">{focusNote}</div>}
            </>
          )}
        </div>

        <p className="quote-intro-paragraph">{c.introText}</p>

        {activePresets.length > 0 && (
          <div className="quote-presets-bar no-print">
            <div className="quote-presets-header">
              <span>{presets.length > 0 ? c.presetsHeading : c.defaultPresetsHeading}</span>
              <button
                type="button"
                className="preset-reset-btn"
                onClick={() => setSelections({ ...ZERO_SELECTIONS })}
              >
                {c.presetResetBtn}
              </button>
            </div>
            <div className="quote-presets-grid">
              {activePresets.map((preset, idx) => {
                const target = toQuoteSelections(preset.selections);
                const active =
                  selections.staticMenuPages === target.staticMenuPages &&
                  selections.animatedMenuScreens === target.animatedMenuScreens &&
                  selections.basicClips === target.basicClips &&
                  selections.tvComboSelected === target.tvComboSelected &&
                  selections.decalPanels === target.decalPanels &&
                  selections.influencerClips === target.influencerClips &&
                  selections.websiteTier === target.websiteTier &&
                  selections.deliveryTier === target.deliveryTier &&
                  selections.photoTier === target.photoTier &&
                  selections.careTier === target.careTier;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-pressed={active}
                    className={`quote-preset-chip ${active ? 'active' : ''}`}
                    onClick={() => setSelections(target)}
                  >
                    <span className="preset-chip-title">{preset.label}</span>
                    {preset.priceTag && (
                      <span className="preset-chip-price">{preset.priceTag}</span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="quote-core-guarantee-note">{c.coreGuaranteeNote}</p>
          </div>
        )}

        {/* Interactive Visual Service Cards */}
        <div className="quote-service-cards-grid">
          {/* CARD 1: MENU DESIGN (STATIC VS ANIMATED) */}
          {isItemVisible('menu') && (
            <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-tabs no-print">
                <button
                  type="button"
                  className={`media-tab-btn ${item1MediaTab === 'animated' ? 'active' : ''}`}
                  onClick={() => setItem1MediaTab('animated')}
                >
                  {c.item1TabAnimated}
                </button>
                <button
                  type="button"
                  className={`media-tab-btn ${item1MediaTab === 'static' ? 'active' : ''}`}
                  onClick={() => setItem1MediaTab('static')}
                >
                  {c.item1TabStatic}
                </button>
              </div>

              <div className={`service-media-frame${item1MediaTab === 'animated' ? ' landscape-16-9' : ''}`}>
                {item1MediaTab === 'animated' ? (
                  <ViewportVideo
                    src={mediaMenuAnimated}
                    poster="/Media/posters/menu-dong-demo.jpg"
                    width={1920}
                    height={1080}
                    eager={isDedicatedClientMode}
                    className="service-preview-video"
                  />
                ) : (
                  <img
                    src={mediaMenuStatic}
                    alt="Static Menu Sample"
                    width={640}
                    height={400}
                    loading={isDedicatedClientMode ? undefined : 'lazy'}
                    decoding="async"
                    className="service-preview-img"
                  />
                )}
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() =>
                    openMediaModal(
                      c.item1Title,
                      item1MediaTab === 'animated' ? 'video' : 'image',
                      item1MediaTab === 'animated' ? mediaMenuAnimated : mediaMenuStatic
                    )
                  }
                >
                  {c.expandMediaBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item1Title}</h4>
                  <p className="service-item-subtitle">{c.item1Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill">
                    <span className="price-amount">$200.00</span>
                    <span className="price-unit">{c.unitStaticPage}</span>
                  </div>
                  <div className="price-pill accent">
                    <span className="price-amount">$350.00</span>
                    <span className="price-unit">{c.unitAnimatedScreen}</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item1Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item1CtrlStatic}</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          staticMenuPages: Math.max(0, s.staticMenuPages - 1)
                        }))
                      }
                      aria-label="Decrease static menu pages"
                    >
                      −
                    </button>
                    <span className="qty-value">{selections.staticMenuPages}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({ ...s, staticMenuPages: s.staticMenuPages + 1 }))
                      }
                      aria-label="Increase static menu pages"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="qty-control-row">
                  <span className="qty-label">{c.item1CtrlAnimated}</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          animatedMenuScreens: Math.max(0, s.animatedMenuScreens - 1)
                        }))
                      }
                      aria-label="Decrease animated menu screens"
                    >
                      −
                    </button>
                    <span className="qty-value">{selections.animatedMenuScreens}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          animatedMenuScreens: s.animatedMenuScreens + 1
                        }))
                      }
                      aria-label="Increase animated menu screens"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 2: TV INSTALLATION & VIDEO LOOP COMBO */}
          {isItemVisible('tvCombo') && (
          <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-tabs no-print">
                <button
                  type="button"
                  className={`media-tab-btn ${tvMediaTab === 'realtv' ? 'active' : ''}`}
                  onClick={() => setTvMediaTab('realtv')}
                >
                  {c.item2TabRealTV}
                </button>
                <button
                  type="button"
                  className={`media-tab-btn ${tvMediaTab === 'sampleclip' ? 'active' : ''}`}
                  onClick={() => setTvMediaTab('sampleclip')}
                >
                  {c.item2TabSampleClip}
                </button>
              </div>

              <div className="service-media-frame">
                <ViewportVideo
                  key={tvMediaTab}
                  src={tvMediaTab === 'realtv' ? mediaRealTV : mediaSampleLoopClip}
                  poster={
                    tvMediaTab === 'realtv'
                      ? '/Media/posters/real-tv-demo.jpg'
                      : mediaSampleLoopPoster
                  }
                  width={640}
                  height={400}
                  className="service-preview-video"
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() =>
                    openMediaModal(
                      c.item2Title,
                      'video',
                      tvMediaTab === 'realtv' ? mediaRealTV : mediaSampleLoopClip
                    )
                  }
                >
                  {c.expandMediaBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item2Title}</h4>
                  <p className="service-item-subtitle">{c.item2Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill accent">
                    <span className="price-amount">$450.00</span>
                    <span className="price-unit">{c.unitTvCombo55}</span>
                  </div>
                  <div className="price-pill">
                    <span className="price-amount">+$150.00</span>
                    <span className="price-unit">{c.unitTvUpgrade65}</span>
                  </div>
                  <div className="price-pill">
                    <span className="price-amount">+$100.00</span>
                    <span className="price-unit">{c.unitExtraClip}</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item2Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item2CtrlCombo}</span>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`combo-toggle-btn ${
                        selections.tvComboSelected && (selections.tvSize || '55') === '55'
                          ? 'selected'
                          : ''
                      }`}
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          tvComboSelected: true,
                          tvSize: '55'
                        }))
                      }
                    >
                      {selections.tvComboSelected && (selections.tvSize || '55') === '55'
                        ? `✓ ${c.item2Opt55}`
                        : c.item2Opt55}
                    </button>
                    <button
                      type="button"
                      className={`combo-toggle-btn ${
                        selections.tvComboSelected && selections.tvSize === '65' ? 'selected' : ''
                      }`}
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          tvComboSelected: true,
                          tvSize: '65'
                        }))
                      }
                    >
                      {selections.tvComboSelected && selections.tvSize === '65'
                        ? `✓ ${c.item2Opt65}`
                        : c.item2Opt65}
                    </button>
                    <button
                      type="button"
                      className={`combo-toggle-btn ${!selections.tvComboSelected ? 'selected' : ''}`}
                      onClick={() =>
                        setSelections((s) => ({ ...s, tvComboSelected: false }))
                      }
                    >
                      {c.notSelected}
                    </button>
                  </div>
                </div>

                <div className="qty-control-row">
                  <span className="qty-label">{c.item2CtrlExtra}</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          tvExtraClips: Math.max(0, s.tvExtraClips - 1)
                        }))
                      }
                      aria-label="Decrease extra TV clips"
                    >
                      −
                    </button>
                    <span className="qty-value">{selections.tvExtraClips}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({ ...s, tvExtraClips: s.tvExtraClips + 1 }))
                      }
                      aria-label="Increase extra TV clips"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 3: CUSTOM BRAND & RESTAURANT WEBSITE PACKAGE ($700 - CASE STUDY: PATISSERIEDZUNG.CA) */}
          {isItemVisible('website') && (
          <article id="quote-website-card" className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-tabs no-print">
                <button
                  type="button"
                  className={`media-tab-btn ${item6MediaTab === 'home' ? 'active' : ''}`}
                  onClick={() => setItem6MediaTab('home')}
                >
                  {c.item6TabHome}
                </button>
                <button
                  type="button"
                  className={`media-tab-btn ${item6MediaTab === 'menu' ? 'active' : ''}`}
                  onClick={() => setItem6MediaTab('menu')}
                >
                  {c.item6TabMenu}
                </button>
              </div>

              <div className="service-media-frame">
                <img
                  src={item6MediaTab === 'home' ? mediaWebsiteHome : mediaWebsiteMenu}
                  alt="Pâtisserie Dzung Website Case Study Preview"
                  width={1280}
                  height={800}
                  loading={isDedicatedClientMode ? undefined : 'lazy'}
                  decoding="async"
                  className="service-preview-img"
                  style={{ objectPosition: 'top center' }}
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() =>
                    openMediaModal(
                      c.item6Title,
                      'image',
                      item6MediaTab === 'home' ? mediaWebsiteHome : mediaWebsiteMenu
                    )
                  }
                >
                  {c.expandMediaBtn}
                </button>
              </div>

              <a
                href="https://www.patisseriedzung.ca/"
                target="_blank"
                rel="noopener noreferrer"
                className="quote-sample-live-link no-print"
              >
                {c.item6LiveLabel}
              </a>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item6Title}</h4>
                  <p className="service-item-subtitle">{c.item6Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill">
                    <span className="price-amount">${rates.websiteStarter}</span>
                    <span className="price-unit">Starter</span>
                  </div>
                  <div className="price-pill accent">
                    <span className="price-amount">${rates.websitePro.toLocaleString('en-US')}</span>
                    <span className="price-unit">Pro ★</span>
                  </div>
                  <div className="price-pill">
                    <span className="price-amount">${rates.websiteFlagship.toLocaleString('en-US')}</span>
                    <span className="price-unit">Flagship</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item6Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item6CtrlPackage}</span>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {(['starter', 'pro', 'flagship'] as const).map((tier) => {
                      const isSel = selections.websiteTier === tier;
                      const label =
                        tier === 'starter'
                          ? c.item6OptStarter
                          : tier === 'pro'
                            ? c.item6OptPro
                            : c.item6OptFlagship;
                      return (
                        <button
                          key={tier}
                          type="button"
                          aria-pressed={isSel}
                          className={`combo-toggle-btn ${isSel ? 'selected' : ''}`}
                          onClick={() =>
                            setSelections((s) => ({
                              ...s,
                              websiteSelected: true,
                              websiteTier: tier
                            }))
                          }
                        >
                          {isSel ? `✓ ${label}` : label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      aria-pressed={selections.websiteTier === 'none'}
                      className={`combo-toggle-btn ${selections.websiteTier === 'none' ? 'selected' : ''}`}
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          websiteSelected: false,
                          websiteTier: 'none'
                        }))
                      }
                    >
                      {c.notSelected}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 4: 5-LAYER DELIVERY APPS OPTIMIZATION (UBER EATS / DOORDASH / POS-KDS) */}
          {isItemVisible('delivery') && (
          <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-tabs no-print">
                <button
                  type="button"
                  aria-pressed={deliveryMediaTab === 'menu'}
                  className={`media-tab-btn ${deliveryMediaTab === 'menu' ? 'active' : ''}`}
                  onClick={() => setDeliveryMediaTab('menu')}
                >
                  {c.item7TabMenu}
                </button>
                <button
                  type="button"
                  aria-pressed={deliveryMediaTab === 'hero'}
                  className={`media-tab-btn ${deliveryMediaTab === 'hero' ? 'active' : ''}`}
                  onClick={() => setDeliveryMediaTab('hero')}
                >
                  {c.item7TabHero}
                </button>
              </div>

              <div className="service-media-frame">
                <img
                  src={deliveryMediaTab === 'menu' ? mediaWebsiteMenu : mediaDeliveryHero}
                  alt="5-Layer Delivery Apps Optimization Preview"
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="service-preview-img"
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() =>
                    openMediaModal(
                      c.item7Title,
                      'image',
                      deliveryMediaTab === 'menu' ? mediaWebsiteMenu : mediaDeliveryHero
                    )
                  }
                >
                  {c.expandMediaBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item7Title}</h4>
                  <p className="service-item-subtitle">{c.item7Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill">
                    <span className="price-amount">${rates.deliveryCore}</span>
                    <span className="price-unit">5 Layers</span>
                  </div>
                  <div className="price-pill accent">
                    <span className="price-amount">${rates.deliveryFull}</span>
                    <span className="price-unit">Full + Photo &amp; QR</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item7Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item7CtrlTier}</span>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      aria-pressed={selections.deliveryTier === 'core'}
                      className={`combo-toggle-btn ${selections.deliveryTier === 'core' ? 'selected' : ''}`}
                      onClick={() => setSelections((s) => ({ ...s, deliveryTier: 'core' }))}
                    >
                      {selections.deliveryTier === 'core' ? `✓ ${c.item7OptCore}` : c.item7OptCore}
                    </button>
                    <button
                      type="button"
                      aria-pressed={selections.deliveryTier === 'full'}
                      className={`combo-toggle-btn ${selections.deliveryTier === 'full' ? 'selected' : ''}`}
                      onClick={() => setSelections((s) => ({ ...s, deliveryTier: 'full' }))}
                    >
                      {selections.deliveryTier === 'full' ? `✓ ${c.item7OptFull}` : c.item7OptFull}
                    </button>
                    <button
                      type="button"
                      aria-pressed={selections.deliveryTier === 'none'}
                      className={`combo-toggle-btn ${selections.deliveryTier === 'none' ? 'selected' : ''}`}
                      onClick={() => setSelections((s) => ({ ...s, deliveryTier: 'none' }))}
                    >
                      {c.notSelected}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 5: ON-SITE COMMERCIAL PHOTOGRAPHY */}
          {isItemVisible('photo') && (
          <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-tabs no-print">
                <button
                  type="button"
                  aria-pressed={photoMediaTab === 'bts'}
                  className={`media-tab-btn ${photoMediaTab === 'bts' ? 'active' : ''}`}
                  onClick={() => setPhotoMediaTab('bts')}
                >
                  {c.item8TabBts}
                </button>
                <button
                  type="button"
                  aria-pressed={photoMediaTab === 'food'}
                  className={`media-tab-btn ${photoMediaTab === 'food' ? 'active' : ''}`}
                  onClick={() => setPhotoMediaTab('food')}
                >
                  {c.item8TabFood}
                </button>
              </div>

              <div className="service-media-frame">
                <img
                  src={photoMediaTab === 'bts' ? mediaPhotoBts : mediaPhotoFood}
                  alt="Commercial On-Site Food Photography"
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="service-preview-img"
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() =>
                    openMediaModal(
                      c.item8Title,
                      'image',
                      photoMediaTab === 'bts' ? mediaPhotoBts : mediaPhotoFood
                    )
                  }
                >
                  {c.expandMediaBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item8Title}</h4>
                  <p className="service-item-subtitle">{c.item8Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill">
                    <span className="price-amount">${rates.photoMini}</span>
                    <span className="price-unit">Mini (8–10)</span>
                  </div>
                  <div className="price-pill accent">
                    <span className="price-amount">${rates.photoFull}</span>
                    <span className="price-unit">Full (15–20)</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item8Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item8CtrlTier}</span>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      aria-pressed={selections.photoTier === 'mini'}
                      className={`combo-toggle-btn ${selections.photoTier === 'mini' ? 'selected' : ''}`}
                      onClick={() => setSelections((s) => ({ ...s, photoTier: 'mini' }))}
                    >
                      {selections.photoTier === 'mini' ? `✓ ${c.item8OptMini}` : c.item8OptMini}
                    </button>
                    <button
                      type="button"
                      aria-pressed={selections.photoTier === 'full'}
                      className={`combo-toggle-btn ${selections.photoTier === 'full' ? 'selected' : ''}`}
                      onClick={() => setSelections((s) => ({ ...s, photoTier: 'full' }))}
                    >
                      {selections.photoTier === 'full' ? `✓ ${c.item8OptFull}` : c.item8OptFull}
                    </button>
                    <button
                      type="button"
                      aria-pressed={selections.photoTier === 'none'}
                      className={`combo-toggle-btn ${selections.photoTier === 'none' ? 'selected' : ''}`}
                      onClick={() => setSelections((s) => ({ ...s, photoTier: 'none' }))}
                    >
                      {c.notSelected}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 4: BASIC PROMO CLIP 20S */}
          {isItemVisible('basicClip') && (
          <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-frame">
                <ViewportVideo
                  src={mediaBasicClip}
                  poster={mediaBasicClipPoster}
                  width={540}
                  height={960}
                  className="service-preview-video"
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() => openMediaModal(c.item3Title, 'video', mediaBasicClip)}
                >
                  {c.expandMediaBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item3Title}</h4>
                  <p className="service-item-subtitle">{c.item3Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill">
                    <span className="price-amount">$100.00</span>
                    <span className="price-unit">{c.unitBasicClip}</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item3Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item3CtrlClips}</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          basicClips: Math.max(0, s.basicClips - 1)
                        }))
                      }
                      aria-label="Decrease basic clips"
                    >
                      −
                    </button>
                    <span className="qty-value">{selections.basicClips}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({ ...s, basicClips: s.basicClips + 1 }))
                      }
                      aria-label="Increase basic clips"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 5: INFLUENCER / UGC TASTING REVIEW AD VIDEO */}
          {isItemVisible('influencer') && (
          <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-frame portrait-showcase">
                <ViewportVideo
                  src={mediaInfluencerClip}
                  poster="/Media/posters/clip-influencer-demo.jpg"
                  width={540}
                  height={960}
                  className="service-preview-video"
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() => openMediaModal(c.item4Title, 'video', mediaInfluencerClip)}
                >
                  {c.expandAudioVideoBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item4Title}</h4>
                  <p className="service-item-subtitle">{c.item4Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill accent">
                    <span className="price-amount">${rates.influencerClipPerVideo.toFixed(2)}</span>
                    <span className="price-unit">{c.unitInfluencerClip}</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item4Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item4CtrlClips}</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          influencerClips: Math.max(0, s.influencerClips - 1)
                        }))
                      }
                      aria-label="Decrease influencer ad clips"
                    >
                      −
                    </button>
                    <span className="qty-value">{selections.influencerClips}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          influencerClips: s.influencerClips + 1
                        }))
                      }
                      aria-label="Increase influencer ad clips"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 6: STOREFRONT WINDOW DECAL INSTALLATION (LAST ITEM) */}
          {isItemVisible('decal') && (
          <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-frame">
                <img
                  src={mediaDecalStorefront}
                  alt="Storefront Window Decal"
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="service-preview-img"
                  style={{ objectPosition: 'left center' }}
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() => openMediaModal(c.item5Title, 'image', mediaDecalStorefront)}
                >
                  {c.expandMediaBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item5Title}</h4>
                  <p className="service-item-subtitle">{c.item5Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill">
                    <span className="price-amount">$100.00</span>
                    <span className="price-unit">{c.unitDecalPanel}</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item5Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item5CtrlPanels}</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => adjustDecalPanels(-1)}
                      aria-label="Decrease decal glass panels"
                    >
                      −
                    </button>
                    <span className="qty-value">{selections.decalPanels}</span>
                    <button
                      type="button"
                      onClick={() => adjustDecalPanels(1)}
                      aria-label="Increase decal glass panels"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="qty-control-row">
                  <span className="qty-label">{c.item5CtrlDesign}</span>
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({
                          ...s,
                          decalDesignCount: Math.max(0, s.decalDesignCount - 1)
                        }))
                      }
                      aria-label="Decrease decal design count"
                    >
                      −
                    </button>
                    <span className="qty-value">{selections.decalDesignCount}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelections((s) => ({ ...s, decalDesignCount: s.decalDesignCount + 1 }))
                      }
                      aria-label="Increase decal design count"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}

          {/* CARD 9: OPTIONAL POST-LAUNCH CARE & GROWTH (3 FLEXIBLE TIERS) */}
          {isItemVisible('care') && (
          <article className="quote-service-card">
            <div className="service-media-column">
              <div className="service-media-frame">
                <img
                  src={mediaCareGrowth}
                  alt="Post-Launch Social & Google Maps Growth Showcase"
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="service-preview-img"
                />
                <button
                  type="button"
                  className="media-expand-btn no-print"
                  onClick={() => openMediaModal(c.item9Title, 'image', mediaCareGrowth)}
                >
                  {c.expandMediaBtn}
                </button>
              </div>
            </div>

            <div className="service-details-column">
              <div className="service-card-header">
                <div>
                  <h4 className="service-item-title">{c.item9Title}</h4>
                  <p className="service-item-subtitle">{c.item9Subtitle}</p>
                </div>
                <div className="service-price-badges">
                  <div className="price-pill">
                    <span className="price-amount">${rates.careMonthly}/mo</span>
                    <span className="price-unit">Care</span>
                  </div>
                  <div className="price-pill">
                    <span className="price-amount">${rates.careSeasonal}</span>
                    <span className="price-unit">Seasonal</span>
                  </div>
                  <div className="price-pill accent">
                    <span className="price-amount">${rates.careGrowthMonthly}/mo</span>
                    <span className="price-unit">Growth + Shoot</span>
                  </div>
                </div>
              </div>

              <ul className="service-bullet-list">
                {c.item9Bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="service-interactive-controls no-print">
                <div className="qty-control-row">
                  <span className="qty-label">{c.item9CtrlTier}</span>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {(['care', 'seasonal', 'growth'] as const).map((tier) => {
                      const isSel = selections.careTier === tier;
                      const label =
                        tier === 'care'
                          ? c.item9OptCare
                          : tier === 'seasonal'
                            ? c.item9OptSeasonal
                            : c.item9OptGrowth;
                      return (
                        <button
                          key={tier}
                          type="button"
                          aria-pressed={isSel}
                          className={`combo-toggle-btn ${isSel ? 'selected' : ''}`}
                          onClick={() => setSelections((s) => ({ ...s, careTier: tier }))}
                        >
                          {isSel ? `✓ ${label}` : label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      aria-pressed={selections.careTier === 'none'}
                      className={`combo-toggle-btn ${selections.careTier === 'none' ? 'selected' : ''}`}
                      onClick={() => setSelections((s) => ({ ...s, careTier: 'none' }))}
                    >
                      {c.notSelected}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
          )}
        </div>

        {visibleItems && visibleItems.length > 0 && visibleItems.length < 9 && (
          <div className="quote-expand-other-wrap no-print">
            <button
              type="button"
              className="quote-expand-other-btn"
              onClick={() => setShowAllServices((v) => !v)}
            >
              {showAllServices ? c.collapseOtherServicesBtn : c.expandOtherServicesBtn}
            </button>
          </div>
        )}

        {/* Responsive Summary Data Table (following responsive-table guidance) */}
        <div
          tabIndex={0}
          role="region"
          aria-labelledby={tableCaptionId}
          className="quote-table-wrapper"
        >
          <table
            className="quote-summary-table"
            style={
              {
                '--label-2': `"${c.colUnitPrice}"`,
                '--label-3': `"${c.colQty}"`,
                '--label-4': `"${c.colSubtotal}"`
              } as React.CSSProperties
            }
          >
            <caption id={tableCaptionId} className="quote-table-caption">
              {c.summaryCaption}
            </caption>
            <thead>
              <tr>
                <th scope="col">{c.colService}</th>
                <th scope="col">{c.colUnitPrice}</th>
                <th scope="col">{c.colQty}</th>
                <th scope="col">{c.colSubtotal}</th>
              </tr>
            </thead>
            <tbody>
              {isItemVisible('menu') && (
                <>
                  <tr>
                    <th scope="row">{c.row1aTitle}</th>
                    <td>{c.rateStaticMenu}</td>
                    <td>{selections.staticMenuPages} {c.unitPageWord}</td>
                    <td>${staticMenuSubtotal.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <th scope="row">{c.row1bTitle}</th>
                    <td>{c.rateAnimatedMenu}</td>
                    <td>{selections.animatedMenuScreens} {c.unitScreenWord}</td>
                    <td>${animatedMenuSubtotal.toFixed(2)}</td>
                  </tr>
                </>
              )}
              {isItemVisible('tvCombo') && (
                <tr>
                  <th scope="row">
                    {c.row2TitlePrefix} {selections.tvSize === '65' ? '65"' : '55"'} {c.row2TitleSuffix}
                  </th>
                  <td>{c.rateTvCombo}</td>
                  <td>
                    {selections.tvComboSelected
                      ? selections.tvSize === '65'
                        ? c.qtyCombo65
                        : c.qtyCombo55
                      : '0'}
                    {selections.tvExtraClips > 0 ? ` (+${selections.tvExtraClips} ${c.extraClipUnit})` : ''}
                  </td>
                  <td>${item2Subtotal.toFixed(2)}</td>
                </tr>
              )}
              {isItemVisible('website') && (
                <tr>
                  <th scope="row">{c.row6Title}</th>
                  <td>{c.row6UnitLabel}</td>
                  <td>
                    {selections.websiteTier === 'starter'
                      ? c.item6OptStarter
                      : selections.websiteTier === 'pro'
                        ? c.item6OptPro
                        : selections.websiteTier === 'flagship'
                          ? c.item6OptFlagship
                          : '0'}
                  </td>
                  <td>${item6Subtotal.toFixed(2)}</td>
                </tr>
              )}
              {isItemVisible('delivery') && (
                <tr>
                  <th scope="row">{c.row7Title}</th>
                  <td>{c.row7UnitLabel}</td>
                  <td>
                    {selections.deliveryTier === 'core'
                      ? c.item7OptCore
                      : selections.deliveryTier === 'full'
                        ? c.item7OptFull
                        : '0'}
                  </td>
                  <td>${item7Subtotal.toFixed(2)}</td>
                </tr>
              )}
              {isItemVisible('photo') && (
                <tr>
                  <th scope="row">{c.row8Title}</th>
                  <td>{c.row8UnitLabel}</td>
                  <td>
                    {selections.photoTier === 'mini'
                      ? c.item8OptMini
                      : selections.photoTier === 'full'
                        ? c.item8OptFull
                        : '0'}
                  </td>
                  <td>${item8Subtotal.toFixed(2)}</td>
                </tr>
              )}
              {isItemVisible('basicClip') && (
                <tr>
                  <th scope="row">{c.row3Title}</th>
                  <td>{c.rateBasicClip}</td>
                  <td>{selections.basicClips} {c.unitClipWord}</td>
                  <td>${item3Subtotal.toFixed(2)}</td>
                </tr>
              )}
              {isItemVisible('influencer') && (
                <tr>
                  <th scope="row">{c.row4Title}</th>
                  <td>${rates.influencerClipPerVideo.toFixed(2)} {c.rateClipSuffix}</td>
                  <td>{selections.influencerClips} {c.unitClipWord}</td>
                  <td>${item4Subtotal.toFixed(2)}</td>
                </tr>
              )}
              {isItemVisible('decal') && (
                <tr>
                  <th scope="row">{c.row5Title}</th>
                  <td>{c.rateDecal}</td>
                  <td>
                    {selections.decalPanels} {c.unitDecalWord}
                    {selections.decalDesignCount > 0
                      ? ` (+${selections.decalDesignCount} ${c.decalDesignWord})`
                      : ''}
                  </td>
                  <td>${item5Subtotal.toFixed(2)}</td>
                </tr>
              )}
              {isItemVisible('care') && (
                <tr>
                  <th scope="row">{c.row9Title}</th>
                  <td>{c.row9UnitLabel}</td>
                  <td>
                    {selections.careTier === 'care'
                      ? c.item9OptCare
                      : selections.careTier === 'seasonal'
                        ? c.item9OptSeasonal
                        : selections.careTier === 'growth'
                          ? c.item9OptGrowth
                          : '0'}
                  </td>
                  <td>${item9Subtotal.toFixed(2)}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Totals & 30% Deposit Breakdown */}
        <div className="quote-totals-footer-grid">
          <div className="quote-terms-box">
            <h5>{c.termsTitle}</h5>
            <ul>
              <li>{c.termValidity}</li>
              <li>{c.termPayment}</li>
              <li>{c.termExclusions}</li>
              <li>{c.termRevisions}</li>
              <li>{c.termDelivery}</li>
              <li>{c.termDepositPolicy}</li>
            </ul>
          </div>

          <div className="quote-totals-box">
            <div className="total-row grand">
              <span>{c.totalSelectedLabel}</span>
              <strong>${grandTotal.toFixed(2)}</strong>
            </div>
            <div className="total-row deposit">
              <span>{c.depositLabel}</span>
              <strong>${depositAmount.toFixed(2)}</strong>
            </div>
            <div className="total-row balance">
              <span>{c.balanceLabel}</span>
              <span>${balanceAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA Actions (No-print) */}
        <div className="quote-bottom-cta-bar no-print">
          <button
            type="button"
            className="quote-cta-btn primary"
            onClick={() => window.print()}
          >
            {c.btnPrintPdf}
          </button>
          <a
            href={`sms:+14389857846?&body=${buildConfirmationBody()}`}
            className="quote-cta-btn secondary"
          >
            {c.btnSendSms}
          </a>
          <a
            href={`mailto:lebachanhtruc@gmail.com?subject=${encodeURIComponent(
              `${c.confirmSubjectPrefix} ${clientProfile.quoteNumber} - ${clientProfile.clientName}`
            )}&body=${buildConfirmationBody()}`}
            className="quote-cta-btn secondary"
          >
            {c.btnSendEmail}
          </a>
        </div>
      </div>

      {/* Modal 1: Fullscreen Media Lightbox Dialog (native <dialog closedby="any">) */}
      <dialog
        ref={previewDialogRef}
        {...({ closedby: 'any' } as any)}
        onClose={() => setPreviewMedia(null)}
        aria-labelledby={previewDialogTitleId}
        className="quote-native-dialog media-dialog"
      >
        <div className="dialog-inner-box">
          <div className="dialog-top-bar">
            <h3 id={previewDialogTitleId}>{previewMedia?.title}</h3>
            <form method="dialog">
              <button type="submit" className="dialog-close-btn">
                ✕ {c.closeModalBtn}
              </button>
            </form>
          </div>
          <div className="dialog-media-stage">
            {previewMedia?.type === 'video' ? (
              <video
                src={previewMedia.src}
                controls
                autoPlay
                loop
                playsInline
                className="dialog-full-video"
              />
            ) : previewMedia?.type === 'image' ? (
              <img src={previewMedia.src} alt={previewMedia.title} className="dialog-full-img" />
            ) : null}
          </div>
        </div>
      </dialog>

      {/* Modal 2: Admin-Only Client Quote Link Generator (native <dialog closedby="any">) */}
      {isAdminUnlocked && (
        <dialog
          ref={generatorDialogRef}
          {...({ closedby: 'any' } as any)}
          aria-labelledby={generatorDialogTitleId}
          className="quote-native-dialog generator-dialog"
        >
          <div className="dialog-inner-box">
            <div className="dialog-top-bar">
              <h3 id={generatorDialogTitleId}>{c.generatorTitle}</h3>
              <form method="dialog">
                <button type="submit" className="dialog-close-btn">
                  ✕ {c.closeModalBtn}
                </button>
              </form>
            </div>
            <p className="generator-modal-desc">{c.generatorDesc}</p>
            <form onSubmit={handleCreateNewClientSubmit} className="generator-form">
              <label>
                <span>{c.fieldClientName} *</span>
                <input
                  type="text"
                  required
                  placeholder="VD: Chị Lan / Anh Minh"
                  value={newClientForm.clientName}
                  onChange={(e) =>
                    setNewClientForm((f) => ({ ...f, clientName: e.target.value }))
                  }
                />
              </label>
              <label>
                <span>{c.fieldBusiness}</span>
                <input
                  type="text"
                  placeholder="VD: Bistro Japonais / Café..."
                  value={newClientForm.businessName}
                  onChange={(e) =>
                    setNewClientForm((f) => ({ ...f, businessName: e.target.value }))
                  }
                />
              </label>
              <label>
                <span>{c.fieldAddress}</span>
                <input
                  type="text"
                  placeholder="VD: 123 Rue Exemple, Montréal, QC"
                  value={newClientForm.address}
                  onChange={(e) => setNewClientForm((f) => ({ ...f, address: e.target.value }))}
                />
              </label>
              <div className="generator-form-row">
                <label>
                  <span>{c.fieldPhone}</span>
                  <input
                    type="text"
                    placeholder="VD: +1 (514) 000-0000"
                    value={newClientForm.phone}
                    onChange={(e) => setNewClientForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </label>
                <label>
                  <span>{c.fieldQuoteNum}</span>
                  <input
                    type="text"
                    value={newClientForm.quoteNumber}
                    onChange={(e) =>
                      setNewClientForm((f) => ({ ...f, quoteNumber: e.target.value }))
                    }
                  />
                </label>
              </div>
              <label>
                <span>{c.fieldFocusNote}</span>
                <input
                  type="text"
                  placeholder="VD: Thiết kế nội dung cho 3 màn hình TV gắn sẵn..."
                  value={newClientForm.focusNote}
                  onChange={(e) => setNewClientForm((f) => ({ ...f, focusNote: e.target.value }))}
                />
              </label>
              <label className="generator-checkbox-row">
                <input
                  type="checkbox"
                  checked={newClientForm.focusTvContentOnly}
                  onChange={(e) =>
                    setNewClientForm((f) => ({ ...f, focusTvContentOnly: e.target.checked }))
                  }
                />
                <span>{c.adminTvContentFocus}</span>
              </label>
              <label className="generator-checkbox-row">
                <input
                  type="checkbox"
                  checked={includeCurrentSelections}
                  onChange={(e) => setIncludeCurrentSelections(e.target.checked)}
                />
                <span>{c.adminIncludeSelections}</span>
              </label>
              {saveQuoteError && <p className="admin-pin-error">{saveQuoteError}</p>}
              <button
                type="submit"
                className="quote-cta-btn primary full-width"
                disabled={isSavingQuote}
              >
                {isSavingQuote ? c.savingShortLinkBtn : c.btnApplyAndCopy}
              </button>
            </form>
          </div>
        </dialog>
      )}

      {/* Modal 3: Studio Admin PIN Unlock Dialog (native <dialog closedby="any">) */}
      <dialog
        ref={pinDialogRef}
        {...({ closedby: 'any' } as any)}
        aria-labelledby={pinDialogTitleId}
        className="quote-native-dialog generator-dialog admin-pin-dialog"
      >
        <div className="dialog-inner-box">
          <div className="dialog-top-bar">
            <h3 id={pinDialogTitleId}>{c.adminPinTitle}</h3>
            <form method="dialog">
              <button type="submit" className="dialog-close-btn">
                ✕ {c.closeModalBtn}
              </button>
            </form>
          </div>
          <p className="generator-modal-desc">{c.adminPinDesc}</p>
          <form onSubmit={handleUnlockAdminSubmit} className="generator-form">
            <label>
              <input
                type="password"
                required
                autoComplete="current-password"
                placeholder={c.adminPinPlaceholder}
                value={adminPinInput}
                onChange={(e) => {
                  setAdminPinInput(e.target.value);
                  if (adminPinError) setAdminPinError(false);
                }}
              />
            </label>
            {adminPinError && <p className="admin-pin-error">{c.adminPinWrong}</p>}
            <button type="submit" className="quote-cta-btn primary full-width">
              {c.adminUnlockSubmit}
            </button>
          </form>
        </div>
      </dialog>
    </section>
  );
}
