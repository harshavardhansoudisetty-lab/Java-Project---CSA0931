/* ============================================
   EDUCORE — STUDENTS MODULE
   ============================================ */

let allStudents = [];
let filteredStudents = [];
let deleteTargetId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadStudents();
});

// ---- Load & Render ----
function loadStudents() {
  allStudents = Store.getStudents();
  filteredStudents = [...allStudents];
  renderTable(filteredStudents);
  updateCount();
}

function renderTable(students) {
  const tbody = document.getElementById('studentsTableBody');
  document.getElementById('showingCount').textContent = students.length;

  if (!students.length) {
    tbody.innerHTML = `
      <tr><td colspan="8">
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          <h3>No Students Found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      </td></tr>`;
    return;
  }

  tbody.innerHTML = students.map((s, idx) => {
    const pct = Store.getStudentAttendancePercent(s.id);
    const attBadge = pct >= 75
      ? `<span class="badge green">${pct}%</span>`
      : pct > 0
        ? `<span class="badge orange">${pct}%</span>`
        : `<span class="badge blue">N/A</span>`;

    return `
      <tr style="animation: fadeRow 0.3s ease ${idx * 40}ms both;">
        <td><strong style="color:var(--primary-dark);">${s.id}</strong></td>
        <td>
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:32px; height:32px; border-radius:9px; background:linear-gradient(135deg,${avatarGrad(s.name)}); display:flex; align-items:center; justify-content:center; color:white; font-size:13px; font-weight:900; flex-shrink:0;">
              ${s.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style="font-weight:800; color:var(--text-primary);">${s.name}</div>
              <div style="font-size:12px; color:var(--text-muted);">${s.email || '—'}</div>
            </div>
          </div>
        </td>
        <td><span class="badge teal">${s.dept}</span></td>
        <td>${s.year}</td>
        <td>${s.phone || '—'}</td>
        <td>${s.email || '—'}</td>
        <td>${attBadge}</td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="glass-btn sm ripple" onclick="editStudent('${s.id}')" title="Edit">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Edit
            </button>
            <button class="glass-btn sm danger ripple" onclick="deleteStudent('${s.id}')" title="Delete">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

function avatarGrad(name) {
  const colors = [
    '#1a8fe3,#14b8a6', '#22c55e,#14b8a6', '#f59e0b,#fb923c',
    '#8b5cf6,#6366f1', '#ec4899,#f43f5e', '#06b6d4,#0ea5e9'
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

function updateCount() {
  const count = Store.getStudents().length;
  document.getElementById('studentCount').textContent = `${count} student${count !== 1 ? 's' : ''} registered`;
}

// ---- Search ----
function searchStudents(query) {
  applyFilters(query);
}

function applyFilters(searchOverride = null) {
  const query = (searchOverride !== null ? searchOverride : document.getElementById('searchInput').value).toLowerCase();
  const dept = document.getElementById('deptFilter').value;
  const year = document.getElementById('yearFilter').value;

  filteredStudents = allStudents.filter(s => {
    const matchSearch = !query ||
      s.name.toLowerCase().includes(query) ||
      s.id.toLowerCase().includes(query) ||
      (s.email || '').toLowerCase().includes(query) ||
      (s.phone || '').includes(query);
    const matchDept = !dept || s.dept === dept;
    const matchYear = !year || s.year === year;
    return matchSearch && matchDept && matchYear;
  });

  renderTable(filteredStudents);
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('deptFilter').value = '';
  document.getElementById('yearFilter').value = '';
  filteredStudents = [...allStudents];
  renderTable(filteredStudents);
}

// ---- Add/Edit Modal ----
function openAddStudentModal() {
  document.getElementById('modalTitle').textContent = 'Add New Student';
  document.getElementById('editStudentId').value = '';
  document.getElementById('stdId').value = '';
  document.getElementById('stdId').disabled = false;
  document.getElementById('stdName').value = '';
  document.getElementById('stdDept').value = '';
  document.getElementById('stdYear').value = '';
  document.getElementById('stdPhone').value = '';
  document.getElementById('stdEmail').value = '';
  document.getElementById('stdAddress').value = '';
  hideModalError();

  // Auto-suggest ID
  const ids = Store.getStudents().map(s => s.id);
  document.getElementById('stdId').value = generateId('STU', ids);

  openModal('studentModal');
}

function editStudent(id) {
  const s = Store.getStudentById(id);
  if (!s) return;

  document.getElementById('modalTitle').textContent = 'Edit Student';
  document.getElementById('editStudentId').value = s.id;
  document.getElementById('stdId').value = s.id;
  document.getElementById('stdId').disabled = true;
  document.getElementById('stdName').value = s.name;
  document.getElementById('stdDept').value = s.dept;
  document.getElementById('stdYear').value = s.year;
  document.getElementById('stdPhone').value = s.phone || '';
  document.getElementById('stdEmail').value = s.email || '';
  document.getElementById('stdAddress').value = s.address || '';
  hideModalError();
  openModal('studentModal');
}

function closeStudentModal() {
  closeModal('studentModal');
}

function saveStudent() {
  const editId = document.getElementById('editStudentId').value;
  const id = document.getElementById('stdId').value.trim().toUpperCase();
  const name = document.getElementById('stdName').value.trim();
  const dept = document.getElementById('stdDept').value;
  const year = document.getElementById('stdYear').value;
  const phone = document.getElementById('stdPhone').value.trim();
  const email = document.getElementById('stdEmail').value.trim();
  const address = document.getElementById('stdAddress').value.trim();

  // Validation
  if (!id) return showModalError('Student ID is required.');
  if (!name) return showModalError('Full name is required.');
  if (!dept) return showModalError('Department is required.');
  if (!year) return showModalError('Year is required.');
  if (!editId && Store.studentIdExists(id)) return showModalError(`Student ID "${id}" already exists.`);
  if (phone && !/^\d{10}$/.test(phone)) return showModalError('Phone must be exactly 10 digits.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showModalError('Invalid email address.');

  const studentData = { id, name, dept, year, phone, email, address };

  if (editId) {
    Store.updateStudent(editId, studentData);
    showToast(`Student "${name}" updated successfully!`, 'success');
  } else {
    Store.addStudent(studentData);
    showToast(`Student "${name}" added successfully!`, 'success');
  }

  closeStudentModal();
  loadStudents();
}

// ---- Delete ----
function deleteStudent(id) {
  deleteTargetId = id;
  openModal('deleteModal');
}

function closeDeleteModal() {
  closeModal('deleteModal');
  deleteTargetId = null;
}

function confirmDelete() {
  if (!deleteTargetId) return;
  const s = Store.getStudentById(deleteTargetId);
  Store.deleteStudent(deleteTargetId);
  closeDeleteModal();
  loadStudents();
  showToast(`Student "${s?.name}" deleted.`, 'warning');
}

// ---- Export ----
function exportStudents() {
  const students = Store.getStudents();
  if (!students.length) return showToast('No students to export.', 'warning');

  downloadCSV(
    ['Student ID', 'Name', 'Department', 'Year', 'Phone', 'Email', 'Address', 'Attendance %'],
    students.map(s => [
      s.id, s.name, s.dept, s.year, s.phone || '', s.email || '', s.address || '',
      Store.getStudentAttendancePercent(s.id) + '%'
    ]),
    'students_report.csv'
  );
  showToast('Students exported to CSV!', 'success');
}

// ---- Modal Helpers ----
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}

function showModalError(msg) {
  const el = document.getElementById('modalError');
  el.textContent = msg;
  el.style.display = 'block';
}
function hideModalError() {
  const el = document.getElementById('modalError');
  if (el) el.style.display = 'none';
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// Inject row animation style
const style = document.createElement('style');
style.textContent = '@keyframes fadeRow { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }';
document.head.appendChild(style);