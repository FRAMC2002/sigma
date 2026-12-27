/**
 * Sigma PAES — Registro Editorial de Capítulos por Eje ("Materia y Guías")
 *
 * ESTÁNDAR EDITORIAL OBLIGATORIO (aplicar en Álgebra, Geometría, Probabilidad y M2):
 *   1. `symbology`: Lista "Desde cero" de símbolos usados en el capítulo (symbol, reading, meaning).
 *   2. `objectives`: Objetivos de aprendizaje claros (ubicados tras el índice, nunca en portada).
 *   3. `sections`: 6 secciones extensas con teoría, diagramas SVG, tablas booktabs y ejemplos.
 *   4. `workedExamples`: 5 ejemplos resueltos muy paso a paso.
 *   5. `demreQuestionIds`: 4 ítems reales del banco oficial del eje.
 *   6. `traps`: 4 errores frecuentes comparados (Incorrecto vs Correcto).
 *   7. `formulas`: Formulario **full completo** (6–7 grupos, ~28–34 fórmulas, criterios y
 *      equivalencias). En el capítulo integrador final del eje, activar `includeAllAxisFormulas: true`
 *      para compilar todas las fórmulas de la unidad completa.
 *   8. `quickCheck`: 3 preguntas interactivas de verificación inmediata.
 *   9. `guideTheory`: Marco teórico **inédito y escrito específicamente para la guía** (nunca
 *      recortado del libro), estilo LaTeX universitario limpio con letra grande (10.8pt), texto
 *      conciso sin relleno, diagramas vectoriales (`sideSvg`, `svg`, `svgPair`), tablas de
 *      síntesis, fórmulas recuadradas (`boxed`) y cierre `Trucos y Consideraciones Críticas DEMRE`.
 *      Extensión natural: 2 páginas (hasta 3 páginas solo si el contenido visual lo requiere).
 *      Se renderiza tanto en el PDF de la guía como en la pestaña **Guía** de la plataforma web.
 *  10. `guideExercises`: 12 ejercicios estilo oficial DEMRE PAES M1 (8 Estándar PAES M1 + 4
 *      `Corte Puntaje Nacional`) con:
 *        - Campos obligatorios: `id`, `num`, `level`, `habilidad`, `statement`, `options` (A–D),
 *          `correct`, `hint`, `answer`, `steps` extensos en formato `**Paso 1: Título.**\n...`
 *          con desarrollos completos y `demreTip` con `**Estrategia DEMRE:**` y
 *          `**Análisis de distractores:**`.
 *        - Campos visuales opcionales (mínimo 6 por guía): `figureSvg` (SVG vectorial limpio con
 *          `viewBox` explícito estilo TikZ/académico), `figureLayout` (`'side' | 'wide'`) y
 *          `figureCaption`.
 *        - Cobertura obligatoria de las 4 habilidades oficiales del Temario PAES M1 (*Resolver
 *          problemas, Modelar, Representar y Argumentar*), incluyendo al menos 1 ítem de análisis
 *          paso a paso ("¿En qué paso cometió el primer error?", Paso 1–4) y al menos 1 ítem de
 *          justificación/argumento válido.
 *      (Exportación de Guías PDF estilo LaTeX universitario blanco y negro con Marco Teórico y
 *      Solucionario paso a paso separado).
 */

import ENTEROS_CHAPTER from './m1-num-enteros.js';
import RACIONALES_CHAPTER from './m1-num-racionales.js';
import PORCENTAJE_CHAPTER from './m1-num-porcentaje.js';
import POTENCIAS_CHAPTER from './m1-num-potencias.js';
import RAICES_CHAPTER from './m1-num-raices.js';
import INTEGRADOS_CHAPTER from './m1-num-integrados.js';
import OPERATORIA_CHAPTER from './m1-alg-operatoria.js';
import PRODUCTOS_FACT_CHAPTER from './m1-alg-productos-fact.js';
import PROPORCIONALIDAD_CHAPTER from './m1-alg-proporcionalidad.js';
import ECUACIONES_CHAPTER from './m1-alg-ecuaciones.js';
import INECUACIONES_CHAPTER from './m1-alg-inecuaciones.js';
import SISTEMAS_CHAPTER from './m1-alg-sistemas.js';
import FUNC_LINEAL_CHAPTER from './m1-alg-func-lineal.js';
import EC_CUADRATICA_CHAPTER from './m1-alg-ec-cuadratica.js';
import FUNC_CUADRATICA_CHAPTER from './m1-alg-func-cuadratica.js';
import ALG_INTEGRADOS_CHAPTER from './m1-alg-integrados.js';
import PITAGORAS_CHAPTER from './m1-geo-pitagoras.js';
import AREAS_CHAPTER from './m1-geo-areas.js';
import AREA_CUERPOS_CHAPTER from './m1-geo-area-cuerpos.js';
import VOL_CUERPOS_CHAPTER from './m1-geo-vol-cuerpos.js';
import ISOMETRIAS_CHAPTER from './m1-geo-isometrias.js';
import SEMEJANZA_CHAPTER from './m1-geo-semejanza.js';
import GEO_INTEGRADOS_CHAPTER from './m1-geo-integrados.js';
import TABLAS_CHAPTER from './m1-prob-tablas.js';
import PROMEDIO_CHAPTER from './m1-prob-promedio.js';
import CUARTILES_CHAPTER from './m1-prob-cuartiles.js';
import CAJON_CHAPTER from './m1-prob-cajon.js';
import REGLAS_PROB_CHAPTER from './m1-prob-reglas.js';
import PROB_INTEGRADOS_CHAPTER from './m1-prob-integrados.js';

