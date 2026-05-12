> **⚠️ Work in Progress** — This project is actively under development. Some features may be incomplete or subject to change.

# TaskHarbor Frontend

A [Next.js](https://nextjs.org) project for a business project management system.

## Tech Stack

- **Framework:** Next.js 16 + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui + base-ui
- **State/Data:** TanStack Query v5
- **Linting & Formatting:** Biome.js
- **Auth:** NextAuth v5 (beta)

## Scripts

```bash
pnpm dev      # Start development server
pnpm build    # Production build
pnpm start    # Start production server
pnpm lint     # Run Biome linter (check only)
pnpm format   # Run Biome formatter (writes changes)
```

## Dependencies

### Production
- `@base-ui/react` — Accessible UI primitives
- `@dnd-kit/core`, `@dnd-kit/sortable` — Drag and drop
- `@tanstack/react-query` — Data fetching
- `class-variance-authority`, `clsx`, `tailwind-merge` — Utility classes
- `date-fns` — Date utilities
- `lucide-react` — Icons
- `next`, `next-auth` — Framework & auth
- `react`, `react-dom` — UI library
- `react-colorful` — Color picker
- `recharts` — Charts
- `shadcn` — UI component library
- `zod` — Validation

### Development
- `@biomejs/biome` — Linter & formatter
- `@tailwindcss/postcss`, `tailwindcss` — CSS framework
- `@types/node`, `@types/react`, `@types/react-dom` — TypeScript types
- `babel-plugin-react-compiler` — React compiler
- `postcss` — CSS processing
- `typescript` — Language

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Biome Documentation](https://biomejs.dev)
- [shadcn/ui](https://ui.shadcn.com)