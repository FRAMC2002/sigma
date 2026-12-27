/**
 * Sigma PAES — Vista de "Materia y Guías" (Estilo Editorial Clásico de Libro Matemático)
 */

import { icon } from '../components/Icons.js';
import { SECTION_INFO } from '../data/curriculum.js';
import { getAxisChapters, getBookMetadata, getChapterFormulaGroups } from '../data/materia/index.js';
import { getTopicQuestions } from '../data/questionBank.js';
import { renderMathHtml } from '../utils/mathRenderer.js';
import { isChapterStudied, getStudiedCountForAxis } from '../utils/progressStore.js';
import { renderGuideTheoryHtml } from '../utils/guideTheoryRenderer.js';

function renderBrandCorners() {
  return `
    <img class="book-corner book-corner--tl" src="./public/icons/sigma-paes-logo.svg" alt="Sigma PAES" />
    <img class="book-corner book-corner--tr" src="./public/icons/sigma-paes-logo.svg" alt="Sigma PAES" />
    <img class="book-corner book-corner--bl" src="./public/icons/sigma-paes-logo.svg" alt="Sigma PAES" />
    <img class="book-corner book-corner--br" src="./public/icons/sigma-paes-logo.svg" alt="Sigma PAES" />
  `;
}

function renderWebCoverGeometrySvg(symbol = '∑') {
  const symStr = String(symbol || '∑');
  const len = symStr.length;
  const fontSize = len >= 4 ? 22 : len === 3 ? 25 : 38;
  const yPos = len >= 4 ? 63 : len === 3 ? 64 : 68;
  return `
    <svg class="book-cover-art" viewBox="0 0 360 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="20" y1="55" x2="340" y2="55" stroke="#C9B996" stroke-width="0.9" />
      <line x1="180" y1="8" x2="180" y2="102" stroke="#C9B996" stroke-width="0.9" />
      <path d="M 32 84 Q 108 12 180 55 T 328 24" fill="none" stroke="#16382C" stroke-width="1.35" opacity="0.45" />
      <circle cx="180" cy="55" r="34" fill="#FCFBF7" stroke="#A67C37" stroke-width="1.2" />
      <text x="180" y="${yPos}" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="${fontSize}" font-weight="600" fill="#16382C">${symStr}</text>
      <circle cx="108" cy="36" r="2.6" fill="#A67C37" />
      <circle cx="252" cy="72" r="2.6" fill="#16382C" opacity="0.55" />
    </svg>
  `;
}

