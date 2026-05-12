# 🎬 Animation Quick Reference

## Animation Classes Quick Guide

### Basic Usage

```html
<!-- Fade in on load -->
<div class="animate-fade">Fade effect</div>

<!-- Slide up on load -->
<div class="animate-slide-up">Slide up</div>

<!-- Slide down on load -->
<div class="animate-slide-down">Slide down</div>

<!-- Slide left on load -->
<div class="animate-slide-left">Slide left</div>

<!-- Slide right on load -->
<div class="animate-slide-right">Slide right</div>

<!-- Scale up on load -->
<div class="animate-scale">Scale up</div>

<!-- Continuous floating -->
<div class="animate-float">Floats up and down</div>

<!-- Continuous bouncing -->
<div class="animate-bounce">Bounces</div>

<!-- Continuous spinning -->
<div class="animate-spin">Spinning icon</div>

<!-- Continuous pulsing -->
<div class="animate-pulse">Pulsing opacity</div>

<!-- Continuous glowing -->
<div class="animate-glow">Glowing element</div>

<!-- Attention-grabbing shake -->
<div class="animate-shake">Shakes side to side</div>

<!-- Wave motion -->
<div class="animate-wave">Waves up and down</div>

<!-- Breathing effect -->
<div class="animate-breathe">Breathing scale</div>
```

---

## Animation Delays

Add delays to stagger animations:

```html
<!-- No delay (default) -->
<div class="animate-slide-up">Starts immediately</div>

<!-- 0.1 second delay -->
<div class="animate-slide-up delay-100">Delayed by 0.1s</div>

<!-- 0.2 second delay -->
<div class="animate-slide-up delay-200">Delayed by 0.2s</div>

<!-- 0.3 second delay -->
<div class="animate-slide-up delay-300">Delayed by 0.3s</div>

<!-- 0.4 second delay -->
<div class="animate-slide-up delay-400">Delayed by 0.4s</div>

<!-- 0.5 second delay -->
<div class="animate-slide-up delay-500">Delayed by 0.5s</div>
```

---

## Icon Animations

```html
<!-- Rotating icon on hover -->
<button class="glass-btn">
  <span class="icon-rotate">
    <svg><!-- icon --></svg>
  </span>
  Click me
</button>

<!-- Bouncing icon on hover -->
<div class="icon-bounce">
  <svg><!-- icon --></svg>
</div>

<!-- Glowing icon on hover -->
<div class="icon-glow">
  <svg><!-- icon --></svg>
</div>
```

---

## List/Grid Stagger Pattern

```html
<!-- Navigation items - auto stagger -->
<nav class="sidebar-nav">
  <a class="nav-item">Item 1</a>  <!-- 0.1s delay (auto) -->
  <a class="nav-item">Item 2</a>  <!-- 0.15s delay (auto) -->
  <a class="nav-item">Item 3</a>  <!-- 0.2s delay (auto) -->
  <a class="nav-item">Item 4</a>  <!-- 0.25s delay (auto) -->
</nav>

<!-- Stat cards - auto stagger -->
<div class="dashboard-stats">
  <div class="stat-widget">Card 1</div>  <!-- 0.2s delay (auto) -->
  <div class="stat-widget">Card 2</div>  <!-- 0.3s delay (auto) -->
  <div class="stat-widget">Card 3</div>  <!-- 0.4s delay (auto) -->
  <div class="stat-widget">Card 4</div>  <!-- 0.5s delay (auto) -->
</div>

<!-- Table rows - auto stagger -->
<table class="glass-table">
  <tbody>
    <tr>Row 1</tr>  <!-- 0.1s delay (auto) -->
    <tr>Row 2</tr>  <!-- 0.15s delay (auto) -->
    <tr>Row 3</tr>  <!-- 0.2s delay (auto) -->
    <tr>Row 4</tr>  <!-- 0.25s delay (auto) -->
    <tr>Row 5</tr>  <!-- 0.3s delay (auto) -->
  </tbody>
</table>

<!-- Feature pills - auto stagger -->
<div class="feature-pills">
  <div class="pill">Feature 1</div>  <!-- 0.4s delay (auto) -->
  <div class="pill">Feature 2</div>  <!-- 0.5s delay (auto) -->
  <div class="pill">Feature 3</div>  <!-- 0.6s delay (auto) -->
  <div class="pill">Feature 4</div>  <!-- 0.7s delay (auto) -->
</div>
```

---

## Button Animations

```html
<!-- Primary button with glow on hover -->
<button class="glass-btn primary">
  <span class="icon-rotate">➕</span>
  Add Student
</button>

<!-- Success button with glow on hover -->
<button class="glass-btn success">
  <span class="icon-rotate">✓</span>
  Confirm
</button>

<!-- Danger button with glow on hover -->
<button class="glass-btn danger">
  <span class="icon-rotate">✕</span>
  Delete
</button>

<!-- Warning button with glow on hover -->
<button class="glass-btn warning">
  <span class="icon-rotate">⚠</span>
  Alert
</button>
```

---

## Form Element Animations

```html
<!-- Form group - slides up on load -->
<div class="form-group">
  <label class="form-label">Student Name</label>
  <div class="input-wrap">
    <svg class="input-icon"><!-- icon --></svg>
    <input class="glass-input" placeholder="Enter name">
  </div>
</div>

<!-- Multiple form groups with stagger -->
<div class="form-group delay-100">
  <label class="form-label">Roll Number</label>
  <input class="glass-input" placeholder="Enter roll number">
</div>

<div class="form-group delay-200">
  <label class="form-label">Department</label>
  <select class="glass-select">
    <option>CS</option>
    <option>IT</option>
  </select>
</div>

<div class="form-group delay-300">
  <label class="form-label">Attendance %</label>
  <input class="glass-input" placeholder="Enter percentage">
</div>
```

