/**
 * Sigma PAES — Servicio de Autenticación Google (OAuth PKCE) y Sincronización Cloud (Supabase)
 * Zero-dependency ES Module usando fetch nativo + Web Crypto SHA-256.
 * Funciona de forma transparente en hosting estático (Cloudflare Workers/Pages) y localhost.
 */

const CLOUD_SESSION_KEY = 'sigma_paes_cloud_session_v1';
const PKCE_VERIFIER_KEY = 'sigma_paes_pkce_verifier_v1';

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

export function getCloudConfig() {
  const raw = (typeof window !== 'undefined' && window.__SIGMA_CLOUD_CONFIG__) || {};
  const url = String(raw.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const anonKey = String(raw.SUPABASE_ANON_KEY || '').trim();
  const teacherEmails = Array.isArray(raw.TEACHER_EMAILS)
    ? raw.TEACHER_EMAILS.map((e) => String(e || '').trim().toLowerCase()).filter(Boolean)
    : ['rodrigoalexis2002@gmail.com'];
  return {
    SUPABASE_URL: url,
    SUPABASE_ANON_KEY: anonKey,
    TEACHER_EMAILS: teacherEmails
  };
}

export function isCloudConfigured() {
  const { SUPABASE_URL, SUPABASE_ANON_KEY } = getCloudConfig();
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return false;
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL)) {
    // Permitir URLs personalizadas válidas que no sean placeholder
    if (!SUPABASE_URL.startsWith('https://') || SUPABASE_URL.includes('TU-PROYECTO')) return false;
  }
  if (
    SUPABASE_URL.includes('TU-PROYECTO') ||
    SUPABASE_ANON_KEY.includes('TU-') ||
    SUPABASE_ANON_KEY.includes('PEGA_AQUI') ||
    SUPABASE_ANON_KEY.length < 20
  ) {
    return false;
  }
  return true;
}

export function isAuthorizedTeacher(email) {
  const clean = String(email || '').trim().toLowerCase();
  if (!clean) return false;
  const { TEACHER_EMAILS } = getCloudConfig();
  return TEACHER_EMAILS.includes(clean);
}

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

function savePkceVerifier(verifier) {
  try {
    sessionStorage.setItem(PKCE_VERIFIER_KEY, verifier);
  } catch (_err) {}
  try {
    localStorage.setItem(PKCE_VERIFIER_KEY, verifier);
  } catch (_err) {}
}

function readAndClearPkceVerifier() {
  let verifier = '';
  try {
    verifier = sessionStorage.getItem(PKCE_VERIFIER_KEY) || '';
    sessionStorage.removeItem(PKCE_VERIFIER_KEY);
  } catch (_err) {}
  try {
    if (!verifier) verifier = localStorage.getItem(PKCE_VERIFIER_KEY) || '';
    localStorage.removeItem(PKCE_VERIFIER_KEY);
  } catch (_err) {}
  return verifier;
}

export function getCloudSession() {
  const sess = readJson(CLOUD_SESSION_KEY);
  if (!sess || !sess.access_token) return null;
  return sess;
}

export function getCloudUser() {
  const sess = getCloudSession();
  return (sess && sess.user) || null;
}

export function hasActiveCloudSession() {
  return Boolean(isCloudConfigured() && getCloudSession()?.access_token && getCloudUser()?.id);
}

function saveCloudSession(session) {
  if (!session || !session.access_token) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const expiresIn = Number(session.expires_in) || 3600;
  const normalized = {
    access_token: session.access_token,
    refresh_token: session.refresh_token || '',
    token_type: session.token_type || 'bearer',
    expires_in: expiresIn,
    expires_at: Number(session.expires_at) || nowSec + expiresIn,
    user: session.user || null
  };
  writeJson(CLOUD_SESSION_KEY, normalized);
  return normalized;
}

function clearCloudSession() {
  try {
    localStorage.removeItem(CLOUD_SESSION_KEY);
  } catch (_err) {}
  readAndClearPkceVerifier();
}

