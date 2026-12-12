import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { PortfolioItem } from '../data/siteConfig.ts';
import { PptxSlideViewer } from './PptxSlideViewer.tsx';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const images = item?.galleryImages?.length
    ? item.galleryImages
    : item?.imageUrl
      ? [item.imageUrl]
      : [];

  const isPptxSlide = item?.category === 'slide' && images.length > 0;

  useEffect(() => {
    setSlideIdx(0);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const prevActive = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();

    if (isPptxSlide) {
      return () => {
        prevActive?.focus();
      };
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        setSlideIdx((prev) => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        setSlideIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      prevActive?.focus();
    };
  }, [item, images.length, isPptxSlide, onClose]);

  const activeImage = images[slideIdx] ?? item?.imageUrl;

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={isPptxSlide ? 'Trình chiếu slide PowerPoint' : 'Xem giao diện sản phẩm'}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className={`relative z-10 w-full overflow-hidden shadow-2xl ${
              isPptxSlide
                ? 'max-w-5xl rounded-2xl bg-black p-0'
                : 'max-w-4xl rounded-3xl border border-[#E5E5E7] bg-white p-2.5'
            }`}
          >
            {isPptxSlide ? (
              <PptxSlideViewer
                images={images}
                accentColor={item.accentColor}
                onClose={onClose}
              />
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng xem giao diện"
                  className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E7] bg-white/95 text-[#111111] shadow-md backdrop-blur-xs transition hover:bg-[#F5F5F7]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#111111]">
                  {item.videoUrl ? (
                    <video
                      key={item.videoUrl}
                      src={item.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full bg-[#111111] object-contain"
                    />
                  ) : (
                    <ServiceMockupCard
                      category={item.category}
                      title={item.title}
                      accentColor={item.accentColor}
                      imageUrl={activeImage}
                      bare
                    />
                  )}

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Slide trước"
                        onClick={() =>
                          setSlideIdx((prev) => (prev - 1 + images.length) % images.length)
                        }
                        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#111111] shadow-md backdrop-blur-xs transition hover:bg-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        aria-label="Slide tiếp theo"
                        onClick={() => setSlideIdx((prev) => (prev + 1) % images.length)}
                        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#111111] shadow-md backdrop-blur-xs transition hover:bg-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 backdrop-blur-xs">
                        {images.map((img, idx) => (
                          <button
                            key={img}
                            type="button"
                            aria-label={`Chọn trang ${idx + 1}`}
                            onClick={() => setSlideIdx(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === slideIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#111111]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xs transition hover:bg-[#111111]"
                  >
                    <span>Mở trang</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
