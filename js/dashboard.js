/* ============================================
   EDUCORE — DASHBOARD LOGIC
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  renderChart();
  renderRecentStudents();
  renderDeptAttendance();
  renderActivity();
  updateNavBadges();
});

// ---- Stats ----
function renderStats() {
  const students = Store.getStudents();
  const books = Store.getBooks();
  const issues = Store.getActiveIssues();
  const attendance = Store.getAttendance();

  // Attendance rate (last 7 days)
  const today = new Date();
  let totalRecords = 0, presentRecords = 0;
  for (let d = 6; d >= 0; d--) {
    const date = new Date(today);
    date.setDate(today.getDate() - d);
    const dateStr = date.toISOString().split('T')[0];
    const dayRecords = Store.getAttendanceForDate(dateStr);
    totalRecords += dayRecords.length;
    presentRecords += dayRecords.filter(r => r.status === 'P').length;
  }
  const attendanceRate = totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 0;

  animateCounter(document.getElementById('statStudents'), students.length);
  animateCounter(document.getElementById('statPresent'), attendanceRate, '%');
  animateCounter(document.getElementById('statBooks'), books.length);
  animateCounter(document.getElementById('statIssued'), issues.length);

  // Update nav badges
  document.getElementById('navStudentCount').textContent = students.length;
  document.getElementById('navBookCount').textContent = books.length;
}

// ---- Weekly Attendance Chart ----
function renderChart() {
  const container = document.getElementById('attendanceChart');
  if (!container) return;
  container.innerHTML = '';

  const today = new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const data = [];

  for (let d = 6; d >= 0; d--) {
    const date = new Date(today);
    date.setDate(today.getDate() - d);
    const dateStr = date.toISOString().split('T')[0];
    const records = Store.getAttendanceForDate(dateStr);
    const pct = records.length > 0
      ? Math.round((records.filter(r => r.status === 'P').length / records.length) * 100)
      : 0;
    data.push({ label: days[date.getDay()], pct, date: dateStr });
  }

  const maxPct = Math.max(...data.map(d => d.pct), 1);

  data.forEach((d, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'chart-bar-wrap';

    const pctLabel = document.createElement('div');
    pctLabel.style.cssText = 'font-size:11px; font-weight:800; color:var(--text-muted); margin-bottom:4px;';
    pctLabel.textContent = d.pct + '%';

    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    const hue = d.pct >= 75 ? 'linear-gradient(180deg, #22c55e, #14b8a6)' :
      d.pct >= 50 ? 'linear-gradient(180deg, #0ea5e9, #14b8a6)' :
        'linear-gradient(180deg, #f59e0b, #fb923c)';
    bar.style.cssText = `background:${hue}; height:0; max-height:100%; transition:height 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 80}ms;`;
    bar.title = `${d.date}: ${d.pct}% attendance`;

    const label = document.createElement('div');
    label.className = 'chart-label';
    label.textContent = d.label;

    wrap.appendChild(pctLabel);
    wrap.appendChild(bar);
    wrap.appendChild(label);
    container.appendChild(wrap);

    // Animate bar height after render
    requestAnimationFrame(() => {
      setTimeout(() => {
        bar.style.height = `${(d.pct / maxPct) * 100}%`;
      }, 100);
    });
  });
}

// ---- Recent Students ----
function renderRecentStudents() {
  const tbody = document.getElementById('recentStudentsBody');
  if (!tbody) return;
  const students = Store.getStudents().slice(-5).reverse();

  if (!students.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px; color:var(--text-muted); font-weight:600;">No students yet</td></tr>';
    return;
  }

  tbody.innerHTML = students.map(s => {
    const pct = Store.getStudentAttendancePercent(s.id);
    const status = pct >= 75
      ? '<span class="badge green">Active</span>'
      : pct > 0
        ? '<span class="badge orange">Low Att.</span>'
        : '<span class="badge blue">New</span>';
    return `
      <tr>
        <td><strong>${s.id}</strong></td>
        <td>${s.name}</td>
        <td>${s.dept}</td>
        <td>${s.year}</td>
        <td>${status}</td>
      </tr>`;
  }).join('');
}

// ---- Department Attendance Progress ----
function renderDeptAttendance() {
  const container = document.getElementById('deptAttendance');
  if (!container) return;

  const depts = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Information Technology'];
  const colors = ['blue', 'green', 'orange', 'blue', 'green'];

  container.innerHTML = depts.map((dept, i) => {
    const students = Store.getStudents().filter(s => s.dept === dept);
    if (!students.length) return '';
    const avgPct = students.length > 0
      ? Math.round(students.reduce((sum, s) => sum + Store.getStudentAttendancePercent(s.id), 0) / students.length)
      : 0;

    return `
      <div class="progress-bar-wrap">
        <div class="progress-info">
          <span>${dept.replace('Information Technology', 'IT').replace('Computer Science', 'CS')}</span>
          <span>${avgPct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${colors[i]}" style="width:0" data-target="${avgPct}"></div>
        </div>
      </div>`;
  }).filter(Boolean).join('');

  // Animate progress bars
  requestAnimationFrame(() => {
    setTimeout(() => {
      container.querySelectorAll('.progress-fill').forEach(el => {
        el.style.width = el.dataset.target + '%';
      });
    }, 300);
  });
}

// ---- Activity Feed ----
function renderActivity() {
  const container = document.getElementById('activityList');
  if (!container) return;
  const activities = Store.getActivity().slice(0, 6);

  if (!activities.length) {
    container.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-muted); font-size:13px; font-weight:600;">No activity yet</div>';
    return;
  }

  const dotColors = {
    blue: '#0ea5e9',
    green: '#22c55e',
    teal: '#14b8a6',
    orange: '#f59e0b'
  };

  container.innerHTML = activities.map(a => `
    <div class="activity-item">
      <div class="activity-dot" style="background:${dotColors[a.type] || '#0ea5e9'}"></div>
      <div>
        <div class="activity-text">${a.text}</div>
        <div class="activity-time">${a.time}</div>
      </div>
    </div>`).join('');
}

// ---- Update nav badges ----
function updateNavBadges() {
  const sc = document.getElementById('navStudentCount');
  const bc = document.getElementById('navBookCount');
  if (sc) sc.textContent = Store.getStudents().length;
  if (bc) bc.textContent = Store.getBooks().length;
}