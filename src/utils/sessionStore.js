/**
 * Sigma PAES — Persistencia de Sesión, Navegación y Prácticas en Curso
 * Guarda en localStorage:
 *   1) Sesión de estudiante autenticada (`sigma_paes_auth_v1`)
 *   2) Última vista visitada (`sigma_paes_nav_v1`)
 *   3) Práctica o ensayo activo / recién finalizado (`sigma_paes_active_session_v1`)
 */

const AUTH_KEY = 'sigma_paes_auth_v1';
const NAV_KEY = 'sigma_paes_nav_v1';
const SESSION_KEY = 'sigma_paes_active_session_v1';

function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (_err) {
    return null;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_err) {}
}

function removeKey(key) {
  try {
    localStorage.removeItem(key);
  } catch (_err) {}
}

const GOOGLE_AVATAR_COLORS = [
  '#1A73E8',
  '#0F9D58',
  '#9334E6',
  '#D93025',
  '#E37400',
  '#00897B',
  '#C2185B',
  '#3949AB',
  '#5E35B1',
  '#16382C'
];

function slugifyId(raw) {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function hashString(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function deriveStudentIdentity({
  studentId: explicitStudentId = '',
  cloudUserId = '',
  studentName = 'Estudiante',
  email = '',
  loginInput = '',
  authProvider = 'guest',
  avatarUrl = ''
} = {}) {
  const provider =
    authProvider === 'google' || authProvider === 'email' ? authProvider : 'guest';
  const cleanName = String(studentName || '').trim() || 'Invitado';
  const cleanEmail = String(email || loginInput || '').trim().toLowerCase();
  const cleanCloudId = String(cloudUserId || '').trim();

  let studentId = explicitStudentId ? String(explicitStudentId).trim() : 'guest-invitado';
  let finalEmail = cleanEmail || 'invitado@sigma-paes.cl';
  if (cleanCloudId) {
    studentId = studentId && studentId !== 'guest-invitado' ? studentId : `cloud-${cleanCloudId}`;
  } else if (!explicitStudentId) {
    if (provider === 'google') {
      studentId = `google-${slugifyId(cleanEmail || cleanName) || 'estudiante'}`;
      if (!cleanEmail) finalEmail = `${slugifyId(cleanName) || 'estudiante'}@gmail.com`;
    } else if (provider === 'email') {
      studentId = `email-${slugifyId(cleanEmail || cleanName) || 'estudiante'}`;
      if (!cleanEmail) finalEmail = `${slugifyId(cleanName) || 'estudiante'}@correo.cl`;
    } else {
      studentId = 'guest-invitado';
      finalEmail = 'invitado@sigma-paes.cl';
    }
  }

  const initial = (cleanName.charAt(0) || 'E').toUpperCase();
  const avatarColor = GOOGLE_AVATAR_COLORS[hashString(studentId) % GOOGLE_AVATAR_COLORS.length];

  return {
    studentId,
    cloudUserId: cleanCloudId,
    studentName: cleanName,
    email: finalEmail,
    loginInput: String(loginInput || finalEmail || ''),
    authProvider: provider,
    avatarUrl: String(avatarUrl || '').trim(),
    initial,
    avatarColor
  };
}

// --- 1) AUTENTICACIÓN ---
export function saveAuthSession({
  studentId,
  cloudUserId = '',
  studentName,
  email = '',
  loginInput = '',
  authProvider,
  demo = false,
  avatarUrl = '',
  initial,
  avatarColor
} = {}) {
  const resolvedProvider = authProvider || (demo ? 'guest' : 'email');
  const identity = deriveStudentIdentity({
    studentId,
    cloudUserId,
    studentName: studentName || (demo ? 'Invitado' : 'Estudiante'),
    email,
    loginInput,
    authProvider: resolvedProvider,
    avatarUrl
  });

  const payload = {
    loggedIn: true,
    studentId: studentId || identity.studentId,
    cloudUserId: identity.cloudUserId,
    studentName: identity.studentName,
    email: email ? String(email).trim().toLowerCase() : identity.email,
    loginInput: String(loginInput || identity.loginInput || ''),
    authProvider: identity.authProvider,
    demo: identity.authProvider === 'guest',
    avatarUrl: identity.avatarUrl,
    initial: initial || identity.initial,
    avatarColor: avatarColor || identity.avatarColor,
    updatedAt: Date.now()
  };

  writeJson(AUTH_KEY, payload);
  return payload;
}

export function loadAuthSession() {
  const data = readJson(AUTH_KEY);
  if (!data || data.loggedIn !== true) return null;
  const resolvedProvider =
    data.authProvider === 'google' || data.authProvider === 'email' || data.authProvider === 'guest'
      ? data.authProvider
      : data.demo
      ? 'guest'
      : 'email';
  const identity = deriveStudentIdentity({
    studentId: data.studentId || '',
    cloudUserId: data.cloudUserId || '',
    studentName: data.studentName || 'Estudiante',
    email: data.email || data.loginInput || '',
    loginInput: data.loginInput || '',
    authProvider: resolvedProvider,
    avatarUrl: data.avatarUrl || ''
  });

  return {
    loggedIn: true,
    studentId: String(data.studentId || identity.studentId),
    cloudUserId: String(data.cloudUserId || identity.cloudUserId || ''),
    studentName: identity.studentName,
    email: String(data.email || identity.email),
    loginInput: String(data.loginInput || ''),
    authProvider: identity.authProvider,
    demo: identity.authProvider === 'guest',
    avatarUrl: String(data.avatarUrl || identity.avatarUrl || ''),
    initial: String(data.initial || identity.initial),
    avatarColor: String(data.avatarColor || identity.avatarColor),
    updatedAt: Number(data.updatedAt) || 0
  };
}

export function clearAuthSession() {
  removeKey(AUTH_KEY);
}

// --- 2) NAVEGACIÓN ---
export function saveNavSnapshot(snap) {
  if (!snap || typeof snap !== 'object') return;
  writeJson(NAV_KEY, {
    ...snap,
    updatedAt: Date.now()
  });
}

export function loadNavSnapshot() {
  return readJson(NAV_KEY);
}

export function clearNavSnapshot() {
  removeKey(NAV_KEY);
}

// --- 3) SESIÓN ACTIVA DE EJERCICIOS / ENSAYOS ---
export function saveExerciseSession(sess, appState = {}) {
  if (!sess || !Array.isArray(sess.questions) || !sess.questions.length) {
    clearExerciseSession();
    return null;
  }

  const payload = {
    phase: sess.phase === 'results' ? 'results' : 'active',
    isEnsayo: Boolean(sess.isEnsayo),
    isMixedAxes: Boolean(sess.isMixedAxes),
    selectedAxes: Array.isArray(sess.selectedAxes) ? [...sess.selectedAxes] : [],
    ensayoId: sess.ensayoId || null,
    axisId: sess.axisId || null,
    scopeKey: sess.scopeKey || null,
    poolIds: Array.isArray(sess.poolIds) ? sess.poolIds : [],
    title: String(sess.title || ''),
    questionIds: sess.questions.map((q) => q.id).filter(Boolean),
    currentIndex: Math.max(0, Math.min(sess.questions.length - 1, Number(sess.currentIndex) || 0)),
    answers: sess.answers && typeof sess.answers === 'object' ? { ...sess.answers } : {},
    struck:
      sess.struck && typeof sess.struck === 'object'
        ? Object.fromEntries(
            Object.entries(sess.struck).map(([k, v]) => [k, Array.isArray(v) ? [...v] : []])
          )
        : {},
    flagged: sess.flagged && typeof sess.flagged === 'object' ? { ...sess.flagged } : {},
    timeMode: sess.timeMode === 'untimed' ? 'untimed' : 'timed',
    budgetSeconds: Math.max(0, Number(sess.budgetSeconds) || 0),
    remainingSeconds: Math.max(0, Number(sess.remainingSeconds) || 0),
    elapsedSeconds: Math.max(0, Number(sess.elapsedSeconds) || 0),
    isPaused: Boolean(sess.isPaused),
    timerHidden: Boolean(sess.timerHidden),
    scoreData: sess.scoreData && typeof sess.scoreData === 'object' ? { ...sess.scoreData } : null,
    reviewFilter: String(sess.reviewFilter || 'all'),
    exerciseConfig:
      appState.exerciseConfig && typeof appState.exerciseConfig === 'object'
        ? { ...appState.exerciseConfig }
        : null,
    ensayoConfig:
      appState.ensayoConfig && typeof appState.ensayoConfig === 'object'
        ? { ...appState.ensayoConfig }
        : null,
    mixedExerciseConfig:
      appState.mixedExerciseConfig && typeof appState.mixedExerciseConfig === 'object'
        ? {
            ...appState.mixedExerciseConfig,
            selectedAxes: Array.isArray(appState.mixedExerciseConfig.selectedAxes)
              ? [...appState.mixedExerciseConfig.selectedAxes]
              : []
          }
        : null,
    savedAt: Date.now()
  };

  writeJson(SESSION_KEY, payload);
  return payload;
}

export function loadExerciseSession() {
  const data = readJson(SESSION_KEY);
  if (!data || !Array.isArray(data.questionIds) || !data.questionIds.length) return null;
  return data;
}

export function clearExerciseSession() {
  removeKey(SESSION_KEY);
}

/**
 * Reconstruye el objeto completo `exerciseSession` cruzando `questionIds`
 * contra el banco de preguntas ya cargado (respeta el orden exacto guardado).
 */
export function rehydrateExerciseSession(saved, allQuestions = []) {
  if (!saved || !Array.isArray(saved.questionIds) || !saved.questionIds.length) return null;

  const byId = new Map();
  for (const q of allQuestions) {
    if (q && q.id) byId.set(q.id, q);
  }

  const questions = saved.questionIds.map((id) => byId.get(id)).filter(Boolean);
  if (!questions.length) return null;

  const maxIdx = questions.length - 1;
  const safeIndex = Math.max(0, Math.min(maxIdx, Number(saved.currentIndex) || 0));

  return {
    phase: saved.phase === 'results' ? 'results' : 'active',
    isEnsayo: Boolean(saved.isEnsayo),
    isMixedAxes: Boolean(saved.isMixedAxes),
    selectedAxes: Array.isArray(saved.selectedAxes) ? [...saved.selectedAxes] : [],
    ensayoId: saved.ensayoId || null,
    axisId: saved.axisId || null,
    scopeKey: saved.scopeKey || null,
    poolIds: Array.isArray(saved.poolIds) ? [...saved.poolIds] : questions.map((q) => q.id),
    title: String(saved.title || (saved.isEnsayo ? 'Ensayo Oficial' : 'Práctica')),
    questions,
    currentIndex: safeIndex,
    answers: saved.answers && typeof saved.answers === 'object' ? { ...saved.answers } : {},
    struck:
      saved.struck && typeof saved.struck === 'object'
        ? Object.fromEntries(
            Object.entries(saved.struck).map(([k, v]) => [k, Array.isArray(v) ? [...v] : []])
          )
        : {},
    flagged: saved.flagged && typeof saved.flagged === 'object' ? { ...saved.flagged } : {},
    timeMode: saved.timeMode === 'untimed' ? 'untimed' : 'timed',
    budgetSeconds: Math.max(0, Number(saved.budgetSeconds) || 0),
    remainingSeconds: Math.max(0, Number(saved.remainingSeconds) || 0),
    elapsedSeconds: Math.max(0, Number(saved.elapsedSeconds) || 0),
    isPaused: Boolean(saved.isPaused),
    timerHidden: Boolean(saved.timerHidden),
    scoreData: saved.scoreData && typeof saved.scoreData === 'object' ? { ...saved.scoreData } : null,
    reviewFilter: String(saved.reviewFilter || 'all'),
    isExportingPdf: false
  };
}
