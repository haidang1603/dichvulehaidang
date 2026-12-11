import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data/siteConfig.ts';

const NAV_LINKS = [
  { href: '#du-an', label: 'Dự án' },
  { href: '#quy-trinh', label: 'Quy trình' },
  { href: '#thu-mau', label: 'Thử mẫu' },
  { href: '#bang-gia', label: 'Bảng giá' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E5E5E7] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#111111]"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-[#111111] text-[10px] font-bold tracking-tight text-white transition-transform duration-200 group-hover:scale-105">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#3B82F6]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 17L11 7l2.5 4.5L19 7" />
              <circle cx="19" cy="17" r="2" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight">
            {SITE_INFO.brandName}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#71717A] transition-colors hover:text-[#111111]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={SITE_INFO.zaloUrl}
            target="_blank"
            rel="noreferrer"
            className="tabular-nums text-[13px] font-medium text-[#71717A] transition-colors hover:text-[#111111]"
          >
            Zalo {SITE_INFO.zaloDisplay}
          </a>
          <a
            href="#lien-he"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-[#27272A] active:scale-[0.98]"
          >
            <span>Đặt dịch vụ</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E7] text-[#111111] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Scroll-linked hairline progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[1.5px] origin-left bg-[#111111]"
      />

      {mobileOpen && (
        <div className="border-t border-[#E5E5E7] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#111111] hover:bg-[#F5F5F7]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-[#E5E5E7] pt-3">
              <a
                href={SITE_INFO.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="tabular-nums flex-1 rounded-full border border-[#E5E5E7] py-2.5 text-center text-xs font-medium text-[#111111]"
              >
                Zalo {SITE_INFO.zaloDisplay}
              </a>
              <a
                href="#lien-he"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-[#111111] py-2.5 text-center text-xs font-medium text-white"
              >
                Đặt dịch vụ →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
