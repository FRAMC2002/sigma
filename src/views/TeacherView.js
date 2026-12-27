/**
 * Sigma PAES — Interfaz Docente y Panel de Gestión UTP / DAEM
 * Acceso exclusivo para cuentas de Profesores, Jefes de UTP y Dirección.
 */

import { icon } from '../components/Icons.js';
import {
  TEACHER_AXES,
  TEACHER_TOPICS,
  TEACHER_COHORT_META,
  computeCohortAnalytics,
  getStudentById,
  getAllCohortAttempts
} from '../data/teacherCohort.js';
import { formatDurationLabel } from './ExerciseView.js';

function escapeHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function heatClass(val) {
  if (val >= 85) return 'is-excellent';
  if (val >= 75) return 'is-good';
  if (val >= 65) return 'is-mid';
  if (val >= 55) return 'is-warn';
  return 'is-low';
}

function tierBadge(student) {
  if (student.hasNationalScore) {
    return `<span class="teacher-tier-pill is-national">${icon('award', 12)} Puntaje Nacional</span>`;
  }
  if (student.tier === 'excelencia') {
    return `<span class="teacher-tier-pill is-excelencia">Excelencia</span>`;
  }
  if (student.tier === 'consolidacion') {
    return `<span class="teacher-tier-pill is-consolidacion">Consolidación</span>`;
  }
  return `<span class="teacher-tier-pill is-refuerzo">Refuerzo UTP</span>`;
}

function renderGoogleAvatar(student, sizeClass = '') {
  return `
    <span
      class="teacher-google-avatar ${sizeClass}"
      style="--avatar-bg:${student.avatarColor};"
      aria-hidden="true"
    >${escapeHtml(student.initial)}</span>
  `;
}

function renderSparklineSvg(scores) {
  const w = 104;
  const h = 30;
  const padX = 5;
  const padY = 4;
  const minV = 480;
  const maxV = 1020;
  const stepX = (w - padX * 2) / Math.max(1, scores.length - 1);
  const pts = scores.map((v, i) => {
    const x = padX + i * stepX;
    const y = h - padY - ((v - minV) / (maxV - minV)) * (h - padY * 2);
    return [x, y];
  });
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];
  const color = scores[scores.length - 1] >= 800 ? '#16382C' : scores[scores.length - 1] >= 650 ? '#A67C37' : '#7D2638';
  return `
    <svg class="teacher-sparkline" viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolución de ${scores[0]} a ${scores[scores.length - 1]} puntos">
      <path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="chart-line-draw"/>
      <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.8" fill="${color}"/>
    </svg>
  `;
}