export function extractUserProfile(user) {
  if (!user || !user.id) return null;
  const meta = user.user_metadata || {};
  const appMeta = user.app_metadata || {};
  const email = String(user.email || meta.email || '').trim().toLowerCase();
  const fallbackName = email ? email.split('@')[0] : 'Estudiante';
  const rawName = String(meta.full_name || meta.name || fallbackName).trim() || 'Estudiante';
  const avatarUrl = String(meta.avatar_url || meta.picture || '').trim();
  const providerRaw = String(appMeta.provider || '').toLowerCase();
  const authProvider = providerRaw === 'google' ? 'google' : 'email';

  return {
    cloudUserId: String(user.id),
    studentId: `cloud-${user.id}`,
    studentName: rawName,
    email,
    avatarUrl,
    authProvider
  };
}

function base64UrlEncode(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function generatePkcePair() {
  const randomBytes = new Uint8Array(48);
  crypto.getRandomValues(randomBytes);
  const verifier = base64UrlEncode(randomBytes);
  const data = new TextEncoder().encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const challenge = base64UrlEncode(new Uint8Array(digest));
  return { verifier, challenge };
}

function buildAuthHeaders(accessToken = '') {
  const { SUPABASE_ANON_KEY } = getCloudConfig();
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    'Content-Type': 'application/json'
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  return headers;
}

function mapSupabaseAuthError(rawMsg) {
  const msg = String(rawMsg || '').toLowerCase();
  if (msg.includes('invalid login credentials')) return 'Correo o contraseña incorrectos.';
  if (msg.includes('email not confirmed')) return 'Debes confirmar tu correo electrónico antes de ingresar.';
  if (msg.includes('user already registered')) return 'Este correo ya está registrado. Intenta iniciar sesión.';
  if (msg.includes('password should be at least')) return 'La contraseña debe tener al menos 6 caracteres.';
  if (msg.includes('signup is disabled')) return 'El registro por correo está deshabilitado. Usa Google o Invitado.';
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Demasiados intentos seguidos. Espera unos segundos e inténtalo nuevamente.';
  }
  return rawMsg || 'No se pudo completar la autenticación.';
}

export async function buildGoogleOAuthUrl({ redirectTo } = {}) {
  const { SUPABASE_URL } = getCloudConfig();
  const target = redirectTo || `${window.location.origin}${window.location.pathname}`;
  const { verifier, challenge } = await generatePkcePair();
  savePkceVerifier(verifier);
  const params = new URLSearchParams({
    provider: 'google',
    redirect_to: target,
    code_challenge: challenge,
    code_challenge_method: 'S256'
  });
  return `${SUPABASE_URL}/auth/v1/authorize?${params.toString()}`;
}

export async function signInWithGoogle({ dryRun = false, redirectTo } = {}) {
  if (!isCloudConfigured()) {
    return { ok: false, unconfigured: true };
  }
  const url = await buildGoogleOAuthUrl({ redirectTo });
  if (dryRun) {
    return { ok: true, url };
  }
  window.location.assign(url);
  return { ok: true, url };
}

export async function signInWithEmailPassword(email, password) {
  if (!isCloudConfigured()) {
    return { ok: false, unconfigured: true, error: 'Supabase no configurado.' };
  }
  const { SUPABASE_URL } = getCloudConfig();
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: buildAuthHeaders(),
      body: JSON.stringify({
        email: String(email || '').trim().toLowerCase(),
        password: String(password || '')
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      return {
        ok: false,
        error: mapSupabaseAuthError(data.error_description || data.msg || data.message || data.error)
      };
    }
    const session = saveCloudSession(data);
    const profile = extractUserProfile(session.user);
    return { ok: true, session, user: session.user, profile };
  } catch (_err) {
    return { ok: false, error: 'Error de conexión con Supabase. Revisa tu internet.' };
  }
}

