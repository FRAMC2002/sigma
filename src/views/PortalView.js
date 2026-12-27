/**
 * Sigma PAES — Portal del Estudiante (Estética Old Money + Vista Exclusiva por Eje + Ejercicios Reales)
 */

import { renderSigmaBrand } from '../components/Brand.js';
import { icon } from '../components/Icons.js';
import { NAV_SECTIONS, QUICK_ACCESS, AXIS_RESOURCES, CURRICULUM, SECTION_INFO, findAxis } from '../data/curriculum.js';
import { getCachedAxisBank, getLoadedM1TotalCount } from '../data/questionBank.js';
import { getAxisProgressPercent, getHomeMetrics } from '../utils/progressStore.js';
import { getAxisChapters, getChapterById } from '../data/materia/index.js';
import {
  renderExerciseConfigView,
  renderMixedExerciseConfigView,
  renderExerciseActiveView,
  renderExerciseResultsView,
  formatClock
} from './ExerciseView.js';

const MIXED_AXIS_STUB = {
  id: 'm1-combinados',
  num: 'M1',
  title: 'Práctica Combinada',
  theme: 'theme-emerald',
  icon: 'layers'
};
import { renderEnsayosView } from './EnsayosView.js';
import { renderProgressView } from './ProgressView.js';
import { renderAxisMateriaHub, renderChapterReaderView } from './MateriaView.js';
import { renderTeacherView } from './TeacherView.js';

function renderProgressRing(percent) {
  const safe = Math.max(0, Math.min(100, Number(percent) || 0));
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return `
    <div class="axis-ring-wrap" aria-label="Avance ${safe}%">
      <svg class="axis-ring-svg" viewBox="0 0 56 56">
        <circle class="axis-ring-bg" cx="28" cy="28" r="${radius}"></circle>
        <circle
          class="axis-ring-fg"
          cx="28"
          cy="28"
          r="${radius}"
          stroke-dasharray="${circumference.toFixed(2)}"
          stroke-dashoffset="${offset.toFixed(2)}"
          data-ring-circ="${circumference.toFixed(2)}"
          data-ring-target="${offset.toFixed(2)}"
        ></circle>
      </svg>
      <span class="axis-ring-value tabular-nums">${safe}%</span>
    </div>
  `;
}

function getLiveAxisProgress(axis) {
  const bank = getCachedAxisBank(axis.id);
  if (bank.length > 0) {
    return getAxisProgressPercent(axis.id, bank.length);
  }
  return axis.progress || 0;
}

