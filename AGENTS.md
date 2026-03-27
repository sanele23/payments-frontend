# Agent Operating Instructions

> These rules govern how AI agents (Claude Code and others) should behave in this repo.
> Full coding standards live in `CLAUDE.md` — read both before acting.

---

## Before You Write Any Code

1. **Read the Next.js docs for this version first.**
   This is NOT the Next.js you know — APIs, conventions, and file conventions may differ from training data.
   Check `node_modules/next/dist/docs/` before writing any Next.js-specific code. Heed deprecation notices.

2. **Read the relevant source files before editing.**
   Never suggest or apply changes to code you haven't read. Understand existing patterns first.

3. **Check the actual folder structure.**
   Run a glob or directory read before creating new files. The project uses a feature-based structure — place files in the right feature folder, not at the root or in a generic `utils/`.

4. **Verify the stack before reaching for a library.**
   Only use libraries already in the project. Do not add new dependencies unless the user explicitly asks. The approved stack is: TypeScript, React, Next.js (App Router), Tailwind CSS, Zustand, React Hook Form, Zod, MSW.

---

## Non-Obvious Conventions Agents Commonly Get Wrong

These are the rules from `CLAUDE.md` that agents tend to violate without noticing:

### TypeScript
- Never use `any` — use `unknown` and narrow it
- Derive types from Zod schemas (`z.infer<typeof schema>`), don't write parallel type definitions
- Always type API response shapes explicitly — don't infer from raw fetches

### Components
- Functional components only — never class components
- Named exports for all components except Next.js `page.tsx` / `layout.tsx` (those use default exports)
- If a component exceeds ~150 lines, break it up before finishing

### Next.js App Router
- Default to **Server Components** — add `'use client'` only when you need hooks, browser APIs, or interactivity
- Keep `'use client'` as deep in the tree as possible
- Never import a Server Component into a Client Component — pass it as `children` instead
- Use `next/image` (`<Image />`) — never raw `<img>` for content images
- Use `<Link>` from `next/navigation` — never `<a>` for internal routes
- Use the Metadata API — never raw `<head>` tags
- Prefix env vars with `NEXT_PUBLIC_` only when they must reach the browser

### Data Fetching
- Fetch in Server Components with `async/await` — no `useEffect` for initial data loads
- Explicit cache options on every `fetch()` call — no implicit caching assumptions
- Use `Promise.all` for parallel fetches in Server Components — avoid waterfalls

### Server Actions
- Validate all inputs with Zod before processing — treat them like API endpoints
- Return `{ success: true, data }` or `{ success: false, error: 'message' }` — never throw raw errors to the client

### Forms
- React Hook Form + Zod always — define the schema first, pass to `zodResolver`
- Every form field needs a proper label and `aria-describedby`

### State
- Don't reach for Zustand for purely local state — `useState` is correct there
- Don't prop-drill — lift state or use a Zustand store

### API / Mocking
- Use MSW for mocking — never hardcode mock data inline in components or hooks
- Map all API errors to user-friendly messages before they reach the UI

---

## File Placement Rules

When creating new files, follow this structure:

```
src/
├── features/<domain>/
│   ├── components/     # UI components scoped to this feature
│   ├── hooks/          # Custom hooks for this feature
│   ├── store/          # Zustand store(s) for this feature
│   ├── schemas/        # Zod schemas (shared with backend if monorepo)
│   ├── types/          # TypeScript types/interfaces
│   └── index.ts        # Barrel export — update this when adding new exports
├── components/         # Shared, domain-agnostic components only
├── lib/                # Shared utilities, API client config, constants
└── app/                # Next.js App Router pages and layouts
```

- Domain logic stays inside `features/` — not in `app/` or `lib/`
- `components/` (top-level) is for truly reusable, domain-agnostic UI only
- Always update the feature's `index.ts` barrel export when adding new exports

---

## What Not To Do

- Do not add comments unless the logic is genuinely non-obvious
- Do not add error handling for scenarios that cannot happen
- Do not create helpers or abstractions for one-time use
- Do not add features beyond what was asked
- Do not use array index as a `key` prop in dynamic lists
- Do not silently swallow errors
- Do not `console.log` — use the structured logger (Pino) on the backend
- Do not commit `.env` files or hardcode secrets

---

## Commit & Branch Conventions

- Branch prefixes: `feature/`, `fix/`, `chore/`
- Commit format: `feat: ...`, `fix: ...`, `chore: ...`, `refactor: ...`, `test: ...`
- Example: `feat: add Zod validation to payment form`
- Every PR needs a description explaining what changed and why
