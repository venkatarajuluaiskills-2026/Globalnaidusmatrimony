// =============================================
// GLOBAL NAIDU MATRIMONY — dashboard.js
// Dashboard: Matches, Interests, Shortlists
// =============================================

let currentUser = null;
let shortlisted = [];

document.addEventListener('DOMContentLoaded', async () => {
  currentUser = requireLogin();
  if (!currentUser) return;

  await initializeApp();

  // Load shortlist from localStorage
  shortlisted = JSON.parse(localStorage.getItem(`gnm_shortlist_${currentUser.id}`) || '[]');

  // Update sidebar
  const avatar = document.getElementById('sidebar-avatar');
  if (avatar) {
    avatar.style.background = currentUser.gender === 'Female'
      ? 'linear-gradient(135deg,#c2185b,#880e4f)'
      : 'linear-gradient(135deg,#1565c0,#0d47a1)';
    avatar.textContent = getInitials(currentUser.name);
  }
  document.getElementById('sidebar-name').textContent = currentUser.name;
  document.getElementById('sidebar-id').textContent = currentUser.id;
  document.getElementById('nav-avatar').textContent = getInitials(currentUser.name);
  document.getElementById('nav-uname').textContent = currentUser.name.split(' ')[0];

  // Profile completion
  const fields = ['name','dob','height','education','occupation','city','about','gotra','star','rasi'];
  const filled = fields.filter(f => currentUser[f]).length;
  const pct = Math.round((filled / fields.length) * 100);
  document.getElementById('completion-pct').textContent = pct;
  document.getElementById('completion-bar').style.width = pct + '%';

  // Set profile link
  document.getElementById('my-profile-link').href = `profile.html?id=${currentUser.id}`;

  // Set interest badge counts
  const allInterests = await getInterests();
  const sentCount = allInterests.filter(i => i.from === currentUser.id).length;
  const receivedCount = allInterests.filter(i => i.to === currentUser.id).length;
  document.getElementById('badge-sent').textContent = sentCount;
  document.getElementById('badge-received').textContent = receivedCount;

  // Load default tab
  await loadMatches();
  await loadSent();
  await loadReceived();
  await loadShortlisted();

  // Logout
  document.querySelectorAll('.nav-logout-link,.btn-logout').forEach(btn => {
    btn.addEventListener('click', e => { e.preventDefault(); logout(); });
  });
});

// =============================================
// TAB SWITCHING
// =============================================
window.showTab = function(tab) {
  ['matches','sent','received','shortlisted'].forEach(t => {
    document.getElementById(`tab-${t}`).style.display = t === tab ? '' : 'none';
    const btn = document.getElementById(`tab-btn-${t}`);
    if (btn) btn.className = t === tab ? 'dashboard-tab active' : 'dashboard-tab';
    const navItem = document.querySelector(`.sidebar-nav-item[onclick="showTab('${t}')"]`);
    if (navItem) navItem.className = `sidebar-nav-item${t === tab ? ' active' : ''}`;
  });
};

// =============================================
// MATCHES
// =============================================
async function loadMatches() {
  const el = document.getElementById('matches-list');
  const all = await getAllProfiles();
  // Match opposite gender, exclude self
  const opposite = currentUser.gender === 'Male' ? 'Female' : 'Male';
  let matches = all.filter(p => p.gender === opposite && p.id !== currentUser.id);

  // Update badge
  document.getElementById('badge-matches').textContent = matches.length;

  if (!matches.length) {
    el.innerHTML = '<div class="empty-state"><div class="empty-state-icon">💔</div><h3>No Matches Found</h3><p>Try adjusting your preferences.</p></div>';
    return;
  }
  el.innerHTML = matches.map(p => buildMatchCard(p)).join('');
}

