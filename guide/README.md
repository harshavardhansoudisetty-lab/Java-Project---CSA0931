# EduCore - Student Management System

A modern, responsive student management system featuring attendance tracking, library management, and analytics dashboards.

## 📋 Quick Start

### Prerequisites
Your system needs **one** of the following to run this application:

1. **Node.js + npm** (Recommended)
2. **Python 3.6+** (Alternative)
3. **Any static web server** (nginx, Apache, etc.)
4. **VS Code with Live Server extension** (Easiest)

## 🚀 Installation Methods

### Method 1: VS Code Live Server (Easiest - No Installation Required)

1. **Install Live Server Extension:**
   - Open VS Code
   - Press `Ctrl+Shift+X` (Open Extensions)
   - Search for "Live Server"
   - Click Install on the extension by Ritwick Dey

2. **Run the Project:**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Browser opens automatically at `http://localhost:5500`

**Pros:** No installation needed, built-in VS Code, auto-reload
**Cons:** Only works in VS Code

---

### Method 2: Node.js + npm (Recommended for Development)

#### Step 1: Install Node.js
- Download from https://nodejs.org/ (LTS version recommended)
- Run the installer
- **Important:** Restart your terminal after installation
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

#### Step 2: Install Dependencies
```bash
npm install
```

#### Step 3: Start Development Server

**Option A - http-server (port 8080):**
```bash
npm start
```

**Option B - Live Server (with file watching):**
```bash
npm run serve
```

**Option C - Custom port:**
```bash
npm run dev
```

Then open browser to: `http://localhost:8080` (or `3000` for dev)

**Pros:** Includes CORS headers, development-ready, file watching available
**Cons:** Requires Node.js installation

---

### Method 3: Python (No Installation - Usually Pre-installed)

#### Python 3.6+:
```bash
python -m http.server 8080
```

#### Python 2.x (older):
```bash
python -m SimpleHTTPServer 8080
```

Open browser to: `http://localhost:8080`

**Pros:** Python usually pre-installed, no npm needed
**Cons:** Basic server, no development features

---

### Method 4: Docker (Optional)

```bash
docker run -d -p 8080:80 -v $(pwd):/usr/share/nginx/html nginx:alpine
```

Then open: `http://localhost:8080`

---

## 📁 Project Structure

```
EduCore/
├── 📄 HTML Files
│   ├── index.html           # Login/Home page
│   ├── dashboard.html       # Main dashboard
│   ├── students.html        # Student management
│   ├── attendance.html      # Attendance tracking
│   ├── library.html         # Library system
│   └── reports.html         # Analytics & reports
│
├── 🎨 CSS Files
│   ├── global.css           # Global styles & theme
│   ├── dashboard.css        # Dashboard specific styles
│   └── login.css            # Login page styles
│
├── 📝 JavaScript Files
│   ├── index.html           # Entry point
│   ├── login.js             # Authentication logic
│   ├── dashboard.js         # Dashboard functionality
│   ├── student.js           # Student module
│   ├── attendance.js        # Attendance tracking
│   ├── library.js           # Library management
│   ├── report.js            # Analytics & reporting
│   ├── particles.js         # Background animations
│   └── utils.js             # Shared utilities
│
├── ⚙️ Configuration
│   ├── package.json         # NPM dependencies
│   ├── setup.bat            # Windows setup script
│   ├── setup.sh             # Linux/macOS setup script
│   ├── .gitignore           # Git ignore patterns
│   ├── SETUP.md             # Detailed setup guide
│   └── README.md            # This file
```

---

## 🎯 Features

### Student Management
- ✅ Add, edit, delete student records
- ✅ Department-wise organization
- ✅ Student information storage
- ✅ Search functionality

### Attendance Tracking
- ✅ Mark daily attendance
- ✅ Attendance percentage calculation
- ✅ Monthly attendance reports
- ✅ Individual student reports

### Library Management
- ✅ Book inventory management
- ✅ Issue/Return tracking
- ✅ Fine calculation system
- ✅ Book availability status

