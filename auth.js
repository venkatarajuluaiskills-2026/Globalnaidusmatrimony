// =============================================
// GLOBAL NAIDU MATRIMONY — auth.js
// Registration, Login, OTP Simulation
// =============================================

let currentOTP = null;
let otpTimer = null;

// =============================================
// OTP MANAGEMENT
// =============================================
function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function showOTPModal(mobile, onSuccess) {
  currentOTP = generateOTP();

  // Show OTP in a mock "SMS" popup
  const overlay = document.getElementById('otp-modal');
  if (!overlay) return;
  overlay.classList.remove('hidden');

  // Display simulated OTP
  const codeEl = document.getElementById('otp-code-display');
  const mobileEl = document.getElementById('otp-mobile-display');
  if (codeEl) codeEl.textContent = currentOTP;
  if (mobileEl) mobileEl.textContent = `+91 ${mobile}`;

  // Clear existing inputs
  document.querySelectorAll('.otp-inputs input').forEach(inp => inp.value = '');
  startOTPTimer(120, onSuccess);

  // Auto-focus first OTP input
  const firstInput = document.querySelector('.otp-inputs input');
  if (firstInput) firstInput.focus();
}

function hideOTPModal() {
  const overlay = document.getElementById('otp-modal');
  if (overlay) overlay.classList.add('hidden');
  clearInterval(otpTimer);
  document.querySelectorAll('.otp-inputs input').forEach(inp => inp.value = '');
  currentOTP = null;
}

function startOTPTimer(seconds, onSuccess) {
  clearInterval(otpTimer);
  let remaining = seconds;
  const timerEl = document.getElementById('otp-timer-val');

  otpTimer = setInterval(() => {
    remaining--;
    if (timerEl) timerEl.textContent = `${Math.floor(remaining/60).toString().padStart(2,'0')}:${(remaining%60).toString().padStart(2,'0')}`;
    if (remaining <= 0) {
      clearInterval(otpTimer);
      showToast('OTP expired. Please request a new one.', 'error');
      hideOTPModal();
    }
  }, 1000);
}

function setupOTPInputs() {
  const inputs = document.querySelectorAll('.otp-inputs input');
  inputs.forEach((inp, idx) => {
    inp.addEventListener('input', (e) => {
      const val = e.target.value.replace(/\D/g,'');
      e.target.value = val.slice(0,1);
      if (val && idx < inputs.length - 1) inputs[idx+1].focus();
      // Auto-verify when all filled
      const all = Array.from(inputs).map(i => i.value).join('');
      if (all.length === 6) {
        document.getElementById('verify-otp-btn')?.click();
      }
    });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !inp.value && idx > 0) inputs[idx-1].focus();
    });
    inp.addEventListener('paste', (e) => {
      const paste = e.clipboardData.getData('text').replace(/\D/g,'').slice(0,6);
      inputs.forEach((i, n) => { i.value = paste[n] || ''; });
      e.preventDefault();
      if (paste.length === 6) document.getElementById('verify-otp-btn')?.click();
    });
  });
}

function getEnteredOTP() {
  return Array.from(document.querySelectorAll('.otp-inputs input')).map(i => i.value).join('');
}

function verifyOTP(onSuccess) {
  const entered = getEnteredOTP();
  if (entered.length < 6) { showToast('Please enter all 6 digits.', 'error'); return; }
  if (entered === currentOTP) {
    clearInterval(otpTimer);
    hideOTPModal();
    showToast('Mobile number verified!', 'success');
    onSuccess();
  } else {
    showToast('Incorrect OTP. Please try again.', 'error');
    document.querySelectorAll('.otp-inputs input').forEach(i => i.value = '');
    document.querySelector('.otp-inputs input')?.focus();
  }
}

// =============================================
// REGISTRATION
// =============================================
let regData = {};
let currentStep = 1;
const TOTAL_STEPS = 4;