function renderHomeContent(state, testData) {
  const metrics = getHomeMetrics(getLoadedM1TotalCount());
  const progressValue = testData.code === 'M1' ? `${metrics.progressM1}%` : '0%';
  const lastScoreValue = testData.code === 'M1' ? metrics.lastScore : '—';
  const totalSolvedValue = testData.code === 'M1' ? metrics.totalSolved : 0;

  const quickCardsHtml = QUICK_ACCESS.map(
    (card, index) => `
      <button
        type="button"
        class="quick-card interactive-card ${card.theme} stagger-item"
        style="--i:${index + 1}"
        data-action="select-section"
        data-section="${card.id}"
      >
        <div class="quick-card-icon icon-lift">${icon(card.icon, 20)}</div>
        <h3>${card.title}</h3>
        <p>${card.description}</p>
        <span class="quick-card-foot">
          <span>${card.actionLabel}</span>
          ${icon('arrowRight', 14, 'arrow-shift')}
        </span>
      </button>
    `
  ).join('');

  const axesHtml = testData.axes
    .map((axis, index) => {
      const livePct = getLiveAxisProgress(axis);
  return `
        <button
          type="button"
          class="axis-card ${axis.theme} stagger-item"
          style="--i:${index + 2}"
          data-action="open-axis"
          data-axis="${axis.id}"
        >
          <div class="axis-card-top">
            <div class="axis-id-cluster">
              <div class="axis-icon-badge icon-lift">
                ${icon(axis.icon, 21)}
              </div>
              <div>
                <span class="axis-kicker">Eje ${axis.num}</span>
                <h4 class="axis-title">${axis.title}</h4>
              </div>
            </div>
            ${renderProgressRing(livePct)}
          </div>

          <p class="axis-desc">${axis.topics}</p>

          <div class="axis-card-bottom">
            <div class="axis-bar-track">
              <div class="axis-bar-fill" style="width:${Math.max(livePct, 4)}%"></div>
            </div>
            <div class="axis-footer-row">
              <span class="axis-progress-caption tabular-nums">${axis.subtopics.length} temas · ${livePct}%</span>
              <span class="axis-explore-cta">
                <span>Explorar eje</span>
                ${icon('arrowRight', 14, 'arrow-shift')}
              </span>
            </div>
          </div>
        </button>
      `;
    })
    .join('');

  return `
    <div class="view-enter">
      <div class="portal-greeting-row">
        <div>
          <h1>Hola, ${state.studentName}</h1>
          <p class="portal-greeting-sub">${testData.name} · Aula Virtual</p>
        </div>
        <div class="home-greeting-actions">
          <button
            type="button"
            class="btn-interactive home-teacher-top-btn"
            data-action="scroll-to-teacher-card"
            title="Ir al Panel Docente y Gestión UTP"
          >
            ${icon('shield', 16)}
            <span>Panel Docente</span>
            <span class="home-teacher-top-badge">UTP</span>
            ${icon('arrowRight', 14, 'arrow-down-rot')}
          </button>
          ${
            testData.code === 'M1'
              ? `<button type="button" class="btn-interactive btn-outline home-progress-btn" data-action="select-section" data-section="progreso">
                  ${icon('stats', 15)}
                  <span>Ver mi progreso</span>
                  ${icon('arrowRight', 14, 'arrow-shift')}
                </button>`
              : ''
          }
        </div>
      </div>

      <section class="stats-bar" aria-label="Resumen de avance">
        <div class="stat-card stagger-item" style="--i:0">
          <div class="stat-label">Progreso en ${testData.code}</div>
          <div class="stat-value tabular-nums" ${testData.code === 'M1' ? `data-count-to="${metrics.progressM1}" data-suffix="%"` : ''}>${progressValue}</div>
        </div>
        <div class="stat-card stagger-item" style="--i:1">
          <div class="stat-label">Última práctica</div>
          <div class="stat-value tabular-nums">${lastScoreValue}</div>
        </div>
        <div class="stat-card stagger-item" style="--i:2">
          <div class="stat-label">Ejercicios resueltos</div>
          <div class="stat-value tabular-nums" ${testData.code === 'M1' ? `data-count-to="${totalSolvedValue}"` : ''}>${totalSolvedValue}</div>
        </div>
      </section>

      <div class="section-label">Accesos rápidos</div>
      <section class="quick-grid">
        ${quickCardsHtml}
      </section>

      <div class="section-label">Ejes temáticos · ${testData.name}</div>
      <section class="axes-grid-2x2">
        ${axesHtml}
      </section>

      <section id="home-teacher-spotlight" class="home-teacher-spotlight reveal-on-scroll" aria-label="Panel Docente y Gestión UTP">
        <div class="home-teacher-left">
          <div class="home-teacher-icon">${icon('shield', 22)}</div>
          <div>
            <span class="home-teacher-kicker">Exclusivo Profesores · Jefatura UTP · DAEM</span>
            <h3>Panel Docente y Gestión UTP</h3>
            <p>Visualiza el rendimiento completo de los estudiantes por eje temático, materia específica, habilidades DEMRE, evolución de ensayos y recomendaciones pedagógicas. <strong>Disponible solo en cuentas de profesores y jefes de UTP (no visible para estudiantes).</strong></p>
          </div>
        </div>
        <button type="button" class="btn-interactive home-teacher-cta" data-action="select-section" data-section="docente">
          <span>Abrir Panel Docente</span>
          ${icon('arrowRight', 15, 'arrow-shift')}
        </button>
      </section>
    </div>
  `;
}

