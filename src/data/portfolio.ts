import aboutTeamImg from '../assets/images/about_consultancy_team_1795742994353.jpg';
import brigadeTrainingImg from '../assets/images/brigade_fire_training_1797018643835.jpg';
import hygieneMonitoringImg from '../assets/images/environmental_hygiene_monitoring_1797018643379.jpg';
import ergonomicsStudyImg from '../assets/images/ergonomics_workstation_study_1797018642884.jpg';
import heroClearImg from '../assets/images/hero_industrial_clear_1797025707853.jpg';
import heroSafetyImg from '../assets/images/hero_industrial_safety_1795742993663.jpg';
import automationSystemsImg from '../assets/images/industrial_automation_systems_1797030532559.jpg';
import logoPaiCvImg from '../assets/images/logo_pai_cv.png';

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  outcome: string;
  description: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  services: string[];
}

export interface CoreSpecialty {
  id: string;
  index: string;
  title: string;
  summary: string;
  linkedCategoryId: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  category: 'Seguridad Industrial' | 'Protección Civil' | 'Salud y Ergonomía' | 'Ambiental y Normativa';
  modality: 'Presencial en planta' | 'En línea en vivo' | 'Híbrida';
  specialty: string;
  summary: string;
  targetAudience: string;
}

export interface MethodologyStep {
  step: string;
  title: string;
  shortLabel: string;
  description: string;
  deliverables: string[];
  riskReductionLabel: string;
}

export interface NormativeGroup {
  id: string;
  number: string;
  title: string;
  cluster: 'stps' | 'complementario';
  authority: string;
  description: string;
  accentHex: string;
  norms: {code: string; name: string}[];
}

export interface TechnicalArticle {
  id: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  image: string;
  imageAlt: string;
  keyPoints: string[];
  body: string[];
}

export interface TeamContact {
  id: string;
  name: string;
  specialty: string;
  email: string;
  secondaryEmail?: string;
  whatsappDisplay: string;
  whatsappDigits: string;
}

export const MEDIA_ASSETS = {
  logo: logoPaiCvImg,
  cvPdf: '/assets/aistudio/CV_de_Servicio_Consultoria_PAI_89b78fbf.pdf',
  heroPanorama: heroClearImg,
  heroSafety: heroSafetyImg,
  aboutTeam: aboutTeamImg,
  ergonomicsStudy: ergonomicsStudyImg,
  brigadeTraining: brigadeTrainingImg,
  hygieneMonitoring: hygieneMonitoringImg,
  automationSystems: automationSystemsImg,
} as const;

export const TEAM_CONTACTS: TeamContact[] = [
  {
    id: 'alexandro',
    name: 'Ing. Alexandro Zumaya',
    specialty: 'Seguridad Industrial, Ambiental y Solicitudes de Propuesta',
    email: 'alexandroivanzumayaaguilar@gmail.com',
    secondaryEmail: 'alexza1980@outlook.com',
    whatsappDisplay: '+52 646 344 9168',
    whatsappDigits: '526463449168',
  },
  {
    id: 'guillermo',
    name: 'Lic. Guillermo Carrillo',
    specialty: 'Gestión de Riesgos y Cumplimiento Normativo',
    email: '3g.gestionderiesgos@gmail.com',
    whatsappDisplay: '+52 646 151 6002',
    whatsappDigits: '526461516002',
  },
  {
    id: 'german',
    name: 'Dr. German Galindo Villasana',
    specialty: 'Salud Ocupacional, Ergonomía y Vigilancia Médica',
    email: 'g13galindo@outlook.com',
    whatsappDisplay: '+52 646 385 8319',
    whatsappDigits: '526463858319',
  },
];

export const ALL_CONTACT_EMAILS = [
  'alexandroivanzumayaaguilar@gmail.com',
  'alexza1980@outlook.com',
  '3g.gestionderiesgos@gmail.com',
  'g13galindo@outlook.com',
] as const;

export const COMPANY_INFO = {
  name: 'Pro Ambiente Industrial',
  shortName: 'PAI',
  tagline:
    'Consultoría y asesoría estratégica en Seguridad, Salud Ocupacional y Medio Ambiente enfocada en garantizar el cumplimiento normativo y soluciones adaptadas a la realidad operativa de cada cliente.',
  schedule: 'Lunes a viernes de 9:00 a 17:00',
  address: 'Edificio Hub Center, Av. Rayón 294 Esq. C. Tercera, Col. Obrera, 22830 Ensenada, B.C.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Edificio+Hub+Center%2C+Av.+Ray%C3%B3n+294%2C+Col.+Obrera%2C+Ensenada%2C+Baja+California',
  cvPdfUrl: MEDIA_ASSETS.cvPdf,
  email: 'alexandroivanzumayaaguilar@gmail.com',
  allEmails: ALL_CONTACT_EMAILS.join(','),
  whatsappDisplay: '+52 646 344 9168',
  whatsappDigits: '526463449168',
} as const;