function renderContentBlock(block) {
  if (!block) return '';
  switch (block.type) {
    case 'paragraph':
      return `<p class="book-p">${renderMathHtml(block.text)}</p>`;
    case 'definition':
      return `
        <div class="book-env book-env--def">
          <div class="book-env-head">${renderMathHtml(block.label || 'Definición')}</div>
          <div class="book-env-body">${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'property':
      return `
        <div class="book-env book-env--prop">
          <div class="book-env-head">${renderMathHtml(block.label || 'Propiedad clave')}</div>
          <div class="book-env-body">${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'strategy':
      return `
        <div class="book-env book-env--strat">
          <div class="book-env-head">${renderMathHtml(block.label || 'Observación y estrategia PAES')}</div>
          <div class="book-env-body">${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'formula':
      return `
        <div class="book-display-formula">
          ${block.label ? `<div class="book-display-lbl">${renderMathHtml(block.label)}</div>` : ''}
          <div>${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'list':
      return `
        <ul class="book-list">
          ${(block.items || []).map((item) => `<li>${renderMathHtml(item)}</li>`).join('')}
        </ul>
      `;
    case 'table':
      return `
        <div class="book-table-wrap">
          ${block.caption ? `<div class="book-table-caption">${renderMathHtml(block.caption)}</div>` : ''}
          <div class="book-table-scroll">
            <table class="book-table">
              <thead><tr>${(block.headers || []).map((h) => `<th>${renderMathHtml(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${(block.rows || [])
                  .map((r) => `<tr>${r.map((c) => `<td>${renderMathHtml(c)}</td>`).join('')}</tr>`)
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    case 'svg':
      return `
        <figure class="book-figure">
          <div class="book-svg-frame">${block.markup || ''}</div>
          ${block.caption ? `<figcaption>${renderMathHtml(block.caption)}</figcaption>` : ''}
        </figure>
      `;
    default:
      return '';
  }
}

function renderFormulaGroupsWeb(groups = []) {
  return `
    <div class="book-formulas-stack">
      ${groups
        .map(
          (g) => `
          <div class="book-formula-group">
            <h4 class="book-formula-group-title">${renderMathHtml(g.groupTitle)}</h4>
            <div class="book-table-scroll">
              <table class="book-table book-formula-table">
                <tbody>
                  ${(g.items || [])
                    .map(
                      (item) => `
                      <tr>
                        <td class="fname">${renderMathHtml(item.name)}</td>
                        <td class="fexpr">${renderMathHtml(item.expr)}</td>
                        <td class="fnote">${renderMathHtml(item.note || '')}</td>
                      </tr>
                    `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderAxisMateriaHub(state, axis, axisBank = []) {
  const chapters = getAxisChapters(axis.id);
  const meta = getBookMetadata(axis.id);
  const studiedCount = getStudiedCountForAxis(chapters.map((c) => c.id));
  const hubMode = (state.materia && state.materia.hubMode) || 'libros';
  const isExporting = Boolean(state.materia && state.materia.isExportingPdf);
  const exportingLabel = (state.materia && state.materia.exportingLabel) || '';

  const originSection = state.resourceOriginSection;
  const originInfo = originSection && SECTION_INFO[originSection] ? SECTION_INFO[originSection] : null;

  const breadcrumbTrailHtml = originInfo
    ? `<button type="button" class="breadcrumb-link" data-action="select-section" data-section="${originSection}">${originInfo.title}</button>
       <span>/</span>
       <span class="breadcrumb-current">${axis.title}</span>`
    : `<button type="button" class="breadcrumb-link" data-action="back-to-axis">${axis.title}</button>
       <span>/</span>
       <span class="breadcrumb-current">Materia y Guías</span>`;

  const backBtnHtml = originInfo
    ? `<button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="${originSection}">
         ${icon('arrowLeft', 15)}
         <span>Volver a ${originInfo.title}</span>
       </button>`
    : `<button type="button" class="btn-interactive btn-outline" data-action="back-to-axis">
         ${icon('arrowLeft', 15)}
         <span>Volver a ${axis.title}</span>
       </button>`;

  const hubToggleHtml = `
    <div class="materia-hub-tabs" role="tablist" aria-label="Elegir entre Libros o Guías">
      <button
        type="button"
        class="materia-hub-tab ${hubMode === 'libros' ? 'is-active' : ''}"
        data-action="materia-set-hub-mode"
        data-mode="libros"
        role="tab"
      >
        ${icon('book', 17)}
        <span>Libros de Materia (${chapters.length})</span>
      </button>
      <button
        type="button"
        class="materia-hub-tab ${hubMode === 'guias' ? 'is-active' : ''}"
        data-action="materia-set-hub-mode"
        data-mode="guias"
        role="tab"
      >
        ${icon('file', 17)}
        <span>Guías de Entrenamiento PAES (${chapters.length})</span>
      </button>
    </div>
  `;

  if (hubMode === 'guias') {
    const guideCardsHtml = chapters
      .map((ch, idx) => {
        const totalQ = (ch.guideExercises || []).length;
        const advQ = (ch.guideExercises || []).filter((g) => g.level === 'Corte Puntaje Nacional').length;
        const stdQ = totalQ - advQ;
        const busyPlain = isExporting && exportingLabel === `guide-plain-${ch.id}`;
        const busySol = isExporting && exportingLabel === `guide-sol-${ch.id}`;
        return `
          <article class="guide-hub-card stagger-item" style="--i:${idx}">
            <div class="guide-hub-card-top">
              <span class="chapter-num-pill">Guía Nº ${ch.chapterNum}</span>
              <span class="guide-format-pill">LaTeX B&amp;N · PDF</span>
            </div>
            <h3 class="guide-hub-card-title">${ch.title}</h3>
            <p class="guide-hub-card-desc">${ch.subtitle}</p>
            <div class="guide-hub-card-specs">
              <span>Marco teórico</span>
              <span>·</span>
              <span>4 habilidades DEMRE</span>
              <span>·</span>
              <span>Figuras vectoriales</span>
              <span>·</span>
              <span>${stdQ} estándar + ${advQ} Corte PN</span>
            </div>
            <div class="guide-hub-card-actions">
              <button
                type="button"
                class="btn-interactive btn-primary"
                data-action="materia-open-guide"
                data-chapter="${ch.id}"
              >
                ${icon('layers', 15)}
                <span>Resolver online (${totalQ})</span>
              </button>
              <button
                type="button"
                class="btn-interactive btn-outline"
                data-action="materia-export-guide-by-id"
                data-chapter="${ch.id}"
                data-solutions="false"
                ${isExporting ? 'disabled' : ''}
              >
                ${icon('download', 15)}
                <span>${busyPlain ? 'Generando...' : 'Guía PDF'}</span>
              </button>
              <button
                type="button"
                class="btn-interactive btn-outline"
                data-action="materia-export-guide-by-id"
                data-chapter="${ch.id}"
                data-solutions="true"
                ${isExporting ? 'disabled' : ''}
              >
                ${icon('download', 15)}
                <span>${busySol ? 'Generando...' : 'Solucionario PDF'}</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');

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

        ${hubToggleHtml}

        <section class="guide-hub-banner">
          <div>
            <span class="axis-kicker ${axis.theme}">Entrenamiento Avanzado · Eje ${axis.num}</span>
            <h1 class="book-hub-title">Guías de Entrenamiento PAES · ${axis.title}</h1>
            <p class="book-hub-note">
              Cada guía se descarga en <strong>formato LaTeX universitario blanco y negro</strong> listo para imprimir: incluye encabezado Sigma PAES, cuadro de datos y objetivo, <strong>marco teórico resumido al inicio</strong>, 8 ejercicios estándar progresivos, <strong>4 problemas Corte Puntaje Nacional</strong> y su <strong>Solucionario Paso a Paso en PDF</strong> aparte.
            </p>
          </div>
        </section>

        <section class="guide-hub-grid">
          ${guideCardsHtml}
        </section>
      </div>
    `;
  }

  const chapterCardsHtml = (axis.subtopics || [])
    .map((topic, idx) => {
      const ch = chapters.find((c) => c.id === topic.id);
      const numStr = String(idx + 1).padStart(2, '0');
      const bankCount = getTopicQuestions(axisBank, topic.id).length;

      if (!ch) {
        return `
          <article class="chapter-card is-upcoming">
            <div class="chapter-card-top">
              <span class="chapter-num-pill">Cap. ${numStr}</span>
              <span class="chapter-status-pill is-soon">Próxima publicación</span>
            </div>
            <h3 class="chapter-card-title">${topic.title}</h3>
            <p class="chapter-card-desc">${topic.description}</p>
            <div class="chapter-card-meta">
              <span>${bankCount > 0 ? `${bankCount} preguntas disponibles en Ejercicios` : 'En preparación editorial'}</span>
            </div>
          </article>
        `;
      }

      const studied = isChapterStudied(ch.id);
      const demreCount = (ch.demreQuestionIds || []).filter((id) => axisBank.some((q) => q.id === id)).length;

      return `
        <button
          type="button"
          class="chapter-card is-ready ${studied ? 'is-studied' : ''} stagger-item"
          style="--i:${idx}"
          data-action="materia-open-chapter"
          data-chapter="${ch.id}"
        >
          <div class="chapter-card-top">
            <span class="chapter-num-pill">Capítulo ${ch.chapterNum}</span>
            <span class="chapter-status-pill ${studied ? 'is-done' : 'is-ready'}">
              ${studied ? `${icon('check', 12)} Estudiado` : ch.readingTime}
            </span>
          </div>
          <h3 class="chapter-card-title">${ch.title}</h3>
          <p class="chapter-card-desc">${ch.subtitle}</p>
          <div class="chapter-card-chips">
            <span>${ch.sections.length} secciones</span>
            <span>${ch.workedExamples.length} ejemplos</span>
            <span>${demreCount} DEMRE</span>
            <span>${ch.guideExercises.length} guía</span>
          </div>
          <div class="chapter-card-foot">
            <span>Abrir capítulo</span>
            ${icon('arrowRight', 15, 'arrow-shift')}
          </div>
        </button>
      `;
    })
    .join('');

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

      ${hubToggleHtml}

      <!-- Banner Sobrio del Libro Compilado -->
      <section class="book-hub-banner">
        <div class="book-mini-cover" aria-hidden="true">
          <div class="book-mini-band"></div>
          <div class="book-mini-body">
            <div class="book-mini-series">SIGMA PAES</div>
            <div class="book-mini-kicker">${meta.volumeCode}</div>
            <div class="book-mini-title">${axis.title}</div>
            <div class="book-mini-rule"></div>
            <div class="book-mini-sub">Matemática M1</div>
          </div>
        </div>

        <div class="book-hub-main">
          <div class="book-hub-kicker-row">
            <span class="axis-kicker ${axis.theme}">${meta.volumeCode} · Eje ${axis.num}</span>
            <span class="chapter-studied-pill tabular-nums">${chapters.length} de ${meta.plannedChapters} capítulos · ${studiedCount} estudiados</span>
          </div>
          <h1 class="book-hub-title">${meta.bookTitle}</h1>
          <p class="book-hub-desc">${meta.bookSubtitle}</p>
          <p class="book-hub-note">
            Edición con portada clásica, índice navegable dentro del PDF, teoría en tipografía de libro, ejemplos resueltos paso a paso, ítems oficiales DEMRE, formulario y guía imprimible.
          </p>

          <div class="book-hub-actions">
            <button
              type="button"
              class="btn-interactive btn-primary"
              data-action="materia-export-book"
              ${isExporting || !chapters.length ? 'disabled' : ''}
            >
              ${icon('download', 16)}
              <span>${isExporting && exportingLabel === 'book' ? 'Generando Libro PDF...' : `Descargar Libro de ${axis.title} (${chapters.length} caps. PDF)`}</span>
            </button>

            <button
              type="button"
              class="btn-interactive btn-outline"
              data-action="materia-export-axis-formulas"
              ${isExporting || !chapters.length ? 'disabled' : ''}
            >
              ${icon('file', 16)}
              <span>${isExporting && exportingLabel === 'axis-formulas' ? 'Generando...' : 'Formulario Maestro (PDF)'}</span>
            </button>
          </div>
        </div>
      </section>

      <div class="section-label">Capítulos del ${meta.bookTitle}</div>
      <section class="chapter-grid">
        ${chapterCardsHtml}
      </section>
    </div>
  `;
}

export function renderChapterReaderView(state, axis, chapter, axisBank = []) {
  const mState = state.materia || {};
  const activeTab = mState.activeTab || 'libro';
  const openSolutions = mState.openSolutions || {};
  const qcAnswers = mState.quickCheckAnswers || {};
  const isExporting = Boolean(mState.isExportingPdf);
  const exportingLabel = mState.exportingLabel || '';
  const studied = isChapterStudied(chapter.id);
  const chapters = getAxisChapters(axis.id);
  const chIdx = chapters.findIndex((c) => c.id === chapter.id);
  const prevCh = chIdx > 0 ? chapters[chIdx - 1] : null;
  const nextCh = chIdx >= 0 && chIdx < chapters.length - 1 ? chapters[chIdx + 1] : null;
  const bankTopicCount = getTopicQuestions(axisBank, chapter.id).length;

  const demreQuestions = (chapter.demreQuestionIds || [])
    .map((id) => axisBank.find((q) => q.id === id))
    .filter(Boolean);
  const chapterFormulaGroups = getChapterFormulaGroups(chapter, axis.id);
  const formulaItemsCount = chapterFormulaGroups.reduce((sum, g) => sum + (g.items || []).length, 0);

  const animClass = state.skipViewAnimation ? '' : 'view-enter';

  const tocItems = [
    { id: 'book-cover', code: '⌂', label: 'Portada', tab: 'libro' },
    { id: 'book-toc-inline', code: '≡', label: 'Índice del capítulo', tab: 'libro' },
    ...((chapter.symbology || []).length ? [{ id: 'book-symbology', code: `${chapter.chapterNum}.0`, label: 'Simbología (desde cero)', tab: 'libro' }] : []),
    ...(chapter.sections || []).map((s) => ({ id: s.id, code: s.num, label: s.title, tab: 'libro' })),
    { id: 'book-examples', code: 'E', label: `Ejemplos resueltos (${chapter.workedExamples.length})`, tab: 'libro' },
    { id: 'book-demre', code: 'P', label: `Problemas DEMRE (${demreQuestions.length})`, tab: 'libro' },
    { id: 'book-traps', code: '!', label: `Errores frecuentes (${chapter.traps.length})`, tab: 'libro' },
    { id: 'book-quickcheck', code: '✓', label: `Autoevaluación (${chapter.quickCheck.length})`, tab: 'libro' },
    { id: 'book-formulas', code: 'F', label: 'Formulario del capítulo', tab: 'libro' }
  ];

  let bodyContentHtml = '';

  if (activeTab === 'libro') {
    const sectionsHtml = (chapter.sections || [])
      .map(
        (sec) => `
        <section id="${sec.id}" class="book-section">
          <div class="book-sec-head">
            <h2><span class="book-sec-num">${sec.num}</span> ${sec.title}</h2>
            <button type="button" class="book-back-toc" data-action="materia-scroll-to" data-target="book-toc-inline">↑ Índice</button>
          </div>
          ${sec.summary ? `<p class="book-sec-lead">${renderMathHtml(sec.summary)}</p>` : ''}
          ${(sec.blocks || []).map(renderContentBlock).join('')}
        </section>
      `
      )
      .join('');

    const examplesHtml = (chapter.workedExamples || [])
      .map((ex) => {
        const isOpen = Boolean(openSolutions[ex.id]);
        return `
          <article class="book-example">
            <div class="book-example-head">
              <h3>${ex.code}. ${renderMathHtml(ex.title)}</h3>
              <div class="book-diff-label">${ex.difficulty}</div>
            </div>
            <div class="book-example-stmt">${renderMathHtml(ex.statement)}</div>
            <div class="book-example-actions">
              <button
                type="button"
                class="btn-interactive btn-outline book-sol-toggle"
                data-action="materia-toggle-solution"
                data-sol-id="${ex.id}"
              >
                ${icon(isOpen ? 'eyeOff' : 'eye', 14)}
                <span>${isOpen ? 'Ocultar solución' : 'Ver solución paso a paso'}</span>
              </button>
              ${isOpen ? `<div class="book-ans-chip"><strong>Respuesta:</strong> ${renderMathHtml(ex.answer)}</div>` : ''}
            </div>
            ${
              isOpen
                ? `<div class="book-solution-drawer">
                    <div class="book-sol-heading">Solución.</div>
                    ${(ex.steps || []).map((st) => `<div class="book-step-item">${renderMathHtml(st)}</div>`).join('')}
                    ${ex.takeaway ? `<div class="book-takeaway-box"><strong>Observación:</strong> ${renderMathHtml(ex.takeaway)}</div>` : ''}
                    <div class="book-qed" aria-hidden="true">□</div>
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    const demreHtml = demreQuestions
      .map((q, idx) => {
        const solKey = `demre-${q.id}`;
        const isOpen = Boolean(openSolutions[solKey]);
        const figHtml = q.figura_url
          ? `<div class="book-demre-fig"><img src="${q.figura_url}" alt="Figura problema DEMRE ${idx + 1}" /></div>`
          : '';
        const optsHtml = (q.opciones || [])
          .map((opt) => {
            const isKey = isOpen && opt.id === q.correcta;
            const optText = opt.texto && String(opt.texto).trim() ? renderMathHtml(opt.texto) : '';
            const optImg = opt.imagen_url
              ? `<img src="${opt.imagen_url}" alt="Alternativa ${opt.id}" class="book-opt-img" />`
              : '';
            return `<div class="book-demre-opt ${isKey ? 'is-key' : ''}"><strong>${opt.id})</strong> ${optText}${isKey ? ' <strong class="book-key-mark">✓ Correcta</strong>' : ''}${optImg}</div>`;
          })
          .join('');
        const solSvgHtml = q.solucion_svg
          ? `<div class="book-svg-frame book-sol-svg">${q.solucion_svg}</div>`
          : '';

        return `
          <article class="book-demre">
            <div class="book-example-head">
              <h3>Problema DEMRE ${idx + 1}. ${q.id} · ${q.subtema || axis.title}</h3>
              <div class="book-diff-label">${q.habilidad || 'M1'}</div>
            </div>
            ${q.fuente ? `<div class="book-demre-source">${q.fuente}</div>` : ''}
            <div class="book-example-stmt">${renderMathHtml(q.enunciado)}</div>
            ${figHtml}
            <div class="book-demre-opts">${optsHtml}</div>
            <div class="book-example-actions">
              <button
                type="button"
                class="btn-interactive btn-outline book-sol-toggle"
                data-action="materia-toggle-solution"
                data-sol-id="${solKey}"
              >
                ${icon(isOpen ? 'eyeOff' : 'eye', 14)}
                <span>${isOpen ? 'Ocultar solución' : 'Ver solución y clave'}</span>
              </button>
              ${isOpen ? `<div class="book-ans-chip">Clave oficial: <strong>${q.correcta}</strong></div>` : ''}
            </div>
            ${
              isOpen
                ? `<div class="book-solution-drawer">
                    <div class="book-sol-heading">Solución.</div>
                    ${(q.desarrolloPasoAPaso || []).map((st) => `<div class="book-step-item">${renderMathHtml(st)}</div>`).join('')}
                    ${solSvgHtml}
                    ${q.demreTip ? `<div class="book-takeaway-box"><strong>Nota PAES:</strong> ${renderMathHtml(q.demreTip)}</div>` : ''}
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    const trapsHtml = (chapter.traps || [])
      .map(
        (t) => `
        <article class="book-trap">
          <h4 class="book-trap-title">${renderMathHtml(t.title)}</h4>
          <div class="book-trap-compare">
            <div class="book-trap-bad">
              <div class="book-trap-label">Incorrecto</div>
              <div class="book-trap-math">${renderMathHtml(t.wrong)}</div>
            </div>
            <div class="book-trap-good">
              <div class="book-trap-label">Correcto</div>
              <div class="book-trap-math">${renderMathHtml(t.right)}</div>
            </div>
          </div>
          <p class="book-trap-exp">${renderMathHtml(t.explanation)}</p>
        </article>
      `
      )
      .join('');

    const qcHtml = (chapter.quickCheck || [])
      .map((item, idx) => {
        const picked = qcAnswers[item.id];
        const isCorrect = picked === item.correct;
        return `
          <article class="book-qc">
            <div class="book-qc-prompt"><strong>Autoevaluación ${idx + 1}.</strong> ${renderMathHtml(item.prompt)}</div>
            <div class="book-qc-options">
              ${(item.options || [])
                .map((opt) => {
                  let cls = '';
                  if (picked) {
                    if (opt.id === item.correct) cls = 'is-correct';
                    else if (opt.id === picked) cls = 'is-wrong';
                  }
                  return `
                    <button
                      type="button"
                      class="book-qc-opt ${cls}"
                      data-action="materia-quick-check"
                      data-qc-id="${item.id}"
                      data-option="${opt.id}"
                    >
                      <strong>${opt.id})</strong>
                      <div class="book-qc-opt-txt">${renderMathHtml(opt.text)}</div>
                    </button>
                  `;
                })
                .join('')}
            </div>
            ${
              picked
                ? `<div class="book-qc-feedback ${isCorrect ? 'is-ok' : 'is-err'}">
                    <strong>${isCorrect ? 'Correcto.' : `Incorrecto (clave ${item.correct}).`}</strong>
                    ${renderMathHtml(item.explanation)}
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');

    bodyContentHtml = `
      <div class="book-reader-layout">
        <aside class="book-toc-aside" aria-label="Índice del capítulo">
          <div class="book-toc-card">
            <div class="book-toc-card-lbl">Índice · Cap. ${chapter.chapterNum}</div>
            <nav class="book-toc-nav">
              ${tocItems
                .map(
                  (t) => `
                  <button type="button" class="book-toc-link" data-action="materia-scroll-to" data-target="${t.id}">
                    <span class="toc-code">${t.code}</span>
                    <span class="toc-txt">${t.label}</span>
                  </button>
                `
                )
                .join('')}
              <button type="button" class="book-toc-link" data-action="materia-tab" data-tab="formulas">
                <span class="toc-code">⊞</span>
                <span class="toc-txt">Hoja de Fórmulas</span>
              </button>
              <button type="button" class="book-toc-link" data-action="materia-tab" data-tab="guia">
                <span class="toc-code">G</span>
                <span class="toc-txt">Guía de Práctica (${chapter.guideExercises.length})</span>
              </button>
            </nav>

            <div class="book-toc-chapters">
              <div class="book-toc-card-lbl" style="margin-top:0.9rem;">Capítulos publicados</div>
              ${chapters
                .map(
                  (c) => `
                  <button
                    type="button"
                    class="book-toc-ch-btn ${c.id === chapter.id ? 'is-current' : ''}"
                    data-action="materia-open-chapter"
                    data-chapter="${c.id}"
                  >
                    <span>${c.chapterNum} · ${c.title}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        </aside>

        <article class="book-paper-stage">
          <!-- PORTADA MINIMALISTA DE LIBRO CLÁSICO -->
          <section id="book-cover" class="book-web-cover">
            <div class="book-web-cover-band" aria-hidden="true"></div>
            <div class="book-web-cover-sheet">
              ${renderBrandCorners()}
              <div class="book-cover-top">
                <div class="book-cover-series">Colección Sigma PAES · Matemática M1</div>
                <div class="book-cover-hairline"></div>
              </div>

              <div class="book-cover-center">
                <div class="book-cover-volume">${chapter.volumeTitle} · Capítulo ${chapter.chapterNum}</div>
                <h1 class="book-cover-title">${chapter.title}</h1>
                <p class="book-cover-sub">${renderMathHtml(chapter.subtitle)}</p>
                ${renderWebCoverGeometrySvg(chapter.symbol)}
              </div>

              <div class="book-cover-bottom">
                <div class="book-cover-hairline"></div>
                <div class="book-cover-publisher">
                  <strong>Sigma PAES Editorial</strong>
                  <span>${chapter.edition}</span>
                </div>
              </div>
            </div>
          </section>

          <!-- ÍNDICE EDITORIAL FUNCIONAL -->
          <section id="book-toc-inline" class="book-inline-toc">
            <div class="book-inline-toc-lbl">Índice de contenidos</div>
            <div class="book-inline-toc-grid">
              ${tocItems
                .slice(2)
                .map(
                  (t) => `
                  <button type="button" class="book-inline-toc-row" data-action="materia-scroll-to" data-target="${t.id}">
                    <span class="num">${t.code}</span>
                    <span class="name">${t.label}</span>
                    <span class="dots"></span>
                    <span class="go">Ir →</span>
                  </button>
                `
                )
                .join('')}
              <button type="button" class="book-inline-toc-row" data-action="materia-tab" data-tab="guia">
                <span class="num">${chapter.chapterNum}.G</span>
                <span class="name">Ejercicios propuestos y solucionario (${chapter.guideExercises.length})</span>
                <span class="dots"></span>
                <span class="go">Abrir →</span>
              </button>
            </div>
          </section>

          <!-- OBJETIVOS (AL ESTILO DE STEWART / LARSON, FUERA DE LA PORTADA) -->
          <section class="book-objectives-note">
            <div class="book-objectives-title">Objetivos de aprendizaje · Capítulo ${chapter.chapterNum}</div>
            <ul>
              ${(chapter.objectives || []).map((o) => `<li>${renderMathHtml(o)}</li>`).join('')}
            </ul>
          </section>

          <!-- SIMBOLOGÍA DESDE CERO -->
          ${
            (chapter.symbology || []).length
              ? `
            <section id="book-symbology" class="book-section">
              <div class="book-sec-head">
                <h2><span class="book-sec-num">${chapter.chapterNum}.0</span> Simbología y lectura matemática</h2>
                <button type="button" class="book-back-toc" data-action="materia-scroll-to" data-target="book-toc-inline">↑ Índice</button>
              </div>
              <p class="book-sec-lead">Antes de empezar: qué significa y cómo se lee en voz alta cada símbolo utilizado en este capítulo.</p>
              <div class="book-table-scroll">
                <table class="book-table book-sym-table">
                  <thead>
                    <tr>
                      <th style="width:20%;">Símbolo</th>
                      <th style="width:28%;">Cómo se lee</th>
                      <th>Significado y ejemplo</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${chapter.symbology
                      .map(
                        (s) => `
                        <tr>
                          <td class="sym-cell">${renderMathHtml(s.symbol)}</td>
                          <td><strong>${renderMathHtml(s.reading)}</strong></td>
                          <td>${renderMathHtml(s.meaning)}</td>
                        </tr>
                      `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </section>
          `
              : ''
          }

          <!-- SECCIONES TEÓRICAS -->
          ${sectionsHtml}

          <!-- EJEMPLOS RESUELTOS -->
          <section id="book-examples" class="book-section">
            <div class="book-sec-head">
              <h2><span class="book-sec-num">${chapter.chapterNum}.E</span> Ejemplos resueltos</h2>
              <div class="book-sec-head-actions">
                <button type="button" class="btn-interactive btn-outline book-sol-toggle" data-action="materia-toggle-all-solutions" data-scope="examples">
                  <span>${mState.allExamplesOpen ? 'Contraer todos' : 'Expandir todos'}</span>
                </button>
                <button type="button" class="book-back-toc" data-action="materia-scroll-to" data-target="book-toc-inline">↑ Índice</button>
              </div>
            </div>
            <p class="book-sec-lead">Intenta resolver cada problema antes de desplegar su desarrollo completo.</p>
            <div class="book-cards-stack">
              ${examplesHtml}
            </div>
          </section>

          <!-- PROBLEMAS OFICIALES DEMRE -->
          <section id="book-demre" class="book-section">
            <div class="book-sec-head">
              <h2><span class="book-sec-num">${chapter.chapterNum}.P</span> Problemas oficiales DEMRE</h2>
              <div class="book-sec-head-actions">
                <button type="button" class="btn-interactive btn-outline book-sol-toggle" data-action="materia-toggle-all-solutions" data-scope="demre">
                  <span>${mState.allDemreOpen ? 'Contraer soluciones' : 'Mostrar todas'}</span>
                </button>
                <button type="button" class="book-back-toc" data-action="materia-scroll-to" data-target="book-toc-inline">↑ Índice</button>
              </div>
            </div>
            <p class="book-sec-lead">Extraídos directamente del banco oficial de Sigma PAES con desarrollo paso a paso.</p>
            <div class="book-cards-stack">
              ${demreHtml}
            </div>
          </section>

          <!-- ERRORES FRECUENTES -->
          <section id="book-traps" class="book-section">
            <div class="book-sec-head">
              <h2><span class="book-sec-num">${chapter.chapterNum}.!</span> Errores frecuentes en la PAES</h2>
              <button type="button" class="book-back-toc" data-action="materia-scroll-to" data-target="book-toc-inline">↑ Índice</button>
            </div>
            <p class="book-sec-lead">Comparación directa entre el error común y el procedimiento correcto.</p>
            <div class="book-traps-grid">
              ${trapsHtml}
            </div>
          </section>

          <!-- AUTOEVALUACIÓN RÁPIDA -->
          <section id="book-quickcheck" class="book-section">
            <div class="book-sec-head">
              <h2><span class="book-sec-num">${chapter.chapterNum}.A</span> Autoevaluación rápida</h2>
              <button type="button" class="book-back-toc" data-action="materia-scroll-to" data-target="book-toc-inline">↑ Índice</button>
            </div>
            <p class="book-sec-lead">Tres preguntas de verificación inmediata para comprobar lo estudiado.</p>
            <div class="book-cards-stack">
              ${qcHtml}
            </div>
          </section>

          <!-- RESUMEN DE FÓRMULAS -->
          <section id="book-formulas" class="book-section">
            <div class="book-sec-head">
              <h2><span class="book-sec-num">${chapter.chapterNum}.F</span> Formulario del capítulo</h2>
              <div class="book-sec-head-actions">
                <button type="button" class="btn-interactive btn-outline book-sol-toggle" data-action="materia-export-formulas" ${isExporting ? 'disabled' : ''}>
                  ${icon('download', 14)}
                  <span>${isExporting && exportingLabel === 'formulas' ? 'Generando...' : 'Descargar PDF'}</span>
                </button>
                <button type="button" class="book-back-toc" data-action="materia-scroll-to" data-target="book-toc-inline">↑ Índice</button>
              </div>
            </div>
            ${renderFormulaGroupsWeb(chapterFormulaGroups)}
          </section>

          <!-- PIE DE NAVEGACIÓN -->
          <section class="book-bottom-cta">
            <div class="book-bottom-cta-main">
              <h3>Continúa tu práctica en ${chapter.title}</h3>
              <p>Revisa la guía imprimible de ${chapter.guideExercises.length} ejercicios o practica en el banco con las ${bankTopicCount} preguntas reales.</p>
            </div>
            <div class="book-bottom-cta-btns">
              <button type="button" class="btn-interactive btn-outline" data-action="materia-tab" data-tab="guia">
                ${icon('file', 15)}
                <span>Abrir Guía (${chapter.guideExercises.length})</span>
              </button>
              <button type="button" class="btn-interactive btn-primary" data-action="materia-practice-topic" data-topic="${chapter.id}">
                ${icon('layers', 15)}
                <span>Practicar en el banco (${bankTopicCount})</span>
                ${icon('arrowRight', 14, 'arrow-shift')}
              </button>
            </div>
          </section>

          <div class="book-prev-next">
            ${
              prevCh
                ? `<button type="button" class="btn-interactive btn-outline" data-action="materia-open-chapter" data-chapter="${prevCh.id}">
                    ${icon('arrowLeft', 14)}
                    <span>Cap. ${prevCh.chapterNum} · ${prevCh.title}</span>
                  </button>`
                : '<span></span>'
            }
            ${
              nextCh
                ? `<button type="button" class="btn-interactive btn-outline" data-action="materia-open-chapter" data-chapter="${nextCh.id}">
                    <span>Cap. ${nextCh.chapterNum} · ${nextCh.title}</span>
                    ${icon('arrowRight', 14, 'arrow-shift')}
                  </button>`
                : '<span></span>'
            }
          </div>
        </article>
      </div>
    `;
  } else if (activeTab === 'formulas') {
    const isUnitFormula = Boolean(chapter.includeAllAxisFormulas);
    bodyContentHtml = `
      <section class="book-paper-stage book-paper-stage--wide">
        <div class="book-tab-head">
          <div>
            <span class="axis-kicker ${axis.theme}">${isUnitFormula ? `Compendio Integral · Unidad de ${axis.title}` : `Hoja de Fórmulas · Capítulo ${chapter.chapterNum}`}</span>
            <h2>${isUnitFormula ? `Formulario Completo · Toda la Unidad de ${axis.title}` : `Formulario de ${chapter.title} (${chapter.symbol})`}</h2>
            <p>${isUnitFormula ? `Reúne las ${formulaItemsCount} fórmulas, propiedades, criterios y equivalencias clave de los ${chapters.length} capítulos del eje ${axis.title} más los modelos integradores.` : `Síntesis exhaustiva de estudio con las ${formulaItemsCount} fórmulas, criterios, propiedades y equivalencias clave del capítulo.`}</p>
          </div>
          <button type="button" class="btn-interactive btn-primary" data-action="materia-export-formulas" ${isExporting ? 'disabled' : ''}>
            ${icon('download', 16)}
            <span>${isExporting && exportingLabel === 'formulas' ? 'Generando PDF...' : 'Descargar Formulario PDF'}</span>
          </button>
        </div>
        ${renderFormulaGroupsWeb(chapterFormulaGroups)}
      </section>
    `;
  } else {
    const guideAnswers = mState.guideAnswers || {};
    const allGuide = chapter.guideExercises || [];
    const standardGuide = allGuide.filter((g) => g.level !== 'Corte Puntaje Nacional');
    const advancedGuide = allGuide.filter((g) => g.level === 'Corte Puntaje Nacional');

    const renderGuideCard = (g) => {
      const solKey = `guide-${g.id}`;
      const isOpen = Boolean(openSolutions[solKey]);
      const picked = guideAnswers[g.id];
      const isCorrect = picked && picked === g.correct;
      const optsHtml = (g.options || []).length
        ? `
          <div class="book-qc-options">
            ${g.options
              .map((opt) => {
                let cls = '';
                if (picked) {
                  if (opt.id === g.correct) cls = 'is-correct';
                  else if (opt.id === picked) cls = 'is-wrong';
                }
                return `
                  <button
                    type="button"
                    class="book-qc-opt ${cls}"
                    data-action="materia-guide-answer"
                    data-guide-id="${g.id}"
                    data-option="${opt.id}"
                  >
                    <strong>${opt.id})</strong>
                    <div class="book-qc-opt-txt">${renderMathHtml(opt.text)}</div>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            picked
              ? `<div class="book-qc-feedback ${isCorrect ? 'is-ok' : 'is-err'}">
                  <strong>${isCorrect ? 'Correcto.' : `Incorrecto (clave ${g.correct}).`}</strong>
                  Puedes revisar el desarrollo completo abajo.
                </div>`
              : ''
          }
        `
        : '';

      const figHtml = g.figureSvg
        ? `<figure class="book-guide-figure ${g.figureLayout === 'side' ? 'book-guide-figure--side' : 'book-guide-figure--wide'}">${g.figureSvg}${g.figureCaption ? `<figcaption>${renderMathHtml(g.figureCaption)}</figcaption>` : ''}</figure>`
        : '';

      return `
        <article class="book-example">
          <div class="book-example-head">
            <h3>Ejercicio ${g.num}</h3>
            <div class="book-guide-head-tags">
              ${g.habilidad ? `<div class="book-hab-badge">${g.habilidad}</div>` : ''}
              <div class="book-diff-label">${g.level}</div>
            </div>
          </div>
          <div class="book-example-stmt">${renderMathHtml(g.statement)}</div>
          ${figHtml}
          ${optsHtml}
          ${g.hint ? `<div class="book-guide-hint"><strong>Sugerencia:</strong> ${renderMathHtml(g.hint)}</div>` : ''}
          <div class="book-example-actions">
            <button
              type="button"
              class="btn-interactive btn-outline book-sol-toggle"
              data-action="materia-toggle-solution"
              data-sol-id="${solKey}"
            >
              ${icon(isOpen ? 'eyeOff' : 'eye', 14)}
              <span>${isOpen ? 'Ocultar solución' : 'Ver respuesta y solución'}</span>
            </button>
            ${isOpen ? `<div class="book-ans-chip"><strong>Respuesta:</strong> ${renderMathHtml(g.answer)}</div>` : ''}
          </div>
          ${
            isOpen
              ? `<div class="book-solution-drawer">
                  <div class="book-sol-heading">Desarrollo paso a paso.</div>
                  ${(g.steps || []).map((st) => `<div class="book-step-item">${renderMathHtml(st)}</div>`).join('')}
                  ${g.demreTip ? `<div class="book-takeaway-box book-guide-tip">${renderMathHtml(g.demreTip)}</div>` : ''}
                  <div class="book-qed" aria-hidden="true">□</div>
                </div>`
              : ''
          }
        </article>
      `;
    };

    bodyContentHtml = `
      <section class="book-paper-stage book-paper-stage--wide">
        <div class="book-tab-head">
          <div>
            <span class="axis-kicker ${axis.theme}">Guía de Entrenamiento Avanzado · Nº ${chapter.chapterNum}</span>
            <h2>Guía PAES M1: ${chapter.title} (${allGuide.length} preguntas)</h2>
            <p>PDF estilo LaTeX universitario blanco y negro con <strong>marco teórico inicial</strong>, ${standardGuide.length} preguntas estándar y ${advancedGuide.length} de <strong>Corte Puntaje Nacional</strong>. Incluye Solucionario paso a paso descargable aparte.</p>
          </div>
          <div class="book-tab-head-btns">
            <button type="button" class="btn-interactive btn-outline" data-action="materia-export-guide" data-solutions="false" ${isExporting ? 'disabled' : ''}>
              ${icon('download', 15)}
              <span>${isExporting && exportingLabel === 'guide-plain' ? 'Generando...' : 'Guía PDF (Teoría + 12)'}</span>
            </button>
            <button type="button" class="btn-interactive btn-primary" data-action="materia-export-guide" data-solutions="true" ${isExporting ? 'disabled' : ''}>
              ${icon('download', 15)}
              <span>${isExporting && exportingLabel === 'guide-sol' ? 'Generando...' : 'Solucionario PDF'}</span>
            </button>
          </div>
        </div>

        <div class="book-guide-toolbar">
          ${
            chapter.guideTheory
              ? `<button type="button" class="btn-interactive btn-outline book-sol-toggle" data-action="materia-toggle-guide-theory">
                  ${icon(mState.guideTheoryOpen === false ? 'eye' : 'eyeOff', 14)}
                  <span>${mState.guideTheoryOpen === false ? 'Mostrar Marco Teórico' : 'Ocultar Marco Teórico'}</span>
                </button>`
              : ''
          }
          <button type="button" class="btn-interactive btn-outline book-sol-toggle" data-action="materia-toggle-all-solutions" data-scope="guide">
            <span>${mState.allGuideOpen ? 'Ocultar todas las soluciones' : 'Mostrar todas las soluciones'}</span>
          </button>
          <button type="button" class="btn-interactive btn-outline book-sol-toggle" data-action="materia-practice-topic" data-topic="${chapter.id}">
            ${icon('layers', 14)}
            <span>Ir al banco online (${bankTopicCount} preg.) →</span>
          </button>
        </div>

        ${
          chapter.guideTheory && mState.guideTheoryOpen !== false
            ? `<section class="web-guide-theory-card" aria-label="Marco teórico de la guía">${renderGuideTheoryHtml(chapter, { mode: 'web' })}</section>`
            : ''
        }

        <div class="book-cards-stack">
          ${standardGuide.map(renderGuideCard).join('')}
        </div>

        ${
          advancedGuide.length
            ? `
              <div class="web-advanced-banner">
                <strong>SECCIÓN DE ALTA EXIGENCIA COGNITIVA — CORTE PUNTAJE NACIONAL</strong>
                <span>Problemas avanzados de modelamiento, razonamiento algebraico y detección de errores PAES M1.</span>
              </div>
              <div class="book-cards-stack">
                ${advancedGuide.map(renderGuideCard).join('')}
              </div>
            `
            : ''
        }
      </section>
    `;
  }

  return `
    <div class="${animClass}">
      <div class="breadcrumb-bar">
        <div class="breadcrumb-trail">
          <button type="button" class="breadcrumb-link" data-action="select-section" data-section="inicio">Inicio</button>
          <span>/</span>
          <button type="button" class="breadcrumb-link" data-action="materia-back-to-chapters">${axis.title} · Materia</button>
          <span>/</span>
          <span class="breadcrumb-current">Cap. ${chapter.chapterNum} · ${chapter.title}</span>
        </div>

        <button type="button" class="btn-interactive btn-outline" data-action="materia-back-to-chapters">
          ${icon('arrowLeft', 15)}
          <span>Volver a capítulos</span>
        </button>
      </div>

      <div class="book-chapter-topbar">
        <div class="book-chapter-topbar-info">
          <div class="book-chapter-topbar-kicker">Eje ${axis.num} · ${axis.title} · Capítulo ${chapter.chapterNum}</div>
          <div class="book-chapter-topbar-title">${chapter.title} (${chapter.symbol})</div>
        </div>
        <div class="book-toolbar-actions">
          <button
            type="button"
            class="btn-interactive btn-outline book-study-btn ${studied ? 'is-studied' : ''}"
            data-action="materia-toggle-studied"
            data-chapter="${chapter.id}"
          >
            ${icon('check', 14)}
            <span>${studied ? 'Estudiado' : 'Marcar estudiado'}</span>
          </button>
          <button
            type="button"
            class="btn-interactive btn-primary book-pdf-btn"
            data-action="materia-export-chapter"
            ${isExporting ? 'disabled' : ''}
          >
            ${icon('download', 15)}
            <span>${isExporting && exportingLabel === 'chapter' ? 'Generando PDF...' : 'Descargar Capítulo PDF'}</span>
          </button>
        </div>
      </div>

      <div class="book-mode-grid" role="tablist" aria-label="¿Qué quieres abrir en este capítulo?">
        <button
          type="button"
          class="book-mode-card ${activeTab === 'libro' ? 'is-active' : ''}"
          data-action="materia-tab"
          data-tab="libro"
          role="tab"
          aria-selected="${activeTab === 'libro'}"
        >
          <div class="book-mode-head">
            <div class="book-mode-icon">${icon('book', 20)}</div>
            <div class="book-mode-badges">
              <div class="book-mode-badge">${chapter.sections.length} secc. · ${chapter.workedExamples.length} ej.</div>
              ${activeTab === 'libro' ? '<div class="book-mode-active-pill">Viendo ahora ✓</div>' : ''}
            </div>
          </div>
          <div class="book-mode-title">Libro completo</div>
          <div class="book-mode-desc">Simbología desde cero, teoría profunda, ejemplos paso a paso, ítems DEMRE y autoevaluación.</div>
        </button>

        <button
          type="button"
          class="book-mode-card ${activeTab === 'formulas' ? 'is-active' : ''}"
          data-action="materia-tab"
          data-tab="formulas"
          role="tab"
          aria-selected="${activeTab === 'formulas'}"
        >
          <div class="book-mode-head">
            <div class="book-mode-icon">${icon('layers', 20)}</div>
            <div class="book-mode-badges">
              <div class="book-mode-badge">${chapter.includeAllAxisFormulas ? 'Toda la unidad · ' : ''}${formulaItemsCount} fórm.</div>
              ${activeTab === 'formulas' ? '<div class="book-mode-active-pill">Viendo ahora ✓</div>' : ''}
            </div>
          </div>
          <div class="book-mode-title">${chapter.includeAllAxisFormulas ? 'Formulario de la Unidad' : 'Formulario completo'}</div>
          <div class="book-mode-desc">${chapter.includeAllAxisFormulas ? 'Compendio maestro con todas las fórmulas de Enteros, Racionales, Porcentajes, Potencias, Raíces e Integrados.' : 'Todas las fórmulas, propiedades, criterios, equivalencias y tablas clave del capítulo en PDF.'}</div>
        </button>

        <button
          type="button"
          class="book-mode-card ${activeTab === 'guia' ? 'is-active' : ''}"
          data-action="materia-tab"
          data-tab="guia"
          role="tab"
          aria-selected="${activeTab === 'guia'}"
        >
          <div class="book-mode-head">
            <div class="book-mode-icon">${icon('file', 20)}</div>
            <div class="book-mode-badges">
              <div class="book-mode-badge">${chapter.guideExercises.length} preg. · LaTeX B&amp;N</div>
              ${activeTab === 'guia' ? '<div class="book-mode-active-pill">Viendo ahora ✓</div>' : ''}
            </div>
          </div>
          <div class="book-mode-title">Guía de Entrenamiento (${chapter.guideExercises.length})</div>
          <div class="book-mode-desc">Marco teórico con diagramas, 12 preguntas tipo DEMRE (4 habilidades + Corte PN) y Solucionario extenso.</div>
        </button>
      </div>

      ${bodyContentHtml}
    </div>
  `;
}
