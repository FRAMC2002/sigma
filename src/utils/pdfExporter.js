/**
 * Sigma PAES — Exportador de Solucionario PDF (Estilo Sigma M1 + Membrete Old Money)
 * 1) Intenta generación vectorial nítida en el servidor local (/api/export-pdf vía Edge/Chrome headless).
 * 2) Respaldo automático con ventana de impresión limpia si se ejecuta sin servidor PDF.
 */

import { renderMathHtml } from './mathRenderer.js';

export function resolveAssetUrl(rawPath) {
  const value = String(rawPath || '').trim();
  if (!value) return '';
  if (/^(https?:|data:|blob:)/i.test(value)) return value;
  const normalized = value.startsWith('/') ? `.${value}` : value.startsWith('./') ? value : `./${value}`;
  try {
    return new URL(normalized, window.location.href).href;
  } catch (_err) {
    return normalized;
  }
}

export function sanitizeFilename(name) {
  return (
    String(name || 'Solucionario_Sigma_PAES')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 80) + '.pdf'
  );
}

export function buildSolucionarioPrintHtml({
  studentName = 'Estudiante',
  title = 'Ejercicios · Eje de Números',
  questions = [],
  userAnswers = {},
  scoreData,
  timeFormatted,
  dateLabel = ''
}) {
  const dateStr =
    dateLabel && String(dateLabel).trim()
      ? String(dateLabel).trim()
      : new Date().toLocaleDateString('es-CL', {
          day: '2-digit',
          month: 'long',
          year: 'numeric'
        });

  const correct = questions.filter((q) => userAnswers[q.id] === q.correcta).length;
  const wrong = questions.filter((q) => userAnswers[q.id] && userAnswers[q.id] !== q.correcta).length;
  const omitted = questions.length - correct - wrong;

  const blocksHtml = questions
    .map((q, idx) => {
      const userAns = userAnswers[q.id];
      const isOk = userAns === q.correcta;
      const statusText = !userAns
        ? 'Omitida'
        : isOk
        ? `Correcta (${userAns})`
        : `Tu respuesta: ${userAns} · Clave: ${q.correcta}`;
      const statusColor = !userAns ? '#9E6B24' : isOk ? '#1B4D3E' : '#7D2638';

      const figHtml = q.figura_url
        ? `<div style="text-align:center; margin:8px 0;"><img src="${resolveAssetUrl(q.figura_url)}" alt="Figura pregunta ${idx + 1}" style="max-width:100%; max-height:240px; object-fit:contain;" /></div>`
        : '';

      const optsHtml = (q.opciones || [])
        .map((opt) => {
          const isKey = opt.id === q.correcta;
          const isUserWrong = userAns === opt.id && !isKey;
          const bg = isKey ? '#E8F2EE' : isUserWrong ? '#F7E9EC' : '#FBF8F2';
          const border = isKey ? '#1B4D3E' : isUserWrong ? '#7D2638' : '#DFD5C3';
          const optText = opt.texto && String(opt.texto).trim() ? renderMathHtml(opt.texto) : '';
          const optImg = opt.imagen_url
            ? `<img src="${resolveAssetUrl(opt.imagen_url)}" alt="Alternativa ${opt.id}" style="max-width:100%; max-height:110px; object-fit:contain; display:block; margin-top:4px;" />`
            : '';
          return `<div style="padding:6px 8px; border-radius:6px; border:1px solid ${border}; background:${bg}; font-size:12px;">
            <strong>${opt.id})</strong> ${optText} ${isKey ? '<strong style="color:#1B4D3E;"> ✓</strong>' : ''}
            ${optImg}
          </div>`;
        })
        .join('');

      const stepsHtml = (q.desarrolloPasoAPaso || [])
        .map((step) => `<div style="margin-bottom:6px; font-size:12px; line-height:1.5;">${renderMathHtml(step)}</div>`)
        .join('');

      const svgHtml = q.solucion_svg
        ? `<div style="margin:8px 0; text-align:center;">${q.solucion_svg}</div>`
        : '';

      const tipHtml = q.demreTip
        ? `<div style="margin-top:8px; padding:8px 10px; border-radius:6px; background:#F7EFE0; border:1px solid #E5D1A8; font-size:11.5px; line-height:1.45;">
            <strong style="color:#8C6528;">Consejo PAES:</strong><br/>${renderMathHtml(q.demreTip)}
          </div>`
        : '';

      return `
        <article class="print-question-block" style="border-left-color:${statusColor};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; border-bottom:1px solid #EAE2D3; padding-bottom:6px;">
            <div style="font-size:12.5px; font-weight:700; color:#16382C;">
              Pregunta ${idx + 1} · <span style="font-weight:500; color:#787066;">${q.subtema || q.eje}</span>
            </div>
            <div style="font-size:11.5px; font-weight:700; color:${statusColor};">${statusText}</div>
          </div>

          <div style="font-size:12.5px; line-height:1.55; margin-bottom:8px;">
            ${renderMathHtml(q.enunciado)}
          </div>

          ${figHtml}

          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:6px; margin:8px 0 10px;">
            ${optsHtml}
          </div>

          <div style="background:#F8F5EE; border:1px solid #DFD5C3; border-radius:8px; padding:9px 11px;">
            <div style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:#16382C; margin-bottom:6px;">
              Desarrollo paso a paso
            </div>
            ${stepsHtml}
            ${svgHtml}
          </div>

          ${tipHtml}
        </article>
      `;
    })
    .join('');

  return `
    <div id="print-report-root">
      <div class="pdf-header-banner">
        <div class="pdf-header-left">
          <h1>Solucionario Oficial · ${title}</h1>
          <p>Sigma PAES · Estudiante: ${studentName} · ${dateStr}</p>
        </div>
        <div class="pdf-header-right">
          <img src="${resolveAssetUrl('./public/icons/sigma-paes-logo.svg')}" alt="Sigma PAES" />
        </div>
      </div>

      <div class="pdf-summary-strip">
        <div class="pdf-summary-box">
          <div class="lbl">Puntaje Escala PAES</div>
          <div class="val">${scoreData.score} pts (${scoreData.percentage}%)</div>
        </div>
        <div class="pdf-summary-box">
          <div class="lbl">Correctas</div>
          <div class="val" style="color:#1B4D3E;">${correct} / ${questions.length}</div>
        </div>
        <div class="pdf-summary-box">
          <div class="lbl">Incorrectas / Omitidas</div>
          <div class="val" style="color:#7D2638;">${wrong} / ${omitted}</div>
        </div>
        <div class="pdf-summary-box">
          <div class="lbl">Tiempo empleado</div>
          <div class="val">${timeFormatted}</div>
        </div>
      </div>

      ${blocksHtml}
    </div>
  `;
}

