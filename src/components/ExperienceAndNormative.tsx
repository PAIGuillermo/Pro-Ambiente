import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Factory,
  FileText,
  Flame,
  HeartPulse,
  Leaf,
  Mail,
  MessageCircle,
  Scale,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  COMPANY_INFO,
  MEDIA_ASSETS,
  METHODOLOGY_STEPS,
  NORMATIVE_GROUPS,
  SECTORS_ATTENDED,
  SERVICE_CATEGORIES,
  TEAM_CONTACTS,
  TECHNICAL_ARTICLES,
  type TechnicalArticle,
} from '../data/portfolio';

const TOTAL_SERVICES = SERVICE_CATEGORIES.reduce((acc, cat) => acc + cat.services.length, 0);

const VERIFIABLE_INDICATORS = [
  {
    value: SERVICE_CATEGORIES.length,
    label: 'Áreas de consultoría',
    detail: 'Seguridad, Salud, Ambiental, Ergonomía, ISO, CNE/ASEA y Automatización',
  },
  {
    value: TOTAL_SERVICES,
    label: 'Servicios en portafolio',
    detail: 'Alcances configurables según el giro y tamaño de planta',
  },
  {
    value: METHODOLOGY_STEPS.length,
    label: 'Etapas metodológicas',
    detail: 'Identificación, evaluación, diagnóstico, planeación, implementación y seguimiento',
  },
  {
    value: TEAM_CONTACTS.length,
    label: 'Especialistas titulares',
    detail: 'Atención técnica directa sin intermediarios comerciales',
  },
] as const;

function AnimatedCounter({target, disabled}: {target: number; disabled: boolean}) {
  const [display, setDisplay] = useState(disabled ? target : 0);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (disabled) {
      setDisplay(target);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 900;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const t = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.max(1, Math.round(eased * target)));
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplay(target);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      {threshold: 0.25}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, disabled]);

  return (
    <span ref={elRef} className="tabular-nums">
      {display}
    </span>
  );
}

