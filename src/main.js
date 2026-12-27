/**
 * Sigma PAES — Controlador Principal del Aula Virtual de Estudiantes
 * Gestiona login, navegación por ejes, motor de ejercicios sin repetición,
 * cronómetro animado en vivo, solucionario final y exportación PDF.
 */

import { initMotionEngine, animateNumericCounters, animateProgressRings, initScrollReveals } from './utils/motion.js';
import { renderLoginView } from './views/LoginView.js';
import { renderPortalView } from './views/PortalView.js';
import { CURRICULUM, findAxis } from './data/curriculum.js';
import { loadAxisBank, getCachedAxisBank, getTopicQuestions, getAllLoadedM1Questions } from './data/questionBank.js';
import {
  pickSmartQuestions,
  pickMixedSmartQuestions,
  shuffleArray,
  calculatePaesScore,
  recordPracticeSession,
  resetProgress,
  toggleChapterStudied,
  registerOrTouchStudent,
  getAttemptById,
  loadProgress,
  mergeCloudProgressIntoLocal
} from './utils/progressStore.js';
import {
  saveAuthSession,
  loadAuthSession,
  clearAuthSession,
  saveNavSnapshot,
  loadNavSnapshot,
  clearNavSnapshot,
  saveExerciseSession,
  loadExerciseSession,
  clearExerciseSession,
  rehydrateExerciseSession,
  deriveStudentIdentity
} from './utils/sessionStore.js';
import { getEnsayoDefinition, getEnsayoQuestions } from './data/ensayos.js';
import { getAxisChapters, getChapterById } from './data/materia/index.js';
import {
  computeCohortAnalytics,
  getStudentAttempts,
  getStudentById,
  setCloudStudentsCache,
  clearCloudStudentsCache
} from './data/teacherCohort.js';
import {
  isCloudConfigured,
  initCloudAuth,
  signInWithGoogle,
  signInWithEmailPassword,
  signUpWithEmailPassword,
  signOutCloud,
  hasActiveCloudSession,
  pullOwnCloudData,
  pushProfileToCloud,
  pushAttemptToCloud,
  isAuthorizedTeacher,
  fetchAllCloudStudentsForTeacher
} from './services/cloudSync.js';
import { renderTeacherStudentListHtml, buildTeacherReportPrintHtml } from './views/TeacherView.js';
import { exportSolucionarioPdf, exportHtmlAsPdf } from './utils/pdfExporter.js';
import {
  exportChapterBookPdf,
  exportChapterFormulaPdf,
  exportChapterGuidePdf,
  exportAxisFullBookPdf,
  exportAxisMasterFormulaPdf,
  exportFullM1BookPdf
} from './utils/bookPdfExporter.js';
import {
  getDemreBudgetSeconds,
  formatDurationLabel,
  updateTimerDom
} from './views/ExerciseView.js';

const state = {
  screen: 'login',
  activeSection: 'inicio',
  selectedTest: 'm1',
  selectedAxisId: null,
  selectedAxisResource: null,
  resourceOriginSection: null,
  drawerOpen: false,
  loginInput: '',
  studentName: 'Estudiante',
  avatarUrl: '',
  authMode: 'signin', // 'signin' | 'signup'
  authBusy: '', // '' | 'google' | 'email'
  authError: '',
  authNotice: '',
  cloudTeacherLoaded: false,
  googleLoginOpen: false,
  googleNameInput: '',
  googleEmailInput: '',

  // Configuración del módulo de ejercicios
  exerciseConfig: {
    scopeMode: 'all', // 'all' | 'topic'
    topicId: 'm1-num-enteros',
    count: 5,
    timeMode: 'timed' // 'timed' | 'untimed'
  },

  // Configuración de Práctica Combinada (múltiples ejes M1)
  mixedConfigOpen: false,
  mixedExerciseConfig: {
    selectedAxes: ['m1-numeros', 'm1-algebra', 'm1-geometria', 'm1-probabilidad'],
    count: 15,
    balanceMode: 'balanced', // 'balanced' | 'random'
    timeMode: 'timed' // 'timed' | 'untimed'
  },

  // Configuración del módulo de ensayos oficiales
  ensayoConfig: {
    selectedId: null,
    orderMode: 'official', // 'official' | 'random'
    timeMode: 'timed' // 'timed' | 'untimed'
  },
  ensayoModalJustOpened: false,

  // Estado del lector editorial "Materia y Guías"
  materia: {
    hubMode: 'libros', // 'libros' | 'guias'
    selectedChapterId: null,
    activeTab: 'libro', // 'libro' | 'formulas' | 'guia'
    openSolutions: {},
    allExamplesOpen: false,
    allDemreOpen: false,
    allGuideOpen: false,
    guideTheoryOpen: true,
    quickCheckAnswers: {},
    guideAnswers: {},
    isExportingPdf: false,
    isExportingFullM1: false,
    exportingLabel: ''
  },
  skipViewAnimation: false,

  // Estado del panel Docente / Gestión UTP
  teacher: {
    activeTab: 'resumen',
    axisFilter: 'all',
    studentFilter: 'all',
    evalTypeFilter: 'all',
    evalStudentFilter: 'all',
    sortBy: 'score',
    searchQuery: '',
    selectedStudentId: null,
    modalJustOpened: false,
    openedAttemptFromModal: false,
    isExportingReport: false
  },

  // Sesión activa o finalizada de ejercicios
  exerciseSession: null,

  // Sesión pausada/guardada pendiente por retomar y aviso de restauración
  savedActiveSession: null,
  restoredNotice: ''
};

let timerIntervalId = null;
let restoredNoticeTimerId = null;
let isApplyingHistory = false;
let lastHistoryKey = '';

function setRestoredNotice(message) {
  state.restoredNotice = message || '';
  if (restoredNoticeTimerId) {
    window.clearTimeout(restoredNoticeTimerId);
    restoredNoticeTimerId = null;
  }
  if (state.restoredNotice) {
    restoredNoticeTimerId = window.setTimeout(() => {
      state.restoredNotice = '';
      if (state.screen === 'portal') {
        renderPreserveScroll();
      }
    }, 4500);
  }
}

function getNavSnapshot() {
  const sess = state.exerciseSession;
  return {
    screen: state.screen,
    activeSection: state.activeSection,
    selectedTest: state.selectedTest,
    selectedAxisId: state.selectedAxisId,
    selectedAxisResource: state.selectedAxisResource,
    resourceOriginSection: state.resourceOriginSection,
    ensayoSelectedId: state.ensayoConfig.selectedId || null,
    materiaHubMode: state.materia.hubMode || 'libros',
    materiaChapterId: state.materia.selectedChapterId || null,
    materiaTab: state.materia.activeTab || 'libro',
    teacherTab: state.teacher.activeTab || 'resumen',
    teacherStudentId: state.teacher.selectedStudentId || null,
    sessionPhase: sess ? sess.phase : null,
    sessionIsEnsayo: sess ? Boolean(sess.isEnsayo) : false,
    sessionIsMixedAxes: sess ? Boolean(sess.isMixedAxes) : false,
    sessionEnsayoId: sess?.ensayoId || null,
    sessionAxisId: sess?.axisId || null,
    mixedConfigOpen: Boolean(state.mixedConfigOpen),
    reviewOrigin: sess?.reviewOrigin || null,
    reviewStudentId: sess?.reviewStudentId || null,
    reviewAttemptId: sess?.reviewAttemptId || null
  };
}

function navSnapshotKey(snap) {
  return JSON.stringify([
    snap.screen,
    snap.selectedTest,
    snap.activeSection,
    snap.selectedAxisId || '',
    snap.selectedAxisResource || '',
    snap.ensayoSelectedId || '',
    snap.materiaHubMode || 'libros',
    snap.materiaChapterId || '',
    snap.materiaTab || 'libro',
    snap.teacherTab || 'resumen',
    snap.teacherStudentId || '',
    snap.sessionPhase || '',
    snap.sessionIsMixedAxes ? '1' : '0',
    snap.mixedConfigOpen ? '1' : '0',
    snap.sessionEnsayoId || '',
    snap.sessionAxisId || '',
    snap.reviewOrigin || '',
    snap.reviewStudentId || '',
    snap.reviewAttemptId || ''
  ]);
}

function navSnapshotToHash(snap) {
  if (!snap || snap.screen === 'login') return '#/login';
  if (snap.selectedTest === 'm2') return '#/m2';

  if (snap.reviewOrigin === 'docente' && snap.reviewAttemptId) {
    return `#/docente/revision/${encodeURIComponent(snap.reviewStudentId || 'est')}/${encodeURIComponent(snap.reviewAttemptId)}`;
  }
  if (snap.reviewOrigin === 'progreso' && snap.reviewAttemptId) {
    return `#/progreso/revision/${encodeURIComponent(snap.reviewAttemptId)}`;
  }
  if (snap.sessionPhase === 'active' || snap.sessionPhase === 'results') {
    const tail = snap.sessionPhase === 'active' ? 'en-curso' : 'resultados';
    if (snap.sessionIsEnsayo) {
      return `#/ensayos/${encodeURIComponent(snap.sessionEnsayoId || 'oficial')}/${tail}`;
    }
    if (snap.sessionIsMixedAxes) {
      return `#/ejercicios/combinados/${tail}`;
    }
    if (snap.sessionAxisId) {
      return `#/eje/${encodeURIComponent(snap.sessionAxisId)}/ejercicios/${tail}`;
    }
  }

  if (snap.activeSection === 'ensayos') {
    return snap.ensayoSelectedId
      ? `#/ensayos/${encodeURIComponent(snap.ensayoSelectedId)}`
      : '#/ensayos';
  }
  if (snap.activeSection === 'materia') {
    return snap.materiaHubMode === 'guias' ? '#/materia/guias' : '#/materia';
  }
  if (snap.activeSection === 'ejercicios') {
    return snap.mixedConfigOpen ? '#/ejercicios/combinados' : '#/ejercicios';
  }
  if (snap.activeSection === 'progreso') return '#/progreso';
  if (snap.activeSection === 'docente') {
    if (snap.teacherStudentId) {
      return `#/docente/estudiante/${encodeURIComponent(snap.teacherStudentId)}`;
    }
    return snap.teacherTab && snap.teacherTab !== 'resumen'
      ? `#/docente/${encodeURIComponent(snap.teacherTab)}`
      : '#/docente';
  }
  if (snap.activeSection === 'eje' && snap.selectedAxisId) {
    const base = `#/eje/${encodeURIComponent(snap.selectedAxisId)}`;
    if (!snap.selectedAxisResource) return base;
    if (snap.selectedAxisResource === 'materia' && snap.materiaChapterId) {
      return `${base}/materia/${encodeURIComponent(snap.materiaChapterId)}/${encodeURIComponent(snap.materiaTab || 'libro')}`;
    }
    return `${base}/${encodeURIComponent(snap.selectedAxisResource)}`;
  }
  return '#/inicio';
}

