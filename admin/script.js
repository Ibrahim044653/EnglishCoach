// ── State ─────────────────────────────────────────────────────────────────────
let adminKey = sessionStorage.getItem('adminKey') || '';
let currentSection = 'dashboard';
let enrollPage = 1;
let enrollTotalPages = 1;
let pendingDeleteId = null;

// ── DOM refs ──────────────────────────────────────────────────────────────────
const authOverlay = document.getElementById('authOverlay');
const authForm = document.getElementById('authForm');
const authError = document.getElementById('authError');
const adminKeyInput = document.getElementById('adminKeyInput');
const appShell = document.getElementById('appShell');

const sidebar = document.getElementById('sidebar');
const sidebarClose = document.getElementById('sidebarClose');
const hamburger = document.getElementById('hamburger');
const backdrop = createBackdrop();
const logoutBtn = document.getElementById('logoutBtn');
const navItems = document.querySelectorAll('.nav-item');
const topbarLabel = document.getElementById('topbarLabel');

const statsEnrollments = document.getElementById('statEnrollments');
const statsMonthly = document.getElementById('statMonthly');
const statsYearly = document.getElementById('statYearly');
const statsRevenue = document.getElementById('statRevenue');
const statsCourses = document.getElementById('statCourses');

const courseForm = document.getElementById('courseForm');
const courseSubmit = document.getElementById('courseSubmit');
const courseFormStatus = document.getElementById('courseFormStatus');
const coursesBody = document.getElementById('coursesBody');
const refreshCoursesBtn = document.getElementById('refreshCourses');
const pdfFileInput = document.getElementById('pdfFile');
const audioFileInput = document.getElementById('audioFile');
const pdfNameEl = document.getElementById('pdfName');
const audioNameEl = document.getElementById('audioName');

const enrollmentsBody = document.getElementById('enrollmentsBody');
const enrollCount = document.getElementById('enrollCount');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const pageInfo = document.getElementById('pageInfo');

const confirmOverlay = document.getElementById('confirmOverlay');
const confirmCancel = document.getElementById('confirmCancel');
const confirmDeleteBtn = document.getElementById('confirmDelete');

const adminToast = document.getElementById('adminToast');

// ── Backdrop helper ────────────────────────────────────────────────────────────
function createBackdrop() {
  const el = document.createElement('div');
  el.className = 'sidebar-backdrop';
  document.body.appendChild(el);
  el.addEventListener('click', closeSidebar);
  return el;
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function showToast(message, type) {
  adminToast.textContent = message;
  adminToast.className = 'admin-toast show';
  if (type === 'success') adminToast.classList.add('toast-success');
  if (type === 'error') adminToast.classList.add('toast-error');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    adminToast.className = 'admin-toast';
  }, 4000);
}

// ── API helper ────────────────────────────────────────────────────────────────
async function api(method, path, body, isFormData) {
  const opts = {
    method,
    headers: { 'x-admin-key': adminKey },
  };
  if (body) {
    if (isFormData) {
      opts.body = body;
    } else {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
  }
  const res = await fetch(path, opts);
  if (res.status === 401) {
    handleUnauth();
    throw new Error('Unauthorized');
  }
  return res;
}

// ── Auth ──────────────────────────────────────────────────────────────────────
function handleUnauth() {
  adminKey = '';
  sessionStorage.removeItem('adminKey');
  authError.textContent = 'Invalid admin key. Please try again.';
  showAuthModal();
}

function showAuthModal() {
  authOverlay.removeAttribute('hidden');
  appShell.style.visibility = 'hidden';
  setTimeout(() => adminKeyInput.focus(), 50);
}

function hideAuthModal() {
  authOverlay.setAttribute('hidden', '');
  appShell.style.visibility = '';
}

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const key = adminKeyInput.value.trim();
  if (!key) { authError.textContent = 'Please enter your admin key.'; return; }
  authError.textContent = '';
  // Test the key by calling stats
  try {
    const res = await fetch('/api/admin/stats', { headers: { 'x-admin-key': key } });
    if (res.status === 401) {
      authError.textContent = 'Invalid admin key. Please try again.';
      return;
    }
    adminKey = key;
    sessionStorage.setItem('adminKey', key);
    hideAuthModal();
    initApp();
  } catch {
    authError.textContent = 'Could not reach server. Is it running?';
  }
});

logoutBtn.addEventListener('click', () => {
  adminKey = '';
  sessionStorage.removeItem('adminKey');
  adminKeyInput.value = '';
  authError.textContent = '';
  showAuthModal();
});

