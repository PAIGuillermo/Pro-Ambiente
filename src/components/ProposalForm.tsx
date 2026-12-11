import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useState, type FormEvent} from 'react';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  COMPANY_INFO,
  SERVICE_CATEGORIES,
  TEAM_CONTACTS,
} from '../data/portfolio';

export interface ProposalSubmission {
  companyName: string;
  contactName: string;
  role: string;
  phone: string;
  email: string;
  requestedProposal: string;
  selectedServices: string[];
  comments: string;
}

interface ProposalFormProps {
  selectedServices: string[];
  onRemoveService: (serviceLabel: string) => void;
  onResetServices: () => void;
  onNavigateToServices: () => void;
}

interface FormErrors {
  companyName?: string;
  contactName?: string;
  role?: string;
  phone?: string;
  email?: string;
  requestedProposal?: string;
}

export function ProposalForm({
  selectedServices,
  onRemoveService,
  onResetServices,
  onNavigateToServices,
}: ProposalFormProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [role, setRole] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [customProposal, setCustomProposal] = useState('');
  const [comments, setComments] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<ProposalSubmission | null>(null);
  const [copiedEmailKey, setCopiedEmailKey] = useState<string | null>(null);
  const [selectedContactId, setSelectedContactId] = useState(TEAM_CONTACTS[0].id);

  const activeContact =
    TEAM_CONTACTS.find((member) => member.id === selectedContactId) ?? TEAM_CONTACTS[0];

  const handleCopyEmail = async (emailAddr: string) => {
    try {
      await navigator.clipboard.writeText(emailAddr);
      setCopiedEmailKey(emailAddr);
      window.setTimeout(() => {
        setCopiedEmailKey((current) => (current === emailAddr ? null : current));
      }, 2400);
    } catch {
      setCopiedEmailKey(null);
    }
  };

  const getValidationErrors = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!companyName.trim()) {
      nextErrors.companyName = 'Ingrese el nombre de la empresa.';
    }
    if (!contactName.trim()) {
      nextErrors.contactName = 'Ingrese el nombre de quien solicita el servicio.';
    }
    if (!role.trim()) {
      nextErrors.role = 'Ingrese su puesto en la empresa.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'Ingrese un teléfono de contacto.';
    } else if (phoneDigits.length < 8) {
      nextErrors.phone = 'Ingrese un teléfono válido de al menos 8 dígitos.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Ingrese un correo electrónico.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Verifique el formato del correo electrónico.';
    }

    if (selectedServices.length === 0 && !customProposal.trim()) {
      nextErrors.requestedProposal =
        'Seleccione al menos un servicio o capacitación, o indique el área de propuesta que requiere.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = getValidationErrors();
    setErrors(nextErrors);

    const firstErrorKey = Object.keys(nextErrors)[0] as keyof FormErrors | undefined;
    if (firstErrorKey) {
      const errorField = document.getElementById(firstErrorKey);
      if (errorField) {
        errorField.scrollIntoView({behavior: 'smooth', block: 'center'});
        errorField.focus({preventScroll: true});
      }
      return;
    }

    const summaryText =
      selectedServices.length > 0 && customProposal.trim()
        ? `${selectedServices.join('; ')} — ${customProposal.trim()}`
        : selectedServices.length > 0
          ? selectedServices.join('; ')
          : customProposal.trim();

    setSubmittedData({
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      role: role.trim(),
      phone: phone.trim(),
      email: email.trim(),
      requestedProposal: summaryText,
      selectedServices: [...selectedServices],
      comments: comments.trim(),
    });

    const sectionEl = document.getElementById('contacto');
    if (sectionEl) {
      sectionEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleStartNew = () => {
    setSubmittedData(null);
    setCompanyName('');
    setContactName('');
    setRole('');
    setPhone('');
    setEmail('');
    setCustomProposal('');
    setComments('');
    setErrors({});
    onResetServices();
  };

  const buildSummaryMessage = (data: ProposalSubmission) => {
    const lines = [
      `Solicitud de propuesta económica — ${COMPANY_INFO.name}`,
      `Empresa: ${data.companyName}`,
      `Solicitante: ${data.contactName} (${data.role})`,
      `Teléfono: ${data.phone}`,
      `Correo: ${data.email}`,
      `Propuesta solicitada: ${data.requestedProposal}`,
    ];
    if (data.comments) {
      lines.push(`Comentarios adicionales: ${data.comments}`);
    }
    return lines.join('\n');
  };

  const inputBaseClass =
    'mt-1.5 block w-full min-h-[46px] rounded-xl border border-slate-300/90 bg-[#F4F7FA] px-4 py-2.5 text-sm text-[#0B1F33] placeholder:text-slate-400 transition-colors focus:border-[#587020] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#587020]/20';

  const buildQuickWhatsAppMessage = () => {
    const parts: string[] = [
      `Hola ${COMPANY_INFO.name}, me gustaría solicitar una propuesta técnica.`,
    ];
    if (companyName.trim()) parts.push(`Empresa: ${companyName.trim()}`);
    if (selectedServices.length > 0) {
      parts.push(`Servicios de interés: ${selectedServices.join('; ')}`);
    } else if (customProposal.trim()) {
      parts.push(`Área de interés: ${customProposal.trim()}`);
    }
    return parts.join('\n');
  };

  return (
    <section id="contacto" className="relative bg-[#F4F7FA]/58 py-12 sm:py-16">
      <div id="solicitud" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Priority Direct Channel & Location Card */}
          <div className="lg:col-span-5 space-y-5">
            {/* Primary Contact Card */}
            <div className="rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-6 space-y-5 shadow-[0_18px_40px_-26px_rgba(11,31,51,0.3)]">
              <div>
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-0.5 w-5 bg-[#587020]" />
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#587020]">
                    Atención prioritaria
                  </p>
                </div>
                <h2 className="mt-2 text-xl font-extrabold text-[#0B1F33]">
                  Canales directos de respuesta
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Contáctenos de inmediato por WhatsApp o correo, o utilice el formulario para
                  estructurar su solicitud.
                </p>
                <div className="mt-3 flex flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#007F86] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#00666C] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007F86]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp directo: {COMPANY_INFO.whatsappDisplay}</span>
                  </a>

                  <div className="flex items-stretch gap-2">
                    <a
                      href={buildMailtoUrl(
                        'Solicitud de propuesta económica — Pro Ambiente Industrial',
                        'Hola Pro Ambiente Industrial, solicito información para una propuesta económica.',
                        COMPANY_INFO.email
                      )}
                      className="inline-flex flex-1 min-w-0 min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-2.5 text-sm font-medium text-[#0B1F33] hover:border-[#007F86]/45 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007F86]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#007F86]" aria-hidden="true" />
                      <span className="truncate">{COMPANY_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(COMPANY_INFO.email)}
                      aria-label="Copiar correo para solicitudes"
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F4F7FA] px-3.5 py-2 text-xs font-bold text-[#0B1F33] hover:border-[#007F86]/45 hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007F86]"
                    >
                      {copiedEmailKey === COMPANY_INFO.email ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#007F86]" aria-hidden="true" />
                          <span className="text-[#007F86]">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#007F86] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#0B1F33]">Horario de atención</p>
                    <p className="text-slate-600">{COMPANY_INFO.schedule}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#007F86] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#0B1F33]">Oficina en Ensenada, B.C.</p>
                    <p className="text-slate-600">{COMPANY_INFO.address}</p>
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-bold text-[#007F86] hover:text-[#0B1F33] underline underline-offset-4"
                    >
                      Abrir ubicación en Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form or Confirmation Column */}
          <div className="lg:col-span-7">
            {submittedData ? (
              <motion.div
                aria-live="polite"
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="rounded-2xl border border-[#007F86]/40 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-34px_rgba(11,31,51,0.28)]"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="h-6 w-6 shrink-0 text-[#007F86] mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
                      Resumen listo para enviar
                    </h2>
                    <p className="mt-2 text-base font-medium text-slate-700 leading-relaxed">
                      “¡Gracias! Hemos recibido su solicitud. Nuestro equipo revisará y se pondrá en
                      contacto para su atención.”
                    </p>
                  </div>
                </div>

                {/* Clear Final Action Box Right Away */}
                <div className="mt-6 rounded-xl border border-[#F4A261]/55 bg-[#F4A261]/12 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B1F33]">
                    Paso final: envíe su solicitud con un clic
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    Presione el botón de WhatsApp o Correo electrónico para transmitir el mensaje
                    prellenado a nuestro equipo.
                  </p>

                  <div className="mt-3">
                    <label
                      htmlFor="specialistSelect"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Especialista destinatario por WhatsApp
                    </label>
                    <select
                      id="specialistSelect"
                      value={selectedContactId}
                      onChange={(e) => setSelectedContactId(e.target.value)}
                      className="mt-1.5 block w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B1F33] focus:border-[#007F86] focus:outline-none focus:ring-2 focus:ring-[#007F86]/20"
                    >
                      {TEAM_CONTACTS.map((member) => (
                        <option key={member.id} value={member.id}>
                          {member.name} — {member.whatsappDisplay} ({member.email})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4 flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        buildSummaryMessage(submittedData),
                        activeContact.whatsappDigits
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#007F86] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#00666C] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007F86]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Enviar ahora por WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoUrl(
                        `Solicitud de propuesta económica - ${submittedData.companyName}`,
                        buildSummaryMessage(submittedData),
                        COMPANY_INFO.email
                      )}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B1F33] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#112C47] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007F86]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#00C2A8]" aria-hidden="true" />
                      <span>Enviar ahora por correo</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleStartNew}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-[#0B1F33] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007F86]"
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Nueva solicitud</span>
                    </button>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <h3 className="text-sm font-bold text-[#0B1F33]">Resumen generado</h3>
                  <dl className="mt-3 divide-y divide-slate-200 text-sm">
                    <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-medium text-slate-500">Empresa</dt>
                      <dd className="sm:col-span-2 font-bold text-[#0B1F33]">
                        {submittedData.companyName}
                      </dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-medium text-slate-500">Solicitante</dt>
                      <dd className="sm:col-span-2 text-[#0B1F33]">
                        {submittedData.contactName} ({submittedData.role})
                      </dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-medium text-slate-500">Teléfono y correo</dt>
                      <dd className="sm:col-span-2 text-[#0B1F33] break-all">
                        <span className="tabular-nums">{submittedData.phone}</span> ·{' '}
                        {submittedData.email}
                      </dd>
                    </div>
                    <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-medium text-slate-500">Alcance solicitado</dt>
                      <dd className="sm:col-span-2 text-[#0B1F33]">
                        {submittedData.selectedServices.length > 0 ? (
                          <ul className="list-disc pl-4 space-y-1 text-slate-700">
                            {submittedData.selectedServices.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        ) : (
                          <span>{submittedData.requestedProposal}</span>
                        )}
                        {submittedData.selectedServices.length > 0 &&
                          customProposal.trim().length > 0 && (
                            <p className="mt-2 text-slate-600">
                              Detalle adicional: {customProposal.trim()}
                            </p>
                          )}
                      </dd>
                    </div>
                    {submittedData.comments && (
                      <div className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="font-medium text-slate-500">Comentarios</dt>
                        <dd className="sm:col-span-2 text-slate-700">{submittedData.comments}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-slate-300/85 border-t-4 border-t-[#0B1F33] bg-white/96 p-6 sm:p-8 lg:p-10 space-y-5 shadow-[0_22px_52px_-28px_rgba(11,31,51,0.32)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="companyName"
                      className="block text-sm font-bold text-[#0B1F33]"
                    >
                      Nombre de la empresa <span className="text-[#007F86]">*</span>
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => {
                        setCompanyName(e.target.value);
                        if (errors.companyName) setErrors({...errors, companyName: undefined});
                      }}
                      aria-invalid={Boolean(errors.companyName)}
                      aria-describedby={errors.companyName ? 'companyName-error' : undefined}
                      placeholder="Ej. Manufacturas del Pacífico S.A. de C.V."
                      className={inputBaseClass}
                    />
                    {errors.companyName && (
                      <p id="companyName-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.companyName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-sm font-bold text-[#0B1F33]"
                    >
                      Nombre de quien solicita <span className="text-[#007F86]">*</span>
                    </label>
                    <input
                      id="contactName"
                      name="contactName"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => {
                        setContactName(e.target.value);
                        if (errors.contactName) setErrors({...errors, contactName: undefined});
                      }}
                      aria-invalid={Boolean(errors.contactName)}
                      aria-describedby={errors.contactName ? 'contactName-error' : undefined}
                      placeholder="Nombre completo"
                      className={inputBaseClass}
                    />
                    {errors.contactName && (
                      <p id="contactName-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.contactName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="role" className="block text-sm font-bold text-[#0B1F33]">
                      Puesto en la empresa <span className="text-[#007F86]">*</span>
                    </label>
                    <input
                      id="role"
                      name="role"
                      type="text"
                      required
                      value={role}
                      onChange={(e) => {
                        setRole(e.target.value);
                        if (errors.role) setErrors({...errors, role: undefined});
                      }}
                      aria-invalid={Boolean(errors.role)}
                      aria-describedby={errors.role ? 'role-error' : undefined}
                      placeholder="Ej. Gerente de Planta, RH, Dirección"
                      className={inputBaseClass}
                    />
                    {errors.role && (
                      <p id="role-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.role}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-[#0B1F33]">
                      Teléfono <span className="text-[#007F86]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({...errors, phone: undefined});
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      placeholder="Ej. 646 123 4567"
                      className={inputBaseClass}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-[#0B1F33]">
                      Correo electrónico <span className="text-[#007F86]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({...errors, email: undefined});
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="nombre@empresa.com"
                      className={inputBaseClass}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Propuesta económica solicitada */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="requestedProposal"
                      className="block text-sm font-bold text-[#0B1F33]"
                    >
                      Propuesta económica solicitada <span className="text-[#007F86]">*</span>
                    </label>
                    {selectedServices.length > 0 ? (
                      <span className="text-xs font-bold text-[#007F86] tabular-nums">
                        {selectedServices.length} seleccionados
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={onNavigateToServices}
                        className="text-xs font-bold text-[#007F86] hover:text-[#0B1F33] underline underline-offset-4 cursor-pointer"
                      >
                        Elegir servicios del portafolio
                      </button>
                    )}
                  </div>

                  {selectedServices.length > 0 && (
                    <div className="mt-2.5 rounded-xl border border-slate-200 bg-[#F4F7FA] p-3.5 space-y-2">
                      <p className="text-xs font-semibold text-[#007F86]">
                        Conceptos cargados desde servicios y capacitaciones:
                      </p>
                      <ul className="divide-y divide-slate-200/80">
                        {selectedServices.map((item) => (
                          <li
                            key={item}
                            className="flex items-center justify-between gap-2 py-1.5 text-sm text-[#0B1F33]"
                          >
                            <span>{item}</span>
                            <button
                              type="button"
                              onClick={() => onRemoveService(item)}
                              aria-label={`Quitar ${item}`}
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white hover:text-[#0B1F33] cursor-pointer"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <select
                    id="requestedProposal"
                    value={customProposal}
                    onChange={(e) => {
                      setCustomProposal(e.target.value);
                      if (errors.requestedProposal) {
                        setErrors({...errors, requestedProposal: undefined});
                      }
                    }}
                    aria-invalid={Boolean(errors.requestedProposal)}
                    aria-describedby={
                      errors.requestedProposal ? 'requestedProposal-error' : undefined
                    }
                    className="mt-2 block w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1F33] focus:border-[#007F86] focus:outline-none focus:ring-2 focus:ring-[#007F86]/20"
                  >
                    <option value="">
                      {selectedServices.length > 0
                        ? 'Opcional: agregue otra área general a evaluar...'
                        : 'Seleccione el área principal de propuesta...'}
                    </option>
                    {SERVICE_CATEGORIES.map((category) => (
                      <option key={category.id} value={category.title}>
                        {category.title}
                      </option>
                    ))}
                    <option value="Diagnóstico integral multi-área">
                      Diagnóstico integral multi-área
                    </option>
                    <option value="Capacitación empresarial a la medida">
                      Capacitación empresarial a la medida
                    </option>
                  </select>
                  {errors.requestedProposal && (
                    <p
                      id="requestedProposal-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.requestedProposal}
                    </p>
                  )}
                </div>

                {/* Comentarios adicionales */}
                <div>
                  <label htmlFor="comments" className="block text-sm font-bold text-[#0B1F33]">
                    Comentarios adicionales
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    rows={3}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Indique brevemente número aproximado de trabajadores, giro o urgencia (ej. inspección próxima o capacitación de brigadas)."
                    className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0B1F33] placeholder:text-slate-400 transition-colors focus:border-[#007F86] focus:outline-none focus:ring-2 focus:ring-[#007F86]/20"
                  />
                </div>

                <div className="pt-2 space-y-3">
                  {Object.keys(errors).length > 0 && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      Revise los campos marcados arriba para generar su solicitud.
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-[#F4A261] px-5 py-3 text-sm sm:text-base font-extrabold text-[#0B1F33] shadow-sm hover:bg-[#F7B47E] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] focus-visible:ring-offset-2"
                    >
                      Preparar solicitud formal
                    </button>
                    <a
                      href={buildWhatsAppUrl(buildQuickWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#007F86] px-5 py-3 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-[#00666C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#587020] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {selectedServices.length > 0
                          ? `Enviar (${selectedServices.length}) por WhatsApp`
                          : 'Escribir directo por WhatsApp'}
                      </span>
                    </a>
                  </div>
                  <p className="text-center text-xs text-slate-500">
                    Use el formulario para generar el resumen completo por correo o WhatsApp, o
                    escríbanos al instante en un clic.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Full Specialist Directory — Dedicated to the Contacto Page (All 4 emails & 3 WhatsApp numbers) */}
        <div className="mt-14 border-t border-white/60 pt-10">
          <div className="inline-block max-w-2xl rounded-2xl border border-white/85 bg-white/95 px-6 py-4 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-6 bg-[#587020]" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#587020]">
                Directorio directo de especialistas
              </p>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0B1F33]">
              Contacte directamente al especialista de su área
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TEAM_CONTACTS.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-slate-300/85 border-t-4 border-t-[#587020] bg-white/96 p-5 flex flex-col justify-between gap-4 shadow-[0_14px_34px_-22px_rgba(11,31,51,0.28)]"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#0B1F33]">{member.name}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{member.specialty}</p>
                </div>

                <div className="space-y-2 text-xs">
                  <a
                    href={buildWhatsAppUrl(
                      `Hola ${member.name}, solicito información sobre los servicios de Pro Ambiente Industrial.`,
                      member.whatsappDigits
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[40px] items-center justify-between gap-2 rounded-lg bg-[#587020]/10 border border-[#587020]/35 px-3 py-2 font-bold text-[#0B1F33] hover:bg-[#587020] hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">{member.whatsappDisplay}</span>
                    </span>
                    <span className="text-[11px]">WhatsApp</span>
                  </a>

                  {[member.email, member.secondaryEmail].filter(Boolean).map((emailAddr) => {
                    const addr = emailAddr as string;
                    const isCopied = copiedEmailKey === addr;
                    return (
                      <div key={addr} className="flex items-stretch gap-1.5">
                        <a
                          href={buildMailtoUrl(
                            'Consulta de servicios — Pro Ambiente Industrial',
                            `Hola ${member.name}, me gustaría solicitar información.`,
                            addr
                          )}
                          className="flex flex-1 min-w-0 min-h-[38px] items-center gap-2 rounded-lg border border-slate-300/80 bg-[#F4F7FA] px-3 py-1.5 text-[#0B1F33] hover:border-[#587020] hover:bg-white transition-colors"
                        >
                          <Mail
                            className="h-3.5 w-3.5 shrink-0 text-[#587020]"
                            aria-hidden="true"
                          />
                          <span className="truncate">{addr}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyEmail(addr)}
                          aria-label={`Copiar correo ${addr}`}
                          className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-slate-300/80 bg-[#F4F7FA] px-2.5 text-slate-600 hover:bg-white hover:text-[#0B1F33] cursor-pointer"
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 text-[#587020]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
