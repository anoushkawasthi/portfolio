# 🖥️ Portfolio PRD — Developer Portfolio for Internship Showcase
**Version:** 1.0  
**Author:** [Your Name]  
**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion  
**Status:** Planning

---

## 1. Vision & Goals

### Who is this for?
A female software developer actively hunting for internships, targeting companies that value craft, creativity, and technical depth. The audience is recruiters, hiring managers, and fellow developers who will judge both the work and the medium.

### What problem does it solve?
Most developer portfolios look identical — a Tailwind hero, three cards, a contact form. This one should feel like walking into a dev's terminal: alive, opinionated, and a little unexpected. The portfolio itself *is* a project.

### North Star
> "The portfolio should feel like a product, not a resume."

### Goals
- Instantly communicate technical taste and aesthetic sensibility
- Showcase projects with enough depth that recruiters want to click through
- Be memorable enough that a recruiter says "oh, the one with the terminal thing"
- Be accessible and functional on mobile, even with the terminal feature
- Demonstrate Next.js / frontend engineering depth

---

## 2. Design System

### 2.1 Typography
| Role | Font | Notes |
|---|---|---|
| Display / Hero | `JetBrains Mono` or `Geist Mono` | Monospace; feels techy and sharp |
| Body | `Inter` | Clean, readable, neutral |
| Accent / Labels | `Space Grotesk` | Slightly quirky, modern |

All fonts served via `next/font` for zero layout shift.

### 2.2 Theme System (à la Monkeytype)
Themes are stored in a `themes.config.ts` file and applied via CSS variables on `:root`. Users can switch themes from a floating theme picker.

| Theme Name | Vibe | Background | Primary | Accent |
|---|---|---|---|---|
| `midnight` | Dark default | `#0D0D0D` | `#E2E8F0` | `#A855F7` (violet) |
| `ghost` | Light default | `#F8F8F8` | `#111111` | `#6366F1` (indigo) |
| `matrix` | Hacker green | `#0A0F0A` | `#00FF41` | `#39FF14` |
| `rose` | Soft pink tech | `#0F0A0A` | `#FDA4AF` | `#FB7185` |
| `ocean` | Cyan/teal | `#050F14` | `#67E8F9` | `#22D3EE` |
| `catppuccin` | Mocha pastel | `#1E1E2E` | `#CDD6F4` | `#CBA6F7` |
| `nord` | Arctic blue | `#2E3440` | `#ECEFF4` | `#88C0D0` |

Theme saved to `localStorage`. CSS variables used throughout — no hardcoded colors.

### 2.3 Color Tokens (CSS Variables)
```css
--bg-primary      /* page background */
--bg-secondary    /* card / surface background */
--bg-tertiary     /* subtle raised surface */
--text-primary    /* main text */
--text-secondary  /* muted / caption text */
--text-accent     /* highlight color */
--border-color    /* card / divider borders */
--cursor-color    /* blinking cursor in terminal */
--glow            /* neon glow for accents in dark themes */
```

---

## 3. Pages & Sections

### 3.1 Single-Page Architecture
The portfolio is a single scrollable page with smooth section anchors. The nav handles in-page navigation. No page reloads.

```
/
├── #hero
├── #about
├── #stack
├── #projects
├── #experience  (optional section, can be hidden)
└── #contact
```

---

## 4. Feature Specifications

### 4.1 Hero Section

**Behavior:**
- Full viewport height
- Typing animation introduces the dev: `> Hello, I'm [Name].`
- Sub-line types out role: `Software Developer · Open to Internships`
- Blinking cursor after last character (CSS `|` animation, matches `--cursor-color`)
- Subtle animated background: slow-drifting ASCII grid or particle field (canvas or CSS only, no heavy lib)
- CTA buttons: `[View Work]` and `[Download Resume]`
- Social links (GitHub, LinkedIn) with icon hover glow

**Design note:** The typing animation uses `useEffect` + `setTimeout` chain — no external library needed. Speed: ~60ms per character.

---

### 4.2 About Section

**Content:**
- Short bio (2–3 sentences): who you are, what you love building, what you're looking for
- A small "fun facts" strip rendered as a horizontal scrolling ticker (terminal log style)
- Location + availability badge: `● Open to internships · Remote / Hybrid`

**Visual:**
- Left: short bio text
- Right: ASCII-art style avatar or abstract geometric illustration (SVG)
- Availability badge pulses (CSS animation, green dot)

