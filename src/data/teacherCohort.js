/**
 * Sigma PAES — Cohorte de Estudiantes y Motor Analítico Docente / UTP / DAEM
 * Curso: IV° Medio A · Ciclo Intensivo PAES Matemática M1 (10 Oct – 29 Nov 2026)
 * Combina la cohorte activa del curso con cualquier estudiante real que inicie sesión
 * (Google, correo electrónico o invitado) desde sigma_paes_students_registry_v1.
 */

import { getEnsayoDefinition, getEnsayoQuestions } from './ensayos.js';
import { getCachedAxisBank } from './questionBank.js';
import { calculatePaesScore, loadRegisteredStudents } from '../utils/progressStore.js';

export const TEACHER_COHORT_META = {
  courseName: 'IV° Medio A',
  programName: 'Preparación PAES Matemática M1 · Admisión 2027',
  periodLabel: '10 Oct – 29 Nov 2026 · Ciclo Intensivo PAES M1',
  teacherName: 'Jefatura de Matemática y UTP',
  targetScore: 700,
  totalChaptersM1: 29,
  ensayoLabels: [
    { id: 'invierno-2026', short: 'E1', label: 'PAES Invierno 2026', date: '10 Oct', fullDate: 'Sáb 10 Oct 2026', isoDate: '2026-10-10' },
    { id: 'regular-2026', short: 'E2', label: 'PAES Regular 2026', date: '24 Oct', fullDate: 'Sáb 24 Oct 2026', isoDate: '2026-10-24' },
    { id: 'santo-tomas-2026', short: 'E3', label: 'Ensayo Santo Tomás', date: '07 Nov', fullDate: 'Sáb 07 Nov 2026', isoDate: '2026-11-07' },
    { id: 'uss-2026', short: 'E4', label: 'Ensayo USS 2026', date: '21 Nov', fullDate: 'Sáb 21 Nov 2026', isoDate: '2026-11-21' },
    { id: 'invierno-2027', short: 'E5', label: 'PAES Invierno 2027', date: '29 Nov', fullDate: 'Dom 29 Nov 2026', isoDate: '2026-11-29' }
  ]
};

export const TEACHER_AXES = [
  { id: 'm1-numeros', num: '01', name: 'Números', short: 'Números', theme: 'theme-emerald', color: '#16382C' },
  { id: 'm1-algebra', num: '02', name: 'Álgebra y Funciones', short: 'Álgebra', theme: 'theme-burgundy', color: '#7D2638' },
  { id: 'm1-geometria', num: '03', name: 'Geometría', short: 'Geometría', theme: 'theme-amber', color: '#A67C37' },
  { id: 'm1-probabilidad', num: '04', name: 'Probabilidad y Estadística', short: 'Prob. y Est.', theme: 'theme-plum', color: '#5A3D6E' }
];

export const TEACHER_TOPICS = [
  // Números
  { id: 'm1-num-enteros', axisId: 'm1-numeros', name: 'Enteros y operatoria', short: 'Enteros' },
  { id: 'm1-num-racionales', axisId: 'm1-numeros', name: 'Racionales y decimales', short: 'Racionales' },
  { id: 'm1-num-porcentaje', axisId: 'm1-numeros', name: 'Porcentajes', short: 'Porcentajes' },
  { id: 'm1-num-potencias', axisId: 'm1-numeros', name: 'Potencias y raíces', short: 'Pot. / Raíces' },
  // Álgebra y Funciones
  { id: 'm1-alg-operatoria', axisId: 'm1-algebra', name: 'Operatoria y factorización', short: 'Fact. alg.' },
  { id: 'm1-alg-proporcionalidad', axisId: 'm1-algebra', name: 'Proporcionalidad y razones', short: 'Proporción' },
  { id: 'm1-alg-sistemas', axisId: 'm1-algebra', name: 'Ecuaciones y sistemas', short: 'Ec. / Sist.' },
  { id: 'm1-alg-func-cuadratica', axisId: 'm1-algebra', name: 'Función lineal y cuadrática', short: 'Funciones' },
  // Geometría
  { id: 'm1-geo-pitagoras', axisId: 'm1-geometria', name: 'Pitágoras y áreas 2D', short: 'Pitágoras/2D' },
  { id: 'm1-geo-vol-cuerpos', axisId: 'm1-geometria', name: 'Área y volumen de cuerpos', short: 'Cuerpos 3D' },
  { id: 'm1-geo-isometrias', axisId: 'm1-geometria', name: 'Transf. isométricas', short: 'Isometrías' },
  { id: 'm1-geo-semejanza', axisId: 'm1-geometria', name: 'Semejanza y Tales', short: 'Semejanza' },
  // Probabilidad y Estadística
  { id: 'm1-prob-tablas', axisId: 'm1-probabilidad', name: 'Tablas y gráficos', short: 'Tablas/Gráf.' },
  { id: 'm1-prob-promedio', axisId: 'm1-probabilidad', name: 'Promedio y ponderado', short: 'Promedio' },
  { id: 'm1-prob-cajon', axisId: 'm1-probabilidad', name: 'Cuartiles y cajón', short: 'Cajón/Q' },
  { id: 'm1-prob-reglas', axisId: 'm1-probabilidad', name: 'Regla aditiva y mult.', short: 'Probabilidad' }
];

export const TEACHER_SKILLS = [
  { id: 'resolver', label: 'Resolver problemas', short: 'Resolver' },
  { id: 'modelar', label: 'Modelar', short: 'Modelar' },
  { id: 'representar', label: 'Representar', short: 'Representar' },
  { id: 'argumentar', label: 'Argumentar', short: 'Argumentar' }
];

/**
 * 10 perfiles completos del curso IV° Medio A (10 Oct – 29 Nov 2026).
 * Puntajes alineados exactamente a la escala PAES (100 + round(k/total * 900)).
 */
