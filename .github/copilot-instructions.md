# Copilot Instructions for Responsive Portfolio Website

## Project Overview
A **static, single-page portfolio website** showcasing an undergraduate Computer Science student's skills, projects, and background. No build tools or frameworks—pure HTML5, CSS3, and vanilla JavaScript with jQuery.

**Key Constraints:**
- No SSG, SSR, or build pipeline
- Static assets only (HTML → CSS/JS via CDN links)
- Responsive mobile-first design
- Lightweight dependencies: jQuery, Typed.js, Waypoints, OwlCarousel2

---

## Architecture & Data Flow

### HTML Structure Pattern
- **Semantic sections** by ID: `#home`, `#about`, `#services`, `#skills`, `#teams` (projects), `#contact`
- **Naming convention**: "teams" section actually displays projects (rename in content updates)
- **max-width container**: Consistent 1300px layout wrapper with padding adjustments for breakpoints
- **Lazy loading not used**: All assets load immediately; consider for performance if images increase

### CSS Architecture (No Preprocessor)
- **Mobile-first breakpoints** (See [style.css](style.css#L620)): 947px, 991px, 1104px, 690px, 500px
- **Color scheme**: Crimson accents (#crimson) on white/dark (#111) backgrounds
- **Typography**: Ubuntu (headings), Poppins (body) from Google Fonts
- **Responsive strategy**: Flexbox-based layouts; services grid adapts 3→2→1 columns
- **Reusable classes**: `.max-width`, `.column`, `.card`, `.box` for layout consistency

**Critical CSS patterns:**
- Sticky navbar on scroll: Toggle `.sticky` class to add background + reduce padding
- Skill bars: Width animated via CSS pseudo-element `::before` (see lines 467-481)
- Service/project cards: Hover scales content via `.box` transform
- No CSS-in-JS or Tailwind; maintain inline styles minimal

### JavaScript Flow (jQuery-based)
Main behaviors (See [script.js](script.js)):

1. **Sticky navbar** (scroll > 20px): Adds `.sticky` class to `.navbar`
2. **Scroll-up button** (scroll > 500px): Shows/hides `.scroll-up-btn`
3. **Menu toggle** (mobile): Toggles `.active` class on `.navbar .menu`
4. **Typing animation** (2 instances): `.typing` (hero), `.typing-2` (about) using **Typed.js**
5. **Owl Carousel** (projects): Responsive carousel with 1/2/3 items per viewport

**External dependencies:**
- `jquery-3.5.1.min.js`
- `typed.js` (v2.0.11)
- `waypoints` (v4.0.1) — loaded but **not actively used in current script**
- `owl.carousel.min.js` (v2.3.4)
- Font Awesome 5.15.3 icons

---

## Common Workflows

### Updating Content
1. **Hero/About typing text**: Modify `strings` array in Typed.js instances (lines 37-45)
2. **Skills bars**: Update percentages via `style.skills-content .right .{skill}::before { width: %; }`
3. **Project carousel**: Add/remove `.card` divs inside `.carousel.owl-carousel` container
4. **Contact form**: Form action is empty (`action="#"`); integrate backend endpoint if needed

### Mobile Responsiveness Checklist
- Test at breakpoints: 500px, 690px, 947px, 991px, 1104px
- Mobile menu: Verify `.active` toggle works; icon changes from ☰ to ✕
- Images: Ensure fixed heights/widths don't break on small screens (see `@media 690px`)
- Padding/margins: `.max-width` padding reduces from 80px (desktop) → 50px (tablet) → 23px (mobile)

### Adding New Sections
1. Add section with ID and `.max-width` container
2. Follow existing `.column` flexbox pattern for content
3. Add navigation link in `.navbar .menu`
4. Style using existing color palette (crimson accents, dark/light backgrounds)
5. Add responsive rules for breakpoints ≤ 947px

---

## Key Files & Responsibilities

| File | Purpose | Key Pattern |
|------|---------|------------|
| [index.html](index.html) | Semantic structure + CDN links | One section per major component; IDs match nav anchors |
| [style.css](style.css) | All styling + responsive rules | Mobile breakpoints at bottom; `:hover` + `.active` states |
| [script.js](script.js) | jQuery event handlers | `$(document).ready()` wrapper; addClass/toggleClass for state |
| [README.md](README.md) | Project overview | Links to CV, social profiles (update URLs as needed) |

---

## Code Conventions & Anti-Patterns

### ✅ Do's
- Use **semantic HTML5** tags (`<section>`, `<nav>`, `<footer>`)
- Leverage **CSS pseudo-elements** (`::before`, `::after`) for decorative elements
- Apply **consistent naming**: `.card`, `.box`, `.column`, `.text`, `.line` across sections
- Test viewport changes with browser DevTools; don't assume breakpoint coverage

### ❌ Don'ts
- Avoid CSS frameworks (Tailwind, Bootstrap); maintain custom CSS-only approach
- Don't hardcode colors; use crimson for accents throughout
- Avoid adding build tools (Webpack, Vite) without major project restructuring
- Don't modify Owl Carousel settings without testing responsive behavior
- Avoid inline styles; use CSS classes instead

---

## Performance & Optimization Notes

- **CDN latency**: Monitor Font Awesome, Typed.js load times; consider self-hosting if CDN is slow
- **No lazy loading yet**: Images in projects carousel load eagerly; optimize if adding 10+ projects
- **jQuery overhead**: Current usage is minimal; replace with vanilla JS only if eliminating jQuery entirely
- **Smooth scroll**: Disabled on scroll-up button click (line 21); re-enabled on menu nav (line 25) to avoid janky animation

---

## Deployment & Updates

- **Static hosting**: Deploy entire folder to GitHub Pages, Netlify, or Vercel (no backend needed)
- **CNAME file exists**: Check DNS configuration if using custom domain
- **Form handling**: Contact form has empty `action`; requires backend or service integration (e.g., Formspree, Netlify Forms)
- **Content updates**: Modify text directly in HTML; no CMS or data files needed

---

## Recommended Extensions & Tools

- **VS Code**: Live Server extension for local testing
- **Browser DevTools**: Test responsive breakpoints (F12 → responsive mode)
- **Color scheme**: Use https://www.color-hex.com/color/DC143C for crimson tweaks

