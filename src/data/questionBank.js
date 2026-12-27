/**
 * Sigma PAES — Cargador Modular del Banco de Preguntas
 * Carga los bancos JSON por eje con caché en memoria.
 */

const cache = new Map();

const BANK_FILES = {
  'm1-numeros': './src/data/questions/m1-numeros.json',
  'm1-algebra': './src/data/questions/m1-algebra.json',
  'm1-geometria': './src/data/questions/m1-geometria.json',
  'm1-probabilidad': './src/data/questions/m1-probabilidad.json'
};

export async function loadAxisBank(axisId) {
  if (cache.has(axisId)) {
    return cache.get(axisId);
  }
  const url = BANK_FILES[axisId];
  if (!url) {
    cache.set(axisId, []);
    return [];
  }
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : [];
    cache.set(axisId, list);
    return list;
  } catch (err) {
    console.warn(`No se pudo cargar banco ${axisId}:`, err);
    return [];
  }
}

export function getCachedAxisBank(axisId) {
  return cache.get(axisId) || [];
}

export function getTopicQuestions(axisQuestions, topicId) {
  if (!topicId || topicId === 'all') return axisQuestions;
  return axisQuestions.filter((q) => q.topicId === topicId);
}

export function getLoadedM1TotalCount() {
  let total = 0;
  for (const axisId of Object.keys(BANK_FILES)) {
    if (axisId.startsWith('m1-')) {
      total += (cache.get(axisId) || []).length;
    }
  }
  return total;
}

export function getAllLoadedM1Questions() {
  const all = [];
  for (const axisId of Object.keys(BANK_FILES)) {
    if (axisId.startsWith('m1-')) {
      all.push(...(cache.get(axisId) || []));
    }
  }
  return all;
}
