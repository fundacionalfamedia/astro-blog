// Líneas de acción y públicos beneficiarios basados en los estatutos de Fundación Alfamedia.
export interface ProgramLine {
  number: string;
  title: string;
  summary: string;
  details: string[];
  audience: string;
}

export const programLines: ProgramLine[] = [
  {
    number: '01',
    title: 'Formación y talleres educativos',
    summary:
      'Cursos, charlas, seminarios y talleres curriculares o extraprogramáticos —presenciales, remotos o híbridos— sobre alfabetización mediática, informacional, digital, audiovisual e inteligencia artificial.',
    details: [
      'Pensamiento crítico y lectura crítica de medios',
      'Periodismo escolar, narrativa, fotografía y producción audiovisual',
      'Uso responsable y ético de herramientas digitales e IA',
      'Competencias comunicacionales y habilidades socioemocionales',
    ],
    audience: 'Estudiantes, docentes y comunidades educativas',
  },
  {
    number: '02',
    title: 'Derechos digitales y ciberseguridad ciudadana',
    summary:
      'Programas, guías y protocolos prácticos para navegar con seguridad, proteger los datos personales y promover espacios respetuosos en entornos digitales.',
    details: [
      'Higiene y bienestar digital en la vida cotidiana',
      'Privacidad, protección de datos personales y prevención de fraudes o estafas',
      'Prevención de acoso y violencia en línea',
      'Resguardo del ejercicio periodístico escolar, comunitario y profesional',
    ],
    audience: 'Familias, jóvenes, personas adultas y organizaciones',
  },
  {
    number: '03',
    title: 'Verificación, integridad informativa e IA',
    summary:
      'Capacitación, observación y divulgación metodológica para comprender la desinformación, los algoritmos y los contenidos sintéticos generados con inteligencia artificial.',
    details: [
      'Herramientas y hábitos de verificación de información (fact-checking)',
      'Comprensión de algoritmos, sistemas de recomendación y sesgos',
      'Análisis crítico de moderación de contenidos y circulación informativa',
      'Identificación de contenidos manipulados o generados por IA',
    ],
    audience: 'Público general, comunicadores y docentes',
  },
  {
    number: '04',
    title: 'Investigación, observatorios y memoria',
    summary:
      'Estudios, diagnósticos, encuestas y proyectos de documentación orientados a comprender los ecosistemas informativos locales y preservar la memoria comunitaria.',
    details: [
      'Estudios aplicados, diagnósticos territoriales y sistematizaciones',
      'Observatorios de medios y ecosistemas digitales',
      'Archivos históricos, audiovisuales, patrimonio y memoria comunitaria',
      'Publicaciones educativas y de divulgación abierta',
    ],
    audience: 'Universidades, municipios y ciudadanía',
  },
  {
    number: '05',
    title: 'Producción de contenidos y recursos pedagógicos',
    summary:
      'Creación y difusión de materiales educativos, periodísticos, audiovisuales y culturales para llevar la alfabetización mediática más allá del aula.',
    details: [
      'Guías pedagógicas, manuales y recursos abiertos',
      'Documentales, podcasts, fotolibros y relatos comunitarios',
      'Campañas educativas e informativas de interés público',
      'Herramientas y repositorios digitales para educadores',
    ],
    audience: 'Docentes, mediadores culturales y audiencia general',
  },
  {
    number: '06',
    title: 'Inclusión, interculturalidad y movilidad humana',
    summary:
      'Acciones formativas con enfoque territorial, accesible e intercultural que promueven la participación ciudadana y combaten la desinformación y la discriminación.',
    details: [
      'Alfabetización digital e informacional intercultural',
      'Programas para comunidades rurales y territoriales',
      'Acompañamiento educativo para personas migrantes, refugiadas y en reinserción',
      'Prevención de xenofobia, brechas digitales y exclusión comunicacional',
    ],
    audience: 'Comunidades territoriales, interculturales y sociales',
  },
  {
    number: '07',
    title: 'Apoyo escolar y futura Asistencia Técnica Educativa (ATE)',
    summary:
      'Línea proyectada de acompañamiento técnico-pedagógico a establecimientos educacionales, sostenedores y Servicios Locales de Educación Pública (SLEP), sujeta a inscripción en el Registro ATE y requisitos legales vigentes.',
    details: [
      'Diagnóstico y acompañamiento de prácticas pedagógicas',
      'Apoyo a Planes de Mejoramiento Educativo (PME) y PEI',
      'Capacitación de equipos directivos y docentes',
    ],
    audience: 'Colegios, sostenedores y SLEP (etapa proyectada)',
  },
];

export const beneficiaries: string[] = [
  'Estudiantes',
  'Docentes',
  'Comunidades educativas rurales',
  'Niños, niñas y adolescentes',
  'Personas adultas y mayores',
  'Mujeres',
  'Personas con discapacidad',
  'Diversidades sexuales y de género',
  'Personas migrantes y refugiadas',
  'Comunidades interculturales',
  'Personas en proceso de reinserción',
  'Organizaciones comunitarias y sociales',
  'Trabajadores y trabajadoras',
];