export async function signUpWithEmailPassword(email, password, fullName = '') {
  if (!isCloudConfigured()) {
    return { ok: false, unconfigured: true, error: 'Supabase no configurado.' };
  }
  const { SUPABASE_URL } = getCloudConfig();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(fullName || '').trim() || cleanEmail.split('@')[0] || 'Estudiante';
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
      method: 'POST',
      headers: buildAuthHeaders(),
      body: JSON.stringify({
        email: cleanEmail,
        password: String(password || ''),
        data: {
          full_name: cleanName,
          name: cleanName
        }
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        error: mapSupabaseAuthError(data.error_description || data.msg || data.message || data.error)
      };
    }
    if (data.access_token) {
      const session = saveCloudSession(data);
      const profile = extractUserProfile(session.user);
      return { ok: true, session, user: session.user, profile, needsEmailConfirmation: false };
    }
    return {
      ok: true,
      session: null,
      user: data.user || null,
      profile: null,
      needsEmailConfirmation: true
    };
  } catch (_err) {
    return { ok: false, error: 'Error de conexión al crear la cuenta.' };
  }
}

export async function refreshCloudSession(existingSession = null) {
  const sess = existingSession || getCloudSession();
  if (!isCloudConfigured() || !sess || !sess.refresh_token) return null;
  const { SUPABASE_URL } = getCloudConfig();
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: buildAuthHeaders(),
      body: JSON.stringify({ refresh_token: sess.refresh_token })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      clearCloudSession();
      return null;
    }
    return saveCloudSession(data);
  } catch (_err) {
    return sess;
  }
}

async function ensureValidAccessToken() {
  if (!isCloudConfigured()) return '';
  let sess = getCloudSession();
  if (!sess) return '';
  const nowSec = Math.floor(Date.now() / 1000);
  if (sess.expires_at && sess.expires_at - nowSec < 60 && sess.refresh_token) {
    sess = await refreshCloudSession(sess);
  }
  return sess && sess.access_token ? sess.access_token : '';
}