export const STUDENT_PROFILES = [
  {
    id: 'sebastian-fuentes',
    fullName: 'Sebastián Fuentes',
    email: 'sebastian.fuentes@gmail.com',
    initial: 'S',
    avatarColor: '#1A73E8',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Dom 29 Nov 2026',
    weeklyHours: 7.4,
    streakDays: 21,
    chaptersStudied: 29,
    exercisesSolved: 486,
    ensayos: [778, 860, 917, 986, 1000],
    axisMastery: {
      'm1-numeros': 99,
      'm1-algebra': 98,
      'm1-geometria': 96,
      'm1-probabilidad': 99
    },
    topicMastery: {
      'm1-num-enteros': 100, 'm1-num-racionales': 98, 'm1-num-porcentaje': 99, 'm1-num-potencias': 98,
      'm1-alg-operatoria': 98, 'm1-alg-proporcionalidad': 99, 'm1-alg-sistemas': 97, 'm1-alg-func-cuadratica': 97,
      'm1-geo-pitagoras': 98, 'm1-geo-vol-cuerpos': 95, 'm1-geo-isometrias': 96, 'm1-geo-semejanza': 95,
      'm1-prob-tablas': 100, 'm1-prob-promedio': 99, 'm1-prob-cajon': 98, 'm1-prob-reglas': 99
    },
    skillsMastery: { resolver: 99, modelar: 97, representar: 98, argumentar: 96 },
    frequentErrors: [
      'Revisar lectura final en ítems de cuerpos 3D compuestos (descuento de bases internas).',
      'Mantener velocidad de verificación en ítems de suficiencia/argumentación.'
    ],
    teacherNote: 'Trayectoria sobresaliente y sostenida (+222 pts entre E1 el 10 Oct y E5 el 29 Nov). Consolidó el 100% del temario M1 y alcanzó Puntaje Nacional (1000 pts, 65/65) tras registrar 986 pts (64/65) en el ensayo previo. Recomendado como tutor par y proyección temprana a M2.'
  },
  {
    id: 'antonia-yanez',
    fullName: 'Antonia Yáñez',
    email: 'antonia.yanez@gmail.com',
    initial: 'A',
    avatarColor: '#9334E6',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Dom 29 Nov 2026',
    weeklyHours: 6.2,
    streakDays: 16,
    chaptersStudied: 27,
    exercisesSolved: 392,
    ensayos: [737, 780, 834, 875, 917],
    axisMastery: {
      'm1-numeros': 91,
      'm1-algebra': 89,
      'm1-geometria': 84,
      'm1-probabilidad': 88
    },
    topicMastery: {
      'm1-num-enteros': 94, 'm1-num-racionales': 90, 'm1-num-porcentaje': 92, 'm1-num-potencias': 88,
      'm1-alg-operatoria': 91, 'm1-alg-proporcionalidad': 92, 'm1-alg-sistemas': 88, 'm1-alg-func-cuadratica': 84,
      'm1-geo-pitagoras': 88, 'm1-geo-vol-cuerpos': 82, 'm1-geo-isometrias': 85, 'm1-geo-semejanza': 80,
      'm1-prob-tablas': 92, 'm1-prob-promedio': 89, 'm1-prob-cajon': 85, 'm1-prob-reglas': 86
    },
    skillsMastery: { resolver: 90, modelar: 87, representar: 89, argumentar: 83 },
    frequentErrors: [
      'Razón de semejanza en áreas (elevación a k²) y vértice en parábolas.',
      'Casos de probabilidad compuesta sin reposición cuando no se especifica el orden.'
    ],
    teacherNote: 'Rendimiento de excelencia en constante alza (+180 pts entre el 10 Oct y el 29 Nov). Con un cierre focalizado en semejanza 2D/3D y función cuadrática puede superar los 940 pts.'
  },
  {
    id: 'sofia-alarcon',
    fullName: 'Sofía Alarcón',
    email: 'sofia.alarcon@gmail.com',
    initial: 'S',
    avatarColor: '#0F9D58',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Sáb 28 Nov 2026',
    weeklyHours: 5.1,
    streakDays: 12,
    chaptersStudied: 24,
    exercisesSolved: 318,
    ensayos: [654, 700, 737, 778, 820],
    axisMastery: {
      'm1-numeros': 82,
      'm1-algebra': 78,
      'm1-geometria': 72,
      'm1-probabilidad': 79
    },
    topicMastery: {
      'm1-num-enteros': 86, 'm1-num-racionales': 81, 'm1-num-porcentaje': 84, 'm1-num-potencias': 77,
      'm1-alg-operatoria': 80, 'm1-alg-proporcionalidad': 82, 'm1-alg-sistemas': 76, 'm1-alg-func-cuadratica': 72,
      'm1-geo-pitagoras': 78, 'm1-geo-vol-cuerpos': 68, 'm1-geo-isometrias': 74, 'm1-geo-semejanza': 66,
      'm1-prob-tablas': 84, 'm1-prob-promedio': 81, 'm1-prob-cajon': 76, 'm1-prob-reglas': 73
    },
    skillsMastery: { resolver: 81, modelar: 76, representar: 79, argumentar: 72 },
    frequentErrors: [
      'Volumen de cilindros y conos al trabajar con diámetro en vez de radio.',
      'Identificación del primer error en ejercicios paso a paso.'
    ],
    teacherNote: 'Muy buen progreso (+166 pts), ya instalada sobre los 800 pts al cierre del ciclo. Mantener ritmo con guías de Corte Puntaje Nacional en Geometría y Funciones.'
  },
  {
    id: 'constanza-riquelme',
    fullName: 'Constanza Riquelme',
    email: 'constanza.riquelme@gmail.com',
    initial: 'C',
    avatarColor: '#D93025',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Sáb 28 Nov 2026',
    weeklyHours: 4.5,
    streakDays: 9,
    chaptersStudied: 22,
    exercisesSolved: 274,
    ensayos: [612, 640, 682, 709, 765],
    axisMastery: {
      'm1-numeros': 78,
      'm1-algebra': 71,
      'm1-geometria': 65,
      'm1-probabilidad': 75
    },
    topicMastery: {
      'm1-num-enteros': 82, 'm1-num-racionales': 76, 'm1-num-porcentaje': 80, 'm1-num-potencias': 72,
      'm1-alg-operatoria': 74, 'm1-alg-proporcionalidad': 76, 'm1-alg-sistemas': 70, 'm1-alg-func-cuadratica': 62,
      'm1-geo-pitagoras': 70, 'm1-geo-vol-cuerpos': 60, 'm1-geo-isometrias': 68, 'm1-geo-semejanza': 61,
      'm1-prob-tablas': 80, 'm1-prob-promedio': 77, 'm1-prob-cajon': 73, 'm1-prob-reglas': 69
    },
    skillsMastery: { resolver: 76, modelar: 69, representar: 74, argumentar: 66 },
    frequentErrors: [
      'Factorización previa en ecuaciones cuadráticas y lectura de raíces.',
      'Confusión entre área lateral y área total en prismas y cilindros.'
    ],
    teacherNote: 'Avance constante (+153 pts). Superó la meta de 700 pts en E4 (21 Nov) y se consolidó en E5 (29 Nov). Reforzar función cuadrática y cuerpos 3D para dar el salto a 800+.'
  },
  {
    id: 'catalina-munoz',
    fullName: 'Catalina Muñoz',
    email: 'catalina.munoz@gmail.com',
    initial: 'C',
    avatarColor: '#E37400',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Vie 27 Nov 2026',
    weeklyHours: 4.2,
    streakDays: 8,
    chaptersStudied: 21,
    exercisesSolved: 256,
    ensayos: [585, 620, 668, 709, 751],
    axisMastery: {
      'm1-numeros': 76,
      'm1-algebra': 69,
      'm1-geometria': 63,
      'm1-probabilidad': 72
    },
    topicMastery: {
      'm1-num-enteros': 80, 'm1-num-racionales': 74, 'm1-num-porcentaje': 79, 'm1-num-potencias': 70,
      'm1-alg-operatoria': 72, 'm1-alg-proporcionalidad': 74, 'm1-alg-sistemas': 68, 'm1-alg-func-cuadratica': 60,
      'm1-geo-pitagoras': 69, 'm1-geo-vol-cuerpos': 59, 'm1-geo-isometrias': 66, 'm1-geo-semejanza': 57,
      'm1-prob-tablas': 78, 'm1-prob-promedio': 74, 'm1-prob-cajon': 70, 'm1-prob-reglas': 66
    },
    skillsMastery: { resolver: 74, modelar: 67, representar: 72, argumentar: 64 },
    frequentErrors: [
      'Planteamiento de proporciones de Tales en triángulos encajados.',
      'Regla aditiva cuando existe intersección no vacía.'
    ],
    teacherNote: 'Excelente constancia (+166 pts desde el diagnóstico del 10 Oct). Integrar al grupo de consolidación con foco en Semejanza y Probabilidad compuesta.'
  },
  {
    id: 'martina-sepulveda',
    fullName: 'Martina Sepúlveda',
    email: 'martina.sepulveda@gmail.com',
    initial: 'M',
    avatarColor: '#00897B',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Sáb 28 Nov 2026',
    weeklyHours: 3.9,
    streakDays: 6,
    chaptersStudied: 19,
    exercisesSolved: 231,
    ensayos: [598, 620, 668, 695, 737],
    axisMastery: {
      'm1-numeros': 75,
      'm1-algebra': 67,
      'm1-geometria': 60,
      'm1-probabilidad': 70
    },
    topicMastery: {
      'm1-num-enteros': 79, 'm1-num-racionales': 72, 'm1-num-porcentaje': 78, 'm1-num-potencias': 69,
      'm1-alg-operatoria': 70, 'm1-alg-proporcionalidad': 73, 'm1-alg-sistemas': 65, 'm1-alg-func-cuadratica': 58,
      'm1-geo-pitagoras': 66, 'm1-geo-vol-cuerpos': 56, 'm1-geo-isometrias': 64, 'm1-geo-semejanza': 55,
      'm1-prob-tablas': 76, 'm1-prob-promedio': 72, 'm1-prob-cajon': 67, 'm1-prob-reglas': 64
    },
    skillsMastery: { resolver: 72, modelar: 66, representar: 71, argumentar: 61 },
    frequentErrors: [
      'Signo del término cruzado en cuadrado de binomio y eje de simetría.',
      'Interpretación de «al menos» vs. «exactamente» en cuartiles y diagrama de cajón.'
    ],
    teacherNote: 'Logró superar la barrera de los 700 pts en el ensayo final (+139 pts). Buena disposición al trabajo autónomo; priorizar Geometría 3D.'
  },
  {
    id: 'silvana-palma',
    fullName: 'Silvana Palma',
    email: 'silvana.palma@gmail.com',
    initial: 'S',
    avatarColor: '#C2185B',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Dom 29 Nov 2026',
    weeklyHours: 4.0,
    streakDays: 7,
    chaptersStudied: 20,
    exercisesSolved: 245,
    ensayos: [557, 600, 640, 668, 709],
    axisMastery: {
      'm1-numeros': 74,
      'm1-algebra': 65,
      'm1-geometria': 59,
      'm1-probabilidad': 68
    },
    topicMastery: {
      'm1-num-enteros': 78, 'm1-num-racionales': 71, 'm1-num-porcentaje': 77, 'm1-num-potencias': 67,
      'm1-alg-operatoria': 68, 'm1-alg-proporcionalidad': 70, 'm1-alg-sistemas': 63, 'm1-alg-func-cuadratica': 56,
      'm1-geo-pitagoras': 65, 'm1-geo-vol-cuerpos': 55, 'm1-geo-isometrias': 62, 'm1-geo-semejanza': 54,
      'm1-prob-tablas': 74, 'm1-prob-promedio': 70, 'm1-prob-cajon': 65, 'm1-prob-reglas': 62
    },
    skillsMastery: { resolver: 70, modelar: 64, representar: 69, argumentar: 59 },
    frequentErrors: [
      'Despeje en sistemas de ecuaciones lineales con fracciones.',
      'Confusión entre amplitud visual y cantidad de datos en diagramas de cajón.'
    ],
    teacherNote: 'Muy buena curva de crecimiento (+152 pts) y asistencia regular durante todo el ciclo. Asignar guías de Función cuadrática y Semejanza para sostener el ritmo sobre 700 pts.'
  },
  {
    id: 'matias-contreras',
    fullName: 'Matías Contreras',
    email: 'matias.contreras@gmail.com',
    initial: 'M',
    avatarColor: '#3949AB',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Vie 27 Nov 2026',
    weeklyHours: 3.1,
    streakDays: 4,
    chaptersStudied: 16,
    exercisesSolved: 189,
    ensayos: [529, 560, 598, 640, 682],
    axisMastery: {
      'm1-numeros': 69,
      'm1-algebra': 61,
      'm1-geometria': 56,
      'm1-probabilidad': 64
    },
    topicMastery: {
      'm1-num-enteros': 74, 'm1-num-racionales': 66, 'm1-num-porcentaje': 72, 'm1-num-potencias': 62,
      'm1-alg-operatoria': 64, 'm1-alg-proporcionalidad': 66, 'm1-alg-sistemas': 59, 'm1-alg-func-cuadratica': 52,
      'm1-geo-pitagoras': 62, 'm1-geo-vol-cuerpos': 52, 'm1-geo-isometrias': 59, 'm1-geo-semejanza': 50,
      'm1-prob-tablas': 70, 'm1-prob-promedio': 66, 'm1-prob-cajon': 61, 'm1-prob-reglas': 58
    },
    skillsMastery: { resolver: 66, modelar: 60, representar: 65, argumentar: 55 },
    frequentErrors: [
      'Aumentos y descuentos porcentuales sucesivos (uso de factor multiplicativo).',
      'Modelación de problemas de enunciado largo en Álgebra.'
    ],
    teacherNote: 'Crecimiento sostenido (+153 pts), muy cerca de alcanzar la meta de 700 pts. Priorizar nivelación focalizada en Geometría y Sistemas de ecuaciones.'
  },
  {
    id: 'benjamin-valenzuela',
    fullName: 'Benjamín Valenzuela',
    email: 'benjamin.valenzuela@gmail.com',
    initial: 'B',
    avatarColor: '#5E35B1',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Jue 26 Nov 2026',
    weeklyHours: 2.3,
    streakDays: 2,
    chaptersStudied: 13,
    exercisesSolved: 142,
    ensayos: [515, 540, 557, 585, 612],
    axisMastery: {
      'm1-numeros': 64,
      'm1-algebra': 55,
      'm1-geometria': 51,
      'm1-probabilidad': 58
    },
    topicMastery: {
      'm1-num-enteros': 70, 'm1-num-racionales': 60, 'm1-num-porcentaje': 67, 'm1-num-potencias': 57,
      'm1-alg-operatoria': 58, 'm1-alg-proporcionalidad': 61, 'm1-alg-sistemas': 53, 'm1-alg-func-cuadratica': 46,
      'm1-geo-pitagoras': 57, 'm1-geo-vol-cuerpos': 47, 'm1-geo-isometrias': 54, 'm1-geo-semejanza': 45,
      'm1-prob-tablas': 65, 'm1-prob-promedio': 60, 'm1-prob-cajon': 54, 'm1-prob-reglas': 51
    },
    skillsMastery: { resolver: 60, modelar: 53, representar: 58, argumentar: 49 },
    frequentErrors: [
      'Suma/resta de fracciones con distinto denominador y signos en potencias.',
      'Diferencia entre eventos independientes y sin reposición en probabilidad.'
    ],
    teacherNote: 'Se mantiene siempre sobre 500 pts con tendencia positiva (+97 pts). Sugerencia UTP: acompañar con sesiones breves de 20 min semanales y metas por capítulo en Álgebra y Geometría.'
  },
  {
    id: 'vicente-herrera',
    fullName: 'Vicente Herrera',
    email: 'vicente.herrera@gmail.com',
    initial: 'V',
    avatarColor: '#546E7A',
    authProvider: 'google',
    course: 'IV° Medio A',
    lastActive: 'Jue 26 Nov 2026',
    weeklyHours: 1.9,
    streakDays: 1,
    chaptersStudied: 11,
    exercisesSolved: 118,
    ensayos: [502, 520, 543, 557, 585],
    axisMastery: {
      'm1-numeros': 61,
      'm1-algebra': 52,
      'm1-geometria': 48,
      'm1-probabilidad': 55
    },
    topicMastery: {
      'm1-num-enteros': 67, 'm1-num-racionales': 57, 'm1-num-porcentaje': 64, 'm1-num-potencias': 53,
      'm1-alg-operatoria': 56, 'm1-alg-proporcionalidad': 58, 'm1-alg-sistemas': 49, 'm1-alg-func-cuadratica': 43,
      'm1-geo-pitagoras': 54, 'm1-geo-vol-cuerpos': 44, 'm1-geo-isometrias': 52, 'm1-geo-semejanza': 42,
      'm1-prob-tablas': 62, 'm1-prob-promedio': 57, 'm1-prob-cajon': 51, 'm1-prob-reglas': 48
    },
    skillsMastery: { resolver: 57, modelar: 50, representar: 55, argumentar: 46 },
    frequentErrors: [
      'Cálculo de perímetros y áreas compuestas con semicírculos.',
      'Jerarquía de operaciones y conversión fracción–porcentaje.'
    ],
    teacherNote: 'Muestra progreso sostenido (+83 pts) sin caer de 500 pts. Priorizar tutoría focalizada en fundamentos de Potencias, Ecuaciones y Geometría básica para impulsar su adherencia.'
  }
];

