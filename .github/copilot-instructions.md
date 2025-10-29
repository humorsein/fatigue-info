
<!-- .github/copilot-instructions.md - Project-specific guidance for AI coding agents -->
# Project snapshot and agent guidance

This repository is a small Next.js App Router project (app/), written in TypeScript with Tailwind CSS. The goal of this file is to give concise, actionable guidance so an AI coding agent can be immediately productive in this codebase.

Key facts
- Framework: Next.js (App Router) — routes live under `app/` (e.g. `app/page.tsx`, `app/layout.tsx`).
- Language: TypeScript with `strict: true` (follow strict typing and exports).
- Styling: Tailwind CSS + PostCSS. Global styles are in `app/globals.css`.
- Fonts: `next/font/google` is used in `app/layout.tsx` — preserve this pattern when adding global fonts.
- Assets: Static assets are served from `public/`. Use `next/image` for optimized images.
- UI primitives: `components/ui/` contains reusable components (e.g. `accordion.tsx`, `button.tsx`, `card.tsx`). Prefer these when adding UI.
- Utilities: `lib/utils.ts` holds small helpers — follow its style/exports for new utilities.
- TS path alias: project uses `@/*` path alias (see `tsconfig.json`) — use it consistently.

Why this structure
- App Router organizes route-level UI under `app/` so server components are the default. Keep most rendering server-side when possible for simplicity and performance.

Important patterns and rules for agents (do these specifically)
- Server vs Client components: Files under `app/` are server components by default. If you need client-side interactivity, add `"use client"` as the first line of the file.
	- Example: a component that uses React state or event handlers must be a client component.
- Do not rename files that look like typos without confirmation. There is an odd file: `app/fatigue/page.tsk` (likely a typo). If you intend to fix it, ask the repo owner or create `app/fatigue/page.tsx` and copy content from `app/page.tsx` — don't delete or rename without confirmation.
- Keep edits minimal and idiomatic. Follow existing conventions (Tailwind utility classes in JSX; avoid adding new styling systems).
- When adding routes, create `app/<route>/page.tsx` exporting a default React component and optional `export const metadata = { title: '...' }`.

Build, dev and lint commands (common workflows)
- Development server: `npm run dev` (runs `next dev`). Use this to test pages locally.
- Production build: `npm run build` (runs `next build`), then `npm run start` to serve.
- Linting: `npm run lint` — follow repository ESLint rules. Run lint after edits that change JS/TS.

Conventions and small gotchas
- Type safety: `tsconfig.json` is strict; prefer explicit types on exported module APIs.
- Fonts: `app/layout.tsx` currently configures Google fonts with `next/font`. If adding fonts, reuse that pattern to avoid mismatched loading behavior.
- Images: use `next/image` for any new images; import static files from `public/` when appropriate.
- Components: add small, focused components under `components/ui/` and export them as named exports where appropriate.

Integration points & cross-component flows
- Route -> UI -> util: Typical flow is `app/<route>/page.tsx` imports UI components from `components/ui/` and helpers from `lib/`.
- No external backend code is present in the repo; pages are purely Next.js React components. If a new API is needed, add it under `app/api/` following Next.js API route conventions.

Quick examples (from this repo)
- Add a client component:
	1. Create `components/MyButton.tsx` with `"use client"` at the top.
 2. Use Tailwind classes and the existing `button.tsx` style as reference.
- Add a route:
	1. Create `app/foo/page.tsx` exporting default component.
 2. Reuse `layout.tsx` fonts and `globals.css` utilities.

When to ask the human
- Any change that renames or removes files that look like mistakes (e.g. `page.tsk`).
- Any change that introduces a new global dependency (add to `package.json`) — mention compatibility with React 19 and Next 16.

Verification checklist before finalizing PR
- Run `npm run dev` and check that pages render (sanity).
- Run `npm run build` to validate production build.
- Run `npm run lint` and fix lint errors.
- Ensure TypeScript compiles without adding `// @ts-ignore` except when unavoidable — prefer explicit types.

If you modify code, keep the change surface small and include a short PR description showing the files changed and why.

Contact/owner note
- If unsure about renaming files or adding infra, ask the repo owner before making structural changes.

End of file.