export const VALUE_PILLARS = [
  {
    index: '01.',
    title: 'Evite multas y clausuras ante la STPS',
    description:
      'Estructure diagnóstico situacional, carpetas normativas y defensa técnica antes de una inspección o emplazamiento.',
  },
  {
    index: '02.',
    title: 'Controle su prima de riesgo ante el IMSS',
    description:
      'Reduzca incapacidades, ausentismo y rotación mediante vigilancia de la salud, ergonomía y programas preventivos.',
  },
  {
    index: '03.',
    title: 'Prevenga paros operativos y pérdidas',
    description:
      'Proteja tres ejes vitales —Personas, Instalaciones y Entorno— manteniendo la continuidad de su operación.',
  },
] as const;

export const CORPORATE_PILLARS = [
  {
    title: 'El Estándar PAI',
    description:
      'Identificamos los requisitos aplicables y proponemos medidas para atenderlos de acuerdo con las condiciones de cada centro de trabajo.',
  },
  {
    title: 'Protección Integral',
    description:
      'Integramos la seguridad y salud en el trabajo, la gestión ambiental y la protección civil para proteger a las personas, las instalaciones y el entorno.',
  },
  {
    title: 'Liderazgo Proactivo',
    description:
      'Buscamos ser una consultoría de referencia por la calidad del servicio, la claridad de nuestras recomendaciones y el seguimiento a los acuerdos con el cliente.',
  },
] as const;

export const CORPORATE_VALUES = [
  {title: 'Integridad', detail: 'Ética inquebrantable en cada auditoría.'},
  {title: 'Servicio al Cliente', detail: 'Acompañamiento permanente y resolutivo.'},
  {title: 'Profesionalismo', detail: 'Experiencia y rigor técnico.'},
  {title: 'Responsabilidad', detail: 'Damos seguimiento a los acuerdos.'},
  {title: 'Mejora Continua', detail: 'Evolución constante de los sistemas de gestión.'},
  {title: 'Transparencia', detail: 'Claridad total en procesos frente a las autoridades.'},
] as const;

export const ALLIANCE_COMPARISON = {
  conventional: [
    'Riesgo de multas y clausuras por desconocimiento normativo (STPS, ASEA).',
    'Sobrecarga administrativa para el equipo de operaciones.',
    'Respuestas reactivas ante inspecciones y emplazamientos.',
  ],
  paiAlliance: [
    'Identificamos los requisitos aplicables y las acciones prioritarias.',
    'Apoyamos a su equipo en la preparación de documentos y el seguimiento de las medidas correctivas.',
    'Brindamos acompañamiento técnico durante las inspecciones y en la atención de emplazamientos.',
  ],
} as const;

