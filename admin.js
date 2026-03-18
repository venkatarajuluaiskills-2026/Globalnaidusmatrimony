// =============================================
// GLOBAL NAIDU MATRIMONY — admin.js
// Admin Panel Logic
// =============================================

let adminLoggedIn = false;

window.adminLogin = function() {
  const user = document.getElementById('admin-user-input').value.trim();
  const pass = document.getElementById('admin-pass-input').value.trim();
  if (user === APP.adminUser && pass === APP.adminPass) {
    adminLoggedIn = true;
    localStorage.setItem('gnm_admin', 'true');
    document.getElementById('admin-login-screen').style.display = 'none';
    document.getElementById('admin-panel').style.display = '';
    initAdminPanel();
  } else {
    showToast('Invalid admin credentials.', 'error');
  }
};

window.adminLogout = function() {
  localStorage.removeItem('gnm_admin');
  document.getElementById('admin-panel').style.display = 'none';
  document.getElementById('admin-login-screen').style.display = 'flex';
};

async function initAdminPanel() {
  await renderAdminDashboard();
  await renderUsersTable();
  await renderStoriesTable();
  await renderInterestsTable();
}

// =============================================
// SECTION NAVIGATION
// =============================================
window.adminShowSection = function(sec) {
  ['dashboard','users','stories','interests','broadcast'].forEach(s => {
    document.getElementById(`asec-${s}`).style.display = s === sec ? '' : 'none';
    const nav = document.getElementById(`anav-${s}`);
    if (nav) nav.className = `admin-nav-item${s === sec ? ' active' : ''}`;
  });
};