// ── Init ──────────────────────────────────────────────────────────────────────
function initApp() {
  navigateTo('dashboard');
  loadStats();
}

// Check for existing key on load
if (adminKey) {
  hideAuthModal();
  initApp();
} else {
  showAuthModal();
}

// ── Navigation ────────────────────────────────────────────────────────────────
function navigateTo(section) {
  currentSection = section;
  navItems.forEach((item) => {
    item.classList.toggle('active', item.dataset.section === section);
  });
  document.querySelectorAll('.panel').forEach((p) => {
    p.classList.toggle('active', p.id === `panel-${section}`);
  });
  const labels = { dashboard: 'Dashboard', courses: 'Courses', enrollments: 'Enrollments' };
  topbarLabel.textContent = labels[section] || section;
  closeSidebar();

  if (section === 'dashboard') loadStats();
  if (section === 'courses') loadCourses();
  if (section === 'enrollments') { enrollPage = 1; loadEnrollments(); }
}

navItems.forEach((item) => {
  item.addEventListener('click', () => navigateTo(item.dataset.section));
});

// ── Sidebar mobile ────────────────────────────────────────────────────────────
function openSidebar() { sidebar.classList.add('open'); backdrop.classList.add('active'); }
function closeSidebar() { sidebar.classList.remove('open'); backdrop.classList.remove('active'); }
hamburger.addEventListener('click', openSidebar);
sidebarClose.addEventListener('click', closeSidebar);

// ── Stats ─────────────────────────────────────────────────────────────────────
async function loadStats() {
  try {
    const res = await api('GET', '/api/admin/stats');
    if (!res.ok) return;
    const { stats } = await res.json();
    statsEnrollments.textContent = stats.users;
    statsMonthly.textContent = stats.monthlyUsers;
    statsYearly.textContent = stats.yearlyUsers;
    statsRevenue.textContent = '$' + stats.revenueEstimate.toLocaleString();
    statsCourses.textContent = stats.courses;
    document.querySelectorAll('.stat-card').forEach((c) => c.classList.remove('loading'));
  } catch (err) {
    if (err.message !== 'Unauthorized') showToast('Failed to load stats.', 'error');
  }
}

// ── Courses ───────────────────────────────────────────────────────────────────
async function loadCourses() {
  coursesBody.innerHTML = '<tr><td colspan="6" class="table-empty">Loading…</td></tr>';
  try {
    const res = await api('GET', '/api/admin/courses');
    if (!res.ok) return;
    const { courses } = await res.json();
    renderCourses(courses);
  } catch (err) {
    if (err.message !== 'Unauthorized') {
      coursesBody.innerHTML = '<tr><td colspan="6" class="table-empty">Failed to load courses.</td></tr>';
    }
  }
}

