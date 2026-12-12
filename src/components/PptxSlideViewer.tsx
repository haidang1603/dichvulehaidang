import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  MousePointer2,
  Pause,
  Play,
  X,
} from 'lucide-react';

export type PptxTransitionType = 'morph' | 'push' | 'fade' | 'zoom';

interface PptxSlideViewerProps {
  images: string[];
  accentColor?: string;
  onClose: () => void;
}

interface SlideMotionCustom {
  direction: number;
  transitionType: PptxTransitionType;
}

const TRANSITION_OPTIONS: { id: PptxTransitionType; label: string }[] = [
  { id: 'morph', label: 'Morph' },
  { id: 'push', label: 'Push' },
  { id: 'fade', label: 'Fade' },
  { id: 'zoom', label: 'Zoom' },
];

const slideVariants: Variants = {
  enter: (custom: SlideMotionCustom) => {
    const dir = custom.direction >= 0 ? 1 : -1;
    switch (custom.transitionType) {
      case 'push':
        return { x: `${dir * 100}%`, opacity: 1, scale: 1 };
      case 'fade':
        return { x: 0, opacity: 0, scale: 1 };
      case 'zoom':
        return { x: 0, opacity: 0, scale: dir > 0 ? 0.92 : 1.08 };
      case 'morph':
      default:
        return { x: `${dir * 12}%`, opacity: 0, scale: 0.97 };
    }
  },
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (custom: SlideMotionCustom) => {
    const dir = custom.direction >= 0 ? 1 : -1;
    switch (custom.transitionType) {
      case 'push':
        return {
          x: `${dir * -100}%`,
          opacity: 1,
          scale: 1,
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        };
      case 'fade':
        return {
          x: 0,
          opacity: 0,
          scale: 1,
          transition: { duration: 0.32, ease: 'easeOut' },
        };
      case 'zoom':
        return {
          x: 0,
          opacity: 0,
          scale: dir > 0 ? 1.06 : 0.94,
          transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
        };
      case 'morph':
      default:
        return {
          x: `${dir * -10}%`,
          opacity: 0,
          scale: 1.02,
          transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
        };
    }
  },
};

