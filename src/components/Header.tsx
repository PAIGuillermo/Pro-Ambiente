import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {COMPANY_INFO, MEDIA_ASSETS} from '../data/portfolio';

export type PageId =
  | 'inicio'
  | 'nosotros'
  | 'servicios'
  | 'capacitaciones'
  | 'recursos'
  | 'contacto';

export interface PageMeta {
  id: PageId;
  label: string;
  shortLabel: string;
}

export const ALL_PAGES: PageMeta[] = [
  {id: 'inicio', label: 'Inicio', shortLabel: 'Inicio'},
  {id: 'nosotros', label: 'Quiénes somos', shortLabel: 'Nosotros'},
  {id: 'servicios', label: 'Nuestros servicios', shortLabel: 'Servicios'},
  {id: 'capacitaciones', label: 'Capacitaciones', shortLabel: 'Capacitaciones'},
  {id: 'recursos', label: 'Recursos técnicos', shortLabel: 'Recursos'},
  {id: 'contacto', label: 'Contacto', shortLabel: 'Contacto'},
];

interface HeaderProps {
  activePage: PageId;
  selectedCount: number;
  onNavigate: (page: PageId) => void;
}

export function Header({activePage, selectedCount, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleGo = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 h-16 transition-all duration-200 ${
        scrolled
          ? 'bg-[#0B1F33]/96 backdrop-blur-xl border-b border-[#8FB339]/35 shadow-[0_12px_32px_-16px_rgba(6,19,32,0.75)]'
          : 'bg-[#0B1F33]/92 backdrop-blur-md border-b border-[#8FB339]/25'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleGo('inicio');
          }}
          className="inline-flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] rounded"
        >
          <img
            src={MEDIA_ASSETS.logo}
            alt="Logotipo Pro Ambiente Industrial"
            className="h-8 w-auto rounded bg-white p-0.5 object-contain shrink-0"
          />
          <span>{COMPANY_INFO.name}</span>
        </a>

        {/* Zone 2: 6 clear single-line top-level pages (zero hidden dropdowns) */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6">
          {ALL_PAGES.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleGo(item.id);
                }}
                className={`text-sm font-semibold tracking-[0.01em] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339] rounded ${
                  isActive
                    ? 'text-[#A5CE49] underline'
                    : 'text-slate-200 hover:text-[#A5CE49] hover:underline'
                }`}
              >
                {item.shortLabel}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Always-visible Primary CTA (compact on mobile) + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleGo('contacto')}
            className="inline-flex min-h-[38px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#F4A261] px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33]"
          >
            <span className="sm:hidden">Asesoría</span>
            <span className="hidden sm:inline">Solicitar asesoría</span>
            {selectedCount > 0 && (
              <span className="tabular-nums font-extrabold">({selectedCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-100 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#8FB339]/30 bg-[#0B1F33]/98 backdrop-blur-xl px-4 pb-5 pt-2 shadow-2xl">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {ALL_PAGES.map((page) => {
              const isActive = activePage === page.id;
              return (
                <a
                  key={page.id}
                  href={`#${page.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleGo(page.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#587020]/35 text-[#A5CE49]'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{page.label}</span>
                  {isActive && <span className="text-xs font-bold text-[#A5CE49]">Actual</span>}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleGo('contacto')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F4A261] px-4 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] cursor-pointer"
            >
              <span>Solicitar asesoría</span>
              {selectedCount > 0 && <span className="tabular-nums">({selectedCount})</span>}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