function renderCourses(courses) {
  if (!courses || courses.length === 0) {
    coursesBody.innerHTML = '<tr><td colspan="7" class="table-empty">No courses yet. Upload your first one above.</td></tr>';
    return;
  }
  coursesBody.innerHTML = courses.map((c) => {
    const date = new Date(c.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const pdfCell = c.pdf_path
      ? `<a class="file-link" href="/uploads/${c.pdf_path}" target="_blank">PDF ↗</a>`
      : '<span class="file-none">—</span>';
    const audioCell = c.audio_path
      ? `<a class="file-link" href="/uploads/${c.audio_path}" target="_blank">Audio ↗</a>`
      : '<span class="file-none">—</span>';
    const freeBadge = c.is_free
      ? '<span style="background:#e8ffe0;color:#2a6b2a;padding:2px 7px;border-radius:10px;font-size:.6rem;font-weight:700">FREE</span>'
      : '<span style="background:#eee9ff;color:#5d3bce;padding:2px 7px;border-radius:10px;font-size:.6rem;font-weight:700">PAID</span>';
    return `<tr>
      <td><strong>${escHtml(c.name)}</strong>${c.description ? `<br><small style="color:var(--muted)">${escHtml(c.description)}</small>` : ''}</td>
      <td><span class="level-badge level-${c.level}">${c.level}</span></td>
      <td>${freeBadge}</td>
      <td>${pdfCell}</td>
      <td>${audioCell}</td>
      <td style="white-space:nowrap;color:var(--muted);font-size:.75rem">${date}</td>
      <td style="white-space:nowrap">
        <button class="btn-edit" data-id="${c.id}" data-name="${escHtml(c.name)}" data-level="${c.level}" data-desc="${escHtml(c.description||'')}" data-free="${c.is_free}" style="margin-right:6px">Edit</button>
        <button class="btn-delete" data-id="${c.id}">Delete</button>
      </td>
    </tr>`;
  }).join('');

  // Wire delete buttons
  coursesBody.querySelectorAll('.btn-delete').forEach((btn) => {
    btn.addEventListener('click', () => openConfirm(btn.dataset.id));
  });
  // Wire edit buttons
  coursesBody.querySelectorAll('.btn-edit').forEach((btn) => {
    btn.addEventListener('click', () => openEditModal(btn.dataset));
  });
}

// File name display
pdfFileInput?.addEventListener('change', () => {
  pdfNameEl.textContent = pdfFileInput.files[0]?.name || 'No file chosen';
});
audioFileInput?.addEventListener('change', () => {
  audioNameEl.textContent = audioFileInput.files[0]?.name || 'No file chosen';
});

// Upload course
courseForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('courseName').value.trim();
  const level = document.getElementById('courseLevel').value;
  if (!name || !level) {
    setFormStatus('Course name and level are required.', 'error');
    return;
  }
  courseSubmit.classList.add('loading');
  courseSubmit.disabled = true;
  setFormStatus('Uploading…', '');

  const fd = new FormData(courseForm);
  try {
    const res = await api('POST', '/api/admin/courses', fd, true);
    const data = await res.json();
    if (res.ok && data.success) {
      setFormStatus('Course uploaded successfully!', 'success');
      courseForm.reset();
      pdfNameEl.textContent = 'No file chosen';
      audioNameEl.textContent = 'No file chosen';
      showToast('Course added.', 'success');
      loadStats();
    } else {
      setFormStatus(data.message || 'Upload failed.', 'error');
    }
  } catch (err) {
    if (err.message !== 'Unauthorized') setFormStatus('Upload failed. Check your connection.', 'error');
  } finally {
    courseSubmit.classList.remove('loading');
    courseSubmit.disabled = false;
  }
});

refreshCoursesBtn?.addEventListener('click', loadCourses);

function setFormStatus(msg, type) {
  courseFormStatus.textContent = msg;
  courseFormStatus.className = 'form-status' + (type ? ' ' + type : '');
}

// ── Delete confirm ────────────────────────────────────────────────────────────
function openConfirm(id) {
  pendingDeleteId = id;
  confirmOverlay.removeAttribute('hidden');
}
function closeConfirm() {
  pendingDeleteId = null;
  confirmOverlay.setAttribute('hidden', '');
}
confirmCancel.addEventListener('click', closeConfirm);
confirmOverlay.addEventListener('click', (e) => { if (e.target === confirmOverlay) closeConfirm(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !confirmOverlay.hasAttribute('hidden')) closeConfirm();
});

confirmDeleteBtn.addEventListener('click', async () => {
  if (!pendingDeleteId) return;
  const id = pendingDeleteId;
  closeConfirm();
  try {
    const res = await api('DELETE', `/api/admin/courses/${id}`);
    if (res.ok) {
      showToast('Course deleted.', 'success');
      loadCourses();
      loadStats();
    } else {
      const data = await res.json();
      showToast(data.message || 'Delete failed.', 'error');
    }
  } catch (err) {
    if (err.message !== 'Unauthorized') showToast('Delete failed.', 'error');
  }
});

// ── Users (registered accounts) ───────────────────────────────────────────────
async function loadEnrollments() {
  enrollmentsBody.innerHTML = '<tr><td colspan="4" class="table-empty">Loading…</td></tr>';
  enrollCount.textContent = '';
  try {
    const res = await api('GET', `/api/admin/users?page=${enrollPage}&limit=20`);
    if (!res.ok) return;
    const data = await res.json();
    enrollTotalPages = data.totalPages;
    enrollCount.textContent = `${data.total} user${data.total !== 1 ? 's' : ''}`;
    renderEnrollments(data.users);
    updatePagination(data.page, data.totalPages);
  } catch (err) {
    if (err.message !== 'Unauthorized') {
      enrollmentsBody.innerHTML = '<tr><td colspan="4" class="table-empty">Failed to load users.</td></tr>';
    }
  }
}

