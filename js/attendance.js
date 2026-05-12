/* ============================================
   EDUCORE — ATTENDANCE MODULE
   ============================================ */

let currentDate = '';
let attendanceRows = []; // { studentId, status }

document.addEventListener('DOMContentLoaded', () => {
  // Set today's date
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('attendanceDate').value = today;
  currentDate = today;
  loadAttendanceForDate(today);
  loadHistory();
  populateHistoryFilter();
});

// ---- Load Attendance for a Date ----
function loadAttendanceForDate(date) {
  currentDate = date;
  const students = Store.getStudents();
  const existing = Store.getAttendanceForDate(date);

  attendanceRows = students.map(s => {
    const record = existing.find(r => r.studentId === s.id);
    return {
      studentId: s.id,
      status: record ? record.status : 'P'
    };
  });

  renderAttendanceTable(students, attendanceRows);
  updateStats();
}

// ---- Render Table ----
function renderAttendanceTable(students, rows, filterQuery = '') {
  const tbody = document.getElementById('attendanceTableBody');

  if (!students.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state" style="padding:32px;"><h3>No Students</h3><p>Add students first to mark attendance</p></div></td></tr>`;
    return;
  }

  const filtered = students.filter(s => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
  });

  tbody.innerHTML = filtered.map((s, idx) => {
    const row = rows.find(r => r.studentId === s.id) || { status: 'P' };
    const pct = Store.getStudentAttendancePercent(s.id);
    const pctBadge = pct >= 75
      ? `<span class="badge green">${pct}%</span>`
      : pct > 0
        ? `<span class="badge orange">${pct}%</span>`
        : `<span class="badge blue">0%</span>`;

    return `
      <tr id="row-${s.id}" style="animation:fadeRow 0.3s ease ${idx * 30}ms both;">
        <td><strong style="color:var(--primary-dark);">${s.id}</strong></td>
        <td>
          <div style="display:flex; align-items:center; gap:9px;">
            <div style="width:30px;height:30px;border-radius:8px;background:linear-gradient(135deg,#1a8fe3,#14b8a6);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:900;flex-shrink:0;">
              ${s.name.charAt(0)}
            </div>
            <span style="font-weight:700;">${s.name}</span>
          </div>
        </td>
        <td>${s.dept}</td>
        <td>${s.year}</td>
        <td>
          <div style="display:flex; gap:8px; align-items:center;">
            <label class="att-toggle" title="Present">
              <input type="radio" name="att-${s.id}" value="P" ${row.status === 'P' ? 'checked' : ''} onchange="updateStatus('${s.id}', 'P')"/>
              <span class="att-label present">P</span>
            </label>
            <label class="att-toggle" title="Absent">
              <input type="radio" name="att-${s.id}" value="A" ${row.status === 'A' ? 'checked' : ''} onchange="updateStatus('${s.id}', 'A')"/>
              <span class="att-label absent">A</span>
            </label>
            <label class="att-toggle" title="Late">
              <input type="radio" name="att-${s.id}" value="L" ${row.status === 'L' ? 'checked' : ''} onchange="updateStatus('${s.id}', 'L')"/>
              <span class="att-label late">L</span>
            </label>
          </div>
        </td>
        <td>${pctBadge}</td>
      </tr>`;
  }).join('');
}

// ---- Update single status ----
function updateStatus(studentId, status) {
  const row = attendanceRows.find(r => r.studentId === studentId);
  if (row) row.status = status;
  updateStats();
}

// ---- Mark All ----
function markAll(status) {
  attendanceRows.forEach(r => r.status = status);
  const students = Store.getStudents();
  renderAttendanceTable(students, attendanceRows);
  updateStats();
  showToast(`All students marked as ${status === 'P' ? 'Present' : 'Absent'}`, status === 'P' ? 'success' : 'warning');
}

// ---- Filter attendance table ----
function filterAttendance(query) {
  const students = Store.getStudents();
  renderAttendanceTable(students, attendanceRows, query);
}