### Analytics & Reports
- ✅ Department-wise statistics
- ✅ Attendance trends
- ✅ Category distribution
- ✅ Fine collection reports
- ✅ Overall system statistics

### User Interface
- ✅ Modern, responsive design
- ✅ Dark/Light theme support
- ✅ Animated background effects
- ✅ Toast notifications
- ✅ Mobile-friendly layout

### Data Management
- ✅ Local storage persistence
- ✅ Export functionality (via reports)
- ✅ Real-time calculations
- ✅ Session management

---

## 🌐 Browser Support

| Browser | Status | Version |
|---------|--------|---------|
| Chrome/Edge | ✅ Supported | Latest |
| Firefox | ✅ Supported | Latest |
| Safari | ✅ Supported | Latest |
| IE 11 | ❌ Not Supported | - |

---

## 🔧 Troubleshooting

### Issue: "Port already in use"
**Solution:**
- Change port in command or package.json
- `npm run dev` uses port 3000
- Kill the process using port 8080 or use a different port

### Issue: CORS errors in browser console
**Solution:**
- Use `npm start` (includes CORS headers)
- Avoid using `file://` protocol
- Use a proper web server

### Issue: Data not persisting/localStorage errors
**Solution:**
- Check if localStorage is enabled in browser settings
- Try in a different browser
- Check browser console for errors (F12)

### Issue: Styles not loading (CSS missing)
**Solution:**
- Ensure CSS files are in the same directory
- Check file paths are relative (not absolute)
- Clear browser cache (Ctrl+Shift+Del)
- Check browser console for 404 errors

### Issue: Blank page or JavaScript errors
**Solution:**
- Open browser developer console (F12)
- Check for JavaScript errors
- Verify all script tags have correct file paths
- Check Network tab for failed requests

---

## 🛠️ Development

### Edit Files
- All HTML files are in the root directory
- CSS files: `*.css` files
- JavaScript files: `*.js` files
- No build process required - changes reflect immediately

### Clear Local Storage (Reset Data)
Open browser console (F12) and run:
```javascript
localStorage.clear();
location.reload();
```

### Access Stored Data
Open browser console (F12) and run:
```javascript
// View all stored keys
Object.keys(localStorage)

// View specific data
JSON.parse(localStorage.getItem('students'))
JSON.parse(localStorage.getItem('books'))
JSON.parse(localStorage.getItem('attendance'))
```

---

## 📝 Notes

- **Data Storage:** All data is stored in browser's localStorage (device-specific)
- **No Backend:** This is a frontend-only application
- **No Database:** Data persists only in the browser
- **Single User:** Not designed for multi-user scenarios

---

## 📊 Sample Credentials

No authentication required in current version - simply click "Login" to access the dashboard.

---

## 📞 Support & Issues

### Common Issues Checklist:
- ✅ Correct Node.js version installed?
- ✅ Terminal restarted after Node.js installation?
- ✅ Correct file paths being used?
- ✅ Browser cache cleared?
- ✅ JavaScript enabled in browser?
- ✅ Checked browser console (F12)?

### Debug Steps:
1. Open browser console: F12
2. Check for errors in Console tab
3. Check Network tab for failed requests
4. Verify server is running
5. Check that all files exist in the directory

---

## 🎓 Using the Application

1. **Login:** Click "Login" button to enter the system
2. **Dashboard:** View overall statistics
3. **Students:** Manage student records
4. **Attendance:** Track daily attendance
5. **Library:** Manage books and issues
6. **Reports:** View analytics and statistics

---

## 📄 License

This project is provided as-is for educational purposes.

---

## 🎨 Customization

You can easily customize:
- Colors: Edit CSS files (`*.css`)
- Text/Content: Edit HTML files (`*.html`)
- Functionality: Edit JavaScript files (`*.js`)
- Company name/logo: Update HTML and CSS

---

**Last Updated:** May 2026
**Version:** 1.0.0
