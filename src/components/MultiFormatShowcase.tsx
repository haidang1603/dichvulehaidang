import { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Presentation, Smartphone, Square } from 'lucide-react';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';
import type { CoreServiceType } from '../data/siteConfig.ts';

interface FormatSpec {
  id: string;
  label: string;
  ratioLabel: string;
  service: CoreServiceType;
  title: string;
  secondTitle: string;
  accent: string;
  widthClass: string;
  heightClass: string;
  icon: typeof Monitor;
}

const FORMAT_SPECS: FormatSpec[] = [
  {
    id: 'desktop',
    label: 'Desktop 16:10',
    ratioLabel: 'Website máy tính',
    service: 'website',
    title: 'Landing Page tối ưu chuyển đổi trên màn hình lớn',
    secondTitle: 'Website Dịch Vụ · Bảng giá & Form Zalo',
    accent: '#111111',
    widthClass: 'w-full max-w-[440px]',
    heightClass: 'h-[280px]',
    icon: Monitor,
  },
  {
    id: 'mobile',
    label: 'Mobile 9:16',
    ratioLabel: 'TikTok / Reels / Web Mobile',
    service: 'video',
    title: 'Video dọc 9:16 giữ trọn phụ đề trong vùng an toàn',
    secondTitle: 'Hiệu ứng hook 3 giây · Nhạc & SFX mượt',
    accent: '#EF4444',
    widthClass: 'w-[220px]',
    heightClass: 'h-[360px]',
    icon: Smartphone,
  },
  {
    id: 'social',
    label: 'Social 4:5',
    ratioLabel: 'Ảnh Feed / Sàn TMĐT',
    service: 'photo',
    title: 'Ảnh sản phẩm tách nền chuẩn kích thước Instagram & Shopee',
    secondTitle: 'Đồng bộ tone màu & ánh sáng sạch sẽ',
    accent: '#10B981',
    widthClass: 'w-[280px]',
    heightClass: 'h-[330px]',
    icon: Square,
  },
  {
    id: 'slide',
    label: 'Slide 16:9',
    ratioLabel: 'Máy chiếu & Màn hình họp',
    service: 'slide',
    title: 'Bố cục Pitch Deck sắc nét trên mọi máy chiếu',
    secondTitle: 'Hiệu ứng Morph chuyển cảnh mượt mà',
    accent: '#4F46E5',
    widthClass: 'w-full max-w-[440px]',
    heightClass: 'h-[260px]',
    icon: Presentation,
  },
];

export function MultiFormatShowcase() {
  const [activeId, setActiveId] = useState(FORMAT_SPECS[1].id);
  const [isPaused, setIsPaused] = useState(false);
  const current = FORMAT_SPECS.find((f) => f.id === activeId) ?? FORMAT_SPECS[0];

  return (
    <section className="border-t border-[#E5E5E7] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div>
            <h2 className="font-display display-tight text-4xl font-bold text-[#111111] sm:text-5xl">
              Chuẩn trên →
              <br />
              mọi khung hình
            </h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {FORMAT_SPECS.map((fmt) => {
                const Icon = fmt.icon;
                const active = fmt.id === activeId;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setActiveId(fmt.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'border border-[#E5E5E7] bg-[#F5F5F7] text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{fmt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Animated Device Bezel with Continuous Auto-Scroll Preview */}
          <div className="flex min-h-[380px] flex-1 items-center justify-center">
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className={`relative overflow-hidden rounded-3xl border-4 border-[#111111] bg-[#F5F5F7] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.18)] ${current.widthClass} ${current.heightClass}`}
            >
              {/* Auto-scrolling vertical reel inside device frame */}
              <div className="h-full w-full overflow-hidden rounded-2xl">
                <motion.div
                  key={current.id}
                  animate={isPaused ? undefined : { y: ['0%', '-50%'] }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="flex flex-col gap-3"
                >
                  <div className="h-56 shrink-0">
                    <ServiceMockupCard
                      category={current.service}
                      title={current.title}
                      accentColor={current.accent}
                      badge={current.label}
                      bare
                    />
                  </div>
                  <div className="h-56 shrink-0">
                    <ServiceMockupCard
                      category={current.service}
                      title={current.secondTitle}
                      accentColor={current.accent}
                      badge={current.ratioLabel}
                      bare
                    />
                  </div>
                  <div className="h-56 shrink-0">
                    <ServiceMockupCard
                      category={current.service}
                      title={current.title}
                      accentColor={current.accent}
                      badge={current.label}
                      bare
                    />
                  </div>
                  <div className="h-56 shrink-0">
                    <ServiceMockupCard
                      category={current.service}
                      title={current.secondTitle}
                      accentColor={current.accent}
                      badge={current.ratioLabel}
                      bare
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom-right editorial copy matching reference */}
        <div className="mt-10 flex justify-end">
          <div className="grid max-w-xl gap-6 text-sm leading-relaxed text-[#52525B] sm:grid-cols-2">
            <p>
              Website được căn chỉnh riêng cho màn hình điện thoại trước, đảm bảo chữ rõ ràng, nút bấm vừa ngón tay và không bị vỡ khung ngang.
            </p>
            <p>
              Video, ảnh và slide đều được xuất đúng tỉ lệ nền tảng bạn cần đăng (TikTok 9:16, Feed 4:5, Slide 16:9) nên không bị cắt mất nội dung.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