export const CORE_SPECIALTIES: CoreSpecialty[] = [
  {
    id: 'sp-seguridad-higiene',
    index: '01.',
    title: 'Seguridad e higiene industrial',
    summary: 'Carpetas NOM-01 a 37, recorridos CSH, medidas correctivas y control operativo en planta.',
    linkedCategoryId: 'seguridad-higiene',
  },
  {
    id: 'sp-gestion-riesgos',
    index: '02.',
    title: 'Gestión y análisis de riesgos',
    summary: 'Identificación de peligros en maquinaria y procesos con planes de acción priorizados.',
    linkedCategoryId: 'seguridad-higiene',
  },
  {
    id: 'sp-salud-ocupacional',
    index: '03.',
    title: 'Salud ocupacional',
    summary: 'Diagnóstico de salud ocupacional, vigilancia médica, programas preventivos e investigación de incidentes.',
    linkedCategoryId: 'salud-ocupacional',
  },
  {
    id: 'sp-ergonomia',
    index: '04.',
    title: 'Ergonomía laboral',
    summary: 'Evaluación de puestos, cumplimiento NOM-036-1-STPS, Ley Silla y rediseño de tareas.',
    linkedCategoryId: 'ergonomia',
  },
  {
    id: 'sp-higiene-industrial',
    index: '05.',
    title: 'Higiene industrial y medio ambiente',
    summary: 'Control de agentes en el ambiente laboral, gestión ambiental, residuos, COA y licencias.',
    linkedCategoryId: 'ambiental',
  },
  {
    id: 'sp-cumplimiento-stps',
    index: '06.',
    title: 'Cumplimiento normativo STPS',
    summary: 'Diagnóstico situacional normativo, acompañamiento en inspecciones y contestación de emplazamientos.',
    linkedCategoryId: 'seguridad-higiene',
  },
  {
    id: 'sp-proteccion-civil',
    index: '07.',
    title: 'Protección civil',
    summary: 'Elaboración e integración de Programas Internos de Protección Civil adaptados a su inmueble.',
    linkedCategoryId: 'seguridad-higiene',
  },
  {
    id: 'sp-planes-emergencia',
    index: '08.',
    title: 'Planes y programas de emergencia',
    summary: 'Protocolos de respuesta ante incendios, evacuación, primeros auxilios y contingencias operativas.',
    linkedCategoryId: 'seguridad-higiene',
  },
  {
    id: 'sp-estudios-tecnicos',
    index: '09.',
    title: 'Estudios técnicos especializados',
    summary: 'Sistemas ISO 9001/14000/45001, trámites CNE/ASEA, SASISOPA, SGM y Manifiesto de Impacto Ambiental.',
    linkedCategoryId: 'cne-asea',
  },
  {
    id: 'sp-capacitacion',
    index: '10.',
    title: 'Capacitación y formación empresarial',
    summary: 'Formación de brigadas, comisiones de seguridad e higiene y procedimientos para tareas específicas.',
    linkedCategoryId: 'seguridad-higiene',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'seguridad-higiene',
    index: '01.',
    title: 'Seguridad e Higiene Industrial',
    shortTitle: 'Seguridad e Higiene',
    outcome: 'El escudo legal: blindaje operativo ante inspecciones STPS y prevención de accidentes',
    description:
      'Diagnóstico, integración documental (NOM-01 a la 37), protocolos específicos y acompañamiento presencial ante autoridades.',
    services: [
      'Identificar requisitos legales NOM-STPS',
      'Diagnóstico Situacional Normativo',
      'Plan de Trabajo para cumplimiento',
      'Establecer procesos de cumplimiento legal',
      'NOM-01 a la 37 (carpetas, procedimientos)',
      'Medidas correctivas ambiente laboral',
      'Identificación de peligros y plan de acción',
      'Manuales para tareas específicas',
      'Integración y funcionamiento de CSH (Comisión de Seguridad e Higiene)',
      'Recorridos y actas de CSH (Comisión de Seguridad e Higiene)',
      'Seguimiento a hallazgos',
      'Acompañamiento en inspecciones STPS',
      'Contestación de emplazamientos',
      'Procedimientos y formatos legales',
      'Programas Internos de Protección Civil',
      'Capacitación de Brigadas',
    ],
  },
  {
    id: 'salud-ocupacional',
    index: '02.',
    title: 'Salud Ocupacional',
    shortTitle: 'Salud Ocupacional',
    outcome: 'Vigilancia continua de la salud para reducir incapacidades y controlar la prima IMSS',
    description:
      'Estrategias médicas preventivas, investigación de accidentes y programas para proteger la salud del personal.',
    services: [
      'Diagnóstico de la Salud Ocupacional',
      'Vigilancia de la Salud',
      'Programas Preventivos',
      'Investigación de Accidentes y Enfermedades Profesionales',
    ],
  },
  {
    id: 'ambiental',
    index: '03.',
    title: 'Ambiental',
    shortTitle: 'Ambiental',
    outcome: 'Desde tramitología obligatoria hasta liderazgo en reducción de impacto ambiental',
    description:
      'Gestión integral de licencias, permisos de fuentes fijas, manejo de residuos, manifiesto de impacto y Zero Waste Landfill.',
    services: [
      'Informe Preventivo',
      'Gestión Ambiental',
      'Zero Waste Landfill',
      'Permiso fuentes fijas',
      'COA Estatal y Federal (Cédula de Operación Anual)',
      'Licencia de Funcionamiento',
      'Registro como Generador de Residuos',
      'Planes de Manejo de Residuos',
      'Reporte Anual de Manejo de Residuos',
      'Manifiesto de Impacto Ambiental',
    ],
  },
  {
    id: 'ergonomia',
    index: '04.',
    title: 'Ergonomía',
    shortTitle: 'Ergonomía',
    outcome: 'Cumplimiento NOM-036-1-STPS y Ley Silla con menor desgaste físico y mayor productividad',
    description:
      'Evaluación práctica de puestos de trabajo para prevenir lesiones musculoesqueléticas y adecuar estaciones conforme a la ley.',
    services: [
      'Diagnóstico Ergonómico',
      'Planes y Programas de mejora',
      'Evaluación de puestos',
      'Solución de problemas Ergonómicos',
      'Cumplimiento NOM-036-1-STPS',
      'Cumplimiento Ley Silla',
    ],
  },
  {
    id: 'sistema-gestion',
    index: '05.',
    title: 'Sistema de Gestión',
    shortTitle: 'Sistema de Gestión',
    outcome: 'Alineación y estandarización de procesos bajo normativas internacionales ISO',
    description:
      'Diseño, implementación y alineación de sistemas de gestión integrados de calidad, medio ambiente y seguridad laboral.',
    services: [
      'ISO 9001 / 14000 / 45001',
      'Gestión de Procesos',
      'Establecimientos de Sistemas de Gestión',
      'Alineación de Procesos',
    ],
  },
  {
    id: 'cne-asea',
    index: '06.',
    title: 'Trámites ante la Comisión Nacional de Energía y ASEA',
    shortTitle: 'CNE y ASEA',
    outcome: 'Regulación energética e hidrocarburos ante la Comisión Nacional de Energía y ASEA',
    description:
      'Gestión técnica de registros ambientales, licencias, NOM-005 y NOM-023, SASISOPA, SGM e impacto ambiental.',
    services: [
      'NRA (Número de Registro Ambiental)',
      'Licencia de Funcionamiento',
      'COA Federal (Cédula de Operación Anual)',
      'NOM-005 y NOM-023',
      'SASISOPA (Seguridad Industrial y Protección Ambiental)',
      'SGM (Sistema de Gestión de Medición)',
      'Manifiesto de Impacto Ambiental',
      'Informe Preventivo',
    ],
  },
  {
    id: 'automatizacion-industrial',
    index: '07.',
    title: 'Sistemas Automatizados a la Medida',
    shortTitle: 'Automatización',
    featured: true,
    image: automationSystemsImg,
    imageAlt:
      'Planta industrial con sistemas automatizados a la medida, línea robótica y tablero de control HMI supervisado por ingeniero',
    outcome:
      'Optimización de procesos productivos, reducción de costos operativos y mayor eficiencia y confiabilidad operativa',
    description:
      'Diseñamos e implementamos sistemas automatizados a la medida para optimizar sus procesos productivos, reducir costos operativos e incrementar la eficiencia y confiabilidad de su operación.',
    services: [
      'Diseño de sistemas automatizados a la medida',
      'Implementación de automatización en procesos productivos',
      'Optimización de procesos y reducción de costos operativos',
      'Integración de tableros de control, sensores e instrumentación',
      'Incremento de eficiencia y confiabilidad de la operación',
      'Seguridad operativa integrada en líneas automatizadas',
    ],
  },
];

