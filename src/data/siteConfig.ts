export type ServiceCategory = 'website' | 'video' | 'photo' | 'slide' | 'combo';

export type CoreServiceType = 'website' | 'video' | 'photo' | 'slide';

export interface SelectedOrder {
  service: CoreServiceType | 'combo';
  packageName: string;
  estimatedPrice: string;
  note: string;
}

export interface PortfolioItem {
  id: string;
  category: CoreServiceType;
  categoryLabel: string;
  title: string;
  clientType: string;
  turnaround: string;
  priceRef: string;
  accentColor: string;
  bgTone: string;
  deliverables: string[];
  summary: string;
  badge: string;
  previewStats: string;
  liveUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
  galleryImages?: string[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  shortNote: string;
  detail: string;
  clusterMode: 'ring' | 'ribbon' | 'stack' | 'grid' | 'fan' | 'orbit';
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  price: string;
  unitNote: string;
  turnaround: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
  revisionNote: string;
}

export interface ChatPreset {
  id: string;
  prompt: string;
  service: CoreServiceType;
  botReply: string;
  specTitle: string;
  estimatedPrice: string;
  turnaround: string;
  deliverables: string[];
  formatOutputs: string[];
}

export const SITE_INFO = {
  // Chỉnh sửa thông tin thương hiệu & liên hệ cá nhân tại đây
  brandName: 'Dịch Vụ Lê Hải Đăng',
  shortMark: 'LHĐ',
  tagline: 'Website · Edit Video · Edit Ảnh · Làm Slide',
  zaloDisplay: '0395 095 780',
  zaloUrl: 'https://zalo.me/0395095780',
  facebookHandle: 'fb.com/hdang.1603',
  facebookUrl: 'https://www.facebook.com/hdang.1603',
  tiktokHandle: '@haidang.1603',
  tiktokUrl: 'https://www.tiktok.com/@haidang.1603',
  email: 'lehaidang16032006@gmail.com',
  workingHours: '08:30 – 22:00 (Thứ 2 – Chủ Nhật)',
  location: 'Làm việc Online toàn quốc · Giao file đúng hẹn',
};

export const SERVICE_LABELS: Record<ServiceCategory, string> = {
  website: 'Tạo Website',
  video: 'Edit Video',
  photo: 'Edit Ảnh',
  slide: 'Làm Slide',
  combo: 'Combo Tiết Kiệm',
};

export const THEME_SWATCHES = [
  { id: 'obsidian', name: 'Than Chì Tối Giản', hex: '#111111', surface: '#18181B', textOn: '#FFFFFF' },
  { id: 'indigo', name: 'Xanh Chàm Công Nghệ', hex: '#4F46E5', surface: '#312E81', textOn: '#FFFFFF' },
  { id: 'violet', name: 'Tím Sáng Tạo', hex: '#8B5CF6', surface: '#4C1D95', textOn: '#FFFFFF' },
  { id: 'coral', name: 'Đỏ Đô Nổi Bật', hex: '#EF4444', surface: '#7F1D1D', textOn: '#FFFFFF' },
  { id: 'emerald', name: 'Xanh Ngọc Thời Thượng', hex: '#10B981', surface: '#064E3B', textOn: '#FFFFFF' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'web-hanzigo',
    category: 'website',
    categoryLabel: 'Tạo Website',
    title: 'HanziGo — Nền Tảng Học Tiếng Trung Cho Người Việt',
    clientType: 'Sản phẩm thực tế · hanzigo.io.vn',
    turnaround: '10 ngày',
    priceRef: 'Từ 6.500.000đ',
    accentColor: '#4F46E5',
    bgTone: '#EEF2FF',
    badge: 'hanzigo.io.vn',
    previewStats: 'hanzigo.io.vn · Web App AI',
    liveUrl: 'https://hanzigo.io.vn',
    imageUrl: '/portfolio/web-hanzigo.png',
    summary:
      'Nền tảng học tiếng Trung trực tuyến cho người Việt với lộ trình bài học tương tác, luyện viết chữ Hán và trải nghiệm cá nhân hóa mượt mà.',
    deliverables: [
      'Giao diện Web App hiện đại chuẩn mobile & desktop',
      'Hệ thống bài học tương tác & luyện tập trực quan',
      'Tối ưu tốc độ tải trang & SEO tên miền riêng',
      'Triển khai thực tế tại hanzigo.io.vn',
    ],
  },
  {
    id: 'web-portfolio-haidang',
    category: 'website',
    categoryLabel: 'Tạo Website',
    title: 'Lê Hải Đăng — Creative Web Developer Portfolio',
    clientType: 'Web Portfolio 3D · Vercel',
    turnaround: '5 ngày',
    priceRef: '2.500.000đ',
    accentColor: '#0EA5E9',
    bgTone: '#F0F9FF',
    badge: 'portfolio-opal-one-81.vercel.app',
    previewStats: '3D WebGL Portfolio · VI/EN',
    liveUrl: 'https://portfolio-opal-one-81.vercel.app/',
    imageUrl: '/portfolio/web-portfolio-haidang.png',
    summary:
      'Website portfolio cá nhân phong cách tương lai với thẻ ID 3D WebGL kéo thả tương tác 60FPS, bảng lệnh Ctrl+K, chuyển đổi ngôn ngữ VI/EN và bố cục dự án chuyên nghiệp.',
    deliverables: [
      'Thẻ ID 3D WebGL (Three.js) kéo thả tương tác mượt 60FPS',
      'Chế độ 3D Full, bảng điều khiển nhanh Ctrl+K & đa ngôn ngữ VI/EN',
      'Trưng bày Tech Stack, dự án nổi bật, nút tải CV & Live Board',
      'Triển khai trực tuyến tại portfolio-opal-one-81.vercel.app',
    ],
  },
  {
    id: 'photo-lien-quan-nakroth',
    category: 'photo',
    categoryLabel: 'Edit Ảnh',
    title: 'Edit Ảnh Liên Quân — MVP Nakroth Thứ Nguyên Vệ Thần',
    clientType: 'Ảnh khoe tướng / Ảnh bìa game thủ',
    turnaround: '24 giờ',
    priceRef: '120.000đ',
    accentColor: '#8B5CF6',
    bgTone: '#F5F3FF',
    badge: 'Liên Quân · Purple FX',
    previewStats: '16:9 · Glow tím & Chữ Nhật',
    imageUrl: '/portfolio/lien-quan-nakroth-mvp.jpg',
    summary:
      'Ghép bảng thông tin kiện tướng, thẻ MVP và thẻ trang phục Nakroth thành bố cục 3D nghiêng, phủ tông tím neon, vệt sáng lụa và chữ Nhật dọc phong cách anime.',
    deliverables: [
      'Ghép & dựng phối cảnh 3D các thẻ tướng, thẻ MVP',
      'Color grade tông tím neon đồng bộ, vệt sáng lụa chuyển động',
      'Chèn typography Nhật/Việt dọc phong cách anime',
      'Xuất ảnh nét cao làm ảnh bìa Facebook / TikTok',
    ],
  },
  {
    id: 'photo-lien-quan-lovely',
    category: 'photo',
    categoryLabel: 'Edit Ảnh',
    title: 'Edit Ảnh Liên Quân — Bộ Thẻ Đôi "LOVELY" Billow & Aya',
    clientType: 'Ảnh đôi / Ảnh kỷ niệm game thủ',
    turnaround: '24 giờ',
    priceRef: '120.000đ',
    accentColor: '#EC4899',
    bgTone: '#FDF2F8',
    badge: 'Liên Quân · Couple Cards',
    previewStats: '16:9 · Pastel & Viền vàng',
    imageUrl: '/portfolio/lien-quan-lovely-cards.jpg',
    summary:
      'Xếp chồng các thẻ trang phục SS+ / SSS+ Billow & Aya theo phối cảnh nghiêng, phủ tông pastel tím hồng, chữ LOVELY và lời Nhật dọc lãng mạn.',
    deliverables: [
      'Dựng phối cảnh thẻ trang phục xếp lớp có chiều sâu',
      'Chỉnh tông pastel, làm sáng viền vàng & hiệu ứng mờ nền',
      'Thêm typography LOVELY + lời bài hát tiếng Nhật dọc',
      'Xuất ảnh nét cao, tặng bản dọc 9:16 làm hình nền',
    ],
  },
  {
    id: 'slide-bao-ve-moi-truong',
    category: 'slide',
    categoryLabel: 'Làm Slide',
    title: 'Slide "Bảo Vệ Môi Trường – Bảo Vệ Chính Chúng Ta"',
    clientType: 'Thuyết trình học tập · 20 Slide',
    turnaround: '3 ngày',
    priceRef: '450.000đ',
    accentColor: '#10B981',
    bgTone: '#ECFDF5',
    badge: '20 Slide · Morph Green',
    previewStats: '20 slide · 16:9 · Infographic',
    imageUrl: '/portfolio/slide-moi-truong-1.png',
    galleryImages: [
      '/portfolio/slide-moi-truong-1.png',
      '/portfolio/slide-moi-truong-2.png',
      '/portfolio/slide-moi-truong-3.png',
      '/portfolio/slide-moi-truong-4.png',
      '/portfolio/slide-moi-truong-5.png',
    ],
    summary:
      'Bộ 20 slide thuyết trình tông xanh lá nổi bật: mục lục 6 nhánh lục giác, sơ đồ phân loại rác, mô hình 3R và biểu đồ trực quan dễ đọc từ xa.',
    deliverables: [
      '20 slide thiết kế đồng bộ tone xanh lá & icon vector',
      'Chuyển đổi nội dung dài thành sơ đồ, thẻ 3R & timeline',
      'Font tiếng Việt chuẩn, không lỗi khi trình chiếu máy lạ',
      'Bàn giao file .pptx chỉnh sửa tự do + bản PDF',
    ],
  },
  {
    id: 'slide-thuyet-trinh-blue',
    category: 'slide',
    categoryLabel: 'Làm Slide',
    title: 'Slide Thuyết Trình Nhóm Tone Xanh Hiện Đại',
    clientType: 'Thuyết trình học tập · Morph Blue',
    turnaround: '2 ngày',
    priceRef: '350.000đ',
    accentColor: '#0EA5E9',
    bgTone: '#F0F9FF',
    badge: 'Slide · Morph Blue',
    previewStats: '16:9 · Bố cục tròn & mục lục 8 nhánh',
    imageUrl: '/portfolio/slide-blue-1.png',
    galleryImages: [
      '/portfolio/slide-blue-1.png',
      '/portfolio/slide-blue-2.png',
      '/portfolio/slide-blue-3.png',
      '/portfolio/slide-blue-4.png',
    ],
    summary:
      'Bộ slide thuyết trình tông xanh dương bo góc mềm mại: hiệu ứng chuyển cảnh hình học, mục lục 8 nhánh tròn và khung tiêu đề nổi bật.',
    deliverables: [
      'Thiết kế đồng bộ tông xanh dương hiện đại & hiệu ứng Morph',
      'Mục lục 8 nhánh tròn trực quan, dễ theo dõi',
      'Font tiếng Việt chuẩn, dễ tự thay tên nhóm & nội dung',
      'Bàn giao file .pptx chỉnh sửa tự do + bản PDF',
    ],
  },
  {
    id: 'video-tiktok-creator',
    category: 'video',
    categoryLabel: 'Edit Video',
    title: 'Chuỗi 10 Video TikTok Kể Chuyện Sản Phẩm',
    clientType: 'Shop phụ kiện công nghệ',
    turnaround: '3 ngày',
    priceRef: '1.200.000đ',
    accentColor: '#EF4444',
    bgTone: '#FEF2F2',
    badge: '9:16 Viral Cut',
    previewStats: '4K 60fps · Sub động',
    videoUrl: '/portfolio/video-edit-1.mp4',
    summary: 'Cắt dựng nhịp nhanh giữ chân 3 giây đầu, thêm phụ đề nhấn từ khóa, sound effect và chuyển cảnh mượt.',
    deliverables: [
      '10 video dọc 9:16 thời lượng 30–60 giây',
      'Chạy chữ phụ đề động bắt mắt chuẩn TikTok/Reels',
      'Chỉnh màu đồng bộ & cân bằng âm lượng giọng nói',
      'Xuất file Full HD / 4K không dính watermark',
    ],
  },
  {
    id: 'video-youtube-review',
    category: 'video',
    categoryLabel: 'Edit Video',
    title: 'Video Review & Vlog Du Lịch 12 Phút',
    clientType: 'YouTuber cá nhân · 45K sub',
    turnaround: '3 ngày',
    priceRef: '750.000đ',
    accentColor: '#8B5CF6',
    bgTone: '#F5F3FF',
    badge: 'Color Grade + B-Roll',
    previewStats: '16:9 · 12m20s',
    videoUrl: '/portfolio/video-edit-2.mp4',
    summary: 'Dựng mạch kể chuyện, chèn B-roll minh họa, motion graphic tên địa điểm và grade màu film dịu mắt.',
    deliverables: [
      'Cắt ghép lọc sạn, tối ưu nhịp nói tự nhiên',
      'Chỉnh màu phong cách điện ảnh (LUT tùy chỉnh)',
      'Chèn nhạc nền sạch bản quyền & hiệu ứng âm thanh',
      'Tặng kèm 2 phiên bản cut dọc 30s đăng Shorts',
    ],
  },
  {
    id: 'web-studio-portfolio',
    category: 'website',
    categoryLabel: 'Tạo Website',
    title: 'Landing Page Kiến Trúc & Nội Thất',
    clientType: 'Studio cá nhân · TP.HCM',
    turnaround: '4 ngày',
    priceRef: '1.800.000đ',
    accentColor: '#111111',
    bgTone: '#F4F4F5',
    badge: 'React + Motion',
    previewStats: '99 Lighthouse · Responsive',
    summary: 'Trang giới thiệu dịch vụ thiết kế nội thất tối giản, có gallery 3D lật thẻ và form nhận báo giá gửi thẳng về Zalo.',
    deliverables: [
      'Thiết kế UI/UX độc quyền chuẩn mobile & desktop',
      'Hiệu ứng cuộn mượt & chuyển cảnh nhẹ 60fps',
      'Form báo giá nhanh kết nối Zalo/Email',
      'Bàn giao mã nguồn sạch + hướng dẫn chỉnh nội dung',
    ],
  },
  {
    id: 'photo-product-skincare',
    category: 'photo',
    categoryLabel: 'Edit Ảnh',
    title: 'Retouch 15 Ảnh Mỹ Phẩm Nền Studio',
    clientType: 'Brand skincare nội địa',
    turnaround: '2 ngày',
    priceRef: '350.000đ',
    accentColor: '#10B981',
    bgTone: '#ECFDF5',
    badge: 'Retouch & Ánh Sáng',
    previewStats: '15 ảnh RAW → Web & In',
    summary: 'Xóa bụi/xước trên chai lọ, cân ánh sáng phản chiếu, tách nền sạch và đồng bộ tone màu sang trọng.',
    deliverables: [
      '15 ảnh độ phân giải cao chuẩn sàn TMĐT & mạng xã hội',
      'Làm sạch khuyết điểm bề mặt, giữ nguyên chi tiết nhãn',
      'Blend ánh sáng & bóng đổ tự nhiên',
      'Xuất sẵn 2 tỉ lệ 1:1 và 4:5 theo yêu cầu',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-1',
    number: '01',
    title: 'Nhắn yêu cầu',
    shortNote: 'Gửi ý tưởng, link mẫu hoặc file thô qua Zalo.',
    detail: 'Không cần mô tả quá kỹ thuật. Bạn chỉ cần nói mục đích sử dụng và gửi tư liệu hiện có, mình sẽ hỏi lại đúng những điểm cần thiết.',
    clusterMode: 'ring',
  },
  {
    id: 'step-2',
    number: '02',
    title: 'Chốt giá rõ',
    shortNote: 'Báo đúng giá niêm yết và thời gian giao ngay từ đầu.',
    detail: 'Mọi hạng mục đều minh bạch theo bảng giá. Thống nhất xong mới làm, cam kết không tự ý cộng thêm chi phí giữa chừng.',
    clusterMode: 'ribbon',
  },
  {
    id: 'step-3',
    number: '03',
    title: 'Xem bản nháp',
    shortNote: 'Nhận link preview hoặc bản dựng sớm để duyệt hướng đi.',
    detail: 'Luôn gửi sớm khung sườn hoặc đoạn demo đầu tiên để đảm bảo đúng gu thẩm mỹ của bạn trước khi hoàn thiện toàn bộ.',
    clusterMode: 'stack',
  },
  {
    id: 'step-4',
    number: '04',
    title: 'Chỉnh tới ưng',
    shortNote: 'Sửa chi tiết theo phản hồi trực tiếp 1-1 nhanh gọn.',
    detail: 'Làm việc trực tiếp với người thực hiện nên không qua trung gian. Nhắn chỗ cần đổi là chỉnh ngay trong ngày.',
    clusterMode: 'grid',
  },
  {
    id: 'step-5',
    number: '05',
    title: 'Nhận file gốc',
    shortNote: 'Bàn giao đầy đủ code, video 4K, ảnh sạch hoặc file .pptx.',
    detail: 'Gửi link tải tốc độ cao gọn gàng theo thư mục, kèm hướng dẫn ngắn để bạn tự mở, đăng tải hoặc chỉnh sửa lại sau này.',
    clusterMode: 'fan',
  },
  {
    id: 'step-6',
    number: '06',
    title: 'Hỗ trợ sau giao',
    shortNote: 'Bảo hành lỗi kỹ thuật và hỗ trợ chỉnh nhỏ miễn phí.',
    detail: 'Sau khi nhận sản phẩm, nếu cần đổi dòng chữ, thay ảnh hay xuất thêm định dạng khác trong phạm vi nhỏ, mình luôn sẵn sàng hỗ trợ.',
    clusterMode: 'orbit',
  },
];

export const PRICING_DATA: Record<ServiceCategory, PricingPackage[]> = {
  website: [
    {
      id: 'web-basic',
      name: 'Landing Page',
      tagline: 'Giới thiệu cá nhân · Dịch vụ gọn nhẹ',
      price: '1.500.000đ',
      unitNote: 'Trọn gói 1 trang dài',
      turnaround: '3 – 5 ngày',
      ctaLabel: 'Chọn gói Landing Page →',
      revisionNote: 'Chỉnh sửa miễn phí 3 lần trong quá trình dựng',
      features: [
        'Thiết kế 1 trang landing page hiện đại theo yêu cầu',
        'Chuẩn hiển thị mượt trên điện thoại, tablet & máy tính',
        'Tích hợp nút gọi, link Zalo, form nhận thông tin khách',
        'Hiệu ứng chuyển động nhẹ nhàng, tải trang nhanh',
        'Hỗ trợ đưa lên hosting / tên miền miễn phí (Vercel/Cloudflare)',
      ],
    },
    {
      id: 'web-growth',
      name: 'Website Dịch Vụ',
      tagline: 'Studio · Thương hiệu cá nhân · Doanh nghiệp nhỏ',
      price: '3.500.000đ',
      unitNote: 'Trọn gói 4 – 6 trang',
      turnaround: '5 – 8 ngày',
      featured: true,
      ctaLabel: 'Chọn gói Website Dịch Vụ →',
      revisionNote: 'Chỉnh sửa linh hoạt tới khi ưng + bảo hành 30 ngày',
      features: [
        'Thiết kế giao diện riêng 4 – 6 trang (Trang chủ, Dịch vụ, Dự án, Giá...)',
        'Có mục tương tác nổi bật (bộ lọc dự án, bảng giá, ước tính chi phí)',
        'Tối ưu SEO cơ bản (title, meta, OpenGraph, tốc độ điểm cao)',
        'Bàn giao đầy đủ mã nguồn sạch + file hướng dẫn tự sửa nội dung',
        'Hỗ trợ trỏ tên miền riêng & cài đặt bảo mật HTTPS',
      ],
    },
    {
      id: 'web-custom',
      name: 'Theo Yêu Cầu Riêng',
      tagline: 'Web bán hàng · Đặt lịch · Tương tác cao',
      price: 'Từ 6.500.000đ',
      unitNote: 'Báo giá theo tính năng thực tế',
      turnaround: '10 – 14 ngày',
      ctaLabel: 'Trao đổi yêu cầu riêng →',
      revisionNote: 'Theo từng giai đoạn nghiệm thu rõ ràng',
      features: [
        'Tất cả hạng mục của gói Website Dịch Vụ',
        'Trang quản trị (CMS) tự thêm/sửa sản phẩm, bài viết dễ dàng',
        'Giỏ hàng, đặt lịch hẹn hoặc lưu đơn về Google Sheets / Database',
        'Hiệu ứng 3D / WebGL / tương tác chuyên sâu theo kịch bản',
        'Bảo hành kỹ thuật 60 ngày & hỗ trợ nâng cấp dài hạn',
      ],
    },
  ],
  video: [
    {
      id: 'video-single',
      name: 'Video Ngắn Lẻ',
      tagline: 'TikTok · Reels · YouTube Shorts',
      price: '150.000đ',
      unitNote: '/ 1 video (dưới 60 giây)',
      turnaround: '24 – 48 giờ',
      ctaLabel: 'Đặt edit video lẻ →',
      revisionNote: 'Sửa miễn phí 2 lần (sub, nhạc, nhịp cắt)',
      features: [
        'Cắt ghép lọc nhịp thừa, giữ nhịp thu hút 3 giây đầu',
        'Chạy chữ phụ đề tiếng Việt chuẩn chính tả & nhấn từ khóa',
        'Thêm hiệu ứng chuyển cảnh, zoom nhấn & sound effect',
        'Cân chỉnh màu sắc tươi sáng & xử lý tạp âm giọng nói',
        'Xuất file dọc 9:16 nét 1080p/4K không logo dính kèm',
      ],
    },
    {
      id: 'video-pack10',
      name: 'Gói 10 Video Ngắn',
      tagline: 'Tiết kiệm 20% · Xây kênh đều đặn',
      price: '1.200.000đ',
      unitNote: '120.000đ / video · dùng trong 30 ngày',
      turnaround: '1 – 2 ngày / video',
      featured: true,
      ctaLabel: 'Chọn gói 10 Video →',
      revisionNote: 'Ưu tiên xếp lịch dựng nhanh + đồng bộ style kênh',
      features: [
        'Đầy đủ quyền lợi của gói Video Ngắn Lẻ cho cả 10 video',
        'Thiết kế bộ font chữ & màu sắc nhận diện riêng cho kênh của bạn',
        'Gợi ý điểm cắt hook mở đầu & nhịp nhạc bắt trend',
        'Lưu trữ file project 30 ngày nếu cần sửa lại nhanh',
        'Tặng thêm bìa cover đồng bộ cho từng video TikTok/Reels',
      ],
    },
    {
      id: 'video-long',
      name: 'Video Dài / Quảng Cáo',
      tagline: 'YouTube · Vlog · TVC giới thiệu',
      price: '550.000đ – 1.500.000đ',
      unitNote: 'Tùy độ dài 3 – 15 phút & độ phức tạp',
      turnaround: '2 – 4 ngày',
      ctaLabel: 'Báo giá video dài →',
      revisionNote: 'Duyệt bản dựng thô (rough cut) trước khi hoàn thiện',
      features: [
        'Dựng mạch kể chuyện, chèn B-roll & hình ảnh minh họa hợp lý',
        'Motion graphic giới thiệu tên, tiêu đề chương & call-to-action',
        'Chỉnh màu đồng nhất giữa nhiều góc máy (Color Grading)',
        'Mix âm thanh chuẩn YouTube (nhạc nền, voice, SFX cân bằng)',
        'Tặng 1 đoạn cut dọc 30 giây trích từ video chính để kéo view',
      ],
    },
  ],
  photo: [
    {
      id: 'photo-single',
      name: 'Chỉnh Sửa Ảnh Lẻ',
      tagline: 'Chân dung · Kỷ niệm · Xóa chi tiết thừa',
      price: '30.000đ',
      unitNote: '/ 1 ảnh (từ 3 ảnh trở lên)',
      turnaround: 'Trong 24 giờ',
      ctaLabel: 'Gửi ảnh cần chỉnh →',
      revisionNote: 'Chỉnh màu & da tới khi tự nhiên ưng ý',
      features: [
        'Cân chỉnh ánh sáng, màu sắc & độ nét tổng thể',
        'Làm mịn da tự nhiên, giữ kết cấu thật (không bệt ảo)',
        'Xóa người/vật thể thừa ở hậu cảnh sạch sẽ',
        'Chỉnh dáng nhẹ nhàng theo yêu cầu hợp lý',
        'Xuất ảnh chất lượng cao giữ nguyên kích thước gốc',
      ],
    },
    {
      id: 'photo-pack15',
      name: 'Gói 15 Ảnh Sản Phẩm',
      tagline: 'Shop TMĐT · Lookbook · Menu đồ ăn',
      price: '350.000đ',
      unitNote: 'Chỉ ~23.000đ / ảnh · trọn bộ đồng màu',
      turnaround: '1 – 2 ngày',
      featured: true,
      ctaLabel: 'Chọn gói 15 Ảnh →',
      revisionNote: 'Test trước 2 ảnh mẫu để chốt tone màu trước khi làm hết',
      features: [
        'Đồng bộ tone màu cả bộ ảnh để đăng feed/sàn cực chuyên nghiệp',
        'Làm sạch bụi bẩn, nếp nhăn vải hoặc vết xước trên bao bì',
        'Tách nền trắng / nền màu chuẩn Shopee, TikTok Shop, Website',
        'Cắt sẵn nhiều tỉ lệ (1:1 vuông, 4:5 dọc) theo nhu cầu sử dụng',
        'Nhận file qua Google Drive tiện tải hàng loạt',
      ],
    },
    {
      id: 'photo-design',
      name: 'Banner / Thumbnail',
      tagline: 'Thumbnail YouTube · Poster · Ảnh bìa',
      price: '120.000đ',
      unitNote: '/ 1 thiết kế hoàn chỉnh',
      turnaround: 'Trong 24 giờ',
      ctaLabel: 'Đặt thiết kế Thumbnail →',
      revisionNote: 'Sửa bố cục & chữ 2 lần miễn phí',
      features: [
        'Tách chủ thể sắc nét, xử lý ánh sáng viền & đổ bóng 3D',
        'Phối chữ tiêu đề lớn, dễ đọc, tăng tỷ lệ bấm xem (CTR)',
        'Thiết kế đúng kích thước chuẩn YouTube, Facebook, Website',
        'Có gói 5 thumbnail chỉ 500.000đ (tiết kiệm 100.000đ)',
        'Tặng kèm file thiết kế gốc (PSD/Figma) nếu cần tự thay chữ',
      ],
    },
  ],
  slide: [
    {
      id: 'slide-student',
      name: 'Slide Thuyết Trình',
      tagline: 'Học tập · Báo cáo nhanh · Hội thảo',
      price: '20.000đ',
      unitNote: '/ 1 slide (tối thiểu 10 slide)',
      turnaround: '1 – 2 ngày',
      ctaLabel: 'Đặt làm Slide cơ bản →',
      revisionNote: 'Chỉnh sửa chữ, màu & bố cục 2 lần miễn phí',
      features: [
        'Sắp xếp lại nội dung gọn gàng, loại bỏ cảnh slide quá nhiều chữ',
        'Dùng font tiếng Việt đẹp, không bị lỗi nhảy chữ khi trình chiếu',
        'Chèn icon, hình ảnh minh họa chất lượng cao đồng bộ chủ đề',
        'Chuyển động chuyển slide mượt mà, lịch sự',
        'Bàn giao file PowerPoint (.pptx) hoặc link Google Slides',
      ],
    },
    {
      id: 'slide-business',
      name: 'Slide Doanh Nghiệp',
      tagline: 'Báo cáo · Hồ sơ năng lực · Bảo vệ đồ án',
      price: '350.000đ',
      unitNote: 'Trọn gói 15 slide (thêm 22k/slide)',
      turnaround: '2 – 3 ngày',
      featured: true,
      ctaLabel: 'Chọn gói 15 Slide →',
      revisionNote: 'Gửi duyệt 3 slide đầu để chốt phong cách trước',
      features: [
        'Thiết kế mới 100% theo màu sắc thương hiệu hoặc ngành nghề',
        'Biến bảng số liệu khô khan thành biểu đồ & infographic dễ hiểu',
        'Căn lưới chuẩn chỉnh từng pixel, tạo thiện cảm chuyên nghiệp',
        'Hiệu ứng nhấn ý chính giúp người thuyết trình dẫn dắt tốt',
        'Xuất kèm bản PDF nhẹ để gửi email cho khách hàng / giảng viên',
      ],
    },
    {
      id: 'slide-pitch',
      name: 'Pitch Deck Cao Cấp',
      tagline: 'Gọi vốn · Ra mắt sản phẩm · Morph 3D',
      price: '750.000đ',
      unitNote: 'Trọn gói 20 slide thiết kế chuyên sâu',
      turnaround: '3 – 5 ngày',
      ctaLabel: 'Đặt làm Pitch Deck →',
      revisionNote: 'Chỉnh sửa linh hoạt & hỗ trợ gấp trước giờ G',
      features: [
        'Hỗ trợ biên tập & tóm gọn câu chữ cô đọng chuẩn Pitch Deck',
        'Ứng dụng hiệu ứng PowerPoint Morph chuyển cảnh mượt như video',
        'Mockup sản phẩm / ứng dụng lồng khung thiết bị sang trọng',
        'Thiết kế bảng giá, lộ trình & biểu đồ tài chính trực quan',
        'Bàn giao đầy đủ file nguồn .pptx, bộ font cài đặt & PDF',
      ],
    },
  ],
  combo: [
    {
      id: 'combo-starter',
      name: 'Combo Khởi Đầu',
      tagline: 'Website cá nhân + Bộ ảnh & Slide giới thiệu',
      price: '1.890.000đ',
      unitNote: 'Tiết kiệm 310.000đ so với đặt lẻ',
      turnaround: '4 – 6 ngày',
      ctaLabel: 'Chọn Combo Khởi Đầu →',
      revisionNote: 'Đồng bộ 1 phong cách từ web tới slide',
      features: [
        '1 Landing Page giới thiệu bản thân / dịch vụ chuẩn mobile',
        '10 Slide Profile / Hồ sơ năng lực đồng bộ màu với website',
        'Chỉnh sửa & đồng màu 5 ảnh chân dung / sản phẩm nổi bật',
        'Tặng bộ avatar + ảnh bìa mạng xã hội cùng tông',
        'Hỗ trợ xuất bản website miễn phí chạy ngay',
      ],
    },
    {
      id: 'combo-launch',
      name: 'Combo Ra Mắt Sản Phẩm',
      tagline: 'Website + 5 Video ngắn + 15 Ảnh sản phẩm',
      price: '4.490.000đ',
      unitNote: 'Tiết kiệm 610.000đ · Đủ bộ bán hàng',
      turnaround: '7 – 10 ngày',
      featured: true,
      ctaLabel: 'Chọn Combo Ra Mắt →',
      revisionNote: 'Một đầu mối làm trọn bộ, cực kỳ đồng nhất',
      features: [
        '1 Website dịch vụ / giới thiệu sản phẩm chuyên nghiệp (4–5 trang)',
        '5 Video TikTok / Reels giới thiệu & review sản phẩm dưới 60s',
        'Retouch 15 ảnh sản phẩm tách nền & phối cảnh sạch đẹp',
        'Thiết kế 2 banner đầu trang & thumbnail đồng bộ nhận diện',
        'Tặng 5 slide thuyết trình giới thiệu sản phẩm cho đối tác',
      ],
    },
    {
      id: 'combo-monthly',
      name: 'Combo Nội Dung Tháng',
      tagline: 'Chăm sóc hình ảnh & video đều đặn mỗi tháng',
      price: '2.150.000đ',
      unitNote: '/ tháng · Không ràng buộc dài hạn',
      turnaround: 'đều đặn theo tuần',
      ctaLabel: 'Đặt Combo Tháng →',
      revisionNote: 'Ưu tiên xử lý nhanh trong ngày cho khách thân thiết',
      features: [
        'Edit 12 video ngắn TikTok / Reels mỗi tháng (3 video/tuần)',
        'Chỉnh sửa & thiết kế 12 ảnh bài đăng / thumbnail đi kèm',
        'Cập nhật banner hoặc tin mới lên website 2 lần/tháng',
        'Làm mới 1 bộ slide báo cáo hoặc bán hàng ngắn (tối đa 10 slide)',
        'Trao đổi lịch ra bài & nhận file gọn qua một nhóm Zalo riêng',
      ],
    },
  ],
};

export const CHAT_PRESETS: ChatPreset[] = [
  {
    id: 'chat-web',
    prompt: 'Mình cần làm 1 landing page giới thiệu dịch vụ cá nhân',
    service: 'website',
    botReply:
      'Dạ mình nhận ngay! Với Landing Page giới thiệu dịch vụ, gói cơ bản 1.500.000đ đã bao gồm thiết kế chuẩn mobile, nút nhắn Zalo và hỗ trợ đưa web lên mạng miễn phí trong 3–5 ngày ạ.',
    specTitle: 'Landing Page Dịch Vụ Cá Nhân',
    estimatedPrice: '1.500.000đ',
    turnaround: '3 – 5 ngày',
    deliverables: [
      'Hero + giới thiệu thế mạnh & dự án mẫu',
      'Bảng giá dịch vụ minh bạch + nút đặt nhanh',
      'Form gửi yêu cầu tự động mở/copy sang Zalo',
      'Responsive mượt trên điện thoại & laptop',
    ],
    formatOutputs: ['Code React/HTML sạch', 'Link chạy thật HTTPS'],
  },
  {
    id: 'chat-video',
    prompt: 'Báo giá edit giúp mình 10 video TikTok bán hàng',
    service: 'video',
    botReply:
      'Gói 10 video ngắn dưới 60s hiện chỉ 1.200.000đ (120k/video, tiết kiệm 20% so với lẻ 150k). Mình làm sẵn bộ phụ đề & style màu đồng bộ cho kênh của bạn luôn nhé!',
    specTitle: 'Gói 10 Video Ngắn TikTok / Reels',
    estimatedPrice: '1.200.000đ',
    turnaround: '1 – 2 ngày / video',
    deliverables: [
      'Cắt nhịp nhanh giữ chân 3 giây đầu',
      'Phụ đề động tiếng Việt + hiệu ứng nhấn ý',
      'Chỉnh màu tươi tắn & lọc tạp âm giọng nói',
      'Tặng bìa cover đồng bộ cho cả 10 video',
    ],
    formatOutputs: ['MP4 9:16 1080p/4K', 'Không dính watermark'],
  },
  {
    id: 'chat-photo',
    prompt: 'Mình muốn retouch 15 ảnh sản phẩm để đăng shop',
    service: 'photo',
    botReply:
      'Gói 15 ảnh sản phẩm là 350.000đ trọn bộ ạ. Bạn gửi thử 2 ảnh trước qua Drive/Zalo, mình làm mẫu miễn phí tông màu để bạn duyệt rồi mới làm hết 15 tấm nha.',
    specTitle: 'Bộ 15 Ảnh Sản Phẩm Chuẩn Sàn TMĐT',
    estimatedPrice: '350.000đ',
    turnaround: '1 – 2 ngày',
    deliverables: [
      'Xóa bụi xước, nếp nhăn & cân ánh sáng sản phẩm',
      'Đồng bộ 1 tone màu sang trọng xuyên suốt bộ ảnh',
      'Tách nền trắng sạch hoặc nền màu pastel',
      'Xuất sẵn 2 cỡ 1:1 và 4:5 để đăng ngay',
    ],
    formatOutputs: ['JPG/PNG nét cao', 'Thư mục Drive gọn gàng'],
  },
  {
    id: 'chat-slide',
    prompt: 'Cuối tuần mình thuyết trình, cần làm 15 slide đẹp',
    service: 'slide',
    botReply:
      'Gói Slide Doanh Nghiệp / Bảo Vệ 15 slide giá 350.000đ, hoàn thành trong 2–3 ngày (hoặc nhận gấp 24h). Mình sẽ tóm gọn chữ, vẽ lại biểu đồ và thêm hiệu ứng chuyển cảnh mượt ạ.',
    specTitle: 'Bộ 15 Slide Thuyết Trình Chuyên Nghiệp',
    estimatedPrice: '350.000đ',
    turnaround: '2 – 3 ngày',
    deliverables: [
      'Biên tập chữ gọn gàng, dễ nhìn từ xa',
      'Vẽ lại biểu đồ số liệu & sơ đồ quy trình',
      'Font tiếng Việt chuẩn, không lỗi khi mở máy khác',
      'Hiệu ứng chuyển cảnh mượt mà, tinh tế',
    ],
    formatOutputs: ['File .pptx chỉnh sửa được', 'Bản PDF trình chiếu'],
  },
];

export const ESTIMATOR_CONFIG = {
  websiteTiers: [
    { id: 'landing', label: 'Landing Page (1 trang)', price: 1500000 },
    { id: 'service', label: 'Website Dịch Vụ (4–6 trang)', price: 3500000 },
    { id: 'custom', label: 'Web Bán Hàng / Tính năng riêng', price: 6500000 },
  ],
  videoUnit: { basePrice: 150000, bulkThreshold: 5, bulkPrice: 120000, min: 1, max: 20, label: 'Số lượng video ngắn (<60s)' },
  photoUnit: { basePrice: 30000, bulkThreshold: 10, bulkPrice: 23000, min: 3, max: 40, label: 'Số lượng ảnh cần retouch' },
  slideUnit: { basePrice: 25000, bulkThreshold: 15, bulkPrice: 22000, min: 10, max: 40, label: 'Số lượng slide thuyết trình' },
};

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}
