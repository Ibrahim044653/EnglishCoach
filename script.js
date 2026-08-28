// ── Auth state ────────────────────────────────────────────────────────────────
const API = '';

// ── Language switcher ──────────────────────────────────────────────────────────
const langToggle = document.getElementById('langToggle');
const langDropdown = document.getElementById('langDropdown');
const langCurrentLabel = document.getElementById('langCurrentLabel');

const LANG_LABELS = { en: 'EN', fr: 'FR', es: 'ES', pt: 'PT' };

function updateLangUI(lang) {
  if (langCurrentLabel) langCurrentLabel.textContent = LANG_LABELS[lang] || lang.toUpperCase();
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.langBtn === lang);
  });
}

langToggle?.addEventListener('click', (e) => {
  e.stopPropagation();
  const hidden = langDropdown.hasAttribute('hidden');
  if (hidden) { langDropdown.removeAttribute('hidden'); } else { langDropdown.setAttribute('hidden', ''); }
});

document.querySelectorAll('.lang-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.langBtn;
    i18n.setLang(lang);
    i18n.applyTranslations(lang);
    updateLangUI(lang);
    langDropdown.setAttribute('hidden', '');
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-switcher')) {
    langDropdown?.setAttribute('hidden', '');
  }
});

// Language picker (first visit)
document.querySelectorAll('[data-pick-lang]').forEach(card => {
  card.addEventListener('click', () => {
    const lang = card.dataset.pickLang;
    document.querySelectorAll('[data-pick-lang]').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    i18n.setLang(lang);
    i18n.applyTranslations(lang);
    updateLangUI(lang);
    setTimeout(() => i18n.hideLangPicker(), 350);
  });
});

// ── i18n translation helper ────────────────────────────────────────────────────
function tr(key, fallback) {
  if (!window.i18n) return fallback || key;
  const lang = i18n.getLang();
  return (i18n.TRANSLATIONS[lang] || i18n.TRANSLATIONS['en'])[key] || fallback || key;
}

// ── Auth helpers ───────────────────────────────────────────────────────────────
function getToken() { return localStorage.getItem('ec_token'); }
function setToken(t) { localStorage.setItem('ec_token', t); }
function clearToken() { localStorage.removeItem('ec_token'); localStorage.removeItem('ec_user'); }
function getUser() { try { return JSON.parse(localStorage.getItem('ec_user')); } catch { return null; } }
function setUser(u) { localStorage.setItem('ec_user', JSON.stringify(u)); }

// ── On page load: check auth ──────────────────────────────────────────────────
function updateHeaderAuth() {
  const user = getUser();
  const token = getToken();
  const loginBtn = document.getElementById('headerLogin');
  const ctaBtn = document.querySelector('.header-cta');
  const userArea = document.getElementById('headerUser');
  const userNameEl = document.getElementById('headerUserName');

  if (user && token) {
    if (loginBtn) loginBtn.hidden = true;
    if (ctaBtn) ctaBtn.hidden = true;
    if (userArea) userArea.hidden = false;
    if (userNameEl) userNameEl.textContent = `Hi, ${user.name.split(' ')[0]}`;
    updatePricingForLoggedIn(user);
  } else {
    if (loginBtn) loginBtn.hidden = false;
    if (ctaBtn) ctaBtn.hidden = false;
    if (userArea) userArea.hidden = true;
    updatePricingForLoggedIn(null);
  }
}

function updatePricingForLoggedIn(user) {
  const pricingSection = document.getElementById('tarifs');
  if (!pricingSection) return;

  if (user) {
    // Replace all enroll/register buttons with a single "Go to my lessons" CTA
    pricingSection.querySelectorAll('[data-enroll], [data-register-free]').forEach((btn) => {
      btn.removeAttribute('data-enroll');
      btn.removeAttribute('data-register-free');
      btn.textContent = 'Access my lessons →';
      btn.onclick = () => { window.location.href = '/dashboard.html'; };
      btn.style.opacity = '1';
    });
    // Show logged-in notice at the top of pricing
    let notice = document.getElementById('pricingLoggedNotice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'pricingLoggedNotice';
      notice.style.cssText = 'background:var(--violet);border:1px solid #c4b0ef;border-radius:8px;padding:16px 22px;text-align:center;margin-bottom:28px;font-size:.88rem;';
      notice.innerHTML = `You are connected as <strong>${user.name}</strong> (${user.plan} plan). <a href="/dashboard.html" style="color:var(--purple);font-weight:700;text-decoration:underline">Access your lessons →</a>`;
      pricingSection.insertBefore(notice, pricingSection.firstChild);
    }
  } else {
    const notice = document.getElementById('pricingLoggedNotice');
    if (notice) notice.remove();
  }
}

