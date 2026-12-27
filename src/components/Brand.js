/**
 * Sigma PAES — Componentes de Marca (co-branding municipal archivado en public/archive/)
 */

export function renderSigmaBrand(showTagline = true) {
  return `
    <div class="brand-group">
      <img src="./public/icons/sigma-paes-logo.svg" alt="Sigma PAES" class="brand-logo-img" />
      <div class="brand-text-wrap">
        <div class="brand-title-line">
          <span>Sigma</span>
          <span class="brand-paes-tag">PAES</span>
        </div>
        ${showTagline ? '<span class="brand-tagline">Entrena, mide y supera tu puntaje</span>' : ''}
      </div>
    </div>
  `;
}

export function renderAllianceInline(compact = true) {
  return renderSigmaBrand(!compact);
}
