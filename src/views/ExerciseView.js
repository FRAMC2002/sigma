/**
 * Sigma PAES — Vista del Módulo de Ejercicios (Configurador + Rendición + Solucionario)
 */

import { icon } from '../components/Icons.js';
import { renderMathHtml } from '../utils/mathRenderer.js';
import { getScopeUnseenInfo } from '../utils/progressStore.js';
import { getTopicQuestions } from '../data/questionBank.js';
import { getEnsayoAxisBreakdown } from '../data/ensayos.js';

export const DEMRE_SECONDS_PER_QUESTION = 8400 / 65; // 2h 20m / 65 preguntas ≈ 129.23 s

export function getDemreBudgetSeconds(questionCount) {
  return Math.max(60, Math.round(questionCount * DEMRE_SECONDS_PER_QUESTION));
}

export function formatDurationLabel(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) return `${hrs} h ${mins} min`;
  if (mins > 0 && secs > 0) return `${mins} min ${secs} s`;
  if (mins > 0) return `${mins} min`;
  return `${secs} s`;
}

export function splitClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return {
    h: Math.floor(s / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60
  };
}

export function formatClock(totalSeconds) {
  const t = splitClock(totalSeconds);
  const pad = (n) => String(n).padStart(2, '0');
  return t.h > 0 ? `${t.h}:${pad(t.m)}:${pad(t.s)}` : `${pad(t.m)}:${pad(t.s)}`;
}

const RING_RADIUS = 28;
const RING_CIRC = 2 * Math.PI * RING_RADIUS;

function getTimerVisualState(session) {
  const isUntimed = session.timeMode === 'untimed';
  const clockVal = isUntimed ? session.elapsedSeconds : session.remainingSeconds;
  let tone = 'normal';
  if (!isUntimed) {
    if (session.remainingSeconds <= 60) tone = 'critical';
    else if (session.remainingSeconds <= 300) tone = 'warning';
  }

  const palette = isUntimed
    ? { h: '#16382C', m: '#A67C37', s: '#1B4D3E' }
    : tone === 'critical'
    ? { h: '#7D2638', m: '#7D2638', s: '#B91C1C' }
    : tone === 'warning'
    ? { h: '#9E6B24', m: '#B45309', s: '#D97706' }
    : { h: '#16382C', m: '#A67C37', s: '#1B4D3E' };

  const t = splitClock(clockVal);
  const maxHours = isUntimed
    ? Math.max(1, Math.ceil((clockVal + 1) / 3600))
    : Math.max(1, Math.ceil((session.budgetSeconds || 60) / 3600));

  const elapsedPct =
    !isUntimed && session.budgetSeconds > 0
      ? Math.min(100, Math.max(0, ((session.budgetSeconds - session.remainingSeconds) / session.budgetSeconds) * 100))
      : 0;

  return { isUntimed, clockVal, tone, palette, t, maxHours, elapsedPct };
}

function renderTimeRing(key, label, value, max, color) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const offset = RING_CIRC * (1 - ratio);
  return `
    <div class="timer-ring-box">
      <svg class="timer-ring-svg" viewBox="0 0 68 68" aria-hidden="true">
        <circle class="timer-ring-track" cx="34" cy="34" r="${RING_RADIUS}"></circle>
        <circle
          class="timer-ring-progress"
          data-timer-ring="${key}"
          cx="34"
          cy="34"
          r="${RING_RADIUS}"
          stroke="${color}"
          stroke-dasharray="${RING_CIRC.toFixed(2)}"
          stroke-dashoffset="${offset.toFixed(2)}"
        ></circle>
      </svg>
      <div class="timer-ring-center">
        <span class="timer-ring-val tabular-nums" data-timer-val="${key}">${String(value).padStart(2, '0')}</span>
        <span class="timer-ring-lbl">${label}</span>
      </div>
    </div>
  `;
}

/**
 * Actualiza solo el DOM del cronómetro cada segundo (animación fluida sin parpadeo).
 */
export function updateTimerDom(session) {
  if (!session || session.phase !== 'active') return;
  const vis = getTimerVisualState(session);

  // Actualizar TODOS los indicadores de tono y reloj numérico (barra fija superior + cabecera pregunta + panel lateral)
  document.querySelectorAll('[data-timer-tone]').forEach((el) => {
    el.classList.remove('is-normal', 'is-warning', 'is-critical');
    el.classList.add(`is-${vis.tone}`);
  });

  if (session.timerHidden) return;

  const clockStr = formatClock(vis.clockVal);
  document.querySelectorAll('[data-timer-clock]').forEach((el) => {
    el.textContent = clockStr;
  });

  const panel = document.getElementById('sigma-timer-panel');
  if (!panel) return;

  const rings = [
    { key: 'h', val: vis.t.h, max: vis.maxHours, color: vis.palette.h },
    { key: 'm', val: vis.t.m, max: 60, color: vis.palette.m },
    { key: 's', val: vis.t.s, max: 60, color: vis.palette.s }
  ];

  for (const r of rings) {
    const circle = panel.querySelector(`[data-timer-ring="${r.key}"]`);
    const valEl = panel.querySelector(`[data-timer-val="${r.key}"]`);
    if (circle) {
      const ratio = r.max > 0 ? Math.max(0, Math.min(1, r.val / r.max)) : 0;
      const offset = RING_CIRC * (1 - ratio);
      circle.setAttribute('stroke-dashoffset', offset.toFixed(2));
      circle.setAttribute('stroke', r.color);
    }
    if (valEl) {
      valEl.textContent = String(r.val).padStart(2, '0');
    }
  }

  const barFill = panel.querySelector('[data-timer-bar]');
  if (barFill) {
    barFill.style.width = `${vis.elapsedPct.toFixed(2)}%`;
  }
}

/* ==========================================================================
   FASE 1: CONFIGURADOR ("Ejercicios · Eje de Números")
   ========================================================================== */
