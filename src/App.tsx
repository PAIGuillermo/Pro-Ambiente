import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useCallback, useEffect, useState, type MouseEvent} from 'react';
import {
  ExperienceSection,
  NormativeSection,
  TechnicalResourcesSection,
} from './components/ExperienceAndNormative';
import {ALL_PAGES, Header, type PageId} from './components/Header';
import {PageBanner} from './components/PageBanner';
import {ProposalForm} from './components/ProposalForm';
import {ServiceMenu} from './components/ServiceMenu';
import {TrainingCatalog} from './components/TrainingCatalog';
import {
  ALLIANCE_COMPARISON,
  buildMailtoUrl,
  buildWhatsAppUrl,
  COMPANY_INFO,
  CORPORATE_PILLARS,
  CORPORATE_VALUES,
  MEDIA_ASSETS,
  METHODOLOGY_STEPS,
  SECTORS_ATTENDED,
  SERVICE_CATEGORIES,
  TEAM_CONTACTS,
  VALUE_PILLARS,
} from './data/portfolio';

const VALID_PAGE_IDS = new Set<string>(ALL_PAGES.map((page) => page.id));
const TOTAL_SERVICES = SERVICE_CATEGORIES.reduce((acc, cat) => acc + cat.services.length, 0);

const INTERIOR_PAGE_BACKDROPS: Partial<
  Record<PageId, {image: string; alt: string}>
> = {
  nosotros: {
    image: MEDIA_ASSETS.aboutTeam,
    alt: 'Equipo de especialistas de Pro Ambiente Industrial en instalaciones industriales',
  },
  servicios: {
    image: MEDIA_ASSETS.heroSafety,
    alt: 'Especialista de seguridad industrial revisando cumplimiento normativo en planta',
  },
  capacitaciones: {
    image: MEDIA_ASSETS.brigadeTraining,
    alt: 'Capacitación práctica de brigada de prevención y combate contra incendios',
  },
  recursos: {
    image: MEDIA_ASSETS.hygieneMonitoring,
    alt: 'Monitoreo ambiental e higiene industrial en centro de trabajo',
  },
  contacto: {
    image: MEDIA_ASSETS.heroPanorama,
    alt: 'Instalaciones industriales modernas en Baja California',
  },
};

const VALID_SERVICE_CATEGORY_IDS = new Set<string>(SERVICE_CATEGORIES.map((cat) => cat.id));

