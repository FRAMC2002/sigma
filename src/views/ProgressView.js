/**
 * Sigma PAES — Vista de Progreso e Historial (Matemática M1)
 * Muestra métricas reales persistidas en localStorage, avance por eje e historial reciente.
 */

import { icon } from '../components/Icons.js';
import { CURRICULUM } from '../data/curriculum.js';
import { getCachedAxisBank } from '../data/questionBank.js';
import { getFullProgressSummary } from '../utils/progressStore.js';
import { formatDurationLabel } from './ExerciseView.js';

export function renderProgressView(_state) {
  const m1Axes = CURRICULUM.m1.axes;
  const axesWithSizes = m1Axes.map((axis) => ({
    axis,
    size: getCachedAxisBank(axis.id).length
  }));
  const summary = getFullProgressSummary(axesWithSizes);
  const hasProgress = summary.totalSolved > 0 || summary.history.length > 0;

  const axesCardsHtml = summary.axisStats
    .map((row, idx) => {
      const { axis, completed, correct, accuracyPct, coveragePct, total } = row;
      return `
        <article class="progress-axis-card ${axis.theme} stagger-item" style="--i:${idx + 1}">
          <div class="progress-axis-head">
            <div class="axis-id-cluster">
              <div class="axis-icon-badge" style="width:42px; height:42px;">
                ${icon(axis.icon, 20)}
              </div>
              <div>
                <span class="axis-kicker">Eje ${axis.num}</span>
                <h3 class="progress-axis-title">${axis.title}</h3>
              </div>
            </div>
            <span class="progress-axis-pct tabular-nums">${coveragePct}%</span>
          </div>

          <div class="axis-bar-track">
            <div class="axis-bar-fill" style="width:${Math.max(coveragePct, 3)}%"></div>
          </div>

          <div class="progress-axis-meta tabular-nums">
            <span>${completed} / ${total} preguntas</span>
            <span>${completed > 0 ? `${accuracyPct}% precisión (${correct} ok)` : 'Sin intentos aún'}</span>
          </div>

          <div class="progress-axis-foot">
            <button
              type="button"
              class="btn-interactive btn-outline progress-axis-btn"
              data-action="open-axis-with-resource"
              data-axis="${axis.id}"
              data-resource="ejercicios"
            >
              <span>Practicar eje</span>
              ${icon('arrowRight', 14, 'arrow-shift')}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  const historyHtml = summary.history.length
    ? `
      <div class="progress-history-list">
        ${summary.history
          .map((item) => {
            const pct = Number(item.percentage) || 0;
            const toneClass = pct >= 75 ? 'is-high' : pct >= 50 ? 'is-mid' : 'is-low';
            const durationText = item.elapsedSeconds ? formatDurationLabel(item.elapsedSeconds) : '—';
            const isEnsayo = Boolean(item.isEnsayo || String(item.scopeKey || '').startsWith('ensayo:'));
            const canReopen = Array.isArray(item.questionIds) && item.questionIds.length > 0;
            const breakdownText =
              typeof item.correct === 'number'
                ? `<span class="progress-breakdown-pills"><span class="progress-mini-pill is-ok">✓ ${item.correct}</span><span class="progress-mini-pill is-err">✕ ${item.wrong || 0}</span><span class="progress-mini-pill is-omit">○ ${item.omitted || 0}</span></span>`
                : `<span>${item.total || 0} preguntas</span>`;
            return `
              <article class="progress-history-item reveal-on-scroll">
                <div class="progress-history-main">
                  <div class="progress-history-title-row">
                    <span class="progress-type-tag ${isEnsayo ? 'is-ensayo' : ''}">${isEnsayo ? 'Ensayo' : 'Práctica'}</span>
                    <span class="progress-history-title">${item.title}</span>
                  </div>
                  <div class="progress-history-meta tabular-nums">
                    <span>${item.date || '—'}</span>
                    <span>·</span>
                    ${breakdownText}
                    <span>·</span>
                    <span>${durationText}</span>
                    <span>·</span>
                    <span>${pct}% de logro</span>
                  </div>
                </div>
                <div class="progress-history-side">
                  <span class="progress-score-pill ${toneClass} tabular-nums">${item.score} pts</span>
                  ${
                    canReopen
                      ? `<div class="progress-history-actions">
                          <button
                            type="button"
                            class="btn-interactive btn-primary progress-history-btn"
                            data-action="progreso-open-attempt"
                            data-attempt-id="${item.id}"
                          >
                            ${icon('eye', 14)}
                            <span>Ver resultados</span>
                          </button>
                          <button
                            type="button"
                            class="btn-interactive btn-outline progress-history-btn"
                            data-action="progreso-export-attempt"
                            data-attempt-id="${item.id}"
                            title="Descargar solucionario PDF"
                          >
                            ${icon('download', 14)}
                            <span>PDF</span>
                          </button>
                        </div>`
                      : ''
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `
    : `
      <div class="progress-empty-state">
        <p class="progress-empty-title">Aún no registras prácticas en este navegador</p>
        <p class="progress-empty-sub">
          Resuelve una tanda de ejercicios por eje o rinde un ensayo oficial M1 para ver tu puntaje PAES, precisión e historial aquí.
        </p>
        <div class="progress-empty-actions">
          <button type="button" class="btn-interactive btn-primary" data-action="select-section" data-section="ejercicios">
            ${icon('layers', 16)}
            <span>Ir a Ejercicios M1</span>
          </button>
          <button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="ensayos">
            ${icon('timer', 16)}
            <span>Rendir Ensayo Oficial</span>
          </button>
        </div>
      </div>
    `;

  return `
    <div class="view-enter">
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="inicio">Inicio</button>
          <span>/</span>
          <span class="breadcrumb-current">Mi Progreso</span>
        </div>

        <button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="inicio">
          ${icon('arrowLeft', 15)}
          <span>Volver al inicio</span>
        </button>
      </div>

      <section class="section-page-card" style="margin-bottom:1.25rem;">
        <div class="section-page-header" style="margin-bottom:1.2rem;">
          <div>
            <span class="axis-kicker theme-emerald" style="margin-bottom:0.35rem;">Seguimiento · Matemática M1</span>
            <h2>Mi Progreso e Historial</h2>
            <p>Resumen de avance por eje temático, precisión acumulada y tus últimas prácticas o ensayos rendidos.</p>
          </div>
        </div>

        <div class="results-kpi-grid" style="margin-bottom:0;">
          <div class="results-kpi">
            <div class="results-kpi-lbl">Avance M1</div>
            <div class="results-kpi-val ok tabular-nums">${summary.coveragePct}%</div>
            <div class="progress-kpi-sub tabular-nums">${summary.uniqueSolved} / ${summary.totalPool} únicas</div>
          </div>
          <div class="results-kpi">
            <div class="results-kpi-lbl">Precisión global</div>
            <div class="results-kpi-val time tabular-nums">${summary.uniqueSolved > 0 ? `${summary.accuracyPct}%` : '—'}</div>
            <div class="progress-kpi-sub tabular-nums">sobre preguntas únicas</div>
          </div>
          <div class="results-kpi">
            <div class="results-kpi-lbl">Mejor puntaje PAES</div>
            <div class="results-kpi-val ok tabular-nums">${summary.bestScore ? `${summary.bestScore} pts` : '—'}</div>
            <div class="progress-kpi-sub">escala 100–1000</div>
          </div>
          <div class="results-kpi">
            <div class="results-kpi-lbl">Respuestas totales</div>
            <div class="results-kpi-val time tabular-nums">${summary.totalSolved}</div>
            <div class="progress-kpi-sub tabular-nums">${summary.history.length} sesiones guardadas</div>
          </div>
        </div>
      </section>

      <div class="section-label">Rendimiento por Eje Temático M1</div>
      <section class="progress-axes-grid">
        ${axesCardsHtml}
      </section>

      <div class="section-label" style="margin-top:1.5rem;">Historial reciente</div>
      <section class="section-page-card" style="padding:1.4rem 1.55rem;">
        ${historyHtml}
      </section>

      <div class="progress-storage-foot">
        <span class="progress-storage-note">
          Los datos se almacenan localmente en este navegador (sin cuenta en la nube en la Beta v1.0).
        </span>
        ${
          hasProgress
            ? `<button type="button" class="btn-interactive progress-reset-btn" data-action="reset-progress">
                ${icon('refresh', 14)}
                <span>Reiniciar progreso local</span>
              </button>`
            : ''
        }
      </div>
    </div>
  `;
}
