import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, SITE_INFO, type PortfolioItem } from '../data/siteConfig.ts';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';

interface VortexSlot {
  x: number;
  y: number;
  z: number;
  rotateZ: number;
  rotateY: number;
  scale: number;
  depth: number;
}

const HERO_VORTEX_LAYOUT: VortexSlot[] = [
  { x: -335, y: -205, z: 30, rotateZ: -11, rotateY: 14, scale: 0.86, depth: 1.2 },
  { x: 335, y: -205, z: 30, rotateZ: 11, rotateY: -14, scale: 0.86, depth: 1.2 },
  { x: -118, y: -238, z: -20, rotateZ: -5, rotateY: 6, scale: 0.82, depth: 0.8 },
  { x: 118, y: -238, z: -20, rotateZ: 5, rotateY: -6, scale: 0.82, depth: 0.8 },
  { x: -345, y: 205, z: 40, rotateZ: -9, rotateY: 16, scale: 0.86, depth: 1.1 },
  { x: 345, y: 205, z: 40, rotateZ: 9, rotateY: -16, scale: 0.86, depth: 1.1 },
  { x: -122, y: 238, z: -15, rotateZ: 4, rotateY: 8, scale: 0.82, depth: 0.75 },
  { x: 122, y: 238, z: -15, rotateZ: -4, rotateY: -8, scale: 0.82, depth: 0.75 },
];

const QUICK_SERVICES = [
  { num: '01', label: 'Tạo Website', href: '#bang-gia' },
  { num: '02', label: 'Edit Video', href: '#bang-gia' },
  { num: '03', label: 'Edit Ảnh', href: '#bang-gia' },
  { num: '04', label: 'Làm Slide', href: '#bang-gia' },
];