function renderAxisDetailContent(state, testData) {
  const axis = findAxis(state.selectedTest, state.selectedAxisId);
  const activeResource = state.selectedAxisResource;
  const livePct = getLiveAxisProgress(axis);
  const axisBank = getCachedAxisBank(axis.id);

  // Si entró a Materia y Guías y este eje tiene capítulos tipo libro publicados
  if (activeResource === 'materia' && getAxisChapters(axis.id).length > 0) {
    const selectedChapterId = state.materia && state.materia.selectedChapterId;
    const chapter = selectedChapterId ? getChapterById(selectedChapterId) : null;
    if (chapter && chapter.axisId === axis.id) {
      return renderChapterReaderView(state, axis, chapter, axisBank);
    }
    return renderAxisMateriaHub(state, axis, axisBank);
  }

  // Si entró a Ejercicios y este eje tiene banco real cargado -> mostrar Motor Completo de Ejercicios!
  if (activeResource === 'ejercicios' && axisBank.length > 0) {
    if (state.exerciseSession && state.exerciseSession.phase === 'active') {
      return renderExerciseActiveView(state, axis);
    }
    if (state.exerciseSession && state.exerciseSession.phase === 'results') {
      return renderExerciseResultsView(state, axis);
    }
    return renderExerciseConfigView(state, axis, axisBank);
  }

  // Sub-vista genérica de un módulo dentro de ESTE eje
  if (activeResource && SECTION_INFO[activeResource]) {
    const info = SECTION_INFO[activeResource];
    const headingTitle =
      activeResource === 'ejercicios'
        ? `Ejercicios · Eje de ${axis.title}`
        : `${info.title} de ${axis.title}`;

    const subtopicsHtml = (axis.subtopics || [])
      .map(
        (topic, idx) => `
        <div class="topic-stub interactive-card ${axis.theme} stagger-item" style="--i:${idx + 1}">
          <div>
            <div style="font-size:0.71rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:var(--card-accent); margin-bottom:0.18rem;">
              ${topic.unit}
            </div>
            <div class="topic-stub-title">${idx + 1}. ${topic.title}</div>
            <div class="topic-stub-sub">${topic.description}</div>
          </div>
          <span class="topic-tag">${info.tag}</span>
        </div>
      `
      )
      .join('');

    const originSection = state.resourceOriginSection;
    const originInfo = originSection && SECTION_INFO[originSection] ? SECTION_INFO[originSection] : null;
    const breadcrumbTrailHtml = originInfo
      ? `<button type="button" class="breadcrumb-link" data-action="select-section" data-section="${originSection}">${originInfo.title}</button>
            <span>/</span>
            <span class="breadcrumb-current">${axis.title}</span>`
      : `<button type="button" class="breadcrumb-link" data-action="back-to-axis">${axis.title}</button>
            <span>/</span>
            <span class="breadcrumb-current">${info.title}</span>`;
    const backBtnHtml = originInfo
      ? `<button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="${originSection}">
            ${icon('arrowLeft', 15)}
            <span>Volver a ${originInfo.title}</span>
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
            ${breadcrumbTrailHtml}
          </div>

          ${backBtnHtml}
        </div>

        <section class="section-page-card">
          <div class="section-page-header">
            <div>
              <span class="axis-kicker ${axis.theme}" style="margin-bottom:0.45rem;">Eje ${axis.num} · ${axis.title}</span>
              <h2>${headingTitle}</h2>
              <p>${info.axisSubtitle}</p>
            </div>
            <div class="${axis.theme}">
              ${renderProgressRing(livePct)}
            </div>
          </div>

          <div class="section-empty-grid">
            ${subtopicsHtml}
          </div>
        </section>
      </div>
    `;
  }

  // Vista principal del Eje: 3 recursos exclusivos de ESTE eje (Materia y Guías, Ejercicios, Ensayos)
  const axisChapters = getAxisChapters(axis.id);
  const resourceCardsHtml = AXIS_RESOURCES.map((res, idx) => {
    const info = SECTION_INFO[res.id];
    const isRealExercises = res.id === 'ejercicios' && axisBank.length > 0;
    const isRealMateria = res.id === 'materia' && axisChapters.length > 0;
    const cardTitle =
      res.id === 'ejercicios'
        ? `Ejercicios · Eje de ${axis.title}`
        : res.id === 'materia'
        ? `Materia y Guías · ${axis.title}`
        : `${res.title} de ${axis.title}`;
    const pillText = isRealExercises
      ? `${axisBank.length} preguntas`
      : isRealMateria
      ? `${axisChapters.length} de ${axis.subtopics.length} capítulos`
      : `${axis.subtopics.length} temas`;

  return `
      <button
        type="button"
        class="axis-resource-card interactive-card ${res.theme} stagger-item"
        style="--i:${idx + 1}"
        data-action="open-axis-resource"
        data-resource="${res.id}"
      >
        <div class="axis-resource-head">
          <div class="quick-card-icon icon-lift">${icon(res.icon, 21)}</div>
          <span class="topic-tag">${pillText}</span>
        </div>
        <h3>${cardTitle}</h3>
        <p>${info.axisSubtitle}</p>
        <span class="quick-card-foot">
          <span>${res.actionLabel}</span>
          ${icon('arrowRight', 14, 'arrow-shift')}
        </span>
      </button>
    `;
  }).join('');

  return `
    <div class="view-enter">
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="inicio">Inicio</button>
          <span>/</span>
          <span class="breadcrumb-current">Eje ${axis.num} · ${axis.title}</span>
        </div>

        <button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="inicio">
          ${icon('arrowLeft', 15)}
          <span>Volver al inicio</span>
        </button>
      </div>

      <section class="axis-hero-card ${axis.theme} stagger-item" style="--i:0">
        <div class="axis-hero-top">
          <div class="axis-id-cluster">
            <div class="axis-icon-badge" style="width:52px; height:52px;">
              ${icon(axis.icon, 24)}
            </div>
            <div>
              <span class="axis-kicker">Eje ${axis.num} · ${testData.name}</span>
              <h1 class="axis-hero-title">${axis.title}</h1>
              <p class="axis-hero-desc">${axis.topics}</p>
            </div>
          </div>

          <div class="axis-hero-progress">
            <div style="text-align:right;">
              <div style="font-size:0.75rem; color:var(--text-muted); font-weight:600; text-transform:uppercase; letter-spacing:0.05em;">Logro del eje</div>
              <div class="tabular-nums" style="font-family:var(--font-mono); font-size:0.9rem; font-weight:600; color:var(--card-accent);">${livePct}% completado</div>
            </div>
            ${renderProgressRing(livePct)}
          </div>
        </div>

        <div class="axis-bar-track">
          <div class="axis-bar-fill" style="width:${Math.max(livePct, 4)}%"></div>
        </div>
      </section>

      <div class="section-label">Recursos de ${axis.title}</div>
      <section class="axis-resources-grid">
        ${resourceCardsHtml}
      </section>
    </div>
  `;
}