---

### 4.3 Tech Stack Section

**Behavior:**
- Grid of skill pills / icons
- Each skill has: icon, name, proficiency bar (animated on scroll into view)
- Grouped by category: `Languages`, `Frameworks`, `Tools`, `Learning`
- Hover on any pill shows a tooltip: "Used in X projects"

**Visual:**
- Pills use `--bg-secondary` and `--text-accent`
- On hover: border glow using `box-shadow: 0 0 8px var(--text-accent)`

---

### 4.4 Projects Section ⭐ (Core Feature)

**Layout:**
- Masonry or alternating-side layout (not a plain 3-col grid)
- Cards stagger-animate into view on scroll (Framer Motion `staggerChildren`)
- Filter bar at the top: `All | Web | Tools | APIs | Open Source`

**Project Card Anatomy:**
```
┌─────────────────────────────────┐
│  [Project screenshot / gif]     │
│─────────────────────────────────│
│  PROJECT NAME           [tags]  │
│  Short description (2 lines)    │
│                                 │
│  [React] [Next.js] [Tailwind]   │
│                                 │
│  [→ Live Demo]  [↗ GitHub]     │
└─────────────────────────────────┘
```

**Card Interactions:**
- Hover: card lifts (`translateY(-8px)`) + shadow bloom + border accent glow
- Click: expands into a **full-screen modal** with:
  - Full project description
  - Key features list
  - Screenshots / demo GIF carousel
  - Challenges & learnings (optional)
  - Tech stack used
  - Links

**Animation Stack:**
| Interaction | Library | Behavior |
|---|---|---|
| Card reveal on scroll | Framer Motion | `opacity: 0→1`, `y: 40→0`, staggered |
| Card hover lift | CSS + Framer | `scale(1.02)`, `translateY(-8px)` |
| Modal open | Framer Motion | `AnimatePresence` + scale-in from card |
| Filter switch | Framer Motion | `layout` prop for reflow animation |

**Featured Project:**
One project can be marked as `featured: true` in the data file. It renders larger, spanning the full width at the top.

---

### 4.5 Terminal Feature 🖥️ (Signature Feature)

**Trigger:**
- Keyboard shortcut: `Ctrl + \`` (backtick) or `Ctrl + K` (configurable in a constants file)
- On mobile: floating `>_` button (bottom right), tap to open
- A small hint appears on first load: `Press Ctrl+\` to open terminal`

**Behavior:**
- Terminal slides up from the bottom or appears centered (like VS Code terminal)
- Has a draggable header with minimize / close buttons (styled like macOS window chrome)
- Typewriter intro: `Welcome to [name]'s portfolio. Type 'help' for commands.`

**Supported Commands:**
```
help          — lists all commands
about         — prints about me
projects      — lists all projects with IDs
open <id>     — opens a project modal
skills        — prints tech stack
contact       — prints contact info
resume        — triggers resume download
clear         — clears terminal
theme <name>  — switches theme (e.g. `theme matrix`)
socials       — prints GitHub, LinkedIn links
exit / close  — closes terminal
```

**Terminal UI:**
- Font: `JetBrains Mono`
- Colors driven by current theme's CSS variables
- Input has a blinking cursor
- History: up/down arrow navigates command history (like real terminal)
- Tab completion for commands (nice to have)
- Easter egg: `sudo hire me` → special response

---

### 4.6 Experience / Timeline Section (Optional)

- Vertical timeline of education + internships/projects
- Each node: role, org, date range, 2-line description
- Alternate left/right layout on desktop, single column on mobile
- Nodes animate in on scroll

---

### 4.7 Contact Section

