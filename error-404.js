// ============================================================
// error-404.js — Glitched Box
// gb-core.js ya maneja: header, footer, back-to-top, theme, search
// ============================================================

document.addEventListener('DOMContentLoaded', function () {
  // Año en footer
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Log 404 para análisis
  console.log('GB — Error 404:', {
    url: window.location.href,
    referrer: document.referrer || 'direct',
    timestamp: new Date().toISOString(),
  });
});
