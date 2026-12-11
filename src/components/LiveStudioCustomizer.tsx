import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import {
  THEME_SWATCHES,
  type CoreServiceType,
  type SelectedOrder,
} from '../data/siteConfig.ts';

interface LiveStudioCustomizerProps {
  onSelectOrder: (order: SelectedOrder) => void;
}

const STUDIO_MODES: { id: CoreServiceType; label: string; tag: string }[] = [
  { id: 'website', label: 'Website', tag: 'Thử chữ & màu' },
  { id: 'video', label: 'Edit Video', tag: 'Player & Sub' },
  { id: 'photo', label: 'Edit Ảnh', tag: 'Kéo Before/After' },
  { id: 'slide', label: 'Làm Slide', tag: 'Lật Pitch Deck' },
];

const MINI_SLIDES = [
  {
    kicker: '01 · Vấn đề & Cơ hội',
    heading: 'Khách hàng lướt qua rất nhanh nếu thiếu điểm nhấn',
    metric: '3 giây',
    metricLabel: 'Thời gian giữ chân đầu tiên',
  },
  {
    kicker: '02 · Giải pháp trình bày',
    heading: 'Cô đọng dữ liệu thành bố cục gọn, dễ đọc từ xa',
    metric: '+140%',
    metricLabel: 'Tỷ lệ ghi nhớ thông điệp',
  },
  {
    kicker: '03 · Bàn giao chuẩn chỉnh',
    heading: 'File .pptx chỉnh sửa tự do, không lỗi font tiếng Việt',
    metric: '2 – 3 ngày',
    metricLabel: 'Thời gian hoàn thiện trọn bộ',
  },
];

