/**
 * Sigma PAES — Almacenamiento de Progreso y Selección Inteligente Sin Repetición
 * - Guarda preguntas ya realizadas por eje y por tema.
 * - Mezcla aleatoriamente priorizando siempre preguntas NO vistas hasta completar el banco.
 * - Actualiza las métricas del inicio y el % de logro de cada eje.
 */

import { loadAuthSession } from './sessionStore.js';

const STORAGE_KEY = 'sigma_paes_progress_v1';
const REGISTRY_KEY = 'sigma_paes_students_registry_v1';

function getActiveStorageKey() {
  const auth = loadAuthSession();
  if (!auth || !auth.studentId || auth.studentId === 'guest-invitado') {
    return STORAGE_KEY;
  }
  return `${STORAGE_KEY}:${auth.studentId}`;
}

function defaultData() {
  return {
    seenByScope: {},      // { "axis:m1-numeros": ["M1-2026-01", ...], "topic:m1-num-enteros": [...] }
    answeredItems: {},    // { "M1-2026-01": { axisId, topicId, correct, attempts, lastAt } }
    totalAnswered: 0,     // Total acumulado de respuestas enviadas
    lastPractice: null,   // { score, title, date }
    history: [],          // Últimas 30 prácticas / ensayos rehidratables
    studiedChapters: {}   // { "m1-num-enteros": true }
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(getActiveStorageKey());
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    return {
      ...defaultData(),
      ...parsed,
      seenByScope: parsed.seenByScope || {},
      answeredItems: parsed.answeredItems || {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
      studiedChapters: parsed.studiedChapters && typeof parsed.studiedChapters === 'object' ? parsed.studiedChapters : {}
    };
  } catch (_err) {
    return defaultData();
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(getActiveStorageKey(), JSON.stringify(data));
  } catch (_err) {}
}

// --- REGISTRO MULTI-ESTUDIANTE PARA PANEL DOCENTE ---
export function loadRegisteredStudents() {
  try {
    const raw = localStorage.getItem(REGISTRY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => s && s.studentId) : [];
  } catch (_err) {
    return [];
  }
}

function saveRegisteredStudents(list) {
  try {
    localStorage.setItem(REGISTRY_KEY, JSON.stringify(list));
  } catch (_err) {}
}

function formatSessionDateLabel(dateObj = new Date()) {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${days[dateObj.getDay()]} ${String(dateObj.getDate()).padStart(2, '0')} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

export function registerOrTouchStudent(identity) {
  if (!identity || !identity.studentId) return null;
  const list = loadRegisteredStudents();
  const idx = list.findIndex((s) => s.studentId === identity.studentId);
  const now = Date.now();
  const todayLabel = formatSessionDateLabel(new Date());

  if (idx >= 0) {
    const current = list[idx];
    list[idx] = {
      ...current,
      studentName: identity.studentName || current.studentName,
      email: identity.email || current.email,
      authProvider: identity.authProvider || current.authProvider || 'guest',
      initial: identity.initial || current.initial || 'E',
      avatarColor: identity.avatarColor || current.avatarColor || '#1A73E8',
      lastActiveAt: now,
      lastActive: current.lastActive || todayLabel
    };
    saveRegisteredStudents(list);
    return list[idx];
  }

  const record = {
    studentId: identity.studentId,
    studentName: identity.studentName || 'Estudiante',
    email: identity.email || 'estudiante@sigma-paes.cl',
    authProvider: identity.authProvider || 'guest',
    initial: identity.initial || (String(identity.studentName || 'E').charAt(0).toUpperCase()),
    avatarColor: identity.avatarColor || '#1A73E8',
    course: 'IV° Medio A',
    registeredAt: now,
    lastActiveAt: now,
    lastActive: todayLabel,
    totalAnswered: 0,
    answeredItems: {},
    studiedChapters: {},
    attempts: []
  };
  list.push(record);
  saveRegisteredStudents(list);
  return record;
}

export function syncAttemptToStudentRegistry(identity, attemptRecord, progressSnapshot) {
  const auth = identity || loadAuthSession();
  if (!auth || !auth.studentId) return null;
  const list = loadRegisteredStudents();
  let idx = list.findIndex((s) => s.studentId === auth.studentId);
  if (idx < 0) {
    registerOrTouchStudent(auth);
    return syncAttemptToStudentRegistry(auth, attemptRecord, progressSnapshot);
  }

  const current = list[idx];
  const prevAttempts = Array.isArray(current.attempts) ? current.attempts : [];
  const nextAttempts = attemptRecord
    ? [attemptRecord, ...prevAttempts.filter((a) => a && a.id !== attemptRecord.id)].slice(0, 40)
    : prevAttempts;

  const snap = progressSnapshot || loadProgress();
  list[idx] = {
    ...current,
    studentName: auth.studentName || current.studentName,
    email: auth.email || current.email,
    authProvider: auth.authProvider || current.authProvider || 'guest',
    initial: auth.initial || current.initial || 'E',
    avatarColor: auth.avatarColor || current.avatarColor || '#1A73E8',
    lastActiveAt: Date.now(),
    lastActive: (attemptRecord && attemptRecord.date) || formatSessionDateLabel(new Date()),
    totalAnswered: snap.totalAnswered || 0,
    answeredItems: snap.answeredItems || {},
    studiedChapters: snap.studiedChapters || {},
    attempts: nextAttempts
  };
  saveRegisteredStudents(list);
  return list[idx];
}

function syncStudiedToRegistry(progressSnapshot) {
  const auth = loadAuthSession();
  if (!auth || !auth.studentId) return;
  const list = loadRegisteredStudents();
  const idx = list.findIndex((s) => s.studentId === auth.studentId);
  if (idx < 0) return;
  list[idx] = {
    ...list[idx],
    studiedChapters: progressSnapshot.studiedChapters || {},
    lastActiveAt: Date.now()
  };
  saveRegisteredStudents(list);
}

export function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Devuelve cuántas preguntas nuevas (no realizadas en el ciclo actual) quedan en un scope.
 */
export function getScopeUnseenInfo(pool, scopeKey) {
  const progress = loadProgress();
  const seenSet = new Set(progress.seenByScope[scopeKey] || []);
  const unseen = pool.filter((q) => !seenSet.has(q.id));
  return {
    total: pool.length,
    unseenCount: unseen.length,
    seenCount: pool.length - unseen.length
  };
}

/**
 * Selecciona `count` preguntas aleatorias SIN repetir las ya realizadas en `scopeKey`
 * hasta que se agoten todas las disponibles en ese eje o tema.
 */
export function pickSmartQuestions(pool, count, scopeKey) {
  if (!pool || pool.length === 0) return { items: [], cycleReset: false };
  const target = Math.max(1, Math.min(count, pool.length));
  const progress = loadProgress();
  const seenSet = new Set(progress.seenByScope[scopeKey] || []);

  const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
  const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id)));

  if (unseen.length >= target) {
    return {
      items: unseen.slice(0, target),
      cycleReset: false
    };
  }

  // Si quedan menos sin ver que las solicitadas: primero todas las nuevas, y luego se reinicia ciclo con el resto
  const picked = [...unseen];
  const needed = target - picked.length;
  picked.push(...seen.slice(0, needed));

  return {
    items: shuffleArray(picked),
    cycleReset: true
  };
}

