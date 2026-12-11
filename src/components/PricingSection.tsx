import { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import {
  PRICING_DATA,
  SERVICE_LABELS,
  type ServiceCategory,
  type SelectedOrder,
} from '../data/siteConfig.ts';
import { PriceEstimator } from './PriceEstimator.tsx';

interface PricingSectionProps {
  onSelectOrder: (order: SelectedOrder) => void;
}

const TABS: ServiceCategory[] = ['website', 'video', 'photo', 'slide', 'combo'];

export function PricingSection({ onSelectOrder }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('website');
  const packages = PRICING_DATA[activeTab];

  return (
    <section id="bang-gia" className="border-t border-[#E5E5E7] bg-[#F5F5F7] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              Niêm yết công khai
            </span>
            <h2 className="font-display display-tight mt-3 text-4xl font-bold text-[#111111] sm:text-5xl">
              Bảng giá hợp lý.
              <br />
              <span className="font-medium text-[#71717A]">Minh bạch, (không phát sinh)</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Chọn dịch vụ xem bảng giá"
            className="flex flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'border border-[#E5E5E7] bg-white text-[#71717A] hover:text-[#111111]'
                  }`}
                >
                  {SERVICE_LABELS[tab]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Equal-Width Hairline Pricing Cards matching XimiTech */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-3xl border bg-white p-7 transition-shadow ${
                  isFeatured
                    ? 'border-[#111111] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.12)]'
                    : 'border-[#E5E5E7] hover:border-[#111111]/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#71717A]">
                      {SERVICE_LABELS[activeTab]}
                    </span>
                    {isFeatured ? (
                      <span className="rounded-full bg-[#111111] px-3 py-0.5 text-[10px] font-semibold text-white">
                        Phổ biến nhất
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#71717A]">
                        <Clock className="h-3 w-3" />
                        {pkg.turnaround}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold text-[#111111]">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#71717A]">{pkg.tagline}</p>

                  <div className="mt-6 border-y border-[#E5E5E7] py-5">
                    <div className="font-display tabular-nums text-3xl font-bold tracking-tight text-[#111111]">
                      {pkg.price}
                    </div>
                    <p className="mt-1 text-xs text-[#71717A]">
                      {pkg.unitNote} · Giao {pkg.turnaround}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#27272A]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <p className="mb-4 text-[11px] text-[#71717A]">{pkg.revisionNote}</p>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectOrder({
                        service: activeTab,
                        packageName: `${SERVICE_LABELS[activeTab]} — ${pkg.name}`,
                        estimatedPrice: pkg.price,
                        note: `Mình muốn đặt gói "${pkg.name}" (${pkg.price} · ${pkg.unitNote}).`,
                      })
                    }
                    className={`w-full rounded-full px-5 py-3 text-center text-xs font-semibold transition ${
                      isFeatured
                        ? 'bg-[#111111] text-white hover:bg-[#27272A]'
                        : 'border border-[#E5E5E7] bg-[#F5F5F7] text-[#111111] hover:border-[#111111] hover:bg-white'
                    }`}
                  >
                    {pkg.ctaLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-[#71717A]">
          Giá niêm yết áp dụng cho nhu cầu tiêu chuẩn. Nếu bạn có yêu cầu đặc biệt hoặc đặt số lượng lớn, cứ nhắn trực tiếp để mình báo giá tối ưu hơn.
        </p>

        {/* Interactive Cost Estimator */}
        <PriceEstimator onSelectOrder={onSelectOrder} />
      </div>
    </section>
  );
}