// =============================================
// DASHBOARD
// =============================================
async function renderAdminDashboard() {
  const profiles = await getAllProfiles();
  const stories  = await getSuccessStories();
  const interests = await getInterests();
  const brides  = profiles.filter(p => p.gender === 'Female').length;
  const grooms  = profiles.filter(p => p.gender === 'Male').length;
  const premium = profiles.filter(p => p.premium).length;

  document.getElementById('admin-stat-cards').innerHTML = `
    <div class="admin-stat-card"><div class="admin-stat-label">Total Profiles</div><div class="admin-stat-number">${profiles.length}</div></div>
    <div class="admin-stat-card"><div class="admin-stat-label">Brides</div><div class="admin-stat-number" style="color:#c2185b;">${brides}</div></div>
    <div class="admin-stat-card"><div class="admin-stat-label">Grooms</div><div class="admin-stat-number" style="color:#1565c0;">${grooms}</div></div>
    <div class="admin-stat-card"><div class="admin-stat-label">Premium Members</div><div class="admin-stat-number" style="color:var(--gold);">${premium}</div></div>
  `;

  // Recent registrations
  const recent = [...profiles].sort((a,b) => new Date(b.joinDate) - new Date(a.joinDate)).slice(0,5);
  document.getElementById('recent-reg-list').innerHTML = recent.map(p => `
    <div style="display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="width:36px;height:36px;border-radius:50%;background:${p.gender==='Female'?'linear-gradient(135deg,#c2185b,#880e4f)':'linear-gradient(135deg,#1565c0,#0d47a1)'};display:flex;align-items:center;justify-content:center;font-size:0.85rem;font-weight:700;color:white;flex-shrink:0;">${getInitials(p.name)}</div>
      <div style="flex:1;">
        <div style="font-size:0.88rem;font-weight:600;color:var(--maroon);">${p.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${p.id} · ${p.joinDate}</div>
      </div>
      ${p.verified ? '<span class="badge-verified">✔</span>' : ''}
    </div>`).join('');

  // Quick stats
  document.getElementById('quick-stats-list').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
        <span style="font-size:0.88rem;color:var(--text-medium);">Total Success Stories</span>
        <strong style="color:var(--maroon);">${stories.length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
        <span style="font-size:0.88rem;color:var(--text-medium);">Total Interests Sent</span>
        <strong style="color:var(--maroon);">${interests.length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);">
        <span style="font-size:0.88rem;color:var(--text-medium);">Accepted Interests</span>
        <strong style="color:#2e7d32;">${interests.filter(i=>i.status==='Accepted').length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;padding:10px 0;">
        <span style="font-size:0.88rem;color:var(--text-medium);">Verified Profiles</span>
        <strong style="color:var(--maroon);">${profiles.filter(p=>p.verified).length}</strong>
      </div>
    </div>
  `;
}

// =============================================
// USERS TABLE
// =============================================
let allUsersCache = [];
async function renderUsersTable(filter = '') {
  allUsersCache = await getAllProfiles();
  const genderFilter = document.getElementById('user-filter-gender')?.value || '';
  let profiles = allUsersCache;
  if (filter) profiles = profiles.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()) || p.id.toLowerCase().includes(filter.toLowerCase()));
  if (genderFilter) profiles = profiles.filter(p => p.gender === genderFilter);

  const tbody = document.getElementById('users-tbody');
  if (!tbody) return;
  tbody.innerHTML = profiles.map(p => `
    <tr>
      <td><strong>${p.id}</strong></td>
      <td>${p.name}</td>
      <td>${p.age} yrs / ${p.gender}</td>
      <td>${truncate(p.education,20)}</td>
      <td>${p.city}, ${p.state}</td>
      <td>
        ${p.verified ? '<span class="badge-verified">Verified</span>' : '<span class="badge-pending">Pending</span>'}
        ${p.premium ? ' <span class="badge-premium">Premium</span>' : ''}
      </td>
      <td style="display:flex;gap:6px;flex-wrap:nowrap;">
        <button class="btn btn-sm btn-secondary" onclick="window.open('profile.html?id=${p.id}','_blank')">View</button>
        <button class="btn btn-sm ${p.verified?'btn-secondary':'btn-primary'}" onclick="toggleVerify('${p.id}')">${p.verified?'Unverify':'Verify'}</button>
        <button class="btn btn-sm btn-danger" onclick="deleteUser('${p.id}')">Delete</button>
      </td>
    </tr>`).join('');
}

window.filterAdminUsers = async function() {
  const q = document.getElementById('user-search-input')?.value || '';
  await renderUsersTable(q);
};

window.toggleVerify = async function(id) {
  const p = await getProfileById(id);
  if (!p) return;
  p.verified = !p.verified;
  await saveProfile(p);
  showToast(`Profile ${p.verified ? 'verified' : 'unverified'}.`, 'success');
  await renderUsersTable(document.getElementById('user-search-input')?.value || '');
  await renderAdminDashboard();
};

window.deleteUser = async function(id) {
  if (!confirm(`Are you sure you want to delete profile ${id}? This cannot be undone.`)) return;
  await deleteProfile(id);
  showToast('Profile deleted.', 'info');
  await renderUsersTable();
  await renderAdminDashboard();
};

// =============================================
// STORIES TABLE
// =============================================
async function renderStoriesTable() {
  const tbody = document.getElementById('stories-tbody');
  if (!tbody) return;
  const stories = await getSuccessStories();
  tbody.innerHTML = stories.map(s => `
    <tr>
      <td>${s.id}</td>
      <td><strong>${s.brideName}</strong></td>
      <td>${s.marriedDate}</td>
      <td>${s.city}</td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="deleteStory('${s.id}')">Delete</button>
      </td>
    </tr>`).join('');
}

window.addStory = async function() {
  const names = document.getElementById('as-names').value.trim();
  const date  = document.getElementById('as-date').value.trim();
  const city  = document.getElementById('as-city').value.trim();
  const text  = document.getElementById('as-text').value.trim();
  if (!names || !text) { showToast('Names and testimonial are required.', 'error'); return; }
  const id = await generateStoryId();
  await saveSuccessStory({ id, brideName: names, marriedDate: date||'Recently', city: city||'India', testimonial: text });
  document.getElementById('add-story-modal').classList.add('hidden');
  document.getElementById('as-names').value = '';
  document.getElementById('as-date').value = '';
  document.getElementById('as-city').value = '';
  document.getElementById('as-text').value = '';
  showToast('Success story added!', 'success');
  await renderStoriesTable();
  await renderAdminDashboard();
};

window.deleteStory = async function(id) {
  if (!confirm('Delete this success story?')) return;
  await deleteSuccessStory(id);
  showToast('Story deleted.', 'info');
  await renderStoriesTable();
  await renderAdminDashboard();
};

// =============================================
// INTERESTS TABLE
// =============================================
async function renderInterestsTable() {
  const tbody = document.getElementById('interests-tbody');
  if (!tbody) return;
  const interests = await getInterests();
  if (!interests.length) { tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:24px;">No interests sent yet.</td></tr>'; return; }
  const rows = await Promise.all(interests.map(async i => {
    const fromP = await getProfileById(i.from);
    const toP   = await getProfileById(i.to);
    return `<tr>
      <td>${fromP ? fromP.name : i.from}</td>
      <td>${toP ? toP.name : i.to}</td>
      <td>${new Date(i.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</td>
      <td>${i.status === 'Accepted' ? '<span class="badge-verified">Accepted</span>' : '<span class="badge-pending">Pending</span>'}</td>
    </tr>`;
  }));
  tbody.innerHTML = rows.join('');
}

// =============================================
// BROADCAST
// =============================================
window.sendBroadcast = async function() {
  const title    = document.getElementById('bc-title').value.trim();
  const body     = document.getElementById('bc-body').value.trim();
  const audience = document.getElementById('bc-audience').value;
  if (!title || !body) { showToast('Please fill in title and message.', 'error'); return; }
  const profiles = await getAllProfiles();
  let count = profiles.length;
  if (audience === 'Female') count = profiles.filter(p => p.gender === 'Female').length;
  if (audience === 'Male')   count = profiles.filter(p => p.gender === 'Male').length;
  if (audience === 'premium') count = profiles.filter(p => p.premium).length;
  showToast(`✔ Broadcast sent to ${count} members: "${title}"`, 'success');
  document.getElementById('bc-title').value = '';
  document.getElementById('bc-body').value = '';
};

// =============================================
// AUTO-LOGIN CHECK
// =============================================
document.addEventListener('DOMContentLoaded', async () => {
  await initializeApp();
  if (localStorage.getItem('gnm_admin') === 'true') {
    document.getElementById('admin-login-screen').style.display = 'none';
    document.getElementById('admin-panel').style.display = '';
    await initAdminPanel();
  }
});