function syncHistory({ mode = 'push' } = {}) {
  if (isApplyingHistory) return;
  const snap = getNavSnapshot();
  if (state.screen === 'portal') {
    saveNavSnapshot(snap);
  }
  const key = navSnapshotKey(snap);
  const hash = navSnapshotToHash(snap);

  if (mode === 'push' && key === lastHistoryKey) {
    return;
  }

  try {
    if (mode === 'replace') {
      window.history.replaceState({ sigmaNav: snap }, '', hash);
    } else {
      window.history.pushState({ sigmaNav: snap }, '', hash);
    }
    lastHistoryKey = key;
  } catch (_err) {}
}

function persistCurrentSession() {
  const sess = state.exerciseSession;
  if (!sess) return null;
  const saved = saveExerciseSession(sess, state);
  if (sess.phase === 'active') {
    state.savedActiveSession = null;
  }
  return saved;
}

function flushActiveSession() {
  const sess = state.exerciseSession;
  if (sess && sess.phase === 'active') {
    saveExerciseSession(sess, state);
  }
}

function stashOrClearSessionBeforeLeave() {
  const sess = state.exerciseSession;
  if (!sess) return;
  if (sess.phase === 'active') {
    const saved = saveExerciseSession(sess, state);
    state.savedActiveSession = saved;
  } else if (sess.phase === 'results') {
    clearExerciseSession();
    state.savedActiveSession = null;
  }
  state.exerciseSession = null;
}

