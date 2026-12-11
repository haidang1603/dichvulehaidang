import { useId } from 'react';

interface BrandLogoMarkProps {
  className?: string;
}

/**
 * Geometric L + D monogram mark for Dịch Vụ Lê Hải Đăng.
 */
export function BrandLogoMark({ className = 'h-8 w-8' }: BrandLogoMarkProps) {
  const gradId = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="28"
          y1="16"
          x2="52"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#111111" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
        strokeWidth="1.5"
      />
      <path
        d="M17 18V45H31"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 18H38.5C46 18 50 23.5 50 32C50 40.5 46 46 38.5 46H31V28"
        stroke={`url(#${gradId})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="38.5" cy="32" r="3" fill="#FFFFFF" />
    </svg>
  );
}
