// =============================================
// GLOBAL NAIDU MATRIMONY — search.js
// Advanced Search & Filter Logic
// =============================================

let allProfiles = [];
let filteredProfiles = [];
let currentSort = 'recent';
let displayCount = 12;

document.addEventListener('DOMContentLoaded', async () => {
  await initializeApp();
  updateNav();
  allProfiles = await getAllProfiles();

  // Check for pre-filter from index page
  const prefil = sessionStorage.getItem('search_filter');
  if (prefil) {
    const f = JSON.parse(prefil);
    Object.keys(f).forEach(key => {
      const el = document.getElementById(`f-${key}`) || document.getElementById(`f-${key.toLowerCase()}`);
      if (el) el.value = f[key];
      // Handle special keys
      if (key === 'star') { const el2 = document.getElementById('f-star'); if(el2) el2.value = f[key]; }
      if (key === 'rasi') { const el2 = document.getElementById('f-rasi'); if(el2) el2.value = f[key]; }
      if (key === 'state') { const el2 = document.getElementById('f-state'); if(el2) el2.value = f[key]; }
    });
    sessionStorage.removeItem('search_filter');
  }

  await applyFilters();

  // Logout
  document.querySelectorAll('.nav-logout-link').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); logout(); });
  });
});

window.applyFilters = async function() {
  const gender    = document.getElementById('f-gender')?.value   || '';
  const ageFrom   = parseInt(document.getElementById('f-age-from')?.value) || 0;
  const ageTo     = parseInt(document.getElementById('f-age-to')?.value)   || 999;
  const subCaste  = document.getElementById('f-subcaste')?.value  || '';
  const star      = document.getElementById('f-star')?.value      || '';
  const rasi      = document.getElementById('f-rasi')?.value      || '';
  const education = document.getElementById('f-education')?.value || '';
  const state     = document.getElementById('f-state')?.value     || '';
  const marital   = document.getElementById('f-marital')?.value   || '';
  const income    = document.getElementById('f-income')?.value    || '';

  // Refresh allProfiles to ensure we have latest from DB
  allProfiles = await getAllProfiles();

  filteredProfiles = allProfiles.filter(p => {
    if (gender && p.gender !== gender) return false;
    if (ageFrom && p.age < ageFrom) return false;
    if (ageTo < 999 && p.age > ageTo) return false;
    if (subCaste && !p.subCaste?.includes(subCaste.split(' ')[0])) return false;
    if (star && p.star !== star) return false;
    if (rasi && p.rasi !== rasi) return false;
    if (education && !p.education?.includes(education.replace('B.Tech / B.E.','B.Tech').split('/')[0].trim())) return false;
    if (state && p.state !== state) return false;
    if (marital && p.maritalStatus !== marital) return false;
    if (income && p.annualIncome !== income) return false;
    return true;
  });

  applySort();
  displayCount = 12;
  renderResults();
};

window.applySortChange = function(val) { currentSort = val; applySort(); renderResults(); };

function applySort() {
  switch (currentSort) {
    case 'age-asc':  filteredProfiles.sort((a,b) => a.age - b.age); break;
    case 'age-desc': filteredProfiles.sort((a,b) => b.age - a.age); break;
    case 'premium':  filteredProfiles.sort((a,b) => (b.premium ? 1 : 0) - (a.premium ? 1 : 0)); break;
    default:         filteredProfiles.sort((a,b) => new Date(b.joinDate) - new Date(a.joinDate));
  }
}

function renderResults() {
  const grid = document.getElementById('search-results-grid');
  const noRes = document.getElementById('no-results');
  const loadMore = document.getElementById('load-more-section');
  const countEl = document.getElementById('result-count');

  countEl.textContent = filteredProfiles.length;

  if (!filteredProfiles.length) {
    grid.innerHTML = '';
    noRes.style.display = '';
    loadMore.style.display = 'none';
    return;
  }
  noRes.style.display = 'none';

  const visible = filteredProfiles.slice(0, displayCount);
  grid.innerHTML = visible.map(p => buildSearchCard(p)).join('');
  loadMore.style.display = filteredProfiles.length > displayCount ? '' : 'none';
}

window.loadMore = function() {
  displayCount += 12;
  renderResults();
};

function buildSearchCard(p) {
  const user = getCurrentUser();
  const gradient = p.gender === 'Female'
    ? 'linear-gradient(135deg,#c2185b,#880e4f)'
    : 'linear-gradient(135deg,#1565c0,#0d47a1)';
  return `<div class="profile-card" onclick="viewProfile('${p.id}')">
    <div class="profile-card-avatar" style="background:${gradient}">
      <div class="profile-card-avatar-initials">${getInitials(p.name)}</div>
      ${p.premium ? '<div class="profile-card-badge">⭐ Premium</div>' : ''}
      ${p.verified ? '<div class="profile-card-badge profile-card-verified" style="top:12px;left:12px;right:auto;">✔ Verified</div>' : ''}
    </div>
    <div class="profile-card-body">
      <div class="profile-card-id">${p.id}</div>
      <div class="profile-card-name">${p.name}</div>
      <div class="profile-card-details">
        <span>🎂 ${p.age} yrs | ${p.height}</span>
        <span>🎓 ${truncate(p.education,28)}</span>
        <span>💼 ${truncate(p.occupation,28)}</span>
        <span>📍 ${p.city}, ${p.state}</span>
        ${p.star ? `<span>⭐ ${p.star} | ♌ ${p.rasi||''}</span>` : ''}
      </div>
    </div>
    <div class="profile-card-actions">
      <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();viewProfile('${p.id}')">View Profile</button>
      <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();sendInterestSearch('${p.id}')">Send ❤</button>
    </div>
  </div>`;
}

window.viewProfile = function(id) {
  const user = getCurrentUser();
  if (!user) {
    document.getElementById('login-prompt-modal').classList.remove('hidden');
    return;
  }
  window.location.href = `profile.html?id=${id}`;
};

window.sendInterestSearch = async function(id) {
  const user = getCurrentUser();
  if (!user) { document.getElementById('login-prompt-modal').classList.remove('hidden'); return; }
  const interests = await getInterests();
  const existing = interests.find(i => i.from === user.id && i.to === id);
  if (existing) { showToast('Interest already sent!', 'info'); return; }
  await saveInterest({ from: user.id, to: id, date: new Date().toISOString(), status: 'Pending' });
  showToast('Interest sent! ❤', 'success');
};

window.clearFilters = async function() {
  ['f-gender','f-age-from','f-age-to','f-subcaste','f-star','f-rasi','f-education','f-state','f-marital','f-income'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('sort-select').value = 'recent';
  currentSort = 'recent';
  await applyFilters();
};
