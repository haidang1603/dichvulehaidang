import { useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  type CoreServiceType,
  type PortfolioItem,
  type SelectedOrder,
} from '../data/siteConfig.ts';
import { ProjectModal } from './ProjectModal.tsx';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';

interface PortfolioDeckProps {
  onSelectOrder: (order: SelectedOrder) => void;
}

const FILTER_OPTIONS: { id: 'all' | CoreServiceType; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'website', label: 'Website' },
  { id: 'video', label: 'Edit Video' },
  { id: 'photo', label: 'Edit Ảnh' },
  { id: 'slide', label: 'Làm Slide' },
];

interface MorphCardProps {
  item: PortfolioItem;
  index: number;
  scrollYProgress: MotionValue<number>;
  onSelect: (item: PortfolioItem) => void;
}

function ScrollMorphCard({ item, index, scrollYProgress, onSelect }: MorphCardProps) {
  // Phase 1 (0 -> 0.38): Curved 3D Ribbon
  const ribbonX = (index - 2.5) * 185;
  const ribbonY = Math.pow(index - 2.5, 2) * 14 - 40;
  const ribbonRotY = (index - 2.5) * -10;
  const ribbonRotZ = (index - 2.5) * 2.5;

  // Phase 2 (0.38 -> 0.72): Isometric 3x2 Perspective Grid
  const col = index % 3;
  const row = Math.floor(index / 3);
  const isoX = (col - 1) * 235 + (row === 1 ? 35 : -35);
  const isoY = (row - 0.5) * 185;

  // Phase 3 (0.72 -> 1.0): Centered Fanned Card Deck behind headline
  const fanX = (index - 2.5) * 58;
  const fanY = Math.abs(index - 2.5) * 14 + 28;
  const fanRotZ = (index - 2.5) * 7.2;

  const x = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [ribbonX, isoX, fanX, fanX]);
  const y = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [ribbonY, isoY, fanY, fanY]);
  const rotateY = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [ribbonRotY, -12, 0, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [4, 16, 0, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [ribbonRotZ, -6, fanRotZ, fanRotZ]);
  const scale = useTransform(scrollYProgress, [0, 0.38, 0.72, 1], [0.95, 0.92, 0.96, 0.96]);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(item)}
      style={{
        x,
        y,
        rotateY,
        rotateX,
        rotateZ,
        scale,
        zIndex: 10 + index,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.06, y: -12 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      aria-label={`Xem chi tiết ${item.title}`}
      className="absolute h-48 w-56 cursor-pointer rounded-2xl border border-black/10 bg-white p-1.5 text-left shadow-[0_24px_55px_-14px_rgba(0,0,0,0.16)] focus-visible:ring-2 focus-visible:ring-[#111111]"
    >
      <ServiceMockupCard
        category={item.category}
        title={item.title}
        accentColor={item.accentColor}
        badge={item.badge}
        imageUrl={item.imageUrl}
        compact
      />
    </motion.button>
  );
}

export function PortfolioDeck({ onSelectOrder }: PortfolioDeckProps) {
  const [filter, setFilter] = useState<'all' | CoreServiceType>('all');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const morphTrackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: morphTrackRef,
    offset: ['start end', 'end end'],
  });

  const [stageLabel, setStageLabel] = useState('01 · Dải thẻ 3D');
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (p < 0.38) setStageLabel('01 · Dải thẻ 3D');
    else if (p < 0.72) setStageLabel('02 · Lưới phối cảnh Isometric');
    else setStageLabel('03 · Xòe bài thủ công');
  });

  const headlineOpacity = useTransform(scrollYProgress, [0.58, 0.85], [0.25, 1]);
  const headlineY = useTransform(scrollYProgress, [0.58, 0.85], [24, 0]);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const showcaseSix = PORTFOLIO_ITEMS.slice(0, 6);

  return (
    <section id="du-an" className="border-t border-[#E5E5E7] bg-[#F5F5F7]">
      {/* Desktop Scroll-Driven 3D Choreography: Ribbon -> Isometric Grid -> Fanned Deck */}
      <div
        ref={morphTrackRef}
        className="relative hidden h-[175vh] border-b border-[#E5E5E7] lg:block"
      >
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col items-center justify-between overflow-hidden px-8 py-12">
          <div className="flex w-full max-w-7xl items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              Chuyển động 3D theo cuộn trang
            </span>
            <span className="rounded-full border border-[#E5E5E7] bg-white px-3.5 py-1 text-xs font-semibold text-[#111111] shadow-2xs">
              {stageLabel}
            </span>
          </div>

          {/* 3D Morph Stage */}
          <div
            className="relative flex flex-1 w-full max-w-6xl items-center justify-center"
            style={{ perspective: 1300 }}
          >
            {showcaseSix.map((item, idx) => (
              <ScrollMorphCard
                key={item.id}
                item={item}
                index={idx}
                scrollYProgress={scrollYProgress}
                onSelect={setActiveItem}
              />
            ))}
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
              Bấm vào bất kỳ thẻ dự án nào để xem chi tiết hạng mục &amp; giá tham khảo
            </p>
          </motion.div>
        </div>
      </div>

      {/* Interactive Category Filter & Project Grid (All viewports) */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              Sản phẩm thực tế
            </span>
            <h2 className="font-display display-tight mt-3 text-4xl font-bold text-[#111111] sm:text-5xl">
              Dự án theo yêu cầu.
              <br />
              <span className="font-medium text-[#71717A]">Đủ 4 mảng dịch vụ</span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Lọc dự án theo dịch vụ"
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

        {/* Interactive Perspective Fanned Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                rotateZ: idx % 2 === 0 ? -1.2 : 1.2,
                transition: { type: 'spring', stiffness: 280, damping: 20 },
              }}
              onClick={() => setActiveItem(item)}
              className="group flex flex-col rounded-2xl border border-[#E5E5E7] bg-white p-4 text-left transition-shadow hover:border-[#111111]/30 hover:shadow-[0_24px_50px_-15px_rgba(0,0,0,0.12)]"
            >
              <div className="h-44 w-full overflow-hidden rounded-xl">
                <ServiceMockupCard
                  category={item.category}
                  title={item.title}
                  accentColor={item.accentColor}
                  badge={item.badge}
                  imageUrl={item.imageUrl}
                  compact
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                      {item.categoryLabel}
                    </span>
                    <span className="tabular-nums text-[11px] font-medium text-[#71717A]">
                      {item.turnaround}
                    </span>
                  </div>
                  <h3 className="font-display mt-1.5 text-base font-bold text-[#111111] group-hover:underline">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#71717A]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E5E5E7] pt-3">
                  <span className="tabular-nums text-xs font-bold text-[#111111]">
                    {item.priceRef}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#71717A] group-hover:text-[#111111]">
                    Xem chi tiết
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onSelectOrder={onSelectOrder}
      />
    </section>
  );
}