function goToStep(step) {
  document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.step-dot').forEach((d, i) => {
    d.classList.remove('active', 'completed');
    if (i + 1 < step) d.classList.add('completed');
    else if (i + 1 === step) d.classList.add('active');
  });
  document.querySelectorAll('.step-line').forEach((l, i) => {
    l.classList.toggle('completed', i + 1 < step);
  });
  const panel = document.getElementById(`step-${step}`);
  if (panel) panel.classList.add('active');
  currentStep = step;
}

function validateStep(step) {
  const required = document.querySelectorAll(`#step-${step} [required]`);
  let valid = true;
  required.forEach(field => {
    field.classList.remove('invalid');
    if (!field.value.trim()) {
      field.classList.add('invalid');
      valid = false;
    }
    if (field.type === 'tel') {
      const mobile = field.value.trim();
      if (!/^\d{10}$/.test(mobile)) {
        field.classList.add('invalid');
        valid = false;
      }
    }
    if (field.type === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        field.classList.add('invalid');
        valid = false;
      }
    }
  });
  if (!valid) showToast('Please fill all required fields correctly.', 'error');
  return valid;
}

function collectStepData(step) {
  const panel = document.getElementById(`step-${step}`);
  if (!panel) return;
  const fields = panel.querySelectorAll('input, select, textarea');
  fields.forEach(f => {
    if (f.name) regData[f.name] = f.value;
  });
}

async function nextStep() {
  if (!validateStep(currentStep)) return;
  collectStepData(currentStep);
  if (currentStep < TOTAL_STEPS) goToStep(currentStep + 1);
  else await submitRegistration();
}

function prevStep() {
  if (currentStep > 1) {
    collectStepData(currentStep);
    goToStep(currentStep - 1);
  }
}

async function submitRegistration() {
  collectStepData(currentStep);
  const mobile = regData.mobile;
  const email  = regData.email || '';
  const password = regData.password || '';

  if (!mobile) { showToast('Mobile number is required.', 'error'); return; }
  if (password.length < 6) { showToast('Password must be at least 6 characters.', 'error'); return; }

  // Check duplicate mobile or email
  const existing = await getAllProfiles();
  if (existing.find(p => p.mobile === mobile)) {
    showToast('This mobile number is already registered.', 'error');
    return;
  }
  if (email && existing.find(p => p.email === email)) {
    showToast('This email address is already registered.', 'error');
    return;
  }

  // Directly create profile
  const id = await generateProfileId();
  const profile = {
    id,
    gender: regData.gender || 'Male',
    name: regData.name || 'New Member',
    age: regData.dob ? formatAge(regData.dob) : parseInt(regData.age) || 25,
    dob: regData.dob || '',
    height: regData.height || '',
    complexion: regData.complexion || '',
    maritalStatus: regData.maritalStatus || 'Never Married',
    gotra: regData.gotra || '',
    star: regData.star || '',
    rasi: regData.rasi || '',
    religion: 'Hindu',
    caste: 'Naidu',
    subCaste: regData.subCaste || 'Kamma Naidu',
    education: regData.education || '',
    occupation: regData.occupation || '',
    annualIncome: regData.annualIncome || '',
    companyName: regData.companyName || '',
    city: regData.city || '',
    state: regData.state || '',
    country: regData.country || 'India',
    fatherName: regData.fatherName || '',
    fatherOccupation: regData.fatherOccupation || '',
    motherName: regData.motherName || '',
    motherOccupation: regData.motherOccupation || '',
    siblings: regData.siblings || '',
    familyType: regData.familyType || '',
    familyStatus: regData.familyStatus || '',
    about: regData.about || '',
    partnerAgeFrom: parseInt(regData.partnerAgeFrom) || 22,
    partnerAgeTo: parseInt(regData.partnerAgeTo) || 35,
    partnerHeight: regData.partnerHeight || 'Any',
    partnerEducation: regData.partnerEducation || 'Any',
    partnerOccupation: regData.partnerOccupation || 'Any',
    partnerLocation: regData.partnerLocation || 'Any',
    photo: null,
    profileFor: regData.profileFor || 'Self',
    mobile: regData.mobile,
    email: email,
    password: password,
    verified: false,
    premium: false,
    joinDate: new Date().toISOString().split('T')[0],
    active: true,
    isRegistered: true,
  };
  await saveProfile(profile);
  setCurrentUser(profile);
  showToast('Profile created successfully! 🎉', 'success');
  setTimeout(() => { window.location.href = 'dashboard.html'; }, 1200);
}