function renderEvolutionChartSvg(series) {
  const w = 680;
  const h = 250;
  const padL = 52;
  const padR = 28;
  const padT = 26;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minV = 450;
  const maxV = 1050;
  const yOf = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
  const xOf = (i) => padL + (i / Math.max(1, series.length - 1)) * plotW;

  const gridTicks = [500, 600, 700, 800, 900, 1000];
  const gridHtml = gridTicks
    .map((tick) => {
      const y = yOf(tick).toFixed(1);
      const isTarget = tick === 700;
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}"
          stroke="${isTarget ? '#A67C37' : '#E5DEC9'}"
          stroke-width="${isTarget ? '1.3' : '1'}"
          ${isTarget ? 'stroke-dasharray="5 4"' : ''} />
        <text x="${padL - 10}" y="${(yOf(tick) + 4).toFixed(1)}" text-anchor="end"
          font-family="IBM Plex Mono, monospace" font-size="10.5"
          fill="${isTarget ? '#8C6528' : '#736A60'}" font-weight="${isTarget ? '700' : '500'}">${tick}</text>
      `;
    })
    .join('');

  const coursePts = series.map((s, i) => [xOf(i), yOf(s.cohortAvg)]);
  const topPts = series.map((s, i) => [xOf(i), yOf(s.topStudent)]);

  const linePath = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const areaPath = (pts) =>
    `${linePath(pts)} L${pts[pts.length - 1][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0][0].toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  const xLabels = series
    .map((s, i) => {
      const x = xOf(i).toFixed(1);
      return `
        <text x="${x}" y="${h - 20}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#1F1B17">${s.short}</text>
        <text x="${x}" y="${h - 6}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" fill="#736A60">${s.date}</text>
      `;
    })
    .join('');

  const topDots = topPts
    .map((p, i) => {
      const v = series[i].topStudent;
      const anchor = i === 0 ? 'start' : i === topPts.length - 1 ? 'end' : 'middle';
      return `
        <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="#1A73E8" stroke="#FFFFFF" stroke-width="2"/>
        <text x="${p[0].toFixed(1)}" y="${(p[1] - 11).toFixed(1)}" text-anchor="${anchor}" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="700" fill="#1557B0">${v}</text>
      `;
    })
    .join('');

  const courseDots = coursePts
    .map((p, i) => {
      const v = series[i].cohortAvg;
      const anchor = i === 0 ? 'start' : i === coursePts.length - 1 ? 'end' : 'middle';
      return `
        <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="#16382C" stroke="#FFFFFF" stroke-width="2"/>
        <text x="${p[0].toFixed(1)}" y="${(p[1] + 18).toFixed(1)}" text-anchor="${anchor}" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="700" fill="#16382C">${v}</text>
      `;
    })
    .join('');

  return `
    <div class="teacher-chart-wrap">
      <svg viewBox="0 0 ${w} ${h}" class="teacher-evo-svg" role="img" aria-label="Curva comparativa de evolución en 5 ensayos PAES M1">
        <defs>
          <linearGradient id="courseAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#16382C" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#16382C" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        ${gridHtml}
        <text x="${padL + 6}" y="${(yOf(700) - 6).toFixed(1)}" text-anchor="start" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#8C6528">Meta UTP: 700 pts</text>
        <path d="${areaPath(coursePts)}" fill="url(#courseAreaGrad)"/>
        <path d="${linePath(topPts)}" fill="none" stroke="#1A73E8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="chart-line-draw"/>
        <path d="${linePath(coursePts)}" fill="none" stroke="#16382C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="chart-line-draw"/>
        ${topDots}
        ${courseDots}
        ${xLabels}
      </svg>
    </div>
    <div class="teacher-chart-legend">
      <span><i style="background:#16382C;"></i> Promedio curso (${series[series.length - 1].cohortAvg} pts)</span>
      <span><i style="background:#1A73E8;"></i> Sebastián Fuentes (${series[series.length - 1].topStudent} pts)</span>
      <span><i style="background:#A67C37;"></i> Meta institucional (700 pts)</span>
    </div>
  `;
}

function renderStudentChartSvg(student) {
  const w = 520;
  const h = 190;
  const padL = 56;
  const padR = 30;
  const padT = 26;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minV = 450;
  const maxV = 1040;
  const yOf = (v) => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;
  const xOf = (i) => padL + (i / Math.max(1, student.ensayos.length - 1)) * plotW;

  const gridHtml = [500, 700, 850, 1000]
    .map((tick) => {
      const y = yOf(tick).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${tick === 700 ? '#A67C37' : '#E7E0D0'}" stroke-width="1" ${tick === 700 ? 'stroke-dasharray="4 3"' : ''}/>
        <text x="${padL - 8}" y="${(yOf(tick) + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="${tick === 700 ? '#8C6528' : '#736A60'}">${tick}</text>
      `;
    })
    .join('');

  const pts = student.ensayos.map((v, i) => [xOf(i), yOf(v)]);
  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const areaD = `${lineD} L${pts[pts.length - 1][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0][0].toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  const dots = pts
    .map((p, i) => {
      const meta = TEACHER_COHORT_META.ensayoLabels[i] || { short: `E${i + 1}`, date: '' };
      const val = student.ensayos[i];
      const anchor = i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle';
      return `
        <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="${student.avatarColor}" stroke="#FFFFFF" stroke-width="2"/>
        <text x="${p[0].toFixed(1)}" y="${(p[1] - 11).toFixed(1)}" text-anchor="${anchor}" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="700" fill="#1F1B17">${val}</text>
        <text x="${p[0].toFixed(1)}" y="${h - 14}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#3D3630">${meta.short}</text>
        <text x="${p[0].toFixed(1)}" y="${h - 3}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="8.5" fill="#736A60">${meta.date}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" class="teacher-student-chart" role="img" aria-label="Evolución de puntajes de ${escapeHtml(student.fullName)}">
      ${gridHtml}
      <path d="${areaD}" fill="${student.avatarColor}" fill-opacity="0.10"/>
      <path d="${lineD}" fill="none" stroke="${student.avatarColor}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" class="chart-line-draw"/>
      ${dots}
    </svg>
  `;
}

function renderResumenTab(analytics, suppressStagger = false) {
  const staggerCls = suppressStagger ? '' : 'stagger-item';
  const axesHtml = analytics.axisStats
    .map(
      (ax, idx) => `
      <div class="teacher-axis-card interactive-card ${ax.theme} ${staggerCls}" style="--i:${idx}">
        <div class="teacher-axis-head">
          <span class="teacher-axis-kicker">Eje ${ax.num}</span>
          <span class="teacher-axis-pct tabular-nums" data-count-to="${ax.average}" data-suffix="%">${ax.average}%</span>
        </div>
        <h4>${ax.name}</h4>
        <div class="teacher-bar-track">
          <div class="teacher-bar-fill bar-grow" style="--bar-w:${ax.average}%; background:${ax.color};"></div>
        </div>
        <div class="teacher-axis-meta tabular-nums">
          <span>Rango: ${ax.min}% – ${ax.max}%</span>
          <span class="${ax.below60Count > 0 ? 'is-alert' : 'is-ok'}">
            ${ax.below60Count > 0 ? `${ax.below60Count} bajo 60%` : 'Todos ≥ 60%'}
          </span>
        </div>
      </div>
    `
    )
    .join('');

  const skillsHtml = analytics.skillStats
    .map(
      (sk) => `
      <div class="teacher-skill-row">
        <div class="teacher-skill-top">
          <span class="teacher-skill-name">${sk.label}</span>
          <span class="teacher-skill-val tabular-nums">${sk.average}%</span>
        </div>
        <div class="teacher-bar-track is-sm">
          <div class="teacher-bar-fill bar-grow ${heatClass(sk.average)}" style="--bar-w:${sk.average}%;"></div>
        </div>
        <div class="teacher-skill-sub">
          ${sk.below60Count > 0 ? `${sk.below60Count} estudiante${sk.below60Count === 1 ? '' : 's'} requiere${sk.below60Count === 1 ? '' : 'n'} refuerzo` : 'Logro consolidado en el curso'}
        </div>
      </div>
    `
    )
    .join('');

  const recsHtml = analytics.recommendations
    .map(
      (rec, idx) => `
      <article class="teacher-rec-card interactive-card theme-${rec.tone} ${staggerCls}" style="--i:${idx}">
        <div class="teacher-rec-top">
          <span class="teacher-rec-badge is-${rec.tone}">${rec.priority}</span>
          <span class="teacher-rec-metric tabular-nums">${rec.metric}</span>
        </div>
        <h4>${rec.title}</h4>
        <p>${rec.rationale}</p>
        <div class="teacher-rec-impact">
          ${icon('trendUp', 14)}
          <span>${rec.impactEstimate}</span>
        </div>
        ${
          rec.students.length
            ? `<div class="teacher-rec-students">
                <span class="teacher-rec-students-lbl">Priorizar con:</span>
                ${rec.students
                  .slice(0, 4)
                  .map(
                    (st) => `
                    <button type="button" class="teacher-student-chip" data-action="teacher-open-student" data-student="${st.id}">
                      ${escapeHtml(st.fullName)} (${st.score}%)
                    </button>
                  `
                  )
                  .join('')}
              </div>`
            : ''
        }
        <div class="teacher-rec-foot">
          <button type="button" class="btn-interactive btn-outline teacher-rec-btn" data-action="teacher-open-chapter" data-chapter="${rec.chapterId}" data-axis="${rec.axisId}">
            ${icon('book', 14)}
            <span>Abrir materia y guía en Sigma PAES</span>
            ${icon('arrowRight', 13, 'arrow-shift')}
          </button>
        </div>
      </article>
    `
    )
    .join('');

  return `
    <section class="teacher-overview-grid">
      <div class="teacher-panel-card teacher-evo-panel">
        <div class="teacher-panel-head">
          <div>
            <span class="teacher-panel-kicker">Seguimiento de Ensayos Oficiales M1</span>
            <h3>Curva de evolución del curso vs. Puntaje Nacional</h3>
          </div>
          <span class="teacher-delta-pill tabular-nums">+${analytics.avgDelta} pts curso</span>
        </div>
        ${renderEvolutionChartSvg(analytics.evolutionSeries)}
      </div>

      <div class="teacher-panel-card teacher-skills-panel">
        <div class="teacher-panel-head">
          <div>
            <span class="teacher-panel-kicker">Temario Oficial DEMRE</span>
            <h3>Habilidades cognitivas</h3>
          </div>
        </div>
        <div class="teacher-skills-list">
          ${skillsHtml}
        </div>
        <div class="teacher-callout-mini">
          ${icon('alert', 15)}
          <span>La mayor brecha institucional está en <strong>${analytics.weakestSkill.label}</strong> (${analytics.weakestSkill.average}%).</span>
        </div>
      </div>
    </section>

    <div class="section-label">Rendimiento promedio por eje temático</div>
    <section class="teacher-axes-grid">
      ${axesHtml}
    </section>

    <div class="section-label">Recomendaciones prioritarias para Jefatura UTP y DAEM</div>
    <section class="teacher-recs-grid">
      ${recsHtml}
    </section>
  `;
}

function renderMatrizTab(analytics, tState) {
  const axisFilter = tState.axisFilter || 'all';
  const visibleTopics =
    axisFilter === 'all'
      ? TEACHER_TOPICS
      : TEACHER_TOPICS.filter((t) => t.axisId === axisFilter);

  const filterButtons = [
    { id: 'all', label: 'Todos los ejes (16)' },
    ...TEACHER_AXES.map((a) => ({ id: a.id, label: `${a.short} (4)` }))
  ]
    .map(
      (f) => `
      <button type="button" class="filter-pill-btn ${axisFilter === f.id ? 'is-active' : ''}" data-action="teacher-axis-filter" data-axis="${f.id}">
        ${f.label}
      </button>
    `
    )
    .join('');

  const headCols = visibleTopics
    .map((t) => `<th title="${escapeHtml(t.name)}">${escapeHtml(t.short)}</th>`)
    .join('');

  const bodyRows = analytics.students
    .map((st) => {
      const cells = visibleTopics
        .map((t) => {
          const val = st.topicMastery[t.id] || 0;
          return `<td class="heat-cell ${heatClass(val)} tabular-nums">${val}%</td>`;
        })
        .join('');
      return `
        <tr>
          <th scope="row" class="heat-student-col">
            <button type="button" class="heat-student-btn" data-action="teacher-open-student" data-student="${st.id}">
              ${renderGoogleAvatar(st, 'is-xs')}
              <span>${escapeHtml(st.fullName)}</span>
            </button>
          </th>
          <td class="heat-score-col tabular-nums"><strong>${st.latestScore}</strong></td>
          ${cells}
        </tr>
      `;
    })
    .join('');

  const avgRowCells = visibleTopics
    .map((t) => {
      const stat = analytics.topicStats.find((x) => x.id === t.id);
      const val = stat ? stat.average : 0;
      return `<td class="heat-cell ${heatClass(val)} is-avg-row tabular-nums">${val}%</td>`;
    })
    .join('');

  const criticalListHtml = analytics.criticalTopics
    .map(
      (t, i) => `
      <div class="teacher-rank-row">
        <span class="teacher-rank-num is-low">${i + 1}</span>
        <div class="teacher-rank-info">
          <div class="teacher-rank-name">${t.name}</div>
          <div class="teacher-rank-sub">${t.axisName} · ${t.below65Count} bajo 65%</div>
        </div>
        <span class="teacher-rank-val is-low tabular-nums">${t.average}%</span>
        <button type="button" class="teacher-rank-link" data-action="teacher-open-chapter" data-chapter="${t.id}" data-axis="${t.axisId}" title="Abrir guía y materia">
          ${icon('arrowRight', 14)}
        </button>
      </div>
    `
    )
    .join('');

  const strongListHtml = analytics.strongestTopics
    .map(
      (t, i) => `
      <div class="teacher-rank-row">
        <span class="teacher-rank-num is-high">${i + 1}</span>
        <div class="teacher-rank-info">
          <div class="teacher-rank-name">${t.name}</div>
          <div class="teacher-rank-sub">${t.axisName}</div>
        </div>
        <span class="teacher-rank-val is-high tabular-nums">${t.average}%</span>
      </div>
    `
    )
    .join('');

  return `
    <section class="teacher-panel-card">
      <div class="teacher-panel-head">
        <div>
          <span class="teacher-panel-kicker">Mapa de Calor Curricular · Estudiante × Materia</span>
          <h3>Dominio detallado por contenido específico M1</h3>
        </div>
        <div class="teacher-heat-legend">
          <span><i class="is-excellent"></i> ≥85%</span>
          <span><i class="is-good"></i> 75–84%</span>
          <span><i class="is-mid"></i> 65–74%</span>
          <span><i class="is-warn"></i> 55–64%</span>
          <span><i class="is-low"></i> &lt;55%</span>
        </div>
      </div>

      <div class="teacher-filter-row">
        ${filterButtons}
      </div>

      <div class="teacher-table-scroll">
        <table class="teacher-heat-table">
          <thead>
            <tr>
              <th class="heat-student-col">Estudiante</th>
              <th class="heat-score-col">Últ. E5</th>
              ${headCols}
            </tr>
          </thead>
          <tbody>
            ${bodyRows}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" class="heat-student-col">Promedio curso</th>
              <td class="heat-score-col tabular-nums"><strong>${analytics.avgScore}</strong></td>
              ${avgRowCells}
            </tr>
          </tfoot>
        </table>
      </div>
    </section>

    <section class="teacher-rank-grid">
      <div class="teacher-panel-card">
        <div class="teacher-panel-head">
          <div>
            <span class="teacher-panel-kicker is-alert">Foco de Reforzamiento</span>
            <h3>5 materias críticas a repasar</h3>
          </div>
        </div>
        <div class="teacher-rank-list">
          ${criticalListHtml}
        </div>
      </div>

      <div class="teacher-panel-card">
        <div class="teacher-panel-head">
          <div>
            <span class="teacher-panel-kicker is-ok">Fortalezas Consolidadas</span>
            <h3>5 materias con mayor logro</h3>
          </div>
        </div>
        <div class="teacher-rank-list">
          ${strongListHtml}
        </div>
      </div>
    </section>
  `;
}

export function renderTeacherStudentListHtml(analytics, tState, suppressStagger = false) {
  const staggerCls = suppressStagger ? '' : 'stagger-item';
  const q = String(tState.searchQuery || '').trim().toLowerCase();
  const filter = tState.studentFilter || 'all';
  const sortBy = tState.sortBy || 'score';

  let list = [...analytics.students];
  if (filter === 'excelencia') list = list.filter((s) => s.latestScore >= 800);
  else if (filter === 'consolidacion') list = list.filter((s) => s.latestScore >= 650 && s.latestScore < 800);
  else if (filter === 'refuerzo') list = list.filter((s) => s.latestScore < 650);

  if (q) {
    list = list.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.weakestAxis.name.toLowerCase().includes(q)
    );
  }

  list.sort((a, b) => {
    if (sortBy === 'delta') return b.delta - a.delta;
    if (sortBy === 'name') return a.fullName.localeCompare(b.fullName, 'es');
    if (sortBy === 'exercises') return b.exercisesSolved - a.exercisesSolved;
    return b.latestScore - a.latestScore;
  });

  if (!list.length) {
    return `<div class="teacher-empty-row">No se encontraron estudiantes con ese filtro de búsqueda.</div>`;
  }

  const providerBadge = (st) => {
    if (!st.isLiveAccount) return '';
    const label = st.authProvider === 'google' ? 'Google' : st.authProvider === 'email' ? 'Correo' : 'Invitado';
    return `<span class="teacher-live-account-tag">${label} · En vivo</span>`;
  };

  return list
    .map(
      (st, idx) => `
      <article class="student-row-card interactive-card ${st.hasNationalScore ? 'is-national-row' : ''} ${staggerCls}" style="--i:${idx}">
        <div class="student-row-identity">
          ${renderGoogleAvatar(st, 'is-md')}
          <div class="student-row-names">
            <div class="student-row-title-line">
              <span class="student-row-name">${escapeHtml(st.fullName)}</span>
              ${tierBadge(st)}
              ${providerBadge(st)}
            </div>
            <div class="student-row-email">${escapeHtml(st.email)}</div>
            <div class="student-row-meta">
              <span>${st.chaptersStudied}/29 caps</span>
              <span>·</span>
              <span>${st.exercisesSolved} ejerc.</span>
              <span>·</span>
              <span>${st.lastActive}</span>
            </div>
          </div>
        </div>

        <div class="student-row-spark">
          <div class="student-spark-label">E1 → E5</div>
          ${renderSparklineSvg(st.ensayos)}
          <div class="student-spark-range tabular-nums">${st.firstScore} → ${st.latestScore}</div>
        </div>

        <div class="student-row-scores">
          <div class="student-score-big tabular-nums">${st.latestScore} <small>pts</small></div>
          <div class="student-score-delta tabular-nums">+${st.delta} pts</div>
          <div class="student-weak-tag">Reforzar: <strong>${st.weakestAxis.short}</strong> (${st.weakestAxis.value}%)</div>
        </div>

        <div class="student-row-cta">
          <button type="button" class="btn-interactive btn-outline" data-action="teacher-open-student" data-student="${st.id}">
            <span>Ver ficha</span>
            ${icon('arrowRight', 14, 'arrow-shift')}
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

function renderEstudiantesTab(analytics, tState) {
  const filter = tState.studentFilter || 'all';
  const sortBy = tState.sortBy || 'score';
  const filters = [
    { id: 'all', label: `Todos (${analytics.totalStudents})` },
    { id: 'excelencia', label: 'Sobresalientes ≥ 800' },
    { id: 'consolidacion', label: 'Consolidación 650–799' },
    { id: 'refuerzo', label: 'Refuerzo < 650' }
  ]
    .map(
      (f) => `
      <button type="button" class="filter-pill-btn ${filter === f.id ? 'is-active' : ''}" data-action="teacher-student-filter" data-filter="${f.id}">
        ${f.label}
      </button>
    `
    )
    .join('');

  return `
    <section class="teacher-panel-card">
      <div class="teacher-directory-toolbar">
        <div class="teacher-search-wrap">
          ${icon('search', 16)}
          <input
            id="teacher-search-input"
            type="search"
            class="teacher-search-input"
            placeholder="Buscar estudiante por nombre, correo o eje…"
            value="${escapeHtml(tState.searchQuery || '')}"
            autocomplete="off"
          />
        </div>

        <label class="teacher-sort-wrap">
          <span>Ordenar:</span>
          <select id="teacher-sort-select" class="teacher-sort-select" data-action="teacher-sort">
            <option value="score" ${sortBy === 'score' ? 'selected' : ''}>Último puntaje</option>
            <option value="delta" ${sortBy === 'delta' ? 'selected' : ''}>Mayor evolución (+pts)</option>
            <option value="exercises" ${sortBy === 'exercises' ? 'selected' : ''}>Ejercicios resueltos</option>
            <option value="name" ${sortBy === 'name' ? 'selected' : ''}>Nombre (A–Z)</option>
          </select>
        </label>
      </div>

      <div class="teacher-filter-row" style="margin-bottom:1.1rem;">
        ${filters}
      </div>

      <div id="teacher-students-list" class="teacher-students-list">
        ${renderTeacherStudentListHtml(analytics, tState, Boolean(tState.selectedStudentId))}
      </div>
    </section>
  `;
}

function renderEvaluacionesTab(analytics, tState) {
  const typeFilter = tState.evalTypeFilter || 'all';
  const studentFilter = tState.evalStudentFilter || 'all';
  const allAttempts = getAllCohortAttempts();

  let filtered = allAttempts;
  if (typeFilter === 'ensayos') filtered = filtered.filter((a) => a.isEnsayo);
  else if (typeFilter === 'practicas') filtered = filtered.filter((a) => !a.isEnsayo);
  if (studentFilter !== 'all') filtered = filtered.filter((a) => a.studentId === studentFilter);

  const studentOpts = analytics.students
    .map(
      (s) =>
        `<option value="${escapeHtml(s.id)}" ${studentFilter === s.id ? 'selected' : ''}>${escapeHtml(s.fullName)}${s.isLiveAccount ? ' (En vivo)' : ''}</option>`
    )
    .join('');

  const studentById = new Map(analytics.students.map((s) => [s.id, s]));

  const rowsHtml = filtered.length
    ? filtered
        .slice(0, 60)
        .map((att) => {
          const st = studentById.get(att.studentId);
          const duration = att.elapsedSeconds ? formatDurationLabel(att.elapsedSeconds) : '—';
          return `
            <article class="teacher-eval-row reveal-on-scroll">
              <div class="teacher-eval-identity">
                ${st ? renderGoogleAvatar(st, 'is-sm') : ''}
                <div class="teacher-attempt-main">
                  <div class="teacher-attempt-title-row">
                    <span class="progress-type-tag ${att.isEnsayo ? 'is-ensayo' : ''}">${att.isEnsayo ? 'Ensayo' : 'Práctica'}</span>
                    <strong class="teacher-attempt-title">${escapeHtml(att.studentName)}</strong>
                    ${st && st.isLiveAccount ? `<span class="teacher-live-account-tag">En vivo</span>` : ''}
                  </div>
                  <div class="teacher-attempt-title" style="font-weight:500; font-size:0.84rem; color:#3D3630;">${escapeHtml(att.title)}</div>
                  <div class="teacher-attempt-meta tabular-nums">
                    <span>${escapeHtml(att.date || '—')}</span>
                    <span>·</span>
                    <span class="progress-breakdown-pills">
                      <span class="progress-mini-pill is-ok">✓ ${att.correct}</span>
                      <span class="progress-mini-pill is-err">✕ ${att.wrong}</span>
                      <span class="progress-mini-pill is-omit">○ ${att.omitted}</span>
                    </span>
                    <span>·</span>
                    <span>${duration}</span>
                  </div>
                </div>
              </div>

              <div class="teacher-eval-score ${att.score === 1000 ? 'is-perfect' : ''} tabular-nums">
                ${att.score} <small style="font-size:0.72rem; font-family:var(--font-sans); color:var(--text-muted);">pts</small>
              </div>

              <div class="teacher-attempt-actions">
                <button
                  type="button"
                  class="btn-interactive btn-primary teacher-attempt-btn"
                  data-action="teacher-open-attempt"
                  data-student="${escapeHtml(att.studentId)}"
                  data-attempt="${escapeHtml(att.id)}"
                >
                  ${icon('eye', 14)}
                  <span>Ver resultados</span>
                </button>
                <button
                  type="button"
                  class="btn-interactive btn-outline teacher-attempt-btn"
                  data-action="teacher-export-attempt"
                  data-student="${escapeHtml(att.studentId)}"
                  data-attempt="${escapeHtml(att.id)}"
                  title="Descargar solucionario PDF del estudiante"
                >
                  ${icon('download', 14)}
                  <span>PDF</span>
                </button>
              </div>
            </article>
          `;
        })
        .join('')
    : `<div class="teacher-empty-row">No hay evaluaciones registradas para el filtro seleccionado.</div>`;

  return `
    <section class="teacher-panel-card">
      <div class="teacher-panel-head">
        <div>
          <span class="teacher-panel-kicker">Auditoría Completa · Pregunta por Pregunta</span>
          <h3>Ensayos Oficiales y Prácticas Resueltas (${filtered.length})</h3>
        </div>
      </div>

      <div class="teacher-evals-toolbar">
        <div class="teacher-filter-row" style="margin-bottom:0;">
          <button type="button" class="filter-pill-btn ${typeFilter === 'all' ? 'is-active' : ''}" data-action="teacher-eval-filter" data-filter="all">Todos (${allAttempts.length})</button>
          <button type="button" class="filter-pill-btn ${typeFilter === 'ensayos' ? 'is-active' : ''}" data-action="teacher-eval-filter" data-filter="ensayos">Ensayos Oficiales</button>
          <button type="button" class="filter-pill-btn ${typeFilter === 'practicas' ? 'is-active' : ''}" data-action="teacher-eval-filter" data-filter="practicas">Prácticas por Eje</button>
        </div>

        <label class="teacher-sort-wrap">
          <span>Estudiante:</span>
          <select id="teacher-eval-student-select" class="teacher-sort-select" data-action="teacher-eval-student-filter">
            <option value="all" ${studentFilter === 'all' ? 'selected' : ''}>Todos los estudiantes</option>
            ${studentOpts}
          </select>
        </label>
      </div>

      <div class="teacher-evals-list">
        ${rowsHtml}
      </div>
    </section>
  `;
}

function renderPlanTab(analytics, suppressStagger = false) {
  const staggerCls = suppressStagger ? '' : 'stagger-item';
  const groupsHtml = analytics.remediationGroups
    .map(
      (g, idx) => `
      <article class="teacher-group-card interactive-card theme-${g.tone} ${staggerCls}" style="--i:${idx}">
        <div class="teacher-group-head">
          <span class="teacher-rec-badge is-${g.tone}">${g.rangeLabel}</span>
          <span class="teacher-group-count tabular-nums">${g.students.length} est.</span>
        </div>
        <h4>${g.title}</h4>
        <p>${g.focus}</p>
        <div class="teacher-group-members">
          ${g.students
            .map(
              (st) => `
              <button type="button" class="teacher-member-pill" data-action="teacher-open-student" data-student="${st.id}">
                ${renderGoogleAvatar(st, 'is-xs')}
                <span class="teacher-member-name">${escapeHtml(st.fullName)}</span>
                <strong class="tabular-nums">${st.latestScore}</strong>
              </button>
            `
            )
            .join('')}
        </div>
      </article>
    `
    )
    .join('');

  const weeksHtml = analytics.weeklyPlan
    .map(
      (w, idx) => `
      <div class="teacher-week-row ${staggerCls}" style="--i:${idx}">
        <div class="teacher-week-badge">${w.week}</div>
        <div class="teacher-week-body">
          <div class="teacher-week-title">${w.focus}</div>
          <div class="teacher-week-sub">${w.axis} · ${w.activity}</div>
        </div>
        <button type="button" class="btn-interactive btn-outline teacher-week-btn" data-action="teacher-open-chapter" data-chapter="${w.chapterId}">
          ${icon('book', 14)}
          <span>Ver recurso</span>
        </button>
      </div>
    `
    )
    .join('');

  return `
    <div class="section-label">Agrupación automática sugerida para talleres UTP</div>
    <section class="teacher-groups-grid">
      ${groupsHtml}
    </section>

    <section class="teacher-panel-card" style="margin-top:1.35rem;">
      <div class="teacher-panel-head">
        <div>
          <span class="teacher-panel-kicker">Propuesta Ejecutiva · Próximo Ciclo</span>
          <h3>Agenda pedagógica sugerida (4 semanas)</h3>
        </div>
      </div>
      <div class="teacher-weeks-list">
        ${weeksHtml}
      </div>
    </section>
  `;
}

function renderStudentDetailModal(student, tState = {}) {
  if (!student) return '';
  const dialogAnimCls = tState.modalJustOpened ? ' modal-pop-in' : '';

  const axesHtml = TEACHER_AXES.map((ax) => {
    const val = student.axisMastery[ax.id] || 0;
    return `
      <div class="teacher-modal-bar-row">
        <div class="teacher-modal-bar-top">
          <span>${ax.name}</span>
          <strong class="tabular-nums">${val}%</strong>
        </div>
        <div class="teacher-bar-track is-sm">
          <div class="teacher-bar-fill bar-grow" style="--bar-w:${val}%; background:${ax.color};"></div>
        </div>
      </div>
    `;
  }).join('');

  const skillsHtml = [
    { label: 'Resolver problemas', val: student.skillsMastery.resolver },
    { label: 'Modelar', val: student.skillsMastery.modelar },
    { label: 'Representar', val: student.skillsMastery.representar },
    { label: 'Argumentar', val: student.skillsMastery.argumentar }
  ]
    .map(
      (sk) => `
      <div class="teacher-modal-bar-row">
        <div class="teacher-modal-bar-top">
          <span>${sk.label}</span>
          <strong class="tabular-nums">${sk.val}%</strong>
        </div>
        <div class="teacher-bar-track is-sm">
          <div class="teacher-bar-fill bar-grow ${heatClass(sk.val)}" style="--bar-w:${sk.val}%;"></div>
        </div>
      </div>
    `
    )
    .join('');

  const weakTopicsHtml = student.weakestTopics
    .map(
      (t) => `
      <div class="teacher-modal-topic-row">
        <div>
          <div class="teacher-modal-topic-name">${t.name}</div>
          <div class="teacher-modal-topic-sub tabular-nums">Dominio actual: ${t.value}%</div>
        </div>
        <button type="button" class="teacher-student-chip" data-action="teacher-open-chapter" data-chapter="${t.id}" data-axis="${t.axisId}">
          Repasar →
        </button>
      </div>
    `
    )
    .join('');

  const strongTopicsHtml = student.strongestTopics
    .map(
      (t) => `
      <div class="teacher-modal-topic-row">
        <div>
          <div class="teacher-modal-topic-name">${t.name}</div>
          <div class="teacher-modal-topic-sub is-ok tabular-nums">Dominio actual: ${t.value}%</div>
        </div>
      </div>
    `
    )
    .join('');

  const attemptsList = Array.isArray(student.attempts) ? student.attempts : [];

  const ensayosRows = TEACHER_COHORT_META.ensayoLabels
    .map((m, i) => {
      const score = student.ensayos[i];
      if (score == null) return '';
      const prev = i > 0 ? student.ensayos[i - 1] : null;
      const diff = prev !== null ? score - prev : null;
      const matchingAtt = attemptsList.find((a) => a.isEnsayo && a.ensayoId === m.id);
      if (matchingAtt) {
        return `
          <button
            type="button"
            class="teacher-ensayo-chip is-clickable ${score === 1000 ? 'is-perfect' : ''}"
            data-action="teacher-open-attempt"
            data-student="${escapeHtml(student.id)}"
            data-attempt="${escapeHtml(matchingAtt.id)}"
            title="Ver resultados completos de ${escapeHtml(m.label)}"
          >
            <span class="e-lbl">${m.short} · ${m.date}</span>
            <strong class="e-val tabular-nums">${score} pts</strong>
            <span class="e-diff tabular-nums">${diff === null ? 'Diagnóstico' : diff >= 0 ? `+${diff} pts` : `${diff} pts`} · Ver →</span>
          </button>
        `;
      }
      return `
        <div class="teacher-ensayo-chip ${score === 1000 ? 'is-perfect' : ''}">
          <span class="e-lbl">${m.short} · ${m.date}</span>
          <strong class="e-val tabular-nums">${score} pts</strong>
          <span class="e-diff tabular-nums">${diff === null ? 'Diagnóstico' : diff >= 0 ? `+${diff} pts` : `${diff} pts`}</span>
        </div>
      `;
    })
    .join('');

  const studentAttemptsHtml = attemptsList.length
    ? attemptsList
        .map((att) => {
          const duration = att.elapsedSeconds ? formatDurationLabel(att.elapsedSeconds) : '—';
          return `
            <div class="teacher-modal-attempt-row">
              <div class="teacher-attempt-main">
                <div class="teacher-attempt-title-row">
                  <span class="progress-type-tag ${att.isEnsayo ? 'is-ensayo' : ''}">${att.isEnsayo ? 'Ensayo' : 'Práctica'}</span>
                  <span class="teacher-attempt-title">${escapeHtml(att.title)}</span>
                </div>
                <div class="teacher-attempt-meta tabular-nums">
                  <span>${escapeHtml(att.date || '—')}</span>
                  <span>·</span>
                  <span class="progress-breakdown-pills">
                    <span class="progress-mini-pill is-ok">✓ ${att.correct}</span>
                    <span class="progress-mini-pill is-err">✕ ${att.wrong}</span>
                    <span class="progress-mini-pill is-omit">○ ${att.omitted}</span>
                  </span>
                  <span>·</span>
                  <span>${duration}</span>
                  <span>·</span>
                  <strong>${att.score} pts</strong>
                </div>
              </div>
              <div class="teacher-attempt-actions">
                <button
                  type="button"
                  class="btn-interactive btn-primary teacher-attempt-btn"
                  data-action="teacher-open-attempt"
                  data-student="${escapeHtml(student.id)}"
                  data-attempt="${escapeHtml(att.id)}"
                >
                  ${icon('eye', 14)}
                  <span>Ver resultados</span>
                </button>
                <button
                  type="button"
                  class="btn-interactive btn-outline teacher-attempt-btn"
                  data-action="teacher-export-attempt"
                  data-student="${escapeHtml(student.id)}"
                  data-attempt="${escapeHtml(att.id)}"
                >
                  ${icon('download', 14)}
                  <span>PDF</span>
                </button>
              </div>
            </div>
          `;
        })
        .join('')
    : `<div class="teacher-empty-row">Este estudiante aún no finaliza ensayos ni ejercicios.</div>`;

  return `
    <div class="teacher-modal-overlay" data-action="teacher-close-backdrop" role="dialog" aria-modal="true" aria-label="Ficha de ${escapeHtml(student.fullName)}">
      <div class="teacher-modal-dialog${dialogAnimCls}">
        <div class="teacher-modal-topbar">
          <button type="button" class="btn-interactive btn-outline" data-action="teacher-close-student">
            ${icon('arrowLeft', 15)}
            <span>Volver al curso</span>
          </button>
          <button type="button" class="drawer-close-btn btn-interactive" data-action="teacher-close-student" aria-label="Cerrar ficha">
            ${icon('close', 19)}
          </button>
        </div>

        <div class="teacher-modal-body">
          <div class="teacher-modal-hero">
            ${renderGoogleAvatar(student, 'is-lg')}
            <div class="teacher-modal-id">
              <div class="teacher-modal-name-row">
                <h2>${escapeHtml(student.fullName)}</h2>
                ${tierBadge(student)}
              </div>
              <div class="teacher-modal-email">${escapeHtml(student.email)} · ${student.course}</div>
              <div class="teacher-modal-quick tabular-nums">
                <span><strong>${student.latestScore}</strong> pts último ensayo</span>
                <span>·</span>
                <span class="is-ok"><strong>+${student.delta} pts</strong> evolución</span>
                <span>·</span>
                <span>${student.chaptersStudied}/29 capítulos (${student.chapterPct}%)</span>
                <span>·</span>
                <span>Racha ${student.streakDays} días</span>
              </div>
            </div>
          </div>

          <div class="teacher-ensayos-strip">
            ${ensayosRows}
          </div>

          <div class="teacher-modal-chart-box">
            <div class="teacher-panel-kicker">Progresión en los 5 ensayos oficiales M1</div>
            ${renderStudentChartSvg(student)}
          </div>

          <div class="teacher-modal-two-col">
            <div class="teacher-modal-subcard">
              <h4>Rendimiento por eje temático</h4>
              ${axesHtml}
            </div>
            <div class="teacher-modal-subcard">
              <h4>Habilidades oficiales DEMRE</h4>
              ${skillsHtml}
            </div>
          </div>

          <div class="teacher-modal-two-col">
            <div class="teacher-modal-subcard">
              <h4>Materias prioritarias a reforzar</h4>
              ${weakTopicsHtml}
            </div>
            <div class="teacher-modal-subcard">
              <h4>Fortalezas destacadas</h4>
              ${strongTopicsHtml}
            </div>
          </div>

          <div class="teacher-modal-subcard">
            <h4>Ensayos y ejercicios resueltos (${attemptsList.length})</h4>
            <div class="teacher-modal-attempts">
              ${studentAttemptsHtml}
            </div>
          </div>

          <div class="teacher-modal-note">
            <div class="teacher-panel-kicker">Observación y recomendación UTP / Docente</div>
            <p>${escapeHtml(student.teacherNote)}</p>
            <ul class="teacher-modal-errors">
              ${student.frequentErrors.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderTeacherView(state) {
  const analytics = computeCohortAnalytics();
  const tState = state.teacher || {
    activeTab: 'resumen',
    axisFilter: 'all',
    studentFilter: 'all',
    sortBy: 'score',
    searchQuery: '',
    selectedStudentId: null,
    isExportingReport: false
  };

  const selectedStudent = tState.selectedStudentId ? getStudentById(tState.selectedStudentId) : null;
  const suppressStagger = Boolean(selectedStudent);
  const kpiStaggerCls = suppressStagger ? '' : 'stagger-item';

  let tabContentHtml = '';
  if (tState.activeTab === 'matriz') tabContentHtml = renderMatrizTab(analytics, tState);
  else if (tState.activeTab === 'estudiantes') tabContentHtml = renderEstudiantesTab(analytics, tState);
  else if (tState.activeTab === 'evaluaciones') tabContentHtml = renderEvaluacionesTab(analytics, tState);
  else if (tState.activeTab === 'plan') tabContentHtml = renderPlanTab(analytics, suppressStagger);
  else tabContentHtml = renderResumenTab(analytics, suppressStagger);

  return `
    <div class="teacher-shell${selectedStudent ? '' : ' view-enter'}">
      <div class="teacher-role-banner" role="note">
        <div class="teacher-role-left">
          ${icon('shield', 18)}
          <span><strong>Acceso exclusivo para cuentas de Profesores, Jefes de UTP y Dirección / DAEM.</strong> Esta sección no está disponible en las cuentas de estudiantes.</span>
        </div>
        <span class="teacher-live-badge"><i class="live-dot"></i> Seguimiento en vivo</span>
      </div>

      <section class="teacher-hero-card">
        <div class="teacher-hero-copy">
          <div class="teacher-hero-kicker">${TEACHER_COHORT_META.courseName} · ${TEACHER_COHORT_META.periodLabel}</div>
          <h1>Panel Docente y Gestión UTP</h1>
          <p>${TEACHER_COHORT_META.programName}. Analítica consolidada por estudiante, eje temático, materia específica y habilidades DEMRE para toma de decisiones pedagógicas.</p>
        </div>
        <div class="teacher-hero-actions">
          <button
            type="button"
            class="btn-interactive btn-primary teacher-export-btn"
            data-action="teacher-export-report"
            ${tState.isExportingReport ? 'disabled' : ''}
          >
            ${icon('download', 16)}
            <span>${tState.isExportingReport ? 'Generando informe…' : 'Exportar Informe UTP (PDF)'}</span>
          </button>
          <button type="button" class="btn-interactive btn-outline" data-action="select-section" data-section="inicio">
            ${icon('arrowLeft', 15)}
            <span>Volver al inicio</span>
          </button>
        </div>
      </section>

      <section class="teacher-kpi-grid" aria-label="Indicadores ejecutivos del curso">
        <div class="teacher-kpi-card interactive-card theme-emerald ${kpiStaggerCls}" style="--i:0">
          <div class="teacher-kpi-top">
            <span class="teacher-kpi-lbl">Promedio curso (E5)</span>
            ${icon('trendUp', 16)}
          </div>
          <div class="teacher-kpi-val tabular-nums" data-count-to="${analytics.avgScore}" data-suffix=" pts">${analytics.avgScore} pts</div>
          <div class="teacher-kpi-sub is-ok">▲ +${analytics.avgDelta} pts vs. diagnóstico (${analytics.initialAvgScore})</div>
        </div>

        <div class="teacher-kpi-card interactive-card theme-emerald ${kpiStaggerCls}" style="--i:1">
          <div class="teacher-kpi-top">
            <span class="teacher-kpi-lbl">Meta ≥ 700 pts</span>
            ${icon('award', 16)}
          </div>
          <div class="teacher-kpi-val tabular-nums">${analytics.above700Count} / ${analytics.totalStudents}</div>
          <div class="teacher-kpi-sub">${analytics.nationalScoreCount} Puntaje Nacional (1000 pts)</div>
        </div>

        <div class="teacher-kpi-card interactive-card theme-burgundy ${kpiStaggerCls}" style="--i:2">
          <div class="teacher-kpi-top">
            <span class="teacher-kpi-lbl">Eje a reforzar</span>
            ${icon('alert', 16)}
          </div>
          <div class="teacher-kpi-val is-text">${analytics.weakestAxis.short}</div>
          <div class="teacher-kpi-sub is-alert">${analytics.weakestAxis.average}% promedio · ${analytics.weakestAxis.below60Count} bajo 60%</div>
        </div>

        <div class="teacher-kpi-card interactive-card theme-amber ${kpiStaggerCls}" style="--i:3">
          <div class="teacher-kpi-top">
            <span class="teacher-kpi-lbl">Habilidad más baja</span>
            ${icon('sparkles', 16)}
          </div>
          <div class="teacher-kpi-val is-text">${analytics.weakestSkill.short}</div>
          <div class="teacher-kpi-sub">${analytics.weakestSkill.average}% dominio en el curso</div>
        </div>

        <div class="teacher-kpi-card interactive-card theme-plum ${kpiStaggerCls}" style="--i:4">
          <div class="teacher-kpi-top">
            <span class="teacher-kpi-lbl">Actividad acumulada</span>
            ${icon('users', 16)}
          </div>
          <div class="teacher-kpi-val tabular-nums" data-count-to="${analytics.totalExercises}">${analytics.totalExercises}</div>
          <div class="teacher-kpi-sub">${analytics.avgWeeklyHours} h/sem · ${analytics.avgChaptersStudied}/29 caps prom.</div>
        </div>
      </section>

      <nav class="teacher-tabs-bar" role="tablist" aria-label="Secciones del panel docente">
        <button type="button" role="tab" class="teacher-tab-btn ${tState.activeTab === 'resumen' ? 'is-active' : ''}" data-action="teacher-tab" data-tab="resumen">
          ${icon('stats', 15)}<span>Resumen Ejecutivo</span>
        </button>
        <button type="button" role="tab" class="teacher-tab-btn ${tState.activeTab === 'matriz' ? 'is-active' : ''}" data-action="teacher-tab" data-tab="matriz">
          ${icon('layers', 15)}<span>Mapa por Materia</span>
        </button>
        <button type="button" role="tab" class="teacher-tab-btn ${tState.activeTab === 'estudiantes' ? 'is-active' : ''}" data-action="teacher-tab" data-tab="estudiantes">
          ${icon('users', 15)}<span>Estudiantes (${analytics.totalStudents})</span>
        </button>
        <button type="button" role="tab" class="teacher-tab-btn ${tState.activeTab === 'evaluaciones' ? 'is-active' : ''}" data-action="teacher-tab" data-tab="evaluaciones">
          ${icon('file', 15)}<span>Ensayos y Prácticas</span>
        </button>
        <button type="button" role="tab" class="teacher-tab-btn ${tState.activeTab === 'plan' ? 'is-active' : ''}" data-action="teacher-tab" data-tab="plan">
          ${icon('book', 15)}<span>Plan de Remediación</span>
        </button>
      </nav>

      <div class="teacher-tab-content">
        ${tabContentHtml}
      </div>
    </div>
    ${selectedStudent ? renderStudentDetailModal(selectedStudent, tState) : ''}
  `;
}

export function buildTeacherReportPrintHtml() {
  const analytics = computeCohortAnalytics();
  const logoUrl = (() => {
    try {
      return new URL('./public/icons/sigma-paes-logo.svg', window.location.href).href;
    } catch (_err) {
      return './public/icons/sigma-paes-logo.svg';
    }
  })();

  const studentRows = analytics.students
    .map(
      (st) => `
      <tr>
        <td style="text-align:left; font-weight:600;">${escapeHtml(st.fullName)}${st.hasNationalScore ? ' ★' : ''}${st.isLiveAccount ? ' •' : ''}</td>
        <td>${st.ensayos[0]}</td>
        <td>${st.ensayos[st.ensayos.length - 1]}</td>
        <td style="color:#16382C; font-weight:700;">${st.delta >= 0 ? `+${st.delta}` : st.delta}</td>
        <td>${st.axisMastery['m1-numeros']}%</td>
        <td>${st.axisMastery['m1-algebra']}%</td>
        <td>${st.axisMastery['m1-geometria']}%</td>
        <td>${st.axisMastery['m1-probabilidad']}%</td>
        <td>${st.weakestAxis.short}</td>
      </tr>
    `
    )
    .join('');

  const recsHtml = analytics.recommendations
    .map(
      (r, i) => `
      <div class="utp-rep-rec">
        <div class="utp-rep-rec-top">
          <strong>${i + 1}. ${r.title}</strong>
          <span class="utp-rep-badge is-${r.tone}">${r.priority}</span>
        </div>
        <div class="utp-rep-rec-metric">${r.metric}</div>
        <p>${r.rationale} <em>${r.impactEstimate}.</em></p>
      </div>
    `
    )
    .join('');

  const groupsHtml = analytics.remediationGroups
    .map(
      (g) => `
      <div class="utp-rep-group is-${g.tone}">
        <div class="utp-rep-group-title">${g.title}</div>
        <div class="utp-rep-group-range">${g.rangeLabel} · ${g.students.length} est.</div>
        <div class="utp-rep-group-names">${g.students.map((s) => escapeHtml(s.fullName)).join(', ') || 'Sin estudiantes en este tramo'}</div>
      </div>
    `
    )
    .join('');

  const weeksRows = analytics.weeklyPlan
    .map(
      (w) => `
      <tr>
        <td style="font-weight:700; color:#16382C; white-space:nowrap;">${w.week}</td>
        <td style="text-align:left; font-weight:600;">${w.focus}</td>
        <td style="text-align:left;">${w.axis}</td>
        <td style="text-align:left;">${w.activity}</td>
      </tr>
    `
    )
    .join('');

  return `
    <div class="utp-report-root">
      <style>
        @page { size: A4 portrait; margin: 12mm 13mm 14mm; }
        .utp-report-root { font-family: 'IBM Plex Sans', Arial, sans-serif; color: #1F1B17; font-size: 9.2pt; line-height: 1.44; }
        .utp-rep-page1, .utp-rep-page2 { width: 100%; box-sizing: border-box; }
        .utp-rep-page2 { page-break-before: always; break-before: page; padding-top: 2mm; }
        .utp-rep-head { border-bottom: 2.5pt solid #16382C; padding-bottom: 10px; margin-bottom: 12px; display:flex; justify-content:space-between; align-items:center; gap: 14px; }
        .utp-rep-brand { display: flex; align-items: center; gap: 10px; }
        .utp-rep-brand img { width: 40px; height: 40px; border-radius: 8px; }
        .utp-rep-kicker { font-size: 7.4pt; font-weight: 700; letter-spacing: 0.1em; color: #8C6528; text-transform: uppercase; }
        .utp-rep-head h1 { font-family: 'Newsreader', Georgia, serif; font-size: 18.5pt; margin: 2px 0 3px; color: #16382C; line-height: 1.12; }
        .utp-rep-sub { color: #5E564E; font-size: 8.4pt; }
        .utp-rep-meta { text-align: right; font-size: 7.9pt; color: #4A433B; border-left: 1.5pt solid #C8B07A; padding-left: 10px; line-height: 1.48; }
        .utp-rep-meta div { white-space: nowrap; }
        .utp-rep-gold-rule { height: 1.2pt; background: #A67C37; margin: -9px 0 12px; }
        .utp-rep-kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
        .utp-rep-kpi { border: 1px solid #D8CEBC; border-left: 3pt solid #16382C; border-radius: 5px; padding: 7px 9px; background: #FCFBF7; }
        .utp-rep-kpi.is-gold { border-left-color: #A67C37; }
        .utp-rep-kpi.is-burg { border-left-color: #7D2638; }
        .utp-rep-kpi .lbl { font-size: 7pt; text-transform: uppercase; letter-spacing: 0.05em; color: #6B6257; font-weight: 700; }
        .utp-rep-kpi .val { font-family: 'Newsreader', Georgia, serif; font-size: 14pt; font-weight: 700; color: #16382C; margin-top: 2px; }
        .utp-rep-kpi .sub { font-size: 7.1pt; color: #5E564E; }
        .utp-rep-h2 { font-family: 'Newsreader', Georgia, serif; font-size: 12.6pt; color: #16382C; margin: 12px 0 6px; padding-bottom: 3px; border-bottom: 0.9pt solid #D8CEBC; break-after: avoid; page-break-after: avoid; }
        .utp-rep-table { width: 100%; border-collapse: collapse; margin: 6px 0 8px; font-size: 8.3pt; }
        .utp-rep-table th, .utp-rep-table td { border: 0.75pt solid #D8CEBC; padding: 4.5px 6px; text-align: center; }
        .utp-rep-table th { background: #16382C; color: #FFFDF9; font-weight: 600; font-size: 8pt; }
        .utp-rep-table tbody tr:nth-child(even) { background: #F8F5EE; }
        .utp-rep-chart-box { border: 1px solid #DFD5C3; border-radius: 6px; padding: 8px 10px 6px; background: #FFFDF9; margin-bottom: 10px; }
        .utp-report-root .teacher-evo-svg { width: 100%; max-height: 205px; display: block; }
        .utp-report-root .teacher-chart-legend { display: flex; flex-wrap: wrap; gap: 14px; margin: 4px 0 0; font-size: 7.9pt; color: #3D3630; justify-content: center; }
        .utp-report-root .teacher-chart-legend i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 4px; vertical-align: middle; }
        .utp-rep-note { font-size: 7.4pt; color: #5E564E; margin-top: 3px; }
        .utp-rep-rec { border: 1px solid #DFD5C3; border-left: 3.5pt solid #A67C37; background: #FCFBF7; padding: 9px 12px; margin-bottom: 9px; border-radius: 0 6px 6px 0; break-inside: avoid; page-break-inside: avoid; }
        .utp-rep-rec-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .utp-rep-rec-top strong { font-size: 9.8pt; color: #16382C; }
        .utp-rep-rec-metric { font-size: 7.8pt; font-weight: 600; color: #7D2638; margin: 2px 0 3px; }
        .utp-rep-rec p { margin: 0; font-size: 8.6pt; line-height: 1.44; color: #332D27; }
        .utp-rep-badge { font-size: 7pt; font-weight: 700; text-transform: uppercase; padding: 2px 6px; border-radius: 999px; background: #F4EFE4; color: #6B5322; }
        .utp-rep-badge.is-burgundy { background: #F7E9EC; color: #7D2638; }
        .utp-rep-badge.is-plum { background: #F0EAF5; color: #5A3D6E; }
        .utp-rep-groups { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
        .utp-rep-group { border: 1px solid #D8CEBC; border-top: 3pt solid #16382C; border-radius: 5px; padding: 8px 9px; background: #FCFBF7; break-inside: avoid; page-break-inside: avoid; }
        .utp-rep-group.is-burgundy { border-top-color: #7D2638; }
        .utp-rep-group.is-amber { border-top-color: #A67C37; }
        .utp-rep-group-title { font-size: 8.5pt; font-weight: 700; color: #16382C; margin-bottom: 2px; }
        .utp-rep-group-range { font-size: 7.5pt; color: #7D2638; font-weight: 600; margin-bottom: 4px; }
        .utp-rep-group-names { font-size: 7.8pt; color: #3D3630; line-height: 1.38; }
        .utp-rep-sign { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 22px; padding-top: 10px; border-top: 1pt solid #C8B07A; font-size: 7.8pt; color: #5E564E; }
        .utp-rep-sign-line { border-top: 0.9pt solid #16382C; width: 175px; padding-top: 4px; text-align: center; color: #16382C; font-weight: 600; }
      </style>

      <section class="utp-rep-page1">
        <div class="utp-rep-head">
          <div class="utp-rep-brand">
            <img src="${logoUrl}" alt="Sigma PAES" />
            <div>
              <div class="utp-rep-kicker">Sigma PAES · Informe Ejecutivo Jefatura UTP y DAEM</div>
              <h1>Resultados PAES Matemática M1 · ${analytics.meta.courseName}</h1>
              <div class="utp-rep-sub">${analytics.meta.programName}</div>
            </div>
          </div>
          <div class="utp-rep-meta">
            <div><strong>Periodo:</strong> 10 Oct – 29 Nov 2026</div>
            <div><strong>Cierre:</strong> Domingo 29 de nov. 2026</div>
            <div><strong>Acceso:</strong> Exclusivo Docente / UTP</div>
          </div>
        </div>
        <div class="utp-rep-gold-rule"></div>

        <div class="utp-rep-kpis">
          <div class="utp-rep-kpi">
            <div class="lbl">Promedio Curso (E5)</div>
            <div class="val">${analytics.avgScore} pts</div>
            <div class="sub">+${analytics.avgDelta} pts vs. inicio (10 Oct)</div>
          </div>
          <div class="utp-rep-kpi is-gold">
            <div class="lbl">Meta ≥ 700 pts</div>
            <div class="val">${analytics.above700Count} / ${analytics.totalStudents}</div>
            <div class="sub">${analytics.nationalScoreCount} Puntaje Nacional (1000)</div>
          </div>
          <div class="utp-rep-kpi">
            <div class="lbl">Máximo / Mínimo</div>
            <div class="val">${analytics.maxScore} / ${analytics.minScore}</div>
            <div class="sub">${analytics.minScore >= 500 ? 'Todos sobre 500 pts' : 'Cohorte base ≥ 500 pts'}</div>
          </div>
          <div class="utp-rep-kpi is-burg">
            <div class="lbl">Eje Prioritario</div>
            <div class="val">${analytics.weakestAxis.short}</div>
            <div class="sub">${analytics.weakestAxis.average}% dominio promedio</div>
          </div>
        </div>

        <h2 class="utp-rep-h2">1. Curva comparativa de ensayos oficiales (10 Oct – 29 Nov 2026)</h2>
        <div class="utp-rep-chart-box">
          ${renderEvolutionChartSvg(analytics.evolutionSeries)}
          ${analytics.liveAccountsCount > 0 ? '<div class="utp-rep-note" style="text-align:center;">La curva de tendencia refleja los 5 ensayos oficiales de la cohorte base (10 estudiantes).</div>' : ''}
        </div>

        <h2 class="utp-rep-h2">2. Resumen individual de estudiantes (${analytics.totalStudents})</h2>
        <table class="utp-rep-table">
          <thead>
            <tr>
              <th style="text-align:left;">Estudiante</th>
              <th>E1</th><th>Últ.</th><th>Δ</th>
              <th>Núm.</th><th>Álg.</th><th>Geo.</th><th>Prob.</th><th>Reforzar</th>
            </tr>
          </thead>
          <tbody>
            ${studentRows}
          </tbody>
        </table>
        <div class="utp-rep-note">
          ★ Sebastián Fuentes alcanzó Puntaje Nacional (1000 pts · 65/65) en E5 (29 Nov 2026) tras registrar 986 pts (64/65) en E4 (21 Nov 2026).
          ${analytics.liveAccountsCount > 0 ? ' • Estudiante con registro sincronizado en vivo.' : ''}
        </div>
      </section>

      <section class="utp-rep-page2">
        <div class="utp-rep-head" style="margin-bottom:10px; padding-bottom:7px;">
          <div class="utp-rep-brand">
            <img src="${logoUrl}" alt="Sigma PAES" style="width:30px; height:30px;" />
            <div>
              <div class="utp-rep-kicker">Sigma PAES · Plan de Acción Pedagógica</div>
              <h1 style="font-size:15.5pt;">Recomendaciones y Agenda UTP · ${analytics.meta.courseName}</h1>
            </div>
          </div>
          <div class="utp-rep-meta">
            <div><strong>Ciclo:</strong> 10 Oct – 29 Nov 2026</div>
            <div>Página 2 de 2</div>
          </div>
        </div>

        <h2 class="utp-rep-h2" style="margin-top:4px;">3. Recomendaciones prioritarias para Jefatura UTP</h2>
        ${recsHtml}

        <h2 class="utp-rep-h2">4. Agrupación sugerida para talleres de remediación</h2>
        <div class="utp-rep-groups">
          ${groupsHtml}
        </div>

        <h2 class="utp-rep-h2">5. Agenda pedagógica sugerida (4 semanas)</h2>
        <table class="utp-rep-table">
          <thead>
            <tr>
              <th>Bloque</th>
              <th style="text-align:left;">Foco curricular</th>
              <th style="text-align:left;">Eje</th>
              <th style="text-align:left;">Actividad sugerida</th>
            </tr>
          </thead>
          <tbody>
            ${weeksRows}
          </tbody>
        </table>

        <div class="utp-rep-sign">
          <div>
            <strong>Sigma PAES · Plataforma de Analítica Matemática M1</strong><br/>
            Documento emitido para revisión de Jefatura UTP y Dirección.
          </div>
          <div class="utp-rep-sign-line">Jefatura de Matemática / UTP</div>
        </div>
      </section>
    </div>
  `;
}