function stopTimer() {
  if (timerIntervalId) {
    window.clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

function startTimer() {
  stopTimer();
  timerIntervalId = window.setInterval(() => {
    const sess = state.exerciseSession;
    if (!sess || sess.phase !== 'active' || sess.isPaused) return;

    sess.elapsedSeconds += 1;

    if (sess.timeMode === 'timed') {
      sess.remainingSeconds = Math.max(0, sess.remainingSeconds - 1);
      updateTimerDom(sess);
      if (sess.remainingSeconds <= 0) {
        submitExerciseSession();
        return;
      }
    } else {
      updateTimerDom(sess);
    }

    if (sess.elapsedSeconds % 5 === 0) {
      saveExerciseSession(sess, state);
    }
  }, 1000);
}

function deriveStudentName(rawInput) {
  const value = String(rawInput || '').trim();
  if (!value) return 'Estudiante';
  const beforeAt = value.includes('@') ? value.split('@')[0] : value;
  const firstWord = beforeAt.split(/[.\s_-]+/).filter(Boolean)[0] || 'Estudiante';
  if (/^\d/.test(firstWord)) return 'Estudiante';
  return firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();
}

function clampMixedCount() {
  const m1Axes = CURRICULUM.m1.axes;
  const cfg = state.mixedExerciseConfig;
  const validIds = (cfg.selectedAxes || []).filter((id) => m1Axes.some((a) => a.id === id));
  cfg.selectedAxes = validIds;
  const maxQ = validIds.reduce((sum, id) => sum + getCachedAxisBank(id).length, 0);
  const minQ = maxQ >= 5 ? 5 : Math.max(1, maxQ);
  if (maxQ === 0) {
    cfg.count = 0;
  } else {
    cfg.count = Math.max(minQ, Math.min(maxQ, cfg.count || Math.min(15, maxQ)));
  }
}

function clampConfigCountForAxis(axisId) {
  const bank = getCachedAxisBank(axisId);
  const cfg = state.exerciseConfig;
  const pool = cfg.scopeMode === 'all' ? bank : getTopicQuestions(bank, cfg.topicId);
  const maxQ = pool.length;
  const minQ = maxQ >= 5 ? 5 : Math.max(1, maxQ);
  if (maxQ === 0) {
    cfg.count = 0;
  } else {
    cfg.count = Math.max(minQ, Math.min(maxQ, cfg.count || minQ));
  }
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  const ensayoModalOpen =
    state.screen === 'portal' &&
    state.activeSection === 'ensayos' &&
    state.selectedTest === 'm1' &&
    !state.exerciseSession &&
    Boolean(state.ensayoConfig.selectedId);
  const teacherModalOpen =
    state.screen === 'portal' &&
    state.activeSection === 'docente' &&
    !state.exerciseSession &&
    Boolean(state.teacher.selectedStudentId);
  const googleModalOpen =
    state.screen === 'login' &&
    Boolean(state.googleLoginOpen);
  document.body.style.overflow = ensayoModalOpen || teacherModalOpen || googleModalOpen ? 'hidden' : '';

  const shouldAnimateCounters = !state.skipViewAnimation;
  root.innerHTML =
    state.screen === 'login'
      ? renderLoginView(state)
      : renderPortalView(state);

  if (state.screen === 'portal') {
    if (shouldAnimateCounters) {
      animateNumericCounters(root);
      animateProgressRings(root);
    }
    initScrollReveals(root);
  }

  state.ensayoModalJustOpened = false;
  state.teacher.modalJustOpened = false;
  state.skipViewAnimation = false;
}

function renderPreserveScroll() {
  const y = window.scrollY;
  state.skipViewAnimation = true;
  render();
  window.scrollTo({ top: y, behavior: 'instant' });
}

function resetMateriaSelection() {
  state.materia.selectedChapterId = null;
  state.materia.activeTab = 'libro';
  state.materia.openSolutions = {};
  state.materia.allExamplesOpen = false;
  state.materia.allDemreOpen = false;
  state.materia.allGuideOpen = false;
  state.materia.guideTheoryOpen = true;
  state.materia.quickCheckAnswers = {};
  state.materia.guideAnswers = {};
}

async function runMateriaPdfExport(label, taskFn) {
  if (state.materia.isExportingPdf) return;
  state.materia.isExportingPdf = true;
  state.materia.exportingLabel = label;
  renderPreserveScroll();
  try {
    await taskFn();
  } finally {
    state.materia.isExportingPdf = false;
    state.materia.exportingLabel = '';
    renderPreserveScroll();
  }
}

async function ensureAllM1BanksLoaded() {
  await Promise.all([
    loadAxisBank('m1-numeros'),
    loadAxisBank('m1-algebra'),
    loadAxisBank('m1-geometria'),
    loadAxisBank('m1-probabilidad')
  ]);
}

async function refreshCloudStudentsForTeacher() {
  if (!hasActiveCloudSession()) return;
  try {
    const rows = await fetchAllCloudStudentsForTeacher();
    setCloudStudentsCache(rows);
    state.cloudTeacherLoaded = true;
    if (state.screen === 'portal' && state.activeSection === 'docente') {
      renderPreserveScroll();
    }
  } catch (_err) {}
}

async function syncCloudForCurrentUser(identity) {
  if (!hasActiveCloudSession() || !identity) return;
  try {
    const cloudData = await pullOwnCloudData();
    if (cloudData) {
      const merged = mergeCloudProgressIntoLocal(cloudData, identity);
      await pushProfileToCloud(identity, merged);
    } else {
      await pushProfileToCloud(identity, loadProgress());
    }
    if (isAuthorizedTeacher(identity.email)) {
      refreshCloudStudentsForTeacher();
    }
  } catch (_err) {}
}

async function enterPortal({
  demo = false,
  authProvider,
  studentName,
  email = '',
  cloudUserId = '',
  studentId = '',
  avatarUrl = ''
} = {}) {
  let provider = authProvider || (demo ? 'guest' : 'email');
  let finalName = studentName || '';
  let finalEmail = email || '';

  if (demo) {
    provider = 'guest';
    finalName = 'Invitado';
    finalEmail = '';
    state.loginInput = '';
  } else if (provider === 'google') {
    finalName = String(studentName || '').trim() || deriveStudentName(email);
    finalEmail = String(email || '').trim().toLowerCase();
    state.loginInput = finalEmail;
  } else {
    const emailInput = document.getElementById('login-email');
    if (!finalEmail && emailInput) {
      state.loginInput = emailInput.value;
      finalEmail = String(emailInput.value || '').trim();
      if (!finalName) finalName = deriveStudentName(emailInput.value);
    } else if (finalEmail) {
      state.loginInput = finalEmail;
    }
    if (!finalName) finalName = deriveStudentName(finalEmail) || 'Estudiante';
  }

  const identity = deriveStudentIdentity({
    studentId,
    cloudUserId,
    studentName: finalName,
    email: finalEmail,
    loginInput: state.loginInput,
    authProvider: provider,
    avatarUrl
  });

  state.studentName = identity.studentName;
  state.avatarUrl = identity.avatarUrl || '';
  state.authError = '';
  state.authNotice = '';
  state.authBusy = '';
  state.googleLoginOpen = false;
  saveAuthSession(identity);
  registerOrTouchStudent(identity);

  if (hasActiveCloudSession()) {
    try {
      await syncCloudForCurrentUser(identity);
    } catch (_err) {}
  }

  state.screen = 'portal';
  state.activeSection = 'inicio';
  state.selectedTest = 'm1';
  state.selectedAxisId = null;
  state.selectedAxisResource = null;
  state.resourceOriginSection = null;
  state.ensayoConfig.selectedId = null;
  state.mixedConfigOpen = false;
  resetMateriaSelection();
  state.exerciseSession = null;
  const pending = loadExerciseSession();
  state.savedActiveSession = pending && pending.phase === 'active' ? pending : null;
  state.drawerOpen = false;
  stopTimer();

  // Precargar bancos M1 disponibles para que los contadores, progreso y Panel Docente aparezcan al instante
  await ensureAllM1BanksLoaded();
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
  syncHistory({ mode: 'replace' });
}

function startExerciseSession() {
  const axis = findAxis(state.selectedTest, state.selectedAxisId);
  const bank = getCachedAxisBank(axis.id);
  if (!bank.length) return;

  const cfg = state.exerciseConfig;
  const pool = cfg.scopeMode === 'all' ? bank : getTopicQuestions(bank, cfg.topicId);
  if (!pool.length) return;

  const scopeKey = cfg.scopeMode === 'all' ? `axis:${axis.id}` : `topic:${cfg.topicId}`;
  const topicObj = axis.subtopics.find((t) => t.id === cfg.topicId);
  const title =
    cfg.scopeMode === 'all'
      ? `Ejercicios · Eje de ${axis.title}`
      : `${topicObj ? topicObj.title : axis.title} · Eje de ${axis.title}`;

  const { items } = pickSmartQuestions(pool, cfg.count, scopeKey);
  const budgetSeconds = getDemreBudgetSeconds(items.length);

  state.exerciseSession = {
    phase: 'active',
    isEnsayo: false,
    isMixedAxes: false,
    axisId: axis.id,
    scopeKey,
    poolIds: pool.map((q) => q.id),
    title,
    questions: items,
    currentIndex: 0,
    answers: {},
    struck: {},
    flagged: {},
    timeMode: cfg.timeMode,
    budgetSeconds,
    remainingSeconds: budgetSeconds,
    elapsedSeconds: 0,
    isPaused: false,
    timerHidden: false,
    scoreData: null,
    reviewFilter: 'all',
    isExportingPdf: false
  };

  persistCurrentSession();
  startTimer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
  syncHistory({ mode: 'push' });
}

async function startMixedExerciseSession() {
  await ensureAllM1BanksLoaded();
  const m1Axes = CURRICULUM.m1.axes;
  const cfg = state.mixedExerciseConfig;
  const selectedIds = m1Axes.map((a) => a.id).filter((id) => (cfg.selectedAxes || []).includes(id));
  if (!selectedIds.length) return;

  const banksByAxis = Object.fromEntries(selectedIds.map((id) => [id, getCachedAxisBank(id)]));
  const combinedPool = selectedIds.flatMap((id) => banksByAxis[id] || []);
  if (!combinedPool.length) return;

  clampMixedCount();
  const sortedIds = [...selectedIds].sort();
  const scopeKey = `mixed:${sortedIds.join('+')}`;

  const selectedNames = m1Axes
    .filter((a) => selectedIds.includes(a.id))
    .map((a) => a.title);
  const title =
    selectedIds.length === m1Axes.length
      ? `Práctica Combinada · ${m1Axes.length} Ejes M1`
      : `Práctica Combinada · ${selectedNames.join(' + ')}`;

  const { items } = pickMixedSmartQuestions(
    banksByAxis,
    selectedIds,
    cfg.count,
    scopeKey,
    { balanced: cfg.balanceMode !== 'random' }
  );
  if (!items.length) return;

  const budgetSeconds = getDemreBudgetSeconds(items.length);

  state.exerciseSession = {
    phase: 'active',
    isEnsayo: false,
    isMixedAxes: true,
    selectedAxes: [...selectedIds],
    axisId: null,
    scopeKey,
    poolIds: combinedPool.map((q) => q.id),
    title,
    questions: items,
    currentIndex: 0,
    answers: {},
    struck: {},
    flagged: {},
    timeMode: cfg.timeMode,
    budgetSeconds,
    remainingSeconds: budgetSeconds,
    elapsedSeconds: 0,
    isPaused: false,
    timerHidden: false,
    scoreData: null,
    reviewFilter: 'all',
    isExportingPdf: false
  };

  persistCurrentSession();
  startTimer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
  syncHistory({ mode: 'push' });
}

async function startEnsayoSession(ensayoId) {
  const targetId = ensayoId || state.ensayoConfig.selectedId;
  const def = getEnsayoDefinition(targetId);
  if (!def) return;

  let rawQuestions = getEnsayoQuestions(def.id);
  if (!rawQuestions.length) {
    await ensureAllM1BanksLoaded();
    rawQuestions = getEnsayoQuestions(def.id);
  }
  if (!rawQuestions.length) return;

  const cfg = state.ensayoConfig;
  cfg.selectedId = def.id;

  const ordered = cfg.orderMode === 'random' ? shuffleArray(rawQuestions) : [...rawQuestions];
  const budgetSeconds = def.durationSeconds || getDemreBudgetSeconds(ordered.length);

  state.exerciseSession = {
    phase: 'active',
    isEnsayo: true,
    ensayoId: def.id,
    axisId: null,
    scopeKey: `ensayo:${def.id}`,
    poolIds: ordered.map((q) => q.id),
    title: `Ensayo Oficial · ${def.title}`,
    questions: ordered,
    currentIndex: 0,
    answers: {},
    struck: {},
    flagged: {},
    timeMode: cfg.timeMode,
    budgetSeconds,
    remainingSeconds: budgetSeconds,
    elapsedSeconds: 0,
    isPaused: false,
    timerHidden: false,
    scoreData: null,
    reviewFilter: 'all',
    isExportingPdf: false
  };

  persistCurrentSession();
  startTimer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
  syncHistory({ mode: 'push' });
}

function submitExerciseSession() {
  const sess = state.exerciseSession;
  if (!sess || sess.phase !== 'active') return;
  stopTimer();

  const correct = sess.questions.filter((q) => sess.answers[q.id] === q.correcta).length;
  const scoreData = calculatePaesScore(correct, sess.questions.length);

  sess.phase = 'results';
  sess.isPaused = false;
  sess.scoreData = scoreData;

  const { progress, attemptRecord } = recordPracticeSession({
    scopeKey: sess.scopeKey,
    axisId: sess.axisId,
    poolIds: sess.poolIds,
    questions: sess.questions,
    userAnswers: sess.answers,
    scoreData,
    title: sess.title,
    elapsedSeconds: sess.elapsedSeconds,
    isEnsayo: Boolean(sess.isEnsayo),
    ensayoId: sess.ensayoId || null
  });

  if (hasActiveCloudSession()) {
    Promise.allSettled([
      pushAttemptToCloud(attemptRecord),
      pushProfileToCloud(loadAuthSession(), progress)
    ]);
  }

  saveExerciseSession(sess, state);
  state.savedActiveSession = null;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
  syncHistory({ mode: 'replace' });
}

async function openAttemptReview({ attempt, origin, student = null }) {
  if (!attempt || !Array.isArray(attempt.questionIds) || !attempt.questionIds.length) return;
  await ensureAllM1BanksLoaded();
  const byId = new Map(getAllLoadedM1Questions().map((q) => [q.id, q]));
  const questions = attempt.questionIds.map((id) => byId.get(id)).filter(Boolean);
  if (!questions.length) return;

  const scoreData = attempt.scoreData || calculatePaesScore(
    questions.filter((q) => (attempt.userAnswers || {})[q.id] === q.correcta).length,
    questions.length
  );

  stopTimer();
  state.exerciseSession = {
    phase: 'results',
    isEnsayo: Boolean(attempt.isEnsayo),
    isMixedAxes: Boolean(attempt.isMixedAxes || String(attempt.scopeKey || '').startsWith('mixed:')),
    ensayoId: attempt.ensayoId || null,
    axisId: attempt.axisId || null,
    scopeKey: attempt.scopeKey || null,
    poolIds: questions.map((q) => q.id),
    title: attempt.title || 'Evaluación',
    questions,
    currentIndex: 0,
    answers: { ...(attempt.userAnswers || {}) },
    struck: {},
    flagged: {},
    timeMode: 'timed',
    budgetSeconds: attempt.elapsedSeconds || 0,
    remainingSeconds: 0,
    elapsedSeconds: attempt.elapsedSeconds || 0,
    isPaused: false,
    timerHidden: false,
    scoreData,
    reviewFilter: 'all',
    isExportingPdf: false,
    reviewOrigin: origin,
    reviewAttemptId: attempt.id,
    reviewStudentId: student ? student.id : attempt.studentId || null,
    reviewStudentName: student ? student.fullName : attempt.studentName || state.studentName,
    reviewStudentEmail: student ? student.email : attempt.studentEmail || '',
    reviewDate: attempt.date || ''
  };

  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
  syncHistory({ mode: 'push' });
}

async function exportAttemptPdf({ attempt, studentName }) {
  if (!attempt || !Array.isArray(attempt.questionIds) || !attempt.questionIds.length) return;
  await ensureAllM1BanksLoaded();
  const byId = new Map(getAllLoadedM1Questions().map((q) => [q.id, q]));
  const questions = attempt.questionIds.map((id) => byId.get(id)).filter(Boolean);
  if (!questions.length) return;

  const scoreData = attempt.scoreData || calculatePaesScore(
    questions.filter((q) => (attempt.userAnswers || {})[q.id] === q.correcta).length,
    questions.length
  );

  await exportSolucionarioPdf({
    studentName: studentName || attempt.studentName || state.studentName,
    title: attempt.title || 'Solucionario PAES M1',
    questions,
    userAnswers: attempt.userAnswers || {},
    scoreData,
    timeFormatted: formatDurationLabel(attempt.elapsedSeconds || 0),
    dateLabel: attempt.date || ''
  });
}

async function handleExportPdf() {
  const sess = state.exerciseSession;
  if (!sess || sess.phase !== 'results' || sess.isExportingPdf) return;
  sess.isExportingPdf = true;
  render();

  try {
    await exportSolucionarioPdf({
      studentName: sess.reviewStudentName || state.studentName,
      title: sess.title,
      questions: sess.questions,
      userAnswers: sess.answers,
      scoreData: sess.scoreData,
      timeFormatted: formatDurationLabel(sess.elapsedSeconds),
      dateLabel: sess.reviewDate || ''
    });
  } finally {
    sess.isExportingPdf = false;
    render();
  }
}

function attachGlobalListeners() {
  const root = document.getElementById('app');
  if (!root) return;

  root.addEventListener('submit', async (event) => {
    if (event.target && event.target.id === 'student-login-form') {
      event.preventDefault();
      if (!isCloudConfigured()) {
        enterPortal({ authProvider: 'email' });
        return;
      }

      const emailEl = document.getElementById('login-email');
      const passEl = document.getElementById('login-password');
      const nameEl = document.getElementById('login-full-name');
      const email = emailEl ? emailEl.value.trim() : '';
      const password = passEl ? passEl.value : '';
      const fullName = nameEl ? nameEl.value.trim() : '';
      state.loginInput = email;

      if (!email || !password) {
        state.authError = 'Ingresa tu correo electrónico y contraseña.';
        state.authNotice = '';
        render();
        return;
      }

      state.authBusy = 'email';
      state.authError = '';
      state.authNotice = '';
      render();

      if (state.authMode === 'signup') {
        const res = await signUpWithEmailPassword(email, password, fullName);
        state.authBusy = '';
        if (!res.ok) {
          state.authError = res.error || 'No se pudo crear la cuenta.';
          render();
          return;
        }
        if (res.needsEmailConfirmation) {
          state.authNotice = 'Cuenta creada. Revisa tu correo para confirmarla y luego inicia sesión.';
          state.authMode = 'signin';
          render();
          return;
        }
        if (res.profile) {
          await enterPortal({ authProvider: 'email', ...res.profile });
          return;
        }
        render();
        return;
      }

      const res = await signInWithEmailPassword(email, password);
      state.authBusy = '';
      if (!res.ok) {
        state.authError = res.error || 'No se pudo iniciar sesión.';
        render();
        return;
      }
      if (res.profile) {
        await enterPortal({ authProvider: 'email', ...res.profile });
        return;
      }
      render();
      return;
    }
    if (event.target && event.target.id === 'google-login-form') {
      event.preventDefault();
      const nameEl = document.getElementById('google-full-name');
      const emailEl = document.getElementById('google-email');
      const fullName = nameEl ? nameEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      state.googleNameInput = fullName;
      state.googleEmailInput = email;
      if (!fullName || !email) {
        window.alert('Por favor ingresa tu nombre completo y correo Google.');
        return;
      }
      enterPortal({ authProvider: 'google', studentName: fullName, email });
    }
  });

  // Actualización en vivo y fluida del deslizador sin re-renderizar todo el DOM
  root.addEventListener('input', (event) => {
    const teacherSearch = event.target.closest('#teacher-search-input');
    if (teacherSearch) {
      state.teacher.searchQuery = teacherSearch.value || '';
      const listEl = document.getElementById('teacher-students-list');
      if (listEl) {
        listEl.innerHTML = renderTeacherStudentListHtml(computeCohortAnalytics(), state.teacher);
      }
      return;
    }

    const slider = event.target.closest('#ex-count-slider');
    if (!slider) return;

    const val = parseInt(slider.value, 10);
    const min = parseInt(slider.min, 10) || 1;
    const max = parseInt(slider.max, 10) || 1;
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 100;

    const isMixedMode = state.activeSection === 'ejercicios' && state.mixedConfigOpen;
    if (isMixedMode) {
      state.mixedExerciseConfig.count = val;
    } else {
      state.exerciseConfig.count = val;
    }
    slider.style.background = `linear-gradient(90deg, #16382C ${pct}%, #EAE2D3 ${pct}%)`;

    const valEl = document.getElementById('ex-slider-val');
    if (valEl) valEl.textContent = String(val);

    const pillUnit = document.querySelector('#ex-slider-pill .unit');
    if (pillUnit) pillUnit.textContent = val === 1 ? 'pregunta' : 'preguntas';

    const timeStr = formatDurationLabel(getDemreBudgetSeconds(val));
    const timeHint = document.getElementById('ex-slider-time-hint');
    if (timeHint) {
      timeHint.innerHTML = `Tiempo DEMRE estimado: <strong>${timeStr}</strong> (≈ 2 min 9 s por pregunta)`;
    }

    const demreBadge = document.getElementById('ex-demre-badge');
    if (demreBadge) demreBadge.textContent = timeStr;

    if (isMixedMode) {
      const mixedBtnSpan = document.querySelector('[data-action="ex-mixed-start"] span');
      if (mixedBtnSpan) mixedBtnSpan.textContent = `Comenzar práctica combinada (${val})`;
      document.querySelectorAll('.slider-preset-btn').forEach((btn) => {
        btn.classList.toggle('is-active', parseInt(btn.dataset.count, 10) === val);
      });
    } else {
      const startBtnSpan = document.querySelector('[data-action="ex-start"] span');
      if (startBtnSpan) startBtnSpan.textContent = `Comenzar práctica (${val})`;
    }
  });

  root.addEventListener('change', (event) => {
    const sortSel = event.target.closest('#teacher-sort-select');
    if (sortSel) {
      state.teacher.sortBy = sortSel.value || 'score';
      const listEl = document.getElementById('teacher-students-list');
      if (listEl) {
        listEl.innerHTML = renderTeacherStudentListHtml(computeCohortAnalytics(), state.teacher);
      }
      return;
    }
    const evalStudentSel = event.target.closest('#teacher-eval-student-select');
    if (evalStudentSel) {
      state.teacher.evalStudentFilter = evalStudentSel.value || 'all';
      renderPreserveScroll();
    }
  });

  root.addEventListener('click', async (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;

    if (action === 'login-demo') {
      enterPortal({ demo: true });
      return;
    }

    if (action === 'login-toggle-mode') {
      state.authMode = state.authMode === 'signup' ? 'signin' : 'signup';
      state.authError = '';
      state.authNotice = '';
      render();
      return;
    }

    if (action === 'login-google-open') {
      if (isCloudConfigured()) {
        state.authError = '';
        state.authNotice = '';
        state.authBusy = 'google';
        render();
        const res = await signInWithGoogle();
        if (!res.ok) {
          state.authBusy = '';
          state.authError = 'No se pudo iniciar la redirección a Google.';
          render();
        }
        return;
      }
      state.authError = '';
      state.authNotice = 'El inicio de sesión con Google y la sincronización en la nube estarán disponibles próximamente. Usa «Explorar como Invitado» para probar toda la plataforma al instante.';
      render();
      return;
    }

    if (action === 'login-google-close') {
      state.googleLoginOpen = false;
      render();
      return;
    }

    if (action === 'login-google-close-backdrop') {
      if (event.target === target) {
        state.googleLoginOpen = false;
        render();
      }
      return;
    }

    if (action === 'login-google-pick') {
      const name = target.dataset.name || '';
      const email = target.dataset.email || '';
      if (name || email) {
        enterPortal({ authProvider: 'google', studentName: name, email });
      }
      return;
    }

    if (action === 'scroll-to-teacher-card') {
      const card = document.getElementById('home-teacher-spotlight');
      if (card) {
        card.classList.add('is-visible');
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('is-highlighted');
        void card.offsetWidth;
        card.classList.add('is-highlighted');
        window.setTimeout(() => card.classList.remove('is-highlighted'), 1800);
      }
      return;
    }

    if (action === 'progreso-open-attempt') {
      const attemptId = target.dataset.attemptId;
      const attempt = getAttemptById(attemptId);
      if (attempt) {
        await openAttemptReview({ attempt, origin: 'progreso' });
      }
      return;
    }

    if (action === 'progreso-export-attempt') {
      const attemptId = target.dataset.attemptId;
      const attempt = getAttemptById(attemptId);
      if (attempt) {
        target.disabled = true;
        try {
          await exportAttemptPdf({ attempt, studentName: state.studentName });
        } finally {
          target.disabled = false;
        }
      }
      return;
    }

    if (action === 'back-from-review') {
      const origin = state.exerciseSession && state.exerciseSession.reviewOrigin;
      const reviewStudentId = state.exerciseSession && state.exerciseSession.reviewStudentId;
      stopTimer();
      state.exerciseSession = null;
      if (origin === 'docente') {
        state.activeSection = 'docente';
        if (state.teacher.openedAttemptFromModal && reviewStudentId) {
          state.teacher.selectedStudentId = reviewStudentId;
          state.teacher.modalJustOpened = true;
          state.teacher.openedAttemptFromModal = false;
          renderPreserveScroll();
          syncHistory({ mode: 'push' });
          return;
        }
        state.teacher.openedAttemptFromModal = false;
      } else {
        state.activeSection = 'progreso';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'login-continue') {
      enterPortal();
      return;
    }

    if (action === 'reset-progress') {
      const confirmed = window.confirm('¿Seguro que deseas borrar tu progreso y el historial guardado en este navegador?');
      if (confirmed) {
        stopTimer();
        clearExerciseSession();
        state.savedActiveSession = null;
        state.exerciseSession = null;
        resetProgress();
        render();
        syncHistory({ mode: 'replace' });
      }
      return;
    }

    if (action === 'resume-saved-session') {
      const saved = loadExerciseSession();
      if (!saved || saved.phase !== 'active') {
        state.savedActiveSession = null;
        renderPreserveScroll();
        return;
      }
      await ensureAllM1BanksLoaded();
      const restored = rehydrateExerciseSession(saved, getAllLoadedM1Questions());
      if (!restored) {
        clearExerciseSession();
        state.savedActiveSession = null;
        renderPreserveScroll();
        return;
      }
      if (saved.exerciseConfig) {
        state.exerciseConfig = { ...state.exerciseConfig, ...saved.exerciseConfig };
      }
      if (saved.ensayoConfig) {
        state.ensayoConfig = { ...state.ensayoConfig, ...saved.ensayoConfig };
      }
      if (saved.mixedExerciseConfig) {
        state.mixedExerciseConfig = { ...state.mixedExerciseConfig, ...saved.mixedExerciseConfig };
      }
      state.screen = 'portal';
      state.selectedTest = 'm1';
      if (restored.isEnsayo) {
        state.activeSection = 'ensayos';
        state.selectedAxisId = null;
        state.selectedAxisResource = null;
        state.mixedConfigOpen = false;
        state.ensayoConfig.selectedId = restored.ensayoId || null;
      } else if (restored.isMixedAxes) {
        state.activeSection = 'ejercicios';
        state.selectedAxisId = null;
        state.selectedAxisResource = null;
        state.mixedConfigOpen = true;
      } else {
        state.activeSection = 'eje';
        state.selectedAxisId = restored.axisId;
        state.selectedAxisResource = 'ejercicios';
        state.resourceOriginSection = 'ejercicios';
        state.mixedConfigOpen = false;
      }
      state.drawerOpen = false;
      state.exerciseSession = restored;
      state.savedActiveSession = null;
      if (!restored.isPaused) startTimer();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'discard-saved-session') {
      const confirmed = window.confirm('¿Descartar la sesión guardada? Perderás las respuestas aún no entregadas.');
      if (confirmed) {
        clearExerciseSession();
        state.savedActiveSession = null;
        renderPreserveScroll();
      }
      return;
    }

    if (action === 'logout') {
      stopTimer();
      await signOutCloud();
      clearCloudStudentsCache();
      clearAuthSession();
      clearNavSnapshot();
      clearExerciseSession();
      state.avatarUrl = '';
      state.cloudTeacherLoaded = false;
      state.authError = '';
      state.authNotice = '';
      state.authBusy = '';
      state.savedActiveSession = null;
      setRestoredNotice('');
      state.screen = 'login';
      state.drawerOpen = false;
      state.selectedAxisId = null;
      state.selectedAxisResource = null;
      state.resourceOriginSection = null;
      state.ensayoConfig.selectedId = null;
      resetMateriaSelection();
      state.exerciseSession = null;
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      syncHistory({ mode: 'replace' });
      return;
    }

    if (action === 'toggle-drawer') {
      state.drawerOpen = !state.drawerOpen;
      render();
      return;
    }

    if (action === 'close-drawer') {
      if (!state.drawerOpen) return;
      state.drawerOpen = false;
      render();
      return;
    }

    if (action === 'select-section') {
      stopTimer();
      stashOrClearSessionBeforeLeave();
      state.activeSection = target.dataset.section || 'inicio';
      state.selectedAxisId = null;
      state.selectedAxisResource = null;
      state.resourceOriginSection = null;
      state.ensayoConfig.selectedId = null;
      state.mixedConfigOpen = false;
      state.teacher.selectedStudentId = null;
      resetMateriaSelection();
      state.drawerOpen = false;
      if (state.activeSection === 'docente' && hasActiveCloudSession()) {
        refreshCloudStudentsForTeacher();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    // --- ACCIONES DEL PANEL DOCENTE / UTP ---
    if (action === 'teacher-tab') {
      const tab = target.dataset.tab;
      if (['resumen', 'matriz', 'estudiantes', 'evaluaciones', 'plan'].includes(tab)) {
        state.teacher.activeTab = tab;
        state.teacher.selectedStudentId = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'teacher-eval-filter') {
      state.teacher.evalTypeFilter = target.dataset.filter || 'all';
      renderPreserveScroll();
      return;
    }

    if (action === 'teacher-open-attempt') {
      const studentId = target.dataset.student;
      const attemptId = target.dataset.attempt;
      await ensureAllM1BanksLoaded();
      const student = getStudentById(studentId);
      const attempt = getStudentAttempts(studentId).find((a) => a.id === attemptId);
      if (attempt) {
        state.teacher.openedAttemptFromModal = Boolean(state.teacher.selectedStudentId);
        state.teacher.selectedStudentId = null;
        await openAttemptReview({ attempt, origin: 'docente', student });
      }
      return;
    }

    if (action === 'teacher-export-attempt') {
      const studentId = target.dataset.student;
      const attemptId = target.dataset.attempt;
      await ensureAllM1BanksLoaded();
      const student = getStudentById(studentId);
      const attempt = getStudentAttempts(studentId).find((a) => a.id === attemptId);
      if (attempt) {
        target.disabled = true;
        try {
          await exportAttemptPdf({
            attempt,
            studentName: student ? student.fullName : attempt.studentName
          });
        } finally {
          target.disabled = false;
        }
      }
      return;
    }

    if (action === 'teacher-axis-filter') {
      state.teacher.axisFilter = target.dataset.axis || 'all';
      renderPreserveScroll();
      return;
    }

    if (action === 'teacher-student-filter') {
      state.teacher.studentFilter = target.dataset.filter || 'all';
      renderPreserveScroll();
      return;
    }

    if (action === 'teacher-open-student') {
      const studentId = target.dataset.student;
      if (studentId) {
        state.activeSection = 'docente';
        state.teacher.selectedStudentId = studentId;
        state.teacher.modalJustOpened = true;
        renderPreserveScroll();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'teacher-close-student') {
      state.teacher.selectedStudentId = null;
      renderPreserveScroll();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'teacher-close-backdrop') {
      if (event.target === target) {
        state.teacher.selectedStudentId = null;
        renderPreserveScroll();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'teacher-open-chapter') {
      const chId = target.dataset.chapter;
      const ch = getChapterById(chId);
      const axisId = target.dataset.axis || (ch && ch.axisId);
      if (!axisId) return;
      state.teacher.selectedStudentId = null;
      await loadAxisBank(axisId);
      state.activeSection = 'eje';
      state.selectedTest = 'm1';
      state.selectedAxisId = axisId;
      state.selectedAxisResource = 'materia';
      if (ch) {
        state.materia.selectedChapterId = ch.id;
        state.materia.activeTab = 'guia';
      } else {
        resetMateriaSelection();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'teacher-export-report') {
      if (state.teacher.isExportingReport) return;
      state.teacher.isExportingReport = true;
      renderPreserveScroll();
      try {
        await exportHtmlAsPdf({
          html: buildTeacherReportPrintHtml(),
          filename: `Informe_Ejecutivo_UTP_PAES_M1_${new Date().toISOString().slice(0, 10)}`,
          title: 'Informe Ejecutivo UTP · Sigma PAES M1'
        });
      } finally {
        state.teacher.isExportingReport = false;
        renderPreserveScroll();
      }
      return;
    }

    if (action === 'select-test') {
      const test = target.dataset.test;
      if ((test === 'm1' || test === 'm2') && test !== state.selectedTest) {
        stopTimer();
        stashOrClearSessionBeforeLeave();
        state.ensayoConfig.selectedId = null;
        state.drawerOpen = false;
        if (state.activeSection === 'eje' && state.selectedAxisId) {
          const prevAxes = CURRICULUM[state.selectedTest].axes;
          const idx = Math.max(0, prevAxes.findIndex((a) => a.id === state.selectedAxisId));
          state.selectedAxisId = CURRICULUM[test].axes[idx].id;
        }
        state.selectedTest = test;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'open-axis') {
      const axisId = target.dataset.axis;
      if (!axisId) return;
      stopTimer();
      stashOrClearSessionBeforeLeave();
      await loadAxisBank(axisId);
      state.activeSection = 'eje';
      state.selectedAxisId = axisId;
      state.selectedAxisResource = null;
      state.resourceOriginSection = null;
      resetMateriaSelection();
      state.drawerOpen = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'open-axis-resource') {
      const resource = target.dataset.resource;
      if (!resource) return;
      stopTimer();
      stashOrClearSessionBeforeLeave();
      if (state.selectedAxisId) await loadAxisBank(state.selectedAxisId);
      state.selectedAxisResource = resource;
      state.resourceOriginSection = null;
      resetMateriaSelection();
      if (resource === 'ejercicios' && state.selectedAxisId) {
        const axis = findAxis(state.selectedTest, state.selectedAxisId);
        state.exerciseConfig.scopeMode = 'all';
        state.exerciseConfig.topicId = axis.subtopics[0] ? axis.subtopics[0].id : null;
        state.exerciseConfig.count = 5;
        clampConfigCountForAxis(state.selectedAxisId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'open-axis-with-resource') {
      const axisId = target.dataset.axis;
      const resource = target.dataset.resource;
      if (!axisId || !resource) return;
      stopTimer();
      stashOrClearSessionBeforeLeave();
      await loadAxisBank(axisId);
      state.activeSection = 'eje';
      state.selectedAxisId = axisId;
      state.selectedAxisResource = resource;
      state.resourceOriginSection = resource;
      resetMateriaSelection();
      state.drawerOpen = false;
      if (resource === 'ejercicios') {
        const axis = findAxis(state.selectedTest, axisId);
        state.exerciseConfig.scopeMode = 'all';
        state.exerciseConfig.topicId = axis.subtopics[0] ? axis.subtopics[0].id : null;
        state.exerciseConfig.count = 5;
        clampConfigCountForAxis(axisId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'back-to-axis') {
      stopTimer();
      stashOrClearSessionBeforeLeave();
      state.selectedAxisResource = null;
      state.resourceOriginSection = null;
      resetMateriaSelection();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    // --- ACCIONES DEL MÓDULO EDITORIAL "MATERIA Y GUÍAS" ---
    if (action === 'materia-set-hub-mode') {
      const mode = target.dataset.mode;
      if (mode === 'libros' || mode === 'guias') {
        state.materia.hubMode = mode;
        renderPreserveScroll();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'materia-open-guide') {
      const chId = target.dataset.chapter;
      const ch = getChapterById(chId);
      if (!ch) return;
      stashOrClearSessionBeforeLeave();
      await loadAxisBank(ch.axisId);
      state.activeSection = 'eje';
      state.selectedAxisId = ch.axisId;
      state.selectedAxisResource = 'materia';
      state.materia.hubMode = 'guias';
      state.materia.selectedChapterId = ch.id;
      state.materia.activeTab = 'guia';
      state.materia.openSolutions = {};
      state.materia.allExamplesOpen = false;
      state.materia.allDemreOpen = false;
      state.materia.allGuideOpen = false;
      state.materia.quickCheckAnswers = {};
      state.materia.guideAnswers = {};
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'materia-export-guide-by-id') {
      const chId = target.dataset.chapter;
      const ch = getChapterById(chId);
      if (!ch) return;
      const axis = findAxis(state.selectedTest, ch.axisId);
      const includeSol = target.dataset.solutions === 'true';
      const label = includeSol ? `guide-sol-${ch.id}` : `guide-plain-${ch.id}`;
      await runMateriaPdfExport(label, () => exportChapterGuidePdf(ch, axis, includeSol));
      return;
    }

    if (action === 'materia-open-chapter') {
      const chId = target.dataset.chapter;
      const ch = getChapterById(chId);
      if (!ch) return;
      stashOrClearSessionBeforeLeave();
      await loadAxisBank(ch.axisId);
      state.activeSection = 'eje';
      state.selectedAxisId = ch.axisId;
      state.selectedAxisResource = 'materia';
      state.materia.selectedChapterId = ch.id;
      state.materia.activeTab = 'libro';
      state.materia.openSolutions = {};
      state.materia.allExamplesOpen = false;
      state.materia.allDemreOpen = false;
      state.materia.allGuideOpen = false;
      state.materia.quickCheckAnswers = {};
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'materia-back-to-chapters') {
      resetMateriaSelection();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'materia-tab') {
      const tab = target.dataset.tab;
      if (tab === 'libro' || tab === 'formulas' || tab === 'guia') {
        state.materia.activeTab = tab;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'materia-scroll-to') {
      const elId = target.dataset.target;
      if (!elId) return;
      if (state.materia.activeTab !== 'libro') {
        state.materia.activeTab = 'libro';
        render();
        window.requestAnimationFrame(() => {
          const el = document.getElementById(elId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
      const el = document.getElementById(elId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (action === 'materia-toggle-guide-theory') {
      state.materia.guideTheoryOpen = state.materia.guideTheoryOpen === false;
      renderPreserveScroll();
      return;
    }

    if (action === 'materia-toggle-solution') {
      const solId = target.dataset.solId;
      if (!solId) return;
      state.materia.openSolutions[solId] = !state.materia.openSolutions[solId];
      renderPreserveScroll();
      return;
    }

    if (action === 'materia-toggle-all-solutions') {
      const scope = target.dataset.scope;
      const ch = getChapterById(state.materia.selectedChapterId);
      if (!ch) return;
      if (scope === 'examples') {
        const next = !state.materia.allExamplesOpen;
        state.materia.allExamplesOpen = next;
        (ch.workedExamples || []).forEach((ex) => {
          state.materia.openSolutions[ex.id] = next;
        });
      } else if (scope === 'demre') {
        const next = !state.materia.allDemreOpen;
        state.materia.allDemreOpen = next;
        (ch.demreQuestionIds || []).forEach((id) => {
          state.materia.openSolutions[`demre-${id}`] = next;
        });
      } else if (scope === 'guide') {
        const next = !state.materia.allGuideOpen;
        state.materia.allGuideOpen = next;
        (ch.guideExercises || []).forEach((g) => {
          state.materia.openSolutions[`guide-${g.id}`] = next;
        });
      }
      renderPreserveScroll();
      return;
    }

    if (action === 'materia-quick-check') {
      const qcId = target.dataset.qcId;
      const optId = target.dataset.option;
      if (!qcId || !optId) return;
      state.materia.quickCheckAnswers[qcId] = optId;
      renderPreserveScroll();
      return;
    }

    if (action === 'materia-guide-answer') {
      const gId = target.dataset.guideId;
      const optId = target.dataset.option;
      if (!gId || !optId) return;
      state.materia.guideAnswers[gId] = optId;
      renderPreserveScroll();
      return;
    }

    if (action === 'materia-toggle-studied') {
      const chId = target.dataset.chapter || state.materia.selectedChapterId;
      if (!chId) return;
      toggleChapterStudied(chId);
      if (hasActiveCloudSession()) {
        pushProfileToCloud(loadAuthSession(), loadProgress());
      }
      renderPreserveScroll();
      return;
    }

    if (action === 'materia-practice-topic') {
      const topicId = target.dataset.topic;
      const ch = getChapterById(topicId);
      const axisId = (ch && ch.axisId) || state.selectedAxisId;
      if (!axisId) return;
      stashOrClearSessionBeforeLeave();
      await loadAxisBank(axisId);
      state.activeSection = 'eje';
      state.selectedAxisId = axisId;
      state.selectedAxisResource = 'ejercicios';
      state.resourceOriginSection = 'ejercicios';
      resetMateriaSelection();
      state.exerciseConfig.scopeMode = 'topic';
      state.exerciseConfig.topicId = topicId;
      state.exerciseConfig.count = 5;
      clampConfigCountForAxis(axisId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'materia-export-chapter') {
      const axis = findAxis(state.selectedTest, state.selectedAxisId);
      const ch = getChapterById(state.materia.selectedChapterId);
      if (!ch) return;
      await loadAxisBank(axis.id);
      const bank = getCachedAxisBank(axis.id);
      await runMateriaPdfExport('chapter', () => exportChapterBookPdf(ch, axis, bank));
      return;
    }

    if (action === 'materia-export-formulas') {
      const axis = findAxis(state.selectedTest, state.selectedAxisId);
      const ch = getChapterById(state.materia.selectedChapterId);
      if (!ch) return;
      await runMateriaPdfExport('formulas', () => exportChapterFormulaPdf(ch, axis));
      return;
    }

    if (action === 'materia-export-guide') {
      const axis = findAxis(state.selectedTest, state.selectedAxisId);
      const ch = getChapterById(state.materia.selectedChapterId);
      if (!ch) return;
      const includeSol = target.dataset.solutions === 'true';
      await runMateriaPdfExport(includeSol ? 'guide-sol' : 'guide-plain', () =>
        exportChapterGuidePdf(ch, axis, includeSol)
      );
      return;
    }

    if (action === 'materia-export-book') {
      const axis = findAxis(state.selectedTest, state.selectedAxisId);
      const chapters = getAxisChapters(axis.id);
      if (!chapters.length) return;
      await loadAxisBank(axis.id);
      const bank = getCachedAxisBank(axis.id);
      await runMateriaPdfExport('book', () => exportAxisFullBookPdf(axis, chapters, bank));
      return;
    }

    if (action === 'materia-export-axis-formulas') {
      const axis = findAxis(state.selectedTest, state.selectedAxisId);
      const chapters = getAxisChapters(axis.id);
      if (!chapters.length) return;
      await runMateriaPdfExport('axis-formulas', () => exportAxisMasterFormulaPdf(axis, chapters));
      return;
    }

    if (action === 'materia-export-full-m1-book') {
      if (state.materia.isExportingFullM1) return;
      state.materia.isExportingFullM1 = true;
      renderPreserveScroll();
      try {
        await ensureAllM1BanksLoaded();
        const axes = CURRICULUM.m1.axes;
        const chaptersByAxis = {};
        const banksByAxis = {};
        for (const ax of axes) {
          chaptersByAxis[ax.id] = getAxisChapters(ax.id);
          banksByAxis[ax.id] = getCachedAxisBank(ax.id);
        }
        await exportFullM1BookPdf(axes, chaptersByAxis, banksByAxis);
      } finally {
        state.materia.isExportingFullM1 = false;
        renderPreserveScroll();
      }
      return;
    }

    if (action === 'back-to-ensayos') {
      stopTimer();
      stashOrClearSessionBeforeLeave();
      state.activeSection = 'ensayos';
      state.selectedAxisId = null;
      state.selectedAxisResource = null;
      state.resourceOriginSection = null;
      state.ensayoConfig.selectedId = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    // --- ACCIONES DEL MÓDULO ENSAYOS M1 ---
    if (action === 'ensayo-select') {
      const ensayoId = target.dataset.ensayo;
      if (ensayoId && getEnsayoDefinition(ensayoId)) {
        state.ensayoConfig.selectedId = ensayoId;
        state.ensayoModalJustOpened = true;
        render();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'ensayo-close-modal') {
      state.ensayoConfig.selectedId = null;
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'ensayo-close-backdrop') {
      if (event.target === target) {
        state.ensayoConfig.selectedId = null;
        render();
        syncHistory({ mode: 'push' });
      }
      return;
    }

    if (action === 'ensayo-order-mode') {
      const order = target.dataset.order;
      if (order === 'official' || order === 'random') {
        state.ensayoConfig.orderMode = order;
        state.ensayoModalJustOpened = false;
        render();
      }
      return;
    }

    if (action === 'ensayo-time-mode') {
      const tm = target.dataset.timemode;
      if (tm === 'timed' || tm === 'untimed') {
        state.ensayoConfig.timeMode = tm;
        state.ensayoModalJustOpened = false;
        render();
      }
      return;
    }

    if (action === 'ensayo-start') {
      await startEnsayoSession(target.dataset.ensayo);
      return;
    }

    // --- ACCIONES DEL CONFIGURADOR DE EJERCICIOS ---
    if (action === 'ex-scope-mode') {
      const mode = target.dataset.mode;
      if (mode === 'all' || mode === 'topic') {
        state.exerciseConfig.scopeMode = mode;
        clampConfigCountForAxis(state.selectedAxisId);
        render();
      }
      return;
    }

    if (action === 'ex-pick-topic') {
      const topicId = target.dataset.topic;
      if (!topicId) return;
      state.exerciseConfig.scopeMode = 'topic';
      state.exerciseConfig.topicId = topicId;
      clampConfigCountForAxis(state.selectedAxisId);
      render();
      return;
    }

    if (action === 'ex-time-mode') {
      const tm = target.dataset.timemode;
      if (tm === 'timed' || tm === 'untimed') {
        state.exerciseConfig.timeMode = tm;
        render();
      }
      return;
    }

    if (action === 'ex-start') {
      startExerciseSession();
      return;
    }

    // --- ACCIONES DE PRÁCTICA COMBINADA (MÚLTIPLES EJES) ---
    if (action === 'ex-open-mixed') {
      stopTimer();
      stashOrClearSessionBeforeLeave();
      await ensureAllM1BanksLoaded();
      state.activeSection = 'ejercicios';
      state.selectedAxisId = null;
      state.selectedAxisResource = null;
      state.resourceOriginSection = null;
      state.mixedConfigOpen = true;
      if (!state.mixedExerciseConfig.selectedAxes.length) {
        state.mixedExerciseConfig.selectedAxes = CURRICULUM.m1.axes.map((a) => a.id);
      }
      clampMixedCount();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'ex-mixed-toggle-axis') {
      const axisId = target.dataset.axis;
      if (!axisId) return;
      const set = new Set(state.mixedExerciseConfig.selectedAxes || []);
      if (set.has(axisId)) set.delete(axisId);
      else set.add(axisId);
      state.mixedExerciseConfig.selectedAxes = CURRICULUM.m1.axes
        .map((a) => a.id)
        .filter((id) => set.has(id));
      clampMixedCount();
      renderPreserveScroll();
      return;
    }

    if (action === 'ex-mixed-select-all') {
      state.mixedExerciseConfig.selectedAxes = CURRICULUM.m1.axes.map((a) => a.id);
      clampMixedCount();
      renderPreserveScroll();
      return;
    }

    if (action === 'ex-mixed-preset-count') {
      const count = parseInt(target.dataset.count, 10);
      if (!Number.isNaN(count) && count > 0) {
        state.mixedExerciseConfig.count = count;
        clampMixedCount();
        renderPreserveScroll();
      }
      return;
    }

    if (action === 'ex-mixed-balance') {
      const bm = target.dataset.balance;
      if (bm === 'balanced' || bm === 'random') {
        state.mixedExerciseConfig.balanceMode = bm;
        renderPreserveScroll();
      }
      return;
    }

    if (action === 'ex-mixed-time-mode') {
      const tm = target.dataset.timemode;
      if (tm === 'timed' || tm === 'untimed') {
        state.mixedExerciseConfig.timeMode = tm;
        renderPreserveScroll();
      }
      return;
    }

    if (action === 'ex-mixed-start') {
      await startMixedExerciseSession();
      return;
    }

    // --- ACCIONES DE RENDICIÓN ACTIVA ---
    const sess = state.exerciseSession;
    if (!sess) return;

    if (action === 'ex-abort') {
      const wasEnsayo = Boolean(sess.isEnsayo);
      const wasMixed = Boolean(sess.isMixedAxes);
      const answeredCount = Object.keys(sess.answers || {}).length;
      if (answeredCount > 0) {
        const ok = window.confirm(
          `Tienes ${answeredCount} respuesta${answeredCount === 1 ? '' : 's'} guardada${answeredCount === 1 ? '' : 's'}. ¿Deseas salir y descartar esta sesión? (Si solo quieres volver un momento, usa la flecha Atrás del navegador.)`
        );
        if (!ok) return;
      }
      stopTimer();
      clearExerciseSession();
      state.savedActiveSession = null;
      state.exerciseSession = null;
      if (wasEnsayo) {
        state.activeSection = 'ensayos';
      } else if (wasMixed) {
        state.activeSection = 'ejercicios';
        state.mixedConfigOpen = true;
        clampMixedCount();
      } else if (state.selectedAxisId) {
        clampConfigCountForAxis(state.selectedAxisId);
      }
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'ex-select-option') {
      const optId = target.dataset.option;
      const q = sess.questions[sess.currentIndex];
      if (!q) return;
      // Si estaba tachada, la destacha al seleccionarla
      if (sess.struck[q.id]) {
        sess.struck[q.id] = sess.struck[q.id].filter((id) => id !== optId);
      }
      sess.answers[q.id] = sess.answers[q.id] === optId ? null : optId;
      if (!sess.answers[q.id]) delete sess.answers[q.id];
      persistCurrentSession();
      render();
      return;
    }

    if (action === 'ex-toggle-strike') {
      const optId = target.dataset.option;
      const q = sess.questions[sess.currentIndex];
      if (!q) return;
      const list = new Set(sess.struck[q.id] || []);
      if (list.has(optId)) {
        list.delete(optId);
      } else {
        list.add(optId);
        if (sess.answers[q.id] === optId) delete sess.answers[q.id];
      }
      sess.struck[q.id] = Array.from(list);
      persistCurrentSession();
      render();
      return;
    }

    if (action === 'ex-toggle-flag') {
      const q = sess.questions[sess.currentIndex];
      if (!q) return;
      sess.flagged[q.id] = !sess.flagged[q.id];
      persistCurrentSession();
      render();
      return;
    }

    if (action === 'ex-prev') {
      if (sess.currentIndex > 0) {
        sess.currentIndex -= 1;
        persistCurrentSession();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      }
      return;
    }

    if (action === 'ex-next') {
      if (sess.currentIndex < sess.questions.length - 1) {
        sess.currentIndex += 1;
        persistCurrentSession();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      }
      return;
    }

    if (action === 'ex-jump-q') {
      const idx = parseInt(target.dataset.index, 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < sess.questions.length) {
        sess.currentIndex = idx;
        persistCurrentSession();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      }
      return;
    }

    if (action === 'ex-toggle-pause') {
      sess.isPaused = !sess.isPaused;
      persistCurrentSession();
      render();
      return;
    }

    if (action === 'ex-toggle-hide-timer') {
      sess.timerHidden = !sess.timerHidden;
      persistCurrentSession();
      render();
      return;
    }

    if (action === 'ex-submit') {
      submitExerciseSession();
      return;
    }

    // --- ACCIONES DE RESULTADOS Y SOLUCIONARIO ---
    if (action === 'ex-filter') {
      sess.reviewFilter = target.dataset.filter || 'all';
      persistCurrentSession();
      render();
      return;
    }

    if (action === 'ex-new-config') {
      const wasEnsayo = Boolean(sess.isEnsayo);
      const wasMixed = Boolean(sess.isMixedAxes);
      stopTimer();
      clearExerciseSession();
      state.savedActiveSession = null;
      state.exerciseSession = null;
      if (wasEnsayo) {
        state.activeSection = 'ensayos';
        state.ensayoConfig.selectedId = null;
      } else if (wasMixed) {
        state.activeSection = 'ejercicios';
        state.mixedConfigOpen = true;
        clampMixedCount();
      } else if (state.selectedAxisId) {
        clampConfigCountForAxis(state.selectedAxisId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      syncHistory({ mode: 'push' });
      return;
    }

    if (action === 'ex-export-pdf') {
      await handleExportPdf();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (state.drawerOpen) {
      state.drawerOpen = false;
      render();
      return;
    }
    if (state.activeSection === 'docente' && state.teacher.selectedStudentId) {
      state.teacher.selectedStudentId = null;
      renderPreserveScroll();
      syncHistory({ mode: 'push' });
      return;
    }
    if (state.screen === 'login' && state.googleLoginOpen) {
      state.googleLoginOpen = false;
      render();
      return;
    }
    if (state.activeSection === 'ensayos' && !state.exerciseSession && state.ensayoConfig.selectedId) {
      state.ensayoConfig.selectedId = null;
      render();
      syncHistory({ mode: 'push' });
    }
  });
}

async function applyNavSnapshotFromHistory(snap) {
  isApplyingHistory = true;
  try {
    const auth = loadAuthSession();
    if (!auth?.loggedIn) {
      stopTimer();
      state.screen = 'login';
      state.exerciseSession = null;
      state.drawerOpen = false;
      render();
      lastHistoryKey = navSnapshotKey(getNavSnapshot());
      return;
    }

    // Si hay sesión activa y el usuario retrocedió hacia atrás, guardarla (no borrarla)
    if (state.exerciseSession?.phase === 'active' && snap?.sessionPhase !== 'active') {
      stopTimer();
      const saved = saveExerciseSession(state.exerciseSession, state);
      state.savedActiveSession = saved;
      state.exerciseSession = null;
    } else if (state.exerciseSession?.phase === 'results' && snap?.sessionPhase !== 'results') {
      stopTimer();
      state.exerciseSession = null;
    }

    // Jamás volver al login si el estudiante sigue autenticado
    if (!snap || snap.screen === 'login') {
      state.screen = 'portal';
      state.activeSection = 'inicio';
      state.selectedTest = 'm1';
      state.selectedAxisId = null;
      state.selectedAxisResource = null;
      state.resourceOriginSection = null;
      state.ensayoConfig.selectedId = null;
      resetMateriaSelection();
      state.drawerOpen = false;
      const pending = loadExerciseSession();
      state.savedActiveSession = pending && pending.phase === 'active' ? pending : null;
      render();
      const cleanSnap = getNavSnapshot();
      saveNavSnapshot(cleanSnap);
      lastHistoryKey = navSnapshotKey(cleanSnap);
      try {
        window.history.replaceState({ sigmaNav: cleanSnap }, '', navSnapshotToHash(cleanSnap));
      } catch (_err) {}
      return;
    }

    state.screen = 'portal';
    state.studentName = auth.studentName;
    state.loginInput = auth.loginInput;
    state.drawerOpen = false;
    state.selectedTest = snap.selectedTest === 'm2' ? 'm2' : 'm1';
    state.activeSection = snap.activeSection || 'inicio';
    state.selectedAxisId = snap.selectedAxisId || null;
    state.selectedAxisResource = snap.selectedAxisResource || null;
    state.resourceOriginSection = snap.resourceOriginSection || null;
    state.ensayoConfig.selectedId = snap.ensayoSelectedId || null;
    state.mixedConfigOpen = Boolean(snap.mixedConfigOpen);
    state.teacher.activeTab = snap.teacherTab || 'resumen';
    state.teacher.selectedStudentId = snap.teacherStudentId || null;
    state.materia.hubMode = snap.materiaHubMode === 'guias' ? 'guias' : 'libros';

    if (snap.materiaChapterId) {
      if (state.materia.selectedChapterId !== snap.materiaChapterId) {
        state.materia.openSolutions = {};
        state.materia.allExamplesOpen = false;
        state.materia.allDemreOpen = false;
        state.materia.allGuideOpen = false;
        state.materia.quickCheckAnswers = {};
        state.materia.guideAnswers = {};
      }
      state.materia.selectedChapterId = snap.materiaChapterId;
      state.materia.activeTab = snap.materiaTab || 'libro';
    } else {
      resetMateriaSelection();
      state.materia.hubMode = snap.materiaHubMode === 'guias' ? 'guias' : 'libros';
    }

    if (state.selectedAxisId) {
      await loadAxisBank(state.selectedAxisId);
    }

    if (snap.reviewOrigin === 'docente' && snap.reviewAttemptId) {
      await ensureAllM1BanksLoaded();
      const student = snap.reviewStudentId ? getStudentById(snap.reviewStudentId) : null;
      const attempt = snap.reviewStudentId
        ? getStudentAttempts(snap.reviewStudentId).find((a) => a.id === snap.reviewAttemptId)
        : null;
      if (attempt) {
        const byId = new Map(getAllLoadedM1Questions().map((q) => [q.id, q]));
        const questions = attempt.questionIds.map((id) => byId.get(id)).filter(Boolean);
        state.exerciseSession = {
          phase: 'results',
          isEnsayo: Boolean(attempt.isEnsayo),
          ensayoId: attempt.ensayoId || null,
          axisId: attempt.axisId || null,
          scopeKey: attempt.scopeKey || null,
          poolIds: questions.map((q) => q.id),
          title: attempt.title || 'Evaluación',
          questions,
          currentIndex: 0,
          answers: { ...(attempt.userAnswers || {}) },
          struck: {},
          flagged: {},
          timeMode: 'timed',
          budgetSeconds: attempt.elapsedSeconds || 0,
          remainingSeconds: 0,
          elapsedSeconds: attempt.elapsedSeconds || 0,
          isPaused: false,
          timerHidden: false,
          scoreData: attempt.scoreData,
          reviewFilter: 'all',
          isExportingPdf: false,
          reviewOrigin: 'docente',
          reviewAttemptId: attempt.id,
          reviewStudentId: student ? student.id : attempt.studentId || null,
          reviewStudentName: student ? student.fullName : attempt.studentName || '',
          reviewStudentEmail: student ? student.email : attempt.studentEmail || '',
          reviewDate: attempt.date || ''
        };
      }
    } else if (snap.reviewOrigin === 'progreso' && snap.reviewAttemptId) {
      await ensureAllM1BanksLoaded();
      const attempt = getAttemptById(snap.reviewAttemptId);
      if (attempt && Array.isArray(attempt.questionIds)) {
        const byId = new Map(getAllLoadedM1Questions().map((q) => [q.id, q]));
        const questions = attempt.questionIds.map((id) => byId.get(id)).filter(Boolean);
        state.exerciseSession = {
          phase: 'results',
          isEnsayo: Boolean(attempt.isEnsayo),
          ensayoId: attempt.ensayoId || null,
          axisId: attempt.axisId || null,
          scopeKey: attempt.scopeKey || null,
          poolIds: questions.map((q) => q.id),
          title: attempt.title || 'Evaluación',
          questions,
          currentIndex: 0,
          answers: { ...(attempt.userAnswers || {}) },
          struck: {},
          flagged: {},
          timeMode: 'timed',
          budgetSeconds: attempt.elapsedSeconds || 0,
          remainingSeconds: 0,
          elapsedSeconds: attempt.elapsedSeconds || 0,
          isPaused: false,
          timerHidden: false,
          scoreData: attempt.scoreData,
          reviewFilter: 'all',
          isExportingPdf: false,
          reviewOrigin: 'progreso',
          reviewAttemptId: attempt.id,
          reviewDate: attempt.date || ''
        };
      }
    } else if (snap.sessionPhase === 'active' || snap.sessionPhase === 'results') {
      await ensureAllM1BanksLoaded();
      const saved = loadExerciseSession();
      const matchesPhase = saved && saved.phase === snap.sessionPhase;
      const matchesIdentity = matchesPhase && (
        Boolean(saved.isEnsayo) === Boolean(snap.sessionIsEnsayo)
        && Boolean(saved.isMixedAxes) === Boolean(snap.sessionIsMixedAxes)
        && (!snap.sessionIsEnsayo || !snap.sessionEnsayoId || saved.ensayoId === snap.sessionEnsayoId)
        && (snap.sessionIsEnsayo || snap.sessionIsMixedAxes || !snap.sessionAxisId || saved.axisId === snap.sessionAxisId)
      );
      if (matchesIdentity) {
        const restored = rehydrateExerciseSession(saved, getAllLoadedM1Questions());
        if (restored) {
          state.exerciseSession = restored;
          state.savedActiveSession = null;
          if (restored.phase === 'active' && !restored.isPaused) {
            startTimer();
          }
        } else {
          state.exerciseSession = null;
        }
      } else {
        // Sesión ya descartada o entregada: caer suavemente a la vista padre
        state.exerciseSession = null;
        if (snap.sessionIsEnsayo) {
          state.activeSection = 'ensayos';
          state.ensayoConfig.selectedId = null;
        } else if (snap.sessionIsMixedAxes) {
          state.activeSection = 'ejercicios';
          state.mixedConfigOpen = true;
          clampMixedCount();
        } else if (snap.sessionAxisId) {
          state.activeSection = 'eje';
          state.selectedAxisId = snap.sessionAxisId;
          state.selectedAxisResource = 'ejercicios';
          clampConfigCountForAxis(snap.sessionAxisId);
        } else {
          state.activeSection = 'inicio';
        }
      }
    } else {
      const pending = loadExerciseSession();
      state.savedActiveSession = pending && pending.phase === 'active' ? pending : null;
    }

    render();
    const currentSnap = getNavSnapshot();
    saveNavSnapshot(currentSnap);
    lastHistoryKey = navSnapshotKey(currentSnap);
    window.scrollTo({ top: 0, behavior: 'instant' });
  } finally {
    isApplyingHistory = false;
  }
}

async function bootstrapApp() {
  initMotionEngine();
  attachGlobalListeners();

  window.addEventListener('popstate', (event) => {
    const snap = event.state && event.state.sigmaNav ? event.state.sigmaNav : null;
    applyNavSnapshotFromHistory(snap);
  });

  window.addEventListener('pagehide', flushActiveSession);
  window.addEventListener('beforeunload', flushActiveSession);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushActiveSession();
  });

  // Inicializar Auth Cloud ANTES de loadAuthSession() / syncHistory()
  // para capturar ?code=... de OAuth PKCE antes de que la app modifique la URL.
  const cloudAuth = await initCloudAuth();
  if (cloudAuth.authError) {
    state.authError = cloudAuth.authError;
  }
  if (cloudAuth.configured && cloudAuth.profile && cloudAuth.session) {
    const cloudIdentity = deriveStudentIdentity({
      ...cloudAuth.profile,
      loginInput: cloudAuth.profile.email
    });
    saveAuthSession(cloudIdentity);
    registerOrTouchStudent(cloudIdentity);
    try {
      await syncCloudForCurrentUser(cloudIdentity);
    } catch (_err) {}
  }

  const auth = loadAuthSession();
  if (!auth?.loggedIn) {
    state.screen = 'login';
    render();
    syncHistory({ mode: 'replace' });
    return;
  }

  state.screen = 'portal';
  state.studentName = auth.studentName;
  state.loginInput = auth.loginInput;
  state.avatarUrl = auth.avatarUrl || '';
  await ensureAllM1BanksLoaded();

  const savedNav = loadNavSnapshot();
  const savedSession = loadExerciseSession();
  const hadHistoryState = Boolean(window.history.state && window.history.state.sigmaNav);

  // Caso 1: Sesión activa guardada (recarga F5, cierre de pestaña o apagado de PC)
  if (savedSession && savedSession.phase === 'active' && (!savedNav || savedNav.sessionPhase === 'active')) {
    const restored = rehydrateExerciseSession(savedSession, getAllLoadedM1Questions());
    if (restored) {
      if (savedSession.exerciseConfig) {
        state.exerciseConfig = { ...state.exerciseConfig, ...savedSession.exerciseConfig };
      }
      if (savedSession.ensayoConfig) {
        state.ensayoConfig = { ...state.ensayoConfig, ...savedSession.ensayoConfig };
      }
      if (savedSession.mixedExerciseConfig) {
        state.mixedExerciseConfig = { ...state.mixedExerciseConfig, ...savedSession.mixedExerciseConfig };
      }
      if (restored.isEnsayo) {
        state.activeSection = 'ensayos';
        state.selectedAxisId = null;
        state.selectedAxisResource = null;
        state.mixedConfigOpen = false;
        state.ensayoConfig.selectedId = restored.ensayoId || null;
      } else if (restored.isMixedAxes) {
        state.activeSection = 'ejercicios';
        state.selectedAxisId = null;
        state.selectedAxisResource = null;
        state.mixedConfigOpen = true;
      } else {
        state.activeSection = 'eje';
        state.selectedAxisId = restored.axisId;
        state.selectedAxisResource = 'ejercicios';
        state.resourceOriginSection = 'ejercicios';
        state.mixedConfigOpen = false;
      }
      state.exerciseSession = restored;
      state.savedActiveSession = null;
      setRestoredNotice('Sesión restaurada automáticamente donde la dejaste.');
      if (!restored.isPaused) startTimer();
      render();

      const activeSnap = getNavSnapshot();
      saveNavSnapshot(activeSnap);
      if (!hadHistoryState) {
        // Sembrar vista padre en el historial para que la flecha Atrás vuelva a Ensayos/Ejercicios
        const parentSnap = {
          ...activeSnap,
          sessionPhase: null,
          sessionIsEnsayo: false,
          sessionEnsayoId: null,
          sessionAxisId: null,
          ensayoSelectedId: null
        };
        try {
          window.history.replaceState({ sigmaNav: parentSnap }, '', navSnapshotToHash(parentSnap));
          window.history.pushState({ sigmaNav: activeSnap }, '', navSnapshotToHash(activeSnap));
        } catch (_err) {}
      } else {
        try {
          window.history.replaceState({ sigmaNav: activeSnap }, '', navSnapshotToHash(activeSnap));
        } catch (_err) {}
      }
      lastHistoryKey = navSnapshotKey(activeSnap);
      return;
    }
    clearExerciseSession();
  }

  // Caso 2: Restaurar última vista visitada (incluyendo resultados recién entregados o banner para retomar)
  if (savedNav && savedNav.screen === 'portal') {
    state.selectedTest = savedNav.selectedTest === 'm2' ? 'm2' : 'm1';
    state.activeSection = savedNav.activeSection || 'inicio';
    state.selectedAxisId = savedNav.selectedAxisId || null;
    state.selectedAxisResource = savedNav.selectedAxisResource || null;
    state.resourceOriginSection = savedNav.resourceOriginSection || null;
    state.ensayoConfig.selectedId = savedNav.ensayoSelectedId || null;
    state.mixedConfigOpen = Boolean(savedNav.mixedConfigOpen);
    state.teacher.activeTab = savedNav.teacherTab || 'resumen';
    state.teacher.selectedStudentId = savedNav.teacherStudentId || null;
    state.materia.hubMode = savedNav.materiaHubMode === 'guias' ? 'guias' : 'libros';
    if (savedNav.materiaChapterId && getChapterById(savedNav.materiaChapterId)) {
      state.materia.selectedChapterId = savedNav.materiaChapterId;
      state.materia.activeTab = savedNav.materiaTab || 'libro';
    }
    if (savedNav.sessionPhase === 'results' && savedSession?.phase === 'results') {
      const restoredResults = rehydrateExerciseSession(savedSession, getAllLoadedM1Questions());
      if (restoredResults) {
        state.exerciseSession = restoredResults;
      }
    }
  }

  state.savedActiveSession = savedSession && savedSession.phase === 'active' ? savedSession : null;
  if (state.activeSection === 'docente' && hasActiveCloudSession()) {
    refreshCloudStudentsForTeacher();
  }
  render();
  syncHistory({ mode: 'replace' });
}

document.addEventListener('DOMContentLoaded', () => {
  bootstrapApp();
});
