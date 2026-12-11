import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { CHAT_PRESETS, SITE_INFO, type SelectedOrder } from '../data/siteConfig.ts';

interface ChatWorkflowDemoProps {
  onSelectOrder: (order: SelectedOrder) => void;
}

export function ChatWorkflowDemo({ onSelectOrder }: ChatWorkflowDemoProps) {
  const [selectedId, setSelectedId] = useState(CHAT_PRESETS[0].id);
  const [isTyping, setIsTyping] = useState(false);

  const activePreset =
    CHAT_PRESETS.find((item) => item.id === selectedId) ?? CHAT_PRESETS[0];

  useEffect(() => {
    setIsTyping(true);
    const timer = window.setTimeout(() => setIsTyping(false), 320);
    return () => window.clearTimeout(timer);
  }, [selectedId]);

  return (
    <section className="border-t border-[#E5E5E7] bg-[#F5F5F7] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
            Trao đổi nhanh như nhắn tin
          </span>
          <h2 className="font-display display-tight mt-3 text-4xl font-bold text-[#111111] sm:text-5xl">
            Nhắn một câu,
            <br />
            <span className="font-medium text-[#71717A]">ra ngay kế hoạch &amp; giá rõ ràng</span>
          </h2>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Zalo Chat Simulation Pane */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E5E5E7] bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#E5E5E7] pb-4">
              <div className="flex items-center gap-3">
                <img
                  src="/chat-avatar.jpg"
                  alt={SITE_INFO.brandName}
                  className="h-10 w-10 shrink-0 rounded-full border border-[#E5E5E7] object-cover"
                />
                <div>
                  <p className="font-display text-sm font-bold text-[#111111]">
                    {SITE_INFO.brandName} ↔ Zalo
                  </p>
                  <p className="tabular-nums text-[11px] text-emerald-600">
                    ● {SITE_INFO.zaloDisplay} · Phản hồi trong 15 phút
                  </p>
                </div>
              </div>
              <MessageCircle className="h-4 w-4 text-[#71717A]" />
            </div>

            <div className="my-5 flex-1 space-y-3">
              <div className="flex justify-end">
                <motion.div
                  key={`${activePreset.id}-user`}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-[85%] rounded-2xl rounded-br-xs bg-[#111111] px-4 py-2.5 text-xs leading-relaxed text-white"
                >
                  {activePreset.prompt}
                </motion.div>
              </div>

              <div className="flex justify-start">
                <AnimatePresence mode="wait">
                  {isTyping ? (
                    <motion.div
                      key="typing"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-xs border border-[#E5E5E7] bg-[#F5F5F7] px-4 py-3"
                      aria-label="Đang soạn trả lời"
                    >
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{
                            duration: 0.7,
                            repeat: Infinity,
                            delay: dot * 0.14,
                          }}
                          className="h-1.5 w-1.5 rounded-full bg-[#71717A]"
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${activePreset.id}-bot`}
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="max-w-[90%] rounded-2xl rounded-bl-xs border border-[#E5E5E7] bg-[#F5F5F7] px-4 py-3 text-xs leading-relaxed text-[#111111]"
                    >
                      {activePreset.botReply}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="border-t border-[#E5E5E7] pt-4">
              <p className="mb-2.5 text-[11px] font-medium text-[#71717A]">
                Bấm chọn mẫu câu hỏi để xem báo giá nhanh:
              </p>
              <div className="flex flex-wrap gap-2">
                {CHAT_PRESETS.map((preset) => {
                  const active = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedId(preset.id)}
                      className={`rounded-full px-3 py-1.5 text-left text-[11px] font-medium transition ${
                        active
                          ? 'bg-[#111111] text-white'
                          : 'border border-[#E5E5E7] bg-[#F5F5F7] text-[#52525B] hover:text-[#111111]'
                      }`}
                    >
                      {preset.prompt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Synced Project Spec Board */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E5E5E7] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E7] pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                    Bảng tóm tắt yêu cầu tự động
                  </span>
                  <motion.h3
                    key={activePreset.specTitle}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-display mt-1 text-2xl font-bold text-[#111111]"
                  >
                    {activePreset.specTitle}
                  </motion.h3>
                </div>

                <div className="rounded-2xl bg-[#F5F5F7] px-4 py-2 text-right">
                  <span className="block text-[10px] font-medium text-[#71717A]">
                    Chi phí dự kiến
                  </span>
                  <motion.span
                    key={activePreset.estimatedPrice}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="font-display tabular-nums block text-lg font-bold text-[#111111]"
                  >
                    {activePreset.estimatedPrice}
                  </motion.span>
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                    Hạng mục thực hiện
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activePreset.deliverables.map((item, idx) => (
                      <motion.li
                        key={`${activePreset.id}-${item}`}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.25 }}
                        className="flex items-start gap-2 text-sm text-[#111111]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#E5E5E7] bg-[#F5F5F7] p-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                      Thời gian bàn giao
                    </span>
                    <p className="font-display mt-1 text-lg font-bold text-[#111111]">
                      {activePreset.turnaround}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E5E5E7] bg-[#F5F5F7] p-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                      Định dạng nhận file
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {activePreset.formatOutputs.map((fmt) => (
                        <span
                          key={fmt}
                          className="rounded-full border border-[#E5E5E7] bg-white px-3 py-1 text-xs font-medium text-[#111111]"
                        >
                          {fmt}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E7] pt-5">
              <p className="text-xs text-[#71717A]">
                Thông tin này sẽ được điền sẵn vào form đặt dịch vụ bên dưới.
              </p>
              <button
                type="button"
                onClick={() =>
                  onSelectOrder({
                    service: activePreset.service,
                    packageName: activePreset.specTitle,
                    estimatedPrice: activePreset.estimatedPrice,
                    note: activePreset.prompt,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#27272A]"
              >
                <span>Dùng yêu cầu này để đặt</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
