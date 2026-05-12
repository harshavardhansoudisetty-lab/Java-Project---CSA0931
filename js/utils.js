/* ============================================
   EDUCORE — UTILITY FUNCTIONS
   Shared across all pages
   ============================================ */

const Store = (() => {
  const STORAGE_KEY = 'EduCore.app.data';
  const USER_KEY = 'EduCore.app.user';

  const defaultData = {
    students: [
      { id: 'STU101', name: 'Aarav Mehta', dept: 'Computer Science', year: '2nd Year', phone: '9876543210', email: 'aarav.mehta@example.com', address: 'Sector 12, Mumbai' },
      { id: 'STU102', name: 'Isha Patel', dept: 'Electronics', year: '3rd Year', phone: '9123456780', email: 'isha.patel@example.com', address: 'Sector 22, Ahmedabad' },
      { id: 'STU103', name: 'Rahul Sharma', dept: 'Mechanical', year: '1st Year', phone: '9988776655', email: 'rahul.sharma@example.com', address: 'Sector 18, Jaipur' },
      { id: 'STU104', name: 'Neha Singh', dept: 'Civil', year: '4th Year', phone: '9012345678', email: 'neha.singh@example.com', address: 'Sector 7, Lucknow' },
      { id: 'STU105', name: 'Priya Rao', dept: 'Information Technology', year: '2nd Year', phone: '9898989898', email: 'priya.rao@example.com', address: 'Sector 5, Bangalore' }
    ],
    books: [
      { id: 'BK101', title: 'Introduction to Algorithms', author: 'Cormen', category: 'Computer Science', copies: 5, available: 5 },
      { id: 'BK102', title: 'Digital Electronics', author: 'M. Morris Mano', category: 'Electronics', copies: 4, available: 4 },
      { id: 'BK103', title: 'Mechanics for Engineers', author: 'Beer & Johnston', category: 'Mechanical', copies: 3, available: 3 },
      { id: 'BK104', title: 'Concrete Technology', author: 'A.M. Neville', category: 'Civil', copies: 5, available: 5 },
      { id: 'BK105', title: 'Database Systems', author: 'Ramez Elmasri', category: 'Information Technology', copies: 4, available: 4 }
    ],
    issues: [],
    attendance: [],
    activity: [
      { id: 'ACT1', text: 'Welcome to EduCore dashboard!', type: 'blue', time: '09:00 AM', date: new Date().toISOString().split('T')[0] }
    ]
  };

  let data = null;

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultData));
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(defaultData));
    }
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getData() {
    if (!data) data = loadData();
    return data;
  }

  function addActivity(text, type = 'blue') {
    const store = getData();
    store.activity.unshift({
      id: `ACT${Date.now()}`,
      text,
      type,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      date: new Date().toISOString().split('T')[0]
    });
    if (store.activity.length > 50) store.activity.length = 50;
    saveData();
  }

  return {
    isLoggedIn() {
      return !!localStorage.getItem(USER_KEY);
    },
    setUser(user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      addActivity(`${user.username} signed in`, 'green');
    },
    getUser() {
      try {
        return JSON.parse(localStorage.getItem(USER_KEY));
      } catch {
        return null;
      }
    },
    logout() {
      localStorage.removeItem(USER_KEY);
      addActivity('User signed out', 'orange');
    },
    getStudents() {
      return getData().students;
    },
    getStudentById(id) {
      return getData().students.find(s => s.id === id) || null;
    },
    studentIdExists(id) {
      return !!this.getStudentById(id);
    },
    addStudent(student) {
      getData().students.push(student);
      saveData();
      addActivity(`Student ${student.name} added`, 'blue');
    },
    updateStudent(id, studentData) {
      const store = getData();
      const idx = store.students.findIndex(s => s.id === id);
      if (idx === -1) return;
      store.students[idx] = { ...store.students[idx], ...studentData };
      saveData();
      addActivity(`Student ${studentData.name} updated`, 'green');
    },
    deleteStudent(id) {
      const store = getData();
      store.students = store.students.filter(s => s.id !== id);
      saveData();
      addActivity(`Student ${id} removed`, 'red');
    },
    getBooks() {
      return getData().books;
    },
    getBookById(id) {
      return getData().books.find(b => b.id === id) || null;
    },
    bookIdExists(id) {
      return !!this.getBookById(id);
    },
    addBook(book) {
      getData().books.push(book);
      saveData();
      addActivity(`Book ${book.title} added`, 'blue');
    },
    updateBook(id, bookData) {
      const store = getData();
      const idx = store.books.findIndex(b => b.id === id);
      if (idx === -1) return;
      store.books[idx] = { ...store.books[idx], ...bookData };
      saveData();
      addActivity(`Book ${bookData.title} updated`, 'green');
    },
    deleteBook(id) {
      const store = getData();
      store.books = store.books.filter(b => b.id !== id);
      saveData();
      addActivity(`Book ${id} removed`, 'red');
    },
    getIssues() {
      return getData().issues;
    },
    getActiveIssues() {
      return this.getIssues().filter(issue => !issue.returned);
    },
    getOverdueIssues() {
      const today = new Date().toISOString().split('T')[0];
      return this.getActiveIssues().filter(issue => issue.dueDate < today);
    },
    issueBook(issue) {
      const store = getData();
      store.issues.push({ ...issue, returned: false });
      const book = this.getBookById(issue.bookId);
      if (book) {
        book.available = Math.max(0, (book.available ?? book.copies) - 1);
      }
      saveData();
      addActivity(`Book ${issue.bookTitle} issued to ${issue.studentName}`, 'teal');
    },
    returnBook(issueId) {
      const store = getData();
      const issue = store.issues.find(i => i.id === issueId);
      if (!issue || issue.returned) return;
      issue.returned = true;
      const book = this.getBookById(issue.bookId);
      if (book) {
        book.available = (book.available ?? book.copies) + 1;
      }
      saveData();
      addActivity(`Book ${issue.bookTitle} returned`, 'green');
    },
    getAttendance() {
      return getData().attendance;
    },
    getAttendanceForDate(date) {
      return getData().attendance.filter(record => record.date === date);
    },
    saveFullDayAttendance(date, rows) {
      const store = getData();
      store.attendance = store.attendance.filter(record => record.date !== date).concat(rows.map(row => ({ ...row, date })));
      saveData();
      addActivity(`Attendance saved for ${date}`, 'teal');
    },
    getStudentAttendance(studentId) {
      return this.getAttendance().filter(record => record.studentId === studentId);
    },
    getStudentAttendancePercent(studentId) {
      const records = this.getStudentAttendance(studentId);
      if (!records.length) return 0;
      const present = records.filter(record => record.status === 'P' || record.status === 'L').length;
      return Math.round((present / records.length) * 100);
    },
    calculateFine(issue) {
      const today = new Date().toISOString().split('T')[0];
      const due = issue.dueDate;
      if (issue.returned || due >= today) return 0;
      const dueDate = new Date(due);
      const currentDate = new Date(today);
      const diff = Math.max(0, Math.floor((currentDate - dueDate) / (1000 * 60 * 60 * 24)));
      return diff * 20;
    },
    getActivity() {
      return getData().activity;
    }
  };
})();

