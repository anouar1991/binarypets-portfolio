# Agents Knowledge Base

## Directory Purpose
BinaryPets Portfolio - A Next.js 14 application showcasing AI agent services with interactive animations and a demo chatbot.

## Project Structure
```
binaryPets/
├── app/                    # Next.js App Router pages and layouts
│   ├── globals.css         # Tailwind CSS directives
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Homepage
├── components/             # Reusable React components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions and libraries
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── prd.json                # Project requirements document
```

## Patterns & Conventions
- **App Router**: Using Next.js 14 App Router (not Pages Router)
- **TypeScript**: Strict mode enabled
- **Styling**: Tailwind CSS v3 with custom config
- **Animations**: Framer Motion for interactive animations
- **Component Structure**: Functional components with hooks

## Lessons Learned
- [T-100] When creating a Next.js project in a directory with capital letters, npm naming restrictions apply - need to manually scaffold instead of using create-next-app
- [T-100] Tailwind v4 has different config format - use v3 for standard tailwind.config.ts approach
- [T-100] Port 3000/3001 may be in use - always check server logs for actual port being used
- [T-110] Use next/font/google for optimized Google Fonts loading - creates CSS variables automatically (--font-inter, --font-mono)
- [T-110] Design tokens should include shade variations (50-900) for flexibility in UI states
- [T-110] Tailwind font-family config should reference CSS variables first, then fallbacks
- [T-120] Layout component uses "use client" because useState is needed for mobile menu toggle
- [T-120] Fixed header requires `pt-16` on main content to prevent content hiding behind the fixed navbar
- [T-120] Mobile menu toggling uses conditional SVG paths (hamburger vs X icon) rather than separate components
- [T-210] Use requestAnimationFrame with throttling for mouse tracking - ensures 60fps without excessive re-renders
- [T-210] Passive event listeners (`{ passive: true }`) improve scroll performance when event handler doesn't call preventDefault()
- [T-210] Store latest position in ref to avoid stale closures in event handlers; update state via RAF for visual sync

## Gotchas & Warnings
- Check server logs for actual port when starting dev server (may not be 3000)
- @types/react v19 is compatible with React 18 but shows peer dependency warnings
- Always verify framer-motion version matches React version requirements
- CSS variables from next/font require className prop on html element (not body)
- Hooks with 'use client' directive are needed in Next.js App Router for browser-only APIs (window, document)

## Design Tokens Reference
**Colors:**
- `space-blue` (#0a1628): Primary background, deep space aesthetic
- `electric-cyan` (#00d4ff): Primary accent for headers, highlights, tech feel
- `coral` (#ff6b6b): Secondary accent for CTAs, warmth/approachability

**Typography:**
- `font-mono`: JetBrains Mono - headers, code, binary aesthetic
- `font-sans`: Inter - body text, readability

## Layout Structure
**Header (fixed):**
- Fixed position with backdrop blur for scroll visibility
- Desktop: inline navigation links
- Mobile (<md): hamburger menu with expandable nav

**Main Content:**
- Flexible container with pt-16 offset for fixed header
- Section IDs: #hero, #services, #case-studies, #demo, #contact

**Footer:**
- bg-space-blue-200 for subtle differentiation
- Three-column layout: logo | nav links | copyright