**No backend.** Use one of:
- `mailto:` link with pre-filled subject
- [Formspree](https://formspree.io) (free, no backend needed, handles SPAM)
- [EmailJS](https://www.emailjs.com) (client-side email sending)

**UI:**
- Short text: "Let's build something. I'm looking for Summer / Fall 2025 internships."
- Name, Email, Message fields
- Submit sends via Formspree / EmailJS
- Success/error state with animated feedback

**Also show:**
- GitHub · LinkedIn · Email — large, hoverable links
- "Currently available" status badge (update this manually in `config.ts`)

---

## 5. Global Components

### 5.1 Navigation
- Fixed top nav, transparent on hero, frosted glass on scroll (backdrop-filter blur)
- Links: About · Work · Stack · Contact
- Right side: Theme picker icon + Resume button
- Mobile: hamburger → slide-in drawer

### 5.2 Theme Picker
- Icon button (palette icon) in top-right nav
- Click opens a small popover with theme swatches (color circle + name)
- Active theme has a ring indicator
- Persists in `localStorage`

### 5.3 Cursor (optional enhancement)
- Custom cursor on desktop: small dot that follows mouse
- On hover over interactive elements: cursor expands to ring shape
- Accent color matches current theme

### 5.4 Scroll Progress Bar
- Thin line at the very top of the viewport
- Fills left-to-right as user scrolls
- Color: `--text-accent`

### 5.5 "Back to Top" Button
- Appears after scrolling 400px
- Smooth scroll back to hero

---

## 6. Data Architecture

All portfolio content lives in a single config directory — no CMS, no backend.

```
/src/data/
├── config.ts          # name, bio, availability, social links
├── projects.ts        # array of project objects
├── skills.ts          # array of skill objects
├── experience.ts      # array of timeline items
└── themes.ts          # theme definitions (CSS var mappings)
```

### Project Object Shape
```typescript
interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;       // path or URL
  images: string[];         // for modal carousel
  tags: string[];           // e.g. ['Web', 'Open Source']
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  year: number;
}
```

---

## 7. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSG for fast load, SEO, image optimization |
| Language | TypeScript | Type-safe project data |
| Styling | Tailwind CSS + CSS Variables | Utility-first + theme switching |
| Animation | Framer Motion | Best-in-class React animation |
| Icons | Lucide React + Devicons | Consistent iconography |
| Fonts | `next/font` (JetBrains Mono + Inter) | Zero layout shift |
| Email | Formspree or EmailJS | No backend contact form |
| Deployment | Vercel | Zero-config, free tier |

---

## 8. Performance & Quality

| Metric | Target |
|---|---|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| LCP | < 2.5s |
| CLS | < 0.1 |
| Mobile usability | Full parity |

- All images use `next/image` with lazy loading
- Terminal component is lazy-loaded (dynamic import)
- Fonts subset to used glyphs only
- `prefers-reduced-motion` respected — all animations disabled if user preference set
- All interactive elements keyboard accessible

---

## 9. File Structure

```
portfolio/
├── public/
│   ├── resume.pdf
│   └── projects/          # project screenshots
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Stack.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Experience.tsx
│   │   │   └── Contact.tsx
│   │   ├── ui/
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectModal.tsx
│   │   │   ├── Terminal.tsx
│   │   │   ├── ThemePicker.tsx
│   │   │   ├── TypingAnimation.tsx
│   │   │   └── ScrollProgress.tsx
│   │   └── providers/
│   │       └── ThemeProvider.tsx
│   ├── data/
│   │   ├── config.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   └── themes.ts
│   ├── hooks/
│   │   ├── useTerminal.ts
│   │   ├── useTheme.ts
│   │   └── useTypingEffect.ts
│   └── lib/
│       └── utils.ts
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## 10. Easter Eggs & Delight Details

- `sudo hire me` in terminal → animated "HIRE ME" ASCII art in accent color
- Konami code (↑↑↓↓←→←→BA) → rains ASCII characters down screen for 3 seconds
- Theme `matrix` → adds scanline overlay + green phosphor glow on all text
- Hero cursor blinks in current theme's accent color
- First visit: subtle boot sequence animation (optional, skippable)

---

## 11. Phases / Build Order

| Phase | Scope |
|---|---|
| **Phase 1** | Setup (Next.js, Tailwind, fonts, theme system, CSS vars) |
| **Phase 2** | Navbar, Hero (typing effect), About |
| **Phase 3** | Projects section (cards, filter, modal) |
| **Phase 4** | Terminal (keyboard trigger, command engine) |
| **Phase 5** | Stack, Experience, Contact |
| **Phase 6** | Polish (animations, transitions, mobile, a11y) |
| **Phase 7** | Deploy to Vercel + custom domain |

---

## 12. Open Questions (Decide Before Build)

- [ ] Real name / placeholder name for now?
- [ ] Do you have a custom domain?
- [ ] How many projects to showcase at launch? (recommend 3–6)
- [ ] Any specific project screenshots / GIFs ready?
- [ ] Should the Experience section be included or kept minimal?
- [ ] Formspree vs EmailJS for contact?
- [ ] Any brand color preference as the "signature" accent?

---

*This document is the source of truth. Update it as decisions are made.*