export function LiveStudioCustomizer({ onSelectOrder }: LiveStudioCustomizerProps) {
  const [mode, setMode] = useState<CoreServiceType>('website');
  const [swatch, setSwatch] = useState(THEME_SWATCHES[0]);
  const [webHeadline, setWebHeadline] = useState('Thương hiệu của bạn, lên hình thật sắc nét');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoTime, setVideoTime] = useState(14);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [lutTone, setLutTone] = useState<'natural' | 'warm' | 'cinema'>('cinema');
  const [comparePos, setComparePos] = useState(52);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);

  useEffect(() => {
    if (!isVideoPlaying) return;
    const timer = window.setInterval(() => {
      setVideoTime((t) => (t >= 30 ? 0 : t + 1));
    }, 350);
    return () => window.clearInterval(timer);
  }, [isVideoPlaying]);

  const activeSlide = MINI_SLIDES[slideIdx];

  const handleOrderThisStyle = () => {
    const modeLabel = STUDIO_MODES.find((m) => m.id === mode)?.label ?? 'Dịch vụ';
    onSelectOrder({
      service: mode,
      packageName: `Thử mẫu ${modeLabel} — Tone ${swatch.name}`,
      estimatedPrice: 'Theo bảng giá niêm yết',
      note: `Mình thích tone màu "${swatch.name}" (${swatch.hex}) từ mục Thử mẫu cho dịch vụ ${modeLabel}.`,
    });
  };

  return (
    <section id="thu-mau" className="border-t border-[#E5E5E7] bg-[#F5F5F7] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
            Tương tác trực tiếp
          </span>
          <h2 className="font-display display-tight mt-3 text-4xl font-bold text-[#111111] sm:text-5xl">
            Chạm thử ngay
            <br />
            <span className="font-medium text-[#71717A]">trước khi đặt làm</span>
          </h2>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Interactive Preview Stage */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E5E7] bg-white p-4 shadow-sm sm:p-6 lg:col-span-7">
            {/* Viewport Stage with AnimatePresence morphing */}
            <div className="relative flex min-h-[340px] flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E7]">
              <AnimatePresence mode="wait">
                {mode === 'website' && (
                  <motion.div
                    key="stage-website"
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex h-full flex-1 flex-col justify-between overflow-hidden p-6 transition-colors duration-300"
                    style={{ backgroundColor: swatch.surface, color: swatch.textOn }}
                  >
                    {/* Subtle color ripple */}
                    <motion.div
                      key={swatch.id}
                      initial={{ scale: 0.2, opacity: 0.45 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ duration: 0.65, ease: 'easeOut' }}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30"
                    />

                    <div className="relative z-10 flex items-center justify-between text-xs opacity-80">
                      <span className="font-display font-bold">lehaidang.vn</span>
                      <div className="flex gap-3">
                        <span>Dịch vụ</span>
                        <span>Bảng giá</span>
                      </div>
                    </div>
                    <div className="relative z-10 my-auto py-6">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium">
                        <Sparkles className="h-3 w-3" />
                        Bản xem trước Website
                      </span>
                      <h3 className="font-display mt-4 max-w-md text-2xl font-bold leading-tight sm:text-3xl">
                        {webHeadline || 'Thương hiệu của bạn, lên hình thật sắc nét'}
                      </h3>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111111]">
                          Xem bảng giá →
                        </span>
                        <span className="rounded-full border border-white/30 px-4 py-2 text-xs font-medium">
                          Nhắn Zalo
                        </span>
                      </div>
                    </div>
                    <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] opacity-75">
                      <span>Responsive Mobile + Desktop</span>
                      <span>Tone: {swatch.name}</span>
                    </div>
                  </motion.div>
                )}

                {mode === 'video' && (
                  <motion.div
                    key="stage-video"
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-1 flex-col justify-between bg-[#121215] p-5 text-white"
                  >
                    <div className="flex items-center justify-between text-xs text-white/70">
                      <span className="font-medium">Timeline Demo · 9:16 / 16:9</span>
                      <span className="tabular-nums">00:00:{videoTime.toString().padStart(2, '0')} / 00:00:30</span>
                    </div>

                    <div
                      className="relative my-4 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl p-6 text-center transition-all duration-300"
                      style={{
                        background:
                          lutTone === 'warm'
                            ? `linear-gradient(135deg, ${swatch.hex}, #92400E)`
                            : lutTone === 'cinema'
                              ? `linear-gradient(135deg, #18181B, ${swatch.hex})`
                              : 'linear-gradient(135deg, #27272A, #52525B)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setIsVideoPlaying((p) => !p)}
                        aria-label={isVideoPlaying ? 'Tạm dừng video demo' : 'Phát video demo'}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#111111] shadow-lg transition hover:scale-105"
                      >
                        {isVideoPlaying ? (
                          <Pause className="h-5 w-5" />
                        ) : (
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        )}
                      </button>

                      {showSubtitles && (
                        <motion.div
                          key={videoTime < 10 ? 's1' : videoTime < 20 ? 's2' : 's3'}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-5 rounded-lg bg-black/75 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-amber-300 shadow"
                        >
                          {videoTime < 10
                            ? '“Giữ chân người xem ngay 3 giây đầu tiên...”'
                            : videoTime < 20
                              ? '“Chèn nhịp cắt + hiệu ứng âm thanh cực mượt”'
                              : '“Đồng bộ tone màu & xuất file 4K sắc nét”'}
                        </motion.div>
                      )}
                    </div>

                    {/* Mini player controls */}
                    <div className="space-y-2.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{
                            width: `${(videoTime / 30) * 100}%`,
                            backgroundColor: swatch.hex === '#111111' ? '#FFFFFF' : swatch.hex,
                          }}
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex gap-1.5">
                          {(['natural', 'warm', 'cinema'] as const).map((lut) => (
                            <button
                              key={lut}
                              type="button"
                              onClick={() => setLutTone(lut)}
                              className={`rounded-full px-2.5 py-1 capitalize transition ${
                                lutTone === lut ? 'bg-white text-[#111111]' : 'bg-white/10 text-white/75'
                              }`}
                            >
                              LUT {lut}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowSubtitles((s) => !s)}
                          className={`rounded-full px-2.5 py-1 transition ${
                            showSubtitles ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-white/60'
                          }`}
                        >
                          Phụ đề: {showSubtitles ? 'Bật' : 'Tắt'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {mode === 'photo' && (
                  <motion.div
                    key="stage-photo"
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex h-full flex-1 flex-col justify-between bg-[#F5F5F7] p-5"
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-[#71717A]">
                      <span>Kéo thanh ở giữa để so sánh Trước / Sau</span>
                      <span className="tabular-nums text-[#111111]">{comparePos}%</span>
                    </div>

                    <div className="relative my-3 flex-1 overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white select-none">
                      {/* After layer */}
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white transition-colors"
                        style={{
                          background: `radial-gradient(circle at 30% 25%, ${swatch.hex}, #111111)`,
                        }}
                      >
                        <div className="h-24 w-24 rounded-2xl border border-white/25 bg-white/15 shadow-2xl backdrop-blur-md" />
                        <p className="font-display mt-3 text-sm font-bold">
                          Ảnh đã Retouch · Ánh sáng trong, màu đồng bộ
                        </p>
                        <span className="mt-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px]">
                          Sau chỉnh sửa
                        </span>
                      </div>

                      {/* Before layer */}
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-300 p-6 text-zinc-600"
                        style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
                      >
                        <div className="h-24 w-24 rounded-2xl border border-zinc-400/50 bg-zinc-400/50" />
                        <p className="font-display mt-3 text-sm font-bold">
                          Ảnh gốc RAW · Thiếu sáng, nền chưa sạch
                        </p>
                        <span className="mt-1 rounded-full bg-zinc-400/40 px-2.5 py-0.5 text-[10px]">
                          Trước khi sửa
                        </span>
                      </div>

                      {/* Divider line */}
                      <div
                        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
                        style={{ left: `${comparePos}%` }}
                      >
                        <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-bold text-[#111111] shadow-md">
                          ↔
                        </div>
                      </div>

                      <input
                        type="range"
                        min={10}
                        max={90}
                        value={comparePos}
                        onChange={(e) => setComparePos(Number(e.target.value))}
                        aria-label="Thanh kéo so sánh ảnh trước và sau khi chỉnh sửa"
                        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                      />
                    </div>
                  </motion.div>
                )}

                {mode === 'slide' && (
                  <motion.div
                    key="stage-slide"
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-1 flex-col justify-between bg-white p-6"
                  >
                    <div className="flex items-center justify-between text-xs text-[#71717A]">
                      <span>Pitch Deck Preview · 16:9</span>
                      <span className="tabular-nums font-semibold text-[#111111]">
                        Slide 0{slideIdx + 1} / 0{MINI_SLIDES.length}
                      </span>
                    </div>

                    <div className="relative my-4 flex-1 overflow-hidden rounded-2xl">
                      <AnimatePresence mode="wait" custom={slideDir}>
                        <motion.div
                          key={slideIdx}
                          custom={slideDir}
                          initial={{ opacity: 0, x: slideDir * 36, scale: 0.96 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: slideDir * -36, scale: 0.96 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="flex h-full min-h-[210px] flex-col justify-between rounded-2xl p-6 text-white transition-colors duration-300"
                          style={{ backgroundColor: swatch.surface }}
                        >
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                            {activeSlide.kicker}
                          </span>
                          <h3 className="font-display my-2 text-xl font-bold leading-snug sm:text-2xl">
                            {activeSlide.heading}
                          </h3>
                          <div className="flex items-end justify-between border-t border-white/15 pt-4">
                            <div>
                              <span className="font-display tabular-nums text-2xl font-bold">
                                {activeSlide.metric}
                              </span>
                              <p className="text-[11px] text-white/75">{activeSlide.metricLabel}</p>
                            </div>
                            <span className="rounded-full bg-white/15 px-3 py-1 text-[10px]">
                              Morph Transition
                            </span>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setSlideDir(-1);
                          setSlideIdx((i) => (i - 1 + MINI_SLIDES.length) % MINI_SLIDES.length);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E7] px-3 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#F5F5F7]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        Trước
                      </button>
                      <div className="flex gap-1.5">
                        {MINI_SLIDES.map((s, idx) => (
                          <button
                            key={s.kicker}
                            type="button"
                            aria-label={`Chọn slide ${idx + 1}`}
                            onClick={() => {
                              setSlideDir(idx > slideIdx ? 1 : -1);
                              setSlideIdx(idx);
                            }}
                            className={`h-2 rounded-full transition-all ${
                              idx === slideIdx ? 'w-6 bg-[#111111]' : 'w-2 bg-[#D4D4D8]'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSlideDir(1);
                          setSlideIdx((i) => (i + 1) % MINI_SLIDES.length);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#E5E5E7] px-3 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#F5F5F7]"
                      >
                        Tiếp
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Dark Filmstrip Switcher */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#111111] p-2 sm:grid-cols-4">
              {STUDIO_MODES.map((item) => {
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`rounded-xl px-3 py-2.5 text-left transition ${
                      active
                        ? 'bg-white text-[#111111]'
                        : 'bg-white/5 text-white/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{item.label}</span>
                    <span
                      className={`block text-[10px] ${
                        active ? 'text-[#71717A]' : 'text-white/50'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 3-Step Controls */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E5E5E7] bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#71717A]">
                  <span className="tabular-nums text-[#111111]">01</span>
                  <span>Viết đúng giọng bạn muốn</span>
                </div>
                <p className="mt-2 text-sm text-[#52525B]">
                  {mode === 'website'
                    ? 'Nhập thử tiêu đề chính để xem giao diện website cập nhật ngay:'
                    : 'Chọn tab dịch vụ ở thanh đen bên dưới để thử Player video, thanh kéo ảnh hoặc lật Slide.'}
                </p>
                {mode === 'website' && (
                  <input
                    type="text"
                    value={webHeadline}
                    onChange={(e) => setWebHeadline(e.target.value)}
                    maxLength={70}
                    aria-label="Nhập thử tiêu đề website"
                    className="mt-3 w-full rounded-xl border border-[#E5E5E7] bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:bg-white focus:outline-none"
                    placeholder="Nhập câu slogan của bạn..."
                  />
                )}
              </div>

              <div className="border-t border-[#E5E5E7] pt-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#71717A]">
                  <span className="tabular-nums text-[#111111]">02</span>
                  <span>Chọn màu nền &amp; sắc độ</span>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {THEME_SWATCHES.map((sw) => {
                    const active = sw.id === swatch.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => setSwatch(sw)}
                        aria-label={`Chọn màu ${sw.name}`}
                        title={sw.name}
                        className={`relative h-10 w-10 rounded-full transition-transform ${
                          active ? 'scale-110 ring-2 ring-[#111111] ring-offset-2' : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    );
                  })}
                </div>
                <p className="mt-3 text-xs font-medium text-[#71717A]">
                  Đang chọn: <span className="text-[#111111]">{swatch.name}</span>
                </p>
              </div>

              <div className="border-t border-[#E5E5E7] pt-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#71717A]">
                  <span className="tabular-nums text-[#111111]">03</span>
                  <span>Lên thành phẩm đúng gu</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#71717A]">
                  Sau khi bạn chốt phong cách, mình giữ nguyên màu sắc và nhịp dựng đồng bộ từ website tới video, ảnh và slide thuyết trình.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOrderThisStyle}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#27272A]"
            >
              <span>Đặt làm đúng gu này</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
