/* ============================================
   EDUCORE — REPORTS MODULE
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderReports();
});

function renderReports() {
  renderSummaryStats();
  renderDeptReport();
  renderCategoryReport();
  renderAttendanceReport();
  renderIssuedReport();
}

// ---- Summary Stats ----
function renderSummaryStats() {
  const students = Store.getStudents();
  const books = Store.getBooks();
  const issues = Store.getIssues();

  // Average attendance
  let totalPct = 0;
  students.forEach(s => { totalPct += Store.getStudentAttendancePercent(s.id); });
  const avgAtt = students.length > 0 ? Math.round(totalPct / students.length) : 0;

  // Total fines collected
  const totalFines = issues.reduce((sum, i) => sum + Store.calculateFine(i), 0);

  document.getElementById('rptStudents').textContent = students.length;
  document.getElementById('rptAttendance').textContent = avgAtt + '%';
  document.getElementById('rptBooks').textContent = books.length;
  document.getElementById('rptFines').textContent = '₹' + totalFines;
}

// ---- Department Distribution ----
function renderDeptReport() {
  const container = document.getElementById('deptReport');
  if (!container) return;

  const students = Store.getStudents();
  const depts = {};
  students.forEach(s => { depts[s.dept] = (depts[s.dept] || 0) + 1; });

  if (!Object.keys(depts).length) {
    container.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-muted); font-size:13px; font-weight:600;">No data available</div>';
    return;
  }

  const total = students.length;
  const colors = ['#0ea5e9', '#22c55e', '#f59e0b', '#14b8a6', '#8b5cf6'];
  const entries = Object.entries(depts).sort((a, b) => b[1] - a[1]);

  container.innerHTML = entries.map(([dept, count], i) => {
    const pct = Math.round((count / total) * 100);
    return `
      <div class="progress-bar-wrap" style="margin-bottom:14px;">
        <div class="progress-info">
          <span style="font-size:13px;">${dept}</span>
          <span>${count} students (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:0; background:${colors[i % colors.length]}; transition:width 1s ease ${i * 100}ms;" data-target="${pct}"></div>
        </div>
      </div>`;
  }).join('');

  requestAnimationFrame(() => {
    setTimeout(() => {
      container.querySelectorAll('.progress-fill').forEach(el => {
        el.style.width = el.dataset.target + '%';
      });
    }, 200);
  });
}

// ---- Category Distribution ----
function renderCategoryReport() {
  const container = document.getElementById('categoryReport');
  if (!container) return;

  const books = Store.getBooks();
  const cats = {};
  books.forEach(b => { cats[b.category || 'General'] = (cats[b.category || 'General'] || 0) + 1; });

  if (!Object.keys(cats).length) {
    container.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-muted); font-size:13px; font-weight:600;">No data available</div>';
    return;
  }

  const total = books.length;
  const colors = ['#14b8a6', '#0ea5e9', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
  const entries = Object.entries(cats).sort((a, b) => b[1] - a[1]);

  container.innerHTML = entries.map(([cat, count], i) => {
    const pct = Math.round((count / total) * 100);
    return `
      <div class="progress-bar-wrap" style="margin-bottom:14px;">
        <div class="progress-info">
          <span style="font-size:13px;">${cat}</span>
          <span>${count} book${count !== 1 ? 's' : ''} (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:0; background:${colors[i % colors.length]}; transition:width 1s ease ${i * 100}ms;" data-target="${pct}"></div>
        </div>
      </div>`;
  }).join('');

  requestAnimationFrame(() => {
    setTimeout(() => {
      container.querySelectorAll('.progress-fill').forEach(el => {
        el.style.width = el.dataset.target + '%';
      });
    }, 200);
  });
}

// ---- Attendance Report Table ----
function renderAttendanceReport() {
  const tbody = document.getElementById('attendanceReportBody');
  if (!tbody) return;

  const deptFilter = document.getElementById('rptDeptFilter')?.value || '';
  let students = Store.getStudents();
  if (deptFilter) students = students.filter(s => s.dept === deptFilter);

  if (!students.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:24px; color:var(--text-muted); font-weight:600;">No students found</td></tr>';
    return;
  }

  tbody.innerHTML = students.map((s, idx) => {
    const records = Store.getStudentAttendance(s.id);
    const present = records.filter(r => r.status === 'P' || r.status === 'L').length;
    const absent = records.filter(r => r.status === 'A').length;
    const total = records.length;
    const pct = total > 0 ? Math.round((present / total) * 100) : 0;

    const statusBadge = pct >= 75
      ? '<span class="badge green">Good</span>'
      : pct >= 60
        ? '<span class="badge orange">Warning</span>'
        : pct > 0
          ? '<span class="badge red">Critical</span>'
          : '<span class="badge blue">No Data</span>';

    return `
      <tr style="animation:fadeRow 0.3s ease ${idx * 30}ms both;">
        <td><strong style="color:var(--primary-dark);">${s.id}</strong></td>
        <td>${s.name}</td>
        <td>${s.dept}</td>
        <td style="color:var(--green-dark); font-weight:800;">${present}</td>
        <td style="color:#dc2626; font-weight:800;">${absent}</td>
        <td style="font-weight:800;">${total}</td>
        <td>
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="progress-track" style="flex:1; height:6px;">
              <div class="progress-fill ${pct >= 75 ? 'green' : pct >= 60 ? 'orange' : ''}" style="width:${pct}%; transition:width 1s ease ${idx * 30}ms;"></div>
            </div>
            <span style="font-size:13px; font-weight:800; min-width:36px;">${pct}%</span>
          </div>
        </td>
        <td>${statusBadge}</td>
      </tr>`;
  }).join('');
}

// ---- Issued Books Report ----
function renderIssuedReport() {
  const tbody = document.getElementById('issuedReportBody');
  if (!tbody) return;

  const issues = Store.getActiveIssues();

  if (!issues.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:24px; color:var(--text-muted); font-weight:600;">No books currently issued</td></tr>';
    return;
  }

  const today = new Date().toISOString().split('T')[0];

  tbody.innerHTML = issues.map((issue, idx) => {
    const book = Store.getBookById(issue.bookId);
    const student = Store.getStudentById(issue.studentId);
    const isOverdue = issue.dueDate < today;
    const fine = Store.calculateFine(issue);
    const statusBadge = isOverdue
      ? '<span class="badge red">Overdue</span>'
      : '<span class="badge green">Active</span>';

    return `
      <tr style="animation:fadeRow 0.3s ease ${idx * 30}ms both; ${isOverdue ? 'background:rgba(239,68,68,0.03);' : ''}">
        <td><strong>${issue.bookTitle}</strong></td>
        <td>${book?.author || '—'}</td>
        <td>
          <div style="font-weight:700;">${issue.studentName}</div>
          <div style="font-size:12px; color:var(--text-muted);">${issue.studentId}</div>
        </td>
        <td>${student?.dept || '—'}</td>
        <td>${formatDate(issue.issueDate)}</td>
        <td>${formatDate(issue.dueDate)}</td>
        <td>${statusBadge}</td>
        <td style="font-weight:800; color:${fine > 0 ? '#dc2626' : 'var(--green-dark)'};">
          ${fine > 0 ? '₹' + fine : '—'}
        </td>
      </tr>`;
  }).join('');
}

// ---- Print ----
function printReport() {
  window.print();
}

// Inject animation
const style = document.createElement('style');
style.textContent = '@keyframes fadeRow { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }';
document.head.appendChild(style);