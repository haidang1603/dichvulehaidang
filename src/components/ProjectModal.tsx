import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import type { PortfolioItem } from '../data/siteConfig.ts';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevActive = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      prevActive?.focus();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
            aria-label="Xem giao diện sản phẩm"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-[#E5E5E7] bg-white p-2.5 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng xem giao diện"
              className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E7] bg-white/95 text-[#111111] shadow-md backdrop-blur-xs transition hover:bg-[#F5F5F7]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <ServiceMockupCard
                category={item.category}
                title={item.title}
                accentColor={item.accentColor}
                imageUrl={item.imageUrl}
                bare
              />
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
