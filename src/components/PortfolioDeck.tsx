import { useMemo, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import {
  PORTFOLIO_ITEMS,
  type CoreServiceType,
  type PortfolioItem,
} from '../data/siteConfig.ts';
import { KineticHeading } from './KineticHeading.tsx';
import { PortfolioWebGLStage } from './PortfolioWebGLStage.tsx';
import { ProjectModal } from './ProjectModal.tsx';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';

const FILTER_OPTIONS: { id: 'all' | CoreServiceType; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'website', label: 'Website' },
  { id: 'video', label: 'Edit Video' },
  { id: 'photo', label: 'Edit Ảnh' },
  { id: 'slide', label: 'Làm Slide' },
];

export function PortfolioDeck() {
  const [filter, setFilter] = useState<'all' | CoreServiceType>('all');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const morphTrackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: morphTrackRef,
    offset: ['start end', 'end end'],
  });

  const [stageLabel, setStageLabel] = useState('01 · Dải cong 3D');
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (p < 0.38) setStageLabel('01 · Dải cong 3D');
    else if (p < 0.7) setStageLabel('02 · Lưới phối cảnh Isometric');
    else setStageLabel('03 · Xòe bài 3D');
  });

  const headlineOpacity = useTransform(scrollYProgress, [0.55, 0.85], [0.28, 1]);
  const headlineY = useTransform(scrollYProgress, [0.55, 0.85], [22, 0]);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const showcaseSix = useMemo(() => PORTFOLIO_ITEMS.slice(0, 6), []);

  return (
    <section id="du-an" className="border-t border-[#E5E5E7] bg-[#F5F5F7]">
      {/* Desktop Real Three.js WebGL 3D Choreography: Curved Ribbon -> Isometric -> Fanned Deck */}
      <div
        ref={morphTrackRef}
        className="relative hidden h-[200vh] border-b border-[#E5E5E7] lg:block"
      >
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col items-center justify-between overflow-hidden px-8 py-8">
          <div className="relative z-20 flex w-full max-w-7xl items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              WebGL 3D · Chuyển động theo cuộn trang
            </span>
            <span className="rounded-full border border-[#E5E5E7] bg-white px-3.5 py-1 text-xs font-semibold text-[#111111] shadow-2xs">
              {stageLabel}
            </span>
          </div>

          <div className="relative flex-1 w-full max-w-7xl">
            <PortfolioWebGLStage
              items={showcaseSix}
              scrollProgress={scrollYProgress}
              onSelectItem={setActiveItem}
            />
          </div>

          <motion.div
            style={{ opacity: headlineOpacity, y: headlineY }}
            className="relative z-20 text-center"
          >
            <p className="font-display display-tight text-4xl font-bold text-[#111111]">
              Làm kỹ từng chi tiết.{' '}
              <span className="font-medium text-[#71717A]">Không (na ná nhau)</span>
            </p>
            <p className="mt-2 text-xs text-[#71717A]">
              Rê chuột hoặc bấm trực tiếp vào thẻ 3D để phóng lớn giao diện
            </p>
          </motion.div>
        </div>
      </div>

      {/* Interactive Category Filter & Visual-Only Grid */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              Sản phẩm thực tế
            </span>
            <KineticHeading
              as="h2"
              lines={[
                { text: 'Giao diện đã thực hiện.' },
                { text: 'Đủ 4 mảng dịch vụ', muted: true },
              ]}
              className="mt-3 text-4xl font-bold text-[#111111] sm:text-5xl"
            />
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Lọc giao diện theo dịch vụ"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(opt.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'border border-[#E5E5E7] bg-white text-[#71717A] hover:text-[#111111]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure Visual Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -8,
                rotateZ: idx % 2 === 0 ? -1 : 1,
                transition: { type: 'spring', stiffness: 280, damping: 20 },
              }}
              onClick={() => setActiveItem(item)}
              aria-label={`Phóng to giao diện ${item.categoryLabel}`}
              className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white p-1.5 text-left transition-shadow hover:border-[#111111]/30 hover:shadow-[0_24px_50px_-15px_rgba(0,0,0,0.14)]"
            >
              <ServiceMockupCard
                category={item.category}
                title={item.title}
                accentColor={item.accentColor}
                imageUrl={item.imageUrl}
                videoUrl={item.videoUrl}
                bare
                compact
              />
              {item.category === 'slide' && item.galleryImages && item.galleryImages.length > 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white shadow backdrop-blur-xs"
                >
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-xs bg-[#C43E1C] text-[8px] font-extrabold text-white">
                    P
                  </span>
                  <span className="tabular-nums">{item.galleryImages.length} slides</span>
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
      />
    </section>
  );
}
