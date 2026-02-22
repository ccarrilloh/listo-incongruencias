// ============================================================
// cart.js — Glitched Box
// Carrito con productos: cantidad, eliminar, promo, totales
// ============================================================

const SHIPPING_THRESHOLD = 2500; // MXN para envío gratis
const SHIPPING_COST = 150;

// ── Estado del carrito ───────────────────────────────────────
const cart = {
  items: [
    { id: 1, name: 'Reaper', variant: 'Plasma',   size: '4.3 in', price: 1600, qty: 1 },
    { id: 2, name: 'Reaper', variant: 'Espíritu', size: '4.3 in', price: 1600, qty: 1 },
  ],
  promoDiscount: 0,
  validPromos: {
    'GLITCH10': 0.10,
    'GLITCH20': 0.20,
  }
};

// ── Helpers de formato ───────────────────────────────────────
function formatMXN(amount) {
  return '$' + amount.toLocaleString('es-MX', { minimumFractionDigits: 2 }) + ' MXN';
}

// ── Calcular totales ─────────────────────────────────────────
function calcTotals() {
  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const afterDiscount = subtotal - cart.promoDiscount;
  const shipping = afterDiscount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = afterDiscount + shipping;
  return { subtotal, afterDiscount, shipping, total };
}

// ── Actualizar UI de totales ─────────────────────────────────
function updateSummaryUI() {
  const { subtotal, shipping, total } = calcTotals();
  const subtotalEl = document.getElementById('subtotal');
  const shippingEl = document.getElementById('shippingCost');
  const totalEl    = document.getElementById('total');
  const alertEl    = document.getElementById('shippingAlert');
  const countEl    = document.getElementById('cartItemCount');
  const badgeEl    = document.getElementById('cartBadge');

  const totalQty = cart.items.reduce((s, i) => s + i.qty, 0);

  if (subtotalEl) subtotalEl.textContent = formatMXN(subtotal);
  if (totalEl)    totalEl.textContent    = formatMXN(total);
  if (countEl)    countEl.textContent    = `(${totalQty} artículo${totalQty !== 1 ? 's' : ''})`;
  if (badgeEl)    badgeEl.textContent    = totalQty;

  if (shippingEl) {
    if (shipping === 0) {
      shippingEl.textContent = 'Gratis';
      shippingEl.className = 'cart-summary__free';
    } else {
      shippingEl.textContent = formatMXN(shipping);
      shippingEl.className   = 'cart-summary__value';
    }
  }

  if (alertEl) {
    alertEl.style.display = shipping === 0 ? 'flex' : 'none';
  }
}

// ── Eliminar item ─────────────────────────────────────────────
function removeItem(articleEl, itemId) {
  articleEl.classList.add('is-removing');
  setTimeout(() => {
    articleEl.remove();
    cart.items = cart.items.filter(i => i.id !== itemId);
    updateSummaryUI();
    checkEmpty();
  }, 220);
}