export const TRAINING_CATALOG: TrainingCourse[] = [
  {
    id: 'cap-brigadas-incendio',
    title: 'Prevención y Combate de Incendios para Brigadas',
    category: 'Protección Civil',
    modality: 'Presencial en planta',
    specialty: 'Brigadas de Emergencia',
    summary:
      'Uso práctico de extintores, clasificación de fuegos, protocolos de alerta y actuación segura de brigadistas en centro de trabajo.',
    targetAudience: 'Integrantes de brigadas internas y personal operativo.',
  },
  {
    id: 'cap-primeros-auxilios',
    title: 'Primeros Auxilios Básicos y Atención Inicial de Emergencias',
    category: 'Protección Civil',
    modality: 'Presencial en planta',
    specialty: 'Brigadas de Emergencia',
    summary:
      'Evaluación primaria, atención de heridas, fracturas, quemaduras y activación de servicios médicos de emergencia.',
    targetAudience: 'Brigadistas, supervisores de turno y personal de planta.',
  },
  {
    id: 'cap-evacuacion-simulacros',
    title: 'Evacuación, Búsqueda, Rescate y Coordinación de Simulacros',
    category: 'Protección Civil',
    modality: 'Híbrida',
    specialty: 'Protección Civil',
    summary:
      'Organización de rutas de evacuación, puntos de reunión, roles de mando y evaluación técnica de simulacros.',
    targetAudience: 'Unidad Interna de Protección Civil y jefes de área.',
  },
  {
    id: 'cap-csh',
    title: 'Integración y Funcionamiento de la Comisión de Seguridad e Higiene (NOM-019)',
    category: 'Seguridad Industrial',
    modality: 'En línea en vivo',
    specialty: 'Cumplimiento STPS',
    summary:
      'Cómo ejecutar recorridos de verificación, redactar actas conforme a la norma y dar seguimiento efectivo a hallazgos.',
    targetAudience: 'Miembros de la CSH, Recursos Humanos y coordinadores EHS.',
  },
  {
    id: 'cap-epp',
    title: 'Selección, Uso Correcto y Mantenimiento de Equipo de Protección Personal (NOM-017)',
    category: 'Seguridad Industrial',
    modality: 'Presencial en planta',
    specialty: 'Seguridad en Planta',
    summary:
      'Criterios técnicos para asignar EPP por puesto de trabajo, inspección antes de uso y cultura preventiva.',
    targetAudience: 'Operadores, supervisores de línea y encargados de almacén.',
  },
  {
    id: 'cap-nom036-ergonomia',
    title: 'Manejo Manual de Cargas y Prevención Ergonómica (NOM-036-1-STPS y Ley Silla)',
    category: 'Salud y Ergonomía',
    modality: 'Híbrida',
    specialty: 'Ergonomía Laboral',
    summary:
      'Técnicas seguras de levantamiento, identificación de factores de riesgo musculoesquelético y adecuaciones ergonómicas.',
    targetAudience: 'Personal de logística, manufactura, supervisores y médicos laborales.',
  },
  {
    id: 'cap-investigacion-incidentes',
    title: 'Investigación de Accidentes de Trabajo y Análisis de Causa Raíz',
    category: 'Salud y Ergonomía',
    modality: 'En línea en vivo',
    specialty: 'Gestión de Riesgos',
    summary:
      'Metodología práctica para investigar incidentes y enfermedades profesionales, documentar hallazgos y definir acciones correctivas.',
    targetAudience: 'Gerentes de planta, supervisores, CSH y responsables de Seguridad.',
  },
  {
    id: 'cap-residuos-ambiental',
    title: 'Gestión de Residuos y Cumplimiento Ambiental en Operaciones Industriales',
    category: 'Ambiental y Normativa',
    modality: 'En línea en vivo',
    specialty: 'Gestión Ambiental',
    summary:
      'Clasificación, bitácoras, planes de manejo, reportes anuales y preparación documental para COA estatal o federal.',
    targetAudience: 'Coordinadores ambientales, mantenimiento y dirección operativa.',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: '01',
    title: 'Identificación',
    shortLabel: 'Identificación',
    description:
      'Reconocimiento inicial del centro de trabajo, procesos, maquinaria y marco regulatorio para detectar peligros y obligaciones legales aplicables.',
    deliverables: [
      'Recorrido de reconocimiento en instalaciones y áreas operativas',
      'Identificación de requisitos legales NOM-STPS, Protección Civil, Ambiental y CNE/ASEA',
      'Detección preliminar de peligros y condiciones inseguras',
    ],
    riskReductionLabel: 'Peligros identificados',
  },
  {
    step: '02',
    title: 'Evaluación',
    shortLabel: 'Evaluación',
    description:
      'Análisis técnico del nivel de exposición en maquinaria, agentes físicos y químicos, factores ergonómicos y vulnerabilidad ante emergencias o inspecciones.',
    deliverables: [
      'Matriz de evaluación y priorización de riesgos por puesto y área',
      'Evaluación ergonómica y de condiciones del ambiente laboral',
      'Clasificación de hallazgos críticos, prioritarios y preventivos',
    ],
    riskReductionLabel: 'Riesgos evaluados',
  },
  {
    step: '03',
    title: 'Diagnóstico',
    shortLabel: 'Diagnóstico',
    description:
      'Integración del Diagnóstico Situacional Normativo con el estado real de cumplimiento documental y operativo frente a las autoridades aplicables.',
    deliverables: [
      'Informe de Diagnóstico Situacional Normativo y brechas reales',
      'Mapa de cumplimiento por norma, carpeta y obligación vigente',
      'Dictamen técnico de prioridades para toma de decisiones',
    ],
    riskReductionLabel: 'Diagnóstico integral',
  },
  {
    step: '04',
    title: 'Planeación',
    shortLabel: 'Planeación',
    description:
      'Diseño de un plan de trabajo ejecutable con cronograma realista, responsables definidos y alcance ajustado a la operación y presupuesto de la empresa.',
    deliverables: [
      'Plan de trabajo para cumplimiento normativo por etapas',
      'Definición de procedimientos, manuales y calendario de capacitaciones',
      'Programación de entregables alineada a tiempos de producción',
    ],
    riskReductionLabel: 'Ruta ordenada',
  },
  {
    step: '05',
    title: 'Implementación',
    shortLabel: 'Implementación',
    description:
      'Ejecución en campo junto a su equipo: carpetas normativas, integración de CSH, programas preventivos, trámites ambientales y formación de brigadas.',
    deliverables: [
      'Integración de expedientes, formatos y manuales por norma',
      'Ejecución de medidas correctivas y capacitación práctica',
      'Gestión de trámites ante autoridades (STPS, Protección Civil, CNE/ASEA)',
    ],
    riskReductionLabel: 'Controles activos',
  },
  {
    step: '06',
    title: 'Seguimiento',
    shortLabel: 'Seguimiento',
    description:
      'Verificación continua de acuerdos, cierre de hallazgos, actualización documental y acompañamiento técnico ante inspecciones, emplazamientos o auditorías.',
    deliverables: [
      'Seguimiento puntual a hallazgos y medidas correctivas',
      'Acompañamiento técnico durante inspecciones y atención de emplazamientos',
      'Revisión periódica orientada a la mejora continua',
    ],
    riskReductionLabel: 'Cumplimiento sostenido',
  },
];