async function exchangePkceCode(code) {
  const { SUPABASE_URL } = getCloudConfig();
  const codeVerifier = readAndClearPkceVerifier();
  if (!codeVerifier) {
    return { ok: false, error: 'La sesión de verificación de Google expiró. Intenta nuevamente.' };
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=pkce`, {
      method: 'POST',
      headers: buildAuthHeaders(),
      body: JSON.stringify({
        auth_code: code,
        code_verifier: codeVerifier
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      return {
        ok: false,
        error: mapSupabaseAuthError(data.error_description || data.msg || data.message || data.error)
      };
    }
    const session = saveCloudSession(data);
    return { ok: true, session, user: session.user, profile: extractUserProfile(session.user) };
  } catch (_err) {
    return { ok: false, error: 'No se pudo completar el inicio de sesión con Google.' };
  }
}

async function fetchUserByAccessToken(accessToken) {
  const { SUPABASE_URL } = getCloudConfig();
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      method: 'GET',
      headers: buildAuthHeaders(accessToken)
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (_err) {
    return null;
  }
}

function cleanAuthUrl(preserveHash = false) {
  try {
    const nextUrl = preserveHash
      ? `${window.location.pathname}${window.location.hash || ''}`
      : window.location.pathname;
    window.history.replaceState(window.history.state || null, '', nextUrl);
  } catch (_err) {}
}

/**
 * Inicializa Auth al arranque ANTES de loadAuthSession() / syncHistory(),
 * para capturar ?code=... de OAuth PKCE antes de que la app modifique el historial.
 */
export async function initCloudAuth() {
  if (!isCloudConfigured()) {
    return {
      configured: false,
      session: null,
      user: null,
      profile: null,
      justSignedIn: false,
      authError: ''
    };
  }

  // 1) Revisar errores o ?code= en query string (OAuth PKCE callback)
  const searchParams = new URLSearchParams(window.location.search || '');
  const oauthError = searchParams.get('error_description') || searchParams.get('error');
  if (oauthError) {
    cleanAuthUrl(true);
    return {
      configured: true,
      session: getCloudSession(),
      user: getCloudUser(),
      profile: extractUserProfile(getCloudUser()),
      justSignedIn: false,
      authError: mapSupabaseAuthError(oauthError)
    };
  }

  const pkceCode = searchParams.get('code');
  if (pkceCode) {
    const exchanged = await exchangePkceCode(pkceCode);
    cleanAuthUrl(false);
    if (exchanged.ok) {
      return {
        configured: true,
        session: exchanged.session,
        user: exchanged.user,
        profile: exchanged.profile,
        justSignedIn: true,
        authError: ''
      };
    }
    return {
      configured: true,
      session: null,
      user: null,
      profile: null,
      justSignedIn: false,
      authError: exchanged.error || 'No se pudo iniciar sesión con Google.'
    };
  }

  // 2) Fallback por si Supabase redirige con tokens implícitos en el hash (#access_token=...)
  const rawHash = String(window.location.hash || '');
  if (rawHash.includes('access_token=')) {
    const hashParams = new URLSearchParams(rawHash.replace(/^#/, ''));
    const accessToken = hashParams.get('access_token');
    const refreshToken = hashParams.get('refresh_token') || '';
    const expiresIn = Number(hashParams.get('expires_in')) || 3600;
    cleanAuthUrl(false);
    if (accessToken) {
      const user = await fetchUserByAccessToken(accessToken);
      if (user && user.id) {
        const session = saveCloudSession({
          access_token: accessToken,
          refresh_token: refreshToken,
          expires_in: expiresIn,
          user
        });
        return {
          configured: true,
          session,
          user,
          profile: extractUserProfile(user),
          justSignedIn: true,
          authError: ''
        };
      }
    }
  }

  // 3) Revalidar sesión existente en localStorage
  let sess = getCloudSession();
  if (!sess) {
    return {
      configured: true,
      session: null,
      user: null,
      profile: null,
      justSignedIn: false,
      authError: ''
    };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (sess.expires_at && sess.expires_at - nowSec < 60 && sess.refresh_token) {
    sess = await refreshCloudSession(sess);
  }

  if (sess && sess.access_token && !sess.user) {
    const user = await fetchUserByAccessToken(sess.access_token);
    if (user && user.id) {
      sess = saveCloudSession({ ...sess, user });
    }
  }

  return {
    configured: true,
    session: sess,
    user: (sess && sess.user) || null,
    profile: extractUserProfile(sess && sess.user),
    justSignedIn: false,
    authError: ''
  };
}

export async function signOutCloud() {
  const sess = getCloudSession();
  if (isCloudConfigured() && sess && sess.access_token) {
    const { SUPABASE_URL } = getCloudConfig();
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: buildAuthHeaders(sess.access_token)
      });
    } catch (_err) {}
  }
  clearCloudSession();
}

// ==========================================================================
// SINCRONIZACIÓN DE PERFIL, INTENTOS Y PANEL DOCENTE (PostgREST + RLS)
// ==========================================================================

function formatFallbackDate(isoOrTimestamp) {
  const d = isoOrTimestamp ? new Date(isoOrTimestamp) : new Date();
  if (Number.isNaN(d.getTime())) return '';
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${days[d.getDay()]} ${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function mapCloudAttemptToLocal(row) {
  if (!row || !row.id) return null;
  const dateLabel = row.date_label || formatFallbackDate(row.iso_date || row.created_at);
  return {
    id: String(row.id),
    axisId: row.axis_id || null,
    scopeKey: row.scope_key || '',
    title: row.title || 'Evaluación PAES M1',
    isEnsayo: Boolean(row.is_ensayo),
    isMixedAxes: Boolean(row.is_mixed_axes || String(row.scope_key || '').startsWith('mixed:')),
    ensayoId: row.ensayo_id || null,
    score: Number(row.score) || 100,
    percentage: Number(row.percentage) || 0,
    nivel: row.nivel || '',
    correct: Number(row.correct) || 0,
    wrong: Number(row.wrong) || 0,
    omitted: Number(row.omitted) || 0,
    total: Number(row.total) || 0,
    elapsedSeconds: Number(row.elapsed_seconds) || 0,
    date: dateLabel,
    isoDate: row.iso_date || (row.created_at ? String(row.created_at).slice(0, 10) : ''),
    questionIds: Array.isArray(row.question_ids) ? row.question_ids : [],
    userAnswers: row.user_answers && typeof row.user_answers === 'object' ? row.user_answers : {},
    scoreData:
      row.score_data && typeof row.score_data === 'object'
        ? row.score_data
        : {
            score: Number(row.score) || 100,
            percentage: Number(row.percentage) || 0,
            nivel: row.nivel || ''
          }
  };
}

export async function pullOwnCloudData() {
  const token = await ensureValidAccessToken();
  const user = getCloudUser();
  if (!token || !user || !user.id) return null;
  const { SUPABASE_URL } = getCloudConfig();

  try {
    const [profRes, attRes] = await Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/sigma_profiles?user_id=eq.${encodeURIComponent(user.id)}&select=*&limit=1`, {
        headers: buildAuthHeaders(token)
      }),
      fetch(
        `${SUPABASE_URL}/rest/v1/sigma_attempts?user_id=eq.${encodeURIComponent(user.id)}&select=*&order=created_at.desc&limit=40`,
        { headers: buildAuthHeaders(token) }
      )
    ]);

    const profRows = profRes.ok ? await profRes.json() : [];
    const attRows = attRes.ok ? await attRes.json() : [];
    return {
      profile: Array.isArray(profRows) && profRows.length ? profRows[0] : null,
      attempts: Array.isArray(attRows) ? attRows.map(mapCloudAttemptToLocal).filter(Boolean) : []
    };
  } catch (_err) {
    return null;
  }
}

