// ── Auth check ────────────────────────────────────────────────────────────────
const token = localStorage.getItem('ec_token');
const user = (() => { try { return JSON.parse(localStorage.getItem('ec_user')); } catch { return null; } })();

if (!token || !user) { window.location.href = '/'; }

// ── Apply language on load ────────────────────────────────────────────────────
if (window.i18n) {
  i18n.applyTranslations(i18n.getLang());
}

// ── i18n translation helper ────────────────────────────────────────────────────
function tr(key, fallback) {
  if (!window.i18n) return fallback || key;
  const lang = i18n.getLang();
  return (i18n.TRANSLATIONS[lang] || i18n.TRANSLATIONS['en'])[key] || fallback || key;
}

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
    // Re-render table with updated translations
    if (window._lastCourses) renderTable(window._lastCourses);
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-switcher')) {
    langDropdown?.setAttribute('hidden', '');
  }
});

// Init lang UI
if (window.i18n) {
  updateLangUI(i18n.getLang());
}

// ── Toast ─────────────────────────────────────────────────────────────────────
const toast = document.querySelector('.toast');
function showToast(msg, type) {
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast show' + (type === 'error' ? ' toast-error' : '');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 4000);
}

// ── Escape helper ─────────────────────────────────────────────────────────────
function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Header ───────────────────────────────────────────────────────────────────
function updateHeader(u) {
  const nameEl = document.getElementById('headerUserName');
  const badgeEl = document.getElementById('headerPlanBadgeSmall');
  if (nameEl && u) nameEl.textContent = `Hi, ${u.name.split(' ')[0]}`;
  if (badgeEl && u) {
    const label = {
      free: tr('dash_plan_free', 'Free plan'),
      monthly: tr('dash_plan_monthly', 'Monthly plan'),
      yearly: tr('dash_plan_yearly', 'Yearly plan'),
    }[u.plan] || u.plan;
    badgeEl.textContent = label;
    badgeEl.className = `plan-badge ${u.plan}`;
  }
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function updateHero(u, allTotal) {
  const welcomeEl = document.getElementById('dashWelcome');
  const planBadgeEl = document.getElementById('dashPlanBadge');
  const upgradeNotice = document.getElementById('dashUpgradeNotice');
  const upgradeBannerText = document.getElementById('upgradeBannerText');

  if (welcomeEl && u) welcomeEl.textContent = `${u.name.split(' ')[0]}'s lessons`;
  if (planBadgeEl && u) {
    const label = {
      free: tr('dash_plan_free', 'Free plan'),
      monthly: tr('dash_plan_monthly', 'Monthly plan'),
      yearly: tr('dash_plan_yearly', 'Yearly plan'),
    }[u.plan] || u.plan;
    planBadgeEl.innerHTML = `<span class="plan-badge ${u.plan}">${label}</span>`;
  }
  if (u && u.plan === 'free') {
    if (upgradeNotice) upgradeNotice.hidden = false;
    if (upgradeBannerText && allTotal > 0) {
      upgradeBannerText.textContent = `${tr('dash_upgrade_desc', 'You have access to free starter lessons. Upgrade to unlock the full library.')} (${allTotal} total)`;
    }
  } else {
    if (upgradeNotice) upgradeNotice.hidden = true;
  }
}

// ── Course table renderer ─────────────────────────────────────────────────────
let activeAudioRow = null; // track the currently open audio player row

function renderTable(courses) {
  const tbody = document.getElementById('coursesBody');
  const emptyState = document.getElementById('emptyState');

  // Store for re-render on language change
  window._lastCourses = courses;

  if (!courses || courses.length === 0) {
    tbody.innerHTML = '';
    if (emptyState) emptyState.hidden = false;
    return;
  }
  if (emptyState) emptyState.hidden = true;

  const t = window.i18n ? (i18n.TRANSLATIONS[i18n.getLang()] || i18n.TRANSLATIONS['en']) : i18n.TRANSLATIONS['en'];

  tbody.innerHTML = courses.map((c) => {
    const freeBadge = c.is_free ? `<span class="tbl-free-badge">${t.plan_free_label || 'Free'}</span>` : '';

    const pdfCell = c.pdfUrl
      ? `<a class="btn-tbl-dl" href="${esc(c.pdfUrl)}" download onclick="enrollCourse('${esc(c.id)}')" title="${t.btn_download_pdf || 'Download PDF'}">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
           ${t.btn_download_pdf || 'Download PDF'}
         </a>`
      : `<span class="no-file">${t.no_file || '—'}</span>`;

    const audioCell = c.audioUrl
      ? `<button class="btn-tbl-dl audio-btn" data-audio="${esc(c.audioUrl)}" data-id="${esc(c.id)}" title="${t.btn_play_audio || 'Play Audio'}">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
           ${t.btn_play_audio || 'Play Audio'}
         </button>`
      : `<span class="no-file">${t.no_file || '—'}</span>`;

    return `<tr data-course-id="${esc(c.id)}">
      <td><span class="tbl-level ${esc(c.level)}">${esc(c.level)}</span></td>
      <td><div class="tbl-name">${esc(c.name)}${freeBadge}</div></td>
      <td><div class="tbl-desc">${esc(c.description || '')}</div></td>
      <td class="col-action">${pdfCell}</td>
      <td class="col-action">${audioCell}</td>
      <td class="col-action">
        <button class="btn-tbl-dl comment-btn" data-course-id="${esc(c.id)}" data-course-name="${esc(c.name)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span class="comment-count" data-course-id="${esc(c.id)}"></span>
        </button>
      </td>
    </tr>`;
  }).join('');

  // Wire audio play buttons
  tbody.querySelectorAll('.audio-btn').forEach((btn) => {
    btn.addEventListener('click', () => toggleAudioPlayer(btn));
  });

  // Wire comment buttons
  tbody.querySelectorAll('.comment-btn').forEach(btn => {
    btn.addEventListener('click', () => toggleComments(btn));
  });
  // Load comment counts
  loadAllCommentCounts(courses);
}

function toggleAudioPlayer(btn) {
  const courseId = btn.dataset.id;
  const audioUrl = btn.dataset.audio;
  const row = btn.closest('tr');
  const t = window.i18n ? (i18n.TRANSLATIONS[i18n.getLang()] || i18n.TRANSLATIONS['en']) : i18n.TRANSLATIONS['en'];

  enrollCourse(courseId);

  // If there's already an open player, close it
  if (activeAudioRow) {
    activeAudioRow.remove();
    activeAudioRow = null;
    // If same row, just close
    if (btn.dataset.open === 'true') {
      btn.dataset.open = 'false';
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg> ${t.btn_play_audio || 'Play Audio'}`;
      return;
    }
  }

  // Reset all play buttons
  document.querySelectorAll('.audio-btn').forEach((b) => {
    b.dataset.open = 'false';
    b.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg> ${t.btn_play_audio || 'Play Audio'}`;
  });

  // Insert player row after current row
  const playerRow = document.createElement('tr');
  playerRow.className = 'audio-player-row';
  playerRow.innerHTML = `
    <td colspan="6">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <audio controls autoplay style="flex:1;min-width:220px;height:38px">
          <source src="${audioUrl}">
          Your browser does not support audio playback.
        </audio>
        <a class="btn-tbl-dl audio-btn" href="${audioUrl}" download style="flex-shrink:0">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          ${t.btn_download_audio || 'Download Audio'}
        </a>
      </div>
    </td>`;

  row.insertAdjacentElement('afterend', playerRow);
  activeAudioRow = playerRow;

  btn.dataset.open = 'true';
  btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> ${t.btn_close_audio || 'Close'}`;
}

// ── Load courses ──────────────────────────────────────────────────────────────
async function loadCourses() {
  try {
    const res = await fetch('/api/user/courses', {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.status === 401) {
      localStorage.removeItem('ec_token');
      localStorage.removeItem('ec_user');
      window.location.href = '/';
      return;
    }

    if (!res.ok) throw new Error(`Server ${res.status}`);

    const data = await res.json();
    if (!data.success) throw new Error(data.message);

    const liveUser = { ...user, plan: data.plan };
    updateHeader(liveUser);

    if (data.plan === 'free') {
      // Fetch total count for upgrade banner text
      try {
        const pubRes = await fetch('/api/courses');
        const pubData = await pubRes.json();
        const guessedTotal = (pubData.courses || []).length + 2;
        updateHero(liveUser, guessedTotal);
      } catch { updateHero(liveUser, 4); }
    } else {
      updateHero(liveUser, data.courses.length);
    }

    renderTable(data.courses || []);
  } catch (err) {
    console.error(err);
    const tbody = document.getElementById('coursesBody');
    if (tbody) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--muted)">
      ${tr('err_load_courses', 'Could not load courses.')} <button onclick="location.reload()" style="background:none;border:none;color:var(--purple);font-weight:700;cursor:pointer">${tr('btn_retry', 'Retry')}</button>
    </td></tr>`;
    showToast(tr('err_load_courses', 'Failed to load courses.'), 'error');
  }
}

