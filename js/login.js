/* ============================================
   EDUCORE — LOGIN LOGIC
   ============================================ */

const USERS = {
  admin: { password: 'admin123', role: 'Administrator' },
  staff: { password: 'staff123', role: 'Staff Member' }
};

let currentRole = 'admin';

// Redirect if already logged in
if (Store.isLoggedIn()) {
  window.location.href = 'dashboard.html';
}

// ---- Counter Animation on left panel ----
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target || '0');
    const suffix = el.dataset.target === '98' ? '%' : '+';
    setTimeout(() => {
      animateStatNum(el, target, suffix);
    }, 600);
  });
});

function animateStatNum(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.round(target * ease) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ---- Role Switcher ----
function setRole(role, btn) {
  currentRole = role;
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const slider = document.querySelector('.role-slider');
  slider.classList.toggle('right', role === 'staff');

  // Update placeholder hints
  document.getElementById('username').placeholder = role === 'admin' ? 'admin' : 'staff';
  hideError();
}

// ---- Password Toggle ----
function togglePass() {
  const input = document.getElementById('password');
  const icon = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    input.type = 'password';
    icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

// ---- Error helpers ----
function showError(msg) {
  const el = document.getElementById('errorMsg');
  document.getElementById('errorText').textContent = msg;
  el.classList.add('show');
}
function hideError() {
  document.getElementById('errorMsg').classList.remove('show');
}

// ---- Handle Login ----
function handleLogin() {
  const username = document.getElementById('username').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  hideError();

  if (!username || !password) {
    showError('Please enter both username and password.');
    shakeCard();
    return;
  }

  const btnText = document.getElementById('btnText');
  const btnLoader = document.getElementById('btnLoader');
  const loginBtn = document.getElementById('loginBtn');

  // Show loader
  btnText.classList.add('hidden');
  btnLoader.classList.remove('hidden');
  loginBtn.disabled = true;

  setTimeout(() => {
    const user = USERS[username];
    if (user && user.password === password) {
      Store.setUser({ username, role: user.role });

      // Success animation
      loginBtn.style.background = 'linear-gradient(135deg, #22c55e, #14b8a6)';
      btnLoader.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 600);
    } else {
      btnText.classList.remove('hidden');
      btnLoader.classList.add('hidden');
      loginBtn.disabled = false;
      showError('Invalid username or password. Try admin/admin123.');
      shakeCard();
    }
  }, 900);
}

function shakeCard() {
  const card = document.getElementById('loginCard');
  card.style.animation = 'none';
  setTimeout(() => {
    card.style.animation = 'shake 0.4s ease';
  }, 10);
}

// Enter key support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleLogin();
});

// Input focus animations
document.querySelectorAll('.glass-input').forEach(input => {
  input.addEventListener('focus', () => hideError());
});

// ---- Demo autofill helpers ----
function fillDemo(role) {
  const usernameEl = document.getElementById('username');
  const passwordEl = document.getElementById('password');
  if (!usernameEl || !passwordEl) return;
  usernameEl.value = role === 'admin' ? 'admin' : 'staff';
  passwordEl.value = role === 'admin' ? 'admin123' : 'staff123';
  hideError();
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('.demo-fill');
  if (!el) return;
  const role = el.getAttribute('data-role') || 'admin';
  fillDemo(role);
});