function buildMatchCard(p) {
  const isShortlisted = shortlisted.includes(p.id);
  return `<div class="match-card" id="card-${p.id}">
    <div class="match-avatar" style="background:${p.gender==='Female'?'linear-gradient(135deg,#c2185b,#880e4f)':'linear-gradient(135deg,#1565c0,#0d47a1)'}">${getInitials(p.name)}</div>
    <div class="match-info">
      <div class="match-info-header">
        <div>
          <div class="match-name">${p.name}</div>
          <div class="match-id">${p.id} ${p.premium ? '⭐ Premium' : ''}</div>
        </div>
        <div class="match-tags">
          ${p.verified ? '<span class="badge-verified">✔ Verified</span>' : ''}
          ${p.premium ? '<span class="badge-premium">Premium</span>' : ''}
        </div>
      </div>
      <div class="match-tags">
        <span class="tag">🎂 ${p.age} yrs</span>
        <span class="tag">📏 ${p.height}</span>
        <span class="tag">🎓 ${truncate(p.education,22)}</span>
        <span class="tag">💼 ${truncate(p.occupation,22)}</span>
        <span class="tag">📍 ${p.city}, ${p.state}</span>
        ${p.star ? `<span class="tag tag-gold">⭐ ${p.star}</span>` : ''}
        ${p.rasi ? `<span class="tag tag-gold">♌ ${p.rasi}</span>` : ''}
      </div>
      <div class="match-about">${truncate(p.about, 180)}</div>
    </div>
    <div class="match-actions">
      <button class="btn btn-primary btn-sm" onclick="window.location.href='profile.html?id=${p.id}'">View Profile</button>
      <button class="btn btn-saffron btn-sm" onclick="sendInterest('${p.id}')">Send Interest ❤</button>
      <button class="btn btn-sm ${isShortlisted?'btn-gold':'btn-secondary'}" id="sl-${p.id}" onclick="toggleShortlist('${p.id}')">${isShortlisted?'★ Shortlisted':'☆ Shortlist'}</button>
    </div>
  </div>`;
}

// =============================================
// SENT INTERESTS
// =============================================
async function loadSent() {
  const el = document.getElementById('sent-list');
  const interests = await getInterests();
  const all = interests.filter(i => i.from === currentUser.id);
  if (!all.length) {
    el.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📤</div><h3>No Interests Sent Yet</h3><p>Browse profiles and send interest to connect.</p><a href="search.html" class="btn btn-primary" style="margin-top:16px;">Browse Profiles →</a></div>';
    return;
  }
  const cards = await Promise.all(all.map(async interest => {
    const p = await getProfileById(interest.to);
    if (!p) return '';
    return `<div class="match-card">
      <div class="match-avatar" style="background:${p.gender==='Female'?'linear-gradient(135deg,#c2185b,#880e4f)':'linear-gradient(135deg,#1565c0,#0d47a1)'}">${getInitials(p.name)}</div>
      <div class="match-info">
        <div class="match-info-header">
          <div><div class="match-name">${p.name}</div><div class="match-id">${p.id}</div></div>
          <span style="background:#fff3e0;color:#e65100;border:1px solid #ffcc80;border-radius:20px;padding:3px 10px;font-size:0.72rem;font-weight:700;">${interest.status || 'Pending'}</span>
        </div>
        <div class="match-tags">
          <span class="tag">🎂 ${p.age} yrs</span>
          <span class="tag">📍 ${p.city}, ${p.state}</span>
          <span class="tag">💼 ${truncate(p.occupation,22)}</span>
        </div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:8px;">Sent on ${new Date(interest.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div>
      </div>
      <div class="match-actions">
        <button class="btn btn-secondary btn-sm" onclick="window.location.href='profile.html?id=${p.id}'">View Profile</button>
      </div>
    </div>`;
  }));
  el.innerHTML = cards.join('');
}