function resolveRouteFromHash(): {page: PageId; serviceCategoryId: string | null} {
  if (typeof window === 'undefined') return {page: 'inicio', serviceCategoryId: null};
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (raw.startsWith('servicios/')) {
    const subId = raw.slice('servicios/'.length);
    if (VALID_SERVICE_CATEGORY_IDS.has(subId)) {
      return {page: 'servicios', serviceCategoryId: subId};
    }
    return {page: 'servicios', serviceCategoryId: null};
  }
  if (raw === 'solicitud') return {page: 'contacto', serviceCategoryId: null};
  if (raw === 'metodologia' || raw === 'experiencia') {
    return {page: 'nosotros', serviceCategoryId: null};
  }
  if (raw === 'normativa') return {page: 'servicios', serviceCategoryId: null};
  if (VALID_PAGE_IDS.has(raw)) return {page: raw as PageId, serviceCategoryId: null};
  return {page: 'inicio', serviceCategoryId: null};
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => resolveRouteFromHash().page);
  const [openServiceCategoryId, setOpenServiceCategoryId] = useState<string | null>(
    () => resolveRouteFromHash().serviceCategoryId
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [motionPaused, setMotionPaused] = useState(false);
  const [parallax, setParallax] = useState({x: 0, y: 0});
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const navigateTo = useCallback((page: PageId) => {
    setActivePage(page);
    setOpenServiceCategoryId(null);
    if (typeof window !== 'undefined') {
      const targetHash = `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const navigateToServiceCategory = useCallback((categoryId: string) => {
    setActivePage('servicios');
    setOpenServiceCategoryId(categoryId);
    if (typeof window !== 'undefined') {
      const targetHash = `#servicios/${categoryId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  useEffect(() => {
    const handleHashOrPop = () => {
      const next = resolveRouteFromHash();
      setActivePage(next.page);
      setOpenServiceCategoryId(next.serviceCategoryId);
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', handleHashOrPop);
    window.addEventListener('popstate', handleHashOrPop);
    return () => {
      window.removeEventListener('hashchange', handleHashOrPop);
      window.removeEventListener('popstate', handleHashOrPop);
    };
  }, []);

  const handleToggleService = useCallback((serviceLabel: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceLabel)
        ? prev.filter((item) => item !== serviceLabel)
        : [...prev, serviceLabel]
    );
  }, []);

  const handleSelectCategoryAll = useCallback(
    (categoryServices: string[], categoryShortTitle: string) => {
      const scopedLabels = categoryServices.map((s) => `${categoryShortTitle}: ${s}`);
      setSelectedServices((prev) => {
        const allSelected = scopedLabels.every((label) => prev.includes(label));
        if (allSelected) {
          return prev.filter((item) => !scopedLabels.includes(item));
        }
        const merged = new Set([...prev, ...scopedLabels]);
        return Array.from(merged);
      });
    },
    []
  );

  const handleRequestCourseQuote = useCallback(
    (courseTitle: string) => {
      const label = `Capacitación: ${courseTitle}`;
      setSelectedServices((prev) => (prev.includes(label) ? prev : [...prev, label]));
      navigateTo('contacto');
    },
    [navigateTo]
  );

  const handleRemoveService = useCallback((serviceLabel: string) => {
    setSelectedServices((prev) => prev.filter((item) => item !== serviceLabel));
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedServices([]);
  }, []);

  const handleHeroPointerMove = (event: MouseEvent<HTMLElement>) => {
    if (motionPaused) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.round(relX * -18 * 10) / 10,
      y: Math.round(relY * -12 * 10) / 10,
    });
  };

  const handleHeroPointerLeave = () => {
    setParallax({x: 0, y: 0});
  };

  const activeBackdrop = INTERIOR_PAGE_BACKDROPS[activePage];

  return (
    <div className="relative min-h-screen flex flex-col bg-[#E8EEF3] text-[#0B1F33]">
      {/* Full-Page Brightened Industrial Photograph for Interior Pages */}
      {activeBackdrop && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            key={activePage}
            src={activeBackdrop.image}
            alt={activeBackdrop.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center brightness-[1.18] contrast-[1.03] saturate-[1.06]"
          />
          {/* Subtle light veil keeps the full-page photo bright and crisp while supporting page readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/16 to-white/24" />
        </div>
      )}

      {/* Skip link for keyboard accessibility */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#F4A261] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0B1F33]"
      >
        Saltar al contenido principal
      </a>

      <Header
        activePage={activePage}
        selectedCount={selectedServices.length}
        onNavigate={navigateTo}
      />

      <main id="contenido-principal" className="relative z-10 flex-1">
        {/* Independent Active Page View */}
        <motion.div
          key={`${activePage}-${openServiceCategoryId ?? 'index'}`}
          initial={motionPaused ? false : {opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
        >
          {/* PAGE 1: INICIO */}
          {activePage === 'inicio' && (
            <>
              <section
                id="inicio"
                onMouseMove={handleHeroPointerMove}
                onMouseLeave={handleHeroPointerLeave}
                className={`relative overflow-hidden bg-[#0B1F33] border-b-2 border-[#587020] text-white ${motionPaused ? 'motion-paused' : ''}`}
              >
                {/* Cinematic Animated Industrial Background + Cursor Parallax */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    transform: motionPaused
                      ? 'translate3d(0, 0, 0)'
                      : `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`,
                    transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {!heroImgFailed ? (
                    <img
                      src={MEDIA_ASSETS.heroPanorama}
                      alt=""
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="animate-ken-burns h-full w-full object-cover object-center opacity-90"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#0B1F33] via-[#0F2C44] to-[#587020]" />
                  )}
                </div>

                {/* Balanced Directional Scrim: keeps text crisp on the left while letting the bright daylight plant shine clearly */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1F33]/88 via-[#0B1F33]/56 to-[#0B1F33]/14"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/85 via-transparent to-[#0B1F33]/25"
                />

                {/* Subtle Engineering Blueprint Grid */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-15">
                  <div
                    className="animate-grid-drift h-[calc(100%+96px)] w-[calc(100%+96px)] -translate-x-12 -translate-y-12"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(143,179,57,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,194,168,0.2) 1px, transparent 1px)',
                      backgroundSize: '48px 48px',
                    }}
                  />
                </div>

                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-12 pb-14 sm:pt-18 sm:pb-20">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={MEDIA_ASSETS.logo}
                      alt="Logotipo oficial PAI"
                      className="h-11 sm:h-12 w-auto rounded-lg bg-white/95 p-1.5 shadow-md object-contain shrink-0"
                    />
                    <div className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="hidden sm:block h-0.5 w-6 bg-[#8FB339]" />
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#8FB339] drop-shadow-sm">
                        Pro Ambiente Industrial · Consultoría EHS y Cumplimiento Normativo
                      </p>
                    </div>
                  </div>

                  {/* Hero Main Copy */}
                  <div className="mt-5 max-w-4xl">
                    <motion.h1
                      initial={motionPaused ? false : {opacity: 0, y: 18}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.48, ease: [0.16, 1, 0.3, 1]}}
                      className="text-[clamp(2.25rem,5.4vw,4.3rem)] font-extrabold tracking-tight text-white leading-[1.05] text-balance"
                    >
                      Transformamos riesgos en entornos de trabajo seguros.
                    </motion.h1>

                    <motion.p
                      initial={motionPaused ? false : {opacity: 0, y: 14}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
                      className="mt-5 max-w-2xl text-base sm:text-xl text-slate-200 leading-relaxed"
                    >
                      Soluciones especializadas en seguridad industrial, salud ocupacional,
                      cumplimiento normativo y capacitación empresarial.
                    </motion.p>

                    {/* Hero CTAs */}
                    <motion.div
                      initial={motionPaused ? false : {opacity: 0, y: 12}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.48, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
                      className="mt-8 flex flex-wrap items-center gap-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => navigateTo('contacto')}
                        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-6 py-3 text-sm sm:text-base font-extrabold text-[#0B1F33] shadow-lg hover:bg-[#F7B47E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33]"
                      >
                        <span>Solicitar asesoría</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateTo('servicios')}
                        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.08] px-6 py-3 text-sm sm:text-base font-bold text-white hover:bg-white/15 hover:border-[#00C2A8]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2A8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33]"
                      >
                        <span>Conocer nuestros servicios</span>
                      </button>
                    </motion.div>

                    {/* Priority Direct Contact Line */}
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-300">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-[#00C2A8] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 text-[#00C2A8]" aria-hidden="true" />
                        <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
                      </a>

                      <a
                        href={buildMailtoUrl(
                          'Solicitud de asesoría — Pro Ambiente Industrial',
                          'Hola Pro Ambiente Industrial, me gustaría recibir asesoría técnica.',
                          COMPANY_INFO.email
                        )}
                        className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-[#00C2A8] transition-colors"
                      >
                        <Mail className="h-4 w-4 text-[#00C2A8]" aria-hidden="true" />
                        <span className="break-all">{COMPANY_INFO.email}</span>
                      </a>

                      <a
                        href={COMPANY_INFO.cvPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-[#00C2A8] transition-colors"
                      >
                        <FileText className="h-4 w-4 text-[#00C2A8]" aria-hidden="true" />
                        <span>CV de Servicios (PDF)</span>
                      </a>
                    </div>
                  </div>

                  {/* 3 Glassmorphic Value Pillars */}
                  <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
                    {VALUE_PILLARS.map((pillar, idx) => (
                      <motion.div
                        key={pillar.index}
                        initial={motionPaused ? false : {opacity: 0, y: 14}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.42, delay: 0.18 + idx * 0.06}}
                        className="rounded-2xl border border-white/15 bg-[#0B1F33]/75 backdrop-blur-md p-6 shadow-lg transition-colors hover:border-[#00C2A8]/55"
                      >
                        <p className="text-xs font-extrabold tabular-nums text-[#2CD6BF]">
                          {pillar.index}
                        </p>
                        <h2 className="mt-2 text-base sm:text-lg font-bold text-white leading-snug">
                          {pillar.title}
                        </h2>
                        <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                          {pillar.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Subtle Motion Toggle at Bottom-Right (keeps mobile top viewport clean) */}
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setMotionPaused((prev) => !prev)}
                      aria-pressed={motionPaused}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2A8]"
                    >
                      {motionPaused ? (
                        <>
                          <Play className="h-3.5 w-3.5 text-[#00C2A8]" aria-hidden="true" />
                          <span>Reanudar fondo</span>
                        </>
                      ) : (
                        <>
                          <Pause className="h-3.5 w-3.5 text-[#00C2A8]" aria-hidden="true" />
                          <span>Pausar fondo</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </section>

              {/* 6 Scannable Service Areas + Verifiable Capability & Ensenada Location */}
              <section className="blueprint-light bg-[#E8EEF3] py-14 sm:py-18">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-10">
                  {/* Immediate 6 Service Areas Grid so first-time visitors instantly find their need */}
                  <div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-2.5">
                          <span aria-hidden="true" className="h-0.5 w-6 bg-[#587020]" />
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#587020]">
                            Áreas de consultoría normativa
                          </p>
                        </div>
                        <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F33] leading-tight">
                          ¿Qué necesidad operativa requiere atender hoy?
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateTo('servicios')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#587020] hover:text-[#0B1F33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Ver portafolio completo ({TOTAL_SERVICES})</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Featured Spotlight on Inicio: Sistemas Automatizados a la Medida */}
                    {(() => {
                      const featuredArea = SERVICE_CATEGORIES.find((cat) => cat.featured);
                      if (!featuredArea) return null;
                      return (
                        <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#587020] bg-[#0B1F33] blueprint-dark text-white shadow-[0_24px_54px_-28px_rgba(6,19,32,0.88)]">
                          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                            {featuredArea.image && (
                              <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] overflow-hidden bg-[#061320]">
                                <img
                                  src={featuredArea.image}
                                  alt={featuredArea.imageAlt ?? featuredArea.title}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                                />
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0B1F33]/35"
                                />
                                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-lg bg-[#F4A261] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0B1F33] shadow-md">
                                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Servicio destacado</span>
                                </span>
                              </div>
                            )}

                            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5CE49]">
                                Área {featuredArea.index} · Automatización de procesos industriales
                              </p>
                              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                                {featuredArea.title}
                              </h3>
                              <p className="mt-3 text-sm sm:text-base text-slate-100 leading-relaxed">
                                {featuredArea.description}
                              </p>

                              <div className="mt-6 flex flex-wrap items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => navigateToServiceCategory(featuredArea.id)}
                                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors cursor-pointer"
                                >
                                  <span>Conocer soluciones de automatización</span>
                                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                </button>
                                <a
                                  href={buildWhatsAppUrl(
                                    'Hola Pro Ambiente Industrial, me gustaría recibir información sobre sus sistemas automatizados a la medida para optimizar procesos productivos.'
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                                >
                                  <MessageCircle
                                    className="h-4 w-4 shrink-0 text-[#A5CE49]"
                                    aria-hidden="true"
                                  />
                                  <span>Consultar por WhatsApp</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {SERVICE_CATEGORIES.filter((cat) => !cat.featured).map((category) => (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => navigateToServiceCategory(category.id)}
                          className="group card-lift flex flex-col justify-between rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white p-5 text-left shadow-[0_14px_32px_-24px_rgba(11,31,51,0.24)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020]"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#587020]">
                              <span className="tabular-nums">{category.index}</span>
                              <span className="tabular-nums text-slate-500">
                                {category.services.length} servicios
                              </span>
                            </div>
                            <h3 className="mt-2 text-base font-extrabold text-[#0B1F33] group-hover:text-[#587020] transition-colors">
                              {category.title}
                            </h3>
                            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {category.outcome}
                            </p>
                          </div>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F33] group-hover:text-[#587020] transition-colors">
                            <span>Explorar área</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Capability, Sectors & Ensenada Location Strip */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-slate-300/85 border-t-4 border-t-[#0B1F33] bg-white p-6 sm:p-10 shadow-[0_22px_50px_-32px_rgba(11,31,51,0.28)]">
                    <div className="lg:col-span-7">
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#587020]">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        <span>Respaldo técnico desde Ensenada, Baja California</span>
                      </p>
                      <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F33] leading-tight">
                        Acompañamiento directo ante STPS, IMSS, Protección Civil y CNE/ASEA
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        Atendemos empresas de{' '}
                        <strong className="font-semibold text-[#0B1F33]">
                          {SECTORS_ATTENDED.join(', ')}
                        </strong>
                        , con atención directa por nuestros 3 especialistas titulares y oficina en{' '}
                        <a
                          href={COMPANY_INFO.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#587020] underline underline-offset-4 hover:text-[#0B1F33]"
                        >
                          Edificio Hub Center, Ensenada, B.C.
                        </a>
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => navigateTo('contacto')}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B1F33] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#112C47] transition-colors cursor-pointer"
                        >
                          <span>Agendar asesoría inicial</span>
                          <ArrowRight className="h-4 w-4 text-[#8FB339]" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo('nosotros')}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-2.5 text-sm font-bold text-[#0B1F33] hover:border-[#587020] transition-colors cursor-pointer"
                        >
                          Conocer equipo y metodología
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                      <div className="rounded-xl border border-slate-300/85 border-l-4 border-l-[#587020] bg-[#F4F7FA] p-4">
                        <p className="text-3xl font-extrabold tabular-nums text-[#0B1F33]">
                          {SERVICE_CATEGORIES.length}
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#587020]">
                          Áreas especializadas
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-300/85 border-l-4 border-l-[#587020] bg-[#F4F7FA] p-4">
                        <p className="text-3xl font-extrabold tabular-nums text-[#0B1F33]">
                          {TOTAL_SERVICES}
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#587020]">
                          Servicios en portafolio
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-300/85 border-l-4 border-l-[#587020] bg-[#F4F7FA] p-4">
                        <p className="text-3xl font-extrabold tabular-nums text-[#0B1F33]">
                          {METHODOLOGY_STEPS.length}
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#587020]">
                          Etapas metodológicas
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-300/85 border-l-4 border-l-[#587020] bg-[#F4F7FA] p-4">
                        <p className="text-3xl font-extrabold tabular-nums text-[#0B1F33]">
                          {TEAM_CONTACTS.length}
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#587020]">
                          Especialistas titulares
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* PAGE 2: NOSOTROS (Full-Page Photo + Banner + Quiénes somos + Alcance/Sectores + Metodología de 6 etapas) */}
          {activePage === 'nosotros' && (
            <>
              <PageBanner
                pageLabel="Nosotros"
                eyebrow="Quiénes somos"
                title="Aliados técnicos en seguridad, salud ocupacional y medio ambiente"
                subtitle={COMPANY_INFO.tagline}
                onNavigateHome={() => navigateTo('inicio')}
                rightSlot={
                  <div className="flex items-center gap-3.5 rounded-xl border border-white/25 bg-[#061320]/70 backdrop-blur-md px-4 py-3">
                    <img
                      src={MEDIA_ASSETS.logo}
                      alt="Logotipo Pro Ambiente Industrial"
                      className="h-10 w-auto rounded-md bg-white p-1 object-contain shrink-0"
                    />
                    <div className="text-xs">
                      <p className="font-extrabold text-white">Enfoque integral PAI</p>
                      <p className="text-slate-200">Personas · Instalaciones · Entorno</p>
                    </div>
                  </div>
                }
              />

              <section id="nosotros" className="relative bg-[#F4F7FA]/58 py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div className="lg:col-span-6 rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-6 sm:p-8 shadow-[0_18px_44px_-26px_rgba(11,31,51,0.3)]">
                      <div className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="h-0.5 w-6 bg-[#587020]" />
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#587020]">
                          Propósito y enfoque técnico
                        </p>
                      </div>
                      <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F33] leading-tight">
                        Tres pilares para proteger a su personal y continuidad operativa
                      </h2>

                      <div className="mt-7 space-y-5">
                        {CORPORATE_PILLARS.map((pillar, idx) => (
                          <div
                            key={pillar.title}
                            className="flex items-start gap-4 border-t border-slate-200 pt-5 first:border-t-0 first:pt-0"
                          >
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#587020]/12 text-xs font-extrabold tabular-nums text-[#587020] mt-0.5">
                              0{idx + 1}
                            </span>
                            <div>
                              <h3 className="text-base font-extrabold text-[#0B1F33]">
                                {pillar.title}
                              </h3>
                              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                                {pillar.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                      <div className="group relative overflow-hidden rounded-2xl border border-slate-300/85 bg-[#0B1F33] aspect-[4/3] shadow-[0_24px_56px_-30px_rgba(11,31,51,0.45)]">
                        {!aboutImgFailed ? (
                          <img
                            src={MEDIA_ASSETS.aboutTeam}
                            alt="Especialistas de Pro Ambiente Industrial realizando auditoría técnica en instalaciones industriales"
                            referrerPolicy="no-referrer"
                            onError={() => setAboutImgFailed(true)}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1F33] to-[#587020] p-8 text-center text-white">
                            <p className="text-sm font-semibold">
                              Pro Ambiente Industrial · Ensenada, Baja California
                            </p>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/85 via-transparent to-transparent" />
                        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 text-white">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8FB339]">
                              Presencia técnica en campo
                            </p>
                            <p className="mt-0.5 text-sm font-bold">
                              Diagnóstico directo en planta e instalaciones
                            </p>
                          </div>
                          <img
                            src={MEDIA_ASSETS.logo}
                            alt="Logo PAI"
                            className="h-10 w-auto rounded-lg bg-white p-1 object-contain shrink-0"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="group relative overflow-hidden rounded-xl border border-slate-300/85 aspect-[16/10] bg-[#0B1F33] shadow-sm">
                          <img
                            src={MEDIA_ASSETS.ergonomicsStudy}
                            alt="Estudio de ergonomía laboral en estación de trabajo industrial"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/85 via-transparent to-transparent" />
                          <p className="absolute bottom-2.5 left-3 right-3 text-xs font-bold text-white">
                            Estudios de ergonomía laboral
                          </p>
                        </div>

                        <div className="group relative overflow-hidden rounded-xl border border-slate-300/85 aspect-[16/10] bg-[#0B1F33] shadow-sm">
                          <img
                            src={MEDIA_ASSETS.hygieneMonitoring}
                            alt="Monitoreo técnico de condiciones ambientales e higiene industrial"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/85 via-transparent to-transparent" />
                          <p className="absolute bottom-2.5 left-3 right-3 text-xs font-bold text-white">
                            Monitoreo e higiene industrial
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 6 Corporate Values — Dark Executive Engineering Band (Echoes CV Page 3) */}
                  <div className="mt-14 rounded-2xl bg-[#0B1F33]/94 blueprint-dark border border-[#587020]/55 p-6 sm:p-10 text-white shadow-[0_24px_56px_-30px_rgba(6,19,32,0.85)]">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="h-0.5 w-6 bg-[#8FB339]" />
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FB339]">
                          Principios de confianza corporativa
                        </p>
                      </div>
                      <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-white">
                        Rigor técnico, ética y acompañamiento resolutivo
                      </h2>
                    </div>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {CORPORATE_VALUES.map((val, idx) => (
                        <div
                          key={val.title}
                          className="rounded-xl border border-white/12 border-t-2 border-t-[#8FB339] bg-white/[0.06] p-5"
                        >
                          <p className="text-xs font-extrabold tabular-nums text-[#8FB339]">
                            0{idx + 1}
                          </p>
                          <h3 className="mt-1.5 text-base font-bold text-white">{val.title}</h3>
                          <p className="mt-1 text-sm text-slate-300 leading-relaxed">{val.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Conventional vs PAI Alliance Comparison */}
                  <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="rounded-2xl border border-slate-300/85 border-t-4 border-t-[#E48A42] bg-white/96 p-6 sm:p-8 shadow-[0_16px_38px_-24px_rgba(11,31,51,0.28)]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B1F33] text-[#F4A261]">
                          <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h2 className="text-lg font-extrabold text-[#0B1F33]">
                          Gestión Interna Convencional
                        </h2>
                      </div>
                      <ul className="mt-5 space-y-3.5">
                        {ALLIANCE_COMPARISON.conventional.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E48A42]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#587020]/60 border-t-4 border-t-[#8FB339] bg-[#0B1F33]/94 blueprint-dark p-6 sm:p-8 text-white shadow-[0_22px_48px_-28px_rgba(6,19,32,0.85)]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#587020] text-white">
                          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h2 className="text-lg font-extrabold text-white">La Alianza con PAI</h2>
                      </div>
                      <ul className="mt-5 space-y-3.5">
                        {ALLIANCE_COMPARISON.paiAlliance.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed"
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#8FB339] mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <ExperienceSection
                motionPaused={motionPaused}
                onRequestAdvisory={() => navigateTo('contacto')}
              />
            </>
          )}

          {/* PAGE 3: SERVICIOS (Índice de 6 áreas + Subpágina dedicada por área + Marco normativo aplicable) */}
          {activePage === 'servicios' &&
            (() => {
              const openServiceCategory = openServiceCategoryId
                ? SERVICE_CATEGORIES.find((cat) => cat.id === openServiceCategoryId) ?? null
                : null;
              const selectedInOpenCategory = openServiceCategory
                ? openServiceCategory.services.filter((s) =>
                    selectedServices.includes(`${openServiceCategory.shortTitle}: ${s}`)
                  ).length
                : 0;

              return (
                <>
                  {openServiceCategory ? (
                    <PageBanner
                      parentLabel="Servicios"
                      onNavigateParent={() => navigateTo('servicios')}
                      pageLabel={openServiceCategory.shortTitle}
                      eyebrow={`Área ${openServiceCategory.index} · Portafolio de consultoría`}
                      title={openServiceCategory.title}
                      subtitle={openServiceCategory.outcome}
                      onNavigateHome={() => navigateTo('inicio')}
                      rightSlot={
                        <div className="flex items-center gap-4 rounded-xl border border-white/25 bg-[#061320]/70 backdrop-blur-md px-5 py-3.5 text-left">
                          <div>
                            <p className="text-2xl font-extrabold tabular-nums text-white leading-none">
                              {openServiceCategory.services.length}
                            </p>
                            <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#A5CE49]">
                              Servicios
                            </p>
                          </div>
                          <span aria-hidden="true" className="h-8 w-px bg-white/20" />
                          <div>
                            <p className="text-2xl font-extrabold tabular-nums text-white leading-none">
                              {selectedInOpenCategory}
                            </p>
                            <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#A5CE49]">
                              Marcados
                            </p>
                          </div>
                        </div>
                      }
                    />
                  ) : (
                    <PageBanner
                      pageLabel="Servicios"
                      eyebrow="Nuestros servicios"
                      title="Portafolio de consultoría y automatización industrial"
                      subtitle={`Seleccione nuestro servicio destacado de automatización o cualquiera de las ${SERVICE_CATEGORIES.length} áreas para abrir su subpágina detallada.`}
                      onNavigateHome={() => navigateTo('inicio')}
                      rightSlot={
                        <div className="flex items-center gap-4 rounded-xl border border-white/25 bg-[#061320]/70 backdrop-blur-md px-5 py-3.5 text-left">
                          <div>
                            <p className="text-2xl font-extrabold tabular-nums text-white leading-none">
                              {SERVICE_CATEGORIES.length}
                            </p>
                            <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#A5CE49]">
                              Áreas
                            </p>
                          </div>
                          <span aria-hidden="true" className="h-8 w-px bg-white/20" />
                          <div>
                            <p className="text-2xl font-extrabold tabular-nums text-white leading-none">
                              {TOTAL_SERVICES}
                            </p>
                            <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#A5CE49]">
                              Servicios
                            </p>
                          </div>
                        </div>
                      }
                    />
                  )}

                  <ServiceMenu
                    openCategoryId={openServiceCategory ? openServiceCategory.id : null}
                    onOpenCategory={navigateToServiceCategory}
                    onBackToPortfolio={() => navigateTo('servicios')}
                    selectedServices={selectedServices}
                    onToggleService={handleToggleService}
                    onSelectCategoryAll={handleSelectCategoryAll}
                    onClearSelection={handleClearSelection}
                    onProceedToForm={() => navigateTo('contacto')}
                    onNavigateToTraining={() => navigateTo('capacitaciones')}
                  />

                  {!openServiceCategory && (
                    <NormativeSection onRequestAdvisory={() => navigateTo('contacto')} />
                  )}
                </>
              );
            })()}

          {/* PAGE 4: CAPACITACIONES */}
          {activePage === 'capacitaciones' && (
            <>
              <PageBanner
                pageLabel="Capacitaciones"
                eyebrow="Capacitaciones empresariales"
                title="Formación práctica para brigadas, comisiones y equipos operativos"
                subtitle="Diseñamos sesiones presenciales en planta, en línea en vivo o híbridas, alineadas a los riesgos reales de su centro de trabajo y a las disposiciones de seguridad, protección civil y ergonomía."
                onNavigateHome={() => navigateTo('inicio')}
                rightSlot={
                  <div className="rounded-xl border border-white/25 bg-[#061320]/70 backdrop-blur-md px-5 py-3.5 text-xs">
                    <p className="font-extrabold uppercase tracking-wider text-[#A5CE49]">
                      Entrenamiento aplicado
                    </p>
                    <p className="mt-1 font-semibold text-white">
                      Presencial en planta · En línea · Híbrido
                    </p>
                  </div>
                }
              />

              <TrainingCatalog
                selectedServices={selectedServices}
                onRequestCourseQuote={handleRequestCourseQuote}
              />
            </>
          )}

          {/* PAGE 5: RECURSOS TÉCNICOS */}
          {activePage === 'recursos' && (
            <>
              <PageBanner
                pageLabel="Recursos"
                eyebrow="Recursos técnicos"
                title="Guías preventivas y perfil corporativo de consultoría"
                subtitle="Notas prácticas sobre inspecciones, ergonomía y gestión ambiental, además de la descarga directa de nuestro CV institucional de servicios."
                onNavigateHome={() => navigateTo('inicio')}
                rightSlot={
                  <a
                    href={COMPANY_INFO.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="CV_de_Servicio_Consultoria_PAI.pdf"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] shadow-lg hover:bg-[#F7B47E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Descargar CV (PDF)</span>
                  </a>
                }
              />

              <TechnicalResourcesSection onRequestAdvisory={() => navigateTo('contacto')} />
            </>
          )}

          {/* PAGE 6: CONTACTO Y DIRECTORIO */}
          {activePage === 'contacto' && (
            <>
              <PageBanner
                pageLabel="Contacto"
                eyebrow="Contacto y solicitud de asesoría"
                title="Solicite una propuesta técnica adaptada a su operación"
                subtitle="Escríbanos directamente por WhatsApp o complete el formulario para generar el resumen de su solicitud listo para enviarse por WhatsApp o correo electrónico."
                onNavigateHome={() => navigateTo('inicio')}
                rightSlot={
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] shadow-lg hover:bg-[#F7B47E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
                  </a>
                }
              />

              <ProposalForm
                selectedServices={selectedServices}
                onRemoveService={handleRemoveService}
                onResetServices={handleClearSelection}
                onNavigateToServices={() => navigateTo('servicios')}
              />
            </>
          )}
        </motion.div>
      </main>

      {/* COMPACT CORPORATE FOOTER (Clean & lightweight on desktop and mobile) */}
      <footer className="relative z-10 bg-[#0B1F33] blueprint-dark text-slate-200 border-t-2 border-[#587020]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-12 pb-20 sm:pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-white/10 pb-8">
            {/* Brand & CV */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={MEDIA_ASSETS.logo}
                  alt="Logotipo Pro Ambiente Industrial"
                  className="h-9 w-auto rounded-lg bg-white p-1 object-contain shrink-0"
                />
                <div>
                  <p className="text-base font-extrabold text-white">{COMPANY_INFO.name}</p>
                  <p className="text-xs font-medium text-[#00C2A8]">
                    Seguridad Industrial · Salud Ocupacional · Medio Ambiente
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                {COMPANY_INFO.tagline}
              </p>
              <div className="mt-4">
                <a
                  href={COMPANY_INFO.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-3.5 py-2 text-xs font-bold text-white hover:bg-white/15 transition-colors"
                >
                  <FileText className="h-4 w-4 text-[#00C2A8]" aria-hidden="true" />
                  <span>Descargar CV de Consultoría (PDF)</span>
                </a>
              </div>
            </div>

            {/* 6 Clean Page Links */}
            <div className="md:col-span-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00C2A8]">
                Secciones
              </p>
              <ul className="mt-3 grid grid-cols-2 md:grid-cols-1 gap-2 text-sm">
                {ALL_PAGES.map((page) => (
                  <li key={page.id}>
                    <a
                      href={`#${page.id}`}
                      aria-current={activePage === page.id ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(page.id);
                      }}
                      className={`transition-colors ${
                        activePage === page.id
                          ? 'font-bold text-[#00C2A8]'
                          : 'text-slate-300 hover:text-[#00C2A8]'
                      }`}
                    >
                      {page.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Priority Contact & Location */}
            <div className="md:col-span-4 space-y-3 text-sm">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00C2A8]">
                Atención directa
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-white hover:text-[#00C2A8] transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#00C2A8]" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={buildMailtoUrl(
                  'Solicitud de información — Pro Ambiente Industrial',
                  'Hola Pro Ambiente Industrial, me gustaría recibir información sobre sus servicios.',
                  COMPANY_INFO.email
                )}
                className="flex items-center gap-2 text-slate-200 hover:text-[#00C2A8] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#00C2A8]" aria-hidden="true" />
                <span className="break-all">{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2 text-xs text-slate-300 pt-1">
                <MapPin className="h-4 w-4 shrink-0 text-[#00C2A8] mt-0.5" aria-hidden="true" />
                <div>
                  <p>{COMPANY_INFO.address}</p>
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-bold text-[#F4A261] hover:underline"
                  >
                    Ver en Google Maps
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Clock className="h-4 w-4 shrink-0 text-[#00C2A8]" aria-hidden="true" />
                <span>{COMPANY_INFO.schedule}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.name} ({COMPANY_INFO.shortName}). Todos
              los derechos reservados.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('contacto')}
              className="text-slate-300 hover:text-[#00C2A8] transition-colors cursor-pointer"
            >
              Ver directorio completo de especialistas →
            </button>
          </div>
        </div>
      </footer>

      {/* Smart Floating WhatsApp Button — Automatically attaches selected services & hides on Contacto */}
      {activePage !== 'contacto' && (
        <a
          href={buildWhatsAppUrl(
            selectedServices.length > 0
              ? `Hola ${COMPANY_INFO.name}, me gustaría cotizar los siguientes conceptos seleccionados:\n- ${selectedServices.join('\n- ')}`
              : undefined
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            selectedServices.length > 0
              ? `Enviar ${selectedServices.length} servicios seleccionados por WhatsApp al ${COMPANY_INFO.whatsappDisplay}`
              : `Contactar por WhatsApp al ${COMPANY_INFO.whatsappDisplay}`
          }
          className="fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-[#007F86] px-4 text-xs sm:text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(6,19,32,0.8)] ring-1 ring-[#A5CE49]/60 hover:bg-[#00666C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A5CE49] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33]"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#A5CE49]" aria-hidden="true" />
          <span className={selectedServices.length > 0 ? 'inline' : 'hidden sm:inline'}>
            {selectedServices.length > 0 ? `WhatsApp (${selectedServices.length})` : 'WhatsApp'}
          </span>
        </a>
      )}
    </div>
  );
}
