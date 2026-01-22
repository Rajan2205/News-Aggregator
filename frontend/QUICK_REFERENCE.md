# 🎨 NewsVista - Quick Reference Guide

## Instant Lookup for Common Tasks

---

## 🎯 Color Quick Reference

### Primary Blue
```css
Primary: #6366f1
Dark: #4f46e5
Light: #818cf8
Gradient: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
```
**Usage**: Main buttons, links, active states, primary actions

### Secondary Purple
```css
Secondary: #a855f7
Light: #d8b4fe
Gradient: linear-gradient(135deg, #a855f7 0%, #d8b4fe 100%);
```
**Usage**: Secondary buttons, accent elements, combinations

### Accent Pink
```css
Accent: #ec4899
Light: #f472b6
Gradient: linear-gradient(135deg, #ec4899 0%, #f472b6 100%);
```
**Usage**: Highlights, special features, CTAs

---

## 🎬 Common Animation Snippets

### Card Hover Lift
```css
.card:hover {
  transform: translateY(-12px);
  box-shadow: 0 24px 48px rgba(99, 102, 241, 0.2);
  transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Button Hover
```css
.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px rgba(99, 102, 241, 0.35);
  transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Fade In
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.element {
  animation: fadeIn 600ms ease-out;
}
```

### Slide Up
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.element {
  animation: slideUp 600ms ease-out;
}
```

### Loading Pulse
```css
@keyframes skeletonPulse {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.skeleton {
  background: linear-gradient(90deg, #f1f5f9 0%, #fff 50%, #f1f5f9 100%);
  background-size: 1000px 100%;
  animation: skeletonPulse 2s infinite;
}
```

---

## 🔘 Button Templates

### Primary Gradient Button
```css
.btn-primary {
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  color: white;
  padding: 16px 32px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.2);
  transition: all 150ms ease-out;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px rgba(99, 102, 241, 0.35);
}
```

### Outline Button
```css
.btn-outline {
  background: transparent;
  border: 2px solid #6366f1;
  color: #6366f1;
  padding: 14px 30px;
  border-radius: 16px;
  transition: all 150ms ease-out;
}

.btn-outline:hover {
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  color: white;
  transform: translateY(-3px);
}
```

### Ghost Button
```css
.btn-ghost {
  background: transparent;
  color: #6366f1;
  padding: 16px 32px;
  transition: all 150ms ease-out;
}

.btn-ghost:hover {
  background: rgba(99, 102, 241, 0.1);
  transform: translateY(-2px);
}
```

---

## 📱 Component Templates

### Premium Card
```css
.card {
  background: white;
  border-radius: 24px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  padding: 32px;
  transition: all 250ms ease-out;
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.card:hover {
  transform: translateY(-12px);
  box-shadow: 0 24px 48px rgba(99, 102, 241, 0.2);
  border-color: rgba(99, 102, 241, 0.1);
}
```

### Gradient Badge
```css
.badge {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.12) 100%);
  color: #6366f1;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: 1px solid rgba(99, 102, 241, 0.2);
}
```

### Glassmorphic Element
```css
.glass {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}
```

---

## 🎨 Gradient Templates

### Blue-Purple-Pink (Hero)
```css
background: linear-gradient(135deg, 
  #6366f1 0%, 
  #a855f7 50%, 
  #ec4899 100%);
```

### Soft Background
```css
background: linear-gradient(135deg,
  rgba(99, 102, 241, 0.1) 0%,
  rgba(168, 85, 247, 0.1) 50%,
  rgba(236, 72, 153, 0.1) 100%);
```

### Radial Glow
```css
background: radial-gradient(
  circle at 50% 50%,
  rgba(99, 102, 241, 0.15) 0%,
  transparent 70%);
```

### Text Gradient
```css
background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

---

## 🎯 Spacing Cheat Sheet

```css
/* For: Cards, sections */
var(--spacing-xl): 32px

/* For: Content padding */
var(--spacing-lg): 24px

/* For: Between items */
var(--spacing-md): 16px

/* For: Small gaps */
var(--spacing-sm): 8px

/* For: Components */
var(--spacing-xs): 4px
```

---

## 📐 Radius Options

```css
var(--radius-sm): 6px       /* Badges, small elements */
var(--radius-md): 8px       /* Input fields */
var(--radius-lg): 12px      /* Medium elements */
var(--radius-xl): 16px      /* Buttons, regular elements */
var(--radius-2xl): 24px     /* Cards, large components */
var(--radius-3xl): 32px     /* Hero sections */
```

---

## ⏱️ Timing Cheat Sheet

```css
/* Hover effects - quick response */
var(--transition-fast): 150ms

/* Color/property changes - smooth */
var(--transition-normal): 250ms

/* Page transitions - deliberate */
var(--transition-slow): 350ms

