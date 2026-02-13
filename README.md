# Project Dashboard

An internal project management dashboard built with Next.js, React, and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout with header
│   ├── page.tsx                # Project list with filters
│   └── projects/[id]/page.tsx  # Project detail view
├── components/                 # Reusable UI components
│   ├── BackLink.tsx            # Navigation back to list
│   ├── EmptyState.tsx          # Empty/no-results message
│   ├── ProjectRow.tsx          # Single table row
│   ├── ProjectTable.tsx        # Table with headers
│   ├── SearchInput.tsx         # Text search input
│   ├── StatusBadge.tsx         # Colored status pill
│   └── StatusFilter.tsx        # Multi-select status checkboxes
├── data/
│   └── projects.json           # Mock project data
├── lib/
│   └── projects.ts             # Data access + filtering logic
└── types/
    └── project.ts              # TypeScript interfaces
```

## Extra Field

**Budget** (`budget: number`) — shown on the project detail page, formatted as USD currency. This was chosen because it is a realistic project attribute and demonstrates number formatting with `Intl.NumberFormat`.

## Assumptions

- **Mock data is static**: Data is imported from a JSON file at build time. No loading states are needed since the data is synchronous.
- **Small dataset**: With ~10 projects, there is no need for pagination, virtualization, debouncing, or memoization.
- **Description is optional**: The `description` field is intentionally optional in some mock entries to test the "missing optional fields" edge case.
- **No authentication**: This is a read-only internal tool with no user accounts.

## Trade-offs

| Decision | Rationale |
|---|---|
| **Client component for list page** | The page needs `useState` for interactive filters. Since data is a static JSON import (not fetched from a server), there is no benefit to server-rendering and then hydrating. |
| **Server component for detail page** | No interactivity needed — just read params and render. Keeps JS bundle smaller. |
| **No `useMemo`/`useCallback`** | Filtering 10 items is instant. Memoization would add complexity with no measurable benefit. |
| **No custom hooks** | Two `useState` calls in one component do not justify extraction into a separate hook. |
| **No state management library** | State is local to one page. Context or Redux would be over-engineering. |
| **Three checkboxes instead of dropdown** | With only 3 status options, checkboxes are simpler and more accessible than a multi-select dropdown. |
| **No debounce on search** | Filtering a 10-item array on every keystroke has zero performance cost. |
| **Tailwind utility classes only** | No CSS modules or styled-components. Keeps styling co-located with markup and avoids abstraction overhead. |

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
