import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';
import {
  SERVICE_LABELS,
  SITE_INFO,
  type SelectedOrder,
  type ServiceCategory,
} from '../data/siteConfig.ts';
import { BrandLogoMark } from './BrandLogo.tsx';

interface ContactAndFooterProps {
  selectedOrder: SelectedOrder | null;
}

interface FormValues {
  name: string;
  contact: string;
  service: ServiceCategory;
  packageName: string;
  note: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  note?: string;
}

const CHANNELS = [
  { id: 'zalo', label: 'Zalo', value: SITE_INFO.zaloDisplay, href: SITE_INFO.zaloUrl },
  { id: 'facebook', label: 'Facebook', value: SITE_INFO.facebookHandle, href: SITE_INFO.facebookUrl },
  { id: 'tiktok', label: 'TikTok', value: SITE_INFO.tiktokHandle, href: SITE_INFO.tiktokUrl },
  { id: 'email', label: 'Email', value: SITE_INFO.email, href: `mailto:${SITE_INFO.email}` },
];

const ORBIT_BADGES = [
  { label: 'Website', angle: 0 },
  { label: 'Edit Video', angle: 72 },
  { label: 'Edit Ảnh', angle: 144 },
  { label: 'Làm Slide', angle: 216 },
  { label: 'Zalo 1-1', angle: 288 },
];