// ── Logout ────────────────────────────────────────────────────────────────────
document.getElementById('headerLogout')?.addEventListener('click', () => {
  localStorage.removeItem('ec_token');
  localStorage.removeItem('ec_user');
  window.location.href = '/';
});

// ── Menu toggle ───────────────────────────────────────────────────────────────
const menuToggle = document.querySelector('.menu-toggle');
const mainNav    = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

// ── Init ──────────────────────────────────────────────────────────────────────
if (token && user) {
  updateHeader(user);
  loadCourses();
}

// ── Enrollment ────────────────────────────────────────────────────────────────
function enrollCourse(courseId) {
  fetch(`/api/courses/${courseId}/enroll`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  }).catch(() => {});
}

// ── Comments ──────────────────────────────────────────────────────────────────
let activeCommentRow = null;
let activeCommentCourseId = null;

async function toggleComments(btn) {
  const courseId = btn.dataset.courseId;
  const courseName = btn.dataset.courseName;

  // Close if same row is open
  if (activeCommentRow && activeCommentCourseId === courseId) {
    activeCommentRow.remove();
    activeCommentRow = null;
    activeCommentCourseId = null;
    btn.classList.remove('active');
    return;
  }

  // Close any other open comment row
  if (activeCommentRow) {
    activeCommentRow.remove();
    activeCommentRow = null;
    document.querySelectorAll('.comment-btn.active').forEach(b => b.classList.remove('active'));
  }

  btn.classList.add('active');
  activeCommentCourseId = courseId;

  const row = btn.closest('tr');
  const commentRow = document.createElement('tr');
  commentRow.className = 'comment-section-row';
  commentRow.innerHTML = `<td colspan="6">
    <div class="comment-section">
      <h4 class="comment-section-title">💬 ${esc(courseName)}</h4>
      <div class="comment-list" id="commentList-${esc(courseId)}">
        <div class="comment-loading">Loading...</div>
      </div>
      <form class="comment-form" id="commentForm-${esc(courseId)}">
        <textarea class="comment-input" placeholder="Share your thoughts on this lesson..." rows="2" maxlength="500"></textarea>
        <button type="submit" class="button button-primary button-small">Post comment</button>
      </form>
    </div>
  </td>`;

  row.insertAdjacentElement('afterend', commentRow);
  activeCommentRow = commentRow;

  // Load comments
  await loadComments(courseId);

  // Wire form
  const form = document.getElementById(`commentForm-${courseId}`);
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const textarea = form.querySelector('.comment-input');
    const content = textarea.value.trim();
    if (!content) return;
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    try {
      const res = await fetch(`/api/courses/${courseId}/comments`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      });
      const data = await res.json();
      if (data.success) {
        textarea.value = '';
        await loadComments(courseId);
        updateCommentCount(courseId);
      }
    } catch {}
    submitBtn.disabled = false;
  });
}

