import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ChevronLeft, ChevronRight, Monitor, Presentation, Smartphone, Square } from 'lucide-react';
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

const SLIDE_DECK_IMAGES = [
  '/portfolio/slide-moi-truong-1.png',
  '/portfolio/slide-moi-truong-2.png',
  '/portfolio/slide-moi-truong-3.png',
  '/portfolio/slide-moi-truong-4.png',
  '/portfolio/slide-moi-truong-5.png',
];

const pptxPreviewVariants: Variants = {
  enter: (dir: number) => ({
    x: `${(dir >= 0 ? 1 : -1) * 18}%`,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) => ({
    x: `${(dir >= 0 ? 1 : -1) * -14}%`,
    opacity: 0,
    scale: 1.02,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  }),
};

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
    widthClass: 'w-full max-w-[460px]',
    heightClass: 'h-[270px]',
    icon: Presentation,
  },
];

export function MultiFormatShowcase() {
  const [activeId, setActiveId] = useState(FORMAT_SPECS[1].id);
  const [isPaused, setIsPaused] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const current = FORMAT_SPECS.find((f) => f.id === activeId) ?? FORMAT_SPECS[0];

  useEffect(() => {
    if (activeId !== 'slide' || isPaused) return;
    const timer = window.setInterval(() => {
      setSlideDir(1);
      setSlideIdx((prev) => (prev + 1) % SLIDE_DECK_IMAGES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [activeId, isPaused, slideIdx]);

  const goPrevSlide = () => {
    setSlideDir(-1);
    setSlideIdx((prev) => (prev - 1 + SLIDE_DECK_IMAGES.length) % SLIDE_DECK_IMAGES.length);
  };

  const goNextSlide = () => {
    setSlideDir(1);
    setSlideIdx((prev) => (prev + 1) % SLIDE_DECK_IMAGES.length);
  };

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

          {/* Center Animated Device Bezel */}
          <div className="flex min-h-[380px] flex-1 items-center justify-center">
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className={`relative overflow-hidden rounded-3xl border-4 border-[#111111] bg-[#F5F5F7] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.18)] ${current.widthClass} ${current.heightClass}`}
            >
              {activeId === 'slide' ? (
                <div
                  onClick={goNextSlide}
                  title="Bấm trực tiếp để qua slide tiếp theo"
                  className="group relative h-full w-full cursor-pointer overflow-hidden rounded-2xl bg-black select-none"
                >
                  <AnimatePresence initial={false} custom={slideDir}>
                    <motion.div
                      key={SLIDE_DECK_IMAGES[slideIdx]}
                      custom={slideDir}
                      variants={pptxPreviewVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 h-full w-full"
                    >
                      <img
                        src={SLIDE_DECK_IMAGES[slideIdx]}
                        alt={`Slide mẫu ${slideIdx + 1}`}
                        draggable={false}
                        className="h-full w-full object-contain object-center"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    aria-label="Slide trước"
                    onClick={(e) => {
                      e.stopPropagation();
                      goPrevSlide();
                    }}
                    className="absolute left-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white opacity-0 shadow backdrop-blur-xs transition group-hover:opacity-100 hover:bg-black/75"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Slide tiếp theo"
                    onClick={(e) => {
                      e.stopPropagation();
                      goNextSlide();
                    }}
                    className="absolute right-2.5 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white opacity-0 shadow backdrop-blur-xs transition group-hover:opacity-100 hover:bg-black/75"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 tabular-nums text-[10px] font-semibold text-white backdrop-blur-xs">
                    0{slideIdx + 1} / 0{SLIDE_DECK_IMAGES.length}
                  </span>

                  {!isPaused && (
                    <motion.div
                      key={`showcase-progress-${slideIdx}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 3, ease: 'linear' }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2.5px] origin-left bg-[#C43E1C]"
                    />
                  )}
                </div>
              ) : (
                /* Auto-scrolling vertical reel inside device frame */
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
              )}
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
