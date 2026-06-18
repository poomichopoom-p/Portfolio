# Portfolio Frontend — Plan & Documentation

## Summary

A personal portfolio website built with **React + Vite + TypeScript** and styled with **Tailwind CSS** using a **dark theme** design. The portfolio showcases the developer's identity, projects, work experience, and blog articles in a clean, modern, animated interface.

---

## Tools & Technologies

| Tool | Purpose |
|------|---------|
| **React 18** | UI component library |
| **Vite** | Build tool and dev server (fast HMR) |
| **TypeScript** | Type safety and better DX |
| **Tailwind CSS** | Utility-first styling with dark mode support |
| **React Router v6** | Client-side routing between sections |
| **Framer Motion** | Declarative animations (scroll reveals, hover effects, page transitions) |
| **Vitest** | Unit testing (future) |
| **ESLint + Prettier** | Code quality and formatting |

---

## File Structure

```
FrontEnd/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/              # Static images, icons, SVGs
│   │   └── images/
│   ├── components/          # Reusable UI components
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   ├── shared/
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── TimelineItem.tsx
│   │   │   ├── BlogCard.tsx
│   │   │   └── SkillBadge.tsx
│   │   └── sections/
│   │       ├── Hero.tsx
│   │       ├── Projects.tsx
│   │       ├── Experience.tsx
│   │       └── Blog.tsx
│   ├── data/                # Static data files (easy to maintain)
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   └── blog.ts
│   ├── hooks/               # Custom React hooks
│   │   └── useScrollReveal.ts
│   ├── types/               # TypeScript interfaces/types
│   │   └── index.ts
│   ├── utils/               # Helper functions
│   │   └── index.ts
│   ├── App.tsx              # Root component with Router
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind directives + global styles
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── PLAN.md                  # This file
```

---

## Component Tree

```
App
└── Layout
    ├── Navbar (sticky, glassmorphism, scroll-aware)
    ├── <Outlet /> (React Router)
    │   ├── Hero        — Full viewport intro, animated text, CTA
    │   ├── Projects    — Responsive grid, filterable cards
    │   ├── Experience  — Vertical timeline with alternating layout
    │   └── Blog        — Article cards with dates & links
    └── Footer (social links, copyright)
```

---

## Thinking Process & Design Decisions

### 1. Framework Choice — React + Vite + TypeScript
- React is the most widely used frontend library with a massive ecosystem.
- Vite provides near-instant HMR and fast builds compared to CRA.
- TypeScript catches type errors at compile time, reducing runtime bugs and improving IDE support.

### 2. Styling — Tailwind CSS with Dark Theme
- Tailwind's utility classes speed up development and keep the bundle lean (purges unused CSS).
- Dark theme is requested; Tailwind's `dark:` variant makes it trivial to toggle.
- Glassmorphism (`backdrop-blur`, `bg-white/5 border border-white/10`) gives a modern, premium feel without heavy CSS.

### 3. Sections — Single Page vs Multi-Page
- Decided on a **single-page** layout with smooth scrolling sections (not separate routes) for a fluid experience.
- React Router is still included as a lightweight option if needed for a dedicated blog page or 404.

### 4. Data Layer — Static Files
- Projects, experience, and blog data live in `src/data/*.ts` as typed arrays.
- This avoids needing a backend or CMS for now.
- The blog section can later be swapped to fetch from a headless CMS or dev.to API without changing components.

### 5. Animations — Framer Motion
- Scroll-triggered fade-in/slide-up keeps the page engaging without being distracting.
- Hover effects on cards and timeline items add polish.
- Framer Motion is chosen over CSS animations for declarative, composable, and performant animations that integrate well with React's lifecycle.

### 6. Component Architecture
- **Layout components** (`Navbar`, `Footer`) are persistent across sections.
- **Section components** (`Hero`, `Projects`, etc.) are self-contained and receive data via props or imports.
- **Shared components** (`ProjectCard`, `TimelineItem`) are reusable and testable in isolation.

### 7. Build & Dev Tooling
- ESLint with the recommended React + TypeScript config ensures code consistency.
- PostCSS + Autoprefixer handles CSS transforms automatically.
- Vitest is noted for future testing — it integrates natively with Vite and is faster than Jest.

---

## Getting Started

```bash
npm install
npm run dev       # Development server
npm run build     # Production build
npm run preview   # Preview production build
```
