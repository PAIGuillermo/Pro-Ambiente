import {ArrowRight, Check, Filter, RotateCcw, Users} from 'lucide-react';
import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {TRAINING_CATALOG, type TrainingCourse} from '../data/portfolio';

interface TrainingCatalogProps {
  selectedServices: string[];
  onRequestCourseQuote: (courseTitle: string) => void;
}

const ALL_OPTION = 'Todas';

export function TrainingCatalog({
  selectedServices,
  onRequestCourseQuote,
}: TrainingCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_OPTION);
  const [selectedModality, setSelectedModality] = useState<string>(ALL_OPTION);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>(ALL_OPTION);

  const categories = useMemo(
    () => [ALL_OPTION, ...Array.from(new Set(TRAINING_CATALOG.map((c) => c.category)))],
    []
  );
  const modalities = useMemo(
    () => [ALL_OPTION, ...Array.from(new Set(TRAINING_CATALOG.map((c) => c.modality)))],
    []
  );
  const specialties = useMemo(
    () => [ALL_OPTION, ...Array.from(new Set(TRAINING_CATALOG.map((c) => c.specialty)))],
    []
  );

  const filteredCourses = useMemo(() => {
    return TRAINING_CATALOG.filter((course) => {
      const matchCat = selectedCategory === ALL_OPTION || course.category === selectedCategory;
      const matchMod = selectedModality === ALL_OPTION || course.modality === selectedModality;
      const matchSpec = selectedSpecialty === ALL_OPTION || course.specialty === selectedSpecialty;
      return matchCat && matchMod && matchSpec;
    });
  }, [selectedCategory, selectedModality, selectedSpecialty]);

  const hasActiveFilters =
    selectedCategory !== ALL_OPTION ||
    selectedModality !== ALL_OPTION ||
    selectedSpecialty !== ALL_OPTION;

  const resetFilters = () => {
    setSelectedCategory(ALL_OPTION);
    setSelectedModality(ALL_OPTION);
    setSelectedSpecialty(ALL_OPTION);
  };

  const isCourseSelected = (course: TrainingCourse) =>
    selectedServices.includes(`Capacitación: ${course.title}`);

  return (
    <section id="capacitaciones" className="relative bg-[#F4F7FA]/58 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Interactive Filter Controls */}
        <div className="rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-5 sm:p-6 shadow-[0_18px_42px_-26px_rgba(11,31,51,0.3)]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex-1 space-y-4">
              {/* Category Buttons */}
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#587020]">
                  <Filter className="h-3.5 w-3.5 text-[#587020]" aria-hidden="true" />
                  <span>Categoría</span>
                </p>
                <div
                  role="group"
                  aria-label="Filtrar cursos por categoría"
                  className="mt-2.5 flex flex-wrap gap-2"
                >
                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedCategory(cat)}
                        className={`inline-flex min-h-[40px] items-center rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] ${
                          active
                            ? 'bg-[#0B1F33] text-white border-b-2 border-[#8FB339] shadow-sm'
                            : 'bg-[#F4F7FA] border border-slate-300/85 text-[#0B1F33] hover:border-[#587020] hover:text-[#587020]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modality & Specialty Selects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="filterModality"
                    className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0B1F33]"
                  >
                    Modalidad
                  </label>
                  <select
                    id="filterModality"
                    value={selectedModality}
                    onChange={(e) => setSelectedModality(e.target.value)}
                    className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-slate-300/90 bg-[#F4F7FA] px-3.5 py-2 text-sm font-medium text-[#0B1F33] focus:border-[#587020] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#587020]/20"
                  >
                    {modalities.map((mod) => (
                      <option key={mod} value={mod}>
                        {mod === ALL_OPTION ? 'Todas las modalidades' : mod}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filterSpecialty"
                    className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0B1F33]"
                  >
                    Especialidad
                  </label>
                  <select
                    id="filterSpecialty"
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-slate-300/90 bg-[#F4F7FA] px-3.5 py-2 text-sm font-medium text-[#0B1F33] focus:border-[#587020] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#587020]/20"
                  >
                    {specialties.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec === ALL_OPTION ? 'Todas las especialidades' : spec}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between lg:flex-col lg:items-end gap-3 shrink-0 border-t lg:border-t-0 border-slate-200 pt-4 lg:pt-0">
              <p className="text-sm font-bold text-[#0B1F33] tabular-nums">
                {filteredCourses.length} de {TRAINING_CATALOG.length} programas
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-[#F4F7FA] px-3.5 py-2 text-xs font-bold text-[#0B1F33] hover:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Restablecer filtros</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-300/85 bg-white p-10 text-center shadow-sm">
            <p className="text-base font-bold text-[#0B1F33]">
              No se encontraron programas con la combinación seleccionada.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Restablezca los filtros o solicite un temario a la medida para su centro de trabajo.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0B1F33] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#112C47] cursor-pointer"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCourses.map((course, idx) => {
              const selected = isCourseSelected(course);

              return (
                <motion.article
                  key={course.id}
                  initial={{opacity: 0, y: 12}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.15}}
                  transition={{duration: 0.3, delay: Math.min(idx * 0.04, 0.24)}}
                  className={`card-lift flex flex-col justify-between rounded-2xl border border-t-4 p-6 shadow-[0_14px_32px_-22px_rgba(11,31,51,0.28)] ${
                    selected
                      ? 'border-[#587020] border-t-[#0B1F33] bg-[#F2F7E8]/96'
                      : 'border-slate-300/85 border-t-[#587020] bg-white/96'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#587020]">
                      <span>{course.category}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-600">{course.modality}</span>
                    </div>

                    <h2 className="mt-3 text-base font-extrabold text-[#0B1F33] leading-snug">
                      {course.title}
                    </h2>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {course.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 space-y-4">
                    <div className="flex items-start gap-2 text-xs text-slate-600">
                      <Users
                        className="h-4 w-4 shrink-0 text-[#587020] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{course.targetAudience}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRequestCourseQuote(course.title)}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] ${
                        selected
                          ? 'bg-[#587020] text-white hover:bg-[#465B17]'
                          : 'bg-[#0B1F33] text-white hover:bg-[#112C47]'
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Agregado · Ir a cotizar</span>
                        </>
                      ) : (
                        <>
                          <span>Solicitar cotización</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#F4A261]" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