function renderSectionContent(state, testData) {
  const info = SECTION_INFO[state.activeSection] || SECTION_INFO.materia;
  const isMateria = state.activeSection === 'materia';
  const hubMode = (state.materia && state.materia.hubMode) || 'libros';

  const modeSwitcherHtml = isMateria
    ? `
      <div class="materia-mode-grid">
        <button
          type="button"
          class="materia-mode-card ${hubMode === 'libros' ? 'is-selected' : ''}"
          data-action="materia-set-hub-mode"
          data-mode="libros"
        >
          <div class="materia-mode-head">
            <span class="materia-mode-icon">${icon('book', 20)}</span>
            <span class="materia-mode-badge">Libros</span>
          </div>
          <h3>Libros de Materia</h3>
          <p>Capítulos completos tipo libro con simbología desde cero, teoría profunda, ejemplos DEMRE y formularios.</p>
        </button>

        <button
          type="button"
          class="materia-mode-card ${hubMode === 'guias' ? 'is-selected' : ''}"
          data-action="materia-set-hub-mode"
          data-mode="guias"
        >
          <div class="materia-mode-head">
            <span class="materia-mode-icon">${icon('file', 20)}</span>
            <span class="materia-mode-badge is-guide">Guías PDF</span>
          </div>
          <h3>Guías de Entrenamiento PAES</h3>
          <p>Guías estilo LaTeX universitario (B&N) con marco teórico, 12 preguntas tipo DEMRE y solucionario PDF paso a paso.</p>
        </button>
      </div>
    `
    : '';

  const axisCardsHtml = testData.axes
    .map((axis, idx) => {
      const bankLen = getCachedAxisBank(axis.id).length;
      const chaptersLen = getAxisChapters(axis.id).length;
      const badgeLabel =
        state.activeSection === 'ejercicios' && bankLen > 0
          ? `${bankLen} preguntas →`
          : isMateria && chaptersLen > 0
          ? hubMode === 'guias'
            ? `${chaptersLen} guías PDF →`
            : `${chaptersLen} de ${axis.subtopics.length} capítulos →`
          : `${info.title} →`;

  return `
        <button
          type="button"
          class="topic-stub interactive-card ${axis.theme} stagger-item"
          style="--i:${idx + 1}"
          data-action="open-axis-with-resource"
          data-axis="${axis.id}"
          data-resource="${state.activeSection}"
        >
          <div>
            <div class="topic-stub-title">${axis.num} · ${axis.title}</div>
            <div class="topic-stub-sub">${axis.topics}</div>
          </div>
          <span class="topic-tag">${badgeLabel}</span>
        </button>
      `;
    })
    .join('');

  const isExportingFullM1 = Boolean(state.materia && state.materia.isExportingFullM1);
  const fullM1BannerHtml =
    isMateria && testData.code === 'M1'
      ? `
      <section class="materia-full-m1-banner reveal-on-scroll" aria-label="Descargar Libro Completo Matemática M1">
        <div class="materia-full-m1-copy">
          <span class="materia-full-m1-kicker">Edición Integral · Admisión 2027</span>
          <h3>Libro Completo Matemática M1 · 4 Ejes (29 Capítulos)</h3>
          <p>Compila en un solo PDF editorial los Tomos I–IV (Números, Álgebra y Funciones, Geometría y Probabilidad y Estadística) con portada completa, índice clicable numerado, simbología desde cero, ejemplos DEMRE y formulario maestro.</p>
        </div>
        <button
          type="button"
          class="btn-interactive materia-full-m1-cta"
          data-action="materia-export-full-m1-book"
          ${isExportingFullM1 ? 'disabled' : ''}
        >
          ${icon('download', 16)}
          <span>${isExportingFullM1 ? 'Compilando 4 ejes (29 caps)…' : 'Descargar Libro Completo M1'}</span>
        </button>
      </section>
    `
      : '';

  const isEjerciciosM1 = state.activeSection === 'ejercicios' && testData.code === 'M1';
  const totalM1Bank = isEjerciciosM1
    ? testData.axes.reduce((sum, ax) => sum + getCachedAxisBank(ax.id).length, 0)
    : 0;
  const mixedBannerHtml = isEjerciciosM1
    ? `
      <section class="ejercicios-mixed-banner reveal-on-scroll" aria-label="Práctica combinada de múltiples ejes">
        <div class="ejercicios-mixed-copy">
          <span class="ejercicios-mixed-kicker">Entrenamiento Integral · Múltiples Ejes</span>
          <h3>Práctica Combinada de Ejes M1</h3>
          <p>Combina preguntas de 2, 3 o los 4 ejes temáticos en una sola tanda mezclada. Elige exactamente qué ejes quieres practicar y revisa tu desglose por eje al finalizar.</p>
        </div>
        <button
          type="button"
          class="btn-interactive ejercicios-mixed-cta"
          data-action="ex-open-mixed"
        >
          ${icon('layers', 16)}
          <span>Elegir ejes y practicar${totalM1Bank ? ` (${totalM1Bank})` : ''}</span>
          ${icon('arrowRight', 15, 'arrow-shift')}
        </button>
      </section>
      <div class="mixed-hub-divider-label">O entrena un eje específico</div>
    `
    : '';

  return `
    <div class="view-enter">
      <section class="section-page-card">
        <div class="section-page-header">
          <div>
            <h2>${info.title} · ${testData.name}</h2>
            <p>${info.subtitle}</p>
          </div>
          <button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="inicio">
            ${icon('arrowLeft', 15)}
            <span>Volver al inicio</span>
          </button>
        </div>

        ${fullM1BannerHtml}

        ${mixedBannerHtml}

        ${modeSwitcherHtml}

        <div class="section-empty-grid">
          ${axisCardsHtml}
        </div>
      </section>
    </div>
  `;
}

