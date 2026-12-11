import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO_ITEMS } from '../data/siteConfig.ts';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';

type EffectMode = 'off' | 'glow' | 'prism' | 'bend';

const EFFECT_MODES: { id: EffectMode; label: string }[] = [
  { id: 'off', label: 'Tắt' },
  { id: 'glow', label: 'Loé' },
  { id: 'prism', label: 'Lăng kính' },
  { id: 'bend', label: 'Uốn' },
];

export function VisualFXPlayground() {
  const [effect, setEffect] = useState<EffectMode>('bend');
  const [intensity, setIntensity] = useState(110);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 22 });

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const panels = [
    PORTFOLIO_ITEMS[0],
    PORTFOLIO_ITEMS[2],
    PORTFOLIO_ITEMS[4],
    PORTFOLIO_ITEMS[6],
    PORTFOLIO_ITEMS[1],
  ];

  const factor = intensity / 100;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section className="border-t border-[#E5E5E7] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              Chuyển động &amp; Hậu kỳ
            </span>
            <h2 className="font-display display-tight mt-3 text-4xl font-bold text-[#111111] sm:text-5xl">
              Uốn theo ý bạn
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#71717A]">
            Dù là hiệu ứng 3D trên website, chuyển cảnh trên video hay ánh sáng trên ảnh, bạn đều có thể điều chỉnh sắc độ ngay tại đây.
          </p>
        </div>

        {/* 3D Interactive Shader Showcase Container */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mt-10 overflow-hidden rounded-3xl border border-[#E5E5E7] bg-[#111111] px-4 py-16 sm:px-8 sm:py-20"
        >
          {/* Glow Mode volumetric radial bloom & light sweep */}
          {effect === 'glow' && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.5), rgba(59,130,246,0.28) 45%, transparent 72%)',
                  opacity: Math.min(1, 0.35 + factor * 0.45),
                }}
              />
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-35%', '135%'] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent blur-xl"
                style={{ opacity: Math.min(1, factor * 0.65) }}
              />
            </>
          )}

          {/* Prism Mode iridescent chromatic sweep */}
          {effect === 'prism' && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-30%', '120%'] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-400/20 to-fuchsia-500/20 blur-2xl"
              style={{ opacity: Math.min(1, factor * 0.7) }}
            />
          )}

          {/* Curved 3D gallery track with pointer tilt */}
          <motion.div
            className="relative z-10 mx-auto grid max-w-6xl grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5"
            style={{
              perspective: 1200,
              rotateX: effect === 'off' ? 0 : stageRotateX,
              rotateY: effect === 'off' ? 0 : stageRotateY,
              transformStyle: 'preserve-3d',
            }}
          >
            {panels.map((item, idx) => {
              const centerOffset = idx - 2;
              const rotateY = effect === 'bend' ? centerOffset * 13 * factor : 0;
              const translateZ = effect === 'bend' ? -Math.abs(centerOffset) * 28 * factor : 0;
              const translateY = effect === 'bend' ? Math.abs(centerOffset) * 11 * factor : 0;
              const cardScale = effect === 'bend' ? 1 - Math.abs(centerOffset) * 0.03 * factor : 1;

              const boxShadow =
                effect === 'glow'
                  ? `0 0 ${Math.round(34 * factor)}px rgba(255,255,255,${Math.min(0.55, 0.22 * factor)})`
                  : effect === 'prism'
                    ? `${Math.round(-8 * factor)}px 0 ${Math.round(16 * factor)}px rgba(239,68,68,0.55), ${Math.round(8 * factor)}px 0 ${Math.round(16 * factor)}px rgba(34,211,238,0.55)`
                    : '0 18px 36px rgba(0,0,0,0.35)';

              const prismOffset = Math.round(5 * factor);

              return (
                <div
                  key={item.id}
                  className={`relative aspect-video w-full transition-transform duration-300 ease-out ${
                    idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                  style={{
                    transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px) translateY(${translateY}px) scale(${cardScale})`,
                    boxShadow,
                    borderRadius: '0.75rem',
                  }}
                >
                  {/* RGB chromatic dispersion ghost borders in Prism mode */}
                  {effect === 'prism' && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl border border-red-500/60"
                        style={{ transform: `translate(${-prismOffset}px, 1px)` }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl border border-cyan-400/60"
                        style={{ transform: `translate(${prismOffset}px, -1px)` }}
                      />
                    </>
                  )}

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
              );
            })}
          </motion.div>

          {/* Floating Frosted Control Bar */}
          <div className="relative z-20 mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 backdrop-blur-md">
              {EFFECT_MODES.map((m) => {
                const active = effect === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setEffect(m.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-white text-[#111111]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}

              <div className="flex items-center gap-2.5 px-3 text-xs text-white/85">
                <span className="tabular-nums whitespace-nowrap">Mức độ {intensity}%</span>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={intensity}
                  disabled={effect === 'off'}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  aria-label="Điều chỉnh cường độ hiệu ứng"
                  className="h-1.5 w-24 cursor-pointer accent-white disabled:opacity-40"
                />
              </div>
            </div>

            <span className="text-xs text-white/55">
              Di chuyển chuột, chọn chế độ và kéo thanh mức độ để xem hiệu ứng thời gian thực
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