async function loadComments(courseId) {
  const list = document.getElementById(`commentList-${courseId}`);
  if (!list) return;
  try {
    const res = await fetch(`/api/courses/${courseId}/comments`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.success) throw new Error();
    const comments = data.comments || [];
    const countEl = document.querySelector(`.comment-count[data-course-id="${courseId}"]`);
    if (countEl) countEl.textContent = comments.length > 0 ? ` (${comments.length})` : '';

    if (comments.length === 0) {
      list.innerHTML = '<p class="comment-empty">No comments yet. Be the first!</p>';
      return;
    }
    list.innerHTML = comments.map(c => {
      const isOwn = c.user_id === (user && user.id);
      const date = new Date(c.created_at).toLocaleDateString();
      return `<div class="comment-item" data-comment-id="${esc(c.id)}">
        <div class="comment-meta">
          <span class="comment-author">${esc(c.user_name)}</span>
          <span class="comment-date">${date}</span>
          ${isOwn ? `<button class="comment-delete" data-course-id="${esc(courseId)}" data-comment-id="${esc(c.id)}">✕</button>` : ''}
        </div>
        <p class="comment-text">${esc(c.content)}</p>
      </div>`;
    }).join('');

    // Wire delete buttons
    list.querySelectorAll('.comment-delete').forEach(btn => {
      btn.addEventListener('click', async () => {
        const cid = btn.dataset.courseId;
        const cmtId = btn.dataset.commentId;
        await fetch(`/api/courses/${cid}/comments/${cmtId}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
        await loadComments(cid);
        updateCommentCount(cid);
      });
    });
  } catch {
    list.innerHTML = '<p class="comment-empty">Could not load comments.</p>';
  }
}

async function loadAllCommentCounts(courses) {
  for (const c of courses) {
    updateCommentCount(c.id);
  }
}

async function updateCommentCount(courseId) {
  try {
    const res = await fetch(`/api/courses/${courseId}/comments`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.success) return;
    const countEl = document.querySelector(`.comment-count[data-course-id="${courseId}"]`);
    if (countEl) countEl.textContent = data.comments.length > 0 ? ` (${data.comments.length})` : '';
  } catch {}
}
