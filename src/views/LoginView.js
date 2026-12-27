/**
 * Sigma PAES — Pantalla de Acceso de Estudiantes
 * Sobria, limpia y directa: permite ingresar de inmediato con "Continuar"
 * mientras se habilita el acceso con Google en la etapa final.
 */

import { renderSigmaBrand } from '../components/Brand.js';
import { icon, googleIcon } from '../components/Icons.js';
import { loadRegisteredStudents } from '../utils/progressStore.js';
import { isCloudConfigured } from '../services/cloudSync.js';

function escapeAttr(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderGoogleModal(state) {
  if (!state.googleLoginOpen) return '';
  const savedGoogleAccounts = loadRegisteredStudents().filter(
    (s) => s && s.authProvider === 'google' && s.studentName
  );

  const savedListHtml = savedGoogleAccounts.length
    ? `
      <div class="google-saved-section">
        <div class="google-saved-label">Cuentas recientes en este navegador</div>
        <div class="google-saved-list">
          ${savedGoogleAccounts
            .map(
              (acc) => `
              <button
                type="button"
                class="google-saved-item"
                data-action="login-google-pick"
                data-name="${escapeAttr(acc.studentName)}"
                data-email="${escapeAttr(acc.email)}"
              >
                <span class="teacher-google-avatar is-sm" style="--avatar-bg:${acc.avatarColor || '#1A73E8'};">${escapeAttr(acc.initial || acc.studentName.charAt(0).toUpperCase())}</span>
                <span class="google-saved-info">
                  <strong>${escapeAttr(acc.studentName)}</strong>
                  <small>${escapeAttr(acc.email)}</small>
                </span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  return `
    <div class="google-modal-overlay" data-action="login-google-close-backdrop" role="dialog" aria-modal="true" aria-label="Iniciar sesión con Google">
      <div class="google-modal-card modal-pop-in">
        <div class="google-modal-head">
          <div style="display:flex; align-items:center; gap:0.55rem;">
            ${googleIcon(20)}
            <span>Acceder con Google</span>
          </div>
          <button type="button" class="drawer-close-btn btn-interactive" data-action="login-google-close" aria-label="Cerrar">
            ${icon('close', 18)}
          </button>
        </div>

        <p class="google-modal-sub">
          Ingresa tu nombre y correo Google para guardar tu avance, ensayos y que tu docente pueda revisar tus resultados en el Panel Docente.
        </p>

        ${savedListHtml}

        <form id="google-login-form" class="login-form" novalidate>
          <div class="field-group">
            <label class="field-label" for="google-full-name">Nombre completo</label>
            <input
              id="google-full-name"
              name="fullName"
              type="text"
              class="field-input"
              placeholder="Ej: Valentina Morales"
              value="${escapeAttr(state.googleNameInput || '')}"
              autocomplete="name"
              required
            />
          </div>

          <div class="field-group">
            <label class="field-label" for="google-email">Correo electrónico Google</label>
            <input
              id="google-email"
              name="email"
              type="email"
              class="field-input"
              placeholder="valentina.morales@gmail.com"
              value="${escapeAttr(state.googleEmailInput || '')}"
              autocomplete="email"
              required
            />
          </div>

          <div class="google-modal-actions">
            <button type="button" class="btn-interactive btn-outline" data-action="login-google-close">Cancelar</button>
            <button type="submit" class="btn-interactive btn-primary">
              <span>Continuar</span>
              ${icon('arrowRight', 16, 'arrow-shift')}
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function renderLoginView(state) {
  const cloudReady = isCloudConfigured();
  const isSignup = cloudReady && state.authMode === 'signup';
  const busyGoogle = state.authBusy === 'google';
  const busyEmail = state.authBusy === 'email';

  const alertHtml = state.authError
    ? `<div class="login-alert is-error" role="alert">${escapeAttr(state.authError)}</div>`
    : state.authNotice
    ? `<div class="login-alert is-info" role="status">${escapeAttr(state.authNotice)}</div>`
    : '';

  const nameFieldHtml = isSignup
    ? `
            <div class="field-group">
              <label class="field-label" for="login-full-name">Nombre completo</label>
              <input
                id="login-full-name"
                name="fullName"
                type="text"
                class="field-input"
                placeholder="Ej: Valentina Morales"
                autocomplete="name"
              />
            </div>`
    : '';

  const submitLabel = busyEmail
    ? (isSignup ? 'Creando cuenta...' : 'Ingresando...')
    : (isSignup ? 'Crear cuenta con correo' : 'Ingresar con correo');

  const modeToggleHtml = cloudReady
    ? `
          <button type="button" class="login-mode-toggle" data-action="login-toggle-mode" ${busyEmail ? 'disabled' : ''}>
            ${isSignup ? '¿Ya tienes cuenta? Iniciar sesión' : '¿Primera vez? Crear cuenta con correo'}
          </button>`
    : '';

  const betaPillText = cloudReady ? 'Beta M1 · Admisión 2027' : 'Versión de Prueba · Beta M1';

  const demoNoticeHtml = !cloudReady
    ? `<div class="login-demo-notice" role="note"><strong>Versión de prueba:</strong> El inicio de sesión con Google y la sincronización en la nube estarán disponibles próximamente. Ingresa en 1 clic como Invitado para explorar toda la plataforma.</div>`
    : '';

  const googleBtnClass = cloudReady
    ? 'btn-interactive btn-outline login-google-btn'
    : 'btn-interactive btn-outline login-google-btn is-coming-soon';

  const googleBtnInner = busyGoogle
    ? `${googleIcon(18)}<span>Conectando con Google...</span>`
    : cloudReady
    ? `${googleIcon(18)}<span>Continuar con Google</span>`
    : `${googleIcon(18)}<span>Continuar con Google</span><span class="login-soon-pill">Próximamente</span>`;

  const dividerText = cloudReady
    ? 'o ingresa con tu correo electrónico'
    : 'o ingresa con acceso local de prueba';

  const noteText = cloudReady
    ? 'Sincronización en la nube activa · Tu progreso y ensayos se respaldan automáticamente en tu cuenta.'
    : 'Versión de prueba enfocada en Matemática M1 · Tu progreso se guarda localmente en este navegador mientras se habilita el acceso con Google en la nube.';

  return `
    <div class="login-page${state.googleLoginOpen ? '' : ' view-enter'}">
      <header class="login-topbar">
        ${renderSigmaBrand(true)}
      </header>

      <main class="login-center">
        <section class="login-card stagger-item" style="--i:0" aria-label="Inicio de sesión">
          <div class="login-card-brand">
            ${renderSigmaBrand(false)}
          </div>

          <div class="login-beta-wrap">
            <span class="beta-pill">${betaPillText}</span>
          </div>
          <h1 class="login-heading">${isSignup ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
          <p class="login-sub">Ingresa a tu aula virtual de preparación PAES Matemática M1.</p>

          ${demoNoticeHtml}
          ${alertHtml}

          <button type="button" class="btn-interactive btn-primary login-demo-btn" data-action="login-demo" ${busyGoogle || busyEmail ? 'disabled' : ''}>
            <span>Explorar como Invitado (Beta M1)</span>
            ${icon('arrowRight', 17, 'arrow-shift')}
          </button>

          <button type="button" class="${googleBtnClass}" data-action="login-google-open" ${busyGoogle || busyEmail ? 'disabled' : ''}>
            ${googleBtnInner}
          </button>

          <div class="login-divider">${dividerText}</div>

          <form class="login-form" id="student-login-form" novalidate>
            ${nameFieldHtml}
            <div class="field-group">
              <label class="field-label" for="login-email">${cloudReady ? 'Correo electrónico' : 'Correo institucional o RUT'}</label>
              <input
                id="login-email"
                name="email"
                type="${cloudReady ? 'email' : 'text'}"
                class="field-input"
                placeholder="${cloudReady ? 'nombre.apellido@gmail.com' : 'nombre.apellido@liceo.cl'}"
                value="${escapeAttr(state.loginInput || '')}"
                autocomplete="${cloudReady ? 'email' : 'username'}"
              />
            </div>

            <div class="field-group">
              <label class="field-label" for="login-password">Contraseña</label>
              <input
                id="login-password"
                name="password"
                type="password"
                class="field-input"
                placeholder="••••••••"
                autocomplete="${isSignup ? 'new-password' : 'current-password'}"
              />
            </div>

            <button type="submit" class="btn-interactive btn-outline" style="width:100%; margin-top:0.2rem;" ${busyGoogle || busyEmail ? 'disabled' : ''}>
              <span>${submitLabel}</span>
            </button>
          </form>
          ${modeToggleHtml}

          <p class="login-note">
            ${noteText}
          </p>
        </section>
      </main>

      <footer class="login-footer">
        Sigma PAES · Aula Virtual
      </footer>
    </div>
    ${renderGoogleModal(state)}
  `;
}
