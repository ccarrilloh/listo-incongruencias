// ============================================================
// cart-empty.js — Glitched Box
// gb-core.js ya maneja: header, footer, back-to-top, theme, search
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  // Año en footer
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Log para análisis
  console.log('GB — Carrito vacío:', {
    url: window.location.href,
    referrer: document.referrer || 'direct',
    timestamp: new Date().toISOString(),
  });

});
