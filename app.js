/* ============================================================
   SparkleHome — Shared Application JavaScript
   ============================================================ */

/* ── Utility helpers ──────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── Active nav link ──────────────────────────────────────── */
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    link.classList.toggle('active', href === page || (page === '' && href === 'index.html'));
  });
}

/* ── Navbar scroll shadow ─────────────────────────────────── */
function initNavbar() {
  const navbar = $('.navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Hamburger / Mobile menu ──────────────────────────────── */
function initMobileMenu() {
  const btn     = $('.hamburger');
  const nav     = $('.mobile-nav');
  const overlay = $('.mobile-nav-overlay');
  if (!btn || !nav) return;

  const open = () => {
    btn.classList.add('open');
    nav.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    btn.classList.remove('open');
    nav.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', () => btn.classList.contains('open') ? close() : open());
  if (overlay) overlay.addEventListener('click', close);
  $$('.mobile-nav .nav-link').forEach(l => l.addEventListener('click', close));
}

/* ── Fade-up scroll animations ───────────────────────────── */
function initAnimations() {
  const els = $$('.fade-up');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ── Form Validation Helpers ──────────────────────────────── */
function showError(field, msg) {
  field.classList.add('error');
  field.classList.remove('success');
  const err = field.parentElement.querySelector('.form-error') ||
              field.closest('.form-group')?.querySelector('.form-error');
  if (err) { err.textContent = msg; err.classList.add('visible'); }
}
function clearError(field) {
  field.classList.remove('error');
  field.classList.add('success');
  const err = field.parentElement.querySelector('.form-error') ||
              field.closest('.form-group')?.querySelector('.form-error');
  if (err) err.classList.remove('visible');
}
function clearAll(form) {
  $$('.form-control', form).forEach(f => { f.classList.remove('error','success'); });
  $$('.form-error', form).forEach(e => e.classList.remove('visible'));
}

const validators = {
  required: (v) => v.trim() !== '',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  phone: (v) => /^[\d\s\+\-\(\)]{7,20}$/.test(v.trim()),
  minLen: (v, n) => v.trim().length >= n,
  match: (v, other) => v === other,
  password: (v) => v.length >= 8,
};

function validateField(field) {
  const v = field.value;
  const rules = field.dataset;
  if (rules.required !== undefined && !validators.required(v)) {
    showError(field, rules.requiredMsg || 'This field is required.'); return false;
  }
  if (rules.email !== undefined && v && !validators.email(v)) {
    showError(field, 'Please enter a valid email address.'); return false;
  }
  if (rules.phone !== undefined && v && !validators.phone(v)) {
    showError(field, 'Please enter a valid phone number.'); return false;
  }
  const minLen = rules.minLen || rules['min-len'] || rules.minlen;
  if (minLen && !validators.minLen(v, +minLen)) {
    showError(field, `Minimum ${minLen} characters required.`); return false;
  }
  if (rules.match) {
    const other = document.getElementById(rules.match);
    if (other && !validators.match(v, other.value)) {
      showError(field, data.matchMsg || 'Fields do not match.'); return false;
    }
  }
  if (rules.password !== undefined && v && !validators.password(v)) {
    showError(field, 'Password must be at least 8 characters.'); return false;
  }
  clearError(field); return true;
}

function validateForm(form) {
  let valid = true;
  $$('[data-required], [data-email], [data-password], [data-minLen], [data-match]', form).forEach(f => {
    if (!validateField(f)) valid = false;
  });
  return valid;
}

/* inline validation on blur */
function attachInlineValidation(form) {
  $$('.form-control', form).forEach(field => {
    field.addEventListener('blur', () => {
      const rules = field.dataset;
      if (Object.keys(rules).some(k => ['required','email','phone','password','minLen','match'].includes(k))) {
        validateField(field);
      }
    });
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  });
}

/* ── Multi-step form logic ────────────────────────────────── */
function initMultiStepForm() {
  const form = $('#bookingForm');
  if (!form) return;

  let currentStep = 1;
  const totalSteps = 3;

  function getStepFields(step) {
    const panel = $(`#step${step}`, form);
    return $$('[data-required], [data-email], [data-phone]', panel);
  }

  function validateStep(step) {
    let valid = true;
    const panel = $(`#step${step}`, form);
    $$('[data-required], [data-email], [data-phone]', panel).forEach(f => {
      if (!validateField(f)) valid = false;
    });
    return valid;
  }

  function updateProgress(step) {
    $$('.step-item', form).forEach((item, i) => {
      const n = i + 1;
      item.classList.toggle('active', n === step);
      item.classList.toggle('done', n < step);
    });
    $$('.step-connector', form).forEach((con, i) => {
      con.classList.toggle('done', i + 1 < step);
    });
  }

  function showStep(step) {
    $$('.step-panel', form).forEach(p => p.classList.remove('active'));
    const panel = $(`#step${step}`, form);
    if (panel) panel.classList.add('active');
    updateProgress(step);
    currentStep = step;
  }

  function populateSummary() {
    const fields = {
      'sum-name':     $('#fullName', form)?.value,
      'sum-email':    $('#email', form)?.value,
      'sum-phone':    $('#phone', form)?.value,
      'sum-address':  $('#address', form)?.value,
      'sum-bedrooms': $('#bedrooms', form)?.value,
      'sum-bathrooms':$('#bathrooms', form)?.value,
      'sum-area':     ($('#area', form)?.value || '—') + ' sq ft',
      'sum-cleaning': $('#cleaningType', form)?.options[$('#cleaningType', form)?.selectedIndex]?.text || '—',
      'sum-date':     $('#cleanDate', form)?.value,
      'sum-time':     $('#timeSlot', form)?.options[$('#timeSlot', form)?.selectedIndex]?.text || '—',
    };
    Object.entries(fields).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val || '—';
    });
  }

  $$('.btn-next', form).forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        if (currentStep === 2) populateSummary();
        showStep(currentStep + 1);
        window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
      }
    });
  });

  $$('.btn-back', form).forEach(btn => {
    btn.addEventListener('click', () => {
      showStep(currentStep - 1);
      window.scrollTo({ top: form.offsetTop - 100, behavior: 'smooth' });
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateStep(3)) {
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Submitting…';
      }
      setTimeout(() => {
        form.parentElement.innerHTML = `
          <div class="confirmation-box fade-up visible">
            <div class="confirmation-icon">✓</div>
            <h2>Booking Request Received!</h2>
            <p>Thank you for choosing SparkleHome. We'll contact you within 24 hours with your personalized quote and confirm your appointment.</p>
            <div style="margin-top:2rem;display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
              <a href="index.html" class="btn btn-dark">Back to Home</a>
              <a href="payment.html" class="btn btn-primary">Proceed to Payment</a>
            </div>
          </div>`;
      }, 1400);
    }
  });

  attachInlineValidation(form);
  showStep(1);
}