let serverPdfApiAvailable = null; // null = sin probar, true/false = cacheado

function isIOSDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function isMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  if (isIOSDevice()) return true;
  const ua = navigator.userAgent || '';
  return /Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua);
}

function waitForStylesheetLinks(doc, timeoutMs = 6000) {
  const links = Array.from(doc.querySelectorAll('link[rel="stylesheet"]'));
  return Promise.all(
    links.map((link) => {
      if (link.sheet) return Promise.resolve();
      return new Promise((done) => {
        const t = window.setTimeout(done, timeoutMs);
        link.addEventListener('load', () => { window.clearTimeout(t); done(); }, { once: true });
        link.addEventListener('error', () => { window.clearTimeout(t); done(); }, { once: true });
      });
    })
  );
}

function waitForImages(doc, timeoutMs = 8000) {
  const imgs = Array.from(doc.querySelectorAll('img'));
  return Promise.all(
    imgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise((done) => {
            const t = window.setTimeout(done, timeoutMs);
            img.addEventListener('load', () => { window.clearTimeout(t); done(); }, { once: true });
            img.addEventListener('error', () => { window.clearTimeout(t); done(); }, { once: true });
          })
    )
  );
}

function ensureDocumentStylesheet(href) {
  const absHref = resolveAssetUrl(href);
  const exists = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
    (l) => l.href === absHref || l.getAttribute('href') === href
  );
  if (exists) return Promise.resolve();
  return new Promise((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = absHref;
    const t = window.setTimeout(resolve, 6000);
    link.addEventListener('load', () => { window.clearTimeout(t); resolve(); }, { once: true });
    link.addEventListener('error', () => { window.clearTimeout(t); resolve(); }, { once: true });
    document.head.appendChild(link);
  });
}