const PAGE_TRANSITION_MS = 180;

function isInternalPageLink(anchor) {
  if (!(anchor instanceof HTMLAnchorElement)) return false;
  if (anchor.target && anchor.target !== '_self') return false;
  if (anchor.hasAttribute('download')) return false;

  const href = anchor.getAttribute('href') || '';
  if (!href || href.startsWith('#') || href.startsWith('javascript:')) return false;

  let url;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return false;
  }

  if (url.origin !== window.location.origin) return false;
  return url.pathname !== window.location.pathname || url.search !== window.location.search || url.hash !== window.location.hash;
}

function navigateWithTransition(targetUrl) {
  if (!targetUrl) return;

  const body = document.body;
  if (!body) {
    window.location.href = targetUrl;
    return;
  }

  if (body.classList.contains('page-leaving')) {
    window.location.href = targetUrl;
    return;
  }

  body.classList.add('page-leaving');
  window.setTimeout(() => {
    window.location.href = targetUrl;
  }, PAGE_TRANSITION_MS);
}

function setupPageTransitions() {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const anchor = event.target.closest('a');
    if (!isInternalPageLink(anchor)) return;

    event.preventDefault();
    navigateWithTransition(anchor.href);
  }, true);

  window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leaving');
  });
}

// ---- Auth Guard ----
function checkAuth() {
  if (!Store.isLoggedIn()) {
    window.location.href = '../index.html';
  }
}