// --- PRNG determinístico para generar respuestas coherentes pregunta por pregunta ---
function hashSeed(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function axisNameToId(nameOrId) {
  const s = String(nameOrId || '').toLowerCase();
  if (s.includes('m1-num') || s.includes('númer') || s.includes('numer')) return 'm1-numeros';
  if (s.includes('m1-alg') || s.includes('álgeb') || s.includes('algeb')) return 'm1-algebra';
  if (s.includes('m1-geo') || s.includes('geome')) return 'm1-geometria';
  if (s.includes('m1-prob') || s.includes('prob') || s.includes('estad')) return 'm1-probabilidad';
  return 'm1-numeros';
}

function targetScoreToCorrectCount(targetScore, total) {
  if (!total) return 0;
  if (targetScore >= 1000) return total;
  const approx = Math.round(((targetScore - 100) / 900) * total);
  return Math.max(0, Math.min(total, approx));
}

function pickRealisticAnswers(questions, targetCorrect, student, rng, { allowOmitted = false } = {}) {
  const total = questions.length;
  const exactCorrect = Math.max(0, Math.min(total, targetCorrect));

  // Ordenar por probabilidad ponderada según dominio del estudiante en el eje de cada pregunta
  const ranked = questions.map((q) => {
    const axId = q.ejeId || axisNameToId(q.eje);
    const mastery = (student.axisMastery && student.axisMastery[axId]) || 65;
    const score = mastery * 0.75 + rng() * 55;
    return { q, score };
  });
  ranked.sort((a, b) => b.score - a.score);

  const correctIds = new Set(ranked.slice(0, exactCorrect).map((r) => r.q.id));
  const wrongPool = ranked.slice(exactCorrect);

  let omittedTarget = 0;
  if (allowOmitted && wrongPool.length >= 8) {
    const latest = student.ensayos[student.ensayos.length - 1] || 700;
    if (latest < 620) omittedTarget = Math.min(3, Math.floor(wrongPool.length * 0.14));
    else if (latest < 720) omittedTarget = Math.min(2, Math.floor(wrongPool.length * 0.08));
  }
  const omittedIds = new Set(wrongPool.slice(wrongPool.length - omittedTarget).map((r) => r.q.id));

  const userAnswers = {};
  let correct = 0;
  let wrong = 0;
  let omitted = 0;

  for (const q of questions) {
    if (correctIds.has(q.id)) {
      userAnswers[q.id] = q.correcta;
      correct++;
    } else if (omittedIds.has(q.id)) {
      omitted++;
    } else {
      const distractors = (q.opciones || []).map((o) => o.id).filter((id) => id && id !== q.correcta);
      const chosen = distractors.length ? distractors[Math.floor(rng() * distractors.length)] : 'A';
      userAnswers[q.id] = chosen;
      wrong++;
    }
  }

  return { userAnswers, correct, wrong, omitted };
}

const attemptsCache = new Map();

function buildSeededStudentAttempts(student) {
  const cacheKey = student.id;
  if (attemptsCache.has(cacheKey)) {
    const cached = attemptsCache.get(cacheKey);
    if (cached && cached.length > 0 && cached[0].questionIds.length > 0) return cached;
  }

  const attempts = [];
  const baseIdx = Math.max(0, STUDENT_PROFILES.findIndex((s) => s.id === student.id));

  // 1) Los 5 ensayos oficiales M1 con respuestas reales pregunta por pregunta
  TEACHER_COHORT_META.ensayoLabels.forEach((meta, eIdx) => {
    const def = getEnsayoDefinition(meta.id);
    const questions = getEnsayoQuestions(meta.id);
    if (!def || !questions.length) return;

    const targetScore = student.ensayos[eIdx] ?? student.ensayos[student.ensayos.length - 1] ?? 650;
    const rng = mulberry32(hashSeed(`${student.id}:ensayo:${meta.id}`));
    const targetCorrect = targetScoreToCorrectCount(targetScore, questions.length);
    const { userAnswers, correct, wrong, omitted } = pickRealisticAnswers(questions, targetCorrect, student, rng, {
      allowOmitted: eIdx < 4 || targetScore < 720
    });
    const scoreData = calculatePaesScore(correct, questions.length);
    const baseSec = def.durationSeconds || 8400;
    const elapsedSeconds = Math.round(baseSec * (0.68 + rng() * 0.28));

    attempts.push({
      id: `seed-${student.id}-${meta.id}`,
      studentId: student.id,
      studentName: student.fullName,
      studentEmail: student.email,
      axisId: null,
      scopeKey: `ensayo:${meta.id}`,
      title: `Ensayo Oficial · ${def.title}`,
      shortLabel: `${meta.short} · ${meta.label}`,
      isEnsayo: true,
      ensayoId: meta.id,
      ensayoShort: meta.short,
      score: scoreData.score,
      percentage: scoreData.percentage,
      nivel: scoreData.nivel,
      correct,
      wrong,
      omitted,
      total: questions.length,
      elapsedSeconds,
      date: meta.fullDate,
      shortDate: meta.date,
      isoDate: meta.isoDate,
      questionIds: questions.map((q) => q.id),
      userAnswers,
      scoreData,
      isSeeded: true
    });
  });

  // 2) 3 sesiones de práctica por eje (fechas reales entre 14 Oct y 26 Nov 2026)
  const practiceDefs = [
    {
      axisId: 'm1-numeros',
      axisName: 'Números',
      count: 10,
      date: `Mié ${String(14 + (baseIdx % 5)).padStart(2, '0')} Oct 2026`,
      shortDate: `${String(14 + (baseIdx % 5)).padStart(2, '0')} Oct`,
      isoDate: `2026-10-${String(14 + (baseIdx % 5)).padStart(2, '0')}`
    },
    {
      axisId: 'm1-algebra',
      axisName: 'Álgebra y Funciones',
      count: 12,
      date: `Jue ${String(12 + (baseIdx % 6)).padStart(2, '0')} Nov 2026`,
      shortDate: `${String(12 + (baseIdx % 6)).padStart(2, '0')} Nov`,
      isoDate: `2026-11-${String(12 + (baseIdx % 6)).padStart(2, '0')}`
    },
    {
      axisId: 'm1-geometria',
      axisName: 'Geometría',
      count: 10,
      date: `Mar ${String(24 + (baseIdx % 3)).padStart(2, '0')} Nov 2026`,
      shortDate: `${String(24 + (baseIdx % 3)).padStart(2, '0')} Nov`,
      isoDate: `2026-11-${String(24 + (baseIdx % 3)).padStart(2, '0')}`
    }
  ];

  practiceDefs.forEach((pd, pIdx) => {
    const bank = getCachedAxisBank(pd.axisId);
    if (!bank.length) return;
    const rng = mulberry32(hashSeed(`${student.id}:practice:${pd.axisId}`));
    const shuffled = [...bank].sort(() => rng() - 0.5);
    const chosen = shuffled.slice(0, Math.min(pd.count, shuffled.length));
    const axisPct = (student.axisMastery && student.axisMastery[pd.axisId]) || 70;
    const targetCorrect = Math.max(
      Math.ceil(chosen.length * 0.4),
      Math.min(chosen.length, Math.round((axisPct / 100) * chosen.length))
    );
    const { userAnswers, correct, wrong, omitted } = pickRealisticAnswers(chosen, targetCorrect, student, rng, {
      allowOmitted: false
    });
    const scoreData = calculatePaesScore(correct, chosen.length);
    const elapsedSeconds = Math.round(chosen.length * (95 + rng() * 55));

    attempts.push({
      id: `seed-${student.id}-prac-${pIdx}`,
      studentId: student.id,
      studentName: student.fullName,
      studentEmail: student.email,
      axisId: pd.axisId,
      scopeKey: `axis:${pd.axisId}`,
      title: `Ejercicios · Eje de ${pd.axisName}`,
      shortLabel: `Práctica · ${pd.axisName}`,
      isEnsayo: false,
      ensayoId: null,
      ensayoShort: null,
      score: scoreData.score,
      percentage: scoreData.percentage,
      nivel: scoreData.nivel,
      correct,
      wrong,
      omitted,
      total: chosen.length,
      elapsedSeconds,
      date: pd.date,
      shortDate: pd.shortDate,
      isoDate: pd.isoDate,
      questionIds: chosen.map((q) => q.id),
      userAnswers,
      scoreData,
      isSeeded: true
    });
  });

  // Más recientes primero
  attempts.sort((a, b) => String(b.isoDate).localeCompare(String(a.isoDate)));

  if (attempts.length >= 5) {
    attemptsCache.set(cacheKey, attempts);
  }
  return attempts;
}

// --- Conversión de usuarios reales (Google / Correo / Invitado) al esquema del Panel Docente ---
function buildLiveStudentProfile(reg) {
  const rawAttempts = Array.isArray(reg.attempts) ? reg.attempts : [];
  const attempts = rawAttempts.map((a) => ({
    ...a,
    studentId: reg.studentId,
    studentName: reg.studentName,
    studentEmail: reg.email,
    shortLabel: a.title,
    shortDate: a.date,
    isSeeded: false
  }));

  const answeredItems = Object.values(reg.answeredItems || {}).filter((x) => x && x.attempts > 0);
  const axisMastery = {};
  for (const ax of TEACHER_AXES) {
    const axItems = answeredItems.filter((i) => axisNameToId(i.axisId) === ax.id);
    if (axItems.length) {
      const ok = axItems.filter((i) => Boolean(i.correct)).length;
      axisMastery[ax.id] = Math.round((ok / axItems.length) * 100);
    } else {
      axisMastery[ax.id] = 0;
    }
  }

  const topicMastery = {};
  for (const t of TEACHER_TOPICS) {
    const tItems = answeredItems.filter((i) => i.topicId === t.id);
    if (tItems.length) {
      const ok = tItems.filter((i) => Boolean(i.correct)).length;
      topicMastery[t.id] = Math.round((ok / tItems.length) * 100);
    } else {
      topicMastery[t.id] = axisMastery[t.axisId] || 0;
    }
  }

  const globalPct = answeredItems.length
    ? Math.round((answeredItems.filter((i) => Boolean(i.correct)).length / answeredItems.length) * 100)
    : 0;
  const skillsMastery = {
    resolver: globalPct,
    modelar: globalPct,
    representar: globalPct,
    argumentar: globalPct
  };

  // Construir serie de 5 ensayos o usar el historial cronológico real
  const chron = [...attempts].reverse();
  const essayScores = chron.length
    ? chron.slice(-5).map((a) => Number(a.score) || 100)
    : [0];
  while (essayScores.length < 5 && essayScores.length > 0 && chron.length > 0) {
    essayScores.unshift(essayScores[0]);
  }
  const ensayos = essayScores.length ? essayScores : [100, 100, 100, 100, 100];

  const chaptersStudied = Object.keys(reg.studiedChapters || {}).filter((k) => reg.studiedChapters[k]).length;
  const latestAttempt = attempts[0];
  const providerTag =
    reg.authProvider === 'google' ? 'Google' : reg.authProvider === 'email' ? 'Correo' : 'Invitado';

  return {
    id: reg.studentId,
    fullName: reg.studentName,
    email: reg.email,
    avatarUrl: String(reg.avatarUrl || '').trim(),
    initial: reg.initial || (String(reg.studentName || 'E').charAt(0).toUpperCase()),
    avatarColor: reg.avatarColor || '#1A73E8',
    authProvider: reg.authProvider || 'guest',
    isLiveAccount: true,
    course: reg.course || 'IV° Medio A',
    lastActive: (latestAttempt && latestAttempt.date) || reg.lastActive || 'Hoy',
    weeklyHours: Number(Math.max(0.5, attempts.reduce((s, a) => s + (Number(a.elapsedSeconds) || 0), 0) / 3600).toFixed(1)),
    streakDays: Math.min(30, Math.max(1, attempts.length)),
    chaptersStudied,
    exercisesSolved: Number(reg.totalAnswered) || answeredItems.length,
    ensayos,
    hasActivity: attempts.length > 0 || answeredItems.length > 0,
    axisMastery,
    topicMastery,
    skillsMastery,
    frequentErrors: [
      attempts.length
        ? `Registró ${attempts.length} sesión${attempts.length === 1 ? '' : 'es'} real${attempts.length === 1 ? '' : 'es'} ingresando vía ${providerTag}.`
        : `Cuenta activa vía ${providerTag} pendiente de primera evaluación.`
    ],
    teacherNote: latestAttempt
      ? `Resultados reales registrados en vivo por ${reg.studentName} (${providerTag}). Última evaluación: ${latestAttempt.title} con ${latestAttempt.score} pts (${latestAttempt.correct}/${latestAttempt.total} correctas) el ${latestAttempt.date}.`
      : `Estudiante registrado vía ${providerTag}. Aún no ha finalizado ejercicios ni ensayos.`,
    liveAttempts: attempts
  };
}

let cloudStudentsCache = [];

export function setCloudStudentsCache(rows) {
  cloudStudentsCache = Array.isArray(rows) ? rows.filter((r) => r && r.studentId) : [];
}

export function clearCloudStudentsCache() {
  cloudStudentsCache = [];
}

function getAllBaseAndLiveProfiles() {
  const combined = [];
  const seenIds = new Set();
  const seenEmails = new Set();

  for (const reg of [...cloudStudentsCache, ...loadRegisteredStudents()]) {
    if (!reg || !reg.studentId) continue;
    const normEmail = String(reg.email || '').trim().toLowerCase();
    if (seenIds.has(reg.studentId)) continue;
    if (normEmail && normEmail !== 'invitado@sigma-paes.cl' && seenEmails.has(normEmail)) continue;

    const hasAttempts = Array.isArray(reg.attempts) && reg.attempts.length > 0;
    const hasAnswered = reg.answeredItems && Object.keys(reg.answeredItems).length > 0;
    // Incluir cualquier cuenta Google/Correo registrada o Invitado que ya haya resuelto ejercicios
    if (!(hasAttempts || hasAnswered || reg.authProvider === 'google' || reg.authProvider === 'email')) {
      continue;
    }

    seenIds.add(reg.studentId);
    if (normEmail && normEmail !== 'invitado@sigma-paes.cl') seenEmails.add(normEmail);
    combined.push(reg);
  }

  const liveProfiles = combined.map(buildLiveStudentProfile);
  const existingIds = new Set(STUDENT_PROFILES.map((s) => s.id));
  const extraLive = liveProfiles.filter((s) => !existingIds.has(s.id));
  return [...STUDENT_PROFILES, ...extraLive];
}

function avg(list) {
  if (!list.length) return 0;
  return list.reduce((s, v) => s + v, 0) / list.length;
}

function median(list) {
  if (!list.length) return 0;
  const sorted = [...list].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

export function getStudentAttempts(studentId) {
  const seed = STUDENT_PROFILES.find((s) => s.id === studentId);
  if (seed) {
    return buildSeededStudentAttempts(seed);
  }
  const cloudMatch = cloudStudentsCache.find((r) => r.studentId === studentId);
  if (cloudMatch) {
    return buildLiveStudentProfile(cloudMatch).liveAttempts || [];
  }
  const live = loadRegisteredStudents().find((r) => r.studentId === studentId);
  if (live) {
    return buildLiveStudentProfile(live).liveAttempts || [];
  }
  return [];
}

export function getAllCohortAttempts() {
  const allProfiles = getAllBaseAndLiveProfiles();
  const list = [];
  for (const st of allProfiles) {
    const attempts = st.isLiveAccount ? st.liveAttempts || [] : buildSeededStudentAttempts(st);
    for (const att of attempts) {
      list.push(att);
    }
  }
  return list.sort((a, b) => String(b.isoDate || '').localeCompare(String(a.isoDate || '')));
}

export function getStudentSummary(student) {
  const firstScore = student.ensayos[0] || 0;
  const latestScore = student.ensayos[student.ensayos.length - 1] || 0;
  const delta = latestScore - firstScore;
  const axisVals = Object.values(student.axisMastery || {});
  const overallMastery = axisVals.length ? Math.round(avg(axisVals)) : 0;
  const axisEntries = TEACHER_AXES.map((a) => ({
    ...a,
    value: (student.axisMastery && student.axisMastery[a.id]) || 0
  })).sort((a, b) => a.value - b.value);
  const weakestAxis = axisEntries[0];
  const strongestAxis = axisEntries[axisEntries.length - 1];

  const topicEntries = TEACHER_TOPICS.map((t) => ({
    ...t,
    value: (student.topicMastery && student.topicMastery[t.id]) || 0
  })).sort((a, b) => a.value - b.value);

  const tier =
    latestScore >= 800 ? 'excelencia' : latestScore >= 650 ? 'consolidacion' : 'refuerzo';

  const attempts = student.isLiveAccount ? student.liveAttempts || [] : buildSeededStudentAttempts(student);

  return {
    ...student,
    firstScore,
    latestScore,
    bestScore: student.ensayos.length ? Math.max(...student.ensayos) : 0,
    hasNationalScore: student.ensayos.some((s) => s === 1000),
    delta,
    overallMastery,
    weakestAxis,
    strongestAxis,
    weakestTopics: topicEntries.slice(0, 3),
    strongestTopics: [...topicEntries].reverse().slice(0, 3),
    chapterPct: Math.round(((student.chaptersStudied || 0) / TEACHER_COHORT_META.totalChaptersM1) * 100),
    tier,
    attempts
  };
}

export function getStudentById(studentId) {
  const raw = getAllBaseAndLiveProfiles().find((s) => s.id === studentId);
  return raw ? getStudentSummary(raw) : null;
}

export function computeCohortAnalytics() {
  const allRaw = getAllBaseAndLiveProfiles();
  const students = allRaw.map(getStudentSummary);
  const analyticsPool = students.filter((s) => !s.isLiveAccount || s.hasActivity);
  const totalStudents = students.length;
  const statsPool = analyticsPool.length ? analyticsPool : students;

  const latestScores = statsPool.map((s) => s.latestScore);
  const firstScores = statsPool.map((s) => s.firstScore);
  const avgScore = Math.round(avg(latestScores));
  const initialAvgScore = Math.round(avg(firstScores));
  const avgDelta = avgScore - initialAvgScore;
  const medianScore = Math.round(median(latestScores));
  const minScore = Math.min(...statsPool.flatMap((s) => s.ensayos.filter((v) => v > 0)));
  const maxScore = Math.max(...statsPool.flatMap((s) => s.ensayos));
  const above700Count = statsPool.filter((s) => s.latestScore >= TEACHER_COHORT_META.targetScore).length;
  const nationalScoreCount = statsPool.filter((s) => s.hasNationalScore).length;
  const totalExercises = students.reduce((sum, s) => sum + (s.exercisesSolved || 0), 0);
  const avgWeeklyHours = Number(avg(statsPool.map((s) => s.weeklyHours)).toFixed(1));
  const avgChaptersStudied = Number(avg(statsPool.map((s) => s.chaptersStudied)).toFixed(1));
  const liveAccountsCount = students.filter((s) => s.isLiveAccount).length;

  const baseStudents = students.filter((s) => !s.isLiveAccount);
  const sebastian = baseStudents.find((s) => s.id === 'sebastian-fuentes') || students[0];
  const evolutionSeries = TEACHER_COHORT_META.ensayoLabels.map((meta, idx) => ({
    ...meta,
    cohortAvg: Math.round(avg(baseStudents.map((s) => s.ensayos[idx]))),
    topStudent: sebastian.ensayos[idx],
    target: TEACHER_COHORT_META.targetScore
  }));

  const axisStats = TEACHER_AXES.map((axis) => {
    const vals = statsPool.map((s) => s.axisMastery[axis.id]);
    const average = Math.round(avg(vals));
    const below60Students = statsPool.filter((s) => s.axisMastery[axis.id] < 60);
    return {
      ...axis,
      average,
      min: Math.min(...vals),
      max: Math.max(...vals),
      below60Count: below60Students.length,
      below60Names: below60Students.map((s) => s.fullName)
    };
  });

  const weakestAxis = [...axisStats].sort((a, b) => a.average - b.average)[0];
  const strongestAxis = [...axisStats].sort((a, b) => b.average - a.average)[0];

  const topicStats = TEACHER_TOPICS.map((topic) => {
    const vals = statsPool.map((s) => s.topicMastery[topic.id]);
    const average = Math.round(avg(vals));
    const below65Students = statsPool.filter((s) => s.topicMastery[topic.id] < 65);
    const axisObj = TEACHER_AXES.find((a) => a.id === topic.axisId);
    return {
      ...topic,
      axisName: axisObj ? axisObj.short : '',
      axisTheme: axisObj ? axisObj.theme : 'theme-emerald',
      average,
      below65Count: below65Students.length,
      below65Students: below65Students.map((s) => ({ id: s.id, fullName: s.fullName, score: s.topicMastery[topic.id] }))
    };
  });

  const criticalTopics = [...topicStats].sort((a, b) => a.average - b.average).slice(0, 5);
  const strongestTopics = [...topicStats].sort((a, b) => b.average - a.average).slice(0, 5);

  const skillStats = TEACHER_SKILLS.map((skill) => {
    const vals = statsPool.map((s) => s.skillsMastery[skill.id]);
    return {
      ...skill,
      average: Math.round(avg(vals)),
      below60Count: statsPool.filter((s) => s.skillsMastery[skill.id] < 60).length
    };
  });
  const weakestSkill = [...skillStats].sort((a, b) => a.average - b.average)[0];

  const REC_TEMPLATES = {
    'm1-geo-semejanza': {
      titlePrefix: 'Reforzar',
      rationale: 'Es la materia más descendida del curso. Repasar razón de semejanza k → k², teorema de Tales y comparación de figuras en 2 bloques de 45 min.',
      impactEstimate: '+35 a +45 pts proyectados en el promedio del curso'
    },
    'm1-geo-vol-cuerpos': {
      titlePrefix: 'Visualización 3D:',
      rationale: 'Persiste confusión entre área lateral/total y diámetro vs. radio en cilindros y conos. Resolver los 4 ítems oficiales DEMRE del capítulo en pizarra.',
      impactEstimate: '+20 a +30 pts en Geometría'
    },
    'm1-alg-func-cuadratica': {
      titlePrefix: 'Taller práctico:',
      rationale: 'La mayoría de los errores se concentra en vértice, discriminante y elección de modelo. Utilizar la Guía PDF paso a paso y ejercicios guiados de Sigma PAES.',
      impactEstimate: '+25 a +35 pts en Álgebra y Funciones'
    }
  };

  const recommendations = [
    ...criticalTopics.slice(0, 3).map((topic, idx) => {
      const tpl = REC_TEMPLATES[topic.id] || {
        titlePrefix: 'Reforzar',
        rationale: `Reforzar los contenidos clave y los ítems oficiales DEMRE de ${topic.name} con la guía descargable de Sigma PAES.`,
        impactEstimate: `+20 a +30 pts en ${topic.axisName}`
      };
      return {
        priority: idx < 2 ? 'Prioridad Alta' : 'Prioridad Media',
        tone: idx === 0 ? 'burgundy' : 'amber',
        axisId: topic.axisId,
        chapterId: topic.id,
        title: `${tpl.titlePrefix} ${topic.name} (${topic.axisName})`,
        metric: `${topic.average}% dominio curso · ${topic.below65Count}/${statsPool.length} bajo 65%`,
        rationale: tpl.rationale,
        impactEstimate: tpl.impactEstimate,
        students: topic.below65Students
      };
    }),
    {
      priority: 'Habilidad DEMRE',
      tone: 'plum',
      axisId: 'm1-probabilidad',
      chapterId: 'm1-prob-reglas',
      title: `Entrenar habilidad «${weakestSkill.label}»`,
      metric: `${weakestSkill.average}% promedio curso · ${weakestSkill.below60Count} estudiantes bajo 60%`,
      rationale: 'En todos los ensayos los ítems de «¿en qué paso cometió el primer error?» y «¿cuál afirmación es siempre verdadera?» presentan la mayor brecha frente a Resolver problemas.',
      impactEstimate: 'Consolidación transversal en los 4 ejes M1',
      students: statsPool
        .filter((s) => s.skillsMastery[weakestSkill.id] < 65)
        .map((s) => ({ id: s.id, fullName: s.fullName, score: s.skillsMastery[weakestSkill.id] }))
    }
  ];

  const remediationGroups = [
    {
      id: 'nivelacion',
      title: 'Grupo 1 · Nivelación Prioritaria',
      rangeLabel: '500 – 679 pts',
      tone: 'burgundy',
      focus: 'Consolidar fundamentos de Ecuaciones, Semejanza, Cuerpos 3D y Reglas de probabilidad con acompañamiento cercano de 45 min semanales.',
      students: statsPool.filter((s) => s.latestScore < 680)
    },
    {
      id: 'consolidacion',
      title: 'Grupo 2 · Consolidación Intermedia',
      rangeLabel: '680 – 799 pts',
      tone: 'amber',
      focus: 'Elevar precisión en Función cuadrática, Diagrama de cajón y Argumentación paso a paso para consolidarse sobre los 800 pts.',
      students: statsPool.filter((s) => s.latestScore >= 680 && s.latestScore < 800)
    },
    {
      id: 'excelencia',
      title: 'Grupo 3 · Excelencia PAES',
      rangeLabel: '800 – 1000 pts',
      tone: 'emerald',
      focus: 'Ítems de Corte Puntaje Nacional, velocidad de verificación y proyección anticipada a Matemática M2.',
      students: statsPool.filter((s) => s.latestScore >= 800)
    }
  ];

  const weeklyPlan = [
    {
      week: 'Semana 1',
      focus: 'Semejanza, Tales y escalas (k → k²)',
      axis: 'Geometría',
      chapterId: 'm1-geo-semejanza',
      activity: 'Clase demostrativa con Guía N.º 06 + 8 ítems cronometrados en sala.'
    },
    {
      week: 'Semana 2',
      focus: 'Función lineal y cuadrática (vértice y raíces)',
      axis: 'Álgebra y Funciones',
      chapterId: 'm1-alg-func-cuadratica',
      activity: 'Análisis de gráficos reales y taller de modelación por grupos.'
    },
    {
      week: 'Semana 3',
      focus: 'Área/volumen de cuerpos 3D y probabilidad compuesta',
      axis: 'Geometría · Probabilidad',
      chapterId: 'm1-geo-vol-cuerpos',
      activity: 'Práctica con redes geométricas + árboles con/sin reposición.'
    },
    {
      week: 'Semana 4',
      focus: 'Habilidad «Argumentar» y Mini-Ensayo de cierre',
      axis: 'Transversal M1',
      chapterId: 'm1-prob-integrados',
      activity: 'Revisión de ítems Paso 1–4 + control oficial de 30 preguntas y reporte UTP.'
    }
  ];

  return {
    meta: TEACHER_COHORT_META,
    students,
    totalStudents,
    liveAccountsCount,
    avgScore,
    initialAvgScore,
    avgDelta,
    medianScore,
    minScore: Number.isFinite(minScore) ? minScore : 500,
    maxScore: Number.isFinite(maxScore) ? maxScore : 1000,
    above700Count,
    nationalScoreCount,
    totalExercises,
    avgWeeklyHours,
    avgChaptersStudied,
    evolutionSeries,
    axisStats,
    weakestAxis,
    strongestAxis,
    topicStats,
    criticalTopics,
    strongestTopics,
    skillStats,
    weakestSkill,
    recommendations,
    remediationGroups,
    weeklyPlan
  };
}
