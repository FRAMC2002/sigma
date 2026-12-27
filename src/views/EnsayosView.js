/**
 * Sigma PAES — Vista de Ensayos Oficiales M1 (Hub + Lanzador + Rendición)
 */

import { icon } from '../components/Icons.js';
import {
  OFFICIAL_ENSAYOS_M1,
  getEnsayoQuestions,
  getEnsayoAxisBreakdown,
} from '../data/ensayos.js';
import { getEnsayoHistoryStats } from '../utils/progressStore.js';
import {
  renderExerciseActiveView,
  renderExerciseResultsView,
} from './ExerciseView.js';

const ENSAYO_AXIS_STUB = {
  id: 'm1-ensayos',
  title: 'Ensayos',
  theme: 'theme-emerald',
};

const AXIS_CHIP_THEMES = {
  'Números': 'theme-emerald',
  'Álgebra y Funciones': 'theme-burgundy',
  'Geometría': 'theme-amber',
  'Probabilidad y Estadística': 'theme-plum',
};

export function renderEnsayosView(state) {
  const session = state.exerciseSession;
  if (session && session.phase === 'active') {
    return renderExerciseActiveView(state, ENSAYO_AXIS_STUB);
  }
  if (session && session.phase === 'results') {
    return renderExerciseResultsView(state, ENSAYO_AXIS_STUB);
  }

  const cfg = state.ensayoConfig || {
    selectedId: null,
    orderMode: 'official',
    timeMode: 'timed',
  };

  const selectedEnsayo = cfg.selectedId
    ? OFFICIAL_ENSAYOS_M1.find((e) => e.id === cfg.selectedId) || null
    : null;

  const pickerCardsHtml = OFFICIAL_ENSAYOS_M1.map((ensayo, idx) => {
    const questions = getEnsayoQuestions(ensayo.id);
    const totalAvailable = questions.length;
    const isSelected = Boolean(selectedEnsayo && ensayo.id === selectedEnsayo.id);
    const scopeStats = getEnsayoHistoryStats(`ensayo:${ensayo.id}`);
    const staggerClass = selectedEnsayo ? '' : 'stagger-item';

    return `
      <button
        type="button"
        class="ensayo-pick-card ${isSelected ? 'is-selected' : ''} ${staggerClass}"
        style="--i:${idx}"
        data-action="ensayo-select"
        data-ensayo="${ensayo.id}"
      >
        <div class="ensayo-pick-top">
          <span class="ensayo-pick-source">${ensayo.sourceTag}</span>
          <span class="ensayo-pick-meta tabular-nums">${totalAvailable || ensayo.totalQuestions} preg · ${ensayo.durationLabel}</span>
        </div>
        <div class="ensayo-pick-title">${ensayo.title}</div>
        <div class="ensayo-pick-sub">${ensayo.subtitle}</div>
        <div class="ensayo-pick-foot">
          <span>${isSelected ? 'Seleccionado para configurar' : 'Seleccionar ensayo'}</span>
          ${
            scopeStats && scopeStats.attempts > 0
              ? `<span class="ensayo-pick-best tabular-nums">Mejor: ${scopeStats.bestScore} pts</span>`
              : ''
          }
        </div>
      </button>
    `;
  }).join('');

  const selectedModalHtml = selectedEnsayo
    ? (() => {
        const ensayo = selectedEnsayo;
        const questions = getEnsayoQuestions(ensayo.id);
        const breakdown = getEnsayoAxisBreakdown(questions);
        const totalAvailable = questions.length;
        const isReady = totalAvailable > 0;

        const scopeStats = getEnsayoHistoryStats(`ensayo:${ensayo.id}`);
        const bestScoreBadge =
          scopeStats && scopeStats.attempts > 0
            ? `<span class="ensayo-best-pill tabular-nums">Mejor registro: ${scopeStats.bestScore} pts PAES (${scopeStats.attempts} ${scopeStats.attempts === 1 ? 'intento' : 'intentos'})</span>`
            : '';

        const chipsHtml = breakdown
          .map((row) => {
            const theme = AXIS_CHIP_THEMES[row.axisName] || 'theme-emerald';
            return `
              <span class="ensayo-chip ${theme} tabular-nums">
                <span class="ensayo-chip-dot" aria-hidden="true"></span>
                <span>${row.axisName}: <strong>${row.total}</strong></span>
              </span>
            `;
          })
          .join('');

        const enterClass = state.ensayoModalJustOpened ? ' is-entering' : '';

        return `
          <div class="ensayo-modal-overlay${enterClass}" data-action="ensayo-close-backdrop" role="dialog" aria-modal="true" aria-label="Configurar ${ensayo.title}">
            <div class="ensayo-modal-dialog${enterClass}">
              <div class="ensayo-modal-topbar">
                <button type="button" class="btn-interactive btn-outline" data-action="ensayo-close-modal">
                  ${icon('arrowLeft', 15)}
                  <span>Volver a ensayos</span>
                </button>
                <button type="button" class="drawer-close-btn btn-interactive" data-action="ensayo-close-modal" aria-label="Cerrar configuración">
                  ${icon('close', 19)}
                </button>
              </div>

              <div class="ensayo-modal-body">
                <div class="ensayo-card-head">
                  <div class="ensayo-card-head-main">
                    <div class="ensayo-tag-row">
                      <span class="axis-kicker theme-emerald">${ensayo.sourceTag}</span>
                      <span class="ensayo-code-pill">${ensayo.subtitle}</span>
                      ${bestScoreBadge}
                    </div>
                    <h2 class="ensayo-card-title">${ensayo.title}</h2>
                    <p class="ensayo-card-desc">${ensayo.description}</p>
                  </div>

                  <div class="ensayo-meta-pills">
                    <div class="ensayo-meta-box">
                      <span class="ensayo-meta-lbl">Preguntas</span>
                      <span class="ensayo-meta-val tabular-nums">${totalAvailable || ensayo.totalQuestions}</span>
                    </div>
                    <div class="ensayo-meta-box">
                      <span class="ensayo-meta-lbl">Duración DEMRE</span>
                      <span class="ensayo-meta-val tabular-nums">${ensayo.durationLabel}</span>
                    </div>
                  </div>
                </div>

                <div class="ensayo-breakdown-strip">
                  <div class="config-label" style="margin-bottom:0.45rem;">Distribución por Eje Temático</div>
                  <div class="ensayo-axis-chips">
                    ${chipsHtml}
                  </div>
                </div>

                <div class="ensayo-config-stack">
                  <div>
                    <span class="config-label" style="display:block; margin-bottom:0.5rem;">1. Orden de las preguntas</span>
                    <div class="mode-toggle-grid" style="margin-bottom:0;">
                      <button
                        type="button"
                        class="mode-option-card ${cfg.orderMode === 'official' ? 'is-selected' : ''}"
                        data-action="ensayo-order-mode"
                        data-order="official"
                      >
                        <div class="mode-option-top">
                          <span class="mode-option-title-row">
                            <span class="mode-option-title">Orden Oficial DEMRE</span>
                            <span class="mode-recommended-pill">Recomendado</span>
                          </span>
                          <span class="mode-option-badge">1 → ${totalAvailable || ensayo.totalQuestions}</span>
                        </div>
                        <span class="mode-option-desc">Secuencia íntegra del cuadernillo oficial de la prueba.</span>
                      </button>

                      <button
                        type="button"
                        class="mode-option-card ${cfg.orderMode === 'random' ? 'is-selected' : ''}"
                        data-action="ensayo-order-mode"
                        data-order="random"
                      >
                        <div class="mode-option-top">
                          <span class="mode-option-title">Orden Aleatorio</span>
                          <span class="mode-option-badge">Mezclado</span>
                        </div>
                        <span class="mode-option-desc">Las mismas ${totalAvailable || ensayo.totalQuestions} preguntas en orden al azar.</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <span class="config-label" style="display:block; margin-bottom:0.5rem;">2. Modalidad de tiempo</span>
                    <div class="mode-toggle-grid" style="margin-bottom:0;">
                      <button
                        type="button"
                        class="mode-option-card ${cfg.timeMode === 'timed' ? 'is-selected' : ''}"
                        data-action="ensayo-time-mode"
                        data-timemode="timed"
                      >
                        <div class="mode-option-top">
                          <span class="mode-option-title-row">
                            <span class="mode-option-title">Tiempo Oficial DEMRE</span>
                            <span class="mode-recommended-pill">Recomendado</span>
                          </span>
                          <span class="mode-option-badge">${ensayo.durationLabel}</span>
                        </div>
                        <span class="mode-option-desc">Cronómetro regresivo oficial (${ensayo.durationLabel}) con pausa y ocultado.</span>
                      </button>

                      <button
                        type="button"
                        class="mode-option-card ${cfg.timeMode === 'untimed' ? 'is-selected' : ''}"
                        data-action="ensayo-time-mode"
                        data-timemode="untimed"
                      >
                        <div class="mode-option-top">
                          <span class="mode-option-title">Sin tiempo (libre)</span>
                          <span class="mode-option-badge">Sin límite</span>
                        </div>
                        <span class="mode-option-desc">Avanza sin límite horario con reloj libre de referencia.</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="ensayo-modal-footer">
                <div class="unseen-status-note">
                  El puntaje PAES (100–1000), el desglose por eje temático y el solucionario paso a paso se muestran al enviar el ensayo.
                </div>

                <button
                  type="button"
                  class="btn-interactive btn-primary"
                  data-action="ensayo-start"
                  data-ensayo="${ensayo.id}"
                  ${!isReady ? 'disabled' : ''}
                >
                  ${icon('layers', 17)}
                  <span>${isReady ? `Comenzar Ensayo (${totalAvailable} preguntas)` : 'Cargando banco M1...'}</span>
                  ${icon('arrowRight', 15, 'arrow-shift')}
                </button>
              </div>
            </div>
          </div>
        `;
      })()
    : '';

  return `
    <div class="${selectedEnsayo ? 'ensayos-bg-static' : 'view-enter'}">
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="inicio">Inicio</button>
          <span>/</span>
          <span class="breadcrumb-current">Ensayos Oficiales · Matemática M1</span>
        </div>

        <button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="inicio">
          ${icon('arrowLeft', 15)}
          <span>Volver al inicio</span>
        </button>
      </div>

      <section class="section-page-card" style="margin-bottom:1.15rem;">
        <div class="section-page-header" style="margin-bottom:0;">
          <div>
            <span class="axis-kicker theme-emerald" style="margin-bottom:0.35rem;">Simulador Completo · M1</span>
            <h2>Ensayos Oficiales PAES M1</h2>
            <p>
              Rinde ensayos oficiales ensamblados desde el banco unificado M1, con tiempo proporcional DEMRE, desglose por eje temático y solucionario paso a paso en PDF.
            </p>
          </div>
        </div>
      </section>

      <section class="ensayo-picker-grid">
        ${pickerCardsHtml}
      </section>
    </div>
    ${selectedModalHtml}
  `;
}