export async function pushProfileToCloud(identity, progressSnapshot) {
  const token = await ensureValidAccessToken();
  const user = getCloudUser();
  if (!token || !user || !user.id) return false;
  const { SUPABASE_URL } = getCloudConfig();

  const authInfo = identity || {};
  const prog = progressSnapshot || {};
  const row = {
    user_id: user.id,
    email: String(authInfo.email || user.email || '').trim().toLowerCase(),
    full_name: String(authInfo.studentName || 'Estudiante').trim(),
    avatar_url: String(authInfo.avatarUrl || ''),
    initial: String(authInfo.initial || String(authInfo.studentName || 'E').charAt(0).toUpperCase()),
    avatar_color: String(authInfo.avatarColor || '#1A73E8'),
    auth_provider: String(authInfo.authProvider || 'google'),
    course: 'IV° Medio A',
    studied_chapters: prog.studiedChapters && typeof prog.studiedChapters === 'object' ? prog.studiedChapters : {},
    answered_items: prog.answeredItems && typeof prog.answeredItems === 'object' ? prog.answeredItems : {},
    seen_by_scope: prog.seenByScope && typeof prog.seenByScope === 'object' ? prog.seenByScope : {},
    total_answered: Number(prog.totalAnswered) || 0,
    last_practice: prog.lastPractice || null,
    last_active: (prog.lastPractice && prog.lastPractice.date) || formatFallbackDate(),
    updated_at: new Date().toISOString()
  };

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sigma_profiles?on_conflict=user_id`, {
      method: 'POST',
      headers: {
        ...buildAuthHeaders(token),
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(row)
    });
    return res.ok;
  } catch (_err) {
    return false;
  }
}

export async function pushAttemptToCloud(attemptRecord) {
  if (!attemptRecord || !attemptRecord.id) return false;
  const token = await ensureValidAccessToken();
  const user = getCloudUser();
  if (!token || !user || !user.id) return false;
  const { SUPABASE_URL } = getCloudConfig();

  const row = {
    user_id: user.id,
    id: String(attemptRecord.id),
    title: String(attemptRecord.title || ''),
    scope_key: String(attemptRecord.scopeKey || ''),
    axis_id: attemptRecord.axisId || null,
    is_ensayo: Boolean(attemptRecord.isEnsayo),
    is_mixed_axes: Boolean(
      attemptRecord.isMixedAxes || String(attemptRecord.scopeKey || '').startsWith('mixed:')
    ),
    ensayo_id: attemptRecord.ensayoId || null,
    score: Number(attemptRecord.score) || 100,
    percentage: Number(attemptRecord.percentage) || 0,
    nivel: String(attemptRecord.nivel || ''),
    correct: Number(attemptRecord.correct) || 0,
    wrong: Number(attemptRecord.wrong) || 0,
    omitted: Number(attemptRecord.omitted) || 0,
    total: Number(attemptRecord.total) || 0,
    elapsed_seconds: Number(attemptRecord.elapsedSeconds) || 0,
    date_label: String(attemptRecord.date || ''),
    iso_date: String(attemptRecord.isoDate || new Date().toISOString().slice(0, 10)),
    question_ids: Array.isArray(attemptRecord.questionIds) ? attemptRecord.questionIds : [],
    user_answers:
      attemptRecord.userAnswers && typeof attemptRecord.userAnswers === 'object'
        ? attemptRecord.userAnswers
        : {},
    score_data: attemptRecord.scoreData || null,
    created_at: new Date().toISOString()
  };

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sigma_attempts?on_conflict=user_id,id`, {
      method: 'POST',
      headers: {
        ...buildAuthHeaders(token),
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(row)
    });
    return res.ok;
  } catch (_err) {
    return false;
  }
}