/**
 * Selecciona `count` preguntas de múltiples ejes combinados sin repetir las ya vistas
 * en `scopeKey`. Con `balanced: true` reparte equitativamente entre los ejes elegidos
 * (asignando sobrantes a los ejes con mayor banco disponible) y mezcla el orden final.
 */
export function pickMixedSmartQuestions(
  axisBanksMap,
  selectedAxisIds = [],
  count = 10,
  scopeKey = 'mixed',
  { balanced = true } = {}
) {
  const validIds = selectedAxisIds.filter((id) => Array.isArray(axisBanksMap[id]) && axisBanksMap[id].length > 0);
  if (!validIds.length) return { items: [], cycleReset: false };

  const combinedPool = validIds.flatMap((id) => axisBanksMap[id]);
  const target = Math.max(1, Math.min(count, combinedPool.length));

  if (!balanced || validIds.length === 1) {
    return pickSmartQuestions(combinedPool, target, scopeKey);
  }

  const progress = loadProgress();
  const seenSet = new Set(progress.seenByScope[scopeKey] || []);

  // Calcular cuota equilibrada respetando la capacidad real de cada eje
  const capacities = new Map(validIds.map((id) => [id, axisBanksMap[id].length]));
  const quotas = new Map(validIds.map((id) => [id, 0]));
  let remaining = target;

  while (remaining > 0) {
    const eligible = validIds.filter((id) => quotas.get(id) < capacities.get(id));
    if (!eligible.length) break;
    // Priorizar los que tienen menor cuota asignada y, a empate, mayor banco disponible
    eligible.sort((a, b) => {
      const diff = quotas.get(a) - quotas.get(b);
      if (diff !== 0) return diff;
      return capacities.get(b) - capacities.get(a);
    });
    const pickId = eligible[0];
    quotas.set(pickId, quotas.get(pickId) + 1);
    remaining -= 1;
  }

  const picked = [];
  let anyCycleReset = false;

  for (const id of validIds) {
    const need = quotas.get(id) || 0;
    if (need <= 0) continue;
    const pool = axisBanksMap[id];
    const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
    const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id)));

    if (unseen.length >= need) {
      picked.push(...unseen.slice(0, need));
    } else {
      anyCycleReset = true;
      picked.push(...unseen, ...seen.slice(0, need - unseen.length));
    }
  }

  return {
    items: shuffleArray(picked),
    cycleReset: anyCycleReset
  };
}

