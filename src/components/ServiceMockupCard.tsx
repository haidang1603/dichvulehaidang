import { Film, Globe, Image as ImageIcon, Layers, Play, Sparkles } from 'lucide-react';
import type { CoreServiceType } from '../data/siteConfig.ts';

interface ServiceMockupCardProps {
  category: CoreServiceType;
  title: string;
  accentColor: string;
  badge?: string;
  imageUrl?: string;
  videoUrl?: string;
  compact?: boolean;
  /** Chỉ hiện giao diện, ẩn hoàn toàn tên và thông tin sản phẩm */
  bare?: boolean;
  className?: string;
}

/**
 * Renders crisp, code-driven UI previews for Website, Video, Photo, and Slide
 * (and real uploaded artwork/screenshots when imageUrl is provided).
 */
export function ServiceMockupCard({
  category,
  title,
  accentColor,
  badge: badgeProp,
  imageUrl,
  videoUrl,
  compact = false,
  bare = false,
  className = '',
}: ServiceMockupCardProps) {
  const badge = bare ? undefined : badgeProp;

  if (videoUrl) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden rounded-xl border border-black/10 bg-[#111111] shadow-sm ${className}`}
      >
        <video
          src={videoUrl}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          className="h-full w-full object-contain object-center"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white shadow backdrop-blur-xs"
        >
          <Play className="ml-0.5 h-3 w-3 fill-current" />
        </span>
      </div>
    );
  }

  if (imageUrl && bare) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden rounded-xl border border-black/10 bg-[#F5F5F7] shadow-sm ${className}`}
      >
        <img
          src={imageUrl}
          alt=""
          loading="lazy"
          className="h-full w-full object-contain object-center"
        />
      </div>
    );
  }

  if (imageUrl) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-[#F5F5F7] text-white shadow-sm ${className}`}
      >
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain object-center"
        />
        <div className="relative z-10 flex items-center justify-between p-2.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-xs">
            <ImageIcon className="h-2.5 w-2.5" style={{ color: accentColor }} />
            {badge || 'Edit Ảnh'}
          </span>
        </div>
        <div className="relative z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 pt-6">
          <p className={`line-clamp-2 font-display font-bold leading-snug text-white ${compact ? 'text-[11px]' : 'text-xs'}`}>
            {title}
          </p>
        </div>
      </div>
    );
  }

  if (category === 'website') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-white p-3 text-[#111111] shadow-sm ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[#E5E5E7] pb-2">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#E5E5E7]" />
            <span className="h-2 w-2 rounded-full bg-[#E5E5E7]" />
            <span className="h-2 w-2 rounded-full bg-[#E5E5E7]" />
          </div>
          {bare ? (
            <span className="h-2 w-12 rounded-full bg-[#F5F5F7]" />
          ) : (
            <span className="rounded-full bg-[#F5F5F7] px-2 py-0.5 text-[9px] font-medium text-[#71717A]">
              {badge || 'lehaidang.vn'}
            </span>
          )}
        </div>

        <div className="my-auto flex flex-col gap-2 py-2">
          {!bare && (
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3" style={{ color: accentColor }} />
              <span className="text-[9px] font-semibold uppercase tracking-wider text-[#71717A]">
                Web Design
              </span>
            </div>
          )}
          {bare ? (
            <div className="space-y-1.5">
              <div className="h-2.5 w-4/5 rounded bg-[#111111]" />
              <div className="h-2.5 w-3/5 rounded bg-[#D4D4D8]" />
            </div>
          ) : (
            <p className={`font-display font-bold leading-tight text-[#111111] ${compact ? 'text-xs' : 'text-sm'}`}>
              {title}
            </p>
          )}
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <div
              className="col-span-2 h-8 rounded-lg p-1.5 text-[9px] font-medium text-white"
              style={{ backgroundColor: accentColor }}
            >
              {!bare && 'Hero UI · 60fps'}
            </div>
            <div className="h-8 rounded-lg border border-[#E5E5E7] bg-[#F5F5F7]" />
          </div>
        </div>

        {bare ? (
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-10 rounded-full bg-[#E5E5E7]" />
            <span className="h-1.5 w-6 rounded-full bg-[#111111]/20" />
          </div>
        ) : (
          <div className="flex items-center justify-between text-[9px] text-[#71717A]">
            <span>Responsive</span>
            <span className="font-semibold text-[#111111]">99/100</span>
          </div>
        )}
      </div>
    );
  }

  if (category === 'video') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#121215] p-3 text-white shadow-sm ${className}`}
      >
        {!bare && (
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-medium text-white/90">
              <Film className="h-2.5 w-2.5" style={{ color: accentColor }} />
              {badge || '4K 60fps'}
            </span>
            <span className="tabular-nums text-[9px] text-white/50">00:14:22</span>
          </div>
        )}

        <div className="relative my-2 flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-white/10 via-white/5 to-transparent p-2">
          <div
            className="absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-40 blur-xl"
            style={{ backgroundColor: accentColor }}
          />
          <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-white shadow-md"
              style={{ backgroundColor: accentColor }}
            >
              <Play className="ml-0.5 h-3 w-3 fill-current" />
            </span>
            {!bare && (
              <p className={`line-clamp-2 font-display font-semibold leading-tight ${compact ? 'text-[11px]' : 'text-xs'}`}>
                {title}
              </p>
            )}
          </div>
        </div>

        {/* Mini NLE timeline track */}
        <div className="space-y-1">
          <div className="flex gap-1">
            <div className="h-1.5 w-1/3 rounded-sm" style={{ backgroundColor: accentColor }} />
            <div className="h-1.5 w-1/2 rounded-sm bg-white/25" />
            <div className="h-1.5 flex-1 rounded-sm bg-white/15" />
          </div>
          {!bare && (
            <div className="flex items-center justify-between text-[8px] text-white/50">
              <span>Sub · SFX · LUT</span>
              <span>9:16 / 16:9</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (category === 'photo') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-[#F5F5F7] p-3 text-[#111111] shadow-sm ${className}`}
      >
        {!bare && (
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[9px] font-medium text-[#111111] shadow-2xs">
              <ImageIcon className="h-2.5 w-2.5" style={{ color: accentColor }} />
              {badge || 'Retouch RAW'}
            </span>
            <span className="text-[9px] font-medium text-[#71717A]">Before / After</span>
          </div>
        )}

        <div className="relative my-1.5 flex flex-1 overflow-hidden rounded-lg border border-black/5 bg-white">
          <div className="flex w-1/2 flex-col justify-end bg-zinc-200 p-2">
            {!bare && (
              <span className="text-[8px] font-medium uppercase tracking-wider text-zinc-500">Raw</span>
            )}
          </div>
          <div
            className="flex w-1/2 flex-col justify-end p-2 text-white"
            style={{
              background: `linear-gradient(135deg, ${accentColor}, #111111)`,
            }}
          >
            {!bare && (
              <span className="text-[8px] font-semibold uppercase tracking-wider text-white/90">
                Edited
              </span>
            )}
          </div>
          <div className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-white shadow">
            <span className="absolute left-1/2 top-1/2 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[8px] font-bold text-[#111111] shadow">
              ↔
            </span>
          </div>
        </div>

        {!bare && (
          <p className={`line-clamp-1 font-display font-bold ${compact ? 'text-[11px]' : 'text-xs'}`}>
            {title}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-black/10 bg-white p-3 text-[#111111] shadow-sm ${className}`}
    >
      {!bare && (
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-2 py-0.5 text-[9px] font-semibold text-[#111111]">
            <Layers className="h-2.5 w-2.5" style={{ color: accentColor }} />
            {badge || 'Morph 16:9'}
          </span>
          <span className="tabular-nums text-[9px] font-medium text-[#71717A]">04 / 15</span>
        </div>
      )}

      <div className="my-1.5 flex flex-1 flex-col justify-between rounded-lg bg-[#F5F5F7] p-2.5">
        <div className="flex items-center justify-between">
          {bare ? (
            <span className="h-2 w-12 rounded-full bg-zinc-300" />
          ) : (
            <span className="text-[9px] font-semibold uppercase tracking-wider text-[#71717A]">
              Slide Deck
            </span>
          )}
          <Sparkles className="h-3 w-3" style={{ color: accentColor }} />
        </div>
        {bare ? (
          <div className="space-y-1.5">
            <div className="h-2.5 w-4/5 rounded bg-[#111111]" />
            <div className="h-2.5 w-1/2 rounded bg-[#D4D4D8]" />
          </div>
        ) : (
          <p className={`line-clamp-2 font-display font-bold leading-snug ${compact ? 'text-[11px]' : 'text-xs'}`}>
            {title}
          </p>
        )}
        {/* Mini infographic bars */}
        <div className="flex items-end gap-1 pt-1">
          <div className="h-2.5 w-3 rounded-t bg-zinc-300" />
          <div className="h-4 w-3 rounded-t bg-zinc-400" />
          <div className="h-6 w-3 rounded-t" style={{ backgroundColor: accentColor }} />
          <div className="h-5 w-3 rounded-t bg-zinc-300" />
          {!bare && (
            <span className="ml-auto tabular-nums text-[9px] font-bold" style={{ color: accentColor }}>
              +142%
            </span>
          )}
        </div>
      </div>

      {!bare && (
        <div className="flex items-center justify-between text-[9px] text-[#71717A]">
          <span>.PPTX & PDF</span>
          <span>Chuẩn font VN</span>
        </div>
      )}
    </div>
  );
}
