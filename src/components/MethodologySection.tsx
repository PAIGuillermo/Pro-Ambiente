import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileSearch,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {METHODOLOGY_STEPS} from '../data/portfolio';

interface MethodologySectionProps {
  motionPaused: boolean;
  onRequestAdvisory: () => void;
}

const STEP_ICONS = [Search, ShieldCheck, FileSearch, Compass, ClipboardList, RefreshCw];

// Coordinates for the interactive SVG risk-control progression curve (6 stages)
const DIAGRAM_NODES = [
  {x: 52, y: 172, riskLevel: 'Peligros identificados'},
  {x: 138, y: 146, riskLevel: 'Riesgos evaluados'},
  {x: 224, y: 120, riskLevel: 'Diagnóstico base'},
  {x: 310, y: 92, riskLevel: 'Plan priorizado'},
  {x: 396, y: 64, riskLevel: 'Controles en sitio'},
  {x: 482, y: 38, riskLevel: 'Operación controlada'},
];

const CURVE_PATH =
  'M 52 172 L 138 146 L 224 120 L 310 92 L 396 64 L 482 38';
const AREA_PATH = `${CURVE_PATH} L 482 184 L 52 184 Z`;

export function MethodologySection({
  motionPaused,
  onRequestAdvisory,
}: MethodologySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = METHODOLOGY_STEPS[activeIndex] ?? METHODOLOGY_STEPS[0];
  const ActiveIcon = STEP_ICONS[activeIndex] ?? Search;

  const totalSteps = METHODOLOGY_STEPS.length;
  const progressRatio = (activeIndex + 1) / totalSteps;
  const activeNode = DIAGRAM_NODES[activeIndex] ?? DIAGRAM_NODES[0];

  return (
    <section
      id="metodologia"
      className="relative overflow-hidden bg-[#0B1F33]/88 backdrop-blur-[2px] border-t-2 border-[#587020] py-14 sm:py-20 text-white"
    >
      {/* Subtle animated geometric grid background */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-20 ${motionPaused ? 'motion-paused' : ''}`}
      >
        <div
          className="animate-grid-drift h-[calc(100%+96px)] w-[calc(100%+96px)] -translate-x-12 -translate-y-12"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(143,179,57,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,194,168,0.16) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-6 bg-[#8FB339]" />
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#8FB339]">
                Metodología de trabajo
              </p>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
              Seis etapas estructuradas para llevar su operación al cumplimiento continuo
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Trabajamos con orden técnico desde la identificación inicial hasta el seguimiento
              permanente. Seleccione cada etapa para revisar entregables y su impacto en el control
              de riesgos.
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestAdvisory}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F4A261] px-5 py-2.5 text-sm font-bold text-[#0B1F33] hover:bg-[#F7B47E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2A8]"
          >
            <span>Agendar diagnóstico inicial</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive 6-Stage Process Timeline */}
        <div
          role="tablist"
          aria-label="Etapas de la metodología PAI"
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {METHODOLOGY_STEPS.map((item, idx) => {
            const StepIcon = STEP_ICONS[idx] ?? Search;
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C2A8] ${
                  isActive
                    ? 'border-[#00C2A8] bg-[#007F86]/25 shadow-[0_14px_34px_-18px_rgba(0,194,168,0.6)]'
                    : isCompleted
                      ? 'border-[#00C2A8]/35 bg-white/[0.06] hover:bg-white/[0.1]'
                      : 'border-white/12 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#00C2A8] text-[#0B1F33]'
                        : isCompleted
                          ? 'bg-[#007F86]/45 text-[#00C2A8]'
                          : 'bg-white/10 text-slate-300 group-hover:text-white'
                    }`}
                  >
                    <StepIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold tabular-nums text-slate-400">
                    Etapa {item.step}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="mt-1 text-xs text-[#2CD6BF] leading-snug">
                    {item.riskReductionLabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail + Interactive Risk Management SVG Diagram */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Detail Panel */}
          <motion.div
            key={activeStep.step}
            role="tabpanel"
            aria-label={`Etapa ${activeStep.step}: ${activeStep.title}`}
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 glass-dark rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#00C2A8]/20 text-[#00C2A8]">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#00C2A8] tabular-nums">
                    Etapa {activeStep.step} de 0{totalSteps}
                  </p>
                  <h3 className="text-2xl font-extrabold text-white">{activeStep.title}</h3>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-200 leading-relaxed">
                {activeStep.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-300">
                  Entregables clave de esta etapa
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {activeStep.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2.5 text-sm text-slate-100"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#00C2A8] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
              <span className="text-xs text-slate-300">
                Resultado esperado:{' '}
                <strong className="text-[#F4A261]">{activeStep.riskReductionLabel}</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  className="inline-flex min-h-[38px] items-center rounded-lg border border-white/15 px-3 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1))}
                  disabled={activeIndex === totalSteps - 1}
                  className="inline-flex min-h-[38px] items-center rounded-lg bg-[#007F86] px-3.5 text-xs font-semibold text-white hover:bg-[#009AA1] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Siguiente etapa
                </button>
              </div>
            </div>
          </motion.div>

          {/* Interactive SVG Risk Control Diagram */}
          <div className="lg:col-span-6 glass-dark rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#00C2A8]">
                  Diagrama interactivo de gestión de riesgos
                </p>
                <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
                  Madurez operativa y control normativo por etapa
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-300 tabular-nums">
                Avance del ciclo: {Math.round(progressRatio * 100)}%
              </span>
            </div>

            <div className="mt-5">
              <svg
                viewBox="0 0 544 218"
                role="img"
                aria-label="Diagrama interactivo de madurez y control de riesgos a lo largo de las 6 etapas de la metodología"
                className="w-full h-auto"
              >
                <defs>
                  <linearGradient id="paiControlGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F4A261" />
                    <stop offset="50%" stopColor="#00C2A8" />
                    <stop offset="100%" stopColor="#2CD6BF" />
                  </linearGradient>
                  <linearGradient id="paiAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00C2A8" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#00C2A8" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal reference grid lines */}
                {[42, 86, 130, 174].map((y) => (
                  <line
                    key={y}
                    x1="28"
                    y1={y}
                    x2="516"
                    y2={y}
                    stroke="rgba(255,255,255,0.1)"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Y-axis descriptive labels */}
                <text x="28" y="26" fill="#94A3B8" fontSize="10" fontWeight="600">
                  Control preventivo y cumplimiento sostenido
                </text>
                <text x="28" y="196" fill="#94A3B8" fontSize="10">
                  Operación reactiva / brechas sin identificar
                </text>

                {/* Area fill under curve */}
                <path d={AREA_PATH} fill="url(#paiAreaGrad)" />

                {/* Base muted track */}
                <path
                  d={CURVE_PATH}
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Animated active progression path */}
                <motion.path
                  d={CURVE_PATH}
                  fill="none"
                  stroke="url(#paiControlGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{pathLength: Math.max(0.05, activeIndex / (totalSteps - 1))}}
                  transition={{duration: motionPaused ? 0 : 0.45, ease: [0.16, 1, 0.3, 1]}}
                />

                {/* Interactive Stage Nodes */}
                {DIAGRAM_NODES.map((node, idx) => {
                  const isCurrent = idx === activeIndex;
                  const isReached = idx <= activeIndex;

                  return (
                    <g
                      key={node.riskLevel}
                      role="button"
                      tabIndex={0}
                      aria-label={`Seleccionar etapa ${METHODOLOGY_STEPS[idx].title}`}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveIndex(idx);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isCurrent && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="14"
                          fill="rgba(0,194,168,0.22)"
                          stroke="#00C2A8"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isCurrent ? 6.5 : 5}
                        fill={isCurrent ? '#F4A261' : isReached ? '#00C2A8' : '#193D5E'}
                        stroke="#0B1F33"
                        strokeWidth="2"
                      />
                      <text
                        x={node.x}
                        y="212"
                        textAnchor="middle"
                        fill={isCurrent ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="9.5"
                        fontWeight={isCurrent ? '700' : '500'}
                      >
                        {METHODOLOGY_STEPS[idx].shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-300">
              <span>
                Etapa activa:{' '}
                <strong className="text-white">
                  {activeStep.step} · {activeStep.title}
                </strong>
              </span>
              <span className="text-[#00C2A8] font-semibold">{activeNode.riskLevel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
