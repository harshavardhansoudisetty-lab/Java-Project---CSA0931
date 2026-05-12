/* ============================================
   EDUCORE — LIBRARY MODULE
   ============================================ */

let allBooks = [];
let activeTab = 'books';

document.addEventListener('DOMContentLoaded', () => {
  loadLibrary();
});

// ---- Load All ----
function loadLibrary() {
  allBooks = Store.getBooks();
  renderBooksTable(allBooks);
  renderIssuedTable();
  renderOverdueTable();
  updateLibraryStats();
}

// ---- Stats ----
function updateLibraryStats() {
  const books = Store.getBooks();
  const issues = Store.getActiveIssues();
  const overdue = Store.getOverdueIssues();
  const available = books.reduce((sum, b) => sum + (b.available ?? b.copies), 0);

  document.getElementById('totalBooks').textContent = books.length;
  document.getElementById('availableBooks').textContent = available;
  document.getElementById('issuedBooks').textContent = issues.length;
  document.getElementById('overdueBooks').textContent = overdue.length;
}

// ---- Books Table ----
function renderBooksTable(books) {
  const tbody = document.getElementById('booksTableBody');
  if (!books.length) {
    tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state" style="padding:32px;"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><h3>No Books Yet</h3><p>Add books to the library catalog</p></div></td></tr>`;
    return;
  }

  tbody.innerHTML = books.map((b, idx) => {
    const available = b.available ?? b.copies;
    const statusBadge = available > 0
      ? `<span class="badge green">Available</span>`
      : `<span class="badge red">All Issued</span>`;

    return `
      <tr style="animation:fadeRow 0.3s ease ${idx * 40}ms both;">
        <td><strong style="color:var(--primary-dark);">${b.id}</strong></td>
        <td>
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#14b8a6,#0ea5e9);display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;flex-shrink:0;">📖</div>
            <span style="font-weight:800;">${b.title}</span>
          </div>
        </td>
        <td>${b.author}</td>
        <td><span class="badge teal">${b.category || 'General'}</span></td>
        <td style="text-align:center; font-weight:800;">${b.copies}</td>
        <td style="text-align:center;">
          <span style="font-weight:900; color:${available > 0 ? 'var(--green-dark)' : '#dc2626'};">${available}</span>
        </td>
        <td>${statusBadge}</td>
        <td>
          <div style="display:flex; gap:6px;">
            ${available > 0 ? `<button class="glass-btn sm warning ripple" onclick="quickIssue('${b.id}')">Issue</button>` : ''}
            <button class="glass-btn sm ripple" onclick="editBook('${b.id}')">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="glass-btn sm danger ripple" onclick="deleteBook('${b.id}')">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

// ---- Issued Table ----
function renderIssuedTable() {
  const tbody = document.getElementById('issuedTableBody');
  const issues = Store.getActiveIssues();

  if (!issues.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-muted); font-weight:600;">No books currently issued</td></tr>';
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  tbody.innerHTML = issues.map((issue, idx) => {
    const isOverdue = issue.dueDate < today;
    const fine = Store.calculateFine(issue);
    const dueBadge = isOverdue
      ? `<span class="badge red">Overdue</span>`
      : `<span class="badge green">On Time</span>`;

    return `
      <tr style="animation:fadeRow 0.3s ease ${idx * 40}ms both; ${isOverdue ? 'background:rgba(239,68,68,0.03);' : ''}">
        <td><strong>${issue.id}</strong></td>
        <td>${issue.bookTitle}</td>
        <td>
          <div style="font-weight:700;">${issue.studentName}</div>
          <div style="font-size:12px; color:var(--text-muted);">${issue.studentId}</div>
        </td>
        <td>${formatDate(issue.issueDate)}</td>
        <td>${formatDate(issue.dueDate)} ${dueBadge}</td>
        <td style="font-weight:800; color:${fine > 0 ? '#dc2626' : 'var(--green-dark)'};">
          ${fine > 0 ? `₹${fine}` : '—'}
        </td>
        <td>
          <button class="glass-btn sm success ripple" onclick="returnBook('${issue.id}')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.64"/></svg>
            Return
          </button>
        </td>
      </tr>`;
  }).join('');
}

// ---- Overdue Table ----
function renderOverdueTable() {
  const tbody = document.getElementById('overdueTableBody');
  const overdue = Store.getOverdueIssues();

  if (!overdue.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-muted); font-weight:600;">No overdue books 🎉</td></tr>';
    return;
  }

  tbody.innerHTML = overdue.map((issue, idx) => {
    const daysLate = daysDiff(issue.dueDate);
    const fine = Store.calculateFine(issue);
    return `
      <tr style="animation:fadeRow 0.3s ease ${idx * 40}ms both; background:rgba(239,68,68,0.04);">
        <td><strong>${issue.bookTitle}</strong></td>
        <td>
          <div style="font-weight:700;">${issue.studentName}</div>
          <div style="font-size:12px; color:var(--text-muted);">${issue.studentId}</div>
        </td>
        <td>${formatDate(issue.issueDate)}</td>
        <td>${formatDate(issue.dueDate)}</td>
        <td><span class="badge red">${daysLate} day${daysLate !== 1 ? 's' : ''}</span></td>
        <td style="font-weight:900; color:#dc2626;">₹${fine}</td>
        <td>
          <button class="glass-btn sm success ripple" onclick="returnBook('${issue.id}')">
            Return & Collect Fine
          </button>
        </td>
      </tr>`;
  }).join('');
}

// ---- Tab Switching ----
function switchTab(tab) {
  activeTab = tab;
  ['books', 'issued', 'overdue'].forEach(t => {
    document.getElementById(`panel-${t}`).classList.toggle('hidden', t !== tab);
    const btn = document.getElementById(`tab-${t}`);
    if (btn) {
      btn.classList.toggle('active-tab', t === tab);
      if (t === tab) {
        btn.style.background = 'linear-gradient(135deg, rgba(14,165,233,0.85), rgba(20,184,166,0.85))';
        btn.style.color = '#fff';
        btn.style.borderColor = 'rgba(255,255,255,0.5)';
      } else {
        btn.style.background = '';
        btn.style.color = '';
        btn.style.borderColor = '';
      }
    }
  });
}

// ---- Search Books ----
function searchBooks(query) {
  if (!query) {
    renderBooksTable(allBooks);
    return;
  }
  const q = query.toLowerCase();
  const filtered = allBooks.filter(b =>
    b.title.toLowerCase().includes(q) ||
    b.author.toLowerCase().includes(q) ||
    b.id.toLowerCase().includes(q) ||
    (b.category || '').toLowerCase().includes(q)
  );
  renderBooksTable(filtered);
}

// ---- Add Book Modal ----
function openAddBookModal() {
  document.getElementById('bookModalTitle').textContent = 'Add New Book';
  document.getElementById('editBookId').value = '';
  document.getElementById('bookId').value = '';
  document.getElementById('bookId').disabled = false;
  document.getElementById('bookTitle').value = '';
  document.getElementById('bookAuthor').value = '';
  document.getElementById('bookCategory').value = 'Science';
  document.getElementById('bookCopies').value = '1';
  hideBookError();

  const ids = Store.getBooks().map(b => b.id);
  document.getElementById('bookId').value = generateId('BK', ids);

  openModal('bookModal');
}

function editBook(id) {
  const b = Store.getBookById(id);
  if (!b) return;
  document.getElementById('bookModalTitle').textContent = 'Edit Book';
  document.getElementById('editBookId').value = b.id;
  document.getElementById('bookId').value = b.id;
  document.getElementById('bookId').disabled = true;
  document.getElementById('bookTitle').value = b.title;
  document.getElementById('bookAuthor').value = b.author;
  document.getElementById('bookCategory').value = b.category || 'Science';
  document.getElementById('bookCopies').value = b.copies;
  hideBookError();
  openModal('bookModal');
}

function closeBookModal() { closeModal('bookModal'); }

function saveBook() {
  const editId = document.getElementById('editBookId').value;
  const id = document.getElementById('bookId').value.trim().toUpperCase();
  const title = document.getElementById('bookTitle').value.trim();
  const author = document.getElementById('bookAuthor').value.trim();
  const category = document.getElementById('bookCategory').value;
  const copies = parseInt(document.getElementById('bookCopies').value);

  if (!id) return showBookError('Book ID is required.');
  if (!title) return showBookError('Book title is required.');
  if (!author) return showBookError('Author name is required.');
  if (isNaN(copies) || copies < 1) return showBookError('Copies must be at least 1.');
  if (!editId && Store.bookIdExists(id)) return showBookError(`Book ID "${id}" already exists.`);

  const bookData = { id, title, author, category, copies, available: editId ? undefined : copies };

  if (editId) {
    const existing = Store.getBookById(editId);
    const diff = copies - (existing.copies || 1);
    bookData.available = Math.max(0, (existing.available ?? existing.copies) + diff);
    Store.updateBook(editId, bookData);
    showToast(`Book "${title}" updated!`, 'success');
  } else {
    Store.addBook(bookData);
    showToast(`Book "${title}" added to library!`, 'success');
  }

  closeBookModal();
  loadLibrary();
}

function deleteBook(id) {
  const b = Store.getBookById(id);
  if (!b) return;
  if (confirm(`Delete "${b.title}"? This cannot be undone.`)) {
    Store.deleteBook(id);
    loadLibrary();
    showToast(`"${b.title}" removed from library.`, 'warning');
  }
}

// ---- Issue Book Modal ----
function openIssueModal(preselectedBookId = '') {
  populateIssueDropdowns(preselectedBookId);

  // Set dates
  const today = new Date();
  const due = new Date(today);
  due.setDate(today.getDate() + 14);

  document.getElementById('issueDate').value = today.toISOString().split('T')[0];
  document.getElementById('dueDate').value = due.toISOString().split('T')[0];
  hideIssueError();
  openModal('issueModal');
}

function quickIssue(bookId) {
  openIssueModal(bookId);
}

function populateIssueDropdowns(preselectedBookId = '') {
  const bookSelect = document.getElementById('issueBookId');
  const studentSelect = document.getElementById('issueStudentId');

  const availableBooks = Store.getBooks().filter(b => (b.available ?? b.copies) > 0);
  bookSelect.innerHTML = availableBooks.length
    ? availableBooks.map(b => `<option value="${b.id}" ${b.id === preselectedBookId ? 'selected' : ''}>${b.id} — ${b.title}</option>`).join('')
    : '<option value="">No books available</option>';

  const students = Store.getStudents();
  studentSelect.innerHTML = students.length
    ? students.map(s => `<option value="${s.id}">${s.id} — ${s.name}</option>`).join('')
    : '<option value="">No students registered</option>';
}

function closeIssueModal() { closeModal('issueModal'); }

function issueBook() {
  const bookId = document.getElementById('issueBookId').value;
  const studentId = document.getElementById('issueStudentId').value;
  const issueDate = document.getElementById('issueDate').value;
  const dueDate = document.getElementById('dueDate').value;

  if (!bookId) return showIssueError('Please select a book.');
  if (!studentId) return showIssueError('Please select a student.');
  if (!issueDate || !dueDate) return showIssueError('Please set issue and due dates.');
  if (dueDate <= issueDate) return showIssueError('Due date must be after issue date.');

  const book = Store.getBookById(bookId);
  const student = Store.getStudentById(studentId);
  if (!book || !student) return showIssueError('Invalid book or student.');

  const issues = Store.getIssues();
  const issueId = generateId('ISS', issues.map(i => i.id));

  Store.issueBook({
    id: issueId,
    bookId, bookTitle: book.title,
    studentId, studentName: student.name,
    issueDate, dueDate,
    returned: false
  });

  closeIssueModal();
  loadLibrary();
  showToast(`"${book.title}" issued to ${student.name}!`, 'success');
  switchTab('issued');
}

// ---- Return Book ----
function returnBook(issueId) {
  const issue = Store.getIssues().find(i => i.id === issueId);
  if (!issue) return;

  const fine = Store.calculateFine(issue);
  const msg = fine > 0
    ? `Return "${issue.bookTitle}"?\nOverdue fine: ₹${fine} collected from ${issue.studentName}.`
    : `Return "${issue.bookTitle}" from ${issue.studentName}?`;

  if (confirm(msg)) {
    Store.returnBook(issueId);
    loadLibrary();
    showToast(`Book returned successfully!${fine > 0 ? ` Fine collected: ₹${fine}` : ''}`, 'success');
  }
}

// ---- Helpers ----
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}
function showBookError(msg) {
  const el = document.getElementById('bookModalError');
  el.textContent = msg;
  el.style.display = 'block';
}
function hideBookError() {
  const el = document.getElementById('bookModalError');
  if (el) el.style.display = 'none';
}
function showIssueError(msg) {
  const el = document.getElementById('issueModalError');
  el.textContent = msg;
  el.style.display = 'block';
}
function hideIssueError() {
  const el = document.getElementById('issueModalError');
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

// ---- Tab init style ----
document.addEventListener('DOMContentLoaded', () => {
  switchTab('books');
});

// Inject animation
const style = document.createElement('style');
style.textContent = '@keyframes fadeRow { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }';
document.head.appendChild(style);