// =============================================
// RECEIVED INTERESTS
// =============================================
async function loadReceived() {
  const el = document.getElementById('received-list');
  const interests = await getInterests();
  const all = interests.filter(i => i.to === currentUser.id);
  if (!all.length) {
    el.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📥</div><h3>No Interests Received Yet</h3><p>Complete your profile to attract more matches.</p></div>';
    return;
  }
  const cards = await Promise.all(all.map(async interest => {
    const p = await getProfileById(interest.from);
    if (!p) return '';
    return `<div class="match-card">
      <div class="match-avatar" style="background:${p.gender==='Female'?'linear-gradient(135deg,#c2185b,#880e4f)':'linear-gradient(135deg,#1565c0,#0d47a1)'}">${getInitials(p.name)}</div>
      <div class="match-info">
        <div class="match-info-header">
          <div><div class="match-name">${p.name}</div><div class="match-id">${p.id}</div></div>
          <span style="background:#e8f5e9;color:#2e7d32;border:1px solid #a5d6a7;border-radius:20px;padding:3px 10px;font-size:0.72rem;font-weight:700;">New Request</span>
        </div>
        <div class="match-tags">
          <span class="tag">🎂 ${p.age} yrs</span>
          <span class="tag">📍 ${p.city}, ${p.state}</span>
          <span class="tag">💼 ${truncate(p.occupation,22)}</span>
        </div>
      </div>
      <div class="match-actions">
        <button class="btn btn-primary btn-sm" onclick="acceptInterest('${interest.from}')">Accept ✔</button>
        <button class="btn btn-secondary btn-sm" onclick="window.location.href='profile.html?id=${p.id}'">View Profile</button>
      </div>
    </div>`;
  }));
  el.innerHTML = cards.join('');
}

// =============================================
// SHORTLISTED
// =============================================
async function loadShortlisted() {
  const el = document.getElementById('shortlisted-list');
  if (!shortlisted.length) {
    el.innerHTML = '<div class="empty-state"><div class="empty-state-icon">★</div><h3>No Shortlisted Profiles</h3><p>Click ☆ Shortlist on any profile to save them here.</p></div>';
    return;
  }
  const cards = await Promise.all(shortlisted.map(async id => {
    const p = await getProfileById(id);
    if (!p) return '';
    return buildMatchCard(p);
  }));
  el.innerHTML = cards.join('');
}

// =============================================
// ACTIONS
// =============================================
window.sendInterest = async function(toId) {
  const interests = await getInterests();
  const existing = interests.find(i => i.from === currentUser.id && i.to === toId);
  if (existing) { showToast('Interest already sent to this profile!', 'info'); return; }
  await saveInterest({ from: currentUser.id, to: toId, date: new Date().toISOString(), status: 'Pending' });
  const all = await getInterests();
  document.getElementById('badge-sent').textContent = all.filter(i => i.from === currentUser.id).length;
  showToast('Interest sent successfully! ❤', 'success');
  await loadSent();
};

window.toggleShortlist = async function(id) {
  const idx = shortlisted.indexOf(id);
  if (idx > -1) {
    shortlisted.splice(idx, 1);
    showToast('Removed from shortlist.', 'info');
  } else {
    shortlisted.push(id);
    showToast('Profile shortlisted! ★', 'success');
  }
  localStorage.setItem(`gnm_shortlist_${currentUser.id}`, JSON.stringify(shortlisted));
  const btn = document.getElementById(`sl-${id}`);
  if (btn) {
    const isNowShortlisted = shortlisted.includes(id);
    btn.className = `btn btn-sm ${isNowShortlisted ? 'btn-gold' : 'btn-secondary'}`;
    btn.textContent = isNowShortlisted ? '★ Shortlisted' : '☆ Shortlist';
  }
  await loadShortlisted();
};

window.acceptInterest = async function(fromId) {
  const interests = await getInterests();
  const interest = interests.find(i => i.from === fromId && i.to === currentUser.id);
  if (interest) {
    interest.status = 'Accepted';
    // Interest update needs to be saved back to Firestore
    await saveInterest(interest); 
    showToast('Interest accepted! The profile can now see your contact.', 'success');
    await loadReceived();
  }
};

window.showUpgradeModal = function() {
  document.getElementById('upgrade-modal').classList.remove('hidden');
};

window.activatePremium = async function() {
  currentUser.premium = true;
  await saveProfile(currentUser);
  setCurrentUser(currentUser);
  document.getElementById('upgrade-modal').classList.add('hidden');
  showToast('You are now a Premium member! ⭐', 'success');
};