function renderM2ComingSoonView(_state) {
  const m2Data = CURRICULUM.m2;
  const roadmapCardsHtml = (m2Data.axes || [])
    .map(
      (axis, idx) => `
      <article class="m2-roadmap-card ${axis.theme} stagger-item" style="--i:${idx + 1}">
        <div class="m2-roadmap-card-head">
          <div class="axis-id-cluster">
            <div class="axis-icon-badge" style="width:44px; height:44px;">
              ${icon(axis.icon, 20)}
            </div>
            <div>
              <span class="axis-kicker">Eje ${axis.num} · Planificado</span>
              <h3 class="m2-roadmap-card-title">${axis.title}</h3>
            </div>
          </div>
          <span class="topic-tag">Próximamente</span>
        </div>

        <p class="m2-roadmap-card-desc">${axis.topics}</p>

        <div class="m2-subtopic-pills">
          ${(axis.subtopics || [])
            .map((st) => `<span class="m2-subtopic-pill">${st.title}</span>`)
            .join('')}
        </div>
      </article>
    `
    )
    .join('');

  return `
    <div class="view-enter">
      <section class="m2-roadmap-hero stagger-item" style="--i:0">
        <div class="m2-roadmap-hero-main">
          <span class="beta-pill">Versión Beta · Hoja de Ruta</span>
          <h1>Matemática M2 · Próximamente</h1>
          <p>
            Esta versión Beta está enfocada en ofrecer <strong>Matemática M1 completa</strong> (4 ejes temáticos, más de 300 preguntas DEMRE y 5 ensayos oficiales cronometrados con solucionario PDF). El banco y las prácticas de M2 se habilitarán en la siguiente etapa.
          </p>
        </div>

        <button type="button" class="btn-interactive btn-primary" data-action="select-test" data-test="m1">
          ${icon('arrowLeft', 15)}
          <span>Volver a Matemática M1</span>
        </button>
      </section>

      <div class="section-label">Temario oficial M2 planificado</div>
      <section class="m2-roadmap-grid">
        ${roadmapCardsHtml}
      </section>
    </div>
  `;
}

