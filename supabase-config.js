/**
 * Sigma PAES — Configuración Pública de Supabase (Cloudflare Pages / Local)
 *
 * INSTRUCCIONES:
 * 1. Crea un proyecto nuevo en Supabase (ej. "sigma-paes").
 * 2. Ve a Project Settings → API (o Data API / API Keys).
 * 3. Reemplaza los dos placeholders de abajo con:
 *    - SUPABASE_URL: tu "Project URL" (ej. https://abcdefghijkl.supabase.co)
 *    - SUPABASE_ANON_KEY: tu clave pública "anon" / "publishable" (segura para frontend con RLS).
 * 4. Mientras mantengas los placeholders ("TU-PROYECTO"), la plataforma funciona
 *    en modo local/offline sin romper el acceso como Invitado, Google local ni Correo.
 *
 * IMPORTANTE: NUNCA pegues la clave privada "service_role" / "secret" aquí.
 */
window.__SIGMA_CLOUD_CONFIG__ = {
  SUPABASE_URL: 'https://TU-PROYECTO.supabase.co',
  SUPABASE_ANON_KEY: 'TU-PUBLISHABLE-O-ANON-KEY',
  TEACHER_EMAILS: ['rodrigoalexis2002@gmail.com']
};