/* Complex animations */
Duration: 500-600ms
```

---

## 🔍 Shadow Reference

```css
/* Subtle */
box-shadow: var(--shadow-sm);

/* Regular cards */
box-shadow: var(--shadow-md);

/* Hover states */
box-shadow: var(--shadow-lg);

/* Floating elements */
box-shadow: var(--shadow-xl);

/* Maximum elevation */
box-shadow: var(--shadow-2xl);

/* Accent glow */
box-shadow: var(--shadow-glow-primary);
```

---

## 📋 Form Input Template

```css
input, textarea, select {
  border: 2px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px;
  background: linear-gradient(135deg, 
    rgba(99, 102, 241, 0.02) 0%,
    rgba(99, 102, 241, 0.05) 100%);
  transition: all 250ms ease-out;
}

input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
  background: linear-gradient(135deg,
    rgba(99, 102, 241, 0.08) 0%,
    rgba(99, 102, 241, 0.12) 100%);
}
```

---

## 🎭 Alert/Message Templates

### Success Alert
```css
.alert-success {
  background: linear-gradient(135deg,
    rgba(16, 185, 129, 0.08) 0%,
    rgba(16, 185, 129, 0.04) 100%);
  color: #065f46;
  border-left: 4px solid #10b981;
}
```

### Error Alert
```css
.alert-error {
  background: linear-gradient(135deg,
    rgba(239, 68, 68, 0.08) 0%,
    rgba(239, 68, 68, 0.04) 100%);
  color: #7f1d1d;
  border-left: 4px solid #ef4444;
}
```

### Info Alert
```css
.alert-info {
  background: linear-gradient(135deg,
    rgba(6, 182, 212, 0.08) 0%,
    rgba(6, 182, 212, 0.04) 100%);
  color: #164e63;
  border-left: 4px solid #06b6d4;
}
```

---

## 🔗 Responsive Grid Template

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
```

---

## 🚀 Performance Tips Quick List

✅ Use `transform` for animations (GPU-accelerated)  
✅ Use `opacity` for fading (GPU-accelerated)  
✅ Use CSS variables for values  
✅ Avoid animating layout properties  
✅ Use `will-change` sparingly  
✅ Use `cubic-bezier(0.4, 0, 0.2, 1)` for animations  
✅ Minimize repaints with transitions  

❌ Don't use `all` in transitions  
❌ Don't animate width/height  
❌ Don't create complex selectors  
❌ Don't use inline styles  
❌ Don't animate on page load  

---

## 🧪 Testing Checklist Mini

- [ ] Chrome browser ✓
- [ ] Firefox browser ✓
- [ ] Mobile view ✓
- [ ] Tablet view ✓
- [ ] Hover states work ✓
- [ ] Focus states visible ✓
- [ ] Animations smooth ✓
- [ ] Colors correct ✓
- [ ] Text readable ✓
- [ ] Links working ✓

---

## 📚 Where to Find Things

| Need | Location |
|------|----------|
| Colors | `:root` in `global.css` |
| Animations | `@keyframes` in component CSS |
| Spacing | `--spacing-*` variables |
| Shadows | `--shadow-*` variables |
| Button styles | `.btn-*` classes |
| Responsive | `@media (max-width: 768px)` |
| Transitions | `--transition-*` variables |
| Card style | `.card` or `.news-card` |

---

## 🆘 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Gradient text not showing | Use `-webkit-background-clip: text` |
| Hover effect lagging | Use `transform` instead of `top/left` |
| Colors look washed out | Check on actual device (not just browser) |
| Animations too fast | Increase duration to 250ms+ |
| Focus state not visible | Check color contrast |
| Mobile looks wrong | Check `@media (max-width: 768px)` rules |

---

## 💡 Pro Tips

1. **Always use CSS variables** - Easier to maintain, consistent theming
2. **Mobile first** - Start with mobile styles, add desktop with media queries
3. **Group related styles** - Keep animations, hover states, responsive rules together
4. **Use descriptive names** - `.card-hover-effect` better than `.transition`
5. **Test on real devices** - Browser emulation isn't always accurate
6. **Check performance** - Use Chrome DevTools Performance tab
7. **Accessibility first** - Test keyboard navigation and screen readers

---

## 🎓 Key Principles

1. **Consistency** - Use the same colors, spacing, transitions everywhere
2. **Feedback** - Every interaction should provide visual feedback
3. **Hierarchy** - Use size, weight, color to guide attention
4. **Whitespace** - Don't overcrowd, let elements breathe
5. **Simplicity** - Less is more, avoid cluttering
6. **Performance** - Smooth animations = happy users
7. **Accessibility** - Design for everyone

---

**Happy Coding! 🚀**

*For detailed guides, see PREMIUM_UI_UX_DESIGN.md or CSS_BEST_PRACTICES.md*
