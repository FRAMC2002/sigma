/**
 * Sigma PAES — Generador Editorial de Libros, Formularios y Guías en PDF
 * Diseño inspirado en clásicos de la edición matemática:
 *   · Michael Spivak (Calculus) — tipografía serif clásica, prosa limpia, amplio aire.
 *   · Springer UTM — portada minimalista con trazo geométrico sutil y banda estructural.
 *   · LaTeX amsthm / booktabs — teoremas, definiciones, ejemplos cerrados con □ y tablas limpias.
 *   · Índice 100% navegable mediante enlaces internos <a href="#..."> nativos del PDF.
 */

import { renderMathHtml } from './mathRenderer.js';
import { resolveAssetUrl, sanitizeFilename, exportHtmlAsPdf } from './pdfExporter.js';
import { getBookMetadata, getAxisSymbology, getChapterFormulaGroups } from '../data/materia/index.js';
import { renderGuideTheoryHtml } from './guideTheoryRenderer.js';

function getLogoSrc() {
  return resolveAssetUrl('./public/icons/sigma-paes-logo.svg');
}

function getDateLabel() {
  return new Date().toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

function renderCornerEmblems(logoSrc) {
  return `
    <img class="book-pdf-corner book-pdf-corner--tl" src="${logoSrc}" alt="Sigma PAES" />
    <img class="book-pdf-corner book-pdf-corner--tr" src="${logoSrc}" alt="Sigma PAES" />
    <img class="book-pdf-corner book-pdf-corner--bl" src="${logoSrc}" alt="Sigma PAES" />
    <img class="book-pdf-corner book-pdf-corner--br" src="${logoSrc}" alt="Sigma PAES" />
  `;
}

function renderCoverGeometrySvg(symbol = '∑') {
  const symStr = String(symbol || '∑');
  const len = symStr.length;
  const fontSize = len >= 4 ? 22 : len === 3 ? 25 : 38;
  const yPos = len >= 4 ? 63 : len === 3 ? 64 : 68;
  return `
    <svg class="book-pdf-cover-art" viewBox="0 0 360 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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

function renderPdfCover({ logoSrc, seriesLine, volumeLine, title, subtitle, symbol, publisherLine }) {
  return `
    <section class="book-pdf-cover">
      <div class="book-pdf-cover-band" aria-hidden="true"></div>
      <div class="book-pdf-cover-sheet">
        ${renderCornerEmblems(logoSrc)}
        <div class="book-pdf-cover-top">
          <div class="book-pdf-cover-series">${seriesLine}</div>
          <div class="book-pdf-cover-hairline"></div>
        </div>

        <div class="book-pdf-cover-center">
          <div class="book-pdf-cover-volume">${volumeLine}</div>
          <h1 class="book-pdf-cover-title">${title}</h1>
          <p class="book-pdf-cover-sub">${renderMathHtml(subtitle)}</p>
          ${renderCoverGeometrySvg(symbol)}
        </div>

        <div class="book-pdf-cover-bottom">
          <div class="book-pdf-cover-hairline"></div>
          <div class="book-pdf-cover-publisher">
            <strong>Sigma PAES Editorial</strong>
            <span>${publisherLine || 'Edición Admisión 2027'}</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function wrapWithRunningCorners({ logoSrc, runningTitle, runningSubtitle, bodyHtml }) {
  return `
    <table class="book-print-frame">
      <thead>
        <tr>
          <td>
            <div class="book-running-head">
              <div class="book-running-brand">
                <img src="${logoSrc}" alt="Sigma PAES" />
                <span>${runningTitle}</span>
              </div>
              <div class="book-running-brand book-running-right">
                <span>${runningSubtitle}</span>
                <img src="${logoSrc}" alt="Sigma PAES" />
              </div>
            </div>
          </td>
        </tr>
      </thead>
      <tfoot>
        <tr>
          <td>
            <div class="book-running-foot">
              <div class="book-running-brand">
                <img src="${logoSrc}" alt="Sigma PAES" />
                <span>Sigma PAES Editorial · Matemática M1</span>
              </div>
              <div class="book-running-brand book-running-right">
                <span>${getDateLabel()}</span>
                <img src="${logoSrc}" alt="Sigma PAES" />
              </div>
            </div>
          </td>
        </tr>
      </tfoot>
      <tbody>
        <tr>
          <td class="book-print-content-cell">
            ${bodyHtml}
          </td>
        </tr>
      </tbody>
    </table>
  `;
}

function renderBlockHtml(block) {
  if (!block) return '';
  switch (block.type) {
    case 'paragraph':
      return `<p class="book-pdf-p">${renderMathHtml(block.text)}</p>`;
    case 'definition':
      return `
        <div class="book-pdf-env book-pdf-env--def">
          <div class="book-pdf-env-head">${renderMathHtml(block.label || 'Definición')}</div>
          <div class="book-pdf-env-body">${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'property':
      return `
        <div class="book-pdf-env book-pdf-env--prop">
          <div class="book-pdf-env-head">${renderMathHtml(block.label || 'Propiedad')}</div>
          <div class="book-pdf-env-body">${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'strategy':
      return `
        <div class="book-pdf-env book-pdf-env--strat">
          <div class="book-pdf-env-head">${renderMathHtml(block.label || 'Observación y estrategia PAES')}</div>
          <div class="book-pdf-env-body">${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'formula':
      return `
        <div class="book-pdf-display-formula">
          ${block.label ? `<div class="book-pdf-display-lbl">${renderMathHtml(block.label)}</div>` : ''}
          <div>${renderMathHtml(block.text)}</div>
        </div>
      `;
    case 'list':
      return `
        <ul class="book-pdf-list">
          ${(block.items || []).map((item) => `<li>${renderMathHtml(item)}</li>`).join('')}
        </ul>
      `;
    case 'table':
      return `
        <div class="book-pdf-table-wrap">
          ${block.caption ? `<div class="book-pdf-caption">${renderMathHtml(block.caption)}</div>` : ''}
          <table class="book-pdf-table">
            <thead>
              <tr>${(block.headers || []).map((h) => `<th>${renderMathHtml(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${(block.rows || [])
                .map((row) => `<tr>${row.map((cell) => `<td>${renderMathHtml(cell)}</td>`).join('')}</tr>`)
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    case 'svg':
      return `
        <figure class="book-pdf-figure">
          <div class="book-pdf-svg">${block.markup || ''}</div>
          ${block.caption ? `<figcaption>${renderMathHtml(block.caption)}</figcaption>` : ''}
        </figure>
      `;
    default:
      return '';
  }
}

function renderObjectivesIntro(objectives = [], chapterLabel = '') {
  if (!objectives.length) return '';
  return `
    <div class="book-pdf-objectives-note">
      <div class="book-pdf-objectives-title">Objetivos de aprendizaje ${chapterLabel ? `· ${chapterLabel}` : ''}</div>
      <ul>
        ${objectives.map((o) => `<li>${renderMathHtml(o)}</li>`).join('')}
      </ul>
    </div>
  `;
}

function renderSymbologyTableHtml(items = [], { includeChapterCol = false } = {}) {
  if (!items.length) return '';
  return `
    <div class="book-pdf-table-wrap">
      <table class="book-pdf-table book-pdf-sym-table">
        <thead>
          <tr>
            <th style="width:18%;">Símbolo</th>
            <th style="width:26%;">Cómo se lee</th>
            <th>Significado y ejemplo</th>
            ${includeChapterCol ? '<th style="width:10%;">Cap.</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${items
            .map(
              (s) => `
              <tr>
                <td class="sym-cell">${renderMathHtml(s.symbol)}</td>
                <td><strong>${renderMathHtml(s.reading)}</strong></td>
                <td>${renderMathHtml(s.meaning)}</td>
                ${includeChapterCol ? `<td style="text-align:center;">${s.chapterNum || ''}</td>` : ''}
              </tr>
            `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

const BOOK_COVER_PAGE_STYLE = `
  <style>
    @page { size: A4 portrait; margin: 0; }
    @page bookbody {
      size: A4 portrait;
      margin: 14mm 0 15mm 0;
      @bottom-center {
        content: "Pág. " counter(page) " de " counter(pages);
        font-family: 'IBM Plex Mono', monospace;
        font-size: 8pt;
        color: #6B6257;
        vertical-align: top;
        padding-top: 3mm;
      }
    }
    #book-pdf-root {
      width: 210mm;
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    #book-pdf-root .book-pdf-cover {
      page: auto;
      width: 210mm;
      height: 296.8mm;
      min-height: 296.8mm;
      margin: 0;
      border: none;
      box-sizing: border-box;
    }
    #book-pdf-root .book-print-frame {
      page: bookbody;
      width: 210mm;
      table-layout: fixed;
      box-sizing: border-box;
    }
    #book-pdf-root .book-print-frame > thead > tr > td,
    #book-pdf-root .book-print-frame > tbody > tr > td,
    #book-pdf-root .book-print-frame > tfoot > tr > td {
      padding-left: 16mm;
      padding-right: 16mm;
      box-sizing: border-box;
    }
  </style>
`;

function renderChapterBodyHtml(
  chapter,
  axisBank = [],
  { includeDividerCover = false, showObjectives = true, expandAllFormulas = false, idPrefix = '', includeGuideExercises = true } = {}
) {
  const chNum = chapter.chapterNum;
  const p = (suffix) => `pdf-${idPrefix}${suffix}`;
  const demreQuestions = (chapter.demreQuestionIds || [])
    .map((id) => axisBank.find((q) => q.id === id))
    .filter(Boolean);

  const dividerHtml = includeDividerCover
    ? `
      <section id="${p(`ch-${chNum}`)}" class="book-pdf-chapter-opener">
        <div class="book-pdf-chapter-opener-top">
          <span class="book-pdf-ch-kicker">Capítulo ${chNum}</span>
          <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
        </div>
        <h2 class="book-pdf-ch-title">${chapter.title}</h2>
        <div class="book-pdf-ch-rule"></div>
        <p class="book-pdf-ch-sub">${renderMathHtml(chapter.subtitle)}</p>
        ${showObjectives ? renderObjectivesIntro(chapter.objectives) : ''}
      </section>
    `
    : showObjectives
    ? `<div id="${p(`ch-${chNum}`)}">${renderObjectivesIntro(chapter.objectives, `Capítulo ${chNum}`)}</div>`
    : `<div id="${p(`ch-${chNum}`)}"></div>`;

  const symbologyHtml = (chapter.symbology || []).length
    ? `
      <section id="${p(`sym-${chNum}`)}" class="book-pdf-section">
        <div class="book-pdf-sec-intro">
          <div class="book-pdf-sec-head">
            <h3><span class="book-pdf-sec-num">${chNum}.0</span> Simbología y lectura matemática</h3>
            <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
          </div>
          <p class="book-pdf-sec-lead">Referencia desde cero: qué significa y cómo se lee cada símbolo que aparece en este capítulo.</p>
        </div>
        ${renderSymbologyTableHtml(chapter.symbology)}
      </section>
    `
    : '';

  const sectionsHtml = (chapter.sections || [])
    .map((sec) => {
      const blocks = (sec.blocks || []).map(renderBlockHtml).join('');
      return `
        <section id="${p(`sec-${sec.id}`)}" class="book-pdf-section">
          <div class="book-pdf-sec-intro">
            <div class="book-pdf-sec-head">
              <h3><span class="book-pdf-sec-num">${sec.num}</span> ${sec.title}</h3>
              <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
            </div>
            ${sec.summary ? `<p class="book-pdf-sec-lead">${renderMathHtml(sec.summary)}</p>` : ''}
          </div>
          ${blocks}
        </section>
      `;
    })
    .join('');

  const examplesHtml = (chapter.workedExamples || [])
    .map(
      (ex) => `
      <article class="book-pdf-example">
        <div class="book-pdf-example-head">
          <strong>${ex.code}. ${renderMathHtml(ex.title)}</strong>
          <div class="book-pdf-diff">${ex.difficulty}</div>
        </div>
        <div class="book-pdf-example-stmt">${renderMathHtml(ex.statement)}</div>
        <div class="book-pdf-sol-heading">Solución.</div>
        <div class="book-pdf-example-steps">
          ${(ex.steps || []).map((st) => `<div class="book-pdf-step">${renderMathHtml(st)}</div>`).join('')}
        </div>
        <div class="book-pdf-example-ans">
          <div><strong>Respuesta:</strong> ${renderMathHtml(ex.answer)}</div>
          <div class="book-pdf-qed" aria-hidden="true">□</div>
        </div>
        ${ex.takeaway ? `<div class="book-pdf-takeaway"><strong>Observación:</strong> ${renderMathHtml(ex.takeaway)}</div>` : ''}
      </article>
    `
    )
    .join('');

  const demreHtml = demreQuestions
    .map((q, idx) => {
      const figHtml = q.figura_url
        ? `<div class="book-pdf-demre-fig"><img src="${resolveAssetUrl(q.figura_url)}" alt="Figura problema DEMRE ${idx + 1}" /></div>`
        : '';
      const optsHtml = (q.opciones || [])
        .map((opt) => {
          const isKey = opt.id === q.correcta;
          const optText = opt.texto && String(opt.texto).trim() ? renderMathHtml(opt.texto) : '';
          const optImg = opt.imagen_url
            ? `<img src="${resolveAssetUrl(opt.imagen_url)}" alt="Alternativa ${opt.id}" class="book-pdf-opt-img" />`
            : '';
          return `<div class="book-pdf-opt ${isKey ? 'is-key' : ''}"><strong>${opt.id})</strong> ${optText}${isKey ? ' <strong class="book-pdf-key-mark">✓</strong>' : ''}${optImg}</div>`;
        })
        .join('');
      const stepsHtml = (q.desarrolloPasoAPaso || [])
        .map((st) => `<div class="book-pdf-step">${renderMathHtml(st)}</div>`)
        .join('');
      const solSvgHtml = q.solucion_svg
        ? `<div class="book-pdf-svg book-pdf-sol-svg">${q.solucion_svg}</div>`
        : '';
      const tipHtml = q.demreTip
        ? `<div class="book-pdf-takeaway"><strong>Nota PAES:</strong> ${renderMathHtml(q.demreTip)}</div>`
        : '';

      return `
        <article class="book-pdf-demre">
          <div class="book-pdf-example-head">
            <strong>Problema DEMRE ${idx + 1}. ${q.id} · ${q.subtema || q.eje || ''}</strong>
            <div class="book-pdf-diff">Clave ${q.correcta}</div>
          </div>
          ${q.fuente ? `<div class="book-pdf-source">${q.fuente}</div>` : ''}
          <div class="book-pdf-example-stmt">${renderMathHtml(q.enunciado)}</div>
          ${figHtml}
          <div class="book-pdf-opts-grid">${optsHtml}</div>
          <div class="book-pdf-sol-heading">Solución.</div>
          <div class="book-pdf-example-steps">
            ${stepsHtml}
            ${solSvgHtml}
          </div>
          ${tipHtml}
        </article>
      `;
    })
    .join('');

  const trapsHtml = (chapter.traps || [])
    .map(
      (t) => `
      <div class="book-pdf-trap">
        <div class="book-pdf-trap-title">${renderMathHtml(t.title)}</div>
        <div class="book-pdf-trap-grid">
          <div class="book-pdf-trap-wrong">
            <div class="book-pdf-trap-label">Incorrecto</div>
            <div class="book-pdf-trap-math">${renderMathHtml(t.wrong)}</div>
          </div>
          <div class="book-pdf-trap-right">
            <div class="book-pdf-trap-label">Correcto</div>
            <div class="book-pdf-trap-math">${renderMathHtml(t.right)}</div>
          </div>
        </div>
        <div class="book-pdf-trap-exp">${renderMathHtml(t.explanation)}</div>
      </div>
    `
    )
    .join('');

  const formulaGroups = expandAllFormulas ? getChapterFormulaGroups(chapter, chapter.axisId) : chapter.formulas || [];
  const formulasHtml = renderFormulaGroupsHtml(formulaGroups);

  const guideHtml = (chapter.guideExercises || [])
    .map((g) => {
      const figHtml = g.figureSvg
        ? `<figure class="book-pdf-svg">${g.figureSvg}${g.figureCaption ? `<figcaption class="latex-guide-fig-cap">${renderMathHtml(g.figureCaption)}</figcaption>` : ''}</figure>`
        : '';
      const optsHtml = (g.options || []).length
        ? `<div class="book-pdf-opts-grid">${g.options
            .map((opt) => {
              const isKey = opt.id === g.correct;
              return `<div class="book-pdf-opt ${isKey ? 'is-key' : ''}"><strong>${opt.id})</strong> ${renderMathHtml(opt.text)}${isKey ? ' <strong class="book-pdf-key-mark">✓</strong>' : ''}</div>`;
            })
            .join('')}</div>`
        : '';
      const tipHtml = g.demreTip
        ? `<div class="book-pdf-takeaway">${renderMathHtml(g.demreTip)}</div>`
        : '';
      return `
      <article class="book-pdf-guide-item">
        <div class="book-pdf-example-head">
          <strong>Ejercicio ${g.num} <em class="book-pdf-guide-lvl">(${g.level}${g.habilidad ? ` · ${g.habilidad}` : ''})</em></strong>
          <div class="book-pdf-key-inline">${renderMathHtml(g.answer)}</div>
        </div>
        <div class="book-pdf-example-stmt">${renderMathHtml(g.statement)}</div>
        ${figHtml}
        ${optsHtml}
        <div class="book-pdf-sol-heading">Desarrollo paso a paso.</div>
        <div class="book-pdf-example-steps">
          ${(g.steps || []).map((st) => `<div class="book-pdf-step">${renderMathHtml(st)}</div>`).join('')}
        </div>
        ${tipHtml}
      </article>
    `;
    })
    .join('');

  return `
    ${dividerHtml}
    ${symbologyHtml}
    ${sectionsHtml}

    <section id="${p(`ex-${chNum}`)}" class="book-pdf-section">
      <div class="book-pdf-sec-intro">
        <div class="book-pdf-sec-head">
          <h3><span class="book-pdf-sec-num">${chNum}.E</span> Ejemplos resueltos</h3>
          <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
        </div>
        <p class="book-pdf-sec-lead">Desarrollos completos paso a paso para consolidar las técnicas del capítulo.</p>
      </div>
      ${examplesHtml}
    </section>

    ${
      demreHtml
        ? `
      <section id="${p(`demre-${chNum}`)}" class="book-pdf-section">
        <div class="book-pdf-sec-intro">
          <div class="book-pdf-sec-head">
            <h3><span class="book-pdf-sec-num">${chNum}.P</span> Problemas oficiales DEMRE</h3>
            <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
          </div>
          <p class="book-pdf-sec-lead">Selección de preguntas reales extraídas del banco oficial de Sigma PAES con desarrollo completo.</p>
        </div>
        ${demreHtml}
      </section>
    `
        : ''
    }

    <section id="${p(`traps-${chNum}`)}" class="book-pdf-section">
      <div class="book-pdf-sec-intro">
        <div class="book-pdf-sec-head">
          <h3><span class="book-pdf-sec-num">${chNum}.!</span> Errores frecuentes en la PAES</h3>
          <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
        </div>
        <p class="book-pdf-sec-lead">Contraste directo entre errores comunes y el procedimiento correcto.</p>
      </div>
      ${trapsHtml}
    </section>

    <section id="${p(`form-${chNum}`)}" class="book-pdf-section">
      <div class="book-pdf-sec-head">
        <h3><span class="book-pdf-sec-num">${chNum}.F</span> Formulario del capítulo</h3>
        <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
      </div>
      ${formulasHtml}
    </section>

    ${
      includeGuideExercises
        ? `<section id="${p(`guide-${chNum}`)}" class="book-pdf-section">
            <div class="book-pdf-sec-intro">
              <div class="book-pdf-sec-head">
                <h3><span class="book-pdf-sec-num">${chNum}.G</span> Ejercicios propuestos y solucionario</h3>
                <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
              </div>
              <p class="book-pdf-sec-lead">${chapter.guideExercises.length} ejercicios graduados en tres niveles de dificultad.</p>
            </div>
            ${guideHtml}
          </section>`
        : `<div class="book-pdf-takeaway" style="margin-top:10px;">
            <strong>Guía práctica disponible:</strong> La guía de ${(chapter.guideExercises || []).length} ejercicios graduados con solucionario paso a paso del Capítulo ${chNum} (${chapter.title}) se descarga en formato LaTeX B&amp;N directamente desde su módulo en Sigma PAES.
          </div>`
    }
  `;
}

function renderFormulaGroupsHtml(groups = []) {
  return `
    <div class="book-pdf-formulas-stack">
      ${groups
        .map(
          (g) => `
          <div class="book-pdf-formula-group">
            <div class="book-pdf-formula-group-title">${renderMathHtml(g.groupTitle)}</div>
            <table class="book-pdf-table book-pdf-formula-table">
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
        `
        )
        .join('')}
    </div>
  `;
}

function renderChapterTocHtml(chapter, demreCount) {
  const chNum = chapter.chapterNum;
  const rows = [
    ...((chapter.symbology || []).length
      ? [{ code: `${chNum}.0`, title: 'Simbología y lectura matemática (desde cero)', kind: 'Guía', href: `#pdf-sym-${chNum}` }]
      : []),
    ...(chapter.sections || []).map((sec) => ({ code: sec.num, title: sec.title, kind: 'Teoría', href: `#pdf-sec-${sec.id}` })),
    { code: `${chNum}.E`, title: `Ejemplos resueltos (${chapter.workedExamples.length})`, kind: 'Modelos', href: `#pdf-ex-${chNum}` },
    ...(demreCount > 0 ? [{ code: `${chNum}.P`, title: `Problemas oficiales DEMRE (${demreCount})`, kind: 'DEMRE', href: `#pdf-demre-${chNum}` }] : []),
    { code: `${chNum}.!`, title: `Errores frecuentes en la PAES (${chapter.traps.length})`, kind: 'Alertas', href: `#pdf-traps-${chNum}` },
    { code: `${chNum}.F`, title: 'Formulario del capítulo', kind: 'Síntesis', href: `#pdf-form-${chNum}` },
    { code: `${chNum}.G`, title: `Ejercicios propuestos y solucionario (${chapter.guideExercises.length})`, kind: 'Práctica', href: `#pdf-guide-${chNum}` }
  ];

  return `
    <section id="pdf-toc" class="book-pdf-toc">
      <div class="book-pdf-toc-kicker">ÍNDICE GENERAL</div>
      <h2 class="book-pdf-toc-title">Capítulo ${chNum} · ${chapter.title}</h2>
      <p class="book-pdf-toc-hint">Haz clic en cualquier apartado para ir directamente a esa sección dentro del PDF.</p>
      <div class="book-pdf-toc-list">
        ${rows
          .map(
            (r) => `
            <a class="book-pdf-toc-row" href="${r.href}">
              <span class="book-pdf-toc-num">${r.code}</span>
              <span class="book-pdf-toc-name">${r.title}</span>
              <span class="book-pdf-toc-dots"></span>
              <span class="book-pdf-toc-kind">${r.kind}</span>
              <span class="book-pdf-toc-page" data-toc-target="${r.href.slice(1)}">—</span>
            </a>
          `
          )
          .join('')}
      </div>
    </section>
  `;
}

export async function exportChapterBookPdf(chapter, axis, axisBank = []) {
  const logoSrc = getLogoSrc();
  const demreCount = (chapter.demreQuestionIds || []).filter((id) => axisBank.some((q) => q.id === id)).length;

  const coverHtml = renderPdfCover({
    logoSrc,
    seriesLine: 'COLECCIÓN SIGMA PAES · MATEMÁTICA M1',
    volumeLine: `${chapter.volumeTitle.toUpperCase()} · CAPÍTULO ${chapter.chapterNum}`,
    title: chapter.title,
    subtitle: chapter.subtitle,
    symbol: chapter.symbol,
    publisherLine: `${chapter.edition} · Eje ${axis.num}`
  });

  const bodyHtml = `
    ${renderChapterTocHtml(chapter, demreCount)}
    ${renderChapterBodyHtml(chapter, axisBank, { includeDividerCover: false, showObjectives: true, expandAllFormulas: true })}
  `;

  const html = `
    <div id="book-pdf-root">
      ${BOOK_COVER_PAGE_STYLE}
      ${coverHtml}
      ${wrapWithRunningCorners({
        logoSrc,
        runningTitle: `Capítulo ${chapter.chapterNum} · ${chapter.title}`,
        runningSubtitle: chapter.volumeTitle,
        bodyHtml
      })}
    </div>
  `;

  return exportHtmlAsPdf({
    html,
    filename: sanitizeFilename(`Libro_Sigma_PAES_Cap${chapter.chapterNum}_${chapter.title}`),
    title: `Sigma PAES · Capítulo ${chapter.chapterNum} ${chapter.title}`
  });
}

export async function exportChapterFormulaPdf(chapter, axis) {
  const logoSrc = getLogoSrc();
  const isUnitFormula = Boolean(chapter.includeAllAxisFormulas);
  const formulaGroups = getChapterFormulaGroups(chapter, axis.id);
  const formulaItemsCount = formulaGroups.reduce((sum, g) => sum + (g.items || []).length, 0);
  const bodyHtml = `
    <section class="book-pdf-sheet-head">
      <div class="book-pdf-toc-kicker">${isUnitFormula ? `COMPENDIO INTEGRAL · UNIDAD DE ${axis.title.toUpperCase()}` : `FORMULARIO · CAPÍTULO ${chapter.chapterNum}`}</div>
      <h2>${isUnitFormula ? `Formulario Completo · Toda la Unidad de ${axis.title}` : `${chapter.title} (${chapter.symbol})`}</h2>
      <p>${isUnitFormula ? `Compila las ${formulaItemsCount} fórmulas, propiedades, criterios y equivalencias clave de todos los capítulos del eje ${axis.title} más los modelos integradores.` : renderMathHtml(`${chapter.subtitle} (${formulaItemsCount} fórmulas y criterios clave).`)}</p>
    </section>
    ${renderFormulaGroupsHtml(formulaGroups)}
    <section class="book-pdf-section" style="margin-top:20px;">
      <div class="book-pdf-sec-head">
        <h3>Recordatorios críticos</h3>
      </div>
      ${(chapter.traps || [])
        .map(
          (t) => `
          <div class="book-pdf-trap">
            <div class="book-pdf-trap-title">${renderMathHtml(t.title)}</div>
            <div class="book-pdf-trap-grid">
              <div class="book-pdf-trap-wrong">
                <div class="book-pdf-trap-label">Incorrecto</div>
                <div class="book-pdf-trap-math">${renderMathHtml(t.wrong)}</div>
              </div>
              <div class="book-pdf-trap-right">
                <div class="book-pdf-trap-label">Correcto</div>
                <div class="book-pdf-trap-math">${renderMathHtml(t.right)}</div>
              </div>
            </div>
          </div>
        `
        )
        .join('')}
    </section>
  `;

  const html = `
    <div id="book-pdf-root">
      ${wrapWithRunningCorners({
        logoSrc,
        runningTitle: `Formulario · ${chapter.title}`,
        runningSubtitle: `Eje ${axis.num} · ${axis.title}`,
        bodyHtml
      })}
    </div>
  `;

  return exportHtmlAsPdf({
    html,
    filename: sanitizeFilename(`Formulario_Sigma_PAES_${chapter.title}`),
    title: `Formulario · ${chapter.title}`
  });
}

function buildLatexTheoryFrameworkHtml(chapter) {
  return renderGuideTheoryHtml(chapter, { mode: 'pdf' });
}

function abbreviateHabilidad(hab) {
  const map = {
    'Resolver problemas': 'RP',
    Modelar: 'MOD',
    Representar: 'REP',
    Argumentar: 'ARG'
  };
  return map[hab] || '—';
}

function renderLatexGuideQuestion(g, includeSolutions) {
  const opts = g.options || [];
  const maxOptLen = opts.reduce((m, o) => {
    const visible = String(o.text || '')
      .replace(/\\[a-zA-Z]+/g, 'x')
      .replace(/[${}^_\\]/g, '');
    return Math.max(m, visible.length);
  }, 0);

  const hasSideFig = Boolean(g.figureSvg && g.figureLayout === 'side');
  const hasWideFig = Boolean(g.figureSvg && g.figureLayout !== 'side');
  const hasTable = /\|[\s:|-]+\|/.test(String(g.statement || ''));

  let optsGridClass = 'latex-guide-opts--2';
  if (hasSideFig) {
    optsGridClass = maxOptLen <= 44 ? 'latex-guide-opts--2' : 'latex-guide-opts--1';
  } else if (maxOptLen <= 18) {
    optsGridClass = 'latex-guide-opts--4';
  } else if (maxOptLen <= 58) {
    optsGridClass = 'latex-guide-opts--2';
  } else {
    optsGridClass = 'latex-guide-opts--1';
  }

  const optsHtml = opts.length
    ? `
      <div class="latex-guide-opts ${optsGridClass}">
        ${opts
          .map((opt) => {
            const isKey = includeSolutions && opt.id === g.correct;
            return `<div class="latex-guide-opt ${isKey ? 'is-key' : ''}"><strong>${opt.id})</strong> ${renderMathHtml(opt.text)}${isKey ? ' <strong>✓</strong>' : ''}</div>`;
          })
          .join('')}
      </div>
    `
    : '';

  const figCaptionHtml = g.figureCaption
    ? `<figcaption class="latex-guide-fig-cap">${renderMathHtml(g.figureCaption)}</figcaption>`
    : '';

  let bodyHtml = optsHtml;
  if (hasSideFig) {
    bodyHtml = `
      <div class="latex-guide-body-side">
        ${optsHtml}
        <figure class="latex-guide-fig-side">${g.figureSvg}${figCaptionHtml}</figure>
      </div>
    `;
  } else if (hasWideFig) {
    bodyHtml = `
      <figure class="latex-guide-fig-wide">${g.figureSvg}${figCaptionHtml}</figure>
      ${optsHtml}
    `;
  }

  const spaceClass = hasWideFig || hasTable ? 'latex-guide-space latex-guide-space--compact' : 'latex-guide-space';
  const tailHtml = includeSolutions
    ? `
      <div class="latex-guide-sol">
        <div class="latex-guide-sol-bar">
          <div>DESARROLLO PASO A PASO</div>
          <div>Clave oficial: ${g.correct || '—'}${g.habilidad ? ` · Habilidad DEMRE: ${g.habilidad}` : ''}</div>
        </div>
        ${(g.steps || []).map((st) => `<div class="latex-guide-step">${renderMathHtml(st)}</div>`).join('')}
        ${g.demreTip ? `<div class="latex-guide-tip">${renderMathHtml(g.demreTip)}</div>` : ''}
      </div>
    `
    : `<div class="${spaceClass}" aria-hidden="true"></div>`;

  return `
    <article class="latex-guide-q ${includeSolutions ? 'latex-guide-q--sol' : ''}">
      <div class="${includeSolutions ? 'latex-guide-q-top' : ''}">
        <div class="latex-guide-q-stem">
          <span class="latex-guide-q-num">${g.num}.</span>
          <div class="latex-guide-q-text">${renderMathHtml(g.statement)}</div>
        </div>
        ${bodyHtml}
      </div>
      ${tailHtml}
    </article>
  `;
}

export async function exportChapterGuidePdf(chapter, axis, includeSolutions = false) {
  const logoSrc = getLogoSrc();
  const guideItems = chapter.guideExercises || [];
  const standardItems = guideItems.filter((g) => g.level !== 'Corte Puntaje Nacional');
  const advancedItems = guideItems.filter((g) => g.level === 'Corte Puntaje Nacional');

  const objectiveSummary =
    (chapter.guideTheory && chapter.guideTheory.objective) ||
    (chapter.objectives || [])
      .slice(0, 2)
      .map((o) => o.replace(/\*\*/g, ''))
      .join(' ');

  const answerKeyHtml = includeSolutions
    ? `
      <div class="latex-guide-key-wrap">
        <div class="latex-guide-key-title">Tabla de Claves Oficiales</div>
        <table class="latex-guide-key-table">
          <thead>
            <tr>${guideItems.map((g) => `<th>${g.num}</th>`).join('')}</tr>
          </thead>
          <tbody>
            <tr>${guideItems.map((g) => `<td><strong>${g.correct || '—'}</strong></td>`).join('')}</tr>
            <tr>${guideItems.map((g) => `<td>${abbreviateHabilidad(g.habilidad)}</td>`).join('')}</tr>
          </tbody>
        </table>
        <div class="latex-guide-key-legend">Habilidades DEMRE M1 — RP: Resolver problemas · MOD: Modelar · REP: Representar · ARG: Argumentar</div>
      </div>
    `
    : '';

  const theoryHtml = includeSolutions ? '' : buildLatexTheoryFrameworkHtml(chapter);

  const standardHtml = `
    <section class="latex-exercises-section ${includeSolutions ? '' : 'latex-page-break'}">
      <div class="latex-exercises-head">
        <h2>${includeSolutions ? 'Solucionario Detallado · Selección Múltiple' : 'Ejercicios Estándar PAES M1 (Selección Múltiple)'}</h2>
        <p>${includeSolutions ? 'Revisa el desarrollo paso a paso de cada pregunta estándar (1 a 8) y de alta exigencia (9 a 12), junto con su habilidad oficial DEMRE.' : 'Resuelve los siguientes problemas con dificultad progresiva que evalúan las cuatro habilidades oficiales DEMRE (Resolver problemas, Modelar, Representar y Argumentar). Utiliza el espacio asignado en cada ítem para tus cálculos y procedimientos.'}</p>
      </div>
      <div class="latex-guide-list">
        ${standardItems.map((g) => renderLatexGuideQuestion(g, includeSolutions)).join('')}
      </div>
    </section>
  `;

  const advancedHtml = advancedItems.length
    ? `
      <section class="latex-exercises-section latex-page-break">
        <div class="latex-advanced-banner">
          <div class="latex-advanced-title">SECCIÓN DE ALTA EXIGENCIA COGNITIVA — CORTE PUNTAJE NACIONAL</div>
          <div class="latex-advanced-sub">Problemas avanzados de modelamiento, razonamiento algebraico y detección de errores PAES M1.</div>
        </div>
        <div class="latex-guide-list">
          ${advancedItems.map((g) => renderLatexGuideQuestion(g, includeSolutions)).join('')}
        </div>
      </section>
    `
    : '';

  const html = `
    <div id="latex-guide-root" class="latex-guide-root">
      <table class="latex-print-frame">
        <thead>
          <tr>
            <td>
              <div class="latex-running-head">
                <div class="latex-running-brand">
                  <img src="${logoSrc}" alt="Sigma PAES" />
                  <div class="latex-running-brand-txt">
                    <strong>Sigma PAES</strong>
                    <span>Preparación Matemática M1</span>
                  </div>
                </div>
                <span class="latex-running-meta"><em>Guía PAES M1: ${chapter.title}</em></span>
              </div>
            </td>
          </tr>
        </thead>
        <tfoot>
          <tr>
            <td>
              <div class="latex-running-foot">
                <span>Sigma PAES · Eje ${axis.num}: ${axis.title}</span>
                <span>${includeSolutions ? 'Solucionario Paso a Paso' : `Guía Nº ${chapter.chapterNum}`} · ${getDateLabel()}</span>
              </div>
            </td>
          </tr>
        </tfoot>
        <tbody>
          <tr>
            <td>
              <header class="latex-guide-title-block">
                <h1>${includeSolutions ? 'SOLUCIONARIO PASO A PASO' : 'GUÍA DE ENTRENAMIENTO AVANZADO'}</h1>
                <div class="latex-guide-paes-line">PAES M1</div>
                <h2>${chapter.title.toUpperCase()}</h2>
                <div class="latex-guide-axis-line"><em>Eje: ${axis.title} · Guía Nº ${chapter.chapterNum}</em></div>
              </header>

              ${
                includeSolutions
                  ? answerKeyHtml
                  : `
                    <table class="latex-student-box">
                      <tbody>
                        <tr>
                          <td style="width:48%;"><strong>Nombre:</strong></td>
                          <td style="width:24%;"><strong>Curso:</strong></td>
                          <td style="width:28%;"><strong>Fecha:</strong></td>
                        </tr>
                        <tr>
                          <td colspan="3" class="latex-obj-cell"><strong>Objetivo:</strong> ${renderMathHtml(objectiveSummary || chapter.subtitle)}</td>
                        </tr>
                      </tbody>
                    </table>
                  `
              }

              ${theoryHtml}
              ${standardHtml}
              ${advancedHtml}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  return exportHtmlAsPdf({
    html,
    filename: sanitizeFilename(`Guia_Sigma_PAES_${chapter.title}_${includeSolutions ? 'Solucionario' : 'Entrenamiento'}`),
    title: `${includeSolutions ? 'Solucionario' : 'Guía PAES M1'} · ${chapter.title}`
  });
}

export async function exportAxisFullBookPdf(axis, chapters = [], axisBank = []) {
  const logoSrc = getLogoSrc();
  const meta = getBookMetadata(axis.id);

  const coverHtml = renderPdfCover({
    logoSrc,
    seriesLine: 'COLECCIÓN SIGMA PAES · MATEMÁTICA M1',
    volumeLine: `${meta.volumeCode} · EJE ${axis.num}`,
    title: meta.bookTitle,
    subtitle: meta.bookSubtitle,
    symbol: '∑',
    publisherLine: `${meta.edition} · ${chapters.length} capítulos`
  });

  const masterTocRows = chapters
    .map((ch) => {
      const chNum = ch.chapterNum;
      const demreCount = (ch.demreQuestionIds || []).filter((id) => axisBank.some((q) => q.id === id)).length;
      return `
        <div class="book-pdf-toc-group">
          <a class="book-pdf-toc-group-head" href="#pdf-ch-${chNum}">
            <span class="toc-ch-label">Capítulo ${chNum}</span>
            <strong>${ch.title} (${ch.symbol})</strong>
            <span class="book-pdf-toc-dots is-group"></span>
            <span class="book-pdf-toc-page is-group" data-toc-target="pdf-ch-${chNum}">—</span>
          </a>
          ${
            (ch.symbology || []).length
              ? `<a class="book-pdf-toc-row" href="#pdf-sym-${chNum}">
                  <span class="book-pdf-toc-num">${chNum}.0</span>
                  <span class="book-pdf-toc-name">Simbología y lectura matemática</span>
                  <span class="book-pdf-toc-dots"></span>
                  <span class="book-pdf-toc-kind">Guía</span>
                  <span class="book-pdf-toc-page" data-toc-target="pdf-sym-${chNum}">—</span>
                </a>`
              : ''
          }
          ${(ch.sections || [])
            .map(
              (sec) => `
              <a class="book-pdf-toc-row" href="#pdf-sec-${sec.id}">
                <span class="book-pdf-toc-num">${sec.num}</span>
                <span class="book-pdf-toc-name">${sec.title}</span>
                <span class="book-pdf-toc-dots"></span>
                <span class="book-pdf-toc-kind">Teoría</span>
                <span class="book-pdf-toc-page" data-toc-target="pdf-sec-${sec.id}">—</span>
              </a>
            `
            )
            .join('')}
          <a class="book-pdf-toc-row" href="#pdf-ex-${chNum}">
            <span class="book-pdf-toc-num">${chNum}.E</span>
            <span class="book-pdf-toc-name">Ejemplos resueltos (${ch.workedExamples.length})</span>
            <span class="book-pdf-toc-dots"></span>
            <span class="book-pdf-toc-kind">Modelos</span>
            <span class="book-pdf-toc-page" data-toc-target="pdf-ex-${chNum}">—</span>
          </a>
          ${
            demreCount > 0
              ? `<a class="book-pdf-toc-row" href="#pdf-demre-${chNum}">
                  <span class="book-pdf-toc-num">${chNum}.P</span>
                  <span class="book-pdf-toc-name">Problemas oficiales DEMRE (${demreCount})</span>
                  <span class="book-pdf-toc-dots"></span>
                  <span class="book-pdf-toc-kind">DEMRE</span>
                  <span class="book-pdf-toc-page" data-toc-target="pdf-demre-${chNum}">—</span>
                </a>`
              : ''
          }
          <a class="book-pdf-toc-row" href="#pdf-traps-${chNum}">
            <span class="book-pdf-toc-num">${chNum}.!</span>
            <span class="book-pdf-toc-name">Errores frecuentes en la PAES</span>
            <span class="book-pdf-toc-dots"></span>
            <span class="book-pdf-toc-kind">Alertas</span>
            <span class="book-pdf-toc-page" data-toc-target="pdf-traps-${chNum}">—</span>
          </a>
          <a class="book-pdf-toc-row" href="#pdf-form-${chNum}">
            <span class="book-pdf-toc-num">${chNum}.F</span>
            <span class="book-pdf-toc-name">Formulario del capítulo</span>
            <span class="book-pdf-toc-dots"></span>
            <span class="book-pdf-toc-kind">Síntesis</span>
            <span class="book-pdf-toc-page" data-toc-target="pdf-form-${chNum}">—</span>
          </a>
          <a class="book-pdf-toc-row" href="#pdf-guide-${chNum}">
            <span class="book-pdf-toc-num">${chNum}.G</span>
            <span class="book-pdf-toc-name">Ejercicios propuestos y solucionario (${ch.guideExercises.length})</span>
            <span class="book-pdf-toc-dots"></span>
            <span class="book-pdf-toc-kind">Práctica</span>
            <span class="book-pdf-toc-page" data-toc-target="pdf-guide-${chNum}">—</span>
          </a>
        </div>
      `;
    })
    .join('');

  const masterSymbology = getAxisSymbology(axis.id);
  const masterSymbologyHtml = masterSymbology.length
    ? `
      <section id="pdf-symbology-master" class="book-pdf-section book-pdf-page-break">
        <div class="book-pdf-sec-intro">
          <div class="book-pdf-sec-head">
            <h3><span class="book-pdf-sec-num">0.0</span> Guía Maestra de Simbología Matemática</h3>
            <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
          </div>
          <p class="book-pdf-sec-lead">Antes de comenzar: qué significa y cómo se lee en voz alta cada símbolo utilizado en este libro.</p>
        </div>
        ${renderSymbologyTableHtml(masterSymbology, { includeChapterCol: true })}
      </section>
    `
    : '';

  const masterTocHtml = `
    <section id="pdf-toc" class="book-pdf-toc">
      <div class="book-pdf-toc-kicker">ÍNDICE GENERAL · ${meta.volumeCode}</div>
      <h2 class="book-pdf-toc-title">${meta.bookTitle}</h2>
      <p class="book-pdf-toc-hint">Haz clic en cualquier capítulo o apartado para navegar directamente dentro del libro PDF.</p>
      <div class="book-pdf-toc-list">
        ${
          masterSymbology.length
            ? `<div class="book-pdf-toc-group">
                <a class="book-pdf-toc-group-head" href="#pdf-symbology-master">
                  <span class="toc-ch-label">Preliminar</span>
                  <strong>Guía Maestra de Simbología Matemática (Desde cero)</strong>
                  <span class="book-pdf-toc-dots is-group"></span>
                  <span class="book-pdf-toc-page is-group" data-toc-target="pdf-symbology-master">—</span>
                </a>
              </div>`
            : ''
        }
        ${masterTocRows}
        <div class="book-pdf-toc-group">
          <a class="book-pdf-toc-group-head" href="#pdf-appendix-formulas">
            <span class="toc-ch-label">Apéndice</span>
            <strong>Formulario Maestro · ${axis.title}</strong>
            <span class="book-pdf-toc-dots is-group"></span>
            <span class="book-pdf-toc-page is-group" data-toc-target="pdf-appendix-formulas">—</span>
          </a>
        </div>
      </div>
    </section>
  `;

  const compiledChaptersHtml = chapters
    .map((ch) => renderChapterBodyHtml(ch, axisBank, { includeDividerCover: true, showObjectives: true }))
    .join('');

  const appendixHtml = `
    <section id="pdf-appendix-formulas" class="book-pdf-section">
      <div class="book-pdf-chapter-opener">
        <div class="book-pdf-chapter-opener-top">
          <span class="book-pdf-ch-kicker">Apéndice</span>
          <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
        </div>
        <h2 class="book-pdf-ch-title">Formulario Maestro de ${axis.title}</h2>
        <div class="book-pdf-ch-rule"></div>
        <p class="book-pdf-ch-sub">Compendio de todas las fórmulas, criterios y equivalencias clave de los capítulos publicados.</p>
      </div>
      ${chapters
        .map(
          (ch) => `
          <div class="book-pdf-master-ch-block">
            <h3 class="book-pdf-master-ch-title">Capítulo ${ch.chapterNum} · ${ch.title}</h3>
            ${renderFormulaGroupsHtml(ch.formulas || [])}
          </div>
        `
        )
        .join('')}
    </section>
  `;

  const html = `
    <div id="book-pdf-root">
      ${BOOK_COVER_PAGE_STYLE}
      ${coverHtml}
      ${wrapWithRunningCorners({
        logoSrc,
        runningTitle: `${meta.volumeCode} · ${meta.bookTitle}`,
        runningSubtitle: `Matemática M1 · ${chapters.length} capítulos`,
        bodyHtml: `${masterTocHtml}${masterSymbologyHtml}${compiledChaptersHtml}${appendixHtml}`
      })}
    </div>
  `;

  return exportHtmlAsPdf({
    html,
    filename: sanitizeFilename(`Libro_Completo_Sigma_PAES_${axis.title}_${chapters.length}Caps`),
    title: `${meta.bookTitle} · Sigma PAES`
  });
}

export async function exportAxisMasterFormulaPdf(axis, chapters = []) {
  const logoSrc = getLogoSrc();
  const meta = getBookMetadata(axis.id);
  const bodyHtml = `
    <section class="book-pdf-sheet-head">
      <div class="book-pdf-toc-kicker">COMPENDIO DE FÓRMULAS · ${meta.volumeCode}</div>
      <h2>Formulario Maestro · ${axis.title}</h2>
      <p>Síntesis de fórmulas, tablas de criterios y equivalencias de los ${chapters.length} capítulos publicados.</p>
    </section>
    ${chapters
      .map(
        (ch) => `
        <div class="book-pdf-master-ch-block">
          <h3 class="book-pdf-master-ch-title">Capítulo ${ch.chapterNum} · ${ch.title} (${ch.symbol})</h3>
          ${renderFormulaGroupsHtml(ch.formulas || [])}
        </div>
      `
      )
      .join('')}
  `;

  const html = `
    <div id="book-pdf-root">
      ${wrapWithRunningCorners({
        logoSrc,
        runningTitle: `Formulario Maestro · ${axis.title}`,
        runningSubtitle: 'Sigma PAES M1',
        bodyHtml
      })}
    </div>
  `;

  return exportHtmlAsPdf({
    html,
    filename: sanitizeFilename(`Formulario_Maestro_Sigma_PAES_${axis.title}`),
    title: `Formulario Maestro · ${axis.title}`
  });
}

export async function exportFullM1BookPdf(axes = [], chaptersByAxis = {}, banksByAxis = {}) {
  const logoSrc = getLogoSrc();
  const romanMap = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  const totalChapters = axes.reduce((sum, axis) => sum + ((chaptersByAxis[axis.id] || []).length), 0);

  const coverHtml = renderPdfCover({
    logoSrc,
    seriesLine: 'COLECCIÓN SIGMA PAES · EDICIÓN INTEGRAL',
    volumeLine: `TOMOS I–${romanMap[Math.max(0, axes.length - 1)] || 'IV'} · ${axes.length} EJES TEMÁTICOS`,
    title: 'Matemática M1 ·<br />Libro Completo',
    subtitle: `Tomos I–${romanMap[Math.max(0, axes.length - 1)] || 'IV'} · ${axes.length} Ejes Temáticos · ${totalChapters} Capítulos · Admisión 2027`,
    symbol: 'M1',
    publisherLine: `Edición Sigma PAES · ${totalChapters} capítulos`
  });

  // Simbología maestra consolidada y deduplicada de todos los ejes
  const seenSym = new Set();
  const masterSymbology = [];
  axes.forEach((axis, idx) => {
    const roman = romanMap[idx] || String(idx + 1);
    const axisChapters = chaptersByAxis[axis.id] || [];
    for (const ch of axisChapters) {
      for (const item of ch.symbology || []) {
        const key = String(item.symbol || '').trim();
        if (!key || seenSym.has(key)) continue;
        seenSym.add(key);
        masterSymbology.push({
          ...item,
          chapterNum: `${roman}.${ch.chapterNum}`,
          chapterTitle: ch.title
        });
      }
    }
  });

  const masterSymbologyHtml = masterSymbology.length
    ? `
      <section id="pdf-m1-sym" class="book-pdf-section">
        <div class="book-pdf-sec-intro">
          <div class="book-pdf-sec-head">
            <h3><span class="book-pdf-sec-num">0.0</span> Guía Maestra de Simbología Matemática M1</h3>
            <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
          </div>
          <p class="book-pdf-sec-lead">Referencia consolidada desde cero: qué significa y cómo se lee cada símbolo utilizado en los ${totalChapters} capítulos del libro completo.</p>
        </div>
        ${renderSymbologyTableHtml(masterSymbology, { includeChapterCol: true })}
      </section>
    `
    : '';

  // Índice maestro editorial compacto (~35 entradas en 2 páginas): Preliminar + 4 Tomos + 29 Capítulos + Apéndice
  const tocTomosHtml = axes
    .map((axis, idx) => {
      const meta = getBookMetadata(axis.id);
      const roman = romanMap[idx] || String(idx + 1);
      const idPrefix = `${axis.id}-`;
      const p = (suffix) => `pdf-${idPrefix}${suffix}`;
      const axisChapters = chaptersByAxis[axis.id] || [];
      const tomoTarget = `pdf-tomo-${axis.id}`;

      const chRows = axisChapters
        .map((ch) => {
          const chNum = ch.chapterNum;
          return `
            <a class="book-pdf-toc-row" href="#${p(`ch-${chNum}`)}">
              <span class="book-pdf-toc-num">${roman}.${chNum}</span>
              <span class="book-pdf-toc-name">${ch.title}</span>
              <span class="book-pdf-toc-dots"></span>
              <span class="book-pdf-toc-kind">${ch.symbol || 'Cap.'}</span>
              <span class="book-pdf-toc-page" data-toc-target="${p(`ch-${chNum}`)}">—</span>
            </a>
          `;
        })
        .join('');

      return `
        <div class="book-pdf-toc-group" style="margin-top:12px;">
          <a class="book-pdf-toc-group-head" href="#${tomoTarget}" style="border-bottom:1.5pt solid #16382C;">
            <span class="toc-ch-label">Tomo ${roman}</span>
            <strong>${meta.bookTitle} · ${axisChapters.length} capítulos</strong>
            <span class="book-pdf-toc-dots is-group"></span>
            <span class="book-pdf-toc-page is-group" data-toc-target="${tomoTarget}">—</span>
          </a>
          ${chRows}
        </div>
      `;
    })
    .join('');

  const masterTocHtml = `
    <section id="pdf-toc" class="book-pdf-toc">
      <div class="book-pdf-toc-kicker">ÍNDICE GENERAL · LIBRO COMPLETO MATEMÁTICA M1</div>
      <h2 class="book-pdf-toc-title">Matemática M1 · Tomos I–${romanMap[Math.max(0, axes.length - 1)] || 'IV'}</h2>
      <p class="book-pdf-toc-hint">Haz clic en cualquier tomo o capítulo para navegar directamente dentro del libro PDF. Las guías individuales de 12 ejercicios con solucionario se descargan en cada capítulo de Sigma PAES.</p>
      <div class="book-pdf-toc-list">
        ${
          masterSymbology.length
            ? `<div class="book-pdf-toc-group">
                <a class="book-pdf-toc-group-head" href="#pdf-m1-sym">
                  <span class="toc-ch-label">Preliminar</span>
                  <strong>Guía Maestra de Simbología Matemática M1</strong>
                  <span class="book-pdf-toc-dots is-group"></span>
                  <span class="book-pdf-toc-page is-group" data-toc-target="pdf-m1-sym">—</span>
                </a>
              </div>`
            : ''
        }
        ${tocTomosHtml}
        <div class="book-pdf-toc-group" style="margin-top:14px;">
          <a class="book-pdf-toc-group-head" href="#pdf-m1-formulas" style="border-bottom:1.5pt solid #16382C;">
            <span class="toc-ch-label">Apéndice</span>
            <strong>Formulario Maestro Integral M1</strong>
            <span class="book-pdf-toc-dots is-group"></span>
            <span class="book-pdf-toc-page is-group" data-toc-target="pdf-m1-formulas">—</span>
          </a>
        </div>
      </div>
    </section>
  `;

  // Cuerpo por Tomo con apertura editorial + capítulos completos (teoría, ejemplos, DEMRE, errores y fórmulas)
  const tomosBodyHtml = axes
    .map((axis, idx) => {
      const meta = getBookMetadata(axis.id);
      const roman = romanMap[idx] || String(idx + 1);
      const idPrefix = `${axis.id}-`;
      const axisChapters = chaptersByAxis[axis.id] || [];
      const axisBank = banksByAxis[axis.id] || [];

      const tomoOpenerHtml = `
        <section id="pdf-tomo-${axis.id}" class="book-pdf-tomo-opener">
          <div class="book-pdf-tomo-opener-top">
            <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
          </div>
          <div class="book-pdf-tomo-kicker">TOMO ${roman} · EJE ${axis.num}</div>
          <h2 class="book-pdf-tomo-title">${meta.bookTitle || axis.title}</h2>
          <div class="book-pdf-tomo-rule"></div>
          <p class="book-pdf-tomo-sub">${renderMathHtml(meta.bookSubtitle || axis.description || '')}</p>
          ${
            axisChapters.length
              ? `<ul class="book-pdf-tomo-list">
                  ${axisChapters
                    .map(
                      (ch) =>
                        `<li><span><span class="book-pdf-tomo-ch-num">Cap. ${ch.chapterNum}</span>${ch.title}</span><span>${ch.symbol || ''}</span></li>`
                    )
                    .join('')}
                </ul>`
              : ''
          }
        </section>
      `;

      const chaptersHtml = axisChapters
        .map((ch) =>
          renderChapterBodyHtml(ch, axisBank, {
            includeDividerCover: true,
            showObjectives: true,
            idPrefix,
            includeGuideExercises: false
          })
        )
        .join('');

      return `${tomoOpenerHtml}${chaptersHtml}`;
    })
    .join('');

  // Apéndice: Formulario Maestro Integral M1 agrupado por eje y capítulo
  const appendixFormulasHtml = `
    <section id="pdf-m1-formulas" class="book-pdf-appendix-opener">
      <div class="book-pdf-chapter-opener-top">
        <span class="book-pdf-ch-kicker">Apéndice · Síntesis Integral</span>
        <a class="book-pdf-back-toc" href="#pdf-toc">↑ Índice</a>
      </div>
      <h2 class="book-pdf-ch-title">Formulario Maestro Integral M1</h2>
      <div class="book-pdf-ch-rule"></div>
      <p class="book-pdf-ch-sub">Compendio completo de fórmulas, criterios, propiedades y equivalencias de los ${axes.length} ejes y ${totalChapters} capítulos de Matemática M1.</p>
      ${axes
        .map((axis, idx) => {
          const meta = getBookMetadata(axis.id);
          const roman = romanMap[idx] || String(idx + 1);
          const axisChapters = chaptersByAxis[axis.id] || [];
          return `
            <div class="book-pdf-section" style="margin-top:24px;">
              <div class="book-pdf-sec-head" style="border-bottom:1.8pt solid #A67C37;">
                <h3><span class="book-pdf-sec-num">Tomo ${roman}</span> ${meta.bookTitle || axis.title}</h3>
                <a class="book-pdf-back-toc" href="#pdf-tomo-${axis.id}">↑ Tomo ${roman}</a>
              </div>
              ${axisChapters
                .map(
                  (ch) => `
                  <div class="book-pdf-master-ch-block">
                    <h4 class="book-pdf-master-ch-title">Capítulo ${ch.chapterNum} · ${ch.title} (${ch.symbol})</h4>
                    ${renderFormulaGroupsHtml(ch.formulas || [])}
                  </div>
                `
                )
                .join('')}
            </div>
          `;
        })
        .join('')}
    </section>
  `;

  const html = `
    <div id="book-pdf-root">
      ${BOOK_COVER_PAGE_STYLE}
      ${coverHtml}
      ${wrapWithRunningCorners({
        logoSrc,
        runningTitle: 'Matemática M1 · Libro Completo',
        runningSubtitle: `Tomos I–${romanMap[Math.max(0, axes.length - 1)] || 'IV'} · ${totalChapters} capítulos`,
        bodyHtml: `${masterTocHtml}${masterSymbologyHtml}${tomosBodyHtml}${appendixFormulasHtml}`
      })}
    </div>
  `;

  return exportHtmlAsPdf({
    html,
    filename: 'Libro_Completo_Matematica_M1_4_Ejes_Sigma_PAES',
    title: 'Libro Completo Matemática M1 · 4 Ejes · Sigma PAES'
  });
}
