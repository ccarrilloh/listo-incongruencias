// ============================================================
// contact.js — Glitched Box
// ============================================================

// ── Helpers de validación inline ─────────────────────────────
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
  if (input) { input.classList.remove('input-error'); input.classList.add('input-ok'); }
  clearError(inputId);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  const clean = phone.replace(/[\s\-]/g, '');
  return /^\d+$/.test(clean) && clean.length >= 10;
}

// ── Validación en tiempo real por campo ──────────────────────
const emailInput = document.getElementById('email');
if (emailInput) {
  emailInput.addEventListener('blur', function () {
    if (!this.value) return clearError('email');
    if (!validateEmail(this.value)) {
      setError('email', 'Ingresa un correo electrónico válido (ej. usuario@dominio.com)');
    } else {
      setSuccess('email');
    }
  });
  emailInput.addEventListener('input', function () {
    if (this.classList.contains('input-error') && validateEmail(this.value)) setSuccess('email');
  });
}

const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('blur', function () {
    if (!this.value) return clearError('phone');
    if (!validatePhone(this.value)) {
      setError('phone', 'Ingresa un número válido de al menos 10 dígitos');
    } else {
      setSuccess('phone');
    }
  });
  phoneInput.addEventListener('input', function () {
    if (this.classList.contains('input-error') && validatePhone(this.value)) setSuccess('phone');
  });
}

// Validación en tiempo real — nombre y apellido
['firstName', 'lastName'].forEach(id => {
  const el = document.getElementById(id);
  const labels = { firstName: 'El nombre es obligatorio', lastName: 'Los apellidos son obligatorios' };
  if (el) {
    el.addEventListener('blur', function () {
      if (!this.value.trim()) {
        setError(id, labels[id]);
      } else {
        setSuccess(id);
      }
    });
    el.addEventListener('input', function () {
      if (this.value.trim().length > 0) setSuccess(id);
    });
  }
});

// ── Contador de caracteres del mensaje ───────────────────────
const messageInput = document.getElementById('message');
const charCounter  = document.getElementById('charCounter');

if (messageInput && charCounter) {
  const updateCounter = () => {
    const len = messageInput.value.length;
    charCounter.textContent = `${len}/500`;
    charCounter.className = 'char-counter ' + (len < 10 ? 'char-counter--warn' : 'char-counter--ok');
    if (len >= 10 && messageInput.classList.contains('input-error')) setSuccess('message');
  };
  messageInput.addEventListener('input', updateCounter);
  messageInput.addEventListener('blur', function () {
    const val = this.value.trim();
    if (!val) {
      setError('message', 'El mensaje es obligatorio');
    } else if (val.length < 10) {
      setError('message', 'El mensaje debe tener al menos 10 caracteres');
    } else {
      setSuccess('message');
    }
  });
}

// ── Custom phone flag selector ────────────────────────────────
const phoneFlagBtn      = document.getElementById('phoneFlagBtn');
const phoneFlagDropdown = document.getElementById('phoneFlagDropdown');
const selectedFlag      = document.getElementById('selectedFlag');
const selectedCode      = document.getElementById('selectedCode');
const countryCodeInput  = document.getElementById('countryCode');

if (phoneFlagBtn && phoneFlagDropdown) {
  // Abrir / cerrar
  phoneFlagBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    const isOpen = phoneFlagDropdown.classList.contains('is-open');
    phoneFlagDropdown.classList.toggle('is-open', !isOpen);
    phoneFlagBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  // Seleccionar opción
  phoneFlagDropdown.querySelectorAll('.phone-flag-option').forEach(option => {
    option.addEventListener('click', function () {
      const code = this.dataset.code;
      const iso  = this.dataset.iso;

      selectedFlag.innerHTML = `<span class="fi fi-${iso}"></span>`;
      selectedCode.textContent = code;
      if (countryCodeInput) countryCodeInput.value = code;

      // Marcar seleccionado
      phoneFlagDropdown.querySelectorAll('.phone-flag-option').forEach(o => o.classList.remove('is-selected'));
      this.classList.add('is-selected');

      // Cerrar
      phoneFlagDropdown.classList.remove('is-open');
      phoneFlagBtn.setAttribute('aria-expanded', 'false');
      phoneFlagBtn.focus();
    });
  });

  // Cerrar al click fuera
  document.addEventListener('click', function () {
    phoneFlagDropdown.classList.remove('is-open');
    phoneFlagBtn.setAttribute('aria-expanded', 'false');
  });

  // Cerrar con Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && phoneFlagDropdown.classList.contains('is-open')) {
      phoneFlagDropdown.classList.remove('is-open');
      phoneFlagBtn.setAttribute('aria-expanded', 'false');
      phoneFlagBtn.focus();
    }
  });
}

// ── Formulario de contacto ────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let hasErrors = false;

    const firstName = document.getElementById('firstName').value.trim();
    const lastName  = document.getElementById('lastName').value.trim();
    const email     = document.getElementById('email').value.trim();
    const phone     = document.getElementById('phone').value.trim();
    const message   = document.getElementById('message').value.trim();
    const terms     = document.getElementById('terms').checked;

    // Validar cada campo y mostrar error inline
    if (!firstName) {
      setError('firstName', 'El nombre es obligatorio');
      hasErrors = true;
    } else clearError('firstName');

    if (!lastName) {
      setError('lastName', 'Los apellidos son obligatorios');
      hasErrors = true;
    } else clearError('lastName');

    if (!email || !validateEmail(email)) {
      setError('email', !email ? 'El correo es obligatorio' : 'Ingresa un correo electrónico válido');
      hasErrors = true;
    } else clearError('email');

    if (!phone || !validatePhone(phone)) {
      setError('phone', !phone ? 'El teléfono es obligatorio' : 'Ingresa un número válido de al menos 10 dígitos');
      hasErrors = true;
    } else clearError('phone');

    if (!message || message.length < 10) {
      setError('message', !message ? 'El mensaje es obligatorio' : 'El mensaje debe tener al menos 10 caracteres');
      hasErrors = true;
    } else clearError('message');

    const termsError = document.getElementById('terms-error');
    if (!terms) {
      if (termsError) termsError.textContent = 'Debes aceptar los términos para continuar';
      hasErrors = true;
    } else {
      if (termsError) termsError.textContent = '';
    }

    if (hasErrors) {
      // Hacer scroll al primer error
      const firstError = contactForm.querySelector('.input-error');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Éxito — mostrar mensaje de confirmación inline
    const submitBtn = contactForm.querySelector('.contact-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = '✓ Mensaje enviado';
    submitBtn.style.background = 'var(--accent-green, #10b981)';

    console.log('Contacto enviado:', { firstName, lastName, email, phone, message });

    // Reset después de 3s
    setTimeout(() => {
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
        </svg>
        Enviar mensaje`;
      submitBtn.style.background = '';
      if (charCounter) { charCounter.textContent = ''; charCounter.className = 'char-counter'; }
    }, 3000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('Glitched Box — Contacto listo.');
});