function stableColorFromId(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return GOOGLE_AVATAR_COLORS[(h >>> 0) % GOOGLE_AVATAR_COLORS.length];
}

export async function fetchAllCloudStudentsForTeacher() {
  const token = await ensureValidAccessToken();
  const user = getCloudUser();
  if (!token || !user || !isAuthorizedTeacher(user.email)) return [];
  const { SUPABASE_URL } = getCloudConfig();

  try {
    const [profRes, attRes] = await Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/sigma_profiles?select=*&order=updated_at.desc&limit=200`, {
        headers: buildAuthHeaders(token)
      }),
      fetch(`${SUPABASE_URL}/rest/v1/sigma_attempts?select=*&order=created_at.desc&limit=1000`, {
        headers: buildAuthHeaders(token)
      })
    ]);

    if (!profRes.ok) return [];
    const profiles = await profRes.json();
    const rawAttempts = attRes.ok ? await attRes.json() : [];

    const attemptsByUser = new Map();
    for (const row of Array.isArray(rawAttempts) ? rawAttempts : []) {
      const uid = row && row.user_id;
      if (!uid) continue;
      const mapped = mapCloudAttemptToLocal(row);
      if (!mapped) continue;
      if (!attemptsByUser.has(uid)) attemptsByUser.set(uid, []);
      attemptsByUser.get(uid).push(mapped);
    }

    return (Array.isArray(profiles) ? profiles : []).map((prof) => {
      const uid = String(prof.user_id || '');
      const studentName = String(prof.full_name || prof.email || 'Estudiante').trim();
      const email = String(prof.email || '').trim().toLowerCase();
      const attempts = (attemptsByUser.get(uid) || []).slice(0, 40);
      const updatedMs = prof.updated_at ? Date.parse(prof.updated_at) || Date.now() : Date.now();

      return {
        studentId: `cloud-${uid}`,
        cloudUserId: uid,
        studentName,
        email,
        avatarUrl: String(prof.avatar_url || ''),
        authProvider: prof.auth_provider === 'email' ? 'email' : 'google',
        initial: String(prof.initial || studentName.charAt(0).toUpperCase() || 'E'),
        avatarColor: String(prof.avatar_color || stableColorFromId(uid)),
        course: String(prof.course || 'IV° Medio A'),
        registeredAt: updatedMs,
        lastActiveAt: updatedMs,
        lastActive: String(prof.last_active || (attempts[0] && attempts[0].date) || formatFallbackDate(updatedMs)),
        totalAnswered: Number(prof.total_answered) || 0,
        answeredItems:
          prof.answered_items && typeof prof.answered_items === 'object' ? prof.answered_items : {},
        studiedChapters:
          prof.studied_chapters && typeof prof.studied_chapters === 'object' ? prof.studied_chapters : {},
        attempts
      };
    });
  } catch (_err) {
    return [];
  }
}
