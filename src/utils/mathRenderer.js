/**
 * Sigma PAES — Renderizador Matemático KaTeX + Tablas Markdown
 * Orden seguro de parseo:
 *   1) Bloques $$...$$ (display math)
 *   2) Fórmulas inline $...$ (respetando precios CLP aislados como $5.000)
 *   3) Precios CLP ($5.000 / CLP $7.800)
 *   4) Tablas Markdown
 *   5) Encabezados de paso (**Paso N: ...** y Paso N:) + negritas **...**
 */

function renderMarkdownTables(text) {
  const lines = text.split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const next = lines[i + 1];
    if (
      line &&
      next &&
      line.trim().startsWith('|') &&
      /^\s*\|[\s:|-]+\|\s*$/.test(next)
    ) {
      const parseRow = (rowStr) =>
        rowStr
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }

      const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      out.push(`<div class="math-table-wrap"><table class="math-table">${thead}${tbody}</table></div>`);
      continue;
    }

    out.push(line);
    i++;
  }

  return out.join('\n');
}

function isLikelyCurrencyBetweenDollars(inner) {
  // Ej: "$5.000 y luego pagó $" -> contiene palabras largas en español sin comandos LaTeX ni signos matemáticos
  const trimmed = inner.trim();
  if (!trimmed) return true;
  if (/\\[a-zA-Z]+|[=+\-*/^_{}<>÷×·]/.test(trimmed)) return false;
  if (/^\d{1,3}(?:\.\d{3})+\s+[a-zA-ZáéíóúñÁÉÍÓÚÑ]{2,}/.test(trimmed)) return true;
  return false;
}

export function renderMathHtml(content) {
  if (!content) return '';

  let text = String(content)
    .replace(/\r\n/g, '\n')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

  const tokens = [];
  const pushToken = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `___TOKEN_${idx}___`;
  };

  const hasKatex = typeof window !== 'undefined' && window.katex;

  // 1) Bloques $$...$$ (prioridad máxima, nunca tocados por regex de moneda)
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, formula) => {
    const clean = formula.trim();
    let rendered = `<span class="math-num-highlight">${clean}</span>`;
    if (hasKatex) {
      try {
        const out = window.katex.renderToString(clean, {
          displayMode: true,
          throwOnError: false
        });
        if (!out.includes('katex-error')) rendered = out;
      } catch (_err) {}
    }
    return pushToken(`<div class="katex-block-wrapper">${rendered}</div>`);
  });

  // 2) Fórmulas inline $...$ (soporta \$ escapado dentro de LaTeX como $P = \$100$, evitando precios CLP aislados)
  text = text.replace(/(?<!\\)\$(?!\$)((?:\\\$|[^$\n])+?)(?<!\\)\$/g, (fullMatch, formula) => {
    if (isLikelyCurrencyBetweenDollars(formula)) {
      return fullMatch;
    }
    const clean = formula.trim();
    let rendered = `<span class="math-num-highlight">${clean}</span>`;
    if (hasKatex) {
      try {
        const out = window.katex.renderToString(clean, {
          displayMode: false,
          throwOnError: false
        });
        if (!out.includes('katex-error')) rendered = out;
      } catch (_err) {}
    }
    return pushToken(`<span class="katex-inline-wrapper">${rendered}</span>`);
  });

  // 3) Precios explícitos con "CLP $" o "\$" fuera de fórmulas matemáticas
  text = text.replace(
    /(?:CLP\s*\$|\\\$)\s*([0-9]{1,3}(?:\.[0-9]{3})+(?:,[0-9]+)?|[0-9]+)/gi,
    (_m, num) => pushToken(`<span class="math-num-highlight tabular-nums">$${num}</span>`)
  );

  // 4) Precios CLP sueltos que quedaron fuera de fórmulas (ej: "$5.000")
  text = text.replace(
    /\$\s*([0-9]{1,3}(?:\.[0-9]{3})+(?:,[0-9]+)?)/g,
    (_m, num) => pushToken(`<span class="math-num-highlight tabular-nums">$${num}</span>`)
  );

  // 5) Tablas Markdown
  text = renderMarkdownTables(text);

  // 6) Encabezados de paso completos en negrita: **Paso 1: Título completo**
  text = text.replace(
    /(^|\n)[ \t]*\*\*(Paso\s+\d+\s*:)\s*([^\n*]+?)\*\*/gim,
    (_m, lead, marker, heading) =>
      `${lead}${pushToken(`<span class="ex-step-marker">${marker.trim()}</span><strong>${heading.trim()}</strong>`)}`
  );

  // 7) Marcadores simples: **Paso 1:** o Paso 1:
  text = text.replace(
    /(^|\n)[ \t]*(?:\*\*(Paso\s+\d+\s*:)\*\*|(Paso\s+\d+\s*:))/gim,
    (_m, lead, boldMarker, plainMarker) =>
      `${lead}${pushToken(`<span class="ex-step-marker">${(boldMarker || plainMarker).trim()}</span>`)}`
  );

  // 8) Negritas estándar **...** y cursivas seguras *...*
  text = text.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(?<!\*)\*([^*\n]+?)\*(?!\*)/g, '<em>$1</em>');

  // 9) Saltos de línea
  text = text.replace(/\n\n+/g, '<div class="math-spacer"></div>');
  text = text.replace(/\n/g, '<br />');

  // 10) Restaurar tokens (dos pasadas por si un encabezado tenía tokens inline dentro)
  const restore = (str) => str.replace(/___TOKEN_(\d+)___/g, (_m, i) => tokens[parseInt(i, 10)] || '');
  return restore(restore(text));
}