/**
 * Escala oficial PAES (100 a 1000 puntos, sin descuento por error).
 */
export function calculatePaesScore(correctCount, totalCount) {
  if (!totalCount) {
    return { score: 100, percentage: 0, nivel: 'Sin respuestas' };
  }
  const ratio = correctCount / totalCount;
  const score = Math.max(100, Math.min(1000, 100 + Math.round(ratio * 900)));
  const percentage = Math.round(ratio * 100);

  let nivel = 'En refuerzo inicial';
  if (ratio >= 0.9) nivel = 'Sobresaliente';
  else if (ratio >= 0.75) nivel = 'Destacado';
  else if (ratio >= 0.5) nivel = 'Intermedio competitivo';

  return { score, percentage, nivel };
}

/**
 * Registra una práctica finalizada: marca preguntas vistas (sin repetición),
 * actualiza ejercicios resueltos, progreso del eje y último puntaje.
 */
export function recordPracticeSession({
  scopeKey,
  axisId,
  poolIds,
  questions,
  userAnswers,
  scoreData,
  title,
  elapsedSeconds,
  isEnsayo = false,
  ensayoId = null
}) {
  const progress = loadProgress();
  const prevSeen = new Set(progress.seenByScope[scopeKey] || []);

  let answeredNow = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let omittedCount = 0;

  for (const q of questions) {
    const ans = userAnswers[q.id];
    const isCorrect = ans === q.correcta;

    // Registrar como vista en el scope actual (y también en su tema propio y eje propio)
    prevSeen.add(q.id);

    if (ans) {
      answeredNow++;
      if (isCorrect) correctCount++;
      else wrongCount++;
    } else {
      omittedCount++;
    }

    const prevItem = progress.answeredItems[q.id];
    progress.answeredItems[q.id] = {
      axisId: q.ejeId || axisId,
      topicId: q.topicId,
      correct: prevItem ? (prevItem.correct || isCorrect) : isCorrect,
      lastCorrect: isCorrect,
      attempts: (prevItem ? prevItem.attempts : 0) + (ans ? 1 : 0),
      lastAt: Date.now()
    };
  }

  // Si el alumno ya completó TODAS las preguntas del scope, reiniciamos el ciclo del scope
  const allPoolSeen = poolIds.length > 0 && poolIds.every((id) => prevSeen.has(id));
  progress.seenByScope[scopeKey] = allPoolSeen ? [] : Array.from(prevSeen);

  const nowDate = new Date();
  const dateLabel = formatSessionDateLabel(nowDate);
  const isoDate = nowDate.toISOString().slice(0, 10);

  progress.totalAnswered = (progress.totalAnswered || 0) + answeredNow;
  progress.lastPractice = {
    score: scoreData.score,
    percentage: scoreData.percentage,
    title,
    date: dateLabel
  };

  const attemptRecord = {
    id: `pr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    axisId,
    scopeKey,
    title,
    isEnsayo: Boolean(isEnsayo || String(scopeKey || '').startsWith('ensayo:')),
    ensayoId: ensayoId || (String(scopeKey || '').startsWith('ensayo:') ? String(scopeKey).slice(7) : null),
    score: scoreData.score,
    percentage: scoreData.percentage,
    nivel: scoreData.nivel || '',
    correct: correctCount,
    wrong: wrongCount,
    omitted: omittedCount,
    total: questions.length,
    elapsedSeconds: Math.max(0, Math.round(elapsedSeconds || 0)),
    date: dateLabel,
    isoDate,
    questionIds: questions.map((q) => q.id).filter(Boolean),
    userAnswers: { ...(userAnswers || {}) },
    scoreData: { ...scoreData }
  };

  progress.history.unshift(attemptRecord);
  progress.history = progress.history.slice(0, 30);

  saveProgress(progress);

  const auth = loadAuthSession();
  if (auth) {
    syncAttemptToStudentRegistry(auth, attemptRecord, progress);
  }

  return { progress, cycleCompleted: allPoolSeen, attemptRecord };
}

export function getAttemptById(attemptId) {
  if (!attemptId) return null;
  const progress = loadProgress();
  return (progress.history || []).find((h) => h && h.id === attemptId) || null;
}

/**
 * Calcula % de avance de un eje en base a preguntas únicas completadas en ese eje.
 */
export function getAxisProgressPercent(axisId, axisPoolSize) {
  if (!axisPoolSize) return 0;
  const progress = loadProgress();
  const completedInAxis = Object.values(progress.answeredItems).filter(
    (item) => item.axisId === axisId && item.attempts > 0
  ).length;
  return Math.min(100, Math.round((completedInAxis / axisPoolSize) * 100));
}

export function getHomeMetrics(m1TotalPoolSize) {
  const progress = loadProgress();
  const uniqueAnswered = Object.values(progress.answeredItems).filter((i) => i.attempts > 0).length;
  const m1Pct = m1TotalPoolSize > 0
    ? Math.min(100, Math.round((uniqueAnswered / m1TotalPoolSize) * 100))
    : 0;

  return {
    progressM1: m1Pct,
    lastScore: progress.lastPractice ? `${progress.lastPractice.score} pts` : '—',
    totalSolved: progress.totalAnswered || 0
  };
}

export function getEnsayoHistoryStats(scopeKey) {
  const progress = loadProgress();
  const entries = (progress.history || []).filter((item) => item && item.scopeKey === scopeKey);
  if (!entries.length) return { attempts: 0, bestScore: 0 };
  const bestScore = entries.reduce((best, item) => Math.max(best, Number(item.score) || 0), 0);
  return { attempts: entries.length, bestScore };
}

export function getAxisDetailedStats(axisId, axisPoolSize) {
  const progress = loadProgress();
  const items = Object.values(progress.answeredItems).filter(
    (item) => item && item.axisId === axisId && item.attempts > 0
  );
  const completed = items.length;
  const correct = items.filter((item) => Boolean(item.correct)).length;
  const total = Number(axisPoolSize) || 0;
  const coveragePct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
  const accuracyPct = completed > 0 ? Math.round((correct / completed) * 100) : 0;

  return { completed, correct, accuracyPct, coveragePct, total };
}

export function getFullProgressSummary(axesWithSizes = []) {
  const progress = loadProgress();
  const answeredList = Object.values(progress.answeredItems).filter((i) => i && i.attempts > 0);
  const uniqueSolved = answeredList.length;
  const totalCorrect = answeredList.filter((i) => Boolean(i.correct)).length;
  const totalPool = axesWithSizes.reduce((sum, entry) => sum + (Number(entry.size) || 0), 0);
  const coveragePct = totalPool > 0 ? Math.min(100, Math.round((uniqueSolved / totalPool) * 100)) : 0;
  const accuracyPct = uniqueSolved > 0 ? Math.round((totalCorrect / uniqueSolved) * 100) : 0;
  const history = Array.isArray(progress.history) ? progress.history : [];
  const bestScore = history.reduce((best, h) => Math.max(best, Number(h && h.score) || 0), 0);

  const axisStats = axesWithSizes.map((entry) => ({
    axis: entry.axis,
    ...getAxisDetailedStats(entry.axis.id, entry.size)
  }));

  return {
    totalSolved: progress.totalAnswered || 0,
    uniqueSolved,
    totalPool,
    coveragePct,
    accuracyPct,
    bestScore: bestScore > 0 ? bestScore : null,
    lastPractice: progress.lastPractice || null,
    history,
    axisStats
  };
}

export function resetProgress() {
  try {
    localStorage.removeItem(getActiveStorageKey());
  } catch (_err) {}
}

export function isChapterStudied(chapterId) {
  if (!chapterId) return false;
  const progress = loadProgress();
  return Boolean(progress.studiedChapters && progress.studiedChapters[chapterId]);
}

export function toggleChapterStudied(chapterId) {
  if (!chapterId) return false;
  const progress = loadProgress();
  const next = !Boolean(progress.studiedChapters[chapterId]);
  progress.studiedChapters[chapterId] = next;
  if (!next) delete progress.studiedChapters[chapterId];
  saveProgress(progress);
  syncStudiedToRegistry(progress);
  return next;
}

export function getStudiedCountForAxis(topicIds = []) {
  if (!Array.isArray(topicIds) || !topicIds.length) return 0;
  const progress = loadProgress();
  const studied = progress.studiedChapters || {};
  return topicIds.reduce((count, id) => count + (studied[id] ? 1 : 0), 0);
}

/**
 * Fusiona los datos descargados desde Supabase ({ profile, attempts })
 * con el progreso local del estudiante y sincroniza el registro local.
 */
export function mergeCloudProgressIntoLocal(cloudData, identity) {
  const local = loadProgress();
  if (!cloudData || typeof cloudData !== 'object') return local;

  const cloudProfile = cloudData.profile && typeof cloudData.profile === 'object'
    ? cloudData.profile
    : null;
  const cloudAttempts = Array.isArray(cloudData.attempts) ? cloudData.attempts : [];

  const mergedStudied = {
    ...(local.studiedChapters || {}),
    ...((cloudProfile && cloudProfile.studied_chapters && typeof cloudProfile.studied_chapters === 'object')
      ? cloudProfile.studied_chapters
      : {})
  };

  const mergedAnswered = { ...(local.answeredItems || {}) };
  if (cloudProfile && cloudProfile.answered_items && typeof cloudProfile.answered_items === 'object') {
    for (const [qid, rawItem] of Object.entries(cloudProfile.answered_items)) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const prev = mergedAnswered[qid];
      if (!prev) {
        mergedAnswered[qid] = { ...rawItem };
      } else {
        const prevAt = Number(prev.lastAt) || 0;
        const nextAt = Number(rawItem.lastAt) || 0;
        const base = nextAt >= prevAt ? { ...prev, ...rawItem } : { ...rawItem, ...prev };
        mergedAnswered[qid] = {
          ...base,
          correct: Boolean(prev.correct || rawItem.correct),
          attempts: Math.max(Number(prev.attempts) || 0, Number(rawItem.attempts) || 0),
          lastAt: Math.max(prevAt, nextAt)
        };
      }
    }
  }

  const mergedSeen = { ...(local.seenByScope || {}) };
  if (cloudProfile && cloudProfile.seen_by_scope && typeof cloudProfile.seen_by_scope === 'object') {
    for (const [scopeKey, arr] of Object.entries(cloudProfile.seen_by_scope)) {
      if (!Array.isArray(arr)) continue;
      const localArr = Array.isArray(mergedSeen[scopeKey]) ? mergedSeen[scopeKey] : [];
      mergedSeen[scopeKey] = Array.from(new Set([...localArr, ...arr].filter(Boolean)));
    }
  }

  const attemptsMap = new Map();
  const orderIndex = new Map();
  let seq = 0;

  for (const att of Array.isArray(local.history) ? local.history : []) {
    if (!att || !att.id) continue;
    attemptsMap.set(att.id, att);
    if (!orderIndex.has(att.id)) orderIndex.set(att.id, seq++);
  }

  for (const att of cloudAttempts) {
    if (!att || !att.id) continue;
    const prev = attemptsMap.get(att.id);
    if (!prev) {
      attemptsMap.set(att.id, att);
      if (!orderIndex.has(att.id)) orderIndex.set(att.id, seq++);
    } else {
      const prevHasQs = Array.isArray(prev.questionIds) && prev.questionIds.length > 0;
      const nextHasQs = Array.isArray(att.questionIds) && att.questionIds.length > 0;
      if (!prevHasQs && nextHasQs) {
        attemptsMap.set(att.id, { ...prev, ...att });
      }
    }
  }

  const mergedHistory = Array.from(attemptsMap.values())
    .sort((a, b) => {
      const dateCmp = String(b.isoDate || '').localeCompare(String(a.isoDate || ''));
      if (dateCmp !== 0) return dateCmp;
      return (orderIndex.get(a.id) ?? 0) - (orderIndex.get(b.id) ?? 0);
    })
    .slice(0, 30);

  const cloudTotal = cloudProfile ? Number(cloudProfile.total_answered) || 0 : 0;
  const totalAnswered = Math.max(Number(local.totalAnswered) || 0, cloudTotal);

  let lastPractice = local.lastPractice || null;
  if (!lastPractice && cloudProfile && cloudProfile.last_practice && typeof cloudProfile.last_practice === 'object') {
    lastPractice = { ...cloudProfile.last_practice };
  }
  if (!lastPractice && mergedHistory[0]) {
    lastPractice = {
      score: mergedHistory[0].score,
      percentage: mergedHistory[0].percentage,
      title: mergedHistory[0].title,
      date: mergedHistory[0].date
    };
  }

  const merged = {
    ...local,
    studiedChapters: mergedStudied,
    answeredItems: mergedAnswered,
    seenByScope: mergedSeen,
    totalAnswered,
    lastPractice,
    history: mergedHistory
  };

  saveProgress(merged);
  const auth = identity || loadAuthSession();
  if (auth && auth.studentId) {
    syncAttemptToStudentRegistry(auth, merged.history[0] || null, merged);
  }
  return merged;
}
