# EduCore - Setup Instructions

## Project Overview
This is a front-end student management system with HTML, CSS, and JavaScript.

## System Requirements

### Option 1: Using Node.js (Recommended)
- **Node.js** v16 or higher (includes npm)
- Download from: https://nodejs.org/

### Option 2: Using Python (Alternative)
- **Python** 3.6 or higher

### Option 3: Using Other Web Servers
- Any static web server (Live Server, http-server, etc.)

## Installation & Setup

### For Node.js Users:

1. **Install Node.js:**
   - Download from https://nodejs.org/
   - Run the installer and follow the setup wizard
   - Restart your terminal after installation

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm start
   ```
   - Opens on `http://localhost:8080`

4. **Alternative - Live Server (with file watching):**
   ```bash
   npm run serve
   ```
   - Opens on `http://localhost:8080`

### For Python Users:

1. **Start Simple HTTP Server:**
   ```bash
   python -m http.server 8080
   ```
   - Opens on `http://localhost:8080`

2. **Using Python 2 (older versions):**
   ```bash
   python -m SimpleHTTPServer 8080
   ```

### For VS Code Users:

1. **Install Live Server Extension:**
   - Open Extensions (Ctrl+Shift+X)
   - Search for "Live Server" by Ritwick Dey
   - Click Install

2. **Use It:**
   - Right-click `index.html` → "Open with Live Server"
   - Server starts automatically

## Project Structure

```
EduCore/
├── index.html           # Login page
├── dashboard.html       # Main dashboard
├── students.html        # Student management
├── attendance.html      # Attendance tracking
├── library.html         # Library management
├── reports.html         # Analytics & reports
│
├── login.js            # Login functionality
├── dashboard.js        # Dashboard logic
├── student.js          # Student module
├── attendance.js       # Attendance module
├── library.js          # Library module
├── report.js           # Reports module
├── utils.js            # Shared utilities
├── particles.js        # Background particles
│
├── global.css          # Global styles
├── dashboard.css       # Dashboard styles
├── login.css           # Login styles
│
└── package.json        # NPM dependencies
```

## Features

- **Student Management:** Add, edit, delete student records
- **Attendance Tracking:** Mark and track attendance
- **Library System:** Manage book inventory and issues
- **Analytics:** View department reports and statistics
- **Responsive Design:** Works on desktop and tablet
- **Data Persistence:** Uses browser localStorage

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers

## Troubleshooting

### Port Already in Use
If port 8080 is busy, change it:
- Node: `npm run dev` (runs on port 3000)
- Python: `python -m http.server 3000`

### CORS Issues
If you get CORS errors:
- Use `npm start` (includes CORS headers)
- Or use a proper web server instead of file:// protocol

### Data Not Saving
- Ensure localStorage is enabled in your browser
- Check browser console for errors (F12)

## Next Steps

1. Open `http://localhost:8080` in your browser
2. Test login functionality
3. Explore all modules
4. Check console (F12) for any errors

## Support

For issues or questions, check:
- Browser console errors (F12)
- Network tab for failed requests
- localStorage data in Application tab (F12)