export function ContactAndFooter({ selectedOrder }: ContactAndFooterProps) {
  const [activeChannel, setActiveChannel] = useState('zalo');
  const [copiedChannel, setCopiedChannel] = useState(false);

  const [values, setValues] = useState<FormValues>({
    name: '',
    contact: '',
    service: 'website',
    packageName: '',
    note: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (!selectedOrder) return;
    setValues((prev) => ({
      ...prev,
      service: selectedOrder.service,
      packageName: `${selectedOrder.packageName} (${selectedOrder.estimatedPrice})`,
      note: selectedOrder.note || prev.note,
    }));
    setSubmittedBrief(null);
  }, [selectedOrder]);

  const currentChannel = CHANNELS.find((c) => c.id === activeChannel) ?? CHANNELS[0];

  const handleCopyChannel = async () => {
    try {
      await navigator.clipboard.writeText(currentChannel.value);
      setCopiedChannel(true);
      window.setTimeout(() => setCopiedChannel(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Bạn nhập giúp tên hoặc biệt danh nhé.';
    if (!values.contact.trim()) {
      nextErrors.contact = 'Vui lòng nhập số Zalo hoặc link liên hệ để mình phản hồi.';
    }
    if (!values.note.trim()) {
      nextErrors.note = 'Hãy mô tả ngắn 1–2 câu yêu cầu của bạn.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const brief = [
      `[ĐẶT DỊCH VỤ - ${SITE_INFO.brandName}]`,
      `• Khách hàng: ${values.name.trim()}`,
      `• Zalo / Liên hệ: ${values.contact.trim()}`,
      `• Dịch vụ: ${SERVICE_LABELS[values.service]}`,
      values.packageName ? `• Gói / Dự toán: ${values.packageName}` : '',
      `• Yêu cầu: ${values.note.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedBrief(brief);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <footer id="lien-he" className="border-t border-[#E5E5E7] bg-white pt-24 pb-12 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Omnichannel Top Section matching "Khách mọi nơi -> Về một nhà" */}
        <div className="grid items-center gap-10 border-b border-[#E5E5E7] pb-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display display-tight text-4xl font-bold text-[#111111] sm:text-5xl">
              Nhắn ở đâu →
              <br />
              <span className="font-medium text-[#71717A]">Cũng phản hồi nhanh</span>
            </h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {CHANNELS.map((ch) => {
                const active = ch.id === activeChannel;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChannel(ch.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'border border-[#E5E5E7] bg-[#F5F5F7] text-[#52525B] hover:text-[#111111]'
                    }`}
                  >
                    {ch.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-6 text-xs leading-relaxed text-[#71717A] sm:grid-cols-2">
              <p>
                Làm việc trực tiếp với {SITE_INFO.brandName} — không qua sale trung gian nên hiểu nhanh ý muốn của bạn.
              </p>
              <p>
                Giờ nhận tin &amp; hỗ trợ: <strong className="text-[#111111]">{SITE_INFO.workingHours}</strong>.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-[#111111] p-7 text-white sm:p-8">
              {/* Orbiting service ring inside right side of card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-14 hidden h-64 w-64 items-center justify-center opacity-60 sm:flex"
              >
                <div className="absolute inset-4 rounded-full border border-white/10" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="relative h-full w-full"
                >
                  {ORBIT_BADGES.map((badge) => {
                    const rad = (badge.angle * Math.PI) / 180;
                    const rx = Math.cos(rad) * 102;
                    const ry = Math.sin(rad) * 102;
                    return (
                      <div
                        key={badge.label}
                        style={{
                          left: `calc(50% + ${rx}px)`,
                          top: `calc(50% + ${ry}px)`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <motion.span
                          animate={{ rotate: -360 }}
                          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                          className="inline-block whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur-xs"
                        >
                          {badge.label}
                        </motion.span>
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              <div className="relative z-10 pr-4 sm:pr-24">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Kênh đang chọn: {currentChannel.label}
                </span>
                <p
                  className={`font-display tabular-nums mt-3 font-bold break-words sm:whitespace-nowrap ${
                    activeChannel === 'email'
                      ? 'text-lg tracking-tight sm:text-[21px]'
                      : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {currentChannel.value}
                </p>
                <p className="mt-2 text-xs text-white/70">{SITE_INFO.location}</p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyChannel}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#111111] transition hover:bg-zinc-200"
                >
                  {copiedChannel ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedChannel ? 'Đã copy' : `Copy ${currentChannel.label}`}</span>
                </button>
                <a
                  href={currentChannel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  <span>Mở {currentChannel.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form Section */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              Gửi yêu cầu đặt làm
            </span>
            <h3 className="font-display display-tight mt-3 text-3xl font-bold text-[#111111]">
              Chốt nhanh trong 1 phút
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
              Điền thông tin ngắn gọn bên cạnh, hệ thống sẽ tạo sẵn bản tóm tắt chuẩn chỉ để bạn gửi thẳng sang Zalo{' '}
              <strong className="tabular-nums text-[#111111]">{SITE_INFO.zaloDisplay}</strong> hoặc giữ làm biên nhận yêu cầu.
            </p>
            <ul className="mt-6 space-y-2.5 text-xs text-[#52525B]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#111111]" />
                <span>Không thu thêm phí ẩn ngoài bảng giá đã chốt</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#111111]" />
                <span>Xem trước bản nháp trước khi thanh toán phần còn lại</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#111111]" />
                <span>Hỗ trợ chỉnh sửa nhanh sau khi bàn giao</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E5E5E7] bg-[#F5F5F7] p-6 sm:p-8">
              {submittedBrief ? (
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <Check className="h-3.5 w-3.5" />
                    Đã tạo phiếu yêu cầu thành công
                  </div>
                  <h4 className="font-display text-xl font-bold text-[#111111]">
                    Bản tóm tắt đơn của bạn đã sẵn sàng
                  </h4>
                  <pre className="whitespace-pre-wrap rounded-2xl border border-[#E5E5E7] bg-white p-4 font-sans text-xs leading-relaxed text-[#111111]">
                    {submittedBrief}
                  </pre>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#27272A]"
                    >
                      {copiedBrief ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedBrief ? 'Đã copy nội dung!' : 'Copy tin nhắn gửi Zalo'}</span>
                    </button>
                    <a
                      href={SITE_INFO.zaloUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E7] bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] transition hover:bg-zinc-50"
                    >
                      <span>Mở Zalo ngay</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="text-xs font-medium text-[#71717A] underline hover:text-[#111111]"
                    >
                      Tạo yêu cầu khác
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs font-semibold text-[#111111]">
                        Họ tên / Tên shop *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Ví dụ: Minh Anh"
                        className="mt-1.5 w-full rounded-xl border border-[#E5E5E7] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="booking-contact" className="block text-xs font-semibold text-[#111111]">
                        Số Zalo / SĐT / Email *
                      </label>
                      <input
                        id="booking-contact"
                        type="text"
                        value={values.contact}
                        onChange={(e) => setValues((p) => ({ ...p, contact: e.target.value }))}
                        placeholder={SITE_INFO.zaloDisplay}
                        className="mt-1.5 w-full rounded-xl border border-[#E5E5E7] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                      {errors.contact && <p className="mt-1 text-xs text-red-600">{errors.contact}</p>}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-service" className="block text-xs font-semibold text-[#111111]">
                        Dịch vụ cần làm
                      </label>
                      <select
                        id="booking-service"
                        value={values.service}
                        onChange={(e) =>
                          setValues((p) => ({
                            ...p,
                            service: e.target.value as ServiceCategory,
                          }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E5E5E7] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      >
                        {(Object.keys(SERVICE_LABELS) as ServiceCategory[]).map((key) => (
                          <option key={key} value={key}>
                            {SERVICE_LABELS[key]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="booking-package" className="block text-xs font-semibold text-[#111111]">
                        Gói / Dự toán đã chọn
                      </label>
                      <input
                        id="booking-package"
                        type="text"
                        value={values.packageName}
                        onChange={(e) => setValues((p) => ({ ...p, packageName: e.target.value }))}
                        placeholder="Ví dụ: Landing Page (1.500.000đ)"
                        className="mt-1.5 w-full rounded-xl border border-[#E5E5E7] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-note" className="block text-xs font-semibold text-[#111111]">
                      Mô tả ngắn yêu cầu *
                    </label>
                    <textarea
                      id="booking-note"
                      rows={3}
                      value={values.note}
                      onChange={(e) => setValues((p) => ({ ...p, note: e.target.value }))}
                      placeholder="Bạn cần làm gì, phong cách mong muốn hoặc thời hạn cần nhận file..."
                      className="mt-1.5 w-full rounded-xl border border-[#E5E5E7] bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                    {errors.note && <p className="mt-1 text-xs text-red-600">{errors.note}</p>}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#27272A]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Tạo phiếu yêu cầu &amp; Gửi Zalo</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimal Editorial Footer Bottom */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#E5E5E7] pt-8 text-xs text-[#71717A] sm:flex-row">
          <div className="flex flex-wrap items-center gap-2.5">
            <BrandLogoMark className="h-6 w-6 shrink-0" />
            <span className="font-display font-bold text-[#111111]">{SITE_INFO.brandName}</span>
            <span>·</span>
            <span>{SITE_INFO.tagline}</span>
            <span>·</span>
            <span className="tabular-nums">Zalo {SITE_INFO.zaloDisplay}</span>
          </div>
          <p>© {new Date().getFullYear()} {SITE_INFO.brandName}. Thiết kế gọn gàng · Niêm yết giá rõ ràng.</p>
        </div>
      </div>
    </footer>
  );
}