function showPdfReadyBanner({ downloadUrl, filename }) {
  const existing = document.getElementById('sigma-pdf-ready-toast');
  if (existing) existing.remove();

  const inlineUrl = `${downloadUrl}${downloadUrl.includes('?') ? '&' : '?'}inline=1`;
  const toast = document.createElement('div');
  toast.id = 'sigma-pdf-ready-toast';
  toast.className = 'sigma-pdf-toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <span class="sigma-pdf-toast-text">PDF listo: <strong>${filename}</strong></span>
    <div class="sigma-pdf-toast-actions">
      <a class="sigma-pdf-toast-link" href="${inlineUrl}" target="_blank" rel="noopener">Abrir / Compartir</a>
      <button type="button" class="sigma-pdf-toast-close" aria-label="Cerrar">×</button>
    </div>
  `;
  toast.querySelector('.sigma-pdf-toast-close')?.addEventListener('click', () => toast.remove());
  document.body.appendChild(toast);
  window.setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 15000);
}

async function printViaTopLevelSheet(html, docTitle) {
  const prevRoot = document.getElementById('sigma-print-root');
  if (prevRoot) prevRoot.remove();

  await ensureDocumentStylesheet('./src/styles/materia.css');

  const prevTitle = document.title;
  const prevOverflow = document.body.style.overflow;
  document.title = String(docTitle || 'Documento Sigma PAES');

  const printRoot = document.createElement('div');
  printRoot.id = 'sigma-print-root';
  printRoot.className = 'is-mobile-preview';

  const bar = document.createElement('div');
  bar.className = 'sigma-print-bar';
  bar.innerHTML = `
    <button type="button" class="sigma-print-btn is-primary" data-print-action="print">Guardar / Imprimir PDF</button>
    <button type="button" class="sigma-print-btn" data-print-action="close">Volver a Sigma PAES</button>
  `;

  const sheet = document.createElement('div');
  sheet.className = 'sigma-print-sheet';
  sheet.innerHTML = html;

  printRoot.appendChild(bar);
  printRoot.appendChild(sheet);
  document.body.appendChild(printRoot);
  document.body.style.overflow = 'auto';

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.title = prevTitle;
    document.body.style.overflow = prevOverflow;
    window.removeEventListener('afterprint', onAfterPrint);
    if (printRoot.parentNode) printRoot.remove();
  };

  const onAfterPrint = () => {
    window.setTimeout(cleanup, 300);
  };

  bar.querySelector('[data-print-action="print"]')?.addEventListener('click', () => {
    window.print();
  });
  bar.querySelector('[data-print-action="close"]')?.addEventListener('click', cleanup);

  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (_err) {}
  }
  await waitForImages(sheet);
  await new Promise((r) => window.requestAnimationFrame(() => window.requestAnimationFrame(r)));

  sheet.querySelectorAll('.print-question-block').forEach((block) => {
    if (block.getBoundingClientRect().height > 880) block.classList.add('is-tall-question');
  });

  window.addEventListener('afterprint', onAfterPrint, { once: true });
  try {
    window.print();
  } catch (_err) {
    // El usuario igualmente puede pulsar el botón "Guardar / Imprimir PDF"
  }
  return true;
}

function printViaHiddenIframe(html, docTitle) {
  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      if (iframe.parentNode) iframe.remove();
    };

    const katexCss = resolveAssetUrl('./public/vendor/katex.min.css');
    const tokensCss = resolveAssetUrl('./src/styles/tokens.css');
    const exercisesCss = resolveAssetUrl('./src/styles/exercises.css');
    const materiaCss = resolveAssetUrl('./src/styles/materia.css');

    iframe.onload = async () => {
      try {
        const win = iframe.contentWindow;
        const doc = iframe.contentDocument || (win && win.document);
        if (!win || !doc) {
          cleanup();
          resolve(false);
          return;
        }

        await waitForStylesheetLinks(doc);
        if (doc.fonts && doc.fonts.ready) {
          try { await doc.fonts.ready; } catch (_err) {}
        }
        await waitForImages(doc);

        await new Promise((r) => win.requestAnimationFrame(() => win.requestAnimationFrame(r)));
        doc.querySelectorAll('.print-question-block').forEach((block) => {
          if (block.getBoundingClientRect().height > 880) block.classList.add('is-tall-question');
        });
        await new Promise((r) => win.requestAnimationFrame(r));

        win.addEventListener('afterprint', () => window.setTimeout(cleanup, 300), { once: true });
        window.setTimeout(cleanup, 60000);
        win.focus();
        win.print();
        resolve(true);
      } catch (_err) {
        cleanup();
        resolve(false);
      }
    };

    document.body.appendChild(iframe);
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(`<!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>${String(docTitle || 'Solucionario Sigma PAES')}</title>
        <link rel="stylesheet" href="${katexCss}" />
        <link rel="stylesheet" href="${tokensCss}" />
        <link rel="stylesheet" href="${exercisesCss}" />
        <link rel="stylesheet" href="${materiaCss}" />
        <style>
          body { background: #FFFFFF !important; margin: 0; padding: 12px; }
        </style>
      </head>
      <body>${html}</body>
      </html>`);
    doc.close();
  });
}

export async function exportHtmlAsPdf({ html, filename, title }) {
  const safeName = sanitizeFilename(String(filename || 'Documento_Sigma_PAES').replace(/\.pdf$/i, ''));
  const docTitle = String(title || 'Sigma PAES');

  // 1) Renderizado vectorial en servidor Node (/api/export-pdf): funciona en cualquier SO y celular
  if (serverPdfApiAvailable !== false) {
    try {
      const res = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          html,
          filename: safeName,
          title: docTitle
        })
      });

      const contentType = String(res.headers.get('content-type') || '').toLowerCase();
      if (res.status === 404 || res.status === 405 || !contentType.includes('application/json')) {
        serverPdfApiAvailable = false;
      } else if (res.ok) {
        serverPdfApiAvailable = true;
        const data = await res.json();
        if (data && data.downloadUrl) {
          const finalName = data.filename || safeName;
          if (isIOSDevice()) {
            // En iOS Safari, asignación directa respeta Content-Disposition: attachment sin popups bloqueados
            window.location.assign(data.downloadUrl);
            showPdfReadyBanner({ downloadUrl: data.downloadUrl, filename: finalName });
            return { ok: true, method: 'server-pdf-ios', filename: finalName };
          }
          try {
            const pdfRes = await fetch(data.downloadUrl, { cache: 'no-store' });
            const blob = await pdfRes.blob();
            if (blob && blob.size > 0) {
              const objUrl = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = objUrl;
              link.download = finalName;
              link.style.display = 'none';
              document.body.appendChild(link);
              link.click();
              window.setTimeout(() => {
                link.remove();
                URL.revokeObjectURL(objUrl);
              }, 60000);
              return { ok: true, method: 'server-pdf-blob', filename: finalName };
            }
          } catch (_blobErr) {
            // Fallback al enlace directo si blob falla
            const link = document.createElement('a');
            link.href = data.downloadUrl;
            link.download = finalName;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            window.setTimeout(() => link.remove(), 1200);
            return { ok: true, method: 'server-pdf', filename: finalName };
          }
        }
      }
    } catch (_err) {
      // Fallback automático a impresión nativa según plataforma
    }
  }

  // 2) Hosting estático en móvil (iOS Safari / Android Chrome): hoja de impresión de nivel superior
  if (isMobileDevice()) {
    const printedMobile = await printViaTopLevelSheet(html, docTitle);
    if (printedMobile) {
      return { ok: true, method: 'mobile-print-sheet', filename: safeName };
    }
  }

  // 3) Hosting estático en escritorio (Vercel / Cloudflare Pages / Netlify): iframe oculto esperando CSS
  const printed = await printViaHiddenIframe(html, docTitle);
  if (printed) {
    return { ok: true, method: 'iframe-print', filename: safeName };
  }

  return { ok: false, error: 'No se pudo abrir la exportación PDF.' };
}

export async function exportSolucionarioPdf(payload) {
  const filename = sanitizeFilename(`Solucionario_${payload.title}_${new Date().toISOString().slice(0, 10)}`);
  const html = buildSolucionarioPrintHtml(payload);
  return exportHtmlAsPdf({
    html,
    filename,
    title: `Solucionario · ${payload.title}`
  });
}
