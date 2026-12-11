import { useMemo, useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import {
  ESTIMATOR_CONFIG,
  SERVICE_LABELS,
  formatVND,
  type CoreServiceType,
  type SelectedOrder,
} from '../data/siteConfig.ts';

interface PriceEstimatorProps {
  onSelectOrder: (order: SelectedOrder) => void;
}

const ESTIMATOR_TABS: { id: CoreServiceType; label: string }[] = [
  { id: 'website', label: SERVICE_LABELS.website },
  { id: 'video', label: SERVICE_LABELS.video },
  { id: 'photo', label: SERVICE_LABELS.photo },
  { id: 'slide', label: SERVICE_LABELS.slide },
];

export function PriceEstimator({ onSelectOrder }: PriceEstimatorProps) {
  const [service, setService] = useState<CoreServiceType>('video');
  const [websiteTierId, setWebsiteTierId] = useState(ESTIMATOR_CONFIG.websiteTiers[0].id);
  const [videoQty, setVideoQty] = useState(5);
  const [photoQty, setPhotoQty] = useState(15);
  const [slideQty, setSlideQty] = useState(15);
  const [urgent24h, setUrgent24h] = useState(false);
  const [includeSourceFiles, setIncludeSourceFiles] = useState(false);

  const calculation = useMemo(() => {
    let base = 0;
    let summary = '';

    if (service === 'website') {
      const tier =
        ESTIMATOR_CONFIG.websiteTiers.find((t) => t.id === websiteTierId) ??
        ESTIMATOR_CONFIG.websiteTiers[0];
      base = tier.price;
      summary = tier.label;
    } else if (service === 'video') {
      const cfg = ESTIMATOR_CONFIG.videoUnit;
      const unitPrice = videoQty >= cfg.bulkThreshold ? cfg.bulkPrice : cfg.basePrice;
      base = videoQty * unitPrice;
      summary = `${videoQty} video ngắn (${formatVND(unitPrice)}/video)`;
    } else if (service === 'photo') {
      const cfg = ESTIMATOR_CONFIG.photoUnit;
      const unitPrice = photoQty >= cfg.bulkThreshold ? cfg.bulkPrice : cfg.basePrice;
      base = photoQty * unitPrice;
      summary = `${photoQty} ảnh retouch (${formatVND(unitPrice)}/ảnh)`;
    } else {
      const cfg = ESTIMATOR_CONFIG.slideUnit;
      const unitPrice = slideQty >= cfg.bulkThreshold ? cfg.bulkPrice : cfg.basePrice;
      base = slideQty * unitPrice;
      summary = `${slideQty} slide thuyết trình (${formatVND(unitPrice)}/slide)`;
    }

    const urgentFee = urgent24h ? Math.round(base * 0.2) : 0;
    const sourceFee = includeSourceFiles ? 150000 : 0;
    const total = base + urgentFee + sourceFee;

    return { base, urgentFee, sourceFee, total, summary };
  }, [service, websiteTierId, videoQty, photoQty, slideQty, urgent24h, includeSourceFiles]);

  return (
    <div className="mt-12 rounded-3xl border border-[#E5E5E7] bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E7] pb-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#111111]">
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-[#111111]">
              Ước tính nhanh chi phí
            </h3>
            <p className="text-xs text-[#71717A]">
              Kéo chọn số lượng để xem mức giá dự kiến theo thời gian thực
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {ESTIMATOR_TABS.map((tab) => {
            const active = service === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setService(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'border border-[#E5E5E7] bg-[#F5F5F7] text-[#52525B] hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {service === 'website' && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                Chọn quy mô trang web
              </p>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {ESTIMATOR_CONFIG.websiteTiers.map((tier) => {
                  const active = tier.id === websiteTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setWebsiteTierId(tier.id)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-[#111111] bg-[#F5F5F7]'
                          : 'border-[#E5E5E7] bg-white hover:border-[#111111]/40'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#111111]">
                        {tier.label}
                      </span>
                      <span className="font-display tabular-nums mt-1 block text-sm font-bold text-[#111111]">
                        {formatVND(tier.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {service === 'video' && (
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="est-video-qty" className="font-medium text-[#111111]">
                  {ESTIMATOR_CONFIG.videoUnit.label}
                </label>
                <span className="font-display tabular-nums text-base font-bold text-[#111111]">
                  {videoQty} video
                </span>
              </div>
              <input
                id="est-video-qty"
                type="range"
                min={ESTIMATOR_CONFIG.videoUnit.min}
                max={ESTIMATOR_CONFIG.videoUnit.max}
                value={videoQty}
                onChange={(e) => setVideoQty(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-[#111111]"
              />
              <p className="mt-1.5 text-xs text-[#71717A]">
                Đặt từ {ESTIMATOR_CONFIG.videoUnit.bulkThreshold} video giảm còn{' '}
                <strong className="text-[#111111]">120.000đ/video</strong>.
              </p>
            </div>
          )}

          {service === 'photo' && (
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="est-photo-qty" className="font-medium text-[#111111]">
                  {ESTIMATOR_CONFIG.photoUnit.label}
                </label>
                <span className="font-display tabular-nums text-base font-bold text-[#111111]">
                  {photoQty} ảnh
                </span>
              </div>
              <input
                id="est-photo-qty"
                type="range"
                min={ESTIMATOR_CONFIG.photoUnit.min}
                max={ESTIMATOR_CONFIG.photoUnit.max}
                value={photoQty}
                onChange={(e) => setPhotoQty(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-[#111111]"
              />
              <p className="mt-1.5 text-xs text-[#71717A]">
                Đặt từ {ESTIMATOR_CONFIG.photoUnit.bulkThreshold} ảnh giảm còn{' '}
                <strong className="text-[#111111]">23.000đ/ảnh</strong>.
              </p>
            </div>
          )}

          {service === 'slide' && (
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="est-slide-qty" className="font-medium text-[#111111]">
                  {ESTIMATOR_CONFIG.slideUnit.label}
                </label>
                <span className="font-display tabular-nums text-base font-bold text-[#111111]">
                  {slideQty} slide
                </span>
              </div>
              <input
                id="est-slide-qty"
                type="range"
                min={ESTIMATOR_CONFIG.slideUnit.min}
                max={ESTIMATOR_CONFIG.slideUnit.max}
                value={slideQty}
                onChange={(e) => setSlideQty(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-[#111111]"
              />
              <p className="mt-1.5 text-xs text-[#71717A]">
                Đặt từ {ESTIMATOR_CONFIG.slideUnit.bulkThreshold} slide giảm còn{' '}
                <strong className="text-[#111111]">22.000đ/slide</strong>.
              </p>
            </div>
          )}

          {/* Optional Add-ons */}
          <div className="flex flex-wrap gap-3 pt-1">
            <label className="flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E5E7] px-3.5 py-2 text-xs font-medium text-[#111111] transition hover:bg-[#F5F5F7]">
              <input
                type="checkbox"
                checked={urgent24h}
                onChange={(e) => setUrgent24h(e.target.checked)}
                className="accent-[#111111]"
              />
              <span>Ưu tiên làm gấp trong 24h (+20%)</span>
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E5E7] px-3.5 py-2 text-xs font-medium text-[#111111] transition hover:bg-[#F5F5F7]">
              <input
                type="checkbox"
                checked={includeSourceFiles}
                onChange={(e) => setIncludeSourceFiles(e.target.checked)}
                className="accent-[#111111]"
              />
              <span>Bàn giao toàn bộ file project gốc (+150.000đ)</span>
            </label>
          </div>
        </div>

        {/* Live Total Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E7] bg-[#F5F5F7] p-5 lg:col-span-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
              Tổng chi phí dự kiến
            </span>
            <p className="font-display tabular-nums mt-1 text-3xl font-bold text-[#111111] sm:text-4xl">
              {formatVND(calculation.total)}
            </p>
            <p className="mt-1.5 text-xs text-[#52525B]">{calculation.summary}</p>
            {(urgent24h || includeSourceFiles) && (
              <p className="mt-1 text-[11px] text-[#71717A]">
                Đã gồm:{' '}
                {[
                  urgent24h ? `Làm gấp (${formatVND(calculation.urgentFee)})` : '',
                  includeSourceFiles ? `File project gốc (${formatVND(calculation.sourceFee)})` : '',
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectOrder({
                service,
                packageName: `Dự toán nhanh: ${calculation.summary}`,
                estimatedPrice: formatVND(calculation.total),
                note: `Ước tính dịch vụ ${SERVICE_LABELS[service]}: ${calculation.summary}${urgent24h ? ' + Làm gấp 24h' : ''}${includeSourceFiles ? ' + File project gốc' : ''}.`,
              })
            }
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#27272A]"
          >
            <span>Chuyển sang form đặt dịch vụ</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