// Verify token on load; clear if invalid
async function verifyToken() {
  const token = getToken();
  if (!token) return;
  try {
    const res = await fetch(`${API}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      clearToken();
      updateHeaderAuth();
    }
  } catch {
    // network error — keep token, don't log out
  }
}

// ── Toast helper ──────────────────────────────────────────────────────────────
const toast = document.querySelector('.toast');
function showToast(message, type) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle('toast-error', type === 'error');
  toast.classList.add('show');
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => toast.classList.remove('show'), 4500);
}

// ── Modal helpers ─────────────────────────────────────────────────────────────
function openModalById(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('modal-visible')));
}

function closeModalById(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove('modal-visible');
  setTimeout(() => {
    m.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }, 300);
}

// ── Menu toggle ───────────────────────────────────────────────────────────────
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ── Play button ───────────────────────────────────────────────────────────────
document.querySelectorAll('.play-button').forEach((button) => {
  button.addEventListener('click', () => {
    const isPlaying = button.dataset.playing === 'true';
    button.dataset.playing = String(!isPlaying);
    button.textContent = isPlaying ? '▶' : 'Ⅱ';
    showToast(isPlaying ? tr('toast_audio_paused', 'Audio paused') : tr('toast_audio_playing', 'Shadowing audio playing'));
  });
});

// ── Enrollment modal (paid plans) ─────────────────────────────────────────────
const enrollModal = document.getElementById('enrollModal');
const modalClose = document.getElementById('modalClose');
const enrollForm = document.getElementById('enrollForm');
const enrollSubmit = document.getElementById('enrollSubmit');
const nameInput = document.getElementById('enrollName');
const emailInput = document.getElementById('enrollEmail');
const enrollPasswordInput = document.getElementById('enrollPassword');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const enrollPasswordError = document.getElementById('enrollPasswordError');
const planMonthly = document.getElementById('planMonthly');
const planYearly = document.getElementById('planYearly');

function openEnrollModal(defaultPlan) {
  openModalById('enrollModal');
  const activePricingPlan = document.querySelector('.price-option.active[data-plan]');
  const plan = defaultPlan || (activePricingPlan ? activePricingPlan.dataset.plan : 'monthly');
  syncModalPlan(plan);
  setTimeout(() => nameInput && nameInput.focus(), 280);
}

function closeEnrollModal() {
  closeModalById('enrollModal');
}

function syncModalPlan(plan) {
  if (!planMonthly || !planYearly) return;
  if (plan === 'yearly') {
    planYearly.classList.add('active');
    planMonthly.classList.remove('active');
    planYearly.querySelector('input[type="radio"]').checked = true;
  } else {
    planMonthly.classList.add('active');
    planYearly.classList.remove('active');
    planMonthly.querySelector('input[type="radio"]').checked = true;
  }
}

// Pricing section plan option clicks
document.querySelectorAll('.price-option').forEach((option) => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.price-option').forEach((item) => item.classList.remove('active'));
    option.classList.add('active');
    const plan = option.dataset.plan;
    if (plan) syncModalPlan(plan);
  });
});

// Wire all [data-enroll] triggers
document.querySelectorAll('[data-enroll]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    if (getToken()) { window.location.href = '/dashboard.html'; return; }
    const plan = el.dataset.plan || null;
    openEnrollModal(plan);
  });
});

// Wire all [data-register-free] triggers
document.querySelectorAll('[data-register-free]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    if (getToken()) { window.location.href = '/dashboard.html'; return; }
    openModalById('registerModal');
    // Pre-select free plan
    const freePlanOpt = document.querySelector('[data-plan-opt="free"]');
    if (freePlanOpt) {
      document.querySelectorAll('[data-plan-opt]').forEach((o) => o.classList.remove('active'));
      freePlanOpt.classList.add('active');
      freePlanOpt.querySelector('input[type="radio"]').checked = true;
    }
    const regPlanHidden = document.getElementById('regPlan');
    if (regPlanHidden) regPlanHidden.value = 'free';
    setTimeout(() => {
      const regName = document.getElementById('regName');
      if (regName) regName.focus();
    }, 280);
  });
});

// Plan option clicks inside enroll modal
[planMonthly, planYearly].forEach((label) => {
  label?.addEventListener('click', () => {
    planMonthly.classList.remove('active');
    planYearly.classList.remove('active');
    label.classList.add('active');
  });
});

// Close enroll modal triggers
modalClose?.addEventListener('click', closeEnrollModal);
enrollModal?.addEventListener('click', (e) => {
  if (e.target === enrollModal) closeEnrollModal();
});

// ── Form validation helpers ───────────────────────────────────────────────────
function validateField(input, errorEl, message) {
  if (!input || !input.value.trim()) {
    if (input) input.classList.add('input-error');
    if (errorEl) errorEl.textContent = message;
    return false;
  }
  if (input) input.classList.remove('input-error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function validateEmail(input, errorEl) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input || !input.value.trim()) {
    if (input) input.classList.add('input-error');
    if (errorEl) errorEl.textContent = tr('err_email_required', 'Email is required.');
    return false;
  }
  if (!re.test(input.value.trim())) {
    if (input) input.classList.add('input-error');
    if (errorEl) errorEl.textContent = tr('err_email_invalid', 'Please enter a valid email address.');
    return false;
  }
  if (input) input.classList.remove('input-error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function validatePassword(input, errorEl) {
  if (!input || !input.value) {
    if (input) input.classList.add('input-error');
    if (errorEl) errorEl.textContent = tr('err_password_required', 'Password is required.');
    return false;
  }
  if (input.value.length < 6) {
    if (input) input.classList.add('input-error');
    if (errorEl) errorEl.textContent = tr('err_password_short', 'Password must be at least 6 characters.');
    return false;
  }
  if (input) input.classList.remove('input-error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

// ── Enroll form submission (paid plans → /api/auth/register) ──────────────────
enrollForm?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nameOk = validateField(nameInput, nameError, tr('err_name_required', 'Name is required.'));
  const emailOk = validateEmail(emailInput, emailError);
  const passOk = validatePassword(enrollPasswordInput, enrollPasswordError);
  if (!nameOk || !emailOk || !passOk) return;

  const selectedPlan = enrollForm.querySelector('input[name="plan"]:checked');
  const plan = selectedPlan ? selectedPlan.value : 'monthly';

  enrollSubmit.classList.add('loading');
  enrollSubmit.disabled = true;

  try {
    const res = await fetch(`${API}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: enrollPasswordInput.value,
        plan,
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setToken(data.token);
      setUser(data.user);
      closeEnrollModal();
      enrollForm.reset();
      updateHeaderAuth();
      showToast(tr('toast_account_created', 'Account created! Access your lessons →'));
    } else {
      showToast(data.message || tr('err_network', 'Something went wrong. Please try again.'), 'error');
    }
  } catch {
    showToast(tr('err_network', 'Network error. Please check your connection.'), 'error');
  } finally {
    enrollSubmit.classList.remove('loading');
    enrollSubmit.disabled = false;
  }
});

