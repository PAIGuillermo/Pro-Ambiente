import {ArrowLeft, ChevronRight} from 'lucide-react';
import type {ReactNode} from 'react';

interface PageBannerProps {
  pageLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  onNavigateHome: () => void;
  parentLabel?: string;
  onNavigateParent?: () => void;
  rightSlot?: ReactNode;
}

export function PageBanner({
  pageLabel,
  eyebrow,
  title,
  subtitle,
  onNavigateHome,
  parentLabel,
  onNavigateParent,
  rightSlot,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden text-white border-b-2 border-[#587020]">
      {/* Lighter Directional Scrim so the bright full-page photo shines through clearly while keeping white copy legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1F33]/72 via-[#0B1F33]/46 to-[#0B1F33]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/55 via-transparent to-[#061320]/25"
      />

      {/* Subtle Engineering Blueprint Grid Texture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 blueprint-dark opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        {/* Built-in Breadcrumb Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/20 text-xs">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="font-semibold text-slate-100 hover:text-[#8FB339] transition-colors cursor-pointer drop-shadow-sm"
            >
              Inicio
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
            {parentLabel && onNavigateParent ? (
              <>
                <button
                  type="button"
                  onClick={onNavigateParent}
                  className="font-semibold text-slate-100 hover:text-[#8FB339] transition-colors cursor-pointer drop-shadow-sm"
                >
                  {parentLabel}
                </button>
                <ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
              </>
            ) : null}
            <span className="font-bold text-white drop-shadow-sm">{pageLabel}</span>
          </nav>

          <button
            type="button"
            onClick={parentLabel && onNavigateParent ? onNavigateParent : onNavigateHome}
            className="inline-flex items-center gap-1 font-bold text-[#A5CE49] hover:text-white transition-colors cursor-pointer drop-shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {parentLabel && onNavigateParent ? `Volver a ${parentLabel}` : 'Volver al inicio'}
            </span>
          </button>
        </div>

        {/* Main Header Copy + Optional Action/Meta Slot */}
        <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-7 bg-[#A5CE49] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A5CE49] drop-shadow-sm">
                {eyebrow}
              </p>
            </div>
            <h1 className="mt-3 text-[clamp(1.9rem,4.2vw,3.15rem)] font-extrabold tracking-tight text-white leading-[1.08] text-balance drop-shadow-[0_2px_10px_rgba(6,19,32,0.55)]">
              {title}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base lg:text-lg text-slate-100 leading-relaxed max-w-2xl drop-shadow-[0_1px_6px_rgba(6,19,32,0.6)]">
              {subtitle}
            </p>
          </div>

          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