export function renderExerciseConfigView(state, axis, bankQuestions) {
  const cfg = state.exerciseConfig;
  const scopeMode = cfg.scopeMode || 'all'; // 'all' | 'topic'
  const selectedTopicId = cfg.topicId || (axis.subtopics[0] ? axis.subtopics[0].id : null);

  const activePool =
    scopeMode === 'all' ? bankQuestions : getTopicQuestions(bankQuestions, selectedTopicId);
  const maxQ = activePool.length;
  const minQ = maxQ >= 5 ? 5 : Math.max(1, maxQ);
  const chosenCount = Math.max(minQ, Math.min(maxQ, cfg.count || minQ));
  const sliderPct = maxQ > minQ ? ((chosenCount - minQ) / (maxQ - minQ)) * 100 : 100;

  const scopeKey = scopeMode === 'all' ? `axis:${axis.id}` : `topic:${selectedTopicId}`;
  const unseenInfo = getScopeUnseenInfo(activePool, scopeKey);
  const allUnseenInfo = getScopeUnseenInfo(bankQuestions, `axis:${axis.id}`);

  const topicCardsHtml = axis.subtopics
    .map((topic) => {
      const tPool = getTopicQuestions(bankQuestions, topic.id);
      const tInfo = getScopeUnseenInfo(tPool, `topic:${topic.id}`);
      const isSelected = scopeMode === 'topic' && selectedTopicId === topic.id;
      return `
        <button
          type="button"
          class="topic-pick-card ${isSelected ? 'is-selected' : ''}"
          data-action="ex-pick-topic"
          data-topic="${topic.id}"
        >
          <span class="topic-pick-unit">${topic.unit}</span>
          <span class="topic-pick-title">${topic.title}</span>
          <span style="font-size:0.78rem; color:var(--text-secondary); line-height:1.4;">${topic.description}</span>
          <div class="topic-pick-meta">
            <span>${tPool.length} ${tPool.length === 1 ? 'pregunta' : 'preguntas'}</span>
            <span class="topic-pick-unseen">${tInfo.unseenCount} sin hacer</span>
          </div>
        </button>
      `;
    })
    .join('');

  const demreTimeStr = formatDurationLabel(getDemreBudgetSeconds(chosenCount));
  const fromEjercicios = state.resourceOriginSection === 'ejercicios';
  const configBreadcrumbHtml = fromEjercicios
    ? `<button type="button" class="breadcrumb-link" data-action="select-section" data-section="ejercicios">Ejercicios</button>
          <span>/</span>
          <span class="breadcrumb-current">${axis.title}</span>`
    : `<button type="button" class="breadcrumb-link" data-action="back-to-axis">${axis.title}</button>
          <span>/</span>
          <span class="breadcrumb-current">Ejercicios</span>`;
  const configBackBtnHtml = fromEjercicios
    ? `<button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="ejercicios">
          ${icon('arrowLeft', 15)}
          <span>Volver a Ejercicios</span>
        </button>`
    : `<button type="button" class="btn-interactive btn-outline" data-action="back-to-axis">
          ${icon('arrowLeft', 15)}
          <span>Volver a ${axis.title}</span>
        </button>`;

  return `
    <div class="view-enter">
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="inicio">Inicio</button>
          <span>/</span>
          ${configBreadcrumbHtml}
        </div>

        ${configBackBtnHtml}
      </div>

      <section class="ex-config-shell">
        <!-- Encabezado y modalidad (Conjunto vs Por tema) -->
        <div class="ex-config-card ${axis.theme}">
          <span class="axis-kicker" style="margin-bottom:0.45rem;">Eje ${axis.num} · Matemática M1</span>
          <h1 class="axis-hero-title" style="margin-bottom:0.25rem;">Ejercicios · Eje de ${axis.title}</h1>
          <p class="ex-config-sub">
            Elige si quieres practicar todo el eje en conjunto (incluyendo problemas integrados) o enfocarte en un tema específico. Las preguntas se mezclan aleatoriamente y no se repiten hasta completar el banco.
          </p>

          <div class="mode-toggle-grid">
            <button
              type="button"
              class="mode-option-card ${scopeMode === 'all' ? 'is-selected' : ''}"
              data-action="ex-scope-mode"
              data-mode="all"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Todo el Eje de ${axis.title}</span>
                <span class="mode-option-badge">${bankQuestions.length} disponibles</span>
              </div>
              <span class="mode-option-desc">
                Práctica conjunta con todos los temas y problemas integrados (${allUnseenInfo.unseenCount} pendientes sin repetir).
              </span>
            </button>

            <button
              type="button"
              class="mode-option-card ${scopeMode === 'topic' ? 'is-selected' : ''}"
              data-action="ex-scope-mode"
              data-mode="topic"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Por tema separado</span>
                <span class="mode-option-badge">${axis.subtopics.length} temas</span>
              </div>
              <span class="mode-option-desc">
                Enfócate en un tema específico del temario DEMRE o en Problemas Integrados.
              </span>
            </button>
          </div>

          ${
            scopeMode === 'topic'
              ? `<div class="topic-picker-grid">${topicCardsHtml}</div>`
              : ''
          }
        </div>

        <!-- Cantidad de preguntas (Deslizador) y Modo de Tiempo -->
        <div class="ex-config-card">
          <h2 class="ex-config-title">Cantidad de preguntas y tiempo</h2>
          <p class="ex-config-sub">Desliza para elegir cuántas preguntas resolverás en esta sesión.</p>

          <div class="slider-panel" style="margin-bottom:1.15rem;">
            <div class="slider-header">
              <div>
                <div style="font-size:0.86rem; font-weight:700; color:var(--text-primary);">Cantidad de ejercicios</div>
                <div style="font-size:0.78rem; color:var(--text-muted);" id="ex-slider-time-hint">
                  Tiempo DEMRE estimado: <strong>${demreTimeStr}</strong> (≈ 2 min 9 s por pregunta)
                </div>
              </div>
              <div class="slider-value-pill tabular-nums" id="ex-slider-pill">
                <span id="ex-slider-val">${chosenCount}</span>
                <span class="unit">${chosenCount === 1 ? 'pregunta' : 'preguntas'}</span>
              </div>
            </div>

            <input
              type="range"
              id="ex-count-slider"
              class="sigma-range"
              min="${minQ}"
              max="${Math.max(minQ, maxQ)}"
              step="1"
              value="${chosenCount}"
              ${maxQ <= minQ ? 'disabled' : ''}
              style="background: linear-gradient(90deg, #16382C ${sliderPct}%, #EAE2D3 ${sliderPct}%);"
              aria-label="Cantidad de preguntas"
            />

            <div class="slider-ticks">
              <span>Mín: ${minQ}</span>
              <span>${maxQ > minQ ? Math.round((minQ + maxQ) / 2) : maxQ}</span>
              <span>Máx disponible: ${maxQ}</span>
            </div>
          </div>

          <div class="mode-toggle-grid" style="margin-bottom:1.25rem;">
            <button
              type="button"
              class="mode-option-card ${cfg.timeMode === 'timed' ? 'is-selected' : ''}"
              data-action="ex-time-mode"
              data-timemode="timed"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Con tiempo DEMRE</span>
                <span class="mode-option-badge" id="ex-demre-badge">${demreTimeStr}</span>
              </div>
              <span class="mode-option-desc">
                Cuenta regresiva oficial proporcional (puedes ocultarla o pausarla en cualquier momento).
              </span>
            </button>

            <button
              type="button"
              class="mode-option-card ${cfg.timeMode === 'untimed' ? 'is-selected' : ''}"
              data-action="ex-time-mode"
              data-timemode="untimed"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Sin tiempo (libre)</span>
                <span class="mode-option-badge">Sin límite</span>
              </div>
              <span class="mode-option-desc">
                Resuelve con calma sin cierre automático; el cronómetro libre registra tu tiempo opcionalmente.
              </span>
            </button>
          </div>

          <div class="config-footer-bar">
            <div class="unseen-status-note">
              ${
                unseenInfo.unseenCount > 0
                  ? `Quedan <strong>${unseenInfo.unseenCount} de ${unseenInfo.total}</strong> preguntas nuevas sin responder en esta selección.`
                  : `Ya completaste todas las preguntas de esta selección. Al iniciar comenzará una nueva ronda aleatoria.`
              }
            </div>

            <button
              type="button"
              class="btn-interactive btn-primary"
              data-action="ex-start"
              ${maxQ === 0 ? 'disabled' : ''}
            >
              <span>Comenzar práctica (${chosenCount})</span>
              ${icon('arrowRight', 17, 'arrow-shift')}
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
}

/* ==========================================================================
   FASE 1B: CONFIGURADOR MULTIEJE ("Práctica Combinada · Múltiples Ejes M1")
   ========================================================================== */
export function renderMixedExerciseConfigView(state, axes = [], banksByAxis = {}) {
  const cfg = state.mixedExerciseConfig || {
    selectedAxes: axes.map((a) => a.id),
    count: 15,
    balanceMode: 'balanced',
    timeMode: 'timed'
  };
  const selectedIds = Array.isArray(cfg.selectedAxes)
    ? cfg.selectedAxes.filter((id) => axes.some((a) => a.id === id))
    : [];
  const selectedSet = new Set(selectedIds);
  const allSelected = axes.length > 0 && selectedIds.length === axes.length;

  const combinedPool = selectedIds.flatMap((id) => banksByAxis[id] || []);
  const sortedKey = [...selectedIds].sort().join('+');
  const scopeKey = `mixed:${sortedKey || 'none'}`;
  const unseenInfo = combinedPool.length
    ? getScopeUnseenInfo(combinedPool, scopeKey)
    : { total: 0, unseenCount: 0, seenCount: 0 };

  const maxQ = combinedPool.length;
  const minQ = maxQ >= 5 ? 5 : Math.max(1, maxQ);
  const chosenCount = maxQ > 0 ? Math.max(minQ, Math.min(maxQ, cfg.count || Math.min(15, maxQ))) : 0;
  const sliderPct = maxQ > minQ ? ((chosenCount - minQ) / (maxQ - minQ)) * 100 : 100;
  const demreTimeStr = maxQ > 0 ? formatDurationLabel(getDemreBudgetSeconds(chosenCount)) : '—';

  const axisToggleCardsHtml = axes
    .map((axis) => {
      const pool = banksByAxis[axis.id] || [];
      const axUnseen = getScopeUnseenInfo(pool, `axis:${axis.id}`);
      const isSelected = selectedSet.has(axis.id);
      return `
        <button
          type="button"
          class="mixed-axis-toggle-card ${axis.theme} ${isSelected ? 'is-selected' : ''}"
          data-action="ex-mixed-toggle-axis"
          data-axis="${axis.id}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          <div class="mixed-axis-card-head">
            <div class="mixed-axis-title-group">
              <span class="mixed-axis-icon">${icon(axis.icon, 18)}</span>
              <div>
                <span class="mixed-axis-kicker">Eje ${axis.num}</span>
                <div class="mixed-axis-title">${axis.title}</div>
              </div>
            </div>
            <span class="mixed-axis-check" aria-hidden="true">${isSelected ? icon('check', 14) : ''}</span>
          </div>
          <p class="mixed-axis-topics">${axis.topics}</p>
          <div class="mixed-axis-meta tabular-nums">
            <span>${pool.length} preguntas</span>
            <span class="mixed-axis-unseen">${axUnseen.unseenCount} sin hacer</span>
          </div>
        </button>
      `;
    })
    .join('');

  const presets = [10, 15, 20, 30, 65];
  const presetsHtml = presets
    .map((n) => {
      const disabled = n > maxQ || maxQ === 0;
      const isActive = !disabled && chosenCount === n;
      return `
        <button
          type="button"
          class="slider-preset-btn tabular-nums ${isActive ? 'is-active' : ''}"
          data-action="ex-mixed-preset-count"
          data-count="${n}"
          ${disabled ? 'disabled' : ''}
        >${n} preg.</button>
      `;
    })
    .join('');

  const selectionSummaryText =
    selectedIds.length === 0
      ? 'Selecciona al menos 1 eje temático para comenzar.'
      : `${selectedIds.length} ${selectedIds.length === 1 ? 'eje seleccionado' : 'ejes seleccionados'} · ${maxQ} preguntas disponibles · ${unseenInfo.unseenCount} sin hacer`;

  return `
    <div class="view-enter">
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="inicio">Inicio</button>
          <span>/</span>
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="ejercicios">Ejercicios</button>
          <span>/</span>
          <span class="breadcrumb-current">Práctica Combinada</span>
        </div>

        <button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="ejercicios">
          ${icon('arrowLeft', 15)}
          <span>Volver a Ejercicios</span>
        </button>
      </div>

      <section class="ex-config-shell">
        <div class="ex-config-card theme-emerald">
          <span class="axis-kicker" style="margin-bottom:0.45rem;">Entrenamiento Integral · Matemática M1</span>
          <h1 class="axis-hero-title" style="margin-bottom:0.25rem;">Práctica Combinada de Ejes</h1>
          <p class="ex-config-sub">
            Elige libremente qué ejes temáticos quieres combinar en una misma tanda. Al finalizar recibirás tu puntaje PAES, el <strong>desglose por eje temático</strong> y el solucionario paso a paso en PDF.
          </p>

          <div class="mixed-axes-toolbar">
            <span class="mixed-summary-pill tabular-nums" id="ex-mixed-summary">${selectionSummaryText}</span>
            <button
              type="button"
              class="btn-interactive btn-outline mixed-select-all-btn"
              data-action="ex-mixed-select-all"
              ${allSelected ? 'disabled' : ''}
            >
              ${icon('check', 14)}
              <span>${allSelected ? '4 ejes seleccionados' : 'Seleccionar los 4 ejes'}</span>
            </button>
          </div>

          <div class="mixed-axes-grid">
            ${axisToggleCardsHtml}
          </div>
        </div>

        <div class="ex-config-card">
          <h2 class="ex-config-title">Cantidad, distribución y tiempo</h2>
          <p class="ex-config-sub">Ajusta el largo de la sesión, cómo se mezclan los ejes y si deseas usar cronómetro proporcional DEMRE.</p>

          <div class="slider-panel" style="margin-bottom:1.15rem;">
            <div class="slider-header">
              <div>
                <div style="font-size:0.86rem; font-weight:700; color:var(--text-primary);">Cantidad de ejercicios combinados</div>
                <div style="font-size:0.78rem; color:var(--text-muted);" id="ex-slider-time-hint">
                  ${maxQ > 0 ? `Tiempo DEMRE estimado: <strong>${demreTimeStr}</strong> (≈ 2 min 9 s por pregunta)` : 'Selecciona al menos un eje para habilitar el deslizador.'}
                </div>
              </div>
              <div class="slider-value-pill tabular-nums" id="ex-slider-pill">
                <span id="ex-slider-val">${chosenCount}</span>
                <span class="unit">${chosenCount === 1 ? 'pregunta' : 'preguntas'}</span>
              </div>
            </div>

            <input
              type="range"
              id="ex-count-slider"
              class="sigma-range"
              min="${minQ}"
              max="${Math.max(minQ, maxQ)}"
              step="1"
              value="${chosenCount || minQ}"
              ${maxQ <= minQ ? 'disabled' : ''}
              style="background: linear-gradient(90deg, #16382C ${sliderPct}%, #EAE2D3 ${sliderPct}%);"
              aria-label="Cantidad de preguntas combinadas"
            />

            <div class="slider-ticks">
              <span>Mín: ${maxQ > 0 ? minQ : 0}</span>
              <span>${maxQ > minQ ? Math.round((minQ + maxQ) / 2) : maxQ}</span>
              <span>Máx disponible: ${maxQ}</span>
            </div>

            <div class="slider-presets-row" aria-label="Atajos de cantidad">
              ${presetsHtml}
            </div>
          </div>

          <span class="config-label" style="display:block; margin-bottom:0.45rem;">1. Distribución entre ejes seleccionados</span>
          <div class="mode-toggle-grid" style="margin-bottom:1.15rem;">
            <button
              type="button"
              class="mode-option-card ${cfg.balanceMode !== 'random' ? 'is-selected' : ''}"
              data-action="ex-mixed-balance"
              data-balance="balanced"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Distribución equilibrada <span class="mode-rec-tag">Recomendado</span></span>
                <span class="mode-option-badge">Equitativa</span>
              </div>
              <span class="mode-option-desc">
                Reparte las preguntas equitativamente entre los ejes marcados y mezcla el orden final.
              </span>
            </button>

            <button
              type="button"
              class="mode-option-card ${cfg.balanceMode === 'random' ? 'is-selected' : ''}"
              data-action="ex-mixed-balance"
              data-balance="random"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Aleatorio puro</span>
                <span class="mode-option-badge">Libre</span>
              </div>
              <span class="mode-option-desc">
                Une todo el banco de los ejes seleccionados y sortea preguntas sin cuota fija por eje.
              </span>
            </button>
          </div>

          <span class="config-label" style="display:block; margin-bottom:0.45rem;">2. Modo de tiempo</span>
          <div class="mode-toggle-grid" style="margin-bottom:1.25rem;">
            <button
              type="button"
              class="mode-option-card ${cfg.timeMode === 'timed' ? 'is-selected' : ''}"
              data-action="ex-mixed-time-mode"
              data-timemode="timed"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Con tiempo DEMRE <span class="mode-rec-tag">Recomendado</span></span>
                <span class="mode-option-badge" id="ex-demre-badge">${demreTimeStr}</span>
              </div>
              <span class="mode-option-desc">
                Cuenta regresiva proporcional oficial (puedes pausarla u ocultarla cuando lo necesites).
              </span>
            </button>

            <button
              type="button"
              class="mode-option-card ${cfg.timeMode === 'untimed' ? 'is-selected' : ''}"
              data-action="ex-mixed-time-mode"
              data-timemode="untimed"
            >
              <div class="mode-option-top">
                <span class="mode-option-title">Sin tiempo (libre)</span>
                <span class="mode-option-badge">Sin límite</span>
              </div>
              <span class="mode-option-desc">
                Entrena sin cierre automático; registra tu tiempo para consultar en Mi Progreso.
              </span>
            </button>
          </div>

          <div class="config-footer-bar">
            <div class="unseen-status-note">
              ${
                maxQ === 0
                  ? 'Marca al menos un eje temático arriba para habilitar tu práctica combinada.'
                  : unseenInfo.unseenCount > 0
                  ? `Quedan <strong>${unseenInfo.unseenCount} de ${unseenInfo.total}</strong> preguntas nuevas sin responder en esta combinación.`
                  : `Ya completaste todas las preguntas de esta combinación. Al iniciar comenzará una nueva ronda aleatoria.`
              }
            </div>

            <button
              type="button"
              class="btn-interactive btn-primary"
              data-action="ex-mixed-start"
              ${selectedIds.length === 0 || maxQ === 0 ? 'disabled' : ''}
            >
              <span>Comenzar práctica combinada (${chosenCount})</span>
              ${icon('arrowRight', 17, 'arrow-shift')}
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderOptionBody(opt) {
  const parts = [];
  if (opt.texto && String(opt.texto).trim()) {
    parts.push(`<span class="option-text">${renderMathHtml(opt.texto)}</span>`);
  }
  if (opt.imagen_url) {
    parts.push(`<img src="${opt.imagen_url}" alt="Alternativa ${opt.id}" class="option-img" />`);
  }
  return parts.join('');
}

/* ==========================================================================
   FASE 2: RENDICIÓN ACTIVA (CRONÓMETRO ANIMADO + TACHADO + NAVEGACIÓN)
   ========================================================================== */
export function renderExerciseActiveView(state, axis) {
  const session = state.exerciseSession;
  const q = session.questions[session.currentIndex];
  const total = session.questions.length;
  const currentNum = session.currentIndex + 1;
  const selectedAns = session.answers[q.id] || null;
  const struckSet = new Set(session.struck[q.id] || []);
  const isFlagged = Boolean(session.flagged[q.id]);
  const answeredCount = Object.keys(session.answers).length;

  const vis = getTimerVisualState(session);

  const optionsHtml = (q.opciones || [])
    .map((opt) => {
      const isSelected = selectedAns === opt.id;
      const isStruck = struckSet.has(opt.id);
      return `
        <div class="option-row">
          <button
            type="button"
            class="option-btn ${isSelected ? 'is-selected' : ''} ${isStruck ? 'is-struck' : ''}"
            data-action="ex-select-option"
            data-option="${opt.id}"
          >
            <span class="option-letter">${opt.id}</span>
            <span class="option-body">${renderOptionBody(opt)}</span>
          </button>
          <button
            type="button"
            class="strike-btn ${isStruck ? 'is-active' : ''}"
            data-action="ex-toggle-strike"
            data-option="${opt.id}"
            title="${isStruck ? 'Restaurar alternativa' : 'Tachar alternativa descartada'}"
            aria-label="Tachar alternativa ${opt.id}"
          >
            ${icon('close', 15)}
          </button>
        </div>
      `;
    })
    .join('');

  const paletteHtml = session.questions
    .map((item, idx) => {
      const cls = [
        'q-dot-btn',
        idx === session.currentIndex ? 'is-current' : '',
        session.answers[item.id] ? 'is-answered' : '',
        session.flagged[item.id] ? 'is-flagged' : ''
      ]
        .filter(Boolean)
        .join(' ');
      return `<button type="button" class="${cls}" data-action="ex-jump-q" data-index="${idx}">${idx + 1}</button>`;
    })
    .join('');

  const figHtml = q.figura_url
    ? `<div class="q-figure-box"><img src="${q.figura_url}" alt="Figura del ejercicio ${currentNum}" /></div>`
    : '';

  const timerBodyHtml = session.timerHidden
    ? `
      <div class="timer-hidden-box">
        <div class="timer-hidden-title">${vis.isUntimed ? 'Cronómetro oculto' : 'Cuenta regresiva oculta'}</div>
        <div class="timer-hidden-sub">
          ${
            vis.isUntimed
              ? 'Sin límite de tiempo · Pulsa "Mostrar" si quieres verlo.'
              : 'El tiempo sigue corriendo en silencio. Pulsa "Mostrar" para verlo.'
          }
        </div>
      </div>
    `
    : `
      <div class="timer-rings-row">
        ${renderTimeRing('h', 'Horas', vis.t.h, vis.maxHours, vis.palette.h)}
        ${renderTimeRing('m', 'Min', vis.t.m, 60, vis.palette.m)}
        ${renderTimeRing('s', 'Seg', vis.t.s, 60, vis.palette.s)}
      </div>
      ${
        !vis.isUntimed
          ? `<div class="timer-bar-track"><div class="timer-bar-fill" data-timer-bar style="width:${vis.elapsedPct.toFixed(2)}%"></div></div>`
          : ''
      }
      <div class="timer-clock-meta">
        <span data-timer-clock>${formatClock(vis.clockVal)}</span>
        <span>${vis.isUntimed ? 'Sin límite DEMRE' : `de ${formatDurationLabel(session.budgetSeconds)}`}</span>
      </div>
    `;

  const pauseModalHtml = session.isPaused
    ? `
      <div class="pause-overlay">
        <div class="pause-modal">
          <h3>${session.isEnsayo ? 'Ensayo en pausa' : 'Práctica en pausa'}</h3>
          <p>El cronómetro está detenido. Cuando estés listo, retoma exactamente donde quedaste.</p>
          <button type="button" class="btn-interactive btn-primary" style="width:100%;" data-action="ex-toggle-pause">
            ${icon('play', 16)}
            <span>${session.isEnsayo ? 'Reanudar ensayo' : 'Reanudar práctica'}</span>
          </button>
        </div>
      </div>
    `
    : '';

  return `
    <div class="view-enter">
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <span class="breadcrumb-current">${session.title}</span>
          <span>·</span>
          <span>${answeredCount} de ${total} respondidas</span>
        </div>

        <button type="button" class="btn-interactive btn-outline" data-action="ex-abort">
          <span>${session.isEnsayo ? 'Salir del ensayo' : 'Salir de la práctica'}</span>
        </button>
      </div>

      <div class="exam-layout">
        <!-- Escenario de Pregunta -->
        <section class="question-stage">
          <div class="q-meta-bar">
            <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
              <span class="q-counter-pill tabular-nums">Pregunta ${currentNum} / ${total}</span>
              ${
                !session.timerHidden
                  ? `<span class="q-inline-timer-pill tabular-nums is-${vis.tone}" data-timer-tone title="${vis.isUntimed ? 'Tiempo transcurrido' : 'Tiempo restante'}">
                      ${icon('timer', 14)}
                      <span data-timer-clock>${formatClock(vis.clockVal)}</span>
                    </span>`
                  : ''
              }
              <span class="q-subtema-tag">${session.isMixedAxes && q.eje ? `${q.eje} · ` : ''}${q.subtema || axis.title}</span>
            </div>

            <button type="button" class="q-flag-btn ${isFlagged ? 'is-flagged' : ''}" data-action="ex-toggle-flag">
              ${icon('flag', 14)}
              <span>${isFlagged ? 'Marcada para revisar' : 'Marcar duda'}</span>
            </button>
          </div>

          <div class="q-statement">
            ${renderMathHtml(q.enunciado)}
          </div>

          ${figHtml}

          <div class="options-stack">
            ${optionsHtml}
          </div>

          <div class="q-nav-footer">
            <button
              type="button"
              class="btn-interactive btn-outline"
              data-action="ex-prev"
              ${session.currentIndex === 0 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ''}
            >
              ${icon('arrowLeft', 15)}
              <span>Anterior</span>
            </button>

            <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
              ${
                session.currentIndex < total - 1
                  ? `<button type="button" class="btn-interactive btn-primary" data-action="ex-next">
                      <span>Siguiente</span>
                      ${icon('arrowRight', 15, 'arrow-shift')}
                    </button>`
                  : `<button type="button" class="btn-interactive btn-primary" data-action="ex-submit">
                      ${icon('check', 16)}
                      <span>Finalizar y ver solucionario</span>
                    </button>`
              }
            </div>
          </div>
        </section>

        <!-- Panel Lateral: Cronómetro Animado + Paleta -->
        <aside class="exam-aside">
          <div id="sigma-timer-panel" class="aside-panel is-${vis.tone}" data-timer-tone>
            <div class="aside-panel-head">
              <span class="aside-panel-title">${vis.isUntimed ? 'Cronómetro libre' : 'Tiempo restante'}</span>
              <div class="timer-actions">
                <button type="button" class="timer-mini-btn" data-action="ex-toggle-pause">
                  ${session.isPaused ? 'Reanudar' : 'Pausar'}
                </button>
                <button type="button" class="timer-mini-btn" data-action="ex-toggle-hide-timer">
                  ${session.timerHidden ? 'Mostrar' : 'Ocultar'}
                </button>
              </div>
            </div>
            ${timerBodyHtml}
          </div>

          <div class="aside-panel">
            <div class="aside-panel-head">
              <span class="aside-panel-title">Preguntas</span>
              <span class="tabular-nums" style="font-size:0.76rem; color:var(--text-muted); font-family:var(--font-mono);">${answeredCount}/${total}</span>
            </div>
            <div class="q-palette-grid">
              ${paletteHtml}
            </div>
            <button type="button" class="btn-interactive btn-primary" style="width:100%;" data-action="ex-submit">
              ${icon('check', 16)}
              <span>Enviar respuestas</span>
            </button>
          </div>
        </aside>
      </div>

      ${pauseModalHtml}
    </div>
  `;
}

/* ==========================================================================
   FASE 3: RESULTADOS + SOLUCIONARIO COMPLETO + EXPORTAR PDF
   ========================================================================== */
export function renderExerciseResultsView(state, axis) {
  const session = state.exerciseSession;
  const { questions, answers, scoreData, elapsedSeconds, reviewFilter = 'all', isExportingPdf } = session;

  const correct = questions.filter((q) => answers[q.id] === q.correcta).length;
  const wrong = questions.filter((q) => answers[q.id] && answers[q.id] !== q.correcta).length;
  const omitted = questions.length - correct - wrong;
  const timeFormatted = formatDurationLabel(elapsedSeconds);

  const filteredList = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      const a = answers[q.id];
      if (reviewFilter === 'correct') return a === q.correcta;
      if (reviewFilter === 'wrong') return Boolean(a) && a !== q.correcta;
      if (reviewFilter === 'omitted') return !a;
      return true;
    });

  const solCardsHtml =
    filteredList.length === 0
      ? `<div class="ex-config-card" style="text-align:center; color:var(--text-muted);">No hay preguntas en esta categoría.</div>`
      : filteredList
          .map(({ q, idx }) => {
            const userAns = answers[q.id];
            const isOk = userAns === q.correcta;
            const statusClass = !userAns ? 'is-omitted' : isOk ? 'is-correct' : 'is-wrong';
            const badgeClass = !userAns ? 'omit' : isOk ? 'ok' : 'err';
            const badgeText = !userAns
              ? `Omitida · Clave ${q.correcta}`
              : isOk
              ? `Correcta (${userAns})`
              : `Incorrecta · Marcaste ${userAns} · Clave ${q.correcta}`;

            const figHtml = q.figura_url
              ? `<div class="q-figure-box"><img src="${q.figura_url}" alt="Figura pregunta ${idx + 1}" /></div>`
              : '';

            const optsHtml = (q.opciones || [])
              .map((opt) => {
                const isKey = opt.id === q.correcta;
                const isUserWrong = userAns === opt.id && !isKey;
                return `
                  <div class="sol-opt-pill ${isKey ? 'is-key' : ''} ${isUserWrong ? 'is-user-wrong' : ''}">
                    <span class="option-letter" style="width:26px; height:26px; font-size:0.78rem;">${opt.id}</span>
                    <span class="option-body">${renderOptionBody(opt)}</span>
                  </div>
                `;
              })
              .join('');

            const stepsHtml = (q.desarrolloPasoAPaso || [])
              .map((step) => `<div class="sol-step-item">${renderMathHtml(step)}</div>`)
              .join('');

            const svgHtml = q.solucion_svg
              ? `<div class="sol-svg-box">${q.solucion_svg}</div>`
              : '';

            const tipHtml = q.demreTip
              ? `
                <div class="sol-tip-box">
                  <div class="sol-tip-label">Estrategia PAES y distractores</div>
                  <div>${renderMathHtml(q.demreTip)}</div>
                </div>
              `
              : '';

            return `
              <article class="sol-card ${statusClass}">
                <div class="sol-card-head">
                  <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
                    <span class="q-counter-pill tabular-nums">Pregunta ${idx + 1}</span>
                    <span class="q-subtema-tag">${session.isMixedAxes && q.eje ? `${q.eje} · ` : ''}${q.subtema || axis.title}</span>
                  </div>
                  <span class="sol-status-badge ${badgeClass}">${badgeText}</span>
                </div>

                <div class="q-statement">${renderMathHtml(q.enunciado)}</div>
                ${figHtml}

                <div class="sol-options-review">${optsHtml}</div>

                <div class="sol-steps-box">
                  <div class="sol-steps-title">Desarrollo paso a paso</div>
                  ${stepsHtml}
                  ${svgHtml}
                </div>

                ${tipHtml}
              </article>
            `;
          })
          .join('');

  const axisThemeMap = {
    'Números': 'theme-emerald',
    'Álgebra y Funciones': 'theme-burgundy',
    'Geometría': 'theme-amber',
    'Probabilidad y Estadística': 'theme-plum',
  };

  const breakdownHtml =
    session.isEnsayo || session.isMixedAxes
      ? (() => {
        const rows = getEnsayoAxisBreakdown(questions, answers).filter((r) => r.total > 0);
        const cards = rows
          .map((row) => {
            const pct = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
            const theme = axisThemeMap[row.axisName] || 'theme-emerald';
            return `
              <div class="axis-breakdown-card ${theme}">
                <div class="axis-breakdown-top">
                  <span class="axis-breakdown-name">${row.axisName}</span>
                  <span class="axis-breakdown-pct tabular-nums">${pct}%</span>
                </div>
                <div class="axis-breakdown-bar-track">
                  <div class="axis-breakdown-bar-fill" style="width:${pct}%"></div>
                </div>
                <div class="axis-breakdown-meta tabular-nums">
                  <span>${row.correct} de ${row.total} correctas</span>
                  <span>${row.answered} respondidas</span>
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <div class="axis-breakdown-block">
            <div class="axis-breakdown-title">Desglose por Eje Temático</div>
            <div class="axis-breakdown-grid">${cards}</div>
          </div>
        `;
      })()
    : '';

  const reviewOrigin = session.reviewOrigin || null; // 'progreso' | 'docente' | null
  const isDocenteReview = reviewOrigin === 'docente';
  const isProgresoReview = reviewOrigin === 'progreso';
  const isMixedAxes = Boolean(session.isMixedAxes);
  const fromEjercicios = !session.isEnsayo && !isMixedAxes && state.resourceOriginSection === 'ejercicios';

  const parentBreadcrumbBtn = isDocenteReview
    ? `<button type="button" class="breadcrumb-link" data-action="back-from-review">Panel Docente</button>`
    : isProgresoReview
    ? `<button type="button" class="breadcrumb-link" data-action="back-from-review">Mi Progreso</button>`
    : session.isEnsayo
    ? `<button type="button" class="breadcrumb-link" data-action="back-to-ensayos">Ensayos</button>`
    : isMixedAxes
    ? `<button type="button" class="breadcrumb-link" data-action="select-section" data-section="ejercicios">Ejercicios</button>
       <span>/</span>
       <button type="button" class="breadcrumb-link" data-action="ex-new-config">Práctica Combinada</button>`
    : fromEjercicios
    ? `<button type="button" class="breadcrumb-link" data-action="select-section" data-section="ejercicios">Ejercicios</button>`
    : `<button type="button" class="breadcrumb-link" data-action="back-to-axis">${axis.title}</button>`;

  const returnBottomBtn = isDocenteReview
    ? `<button type="button" class="btn-interactive btn-outline" data-action="back-from-review">
        ${icon('arrowLeft', 15)}
        <span>Volver al Panel Docente</span>
      </button>`
    : isProgresoReview
    ? `<button type="button" class="btn-interactive btn-outline" data-action="back-from-review">
        ${icon('arrowLeft', 15)}
        <span>Volver a Mi Progreso</span>
      </button>`
    : session.isEnsayo
    ? `<button type="button" class="btn-interactive btn-outline" data-action="back-to-ensayos">
        ${icon('arrowLeft', 15)}
        <span>Volver a Ensayos</span>
      </button>`
    : isMixedAxes || fromEjercicios
    ? `<button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="ejercicios">
        ${icon('arrowLeft', 15)}
        <span>Volver a Ejercicios</span>
      </button>`
    : `<button type="button" class="btn-interactive btn-outline" data-action="back-to-axis">
        ${icon('arrowLeft', 15)}
        <span>Volver a ${axis.title}</span>
      </button>`;

  const topRightActionBtn = isDocenteReview || isProgresoReview
    ? returnBottomBtn
    : `<button type="button" class="btn-interactive btn-outline" data-action="ex-new-config">
        ${icon('refresh', 15)}
        <span>${session.isEnsayo ? 'Nuevo ensayo' : isMixedAxes ? 'Nueva práctica combinada' : 'Nueva práctica'}</span>
      </button>`;

  const reviewBannerHtml = isDocenteReview
    ? `<div class="teacher-review-banner" role="note">
        ${icon('shield', 17)}
        <span>
          <strong>Revisión Docente · Estudiante: ${session.reviewStudentName || 'Estudiante'}</strong>
          ${session.reviewStudentEmail ? ` (${session.reviewStudentEmail})` : ''}
          ${session.reviewDate ? ` · Rendido el ${session.reviewDate}` : ''}
        </span>
      </div>`
    : isProgresoReview && session.reviewDate
    ? `<div class="teacher-review-banner is-student" role="note">
        ${icon('stats', 17)}
        <span><strong>Registro histórico de Mi Progreso</strong> · Rendido el ${session.reviewDate}</span>
      </div>`
    : '';

  return `
    <div class="view-enter">
      ${reviewBannerHtml}
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="inicio">Inicio</button>
          <span>/</span>
          ${parentBreadcrumbBtn}
          <span>/</span>
          <span class="breadcrumb-current">Solucionario</span>
        </div>

        ${topRightActionBtn}
      </div>

      <!-- Tarjeta Resumen de Resultados -->
      <section class="results-summary-card">
        <div class="results-top-row">
          <div>
            <span class="axis-kicker ${axis.theme}" style="margin-bottom:0.4rem;">Resultados · ${session.title}</span>
            <h1 class="axis-hero-title">Resumen y Solucionario</h1>
            <p style="font-size:0.88rem; color:var(--text-secondary); margin-top:0.2rem;">
              ${session.reviewStudentName ? `Estudiante: <strong>${session.reviewStudentName}</strong> · ` : ''}Nivel alcanzado: <strong>${scoreData.nivel}</strong> (${scoreData.percentage}% de logro)
            </p>
          </div>

          <div class="results-score-box">
            <span class="results-score-num tabular-nums">${scoreData.score}</span>
            <span class="results-score-label">pts PAES</span>
          </div>
        </div>

        <div class="results-kpi-grid">
          <div class="results-kpi">
            <div class="results-kpi-lbl">Correctas</div>
            <div class="results-kpi-val ok tabular-nums">${correct} / ${questions.length}</div>
          </div>
          <div class="results-kpi">
            <div class="results-kpi-lbl">Incorrectas</div>
            <div class="results-kpi-val err tabular-nums">${wrong}</div>
          </div>
          <div class="results-kpi">
            <div class="results-kpi-lbl">Omitidas</div>
            <div class="results-kpi-val omit tabular-nums">${omitted}</div>
          </div>
          <div class="results-kpi">
            <div class="results-kpi-lbl">Tiempo usado</div>
            <div class="results-kpi-val time tabular-nums">${timeFormatted}</div>
          </div>
        </div>

        ${breakdownHtml}

        <div class="results-actions-bar">
          <div class="results-btn-group">
            <button
              type="button"
              class="btn-interactive btn-primary"
              data-action="ex-export-pdf"
              ${isExportingPdf ? 'disabled' : ''}
            >
              ${icon('download', 16)}
              <span>${isExportingPdf ? 'Generando PDF...' : 'Exportar Solucionario PDF'}</span>
            </button>

            ${
              isDocenteReview
                ? ''
                : `<button type="button" class="btn-interactive btn-outline" data-action="ex-new-config">
                    ${icon('refresh', 15)}
                    <span>${session.isEnsayo ? 'Volver a configurar ensayo' : 'Practicar de nuevo'}</span>
                  </button>`
            }
          </div>

          ${returnBottomBtn}
        </div>
      </section>

      <!-- Filtros de revisión -->
      <div class="section-label">Revisión paso a paso</div>
      <div class="review-filter-bar">
        <button type="button" class="filter-pill-btn ${reviewFilter === 'all' ? 'is-active' : ''}" data-action="ex-filter" data-filter="all">Todas (${questions.length})</button>
        <button type="button" class="filter-pill-btn ${reviewFilter === 'wrong' ? 'is-active' : ''}" data-action="ex-filter" data-filter="wrong">Incorrectas (${wrong})</button>
        <button type="button" class="filter-pill-btn ${reviewFilter === 'correct' ? 'is-active' : ''}" data-action="ex-filter" data-filter="correct">Correctas (${correct})</button>
        <button type="button" class="filter-pill-btn ${reviewFilter === 'omitted' ? 'is-active' : ''}" data-action="ex-filter" data-filter="omitted">Omitidas (${omitted})</button>
      </div>

      <section class="sol-list">
        ${solCardsHtml}
      </section>
    </div>
  `;
}