// Clear errors on input for enroll form
nameInput?.addEventListener('input', () => {
  if (nameInput.value.trim()) { nameInput.classList.remove('input-error'); if (nameError) nameError.textContent = ''; }
});
emailInput?.addEventListener('input', () => {
  if (emailInput.value.trim()) { emailInput.classList.remove('input-error'); if (emailError) emailError.textContent = ''; }
});
enrollPasswordInput?.addEventListener('input', () => {
  if (enrollPasswordInput.value.length >= 6) { enrollPasswordInput.classList.remove('input-error'); if (enrollPasswordError) enrollPasswordError.textContent = ''; }
});

// ── Login modal ───────────────────────────────────────────────────────────────
const loginModal = document.getElementById('loginModal');
const loginModalClose = document.getElementById('loginModalClose');
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginEmailError = document.getElementById('loginEmailError');
const loginPasswordError = document.getElementById('loginPasswordError');
const loginSubmit = document.getElementById('loginSubmit');

document.getElementById('headerLogin')?.addEventListener('click', () => {
  openModalById('loginModal');
  setTimeout(() => loginEmail && loginEmail.focus(), 280);
});

loginModalClose?.addEventListener('click', () => closeModalById('loginModal'));
loginModal?.addEventListener('click', (e) => {
  if (e.target === loginModal) closeModalById('loginModal');
});

loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const emailOk = validateEmail(loginEmail, loginEmailError);
  const passOk = validateField(loginPassword, loginPasswordError, tr('err_password_required', 'Password is required.'));
  if (!emailOk || !passOk) return;

  if (loginSubmit) { loginSubmit.disabled = true; loginSubmit.textContent = '...'; }

  try {
    const res = await fetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: loginEmail.value.trim(),
        password: loginPassword.value,
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setToken(data.token);
      setUser(data.user);
      closeModalById('loginModal');
      loginForm.reset();
      updateHeaderAuth();
      showToast(`${tr('toast_welcome_back', 'Welcome back,')} ${data.user.name.split(' ')[0]}!`);
    } else {
      showToast(data.message || tr('err_login_failed', 'Invalid email or password.'), 'error');
    }
  } catch {
    showToast(tr('err_network', 'Network error. Please check your connection.'), 'error');
  } finally {
    if (loginSubmit) { loginSubmit.disabled = false; loginSubmit.textContent = tr('btn_login_submit', 'Log in →'); }
  }
});