/* ── Photo Upload Preview ─────────────────────────────────── */
function initPhotoUpload() {
  const area  = $('#photoUploadArea');
  const input = $('#photoInput');
  const grid  = $('#photoPreviews');
  if (!area || !input || !grid) return;

  let files = [];

  function renderPreviews() {
    grid.innerHTML = '';
    files.forEach((file, i) => {
      const reader = new FileReader();
      reader.onload = e => {
        const item = document.createElement('div');
        item.className = 'photo-preview-item';
        item.innerHTML = `<img src="${e.target.result}" alt="${file.name}">
          <button type="button" class="photo-preview-remove" data-idx="${i}" title="Remove">✕</button>`;
        grid.appendChild(item);
        item.querySelector('.photo-preview-remove').addEventListener('click', function() {
          files.splice(+this.dataset.idx, 1);
          renderPreviews();
        });
      };
      reader.readAsDataURL(file);
    });
  }

  area.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    [...input.files].forEach(f => { if (!files.find(e => e.name === f.name)) files.push(f); });
    renderPreviews();
    input.value = '';
  });

  area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('dragover'); });
  area.addEventListener('dragleave', () => area.classList.remove('dragover'));
  area.addEventListener('drop', e => {
    e.preventDefault();
    area.classList.remove('dragover');
    [...e.dataTransfer.files].forEach(f => { if (!files.find(ex => ex.name === f.name)) files.push(f); });
    renderPreviews();
  });
}

/* ── Auth Tabs ────────────────────────────────────────────── */
function initAuthTabs() {
  const tabs = $$('.auth-tab');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      $$('.auth-form').forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  // Inline validation for all auth forms
  $$('.auth-form').forEach(f => attachInlineValidation(f));

  // Login submit
  const loginForm = $('#loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      if (validateForm(loginForm)) {
        const btn = loginForm.querySelector('[type="submit"]');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span> Signing in…';
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = 'Sign In';
          showToast('Welcome back! Redirecting…', 'success');
        }, 1500);
      }
    });
  }

  // Register submit
  const regForm = $('#registerForm');
  if (regForm) {
    regForm.addEventListener('submit', e => {
      e.preventDefault();
      const pw  = $('#regPassword', regForm);
      const cpw = $('#regConfirmPassword', regForm);
      if (pw && cpw && pw.value !== cpw.value) {
        showError(cpw, 'Passwords do not match.');
        return;
      }
      if (validateForm(regForm)) {
        const btn = regForm.querySelector('[type="submit"]');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span> Creating account…';
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = 'Create Account';
          showToast('Account created! You can now sign in.', 'success');
          // switch to login tab
          $$('.auth-tab')[0]?.click();
        }, 1600);
      }
    });
  }
}

