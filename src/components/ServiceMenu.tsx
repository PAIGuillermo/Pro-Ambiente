import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Flame,
  GraduationCap,
  HeartPulse,
  Layers,
  Leaf,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {motion} from 'motion/react';
import {buildWhatsAppUrl, SERVICE_CATEGORIES} from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof ShieldCheck> = {
  'seguridad-higiene': ShieldCheck,
  'salud-ocupacional': HeartPulse,
  ambiental: Leaf,
  ergonomia: Activity,
  'sistema-gestion': Layers,
  'cne-asea': Flame,
  'automatizacion-industrial': Cpu,
};

interface ServiceMenuProps {
  openCategoryId: string | null;
  onOpenCategory: (categoryId: string) => void;
  onBackToPortfolio: () => void;
  selectedServices: string[];
  onToggleService: (serviceLabel: string) => void;
  onSelectCategoryAll: (categoryServices: string[], categoryTitle: string) => void;
  onClearSelection: () => void;
  onProceedToForm: () => void;
  onNavigateToTraining: () => void;
}

export function ServiceMenu({
  openCategoryId,
  onOpenCategory,
  onBackToPortfolio,
  selectedServices,
  onToggleService,
  onSelectCategoryAll,
  onClearSelection,
  onProceedToForm,
  onNavigateToTraining,
}: ServiceMenuProps) {
  const activeCategory = openCategoryId
    ? SERVICE_CATEGORIES.find((category) => category.id === openCategoryId) ?? null
    : null;

  // MODE 1: DEDICATED MINI-SUBPAGE FOR A SINGLE CONSULTING AREA
  if (activeCategory) {
    const activeIndex = SERVICE_CATEGORIES.findIndex((cat) => cat.id === activeCategory.id);
    const prevCategory =
      SERVICE_CATEGORIES[
        (activeIndex - 1 + SERVICE_CATEGORIES.length) % SERVICE_CATEGORIES.length
      ];
    const nextCategory = SERVICE_CATEGORIES[(activeIndex + 1) % SERVICE_CATEGORIES.length];
    const CategoryIcon = CATEGORY_ICONS[activeCategory.id] ?? ShieldCheck;

    const scopedLabels = activeCategory.services.map(
      (service) => `${activeCategory.shortTitle}: ${service}`
    );
    const selectedInArea = scopedLabels.filter((label) => selectedServices.includes(label));
    const allInCategorySelected = selectedInArea.length === activeCategory.services.length;

    const areaWhatsAppMessage =
      selectedInArea.length > 0
        ? `Hola Pro Ambiente Industrial, estoy consultando el área "${activeCategory.title}" y me interesan los siguientes servicios:\n- ${selectedInArea.join('\n- ')}`
        : `Hola Pro Ambiente Industrial, me gustaría recibir información sobre "${activeCategory.title}".`;

    return (
      <section id="servicios-subpagina" className="relative bg-[#F4F7FA]/58 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Top Subpage Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300/90 bg-white/96 px-4 py-2 text-sm font-bold text-[#0B1F33] shadow-xs hover:border-[#587020] hover:text-[#587020] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Volver al portafolio ({SERVICE_CATEGORIES.length} áreas)</span>
            </button>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full">
              {SERVICE_CATEGORIES.map((category) => {
                const isCurrent = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => onOpenCategory(category.id)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`inline-flex min-h-[36px] items-center rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] ${
                      isCurrent
                        ? 'bg-[#0B1F33] text-white border-b-2 border-[#8FB339]'
                        : category.featured
                          ? 'bg-[#FFF5EC] border border-[#F4A261] text-[#0B1F33] hover:bg-[#F4A261]/25'
                          : 'bg-white/90 border border-slate-300/80 text-[#0B1F33] hover:border-[#587020] hover:text-[#587020]'
                    }`}
                  >
                    {category.index} {category.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Visual Header Banner when the Area has an Image (e.g. Sistemas Automatizados) */}
          {activeCategory.image && (
            <motion.div
              key={`${activeCategory.id}-feature`}
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="mb-6 overflow-hidden rounded-2xl border-2 border-[#587020] bg-[#0B1F33] blueprint-dark text-white shadow-[0_24px_56px_-28px_rgba(6,19,32,0.9)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] overflow-hidden bg-[#061320]">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt ?? activeCategory.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0B1F33]/40"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-lg bg-[#F4A261] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0B1F33] shadow-md">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Servicio destacado</span>
                  </span>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A5CE49]">
                    Ingeniería aplicada a su planta
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {activeCategory.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-100 leading-relaxed">
                    {activeCategory.description}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-bold text-slate-100">
                    <li className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A5CE49]" aria-hidden="true" />
                      <span>Procesos optimizados</span>
                    </li>
                    <li className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A5CE49]" aria-hidden="true" />
                      <span>Menores costos operativos</span>
                    </li>
                    <li className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A5CE49]" aria-hidden="true" />
                      <span>Eficiencia y confiabilidad</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {/* Focused Subpage Content Card */}
          <motion.div
            key={activeCategory.id}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-5 sm:p-8 lg:p-10 shadow-[0_22px_52px_-26px_rgba(11,31,51,0.34)]"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200 pb-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#587020]/12 text-[#587020] mt-0.5">
                  <CategoryIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#587020]">
                    <span className="tabular-nums font-extrabold">Área {activeCategory.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {activeCategory.services.length} servicios disponibles
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F33]">
                    {activeCategory.image ? 'Alcances incluidos en este servicio' : activeCategory.title}
                  </h2>
                  {!activeCategory.image && (
                    <>
                      <p className="mt-2 text-sm sm:text-base font-semibold text-[#007F86]">
                        {activeCategory.outcome}
                      </p>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        {activeCategory.description}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectCategoryAll(activeCategory.services, activeCategory.shortTitle)
                }
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#0B1F33]/25 bg-[#E8EEF3] px-4 py-2 text-sm font-bold text-[#0B1F33] hover:bg-[#0B1F33] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020]"
              >
                {allInCategorySelected ? 'Quitar toda el área' : 'Seleccionar toda el área'}
              </button>
            </div>

            <p className="mt-5 text-xs sm:text-sm font-semibold text-slate-600">
              Marque los conceptos específicos que requiere atender para incluirlos automáticamente
              en su propuesta o consulta por WhatsApp:
            </p>

            {/* Selectable Services Grid */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeCategory.services.map((service) => {
                const scopedLabel = `${activeCategory.shortTitle}: ${service}`;
                const isSelected = selectedServices.includes(scopedLabel);

                return (
                  <button
                    key={scopedLabel}
                    type="button"
                    role="checkbox"
                    aria-checked={isSelected}
                    onClick={() => onToggleService(scopedLabel)}
                    className={`group flex min-h-[56px] items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] ${
                      isSelected
                        ? 'border-[#587020] bg-[#587020]/[0.08] text-[#0B1F33] shadow-sm'
                        : 'border-slate-300/80 bg-[#F4F7FA] text-slate-800 hover:border-[#587020]/60 hover:bg-white hover:text-[#0B1F33]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isSelected
                          ? 'border-[#587020] bg-[#587020] text-white'
                          : 'border-slate-400 bg-white group-hover:border-[#587020]'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                    </span>
                    <span className="text-sm font-medium leading-snug">{service}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Subpage Direct Action Bar (Proposal + Area WhatsApp) */}
          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between rounded-2xl bg-[#0B1F33] blueprint-dark px-6 py-6 text-white shadow-[0_24px_54px_-28px_rgba(6,19,32,0.9)] border border-[#587020]/55">
            <div>
              <p className="text-base font-bold text-white tabular-nums">
                {selectedServices.length === 0
                  ? `¿Le interesa ${activeCategory.shortTitle}?`
                  : selectedServices.length === 1
                    ? '1 concepto seleccionado para su propuesta'
                    : `${selectedServices.length} conceptos seleccionados para su propuesta`}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                {selectedServices.length === 0
                  ? 'Marque uno o más servicios arriba, o escríbanos directamente para recibir asesoría sobre esta área.'
                  : 'Su selección se cargará automáticamente al solicitar propuesta o escribir por WhatsApp.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {selectedServices.length > 0 && (
                <button
                  type="button"
                  onClick={onClearSelection}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
                >
                  Limpiar
                </button>
              )}
              <a
                href={buildWhatsAppUrl(areaWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#587020] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#465B17] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onProceedToForm}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
              >
                <span>Solicitar propuesta económica</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Sequential Area Subpage Navigation */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-300/85 bg-white/96 p-4 shadow-xs">
            <button
              type="button"
              onClick={() => onOpenCategory(prevCategory.id)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-2 text-xs sm:text-sm font-bold text-[#0B1F33] hover:border-[#587020] hover:text-[#587020] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Anterior: {prevCategory.index} {prevCategory.shortTitle}
              </span>
            </button>

            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex min-h-[42px] items-center gap-1.5 text-xs sm:text-sm font-bold text-[#587020] hover:text-[#0B1F33] transition-colors cursor-pointer"
            >
              <span>Ver las {SERVICE_CATEGORIES.length} áreas</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenCategory(nextCategory.id)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B1F33] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#112C47] transition-colors cursor-pointer"
            >
              <span>
                Siguiente: {nextCategory.index} {nextCategory.shortTitle}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#8FB339]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  // MODE 2: PORTFOLIO INDEX — FEATURED AUTOMATION SPOTLIGHT + 6 NORMATIVE AREA BUTTONS
  const featuredCategory = SERVICE_CATEGORIES.find((cat) => cat.featured);
  const standardCategories = SERVICE_CATEGORIES.filter((cat) => !cat.featured);
  const featuredSelectedCount = featuredCategory
    ? featuredCategory.services.filter((s) =>
        selectedServices.includes(`${featuredCategory.shortTitle}: ${s}`)
      ).length
    : 0;

  return (
    <section id="servicios" className="relative bg-[#F4F7FA]/58 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Highlighted Featured Service Spotlight (Sistemas Automatizados a la Medida) */}
        {featuredCategory && (
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            className="mb-8 overflow-hidden rounded-2xl border-2 border-[#587020] bg-[#0B1F33] blueprint-dark text-white shadow-[0_26px_58px_-28px_rgba(6,19,32,0.92)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {featuredCategory.image && (
                <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] overflow-hidden bg-[#061320]">
                  <img
                    src={featuredCategory.image}
                    alt={featuredCategory.imageAlt ?? featuredCategory.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F33]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0B1F33]/40"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-lg bg-[#F4A261] px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B1F33] shadow-md">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Servicio destacado · Área {featuredCategory.index}</span>
                  </span>
                </div>
              )}

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#A5CE49]">
                    <span>Automatización industrial e ingeniería</span>
                    <span className="tabular-nums text-slate-300">
                      {featuredCategory.services.length} servicios
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {featuredCategory.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-100 leading-relaxed">
                    {featuredCategory.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => onOpenCategory(featuredCategory.id)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A5CE49]"
                  >
                    <span>
                      Abrir subpágina de automatización
                      {featuredSelectedCount > 0 ? ` (${featuredSelectedCount})` : ''}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hola Pro Ambiente Industrial, me interesa conocer más sobre sus "${featuredCategory.title}" para optimizar nuestros procesos productivos.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#A5CE49]" aria-hidden="true" />
                    <span>Cotizar por WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="inline-block rounded-2xl border border-white/85 bg-white/95 px-5 py-4 shadow-xs">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-0.5 w-5 bg-[#587020]" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#587020]">
                Áreas de consultoría normativa y cumplimiento
              </p>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
              Elija un área para abrir su subpágina detallada de servicios
            </h2>
          </div>
        </div>

        {/* 6 Clickable Normative Area Buttons (Each Opens a Dedicated Mini-Subpage) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {standardCategories.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] ?? ShieldCheck;
            const countInCat = category.services.filter((s) =>
              selectedServices.includes(`${category.shortTitle}: ${s}`)
            ).length;

            return (
              <motion.button
                key={category.id}
                type="button"
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.24, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1]}}
                onClick={() => onOpenCategory(category.id)}
                className="group card-lift flex flex-col justify-between rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-6 text-left shadow-[0_18px_40px_-26px_rgba(11,31,51,0.3)] hover:border-[#587020] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] focus-visible:ring-offset-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#587020]/12 text-[#587020] group-hover:bg-[#587020] group-hover:text-white transition-colors">
                      <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2 text-xs font-bold tabular-nums">
                      <span className="text-[#587020]">{category.index}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{category.services.length} servicios</span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg sm:text-xl font-extrabold text-[#0B1F33] group-hover:text-[#587020] transition-colors leading-snug">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#007F86] leading-snug">
                    {category.outcome}
                  </p>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0B1F33] group-hover:text-[#587020] transition-colors">
                    <span>Abrir área de servicios</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>

                  {countInCat > 0 && (
                    <span className="rounded-md bg-[#587020]/12 px-2 py-0.5 text-xs font-extrabold tabular-nums text-[#587020]">
                      {countInCat} marc.
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selection Action Bar */}
        <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-[#0B1F33] blueprint-dark px-6 py-6 text-white shadow-[0_24px_54px_-28px_rgba(6,19,32,0.9)] border border-[#587020]/55">
          <div>
            <p className="text-base font-bold text-white tabular-nums">
              {selectedServices.length === 0
                ? 'Ningún servicio marcado aún'
                : selectedServices.length === 1
                  ? '1 concepto seleccionado para su propuesta'
                  : `${selectedServices.length} conceptos seleccionados para su propuesta`}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {selectedServices.length === 0
                ? 'Entre a cualquier área arriba para marcar servicios o avance directo a Contacto.'
                : 'Los conceptos marcados se cargarán automáticamente en el formulario de solicitud.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {selectedServices.length > 0 && (
              <button
                type="button"
                onClick={onClearSelection}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
              >
                Limpiar selección
              </button>
            )}
            <button
              type="button"
              onClick={onProceedToForm}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
            >
              <span>Solicitar propuesta económica</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean Direct Link to Training Catalog */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-300/85 bg-white/96 px-5 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#587020]/12 text-[#587020]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm text-slate-700">
              <strong className="text-[#0B1F33]">¿Requiere cursos para su personal?</strong>{' '}
              Consulte los programas para brigadas, CSH, EPP y ergonomía.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateToTraining}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#587020] hover:text-[#0B1F33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Ir a Capacitaciones</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
