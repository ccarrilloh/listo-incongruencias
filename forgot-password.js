// ============================================================
// forgot-password.js — Glitched Box
// Paso 1: ingresa email → guarda en sessionStorage → redirige
// ============================================================

function setError(inputId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + '-error');
  if (input) { input.classList.add('input-error'); input.classList.remove('input-ok'); }
  if (error) { error.textContent = message; }
}
function clearError(inputId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + '-error');
  if (input) { input.classList.remove('input-error'); }
  if (error) { error.textContent = ''; }
}
function setSuccess(inputId) {
  const input = document.getElementById(inputId);
  if (input) { input.classList.remove('input-error'); input.classList.add('input-ok'); }
  clearError(inputId);
}
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const emailInput   = document.getElementById('email');
const forgotForm   = document.getElementById('forgotForm');
const forgotSubmit = document.getElementById('forgotSubmit');

if (emailInput) {
  emailInput.addEventListener('blur', function () {
    if (!this.value.trim()) setError('email', 'El correo es obligatorio');
    else if (!validateEmail(this.value.trim())) setError('email', 'Ingresa un correo electrónico válido');
    else setSuccess('email');
  });
  emailInput.addEventListener('input', function () {
    if (this.classList.contains('input-error') && validateEmail(this.value.trim())) setSuccess('email');
    if (!this.value.trim()) clearError('email');
  });
}

if (forgotForm) {
  forgotForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = emailInput ? emailInput.value.trim() : '';
    if (!email) { setError('email', 'El correo es obligatorio'); return; }
    if (!validateEmail(email)) { setError('email', 'Ingresa un correo electrónico válido'); return; }

    forgotSubmit.disabled = true;
    forgotSubmit.textContent = 'Enviando...';

    // Pasar email a la siguiente pantalla
    sessionStorage.setItem('gb_reset_email', email);

    setTimeout(() => { window.location.href = 'reset-password.html'; }, 800);
  });
}

document.addEventListener('DOMContentLoaded', () => { console.log('GB — Forgot Password listo.'); });