function logout() {
  Store.logout();
  navigateWithTransition('../index.html');
}

// ---- Sidebar Toggle ----
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const main = document.getElementById('mainContent');
  if (!sidebar || !main) return;

  if (window.innerWidth <= 900) {
    sidebar.classList.toggle('open');
    return;
  }

  sidebar.classList.toggle('collapsed');
  main.classList.toggle('expanded');
}

// ---- Set Active Nav ----
function setActive(el) {
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');
}

// ---- Toast Notifications ----
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = {
    success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>',
    error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0369a1" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ---- Ripple Effect ----
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.ripple');
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple-effect';
  ripple.style.cssText = `width:${size}px; height:${size}px; left:${x}px; top:${y}px;`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// ---- DateTime Clock ----
function startClock() {
  function updateClock() {
    const el = document.getElementById('topbarDatetime');
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleString('en-IN', {
      weekday: 'short', day: 'numeric', month: 'short',
      hour: '2-digit', minute: '2-digit', hour12: true
    });
  }
  updateClock();
  setInterval(updateClock, 1000);
}

// ---- Counter Animation ----
function animateCounter(el, target, suffix = '') {
  const duration = 1200;
  const start = performance.now();
  const startVal = 0;

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (target - startVal) * ease);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ---- User Info in Sidebar ----
function loadUserInfo() {
  const user = Store.getUser();
  if (!user) return;
  const avatarEl = document.getElementById('userAvatar');
  const nameEl = document.getElementById('sidebarUser');
  const welcomeEl = document.getElementById('welcomeName');
  if (avatarEl) avatarEl.textContent = user.username.charAt(0).toUpperCase();
  if (nameEl) nameEl.textContent = user.username.charAt(0).toUpperCase() + user.username.slice(1);
  if (welcomeEl) welcomeEl.textContent = user.username.charAt(0).toUpperCase() + user.username.slice(1);
}

// ---- Format Date ----
function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ---- Days Difference ----
function daysDiff(dateStr) {
  const today = new Date();
  const d = new Date(dateStr);
  const diff = today - d;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// ---- Debounce ----
function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ---- Export to CSV ----
function downloadCSV(headers, rows, filename) {
  const csvContent = [
    headers.join(','),
    ...rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
  ].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

// ---- Generate ID ----
function generateId(prefix, existingIds) {
  let n = existingIds.length + 1;
  while (existingIds.includes(`${prefix}${String(n).padStart(3, '0')}`)) n++;
  return `${prefix}${String(n).padStart(3, '0')}`;
}

// ---- Modal Functions ----
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay.active').forEach(modal => {
    modal.classList.remove('active');
  });
  document.body.style.overflow = 'auto';
}

// Close modals when clicking outside
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay') && e.target.classList.contains('active')) {
    e.target.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// ---- Form Helpers ----
function showModalError(message) {
  const errorEl = document.getElementById('modalError');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
}

function hideModalError() {
  const errorEl = document.getElementById('modalError');
  if (errorEl) {
    errorEl.style.display = 'none';
    errorEl.textContent = '';
  }
}

function confirmDelete() {
  if (!deleteTargetId) return;
  const student = Store.getStudentById(deleteTargetId);
  if (student) {
    Store.deleteStudent(deleteTargetId);
    showToast(`Student "${student.name}" deleted successfully!`, 'success');
    closeDeleteModal();
    loadStudents();
  }
}

// ---- Init shared on protected pages only ----
document.addEventListener('DOMContentLoaded', () => {
  setupPageTransitions();

  const page = window.location.pathname.split('/').pop();
  if (page === 'index.html' || page === '') return;

  checkAuth();
  loadUserInfo();
  startClock();
});