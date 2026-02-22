// ============================================================
// login-script.js — Glitched Box
// Validación inline + toggle ojo contraseña
// ============================================================

// ── Helpers de validación (igual que contact.js) ─────────────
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

// ── Toggle ojo contraseña ─────────────────────────────────────
const toggleBtn  = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (toggleBtn && passwordInput) {
  toggleBtn.addEventListener('click', function () {
    const isVisible = passwordInput.type === 'text';

    // Cambiar tipo del input
    passwordInput.type = isVisible ? 'password' : 'text';

    // Cambiar ícono — toggle clase en el botón
    this.classList.toggle('is-visible', !isVisible);
    this.setAttribute('aria-label', isVisible ? 'Mostrar contraseña' : 'Ocultar contraseña');
  });
}

// ── Validación en tiempo real — email ─────────────────────────
const emailInput = document.getElementById('email');

if (emailInput) {
  emailInput.addEventListener('blur', function () {
    if (!this.value.trim()) {
      setError('email', 'El correo es obligatorio');
    } else if (!validateEmail(this.value.trim())) {
      setError('email', 'Ingresa un correo electrónico válido (ej. usuario@dominio.com)');
    } else {
      setSuccess('email');
    }
  });
  emailInput.addEventListener('input', function () {
    if (this.classList.contains('input-error') && validateEmail(this.value.trim())) {
      setSuccess('email');
    }
    if (this.classList.contains('input-error') && !this.value.trim()) {
      clearError('email');
    }
  });
}

// ── Validación en tiempo real — contraseña ────────────────────
if (passwordInput) {
  passwordInput.addEventListener('blur', function () {
    if (!this.value) {
      setError('password', 'La contraseña es obligatoria');
    } else if (this.value.length < 8) {
      setError('password', 'La contraseña debe tener al menos 8 caracteres');
    } else {
      setSuccess('password');
    }
  });
  passwordInput.addEventListener('input', function () {
    if (this.classList.contains('input-error') && this.value.length >= 8) {
      setSuccess('password');
    }
  });
}

// ── Toggle recordar sesión ────────────────────────────────────
const rememberCheckbox = document.getElementById('remember');
if (rememberCheckbox) {
  // El toggle visual ya funciona con CSS — aquí solo guardamos en localStorage
  rememberCheckbox.addEventListener('change', function () {
    if (this.checked) {
      localStorage.setItem('gb_remember', '1');
    } else {
      localStorage.removeItem('gb_remember');
    }
  });

  // Restaurar estado al cargar
  if (localStorage.getItem('gb_remember')) {
    rememberCheckbox.checked = true;
  }
}

// ── Submit del formulario ─────────────────────────────────────
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let hasErrors = false;

    const email    = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value : '';

    // Validar email
    if (!email) {
      setError('email', 'El correo es obligatorio');
      hasErrors = true;
    } else if (!validateEmail(email)) {
      setError('email', 'Ingresa un correo electrónico válido');
      hasErrors = true;
    } else {
      setSuccess('email');
    }

    // Validar contraseña
    if (!password) {
      setError('password', 'La contraseña es obligatoria');
      hasErrors = true;
    } else if (password.length < 8) {
      setError('password', 'La contraseña debe tener al menos 8 caracteres');
      hasErrors = true;
    } else {
      setSuccess('password');
    }

    if (hasErrors) {
      // Scroll al primer error
      const firstError = loginForm.querySelector('.input-error');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Éxito — deshabilitar botón y mostrar estado
    const submitBtn = document.getElementById('loginSubmit');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Iniciando sesión...';
    }

    // Simular llamada — reemplazar con lógica real
    console.log('Login:', { email });
    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Iniciar sesión';
      }
    }, 2000);
  });
}

// ── Social login (placeholder) ────────────────────────────────
const btnGoogle   = document.getElementById('btnGoogle');
const btnFacebook = document.getElementById('btnFacebook');

if (btnGoogle) {
  btnGoogle.addEventListener('click', () => {
    console.log('Login con Google — integrar OAuth');
  });
}
if (btnFacebook) {
  btnFacebook.addEventListener('click', () => {
    console.log('Login con Facebook — integrar OAuth');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('Glitched Box — Login listo.');
});
