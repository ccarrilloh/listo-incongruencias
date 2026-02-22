// ============================================================
// change-password.js — Glitched Box
// Paso 3: nueva contraseña + confirmar → password-confirmation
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

// ── Toggle ojos ─────────────────────────────────────────────
function setupEye(btnId, inputId) {
  const btn   = document.getElementById(btnId);
  const input = document.getElementById(inputId);
  if (!btn || !input) return;
  btn.addEventListener('click', function () {
    const visible = input.type === 'text';
    input.type = visible ? 'password' : 'text';
    this.classList.toggle('is-visible', !visible);
    this.setAttribute('aria-label', visible ? 'Mostrar contraseña' : 'Ocultar contraseña');
  });
}

setupEye('toggleNew',     'newPassword');
setupEye('toggleConfirm', 'confirmPassword');

// ── Fortaleza de contraseña ──────────────────────────────────
const COMMON_PASSWORDS = ['123456', 'password', '12345678', 'qwerty', 'abc123',
  'contraseña', '111111', '123123', 'admin', 'letmein', '000000'];

function getStrength(password) {
  if (!password || password.length < 6) return null;       // sin nivel aún

  // Penalizar contraseñas comunes
  if (COMMON_PASSWORDS.includes(password.toLowerCase())) return 'weak';

  let score = 0;
  if (password.length >= 8)  score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password))     score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;  // símbolo

  if (score <= 2) return 'weak';
  if (score <= 4) return 'medium';
  return 'strong';
}

const LEVEL_LABELS = {
  weak:   'Débil',
  medium: 'Media',
  strong: 'Fuerte',
};

function updateStrengthBar(password) {
  const bar      = document.getElementById('pwStrength');
  const label    = document.getElementById('pwStrengthLabel');
  if (!bar || !label) return;

  const level = getStrength(password);

  if (!level) {
    bar.classList.remove('is-visible');
    bar.removeAttribute('data-level');
    return;
  }

  bar.classList.add('is-visible');
  bar.setAttribute('data-level', level);
  label.textContent = LEVEL_LABELS[level];
}

// ── Validación en tiempo real ────────────────────────────────
const newPwInput     = document.getElementById('newPassword');
const confirmPwInput = document.getElementById('confirmPassword');

if (newPwInput) {
  newPwInput.addEventListener('input', function () {
    updateStrengthBar(this.value);
    if (this.classList.contains('input-error') && this.value.length >= 8) setSuccess('newPassword');
    if (!this.value) { clearError('newPassword'); updateStrengthBar(''); }
  });
  newPwInput.addEventListener('blur', function () {
    if (!this.value) setError('newPassword', 'La contraseña es obligatoria');
    else if (this.value.length < 8) setError('newPassword', 'Mínimo 8 caracteres');
    else setSuccess('newPassword');
  });
}

if (confirmPwInput) {
  confirmPwInput.addEventListener('blur', function () {
    const pass = newPwInput ? newPwInput.value : '';
    if (!this.value) setError('confirmPassword', 'Confirma tu contraseña');
    else if (this.value !== pass) setError('confirmPassword', 'Las contraseñas no coinciden');
    else setSuccess('confirmPassword');
  });
  confirmPwInput.addEventListener('input', function () {
    const pass = newPwInput ? newPwInput.value : '';
    if (this.classList.contains('input-error') && this.value === pass) setSuccess('confirmPassword');
  });
}

// ── Submit ───────────────────────────────────────────────────
const changeForm   = document.getElementById('changePasswordForm');
const changeSubmit = document.getElementById('changeSubmit');

if (changeForm) {
  changeForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let hasErrors = false;

    const newPw  = newPwInput ? newPwInput.value : '';
    const confPw = confirmPwInput ? confirmPwInput.value : '';

    if (!newPw || newPw.length < 8) {
      setError('newPassword', !newPw ? 'La contraseña es obligatoria' : 'Mínimo 8 caracteres');
      hasErrors = true;
    } else setSuccess('newPassword');

    if (!confPw || confPw !== newPw) {
      setError('confirmPassword', !confPw ? 'Confirma tu contraseña' : 'Las contraseñas no coinciden');
      hasErrors = true;
    } else setSuccess('confirmPassword');

    if (hasErrors) return;

    changeSubmit.disabled = true;
    changeSubmit.textContent = 'Guardando...';

    setTimeout(() => {
      sessionStorage.removeItem('gb_reset_email');
      window.location.href = 'password-confirmation.html';
    }, 800);
  });
}

document.addEventListener('DOMContentLoaded', () => { console.log('GB — Change Password listo.'); });