export const SECTORS_ATTENDED = [
  'Manufactura',
  'Construcción',
  'Logística y Almacenaje',
  'Agroindustria',
  'Pesca y Acuacultura',
  'Sector Gasolinero y Energía',
  'Servicios y Comercios',
] as const;

export const NORMATIVE_GROUPS: NormativeGroup[] = [
  {
    id: 'stps-seguridad',
    number: '1',
    title: 'Normas de Seguridad',
    cluster: 'stps',
    authority: 'STPS',
    description:
      'Establecen medidas para prevenir accidentes y controlar riesgos que puedan causar daños a los trabajadores, instalaciones y procesos.',
    accentHex: '#113B66',
    norms: [
      {code: 'NOM-001-STPS-2008', name: 'Edificios, locales e instalaciones.'},
      {code: 'NOM-002-STPS-2010', name: 'Prevención y protección contra incendios.'},
      {code: 'NOM-004-STPS-1999', name: 'Maquinaria y equipo.'},
      {code: 'NOM-005-STPS-1998', name: 'Manejo de sustancias químicas peligrosas.'},
      {code: 'NOM-006-STPS-2023', name: 'Manejo y almacenamiento de materiales.'},
      {code: 'NOM-009-STPS-2011', name: 'Trabajos en altura.'},
      {code: 'NOM-020-STPS-2011', name: 'Recipientes sujetos a presión y calderas.'},
      {code: 'NOM-022-STPS-2015', name: 'Electricidad estática.'},
      {code: 'NOM-027-STPS-2008', name: 'Soldadura y corte.'},
      {code: 'NOM-029-STPS-2011', name: 'Mantenimiento de instalaciones eléctricas.'},
      {code: 'NOM-033-STPS-2015', name: 'Espacios confinados.'},
      {
        code: 'NOM-034-STPS-2016',
        name: 'Acceso y desarrollo de actividades para personas trabajadoras con discapacidad.',
      },
    ],
  },
  {
    id: 'stps-salud',
    number: '2',
    title: 'Normas de Salud',
    cluster: 'stps',
    authority: 'STPS',
    description:
      'Protegen la salud de los trabajadores frente a agentes físicos, químicos, ergonómicos y psicosociales presentes en el trabajo.',
    accentHex: '#007F86',
    norms: [
      {code: 'NOM-010-STPS-2014', name: 'Agentes químicos contaminantes del ambiente laboral.'},
      {code: 'NOM-011-STPS-2001', name: 'Exposición al ruido.'},
      {code: 'NOM-012-STPS-2012', name: 'Radiaciones ionizantes.'},
      {code: 'NOM-013-STPS-1993', name: 'Radiaciones no ionizantes.'},
      {code: 'NOM-014-STPS-2000', name: 'Presiones ambientales anormales.'},
      {code: 'NOM-015-STPS-2001', name: 'Condiciones térmicas elevadas o abatidas.'},
      {code: 'NOM-024-STPS-2001', name: 'Vibraciones.'},
      {code: 'NOM-025-STPS-2008', name: 'Iluminación en los centros de trabajo.'},
      {code: 'NOM-035-STPS-2018', name: 'Factores de riesgo psicosocial en el trabajo.'},
      {
        code: 'NOM-036-1-STPS-2018',
        name: 'Factores de riesgo ergonómico por manejo manual de cargas.',
      },
    ],
  },
  {
    id: 'stps-organizacion',
    number: '3',
    title: 'Normas de Organización',
    cluster: 'stps',
    authority: 'STPS',
    description:
      'Definen la organización y funcionamiento de la seguridad y salud en el trabajo dentro de las empresas.',
    accentHex: '#C86D1F',
    norms: [
      {code: 'NOM-017-STPS-2024', name: 'Equipo de Protección Personal — Selección, uso y manejo.'},
      {
        code: 'NOM-018-STPS-2015',
        name: 'Identificación y comunicación de peligros y riesgos por sustancias químicas.',
      },
      {code: 'NOM-019-STPS-2011', name: 'Comisiones de Seguridad e Higiene.'},
      {
        code: 'NOM-026-STPS-2008',
        name: 'Colores y señales de seguridad e higiene, e identificación de riesgos.',
      },
      {
        code: 'NOM-028-STPS-2012',
        name: 'Seguridad en procesos y equipos críticos que manejan sustancias químicas peligrosas.',
      },
      {
        code: 'NOM-030-STPS-2009',
        name: 'Servicios preventivos de seguridad y salud en el trabajo — Funciones y actividades.',
      },
    ],
  },
  {
    id: 'stps-especificas',
    number: '4',
    title: 'Normas Específicas',
    cluster: 'stps',
    authority: 'STPS',
    description:
      'Aplican a actividades, sectores o procesos específicos por sus condiciones particulares de riesgo.',
    accentHex: '#3B346E',
    norms: [
      {code: 'NOM-003-STPS-2023', name: 'Actividades agrícolas.'},
      {code: 'NOM-008-STPS-2013', name: 'Aprovechamiento forestal maderable.'},
      {code: 'NOM-016-STPS-2001', name: 'Operación y mantenimiento de ferrocarriles.'},
      {code: 'NOM-023-STPS-2012', name: 'Minas subterráneas y a cielo abierto.'},
      {code: 'NOM-031-STPS-2011', name: 'Industria de la construcción.'},
      {code: 'NOM-032-STPS-2008', name: 'Minas subterráneas de carbón.'},
      {code: 'NOM-037-STPS-2023', name: 'Teletrabajo — Condiciones de seguridad y salud.'},
    ],
  },
  {
    id: 'proteccion-civil-ambiental',
    number: '5',
    title: 'Protección Civil, Ambiental y Ley Silla',
    cluster: 'complementario',
    authority: 'Protección Civil / Ambiental / Laboral',
    description:
      'Disposiciones complementarias para atención de emergencias, regularización ambiental y adecuación ergonómica laboral.',
    accentHex: '#4E681E',
    norms: [
      {code: 'PIPC', name: 'Programas Internos de Protección Civil y capacitación de brigadas.'},
      {code: 'Ley Silla', name: 'Disposiciones laborales de descanso postural y adecuación de puestos.'},
      {code: 'COA Estatal y Federal', name: 'Cédula de Operación Anual y permisos de fuentes fijas.'},
      {code: 'Licencia y MIA', name: 'Licencia de Funcionamiento, Informe Preventivo y Manifiesto de Impacto Ambiental.'},
      {code: 'Residuos', name: 'Registro como Generador, Planes de Manejo, Reporte Anual y Zero Waste Landfill.'},
    ],
  },
  {
    id: 'cne-asea',
    number: '6',
    title: 'Regulación CNE y ASEA',
    cluster: 'complementario',
    authority: 'Comisión Nacional de Energía y ASEA',
    description:
      'Cumplimiento técnico especializado para estaciones de servicio e instalaciones reguladas del sector hidrocarburos.',
    accentHex: '#0B1F33',
    norms: [
      {code: 'NOM-005 y NOM-023', name: 'Diseño, construcción, operación y mantenimiento en sector hidrocarburos.'},
      {code: 'SASISOPA', name: 'Sistema de Administración de Seguridad Industrial y Protección Ambiental.'},
      {code: 'SGM', name: 'Sistema de Gestión de Medición.'},
      {code: 'NRA y Licencias', name: 'Número de Registro Ambiental, Licencia de Funcionamiento y COA Federal.'},
      {code: 'Impacto Ambiental', name: 'Manifiesto de Impacto Ambiental e Informe Preventivo ante ASEA.'},
    ],
  },
];