// ---- Save Attendance ----
function saveAllAttendance() {
  if (!currentDate) return showToast('Please select a date first.', 'warning');
  if (!attendanceRows.length) return showToast('No students to save attendance for.', 'warning');

  Store.saveFullDayAttendance(currentDate, attendanceRows);
  loadHistory();
  updateStats();
  showToast(`Attendance saved for ${formatDate(currentDate)}!`, 'success');
}

// ---- Update Stats ----
function updateStats() {
  const present = attendanceRows.filter(r => r.status === 'P' || r.status === 'L').length;
  const absent = attendanceRows.filter(r => r.status === 'A').length;
  const total = attendanceRows.length;
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;

  document.getElementById('presentCount').textContent = present;
  document.getElementById('absentCount').textContent = absent;
  document.getElementById('attendancePct').textContent = pct + '%';
}

// ---- Attendance History ----
function loadHistory() {
  const tbody = document.getElementById('historyTableBody');
  const filterStudentId = document.getElementById('historyStudentFilter')?.value || '';

  let records = Store.getAttendance();
  if (filterStudentId) {
    records = records.filter(r => r.studentId === filterStudentId);
  }

  // Sort by date descending
  records.sort((a, b) => b.date.localeCompare(a.date));
  const recent = records.slice(0, 50);

  if (!recent.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--text-muted); font-weight:600;">No attendance records yet</td></tr>';
    return;
  }

  tbody.innerHTML = recent.map(r => {
    const student = Store.getStudentById(r.studentId);
    const statusBadge = r.status === 'P'
      ? '<span class="badge green">Present</span>'
      : r.status === 'L'
        ? '<span class="badge orange">Late</span>'
        : '<span class="badge red">Absent</span>';
    return `
      <tr>
        <td><strong>${formatDate(r.date)}</strong></td>
        <td>${r.studentId}</td>
        <td>${student ? student.name : '—'}</td>
        <td>${student ? student.dept : '—'}</td>
        <td>${statusBadge}</td>
      </tr>`;
  }).join('');
}

// ---- Populate history student filter ----
function populateHistoryFilter() {
  const select = document.getElementById('historyStudentFilter');
  if (!select) return;
  const students = Store.getStudents();
  students.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.id} - ${s.name}`;
    select.appendChild(opt);
  });
}

// ---- View Report Modal ----
function viewAttendanceReport() {
  window.location.href = 'reports.html';
}

// Inject styles
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeRow { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
  .att-toggle input { display:none; }
  .att-label {
    display:inline-flex; align-items:center; justify-content:center;
    width:32px; height:32px; border-radius:8px; font-size:13px; font-weight:900;
    cursor:pointer; transition:all 0.2s cubic-bezier(0.34,1.56,0.64,1);
    border:2px solid transparent;
  }
  .att-label.present { background:rgba(34,197,94,0.1); color:#15803d; border-color:rgba(34,197,94,0.2); }
  .att-label.absent { background:rgba(239,68,68,0.1); color:#dc2626; border-color:rgba(239,68,68,0.2); }
  .att-label.late { background:rgba(245,158,11,0.1); color:#b45309; border-color:rgba(245,158,11,0.2); }
  .att-toggle input:checked + .att-label.present { background:rgba(34,197,94,0.85); color:#fff; box-shadow:0 3px 12px rgba(34,197,94,0.35); transform:scale(1.1); }
  .att-toggle input:checked + .att-label.absent { background:rgba(239,68,68,0.85); color:#fff; box-shadow:0 3px 12px rgba(239,68,68,0.35); transform:scale(1.1); }
  .att-toggle input:checked + .att-label.late { background:rgba(245,158,11,0.85); color:#fff; box-shadow:0 3px 12px rgba(245,158,11,0.35); transform:scale(1.1); }
  .att-label:hover { transform:scale(1.08); }
`;
document.head.appendChild(style);