/* ── Password visibility toggle ──────────────────────────── */
function initPasswordToggles() {
  $$('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = eyeOffIcon();
      } else {
        input.type = 'password';
        btn.innerHTML = eyeIcon();
      }
    });
  });
}
function eyeIcon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
}
function eyeOffIcon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
}

/* ── Careers / Job form ───────────────────────────────────── */
function initCareersForm() {
  const form = $('#jobApplicationForm');
  if (!form) return;

  // Resume upload preview
  const resumeInput = $('#resumeUpload');
  const resumeLabel = $('#resumeLabel');
  if (resumeInput && resumeLabel) {
    resumeInput.addEventListener('change', () => {
      if (resumeInput.files.length) {
        resumeLabel.textContent = resumeInput.files[0].name;
        resumeLabel.style.color = 'var(--success)';
      }
    });
  }

  attachInlineValidation(form);
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(form)) {
      const btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span> Submitting…';
      setTimeout(() => {
        form.innerHTML = `<div class="confirmation-box fade-up visible">
          <div class="confirmation-icon" style="background:#e0f7fc;">📩</div>
          <h2 style="color:var(--accent)">Application Received!</h2>
          <p>Thank you for your interest in joining the SparkleHome team. We'll review your application and get back to you within 5–7 business days.</p>
          <a href="index.html" class="btn btn-primary mt-3">Back to Home</a>
        </div>`;
      }, 1500);
    }
  });
}

/* ── Payment form ─────────────────────────────────────────── */
function initPaymentForm() {
  const form = $('#paymentForm');
  if (!form) return;

  // Card number formatting
  const cardInput = $('#cardNumber', form);
  if (cardInput) {
    cardInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 16);
      e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
    });
  }

  // Expiry formatting
  const expInput = $('#cardExpiry', form);
  if (expInput) {
    expInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 4);
      if (v.length >= 3) v = v.slice(0,2) + '/' + v.slice(2);
      e.target.value = v;
    });
  }

  // CVV
  const cvvInput = $('#cardCvv', form);
  if (cvvInput) {
    cvvInput.addEventListener('input', e => {
      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
    });
  }

  attachInlineValidation(form);

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(form)) {
      const btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span> Processing…';
      setTimeout(() => {
        const container = form.closest('.payment-card');
        container.innerHTML = `<div class="confirmation-box fade-up visible">
          <div class="confirmation-icon">✓</div>
          <h2 style="color:var(--success)">Payment Successful!</h2>
          <p>Your payment has been processed. You'll receive a confirmation email shortly. We look forward to making your home sparkle!</p>
          <a href="index.html" class="btn btn-primary mt-3">Back to Home</a>
        </div>`;
      }, 2000);
    }
  });

  // Alt payment buttons
  $$('.alt-pay-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(`${btn.textContent.trim()} checkout is not available in demo mode.`, 'info');
    });
  });
}

/* ── Toast notifications ──────────────────────────────────── */
function showToast(msg, type = 'info') {
  const colors = { info: '#00b4d8', success: '#38a169', error: '#e53e3e', warning: '#dd6b20' };
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:1.5rem; right:1.5rem; z-index:9999;
    background:${colors[type]||colors.info}; color:white;
    padding:.9rem 1.5rem; border-radius:10px;
    font-family:var(--font,sans-serif); font-size:.9rem; font-weight:600;
    box-shadow:0 8px 24px rgba(0,0,0,.2);
    transform:translateY(20px); opacity:0;
    transition: all .3s ease;
    max-width: 340px;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });
  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ── "Apply" buttons on careers page ─────────────────────── */
function initApplyButtons() {
  $$('.btn-apply').forEach(btn => {
    btn.addEventListener('click', () => {
      const pos = btn.dataset.position;
      const sel = $('#position');
      if (sel) {
        // set dropdown value
        for (let i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === pos) { sel.selectedIndex = i; break; }
        }
        clearError(sel);
      }
      const appForm = $('#applicationSection');
      if (appForm) {
        appForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ── Smooth scroll for anchor links ──────────────────────── */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ── Init all ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initNavbar();
  initMobileMenu();
  initAnimations();
  initMultiStepForm();
  initPhotoUpload();
  initAuthTabs();
  initPasswordToggles();
  initCareersForm();
  initPaymentForm();
  initApplyButtons();
  initSmoothScroll();
});