export const BOOK_METADATA_BY_AXIS = {
  'm1-numeros': {
    volumeCode: 'TOMO I',
    bookTitle: 'Libro de Números',
    bookSubtitle: 'Guía editorial completa desde cero: simbología, teoría profunda, problemas oficiales DEMRE, formularios y guías de práctica · Matemática M1',
    edition: 'Edición Sigma PAES · Admisión 2027',
    plannedChapters: 6
  },
  'm1-algebra': {
    volumeCode: 'TOMO II',
    bookTitle: 'Libro de Álgebra y Funciones',
    bookSubtitle: 'Guía editorial completa desde cero: simbología, teoría profunda, problemas oficiales DEMRE, formularios y guías de práctica · Matemática M1',
    edition: 'Edición Sigma PAES · Admisión 2027',
    plannedChapters: 10
  },
  'm1-geometria': {
    volumeCode: 'TOMO III',
    bookTitle: 'Libro de Geometría',
    bookSubtitle: 'Guía editorial completa desde cero: simbología, teoría profunda, problemas oficiales DEMRE, formularios y guías de práctica · Matemática M1',
    edition: 'Edición Sigma PAES · Admisión 2027',
    plannedChapters: 7
  },
  'm1-probabilidad': {
    volumeCode: 'TOMO IV',
    bookTitle: 'Libro de Probabilidad y Estadística',
    bookSubtitle: 'Guía editorial completa desde cero: simbología, teoría profunda, problemas oficiales DEMRE, formularios y guías de práctica · Matemática M1',
    edition: 'Edición Sigma PAES · Admisión 2027',
    plannedChapters: 6
  }
};

export const MATERIA_BY_AXIS = {
  'm1-numeros': [
    ENTEROS_CHAPTER,
    RACIONALES_CHAPTER,
    PORCENTAJE_CHAPTER,
    POTENCIAS_CHAPTER,
    RAICES_CHAPTER,
    INTEGRADOS_CHAPTER
  ],
  'm1-algebra': [
    OPERATORIA_CHAPTER,
    PRODUCTOS_FACT_CHAPTER,
    PROPORCIONALIDAD_CHAPTER,
    ECUACIONES_CHAPTER,
    INECUACIONES_CHAPTER,
    SISTEMAS_CHAPTER,
    FUNC_LINEAL_CHAPTER,
    EC_CUADRATICA_CHAPTER,
    FUNC_CUADRATICA_CHAPTER,
    ALG_INTEGRADOS_CHAPTER
  ],
  'm1-geometria': [
    PITAGORAS_CHAPTER,
    AREAS_CHAPTER,
    AREA_CUERPOS_CHAPTER,
    VOL_CUERPOS_CHAPTER,
    ISOMETRIAS_CHAPTER,
    SEMEJANZA_CHAPTER,
    GEO_INTEGRADOS_CHAPTER
  ],
  'm1-probabilidad': [
    TABLAS_CHAPTER,
    PROMEDIO_CHAPTER,
    CUARTILES_CHAPTER,
    CAJON_CHAPTER,
    REGLAS_PROB_CHAPTER,
    PROB_INTEGRADOS_CHAPTER
  ]
};

export function getAxisChapters(axisId) {
  return MATERIA_BY_AXIS[axisId] || [];
}

export function getChapterById(chapterId) {
  if (!chapterId) return null;
  for (const list of Object.values(MATERIA_BY_AXIS)) {
    const found = list.find((ch) => ch.id === chapterId);
    if (found) return found;
  }
  return null;
}

export function getBookMetadata(axisId) {
  return (
    BOOK_METADATA_BY_AXIS[axisId] || {
      volumeCode: 'LIBRO',
      bookTitle: 'Libro Sigma PAES',
      bookSubtitle: 'Compendio editorial de preparación PAES.',
      edition: 'Edición Sigma PAES · Admisión 2027',
      plannedChapters: 6
    }
  );
}

/**
 * Compila las fórmulas de un capítulo. Si el capítulo integrador tiene
 * `includeAllAxisFormulas: true`, incluye todas las fórmulas de los capítulos
 * previos del eje más los grupos propios de integración.
 */
export function getChapterFormulaGroups(chapter, axisId) {
  if (!chapter) return [];
  if (!chapter.includeAllAxisFormulas) return chapter.formulas || [];
  const targetAxis = axisId || chapter.axisId;
  const chapters = getAxisChapters(targetAxis);
  const combined = [];
  for (const ch of chapters) {
    if (ch.id === chapter.id) continue;
    for (const g of ch.formulas || []) {
      combined.push({
        ...g,
        groupTitle: `Cap. ${ch.chapterNum} · ${ch.title} — ${g.groupTitle}`
      });
    }
  }
  for (const g of chapter.formulas || []) {
    combined.push({
      ...g,
      groupTitle: `Integración M1 — ${g.groupTitle}`
    });
  }
  return combined;
}

/**
 * Compila y deduplica la simbología de todos los capítulos de un eje
 * para mostrarla al inicio del Libro completo ("Desde cero").
 */
export function getAxisSymbology(axisId) {
  const chapters = getAxisChapters(axisId);
  const seen = new Set();
  const out = [];
  for (const ch of chapters) {
    for (const item of ch.symbology || []) {
      const key = String(item.symbol || '').trim();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push({ ...item, chapterNum: ch.chapterNum, chapterTitle: ch.title });
    }
  }
  return out;
}