interface VortexCardItemProps {
  item: PortfolioItem;
  slot: VortexSlot;
  index: number;
  scrollYProgress: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

function VortexCardItem({
  item,
  slot,
  index,
  scrollYProgress,
  pointerX,
  pointerY,
}: VortexCardItemProps) {
  const burstX = useTransform(scrollYProgress, [0, 0.85], [slot.x, slot.x * 1.55]);
  const burstY = useTransform(scrollYProgress, [0, 0.85], [slot.y, slot.y * 1.48]);
  const burstScale = useTransform(scrollYProgress, [0, 0.85], [slot.scale, slot.scale * 1.18]);
  const burstRotateZ = useTransform(scrollYProgress, [0, 0.85], [slot.rotateZ, slot.rotateZ * 1.6]);
  const burstOpacity = useTransform(scrollYProgress, [0, 0.65, 1], [0.96, 0.9, 0.15]);

  const parallaxX = useTransform(pointerX, (v) => v * 18 * slot.depth);
  const parallaxY = useTransform(pointerY, (v) => v * 14 * slot.depth);

  return (
    <motion.div
      style={{
        x: burstX,
        y: burstY,
        scale: burstScale,
        rotateZ: burstRotateZ,
        opacity: burstOpacity,
        zIndex: 10 + index,
      }}
      initial={{ opacity: 0, scale: 0.55 }}
      animate={{ opacity: 0.96, scale: slot.scale }}
      transition={{
        type: 'spring',
        stiffness: 95,
        damping: 18,
        delay: index * 0.045,
      }}
      className="absolute w-56 aspect-video"
    >
      <motion.div style={{ x: parallaxX, y: parallaxY }} className="h-full w-full">
        <motion.div
          animate={{
            y: [0, index % 2 === 0 ? -7 : 7, 0],
            rotateZ: [0, index % 2 === 0 ? 1.5 : -1.5, 0],
          }}
          transition={{
            duration: 4.5 + (index % 3) * 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-full w-full"
        >
          <ServiceMockupCard
            category={item.category}
            title={item.title}
            accentColor={item.accentColor}
            badge={item.badge}
            imageUrl={item.imageUrl}
            videoUrl={item.videoUrl}
            bare
            compact
            className="shadow-[0_20px_45px_-12px_rgba(0,0,0,0.16)]"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroVortex() {
  const containerRef = useRef<HTMLElement>(null);

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 120, damping: 22 });
  const pointerY = useSpring(rawPointerY, { stiffness: 120, damping: 22 });

  const stageRotateY = useTransform(pointerX, [-0.5, 0.5], [-5, 5]);
  const stageRotateX = useTransform(pointerY, [-0.5, 0.5], [4, -4]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const leftTextX = useTransform(scrollYProgress, [0, 0.8], [0, -70]);
  const rightTextX = useTransform(scrollYProgress, [0, 0.8], [0, 70]);
  const centerScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawPointerX.set(nx);
    rawPointerY.set(ny);
  };

  const handleMouseLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-white pt-24 pb-10"
    >
      {/* Subtle radial glow behind vortex */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,rgba(17,17,17,0.04)_42%,rgba(255,255,255,0)_72%)]"
      />

      {/* Top micro status bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E7] bg-[#F5F5F7] px-3 py-1 text-[11.5px] font-medium text-[#111111]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {SITE_INFO.brandName} · Zalo {SITE_INFO.zaloDisplay}
        </span>
        <span className="hidden text-xs font-medium text-[#71717A] sm:inline">
          Niêm yết giá rõ ràng · Làm việc trực tiếp 1-1
        </span>
      </div>

      {/* Main Split Headline + Floating 3D Vortex */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          style={{ scale: centerScale }}
          className="relative flex w-full flex-col items-center justify-center py-8 lg:py-40"
        >
          {/* Desktop split headline flanking the vortex */}
          <div className="relative z-30 flex w-full flex-col items-center justify-between gap-4 text-center lg:flex-row lg:text-left">
            <motion.h1
              style={{ x: leftTextX }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display display-tight text-4xl font-bold text-[#111111] sm:text-6xl lg:max-w-[340px] lg:text-[64px]"
            >
              Ý tưởng của bạn
            </motion.h1>

            {/* Center focal studio badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-30 my-4 flex flex-col items-center rounded-3xl border border-[#E5E5E7] bg-white/95 px-6 py-5 text-center shadow-[0_24px_60px_-15px_rgba(0,0,0,0.12)] backdrop-blur-md lg:my-0 lg:max-w-[310px]"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
                {SITE_INFO.brandName}
              </span>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#111111]">
                Thiết kế Website · Edit Video · Edit Ảnh · Làm Slide chỉn chu với mức giá hợp lý.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <a
                  href="#bang-gia"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#27272A]"
                >
                  <span>Xem bảng giá</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#thu-mau"
                  className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E7] bg-white px-4 py-2 text-xs font-medium text-[#111111] transition hover:bg-[#F5F5F7]"
                >
                  Thử tương tác
                </a>
              </div>
            </motion.div>

            <motion.p
              style={{ x: rightTextX }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display display-tight text-4xl font-bold text-[#111111] sm:text-6xl lg:max-w-[340px] lg:text-right lg:text-[64px]"
            >
              Để mình{' '}
              <span className="font-medium text-[#71717A]">(làm hết)</span>
            </motion.p>
          </div>

          {/* Floating 3D Radial Vortex Cards (Desktop) */}
          <motion.div
            aria-hidden="true"
            style={{
              perspective: 1200,
              rotateX: stageRotateX,
              rotateY: stageRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex"
          >
            {PORTFOLIO_ITEMS.slice(0, 8).map((item, idx) => (
              <VortexCardItem
                key={item.id}
                item={item}
                slot={HERO_VORTEX_LAYOUT[idx]}
                index={idx}
                scrollYProgress={scrollYProgress}
                pointerX={pointerX}
                pointerY={pointerY}
              />
            ))}
          </motion.div>

          {/* Mobile clean 2x2 showcase grid */}
          <div className="mt-6 grid w-full grid-cols-2 gap-3 lg:hidden">
            {PORTFOLIO_ITEMS.filter((_, idx) => idx % 2 === 0)
              .slice(0, 4)
              .map((item) => (
                <div key={item.id} className="aspect-video w-full">
                  <ServiceMockupCard
                    category={item.category}
                    title={item.title}
                    accentColor={item.accentColor}
                    badge={item.badge}
                    imageUrl={item.imageUrl}
                    videoUrl={item.videoUrl}
                    bare
                    compact
                  />
                </div>
              ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom 4-service editorial strip */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2 border-t border-[#E5E5E7] pt-5 sm:grid-cols-4 sm:gap-4">
          {QUICK_SERVICES.map((svc) => (
            <a
              key={svc.num}
              href={svc.href}
              className="group flex items-center justify-between rounded-xl px-2 py-1.5 transition hover:bg-[#F5F5F7]"
            >
              <div className="flex items-center gap-2.5">
                <span className="tabular-nums text-xs font-medium text-[#A1A1AA]">
                  {svc.num}
                </span>
                <span className="font-display text-sm font-semibold text-[#111111]">
                  {svc.label}
                </span>
              </div>
              <ArrowDown className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform group-hover:translate-y-0.5 group-hover:text-[#111111]" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
