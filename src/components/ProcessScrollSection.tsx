import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, PROCESS_STEPS } from '../data/siteConfig.ts';
import { KineticHeading } from './KineticHeading.tsx';
import { ProcessWebGLWheel } from './ProcessWebGLWheel.tsx';

export function ProcessScrollSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const manualLockUntilRef = useRef(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (Date.now() < manualLockUntilRef.current) return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIdx(idx);
            }
          });
        },
        { rootMargin: '-42% 0px -42% 0px', threshold: 0.1 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const currentStep = PROCESS_STEPS[activeIdx];
  const showcaseItems = useMemo(
    () => [
      PORTFOLIO_ITEMS[0],
      PORTFOLIO_ITEMS[2],
      PORTFOLIO_ITEMS[4],
      PORTFOLIO_ITEMS[6],
    ],
    [],
  );

  return (
    <section id="quy-trinh" className="border-t border-[#E5E5E7] bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
            Quy trình gọn 1-1
          </span>
          <KineticHeading
            as="h2"
            lines={[
              { text: 'Từ lúc nhắn tin' },
              { text: 'tới khi nhận file gốc', muted: true },
            ]}
            className="mt-3 text-4xl font-bold text-[#111111] sm:text-5xl"
          />
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          {/* Left Typographic List with layoutId sliding arrow */}
          <div className="space-y-3 lg:col-span-6">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => {
                    manualLockUntilRef.current = Date.now() + 700;
                    setActiveIdx(idx);
                  }}
                  className={`group block w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#111111]/15 bg-[#F5F5F7]'
                      : 'border-transparent bg-transparent hover:bg-[#F5F5F7]/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`tabular-nums text-xs font-semibold transition-colors ${
                        isActive ? 'text-[#111111]' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`font-display flex items-center gap-2 text-2xl font-bold tracking-tight transition-all sm:text-3xl ${
                        isActive
                          ? 'translate-x-0.5 text-[#111111]'
                          : 'text-[#A1A1AA] group-hover:text-[#71717A]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="process-active-arrow"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="inline-flex"
                        >
                          <ArrowRight className="h-5 w-5 shrink-0" />
                        </motion.span>
                      )}
                      {step.title}
                    </span>
                  </div>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-2.5 pl-7"
                    >
                      <p className="text-sm font-medium text-[#111111]">{step.shortNote}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#71717A]">{step.detail}</p>
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Three.js WebGL 3D Morphing Orbital Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="relative h-[400px] overflow-hidden rounded-3xl border border-[#E5E5E7] bg-[#F5F5F7] sm:h-[440px]">
              <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full border border-[#E5E5E7] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] shadow-2xs">
                <span className="tabular-nums font-bold">{currentStep.number}</span>
                <span className="text-[#71717A]">·</span>
                <span>{currentStep.title}</span>
              </div>

              <ProcessWebGLWheel items={showcaseItems} mode={currentStep.clusterMode} />

              <p className="pointer-events-none absolute bottom-4 right-5 z-20 text-[11px] font-medium text-[#71717A]">
                Bấm từng bước bên trái để xem cách phối hợp
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