function planBadge(plan) {
  const styles = {
    free:    'background:#e8f5e9;color:#2e7d32',
    monthly: 'background:#eee9ff;color:#5d3bce',
    yearly:  'background:#fff3e0;color:#e65100',
  };
  const s = styles[plan] || 'background:#eee;color:#555';
  return `<span style="${s};padding:3px 10px;border-radius:20px;font-size:.65rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em">${plan}</span>`;
}

function renderEnrollments(users) {
  if (!users || users.length === 0) {
    enrollmentsBody.innerHTML = '<tr><td colspan="4" class="table-empty">No registered users yet.</td></tr>';
    return;
  }
  enrollmentsBody.innerHTML = users.map((u) => {
    const date = new Date(u.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    return `<tr>
      <td><strong>${escHtml(u.name)}</strong></td>
      <td style="font-size:.8rem;color:var(--muted)">${escHtml(u.email)}</td>
      <td>${planBadge(u.plan)}</td>
      <td style="white-space:nowrap;color:var(--muted);font-size:.75rem">${date}</td>
    </tr>`;
  }).join('');
}

function updatePagination(page, totalPages) {
  pageInfo.textContent = `Page ${page} of ${totalPages}`;
  prevPageBtn.disabled = page <= 1;
  nextPageBtn.disabled = page >= totalPages;
}

prevPageBtn.addEventListener('click', () => {
  if (enrollPage > 1) { enrollPage--; loadEnrollments(); }
});
nextPageBtn.addEventListener('click', () => {
  if (enrollPage < enrollTotalPages) { enrollPage++; loadEnrollments(); }
});

// ── Edit course modal ─────────────────────────────────────────────────────────
const editOverlay = document.getElementById('editOverlay');
const editForm = document.getElementById('editForm');
const editCancel = document.getElementById('editCancel');
const editSubmit = document.getElementById('editSubmit');
const editFormStatus = document.getElementById('editFormStatus');
const editPdfInput = document.getElementById('editPdf');
const editAudioInput = document.getElementById('editAudio');
const editPdfName = document.getElementById('editPdfName');
const editAudioName = document.getElementById('editAudioName');

function openEditModal(data) {
  document.getElementById('editCourseId').value = data.id;
  document.getElementById('editName').value = data.name;
  document.getElementById('editLevel').value = data.level;
  document.getElementById('editDesc').value = data.desc || '';
  document.getElementById('editIsFree').checked = data.free === 'true';
  editPdfName.textContent = 'Keep existing';
  editAudioName.textContent = 'Keep existing';
  if (editPdfInput) editPdfInput.value = '';
  if (editAudioInput) editAudioInput.value = '';
  editFormStatus.textContent = '';
  editOverlay.removeAttribute('hidden');
}

function closeEditModal() {
  editOverlay.setAttribute('hidden', '');
  editForm.reset();
}

editCancel?.addEventListener('click', closeEditModal);
editOverlay?.addEventListener('click', (e) => { if (e.target === editOverlay) closeEditModal(); });
editPdfInput?.addEventListener('change', () => { editPdfName.textContent = editPdfInput.files[0]?.name || 'Keep existing'; });
editAudioInput?.addEventListener('change', () => { editAudioName.textContent = editAudioInput.files[0]?.name || 'Keep existing'; });

editForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('editCourseId').value;
  const name = document.getElementById('editName').value.trim();
  const level = document.getElementById('editLevel').value;
  if (!name || !level) { editFormStatus.textContent = 'Name and level are required.'; editFormStatus.className = 'form-status error'; return; }

  editSubmit.disabled = true;
  editSubmit.textContent = 'Saving…';
  editFormStatus.textContent = '';

  const fd = new FormData(editForm);
  // Remove empty file inputs so they don't override existing files
  if (!editPdfInput.files.length) fd.delete('pdfFile');
  if (!editAudioInput.files.length) fd.delete('audioFile');

  try {
    const res = await api('PUT', `/api/admin/courses/${id}`, fd, true);
    const data = await res.json();
    if (res.ok && data.success) {
      showToast('Course updated successfully.', 'success');
      closeEditModal();
      loadCourses();
    } else {
      editFormStatus.textContent = data.message || 'Update failed.';
      editFormStatus.className = 'form-status error';
    }
  } catch (err) {
    if (err.message !== 'Unauthorized') { editFormStatus.textContent = 'Update failed. Check connection.'; editFormStatus.className = 'form-status error'; }
  } finally {
    editSubmit.disabled = false;
    editSubmit.textContent = 'Save changes';
  }
});

// ── Util ──────────────────────────────────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