loginEmail?.addEventListener('input', () => {
  if (loginEmail.value.trim()) { loginEmail.classList.remove('input-error'); if (loginEmailError) loginEmailError.textContent = ''; }
});
loginPassword?.addEventListener('input', () => {
  if (loginPassword.value) { loginPassword.classList.remove('input-error'); if (loginPasswordError) loginPasswordError.textContent = ''; }
});

// ── Register modal (free plan) ────────────────────────────────────────────────
const registerModal = document.getElementById('registerModal');
const registerModalClose = document.getElementById('registerModalClose');
const registerForm = document.getElementById('registerForm');
const regName = document.getElementById('regName');
const regEmail = document.getElementById('regEmail');
const regPassword = document.getElementById('regPassword');
const regNameError = document.getElementById('regNameError');
const regEmailError = document.getElementById('regEmailError');
const regPasswordError = document.getElementById('regPasswordError');
const registerSubmit = document.getElementById('registerSubmit');

registerModalClose?.addEventListener('click', () => closeModalById('registerModal'));
registerModal?.addEventListener('click', (e) => {
  if (e.target === registerModal) closeModalById('registerModal');
});

// Plan option clicks inside register modal
document.querySelectorAll('[data-plan-opt]').forEach((label) => {
  label.addEventListener('click', () => {
    document.querySelectorAll('[data-plan-opt]').forEach((o) => o.classList.remove('active'));
    label.classList.add('active');
    const plan = label.dataset.planOpt;
    const regPlanHidden = document.getElementById('regPlan');
    if (regPlanHidden) regPlanHidden.value = plan;
    const radio = label.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
  });
});

registerForm?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nameOk = validateField(regName, regNameError, tr('err_name_required', 'Name is required.'));
  const emailOk = validateEmail(regEmail, regEmailError);
  const passOk = validatePassword(regPassword, regPasswordError);
  if (!nameOk || !emailOk || !passOk) return;

  const regPlanHidden = document.getElementById('regPlan');
  const plan = (regPlanHidden && regPlanHidden.value) ? regPlanHidden.value : 'free';

  if (registerSubmit) { registerSubmit.disabled = true; registerSubmit.textContent = '...'; }

  try {
    const res = await fetch(`${API}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: regName.value.trim(),
        email: regEmail.value.trim(),
        password: regPassword.value,
        plan,
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setToken(data.token);
      setUser(data.user);
      closeModalById('registerModal');
      registerForm.reset();
      updateHeaderAuth();
      showToast(tr('toast_account_created', 'Account created! Access your lessons →'));
    } else {
      showToast(data.message || tr('err_network', 'Something went wrong. Please try again.'), 'error');
    }
  } catch {
    showToast(tr('err_network', 'Network error. Please check your connection.'), 'error');
  } finally {
    if (registerSubmit) { registerSubmit.disabled = false; registerSubmit.textContent = tr('btn_create_account', 'Create account →'); }
  }
});

regName?.addEventListener('input', () => {
  if (regName.value.trim()) { regName.classList.remove('input-error'); if (regNameError) regNameError.textContent = ''; }
});
regEmail?.addEventListener('input', () => {
  if (regEmail.value.trim()) { regEmail.classList.remove('input-error'); if (regEmailError) regEmailError.textContent = ''; }
});
regPassword?.addEventListener('input', () => {
  if (regPassword.value.length >= 6) { regPassword.classList.remove('input-error'); if (regPasswordError) regPasswordError.textContent = ''; }
});

// ── Switch between modals ─────────────────────────────────────────────────────
document.getElementById('switchToRegister')?.addEventListener('click', () => {
  closeModalById('loginModal');
  setTimeout(() => openModalById('registerModal'), 310);
});

document.getElementById('switchToLogin')?.addEventListener('click', () => {
  closeModalById('registerModal');
  setTimeout(() => openModalById('loginModal'), 310);
});

// ── Logout ────────────────────────────────────────────────────────────────────
document.getElementById('headerLogout')?.addEventListener('click', () => {
  clearToken();
  updateHeaderAuth();
  showToast(tr('toast_logged_out', 'Logged out'));
});

// ── Global Escape key handler ─────────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (enrollModal && !enrollModal.hasAttribute('hidden')) closeEnrollModal();
  if (loginModal && !loginModal.hasAttribute('hidden')) closeModalById('loginModal');
  if (registerModal && !registerModal.hasAttribute('hidden')) closeModalById('registerModal');
});

// ── Init ──────────────────────────────────────────────────────────────────────
updateHeaderAuth();
verifyToken();

// Apply saved language on load
if (window.i18n) {
  const lang = i18n.getLang();
  i18n.applyTranslations(lang);
  updateLangUI(lang);
  if (!i18n.hasChosenLang()) setTimeout(i18n.showLangPicker, 600);
}
