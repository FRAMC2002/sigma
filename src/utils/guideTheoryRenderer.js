/**
 * Sigma PAES — Renderizador Compartido de Marco Teórico para Guías PAES M1
 * Usado simultáneamente por:
 *   - Exportación de Guías PDF estilo LaTeX universitario B&N (`bookPdfExporter.js`)
 *   - Pestaña «Guía» de la plataforma web (`MateriaView.js`)
 */

import { renderMathHtml } from './mathRenderer.js';

function renderTheoryItem(item) {
  if (!item) return '';

  switch (item.type) {
    case 'paragraph':
      return `<p class="latex-theory-p">${renderMathHtml(item.text)}</p>`;

    case 'subhead':
      return `
        <div class="latex-theory-subhead">${renderMathHtml(item.label)}</div>
        ${item.lead ? `<p class="latex-theory-p">${renderMathHtml(item.lead)}</p>` : ''}
      `;

    case 'bullets':
      return `
        <ul class="latex-theory-list">
          ${(item.items || []).map((t) => `<li>${renderMathHtml(t)}</li>`).join('')}
        </ul>
      `;

    case 'steps':
      return `
        <div class="latex-theory-steps">
          ${(item.items || []).map((t) => `<p class="latex-theory-step-item">${renderMathHtml(t)}</p>`).join('')}
        </div>
      `;

    case 'table':
      return `
        <div class="latex-theory-table-wrap">
          ${item.caption ? `<div class="latex-theory-caption">${renderMathHtml(item.caption)}</div>` : ''}
          <table class="latex-theory-table">
            <thead>
              <tr>${(item.headers || []).map((h) => `<th>${renderMathHtml(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${(item.rows || [])
                .map((row) => `<tr>${row.map((cell) => `<td>${renderMathHtml(cell)}</td>`).join('')}</tr>`)
                .join('')}
            </tbody>
          </table>
        </div>
      `;

    case 'boxed':
      return `
        <div class="latex-theory-boxed">
          <div class="latex-theory-boxed-eq">${renderMathHtml(item.formula)}</div>
          ${item.note ? `<div class="latex-theory-boxed-note">${renderMathHtml(item.note)}</div>` : ''}
        </div>
      `;

    case 'svg':
      return `
        <figure class="latex-theory-svg">
          ${item.markup || ''}
          ${item.caption ? `<figcaption class="latex-theory-fig-cap">${renderMathHtml(item.caption)}</figcaption>` : ''}
        </figure>
      `;

    case 'svgPair': {
      const renderSide = (side) => {
        if (!side) return '';
        return `
          <figure class="latex-theory-svg-cell">
            ${side.markup || ''}
            ${side.caption ? `<figcaption class="latex-theory-fig-cap">${renderMathHtml(side.caption)}</figcaption>` : ''}
          </figure>
        `;
      };
      return `<div class="latex-theory-svg-pair">${renderSide(item.left)}${renderSide(item.right)}</div>`;
    }

    default:
      return '';
  }
}

function renderFallbackTheory(chapter) {
  const sections = (chapter.sections || []).slice(0, 4);
  const trapsList = (chapter.traps || []).slice(0, 4);
  return {
    intro: chapter.subtitle || '',
    sections: sections.map((sec, idx) => ({
      num: `0.${idx + 1}`,
      title: sec.title,
      items: (sec.blocks || [])
        .filter((b) => ['definition', 'property', 'formula', 'paragraph'].includes(b.type))
        .slice(0, 2)
        .map((b) =>
          b.type === 'formula'
            ? { type: 'boxed', formula: b.text, note: b.label || '' }
            : { type: 'paragraph', text: b.label ? `**${b.label}:** ${b.text}` : b.text }
        )
    })),
    criticalTips: trapsList.map((t) => `**${t.title}:** evitar ${t.wrong} y aplicar ${t.right}.`)
  };
}

export function renderGuideTheoryHtml(chapter, { mode = 'pdf' } = {}) {
  const theory = chapter && chapter.guideTheory ? chapter.guideTheory : renderFallbackTheory(chapter || {});
  const sections = theory.sections || [];
  const criticalTips = theory.criticalTips || [];

  const sectionsHtml = sections
    .map((sec, idx) => {
      const numLabel = sec.num || `0.${idx + 1}`;
      const bodyItemsHtml = (sec.items || []).map(renderTheoryItem).join('');

      if (sec.layout === 'side' && sec.sideSvg) {
        return `
          <div class="latex-theory-sec">
            <h3><span class="latex-sec-num">${numLabel}</span> ${renderMathHtml(sec.title)}</h3>
            <div class="latex-theory-side">
              <div class="latex-theory-side-text">
                ${sec.lead ? `<p class="latex-theory-p">${renderMathHtml(sec.lead)}</p>` : ''}
                ${bodyItemsHtml}
              </div>
              <figure class="latex-theory-side-fig">
                ${sec.sideSvg}
                ${sec.sideCaption ? `<figcaption class="latex-theory-fig-cap">${renderMathHtml(sec.sideCaption)}</figcaption>` : ''}
              </figure>
            </div>
          </div>
        `;
      }

      return `
        <div class="latex-theory-sec">
          <h3><span class="latex-sec-num">${numLabel}</span> ${renderMathHtml(sec.title)}</h3>
          ${sec.lead ? `<p class="latex-theory-p">${renderMathHtml(sec.lead)}</p>` : ''}
          ${bodyItemsHtml}
        </div>
      `;
    })
    .join('');

  const tipsNum = `0.${sections.length + 1}`;
  const tipsHtml = criticalTips.length
    ? `
      <div class="latex-theory-sec latex-theory-sec--tips">
        <h3><span class="latex-sec-num">${tipsNum}</span> Trucos y Consideraciones Críticas DEMRE</h3>
        <ul class="latex-theory-list">
          ${criticalTips.map((tip) => `<li>${renderMathHtml(tip)}</li>`).join('')}
        </ul>
      </div>
    `
    : '';

  const footerHtml =
    mode === 'pdf'
      ? '<div class="latex-theory-end">Fin de la sección teórica. Comienzo de la sección de ejercicios oficiales PAES M1 →</div>'
      : '';

  return `
    <section class="latex-theory-page ${mode === 'web' ? 'is-web-mode' : ''}">
      <div class="latex-theory-heading">Marco Teórico y Fundamentos Conceptuales PAES M1</div>
      ${theory.intro ? `<p class="latex-theory-intro">${renderMathHtml(theory.intro)}</p>` : ''}
      ${sectionsHtml}
      ${tipsHtml}
      ${footerHtml}
    </section>
  `;
}