export function renderPortalView(state) {
  const testData = CURRICULUM[state.selectedTest] || CURRICULUM.m1;
  const initials = (state.studentName || 'E').trim().charAt(0).toUpperCase();

  const drawerLinksHtml = NAV_SECTIONS.map(
    (item) => `
      <button
        type="button"
        class="drawer-link ${state.activeSection === item.id ? 'is-active' : ''}"
        data-action="select-section"
        data-section="${item.id}"
      >
        ${icon(item.icon, 18)}
        <span>${item.label}</span>
        ${item.badge ? `<span class="drawer-link-badge">${item.badge}</span>` : ''}
      </button>
    `
  ).join('');

  let mainContentHtml = '';
  const activeReviewSess =
    state.exerciseSession &&
    state.exerciseSession.phase === 'results' &&
    (state.exerciseSession.reviewOrigin === 'progreso' || state.exerciseSession.reviewOrigin === 'docente')
      ? state.exerciseSession
      : null;

  if (activeReviewSess) {
    const resolvedAxis = activeReviewSess.axisId
      ? findAxis('m1', activeReviewSess.axisId)
      : {
          id: 'm1-general',
          num: 'M1',
          title: 'Matemática M1 · Completo',
          theme: 'theme-emerald',
          icon: 'layers'
        };
    mainContentHtml = renderExerciseResultsView(state, resolvedAxis);
  } else if (state.activeSection === 'docente') {
    mainContentHtml = renderTeacherView(state);
  } else if (state.selectedTest === 'm2') {
    mainContentHtml = renderM2ComingSoonView(state);
  } else if (state.activeSection === 'inicio') {
    mainContentHtml = renderHomeContent(state, testData);
  } else if (state.activeSection === 'progreso') {
    mainContentHtml = renderProgressView(state);
  } else if (state.activeSection === 'ensayos' && state.selectedTest === 'm1') {
    mainContentHtml = renderEnsayosView(state);
  } else if (state.activeSection === 'ejercicios' && state.selectedTest === 'm1') {
    if (state.exerciseSession && state.exerciseSession.isMixedAxes && state.exerciseSession.phase === 'active') {
      mainContentHtml = renderExerciseActiveView(state, MIXED_AXIS_STUB);
    } else if (state.exerciseSession && state.exerciseSession.isMixedAxes && state.exerciseSession.phase === 'results') {
      mainContentHtml = renderExerciseResultsView(state, MIXED_AXIS_STUB);
    } else if (state.mixedConfigOpen) {
      const banksByAxis = Object.fromEntries(
        testData.axes.map((ax) => [ax.id, getCachedAxisBank(ax.id)])
      );
      mainContentHtml = renderMixedExerciseConfigView(state, testData.axes, banksByAxis);
    } else {
      mainContentHtml = renderSectionContent(state, testData);
    }
  } else if (state.activeSection === 'eje') {
    mainContentHtml = renderAxisDetailContent(state, testData);
  } else {
    mainContentHtml = renderSectionContent(state, testData);
  }

  let noticesHtml = '';
  if (state.restoredNotice) {
    noticesHtml += `
      <div class="restored-session-pill" role="status">
        ${icon('check', 15)}
        <span>${state.restoredNotice}</span>
      </div>
    `;
  }
  if (!state.exerciseSession && state.savedActiveSession && state.savedActiveSession.phase === 'active') {
    const saved = state.savedActiveSession;
    const totalQ = Array.isArray(saved.questionIds) ? saved.questionIds.length : 0;
    const currentNum = Math.min(totalQ, Math.max(1, (Number(saved.currentIndex) || 0) + 1));
    const answeredCount = saved.answers ? Object.keys(saved.answers).length : 0;
    const clockSec = saved.timeMode === 'untimed' ? saved.elapsedSeconds : saved.remainingSeconds;
    noticesHtml += `
      <section class="resume-session-banner" aria-label="Sesión pendiente guardada">
        <div class="resume-banner-copy">
          <span class="resume-banner-kicker">Sesión en curso guardada</span>
          <div class="resume-banner-title">${saved.title || (saved.isEnsayo ? 'Ensayo Oficial' : 'Práctica')}</div>
          <div class="resume-banner-meta tabular-nums">
            Pregunta ${currentNum} de ${totalQ} · ${answeredCount} respondida${answeredCount === 1 ? '' : 's'} · ${saved.timeMode === 'untimed' ? 'Transcurrido' : 'Restante'} ${formatClock(clockSec)}
          </div>
        </div>
        <div class="resume-banner-actions">
          <button type="button" class="btn-interactive btn-primary" data-action="resume-saved-session">
            <span>Retomar donde quedé</span>
          </button>
          <button type="button" class="btn-interactive btn-outline" data-action="discard-saved-session">
            <span>Descartar</span>
          </button>
        </div>
      </section>
    `;
  }

  return `
    <div class="portal-shell">
      <div class="drawer-backdrop ${state.drawerOpen ? 'is-open' : ''}" data-action="close-drawer"></div>

      <aside class="nav-drawer ${state.drawerOpen ? 'is-open' : ''}" aria-label="Menú principal">
        <div class="drawer-head">
          ${renderSigmaBrand(false)}
          <button type="button" class="drawer-close-btn btn-interactive" data-action="close-drawer" aria-label="Cerrar menú">
            ${icon('close', 19)}
          </button>
        </div>

        <nav class="drawer-nav">
          ${drawerLinksHtml}
        </nav>

        <div class="drawer-footer">
          <div class="drawer-alliance-mini">
            <img src="./public/icons/sigma-paes-logo.svg" alt="Sigma PAES" class="muni-crest-sm" />
            <span>Sigma PAES · Beta M1</span>
          </div>
          <button type="button" class="drawer-link" data-action="logout">
            ${icon('logout', 17)}
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <header class="portal-topbar">
        <div class="topbar-left-group">
          <button
            type="button"
            class="menu-trigger-btn btn-interactive"
            data-action="toggle-drawer"
            aria-label="Abrir menú de secciones"
            aria-expanded="${state.drawerOpen ? 'true' : 'false'}"
          >
            ${icon('menu', 18)}
            <span>Menú</span>
          </button>

          <span class="topbar-divider" aria-hidden="true"></span>

          <div style="cursor:pointer;" data-action="select-section" data-section="inicio">
            ${renderSigmaBrand(false)}
          </div>
        </div>

        <div class="topbar-right-group">
          ${
            state.exerciseSession && state.exerciseSession.phase === 'active'
              ? (() => {
                  const sess = state.exerciseSession;
                  const isUntimed = sess.timeMode === 'untimed';
                  const val = isUntimed ? sess.elapsedSeconds : sess.remainingSeconds;
                  const tone = !isUntimed && val <= 60 ? 'critical' : !isUntimed && val <= 300 ? 'warning' : 'normal';
                  return sess.timerHidden
                    ? `<button type="button" class="topbar-timer-pill" data-action="ex-toggle-hide-timer" title="Mostrar tiempo">
                        ${icon('timer', 15)}
                        <span>Oculto</span>
                      </button>`
                    : `<span class="topbar-timer-pill tabular-nums is-${tone}" data-timer-tone title="${isUntimed ? 'Tiempo transcurrido' : 'Tiempo restante'}">
                        ${icon('timer', 15)}
                        <span data-timer-clock>${formatClock(val)}</span>
                      </span>`;
                })()
              : ''
          }
          <div class="test-segmented" role="tablist" aria-label="Seleccionar prueba">
            <button
              type="button"
              class="test-seg-btn ${state.selectedTest === 'm1' ? 'is-active' : ''}"
              data-action="select-test"
              data-test="m1"
              role="tab"
              aria-selected="${state.selectedTest === 'm1' ? 'true' : 'false'}"
            >M1</button>
            <button
              type="button"
              class="test-seg-btn ${state.selectedTest === 'm2' ? 'is-active' : ''}"
              data-action="select-test"
              data-test="m2"
              role="tab"
              aria-selected="${state.selectedTest === 'm2' ? 'true' : 'false'}"
            ><span>M2</span><span class="test-soon-tag">Pronto</span></button>
          </div>

          <div class="student-pill" title="Sesión de estudiante">
            <span class="student-avatar">${
              state.avatarUrl
                ? `<img class="student-avatar-img" src="${String(state.avatarUrl).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}" alt="" referrerpolicy="no-referrer" />`
                : initials
            }</span>
            <span class="student-pill-name">${state.studentName}</span>
          </div>
        </div>
      </header>

      <main class="portal-main ${state.exerciseSession && state.exerciseSession.phase === 'active' ? 'is-exam-wide' : ''}">
        ${noticesHtml}
        ${mainContentHtml}
      </main>
    </div>
  `;
}