export function PptxSlideViewer({
  images,
  accentColor = '#C43E1C',
  onClose,
}: PptxSlideViewerProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [transitionType, setTransitionType] = useState<PptxTransitionType>('morph');
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [laserEnabled, setLaserEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const laserDotRef = useRef<HTMLDivElement>(null);

  const totalSlides = images.length;
  const activeImage = images[slideIdx] ?? images[0];

  const goToSlide = useCallback(
    (nextIdx: number, explicitDir?: number) => {
      if (totalSlides <= 0) return;
      const wrapped = ((nextIdx % totalSlides) + totalSlides) % totalSlides;
      setDirection((prevDir) => {
        if (typeof explicitDir === 'number') return explicitDir;
        if (wrapped === slideIdx) return prevDir;
        return wrapped > slideIdx ? 1 : -1;
      });
      setSlideIdx(wrapped);
    },
    [slideIdx, totalSlides],
  );

  const goNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(1);
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(-1);
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Preload all slide images so transitions never flash
  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [images]);

  // Reset index if images prop changes
  useEffect(() => {
    setSlideIdx(0);
    setDirection(1);
  }, [images]);

  // Auto-play timer (3.5s per slide)
  useEffect(() => {
    if (!isAutoPlaying || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setSlideIdx((prev) => (prev + 1) % totalSlides);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, totalSlides, slideIdx]);

  // Sync fullscreen state & exit safely on unmount
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      if (document.fullscreenElement === containerRef.current) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        await el.requestFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen rejections (e.g., unsupported or blocked)
    }
  }, []);

  // PowerPoint Slide Show keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === ' ' ||
        e.key === 'Enter'
      ) {
        e.preventDefault();
        goNext();
      } else if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageUp' ||
        e.key === 'Backspace'
      ) {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0, -1);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1, 1);
      } else if (e.key === 'F5' || e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setLaserEnabled((prev) => !prev);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (document.fullscreenElement === containerRef.current) {
          document.exitFullscreen().catch(() => {});
          return;
        }
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [goNext, goPrev, goToSlide, onClose, toggleFullscreen, totalSlides]);

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (totalSlides <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    if (relX < rect.width * 0.25) {
      goPrev();
    } else {
      goNext();
    }
  };

  const handleLaserMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const dot = laserDotRef.current;
    if (!dot || !laserEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    dot.style.opacity = '1';
    dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  const handleLaserLeave = () => {
    if (laserDotRef.current) {
      laserDotRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={containerRef}
      className={`group relative select-none overflow-hidden bg-black ${
        isFullscreen ? 'flex h-screen w-screen items-center justify-center' : 'aspect-video w-full'
      }`}
    >
      {/* Full-bleed 16:9 Slide Show Stage */}
      <div
        onClick={handleStageClick}
        onPointerMove={handleLaserMove}
        onPointerLeave={handleLaserLeave}
        className={`relative overflow-hidden bg-black ${
          isFullscreen ? 'aspect-video w-full max-h-screen max-w-[177.78vh]' : 'h-full w-full'
        } ${laserEnabled ? 'cursor-none' : totalSlides > 1 ? 'cursor-pointer' : 'cursor-default'}`}
      >
        <AnimatePresence initial={false} custom={{ direction, transitionType }}>
          <motion.div
            key={`${activeImage}-${slideIdx}`}
            custom={{ direction, transitionType }}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 h-full w-full bg-black"
          >
            <img
              src={activeImage}
              alt={`Slide ${slideIdx + 1} / ${totalSlides}`}
              draggable={false}
              className="h-full w-full object-contain object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Auto-play thin progress bar along bottom edge */}
        {isAutoPlaying && totalSlides > 1 && (
          <motion.div
            key={`autoplay-bar-${slideIdx}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.5, ease: 'linear' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left"
            style={{ backgroundColor: accentColor }}
          />
        )}

        {/* PowerPoint Red Laser Pointer */}
        {laserEnabled && (
          <div
            ref={laserDotRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-30 h-3.5 w-3.5 rounded-full bg-red-500 opacity-0 ring-4 ring-red-500/30 shadow-[0_0_16px_4px_rgba(239,68,68,0.85)] transition-opacity duration-150"
          />
        )}
      </div>

      {/* Subtle edge prev/next buttons on hover */}
      {totalSlides > 1 && (
        <>
          <button
            type="button"
            aria-label="Slide trước"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white opacity-0 shadow-md backdrop-blur-md transition group-hover:opacity-100 hover:bg-black/75 focus:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Slide tiếp theo"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white opacity-0 shadow-md backdrop-blur-md transition group-hover:opacity-100 hover:bg-black/75 focus:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {/* Top-right floating Close button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Đóng trình chiếu"
        title="Đóng (Esc)"
        className="absolute right-3.5 top-3.5 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/85 backdrop-blur-md transition hover:bg-black/75 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Bottom-left translucent PowerPoint Slide Show HUD */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-3.5 left-3.5 z-30 flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2.5 py-1.5 text-white opacity-90 shadow-xl backdrop-blur-md transition-opacity md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100"
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Slide trước"
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="px-1.5 tabular-nums text-[11px] font-semibold text-white/95">
          {slideIdx + 1} / {totalSlides}
        </span>
        <button
          type="button"
          onClick={goNext}
          aria-label="Slide tiếp theo"
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <span className="mx-1 h-3.5 w-px bg-white/20" />

        <div className="hidden items-center gap-0.5 sm:flex" role="group" aria-label="Hiệu ứng chuyển slide">
          {TRANSITION_OPTIONS.map((opt) => {
            const active = transitionType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTransitionType(opt.id)}
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium transition ${
                  active
                    ? 'bg-white text-[#111111]'
                    : 'text-white/75 hover:bg-white/15 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <span className="mx-1 hidden h-3.5 w-px bg-white/20 sm:inline-block" />

        <button
          type="button"
          onClick={() => setIsAutoPlaying((v) => !v)}
          aria-label={isAutoPlaying ? 'Tạm dừng tự chạy' : 'Tự chạy slide'}
          title={isAutoPlaying ? 'Tạm dừng tự chạy' : 'Tự chạy slide'}
          aria-pressed={isAutoPlaying}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
            isAutoPlaying ? 'bg-[#C43E1C] text-white' : 'text-white/85 hover:bg-white/15'
          }`}
        >
          {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => setLaserEnabled((v) => !v)}
          aria-label="Bật tắt bút laser"
          title="Bút Laser (L)"
          aria-pressed={laserEnabled}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
            laserEnabled ? 'bg-red-500 text-white' : 'text-white/85 hover:bg-white/15'
          }`}
        >
          <MousePointer2 className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => void toggleFullscreen()}
          aria-label={isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
          title={isFullscreen ? 'Thu nhỏ (Esc)' : 'Toàn màn hình (F5)'}
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 hover:text-white"
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