// ── Mover a favoritos ─────────────────────────────────────────
function moveToWishlist(articleEl, itemId, btn) {
  btn.disabled = true;
  btn.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 20 20" fill="#ef4444" aria-hidden="true">
      <path d="M10 18.35L8.55 17.03C3.4 12.36 0 9.27 0 5.5C0 2.41 2.42 0 5.5 0C7.24 0 8.91 0.81 10 2.08C11.09 0.81 12.76 0 14.5 0C17.58 0 20 2.41 20 5.5C20 9.27 16.6 12.36 11.45 17.03L10 18.35Z"/>
    </svg>
    ¡Agregado!
  `;
  setTimeout(() => removeItem(articleEl, itemId), 900);
}

// ── Estado vacío ──────────────────────────────────────────────
function checkEmpty() {
  const list = document.getElementById('cartItemsList');
  const layout = document.querySelector('.cart-layout');
  if (!list || cart.items.length > 0) return;

  list.innerHTML = '';
  if (layout) {
    layout.innerHTML = `
      <div class="cart-empty-inline">
        <svg class="cart-empty-inline__icon" width="64" height="64" viewBox="0 0 20 20" fill="currentColor">
          <path d="M6 16C4.9 16 4.01 16.9 4.01 18C4.01 19.1 4.9 20 6 20C7.1 20 8 19.1 8 18C8 16.9 7.1 16 6 16ZM0 0V2H2L5.6 9.59L4.24 12.04C4.09 12.32 4 12.65 4 13C4 14.1 4.9 15 6 15H18V13H6.42C6.28 13 6.17 12.89 6.17 12.75L6.2 12.63L7.1 11H14.55C15.3 11 15.96 10.58 16.3 9.97L19.88 3.48C19.96 3.34 20 3.17 20 3C20 2.45 19.55 2 19 2H4.21L3.27 0H0ZM16 16C14.9 16 14.01 16.9 14.01 18C14.01 19.1 14.9 20 16 20C17.1 20 18 19.1 18 18C18 16.9 17.1 16 16 16Z"/>
        </svg>
        <h2 class="cart-empty-inline__title">Tu carrito está vacío</h2>
        <p class="cart-empty-inline__desc">Agrega productos para comenzar tu compra.</p>
        <a href="all-products.html" class="cart-summary__cta" style="width:auto;padding:var(--size-4) var(--size-8)">
          Ir a la tienda
        </a>
      </div>
    `;
  }
}

// ── Código promocional ────────────────────────────────────────
function setupPromo() {
  const btn      = document.getElementById('applyPromo');
  const input    = document.getElementById('promoCode');
  const feedback = document.getElementById('promoFeedback');
  if (!btn || !input || !feedback) return;

  btn.addEventListener('click', () => {
    const code = input.value.trim().toUpperCase();
    feedback.className = 'cart-promo__feedback';

    if (!code) {
      feedback.textContent = 'Ingresa un código primero.';
      feedback.classList.add('is-error');
      return;
    }

    const discount = cart.validPromos[code];
    if (discount) {
      const { subtotal } = calcTotals();
      cart.promoDiscount = Math.round(subtotal * discount);
      feedback.textContent = `¡Código aplicado! ${discount * 100}% de descuento.`;
      feedback.classList.add('is-success');
      input.disabled = true;
      btn.disabled   = true;
      btn.textContent = '✓ Aplicado';
      updateSummaryUI();
    } else {
      cart.promoDiscount = 0;
      feedback.textContent = 'Código no válido o expirado.';
      feedback.classList.add('is-error');
    }
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') btn.click();
  });
}

// ── Setup de items ────────────────────────────────────────────
function setupItems() {
  document.querySelectorAll('.cart-item').forEach(article => {
    const itemId  = parseInt(article.dataset.itemId, 10);
    const item    = cart.items.find(i => i.id === itemId);
    if (!item) return;

    // Selector de cantidad
    const qtyInput = article.querySelector('.qty-input');
    const btnMinus = article.querySelector('.qty-btn--minus');
    const btnPlus  = article.querySelector('.qty-btn--plus');

    function updateQty(newQty) {
      newQty = Math.max(1, Math.min(99, newQty));
      item.qty = newQty;
      if (qtyInput) qtyInput.value = newQty;
      // Actualizar precio visible
      const priceEl       = article.querySelector('.cart-item__price');
      const priceElMobile = article.querySelector('.cart-item__price-mobile');
      const formatted     = formatMXN(item.price * newQty);
      if (priceEl)       priceEl.textContent       = formatted;
      if (priceElMobile) priceElMobile.textContent = formatted;
      updateSummaryUI();
    }

    if (btnMinus) btnMinus.addEventListener('click', () => updateQty(item.qty - 1));
    if (btnPlus)  btnPlus.addEventListener('click',  () => updateQty(item.qty + 1));
    if (qtyInput) {
      qtyInput.addEventListener('change', () => updateQty(parseInt(qtyInput.value, 10) || 1));
      qtyInput.addEventListener('blur',   () => updateQty(parseInt(qtyInput.value, 10) || 1));
    }

    // Eliminar
    const removeBtn = article.querySelector('.cart-item__remove-btn');
    if (removeBtn) removeBtn.addEventListener('click', () => removeItem(article, itemId));

    // Mover a favoritos
    const wishlistBtn = article.querySelector('.cart-item__wishlist-btn');
    if (wishlistBtn) wishlistBtn.addEventListener('click', () => moveToWishlist(article, itemId, wishlistBtn));
  });
}

// ── Footer year ───────────────────────────────────────────────
function setFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

// ── Inicialización ────────────────────────────────────────────
function init() {
  setupItems();
  setupPromo();
  updateSummaryUI();
  setFooterYear();
  console.log('✓ GB Cart inicializado');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