export const TECHNICAL_ARTICLES: TechnicalArticle[] = [
  {
    id: 'art-inspeccion-stps',
    category: 'Cumplimiento STPS',
    title: 'Cómo preparar su centro de trabajo antes de una inspección de la STPS',
    summary:
      'Elementos esenciales que debe tener ordenados en sus carpetas normativas para evitar observaciones graves o emplazamientos.',
    readTime: 'Guía técnica',
    image: MEDIA_ASSETS.heroSafety,
    imageAlt: 'Especialistas revisando cumplimiento normativo en planta industrial',
    keyPoints: [
      'Identifique con precisión qué normas NOM-STPS aplican realmente a su giro y tamaño de operación.',
      'Mantenga vigentes las actas de recorridos de la Comisión de Seguridad e Higiene (CSH) y evidencias de cierre.',
      'Respalde la entrega de EPP y capacitaciones con formatos ordenados y actualizados.',
    ],
    body: [
      'Una inspección de la autoridad laboral suele convertirse en un problema cuando la empresa actúa de forma reactiva tras recibir un citatorio o emplazamiento. Sin embargo, el cumplimiento estructurado se construye paso a paso a partir de un diagnóstico situacional normativo.',
      'Antes de generar documentación aislada, conviene mapear procesos, maquinaria, agentes presentes en el ambiente laboral y riesgos por puesto. Con ese mapa se integran carpetas ordenadas y un plan de trabajo con prioridades claras que permiten demostrar gestión preventiva real ante la autoridad.',
    ],
  },
  {
    id: 'art-ergonomia-ley-silla',
    category: 'Ergonomía Laboral',
    title: 'NOM-036-1-STPS y Ley Silla: claves prácticas para evaluar puestos de trabajo',
    summary:
      'Cómo diagnosticar tareas con manejo manual de cargas o bipedestación prolongada para reducir lesiones y ausentismo.',
    readTime: 'Nota preventiva',
    image: MEDIA_ASSETS.ergonomicsStudy,
    imageAlt: 'Especialista realizando evaluación ergonómica en estación de ensamble industrial',
    keyPoints: [
      'Evalúe pesos, frecuencias, posturas y distancias en actividades de manejo manual de cargas.',
      'Analice qué puestos requieren asientos con respaldo o pausas activas conforme a la Ley Silla sin comprometer la seguridad.',
      'Documente el programa de mejoras ergonómicas y capacite al personal en técnicas seguras.',
    ],
    body: [
      'Los trastornos musculoesqueléticos representan una de las causas más frecuentes de incapacidades y rotación en manufactura, logística y servicios. Atender la ergonomía no es solo un requisito legal; impacta directamente en la continuidad operativa y en el control de la prima de riesgo ante el IMSS.',
      'Un diagnóstico ergonómico técnico identifica qué estaciones pueden mejorarse con ajustes prácticos de altura, distribución de herramientas, ayudas mecánicas o mobiliario adecuado, priorizando las áreas de mayor exposición física.',
    ],
  },
  {
    id: 'art-ambiente-residuos',
    category: 'Gestión Ambiental',
    title: 'Control de residuos, COA y monitoreo de condiciones laborales en planta',
    summary:
      'Pasos base para mantener regularizados sus registros ambientales, reportes anuales y condiciones de higiene industrial.',
    readTime: 'Recurso técnico',
    image: MEDIA_ASSETS.hygieneMonitoring,
    imageAlt: 'Consultora ambiental realizando monitoreo técnico con equipo calibrado en planta',
    keyPoints: [
      'Verifique si su operación requiere Registro como Generador de Residuos, Plan de Manejo o permiso de fuentes fijas.',
      'Calendario anual: prepare con anticipación la información técnica para la Cédula de Operación Anual (COA) y reportes.',
      'Evalúe estrategias de reducción de residuos hacia rellenos sanitarios (Zero Waste Landfill).',
    ],
    body: [
      'Muchas PyMEs e industrias desconocen el alcance de sus obligaciones ambientales estatales y federales hasta que requieren renovar una licencia de funcionamiento o atender una auditoría de cliente.',
      'Ordenar desde el inicio los registros de generación de residuos, bitácoras, permisos de emisiones y evaluaciones de higiene laboral evita retrasos administrativos y fortalece la posición de su empresa frente a corporativos y autoridades.',
    ],
  },
];

export function buildWhatsAppUrl(
  customMessage?: string,
  phoneDigits: string = COMPANY_INFO.whatsappDigits
): string {
  const defaultMsg =
    'Hola Pro Ambiente Industrial, me gustaría recibir asesoría sobre sus servicios de seguridad industrial, salud ocupacional y cumplimiento normativo.';
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `https://wa.me/${phoneDigits}?text=${text}`;
}

export function buildMailtoUrl(
  subject: string,
  body: string,
  emailAddress: string = COMPANY_INFO.email
): string {
  return `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
