// ============================================================
// register-script.js — Glitched Box
// Validación inline + toggle ojos + submit
// ============================================================

// ── Helpers (mismo patrón que login-script.js y contact.js) ──
function setError(inputId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + '-error');
  if (input)  { input.classList.add('input-error'); input.classList.remove('input-ok'); }
  if (error)  { error.textContent = message; }
}

function clearError(inputId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(inputId + '-error');
  if (input)  { input.classList.remove('input-error'); }
  if (error)  { error.textContent = ''; }
}

function setSuccess(inputId) {
  const input = document.getElementById(inputId);
  if (input)  { input.classList.remove('input-error'); input.classList.add('input-ok'); }
  clearError(inputId);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Toggle ojo — función reutilizable ─────────────────────────
function setupEyeToggle(btnId, inputId) {
  const btn   = document.getElementById(btnId);
  const input = document.getElementById(inputId);
  if (!btn || !input) return;

  btn.addEventListener('click', function () {
    const isVisible = input.type === 'text';
    input.type = isVisible ? 'password' : 'text';
    this.classList.toggle('is-visible', !isVisible);
    this.setAttribute('aria-label', isVisible ? 'Mostrar contraseña' : 'Ocultar contraseña');
  });
}

setupEyeToggle('togglePassword', 'password');
setupEyeToggle('toggleConfirm',  'confirmPassword');

// ── Validación en tiempo real ─────────────────────────────────
const fields = {
  firstName: 'El nombre es obligatorio',
  lastName:  'Los apellidos son obligatorios',
};

Object.entries(fields).forEach(([id, msg]) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('blur', function () {
    if (!this.value.trim()) setError(id, msg);
    else setSuccess(id);
  });
  el.addEventListener('input', function () {
    if (this.value.trim()) setSuccess(id);
  });
});

const emailInput = document.getElementById('email');
if (emailInput) {
  emailInput.addEventListener('blur', function () {
    if (!this.value.trim())         setError('email', 'El correo es obligatorio');
    else if (!validateEmail(this.value.trim())) setError('email', 'Ingresa un correo válido (ej. usuario@dominio.com)');
    else setSuccess('email');
  });
  emailInput.addEventListener('input', function () {
    if (this.classList.contains('input-error') && validateEmail(this.value.trim())) setSuccess('email');
  });
}

const passwordInput = document.getElementById('password');
if (passwordInput) {
  passwordInput.addEventListener('blur', function () {
    if (!this.value)              setError('password', 'La contraseña es obligatoria');
    else if (this.value.length < 8) setError('password', 'Mínimo 8 caracteres');
    else setSuccess('password');
  });
  passwordInput.addEventListener('input', function () {
    if (this.classList.contains('input-error') && this.value.length >= 8) setSuccess('password');
    // Revalidar confirmación si ya tiene valor
    const confirm = document.getElementById('confirmPassword');
    if (confirm && confirm.value && confirm.classList.contains('input-ok')) {
      if (confirm.value !== this.value) setError('confirmPassword', 'Las contraseñas no coinciden');
    }
  });
}

const confirmInput = document.getElementById('confirmPassword');
if (confirmInput) {
  confirmInput.addEventListener('blur', function () {
    const pass = passwordInput ? passwordInput.value : '';
    if (!this.value)              setError('confirmPassword', 'Confirma tu contraseña');
    else if (this.value !== pass) setError('confirmPassword', 'Las contraseñas no coinciden');
    else setSuccess('confirmPassword');
  });
  confirmInput.addEventListener('input', function () {
    const pass = passwordInput ? passwordInput.value : '';
    if (this.classList.contains('input-error') && this.value === pass) setSuccess('confirmPassword');
  });
}

// ── Submit ────────────────────────────────────────────────────
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let hasErrors = false;

    const firstName = document.getElementById('firstName').value.trim();
    const lastName  = document.getElementById('lastName').value.trim();
    const email     = emailInput ? emailInput.value.trim() : '';
    const password  = passwordInput ? passwordInput.value : '';
    const confirm   = confirmInput ? confirmInput.value : '';
    const terms     = document.getElementById('terms').checked;

    if (!firstName) { setError('firstName', 'El nombre es obligatorio'); hasErrors = true; }
    else clearError('firstName');

    if (!lastName)  { setError('lastName', 'Los apellidos son obligatorios'); hasErrors = true; }
    else clearError('lastName');

    if (!email || !validateEmail(email)) {
      setError('email', !email ? 'El correo es obligatorio' : 'Ingresa un correo válido');
      hasErrors = true;
    } else clearError('email');

    if (!password || password.length < 8) {
      setError('password', !password ? 'La contraseña es obligatoria' : 'Mínimo 8 caracteres');
      hasErrors = true;
    } else clearError('password');

    if (!confirm || confirm !== password) {
      setError('confirmPassword', !confirm ? 'Confirma tu contraseña' : 'Las contraseñas no coinciden');
      hasErrors = true;
    } else clearError('confirmPassword');

    const termsError = document.getElementById('terms-error');
    if (!terms) {
      if (termsError) termsError.textContent = 'Debes aceptar los términos para continuar';
      hasErrors = true;
    } else {
      if (termsError) termsError.textContent = '';
    }

    if (hasErrors) {
      const firstError = registerForm.querySelector('.input-error');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Éxito
    const submitBtn = document.getElementById('registerSubmit');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '✓ Cuenta creada';
    }

    console.log('Registro:', { firstName, lastName, email });

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('Glitched Box — Registro listo.');
});
