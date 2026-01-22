# 🎨 NewsVista CSS Best Practices & Guidelines

## Quick Reference Guide

### CSS Variables (Use these!)
```css
:root {
  /* Colors */
  --primary: #6366f1;
  --secondary: #a855f7;
  --accent: #ec4899;
  --success: #10b981;
  --danger: #ef4444;
  
  /* Spacing */
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  
  /* Radius */
  --radius-lg: 0.75rem;
  --radius-2xl: 1.5rem;
  
  /* Shadows */
  --shadow-md: 0 4px 12px -2px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 12px 24px -4px rgba(0, 0, 0, 0.12);
  
  /* Transitions */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## Common Patterns

### Gradient Button
```css
.btn-primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  box-shadow: 0 4px 15px -2px rgba(99, 102, 241, 0.2);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px -4px rgba(99, 102, 241, 0.35);
}
```

### Gradient Text
```css
.gradient-text {
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Card Lift on Hover
```css
.card {
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

.card:hover {
  transform: translateY(-12px);
  box-shadow: 0 24px 48px rgba(99, 102, 241, 0.2);
}
```

### Glassmorphism
```css
.glass {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--radius-2xl);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}
```

### Focus State (Accessibility)
```css
input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
}
```

### Responsive Grid
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
```

### Skeleton Loader
```css
@keyframes skeletonPulse {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.skeleton {
  background: linear-gradient(
    90deg,
    #f1f5f9 0%,
    #ffffff 50%,
    #f1f5f9 100%
  );
  background-size: 1000px 100%;
  animation: skeletonPulse 2s infinite;
}
```

### Multi-line Text Truncation
```css
.card-title {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

---

## Animation Timing Guide

### When to Use Each Duration

| Duration | Use Case | Examples |
|----------|----------|----------|
| 150ms (fast) | Quick feedback | Hover states, focus changes |
| 250ms (normal) | Standard transition | Card transforms, color changes |
| 350ms (slow) | Page transitions | Page load, modal open |
| 500-600ms | Complex animations | Cascading, staggered items |

### Easing Functions
```css
/* Cubic Bezier: (x1, y1, x2, y2) */
cubic-bezier(0.4, 0, 0.2, 1);  /* ease-out - snappy, natural */
cubic-bezier(0.4, 0, 1, 1);    /* ease-in-out - smooth */
cubic-bezier(0.17, 0.67, 0.83, 0.67); /* ease - universal */
```

---

## Color Usage Guide

### Primary Color (Blue)
```css
--primary: #6366f1;           /* Default */
--primary-dark: #4f46e5;      /* Hover, active */
--primary-light: #818cf8;     /* Disabled, light */
```
**Use for**: Main buttons, links, active states, key CTAs

### Secondary Color (Purple)
```css
--secondary: #a855f7;         /* Default */
--secondary-light: #d8b4fe;   /* Light variant */
```
**Use for**: Secondary buttons, accents, gradient combinations

### Accent Color (Pink)
```css
--accent: #ec4899;            /* Default */
--accent-light: #f472b6;      /* Light variant */
```
**Use for**: Highlights, special features, call-to-action accents

### Semantic Colors
```css
--success: #10b981;           /* Confirmations, success */
--danger: #ef4444;            /* Errors, deletions */
--warning: #f59e0b;           /* Warnings, alerts */
--info: #06b6d4;              /* Information messages */
```

---

## Shadow System

### When to Use Each Shadow Level

```css
/* Subtle elements, inputs */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

/* Regular cards, buttons */
--shadow-md: 0 4px 12px -2px rgba(0, 0, 0, 0.08);

/* Hover states, dropdowns */
--shadow-lg: 0 12px 24px -4px rgba(0, 0, 0, 0.12);

/* Modals, float effects */
--shadow-xl: 0 20px 40px -8px rgba(0, 0, 0, 0.15);

/* Maximum elevation */
--shadow-2xl: 0 30px 60px -12px rgba(0, 0, 0, 0.2);

/* Glow effects for brand colors */
--shadow-glow-primary: 0 0 40px rgba(99, 102, 241, 0.25);
--shadow-glow-secondary: 0 0 40px rgba(168, 85, 247, 0.25);
```

---

## Spacing System

### Base Unit: 0.5rem (8px)

```
--spacing-xs: 0.25rem (4px)
--spacing-sm: 0.5rem (8px)
--spacing-md: 1rem (16px)
--spacing-lg: 1.5rem (24px)
--spacing-xl: 2rem (32px)
--spacing-2xl: 3rem (48px)
--spacing-3xl: 4rem (64px)
```

### Usage Patterns
```css
/* Padding inside cards */
.card {
  padding: var(--spacing-xl);  /* 32px all sides */
}

/* Margin between sections */
.section {
  margin-bottom: var(--spacing-2xl);  /* 48px below */
}

/* Gap between grid items */
.grid {
  gap: var(--spacing-xl);  /* 32px between items */
}

/* Button padding */
.btn {
  padding: var(--spacing-md) var(--spacing-lg);  /* vertical horiz */
}
```

---

## Responsive Design

### Mobile First Approach

```css
/* Mobile first - styles for small screens */
.component {
  padding: var(--spacing-lg);
  font-size: 1rem;
}

/* Tablet and up */
@media (min-width: 768px) {
  .component {
    padding: var(--spacing-2xl);
    font-size: 1.125rem;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .component {
    padding: var(--spacing-3xl);
    font-size: 1.25rem;
  }
}
```

### Breakpoints Used
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: ≥ 1024px

---

## Typography Scale

### Font Sizes

```css
h1 { font-size: 2.5rem; }     /* 40px */
h2 { font-size: 2rem; }        /* 32px */
h3 { font-size: 1.5rem; }      /* 24px */
h4 { font-size: 1.25rem; }     /* 20px */
h5 { font-size: 1.125rem; }    /* 18px */
h6 { font-size: 1rem; }        /* 16px */

body { font-size: 1rem; }       /* 16px - base */
small { font-size: 0.875rem; }  /* 14px */
.meta { font-size: 0.75rem; }   /* 12px */
```

### Font Weights

```css
/* Thin/Light - not recommended */
font-weight: 300;  /* Light - use sparingly */
font-weight: 400;  /* Normal - body text */
font-weight: 500;  /* Medium - UI labels */
font-weight: 600;  /* Semibold - badges, small headers */
font-weight: 700;  /* Bold - headers, emphasis */
font-weight: 800;  /* Extrabold - hero titles */
font-weight: 900;  /* Black - maximum impact */
```

### Line Height

```css
h1, h2, h3 { line-height: 1.2; }   /* Tight for headings */
p, body { line-height: 1.6; }      /* Relaxed for reading */
.meta { line-height: 1.4; }        /* Medium for small text */
```

---

## Performance Tips

### ✅ DO's

```css
/* Use transform for animations (GPU accelerated) */
.element:hover {
  transform: translateY(-4px);
}

/* Use opacity for fading (GPU accelerated) */
.fade {
  opacity: 0;
  animation: fadeIn 0.3s ease-out forwards;
}

/* Use CSS variables for theming */
:root {
  --primary: #6366f1;
}
.btn { background: var(--primary); }

/* Minimize repaints with transition optimization */
.card {
  will-change: transform;
  transition: transform var(--transition-normal);
}
```

### ❌ DON'Ts

```css
/* Avoid animating layout properties */
.element:hover {
  width: 200px;  /* Bad - causes layout recalc */
  height: 200px; /* Bad - causes layout recalc */
}

/* Avoid box-shadow animations */
.element {
  animation: shadowChange 0.3s;  /* Performance hit */
}

/* Avoid multiple transitions on different properties */
.element {
  transition: all 0.3s;  /* Too broad */
}

/* Avoid complex selectors */
div > section > article .card:hover > p { }  /* Too specific */
```

---

## Debugging Tips

### Check Performance
```css
/* Add background to see repaint areas */
* {
  background: rgba(0, 255, 0, 0.1);
}

/* Highlight focus states */
*:focus {
  outline: 3px solid red;
}

/* Check spacing with borders */
.card {
  border: 1px solid red;
}
```

### Browser DevTools
1. **Inspect Element**: Right-click > Inspect
2. **Computed Styles**: See what CSS is applied
3. **Performance**: Record animation performance
4. **Accessibility**: Check contrast and focus

### Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Gradient text not working | Use `-webkit-background-clip` and `-webkit-text-fill-color` |
| Blur effect not working | Ensure element has children to blur or use `backdrop-filter` |
| Transform not working | Check z-index and position stacking context |
| Animation stuttering | Use `transform` instead of position properties |
| Colors look off | Check color space (sRGB vs P3) |

---

## Advanced Patterns

### Cascading Animation
```css
.card {
  animation: slideUp 0.6s ease-out;
}

.card:nth-child(1) { animation-delay: 0s; }
.card:nth-child(2) { animation-delay: 0.1s; }
.card:nth-child(3) { animation-delay: 0.2s; }
/* etc. */
```

### Conditional Styling
```css
/* Dark theme support */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-white: #1a1a2e;
    --text-dark: #f0f0f0;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

### Responsive Typography
```css
h1 {
  font-size: clamp(1.5rem, 5vw, 3rem);
  /* min, preferred, max */
}
```

---

## Testing Checklist

- [ ] Tested on Chrome, Firefox, Safari, Edge
- [ ] Mobile responsiveness checked
- [ ] Keyboard navigation works
- [ ] Focus states visible
- [ ] Color contrast meets WCAG AA
- [ ] Animations don't exceed 2s
- [ ] No animation on page load (unless subtle fade)
- [ ] Touch targets ≥ 44px
- [ ] Images optimized for web
- [ ] Lighthouse score > 90

---

## Quick Commands

### View CSS Variables
```javascript
// In browser console
getComputedStyle(document.documentElement)
```

### Check Animation Performance
```javascript
// Enable paint timing
performance.mark('animation-start');
// ... do animation ...
performance.mark('animation-end');
performance.measure('animation', 'animation-start', 'animation-end');
```

---

**Happy Styling! 🎨**

For more details, refer to `PREMIUM_UI_UX_DESIGN.md`
