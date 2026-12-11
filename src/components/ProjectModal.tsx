import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, ExternalLink, X } from 'lucide-react';
import type { PortfolioItem, SelectedOrder } from '../data/siteConfig.ts';
import { ServiceMockupCard } from './ServiceMockupCard.tsx';

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onSelectOrder: (order: SelectedOrder) => void;
}

export function ProjectModal({ item, onClose, onSelectOrder }: ProjectModalProps) {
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
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 grid w-full max-w-3xl gap-6 overflow-hidden rounded-3xl border border-[#E5E5E7] bg-white p-6 shadow-2xl sm:grid-cols-12 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết dự án"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E7] bg-white text-[#111111] transition hover:bg-[#F5F5F7]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="h-64 sm:col-span-5 sm:h-auto">
              <ServiceMockupCard
                category={item.category}
                title={item.title}
                accentColor={item.accentColor}
                badge={item.badge}
                imageUrl={item.imageUrl}
              />
            </div>

            <div className="flex flex-col justify-between sm:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-medium text-[#111111]">
                    {item.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#71717A]">
                    <Clock className="h-3.5 w-3.5" />
                    {item.turnaround}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display mt-3 text-2xl font-bold tracking-tight text-[#111111]"
                >
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#71717A]">
                  Khách hàng: {item.clientType} · {item.previewStats}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                  {item.summary}
                </p>

                <div className="mt-4 space-y-2 border-t border-[#E5E5E7] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                    Hạng mục đã bàn giao
                  </p>
                  {item.deliverables.map((deliv) => (
                    <div key={deliv} className="flex items-start gap-2 text-sm text-[#111111]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E7] pt-4">
                <div>
                  <span className="block text-[11px] font-medium text-[#71717A]">
                    Mức giá tham khảo
                  </span>
                  <span className="font-display tabular-nums text-xl font-bold text-[#111111]">
                    {item.priceRef}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E7] bg-[#F5F5F7] px-4 py-2.5 text-xs font-semibold text-[#111111] transition hover:border-[#111111] hover:bg-white"
                    >
                      <span>Xem web thực tế</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onSelectOrder({
                        service: item.category,
                        packageName: `Mẫu tương tự: ${item.title}`,
                        estimatedPrice: item.priceRef,
                        note: `Mình muốn làm dự án phong cách tương tự "${item.title}" (${item.categoryLabel}).`,
                      });
                      onClose();
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#27272A]"
                  >
                    <span>Đặt dự án tương tự</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