// =============================================
// LOGIN
// =============================================
async function doLogin(mobileOrId, password) {
  const profiles = await getAllProfiles();
  // Allow login by mobile, email, or profile ID
  const user = profiles.find(p =>
    (p.mobile === mobileOrId || p.email === mobileOrId || p.id === mobileOrId)
    && p.password === password
  );
  if (user) {
    setCurrentUser(user);
    showToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
  } else {
    showToast('Invalid credentials. Please try again.', 'error');
    const errEl = document.getElementById('login-error');
    if (errEl) { errEl.textContent = 'Invalid Mobile Number / Email / Profile ID or Password.'; errEl.style.display = 'block'; }
  }
}

// =============================================
// HOME PAGE QUICK REGISTER
// =============================================
function setupHomeForm() {
  const form = document.getElementById('home-register-form');
  if (!form) return;
  const tabs = document.querySelectorAll('.form-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(tab.dataset.tab);
      document.querySelectorAll('.home-tab-panel').forEach(p => p.classList.remove('active'));
      if (panel) panel.classList.add('active');
    });
  });

  // Profile-for buttons
  document.querySelectorAll('.profile-for-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.profile-for-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const gender = document.querySelector('.form-tab.active')?.dataset.gender || 'Male';
    const profileFor = document.querySelector('.profile-for-btn.selected')?.textContent || 'Myself';
    const name = form.querySelector('[name="name"]')?.value?.trim();
    const mobile = form.querySelector('[name="mobile"]')?.value?.trim();
    const dob = form.querySelector('[name="dob"]')?.value;

    if (!name || !mobile || !dob) { showToast('Please fill all fields.', 'error'); return; }
    if (!/^\d{10}$/.test(mobile)) { showToast('Enter a valid 10-digit mobile number.', 'error'); return; }

    // Redirect to full registration with pre-filled data
    sessionStorage.setItem('reg_prefill', JSON.stringify({ name, mobile, dob, gender, profileFor }));
    window.location.href = 'register.html';
  });
}

// On DOM ready — setup page-specific modules
document.addEventListener('DOMContentLoaded', () => {
  setupOTPInputs();
  setupHomeForm();

  // Logout buttons
  document.querySelectorAll('.nav-logout-link, .btn-logout').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  });

  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = loginForm.querySelector('[name="mobileOrId"]')?.value?.trim();
      const pass = loginForm.querySelector('[name="password"]')?.value?.trim();
      if (!id || !pass) { showToast('Please enter your credentials.', 'error'); return; }
      await doLogin(id, pass);
    });
  }

  // OTP Verify button
  const verifyBtn = document.getElementById('verify-otp-btn');
  if (verifyBtn) {
    verifyBtn._successCb = null;
    verifyBtn.addEventListener('click', () => {
      const cb = window._otpSuccessCallback;
      verifyOTP(cb || (() => {}));
    });
  }

  // Resend OTP
  document.getElementById('resend-otp-btn')?.addEventListener('click', () => {
    const mobile = document.getElementById('otp-mobile-display')?.textContent.replace('+91 ','') || '';
    if (mobile) { showOTPModal(mobile, window._otpSuccessCallback || (() => {})); }
  });

  // Registration form steps
  if (document.getElementById('step-1')) {
    // Pre-fill from sessionStorage
    const prefill = sessionStorage.getItem('reg_prefill');
    if (prefill) {
      const data = JSON.parse(prefill);
      const setField = (name, val) => {
        const el = document.querySelector(`[name="${name}"]`);
        if (el) el.value = val;
      };
      setField('name', data.name);
      setField('mobile', data.mobile);
      setField('dob', data.dob);
      if (data.gender) {
        const genderEl = document.querySelector(`[name="gender"]`);
        if (genderEl) genderEl.value = data.gender;
      }
      sessionStorage.removeItem('reg_prefill');
    }
    goToStep(1);
  }
});