---

## Card Animations

```html
<!-- Glass card - slides up on load -->
<div class="glass-card animate-slide-up">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>

<!-- Multiple cards with stagger -->
<div class="glass-card animate-slide-up delay-100">Card 1</div>
<div class="glass-card animate-slide-up delay-200">Card 2</div>
<div class="glass-card animate-slide-up delay-300">Card 3</div>
```

---

## Badge Animations

```html
<!-- Green badge with animation -->
<span class="badge green animate-slide-up">Active</span>

<!-- Blue badge -->
<span class="badge blue animate-slide-up delay-100">Pending</span>

<!-- Red badge -->
<span class="badge red animate-slide-up delay-200">Inactive</span>

<!-- Orange badge -->
<span class="badge orange animate-slide-up delay-300">On Hold</span>

<!-- Teal badge -->
<span class="badge teal animate-slide-up delay-400">Verified</span>
```

---

## Modal Animations

```html
<!-- Modal overlay - fades in -->
<div class="modal-overlay active">
  <!-- Modal box - slides up -->
  <div class="modal-box">
    <div class="modal-header">
      <h2 class="modal-title">Add Student</h2>
      <button class="modal-close">✕</button>
    </div>
    <div>
      <!-- Form content with stagger -->
      <div class="form-group delay-100">...</div>
      <div class="form-group delay-200">...</div>
      <div class="form-group delay-300">...</div>
    </div>
  </div>
</div>
```

---

## Toast Animations

```html
<!-- Toast container (auto slides in from right) -->
<div class="toast-container">
  <!-- Success toast -->
  <div class="toast success">
    ✓ Student added successfully
  </div>

  <!-- Error toast -->
  <div class="toast error">
    ✕ Error adding student
  </div>

  <!-- Warning toast -->
  <div class="toast warning">
    ⚠ Please verify information
  </div>
</div>
```

---

## Table Animations

```html
<!-- Table with auto row stagger -->
<div class="glass-table-wrap">
  <table class="glass-table">
    <thead>
      <tr>
        <th>Roll No</th>
        <th>Name</th>
        <th>Attendance</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr><!-- auto 0.1s delay --></tr>
      <tr><!-- auto 0.15s delay --></tr>
      <tr><!-- auto 0.2s delay --></tr>
      <tr><!-- auto 0.25s delay --></tr>
    </tbody>
  </table>
</div>
```

---

## Combined Effect Example

```html
<!-- Complex animated card with multiple effects -->
<div class="glass-card animate-slide-up delay-200">
  <!-- Header animates with stagger -->
  <div class="modal-header animate-slide-up delay-100">
    <h3 class="modal-title">Student Report</h3>
  </div>

  <!-- Form with staggered inputs -->
  <div class="form-group delay-200">
    <label class="form-label">Name</label>
    <input class="glass-input" placeholder="Enter name">
  </div>

  <!-- Badges with stagger -->
  <div class="badge green animate-slide-up delay-300">Active</div>
  <div class="badge blue animate-slide-up delay-400">Verified</div>

  <!-- Button with icon animation -->
  <button class="glass-btn primary">
    <span class="icon-rotate">➕</span>
    Add Record
  </button>
</div>
```

---

## Animation Timing Guide

| Duration | Use Case | Example |
|----------|----------|---------|
| **0.3s** | Quick hover effects | Button hover |
| **0.5s** | Page element entry | Modal appear |
| **0.6s** | Form field entry | Input fields |
| **0.8s** | Card animations | Glass cards |
| **1s** | Icon rotation | Spinning icon |
| **2s** | Continuous effects | Pulse, glow |
| **3s** | Slow effects | Float, breathe |
| **15s** | Background effects | Blob animation |

---

## CSS Custom Properties

Create custom animations using CSS variables:

```css
/* Custom animation timing */
:root {
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-spring: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Use in your styles */
.my-element {
  transition: var(--transition);
}

.my-element:hover {
  animation: slideInUp 0.8s var(--transition-spring);
}
```

---

## Performance Tips

✅ **Do:**
- Use `transform` for animations (GPU accelerated)
- Use `opacity` changes
- Combine with `transition` for smooth effects
- Limit animations to key interactions

❌ **Don't:**
- Animate `width`, `height` properties
- Use `position: absolute` changes
- Animate `background-color` excessively
- Create too many simultaneous animations

---

## Accessibility Considerations

```html
<!-- Respect prefers-reduced-motion -->
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

<!-- Use semantic HTML for animations -->
<button class="glass-btn primary">
  <span class="icon-bounce">✓</span>
  Confirm
</button>
```

---

## Quick Copy-Paste Templates

### Template 1: Animated List
```html
<ul class="nav-item">
  <li class="nav-item">Item 1</li>
  <li class="nav-item">Item 2</li>
  <li class="nav-item">Item 3</li>
</ul>
<!-- Automatically staggered! -->
```

### Template 2: Animated Grid
```html
<div class="dashboard-stats">
  <div class="stat-widget">Card 1</div>
  <div class="stat-widget">Card 2</div>
  <div class="stat-widget">Card 3</div>
  <div class="stat-widget">Card 4</div>
</div>
<!-- Automatically staggered! -->
```

### Template 3: Animated Form
```html
<form>
  <div class="form-group delay-100">
    <label class="form-label">Field 1</label>
    <input class="glass-input">
  </div>
  <div class="form-group delay-200">
    <label class="form-label">Field 2</label>
    <input class="glass-input">
  </div>
  <button class="glass-btn primary">Submit</button>
</form>
```

---

For more details, see **CSS_ENHANCEMENTS.md**