export function ExperienceSection({
  motionPaused,
  onRequestAdvisory,
}: {
  motionPaused: boolean;
  onRequestAdvisory: () => void;
}) {
  return (
    <section
      id="experiencia"
      className="relative bg-[#F4F7FA]/62 py-16 sm:py-20 border-t border-white/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="inline-block max-w-3xl rounded-2xl border border-white/85 bg-white/95 px-6 py-5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#587020]" />
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#587020]">
              Alcance operativo y sectores
            </p>
          </div>
          <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B1F33] leading-tight text-balance">
            Capacidad técnica estructurada para industrias y centros de trabajo
          </h2>
        </div>

        {/* Verifiable Animated Structural Counters */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {VERIFIABLE_INDICATORS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-5 sm:p-6 shadow-[0_14px_30px_-22px_rgba(11,31,51,0.28)]"
            >
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1F33]">
                <AnimatedCounter target={item.value} disabled={motionPaused} />
              </p>
              <p className="mt-2 text-sm font-bold text-[#587020]">{item.label}</p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Sectors + Verifiable Corporate Documentation & Confidentiality */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl bg-[#0B1F33]/94 blueprint-dark border border-[#587020]/55 p-6 sm:p-8 text-white shadow-[0_22px_48px_-28px_rgba(6,19,32,0.85)]">
            <div className="flex items-center gap-2.5 text-[#8FB339]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.14em]">
                Sectores productivos atendidos
              </p>
            </div>
            <h3 className="mt-2.5 text-xl font-bold text-white">
              Soluciones adaptadas a la operación real de cada giro
            </h3>
            <ul className="mt-5 divide-y divide-white/12">
              {SECTORS_ATTENDED.map((sector, idx) => (
                <li
                  key={sector}
                  className="flex items-center justify-between py-2.5 text-sm text-slate-100"
                >
                  <span className="font-medium">{sector}</span>
                  <span className="text-xs font-extrabold tabular-nums text-[#8FB339]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-300/85 bg-white/95 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_14px_34px_-22px_rgba(11,31,51,0.26)]">
            <div>
              <div className="flex items-center gap-2.5 text-[#587020]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.14em]">
                  Respaldo técnico y confidencialidad
                </p>
              </div>
              <h3 className="mt-2.5 text-xl font-bold text-[#0B1F33]">
                Atención directa por especialistas con enfoque documental
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Cada diagnóstico, carpeta normativa y trámite se atiende directamente por el equipo
                titular de Pro Ambiente Industrial, protegiendo la confidencialidad operativa de
                nuestros clientes.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#0B1F33]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#587020] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Diagnóstico situacional previo antes de proponer alcances.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#587020] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Entregables listos para inspecciones STPS, Protección Civil y ASEA.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#587020] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>CV corporativo de servicios disponible para evaluación de compras.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onRequestAdvisory}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors cursor-pointer"
              >
                <span>Solicitar asesoría</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={COMPANY_INFO.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1F33] hover:border-[#587020] transition-colors"
              >
                <FileText className="h-4 w-4 text-[#587020]" aria-hidden="true" />
                <span>Ver CV de Consultoría (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Human Credibility: 3 Principal Specialists Visible Right on Nosotros */}
        <div className="mt-10 rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-6 sm:p-8 shadow-[0_18px_42px_-26px_rgba(11,31,51,0.28)]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#587020]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#587020]">
                  Equipo titular en Ensenada, B.C.
                </p>
              </div>
              <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
                Especialistas que atienden directamente su proyecto
              </h3>
            </div>
            <p className="text-xs font-semibold text-slate-600">{COMPANY_INFO.schedule}</p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEAM_CONTACTS.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-300/80 bg-[#F4F7FA] p-5"
              >
                <div>
                  <h4 className="text-base font-extrabold text-[#0B1F33]">{member.name}</h4>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{member.specialty}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola ${member.name}, me gustaría recibir información sobre sus servicios de consultoría.`,
                      member.whatsappDigits
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#587020] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#465B17] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoUrl(
                      'Consulta técnica — Pro Ambiente Industrial',
                      `Hola ${member.name}, solicito información sobre sus servicios.`,
                      member.email
                    )}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0B1F33] hover:border-[#587020] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#587020]" aria-hidden="true" />
                    <span>Correo</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const NORMATIVE_GROUP_ICONS: Record<string, typeof ShieldCheck> = {
  'stps-seguridad': ShieldCheck,
  'stps-salud': HeartPulse,
  'stps-organizacion': Users,
  'stps-especificas': Factory,
  'proteccion-civil-ambiental': Leaf,
  'cne-asea': Flame,
};

export function NormativeSection({onRequestAdvisory}: {onRequestAdvisory: () => void}) {
  const [activeGroupId, setActiveGroupId] = useState<string>(NORMATIVE_GROUPS[0].id);
  const [showAllGroups, setShowAllGroups] = useState<boolean>(false);

  const activeIndex = Math.max(
    0,
    NORMATIVE_GROUPS.findIndex((group) => group.id === activeGroupId)
  );
  const activeGroup = NORMATIVE_GROUPS[activeIndex] ?? NORMATIVE_GROUPS[0];
  const prevGroup =
    NORMATIVE_GROUPS[(activeIndex - 1 + NORMATIVE_GROUPS.length) % NORMATIVE_GROUPS.length];
  const nextGroup = NORMATIVE_GROUPS[(activeIndex + 1) % NORMATIVE_GROUPS.length];

  const handleSelectGroup = (groupId: string) => {
    setActiveGroupId(groupId);
    setShowAllGroups(false);
  };

  return (
    <section
      id="normativa"
      className="relative bg-[#F4F7FA]/62 py-16 sm:py-20 border-t border-white/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Infographic Corporate Header Banner */}
        <div className="overflow-hidden rounded-2xl bg-[#0B1F33]/94 blueprint-dark border-b-4 border-[#587020] text-white shadow-[0_24px_56px_-30px_rgba(6,19,32,0.85)]">
          <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-0.5 w-6 bg-[#8FB339]" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FB339]">
                  Marco normativo aplicable
                </p>
              </div>
              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Agrupación de Normas NOM-STPS, Salud, Protección Civil, Ambiental y CNE/ASEA
              </h2>
              <p className="mt-3 inline-block rounded-lg bg-[#F4A261] px-3.5 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.06em] text-[#0B1F33]">
                Seguridad · Salud · Organización · Específicas · Ambiental y Energía
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                Las Normas Oficiales Mexicanas y disposiciones complementarias establecen los
                requisitos mínimos para prevenir riesgos y proteger la vida, la salud y la
                continuidad operativa de su centro de trabajo.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0">
              <img
                src={MEDIA_ASSETS.logo}
                alt="Logotipo Pro Ambiente Industrial"
                className="h-12 w-auto rounded-lg bg-white p-1.5 object-contain shadow-md"
              />
              <button
                type="button"
                onClick={onRequestAdvisory}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#00C2A8] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#2CD6BF] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Identificar qué normas me aplican</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 6-Button Group Selector */}
        <div className="mt-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="inline-block rounded-lg bg-white/95 px-3 py-1.5 text-xs sm:text-sm font-bold text-[#0B1F33] shadow-xs">
              Seleccione un grupo para desplegar las normas correspondientes:
            </p>
            <button
              type="button"
              onClick={() => setShowAllGroups((prev) => !prev)}
              aria-pressed={showAllGroups}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] ${
                showAllGroups
                  ? 'bg-[#0B1F33] text-white border-b-2 border-[#8FB339]'
                  : 'bg-white/96 border border-slate-300/85 text-[#0B1F33] hover:border-[#587020]'
              }`}
            >
              <span>
                {showAllGroups ? 'Volver a vista por botón' : 'Ver los 6 grupos completos'}
              </span>
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Agrupación de normas por categoría"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {NORMATIVE_GROUPS.map((group) => {
              const Icon = NORMATIVE_GROUP_ICONS[group.id] ?? ShieldCheck;
              const isSelected = !showAllGroups && activeGroup.id === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`norm-panel-${group.id}`}
                  onClick={() => handleSelectGroup(group.id)}
                  className={`group flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F33] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'text-white shadow-[0_14px_30px_-18px_rgba(11,31,51,0.55)]'
                      : 'bg-white/96 text-[#0B1F33] hover:bg-white shadow-xs'
                  }`}
                  style={{
                    borderColor: isSelected ? group.accentHex : 'rgba(203, 213, 225, 0.9)',
                    backgroundColor: isSelected ? group.accentHex : undefined,
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? 'rgba(255, 255, 255, 0.18)'
                          : `${group.accentHex}16`,
                        color: isSelected ? '#FFFFFF' : group.accentHex,
                      }}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-extrabold leading-snug ${
                          isSelected ? 'text-white' : 'text-[#0B1F33]'
                        }`}
                      >
                        {group.number}. {group.title}
                      </p>
                      <p
                        className={`mt-0.5 text-[11px] font-semibold tabular-nums ${
                          isSelected ? 'text-white/85' : 'text-slate-500'
                        }`}
                      >
                        {group.norms.length}{' '}
                        {group.cluster === 'stps' ? 'normas STPS' : 'disposiciones'}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? 'rotate-180 text-white' : 'text-slate-400 group-hover:text-[#0B1F33]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Expanded Normative Detail Panel (Single Selected Group or All 6 Groups) */}
        {!showAllGroups ? (
          <motion.article
            key={activeGroup.id}
            id={`norm-panel-${activeGroup.id}`}
            role="tabpanel"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="mt-6 overflow-hidden rounded-2xl border-2 bg-white shadow-[0_18px_40px_-26px_rgba(11,31,51,0.28)]"
            style={{borderColor: activeGroup.accentHex}}
          >
            {(() => {
              const ActiveIcon = NORMATIVE_GROUP_ICONS[activeGroup.id] ?? ShieldCheck;
              return (
                <>
                  {/* Color-Coded Group Header Banner */}
                  <div
                    className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-5 sm:px-7 py-4 text-white"
                    style={{backgroundColor: activeGroup.accentHex}}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 text-white">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide leading-tight">
                          {activeGroup.number}. {activeGroup.title}
                        </h3>
                        <p className="text-xs font-semibold text-white/85">
                          {activeGroup.authority} · {activeGroup.norms.length}{' '}
                          {activeGroup.cluster === 'stps' ? 'normas aplicables' : 'disposiciones'}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-white/90 whitespace-nowrap shrink-0 tabular-nums">
                      Bloque {activeGroup.number} de {NORMATIVE_GROUPS.length}
                    </span>
                  </div>

                  {/* Group Summary + Complete Checkmarked Norms List in 2 Scannable Columns */}
                  <div className="p-5 sm:p-7">
                    <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed pb-5 border-b border-slate-200">
                      {activeGroup.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
                      {activeGroup.norms.map((norm) => (
                        <li
                          key={norm.code}
                          className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-[#F8FAFC] p-3 text-xs sm:text-sm"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{color: activeGroup.accentHex}}
                            aria-hidden="true"
                          />
                          <div className="leading-snug">
                            <span className="font-extrabold text-[#0B1F33] tabular-nums">
                              {norm.code}
                            </span>{' '}
                            <span className="text-slate-700">{norm.name}</span>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Sequential Prev / Next Group Navigation */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                      <button
                        type="button"
                        onClick={() => handleSelectGroup(prevGroup.id)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#0B1F33] hover:border-[#587020] hover:text-[#587020] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          Anterior: {prevGroup.number}. {prevGroup.title}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectGroup(nextGroup.id)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B1F33] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#112C47] transition-colors cursor-pointer"
                      >
                        <span>
                          Siguiente: {nextGroup.number}. {nextGroup.title}
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[#8FB339]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </motion.article>
        ) : (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {NORMATIVE_GROUPS.map((group) => {
              const Icon = NORMATIVE_GROUP_ICONS[group.id] ?? ShieldCheck;
              return (
                <motion.article
                  key={group.id}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                  className="overflow-hidden rounded-2xl border-2 bg-white shadow-[0_14px_34px_-26px_rgba(11,31,51,0.22)] flex flex-col"
                  style={{borderColor: group.accentHex}}
                >
                  {/* Color-Coded Group Header Banner */}
                  <div
                    className="flex items-center justify-between gap-3 px-5 py-3.5 text-white"
                    style={{backgroundColor: group.accentHex}}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wide leading-tight">
                        {group.number}. {group.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/85 whitespace-nowrap shrink-0">
                      {group.authority}
                    </span>
                  </div>

                  {/* Group Summary + Checkmarked Norms List */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed pb-4 border-b border-slate-200">
                      {group.description}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {group.norms.map((norm) => (
                        <li key={norm.code} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{color: group.accentHex}}
                            aria-hidden="true"
                          />
                          <div className="leading-snug">
                            <span className="font-extrabold text-[#0B1F33] tabular-nums">
                              {norm.code}
                            </span>{' '}
                            <span className="text-slate-600">{norm.name}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Bottom 3-Column Reference Summary Strip (inspired by the infographic footer) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-300/85 bg-white/96 p-5 shadow-sm">
            <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#0B1F33]">
              ¿Por qué son importantes?
            </p>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#007F86] mt-0.5"
                  aria-hidden="true"
                />
                <span>Ayudan a prevenir accidentes y enfermedades de trabajo.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#007F86] mt-0.5"
                  aria-hidden="true"
                />
                <span>Protegen la vida, salud e integridad de los trabajadores.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#007F86] mt-0.5"
                  aria-hidden="true"
                />
                <span>Mejoran la productividad y el cumplimiento legal ante autoridades.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#F4A261]/70 bg-[#FFF5EC]/96 p-5 shadow-sm">
            <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#0B1F33]">
              <AlertTriangle className="h-4 w-4 text-[#C86D1F]" aria-hidden="true" />
              <span>Recuerda</span>
            </p>
            <p className="mt-3 text-sm font-semibold text-[#0B1F33] leading-relaxed">
              Cumplir con las NOM-STPS y regulaciones ambientales no es un gasto: es una inversión
              en la seguridad de su personal y la continuidad de su empresa.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-300/85 bg-white/96 p-5 shadow-sm">
            <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#0B1F33]">
              <Scale className="h-4 w-4 text-[#007F86]" aria-hidden="true" />
              <span>Fuentes de referencia</span>
            </p>
            <p className="mt-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              Secretaría del Trabajo y Previsión Social (STPS) — Marco Normativo en Materia de
              Seguridad y Salud en el Trabajo, Protección Civil, Autoridades Ambientales Estatales y
              Federales, Comisión Nacional de Energía (CNE) y ASEA.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TechnicalResourcesSection({onRequestAdvisory}: {onRequestAdvisory: () => void}) {
  const [openArticle, setOpenArticle] = useState<TechnicalArticle | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!openArticle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openArticle]);

  return (
    <>
      <section id="recursos" className="relative bg-[#F4F7FA]/58 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* 3 Technical Articles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TECHNICAL_ARTICLES.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.3, delay: idx * 0.06}}
                className="group card-lift overflow-hidden rounded-2xl border border-slate-300/85 bg-white/96 flex flex-col shadow-[0_16px_38px_-24px_rgba(11,31,51,0.3)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0B1F33] border-b-2 border-[#587020]">
                  {!failedImages[article.id] ? (
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({...prev, [article.id]: true}))}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1F33] to-[#587020] text-white">
                      <BookOpen className="h-8 w-8 opacity-75" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#587020]">
                      <span>{article.category}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{article.readTime}</span>
                    </div>
                    <h2 className="mt-2.5 text-lg font-extrabold text-[#0B1F33] leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenArticle(article)}
                    className="mt-5 inline-flex min-h-[42px] items-center gap-1.5 text-sm font-bold text-[#587020] hover:text-[#0B1F33] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] rounded"
                  >
                    <span>Leer guía completa</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Highlighted Corporate CV Banner */}
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-[#0B1F33] blueprint-dark border border-[#587020]/55 p-6 sm:p-8 text-white shadow-[0_24px_52px_-28px_rgba(6,19,32,0.85)]">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#587020] text-white shadow-sm">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8FB339]">
                  Documento oficial para dirección y compras
                </p>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-white">
                  CV de Servicios de Consultoría — Pro Ambiente Industrial
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Consulte o descargue nuestro portafolio corporativo actualizado en formato PDF
                  para compartir internamente con su equipo.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-extrabold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ver PDF</span>
              </a>
              <a
                href={COMPANY_INFO.cvPdfUrl}
                download="CV_de_Servicio_Consultoria_PAI.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FB339]"
              >
                <Download className="h-4 w-4 shrink-0 text-[#8FB339]" aria-hidden="true" />
                <span>Descargar</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Technical Article Reader Modal */}
      {openArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061320]/75 backdrop-blur-sm p-4"
          onClick={() => setOpenArticle(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#007F86]">
                  {openArticle.category} · {openArticle.readTime}
                </p>
                <h2
                  id="article-modal-title"
                  className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#0B1F33] leading-snug"
                >
                  {openArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                aria-label="Cerrar artículo técnico"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#0B1F33] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {openArticle.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-[#F4F7FA] p-5 border border-slate-200">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#007F86]">
                Puntos clave de verificación
              </p>
              <ul className="mt-3 space-y-2.5">
                {openArticle.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#0B1F33]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#007F86] mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpenArticle(null);
                  onRequestAdvisory();
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2 text-sm font-bold text-[#0B1F33] hover:bg-[#F7B47E] cursor-pointer"
              >
                <span>Solicitar asesoría sobre este tema</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
