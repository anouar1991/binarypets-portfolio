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

## Gotchas & Warnings
- Check server logs for actual port when starting dev server (may not be 3000)
- @types/react v19 is compatible with React 18 but shows peer dependency warnings
- Always verify framer-motion version matches React version requirements
