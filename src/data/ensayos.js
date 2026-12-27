import { getAllLoadedM1Questions } from './questionBank.js';

export const AXIS_ORDER_M1 = [
  'Números',
  'Álgebra y Funciones',
  'Geometría',
  'Probabilidad y Estadística',
];

export const OFFICIAL_ENSAYOS_M1 = [
  {
    id: 'invierno-2026',
    title: 'PAES de Invierno · Admisión 2026',
    subtitle: 'Forma oficial completa · Matemática M1',
    sourceTag: 'DEMRE Oficial',
    year: '2026',
    prefix: 'M1-2026-',
    totalQuestions: 65,
    durationSeconds: 8400, // 2 horas 20 minutos
    durationLabel: '2 h 20 min',
    description:
      'Instrumento oficial completo con 65 preguntas distribuidas en los cuatro ejes temáticos del temario M1 y solucionario paso a paso.',
  },
  {
    id: 'regular-2026',
    title: 'PAES Regular · Admisión 2026',
    subtitle: 'Selección oficial DEMRE · Forma 113 · Matemática M1',
    sourceTag: 'DEMRE Oficial',
    year: '2026',
    prefix: 'M1-REG26-',
    totalQuestions: 45,
    durationSeconds: 5820, // 1 h 37 min (tiempo proporcional DEMRE para 45 preguntas)
    durationLabel: '1 h 37 min',
    description:
      'Selección oficial de 45 preguntas de la PAES Regular Admisión 2026 (Forma 113), distribuidas en los cuatro ejes temáticos con tiempo proporcional DEMRE y solucionario paso a paso.',
  },
  {
    id: 'invierno-2027',
    title: 'PAES de Invierno · Admisión 2027',
    subtitle: 'Forma oficial completa · Matemática M1',
    sourceTag: 'DEMRE Oficial',
    year: '2027',
    prefix: 'M1-2027-',
    totalQuestions: 65,
    durationSeconds: 8400, // 2 horas 20 minutos
    durationLabel: '2 h 20 min',
    description:
      'Prueba oficial completa de la PAES de Invierno Admisión 2027 con 65 preguntas distribuidas en los cuatro ejes temáticos del temario M1 y solucionario paso a paso.',
  },
  {
    id: 'santo-tomas-2026',
    title: 'Ensayo Santo Tomás · 2026',
    subtitle: 'Forma 1328 · Universidad Santo Tomás · Matemática M1',
    sourceTag: 'Ensayo Nacional',
    year: '2026',
    prefix: 'M1-ST-',
    totalQuestions: 65,
    durationSeconds: 8400, // 2 horas 20 minutos
    durationLabel: '2 h 20 min',
    description:
      'Ensayo nacional completo (Forma 1328, Universidad Santo Tomás / Puntaje Nacional) con 65 preguntas distribuidas en los cuatro ejes M1 y solucionario paso a paso.',
  },
  {
    id: 'uss-2026',
    title: 'Ensayo USS · 2026',
    subtitle: 'Forma 1216 · Universidad San Sebastián · Matemática M1',
    sourceTag: 'Ensayo Nacional',
    year: '2026',
    prefix: 'M1-USS26-',
    totalQuestions: 65,
    durationSeconds: 8400, // 2 horas 20 minutos
    durationLabel: '2 h 20 min',
    description:
      'Ensayo nacional PAES N°2 (Forma 1216, Universidad San Sebastián / Puntaje Nacional) con 65 preguntas distribuidas en los cuatro ejes M1 y solucionario paso a paso.',
  },
];

export function getEnsayoDefinition(ensayoId) {
  return OFFICIAL_ENSAYOS_M1.find((item) => item.id === ensayoId) || null;
}

export function getEnsayoQuestions(ensayoId) {
  const def = getEnsayoDefinition(ensayoId);
  if (!def) return [];
  const all = getAllLoadedM1Questions();
  return all
    .filter((q) => typeof q.id === 'string' && q.id.startsWith(def.prefix))
    .sort((a, b) => (Number(a.numero) || 0) - (Number(b.numero) || 0));
}

export function getEnsayoAxisBreakdown(questions = [], userAnswers = null) {
  const map = new Map();
  for (const axisName of AXIS_ORDER_M1) {
    map.set(axisName, { axisName, total: 0, correct: 0, answered: 0 });
  }

  for (const q of questions) {
    const axisName = AXIS_ORDER_M1.includes(q.eje) ? q.eje : 'Números';
    const entry = map.get(axisName);
    entry.total += 1;
    if (userAnswers && q.id in userAnswers) {
      entry.answered += 1;
      if (userAnswers[q.id] === q.correcta) {
        entry.correct += 1;
      }
    }
  }

  return Array.from(map.values());
}
