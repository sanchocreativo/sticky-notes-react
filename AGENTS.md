# AGENTS.md — Developer & Agent Guide

This file documents the conventions agents and developers must follow when modifying this codebase.

---

## Commands

```bash
npm run dev        # start dev server (port 5173)
npm run typecheck  # TypeScript check — run before finishing any task
npm run build      # production build — verify it passes before PRs
```

Always run `npm run typecheck` after making changes. Do not commit if it fails.

---

## Folder & File Conventions

Every component and page follows this structure:

```
src/components/<ComponentName>/
  model/index.ts          — props types and any component-local types
  hooks/use<Name>.ts      — all local logic; keep JSX files thin
  <ComponentName>.tsx     — JSX only; import from model/ and hooks/
  index.ts                — re-exports the component (public API)
```

Pages follow the same pattern under `src/pages/<PageName>/`.

**Rules:**
- Props interfaces go in `model/index.ts`, not inline in the `.tsx` file.
- Logic that exceeds a few lines belongs in `hooks/use<Name>.ts`.
- `index.ts` re-exports only the component — never implementation details.
- Do not create standalone component files outside this folder structure.

---

## Data & State

| Layer | File | Responsibility |
|---|---|---|
| Model | `src/models/note.ts` | `Note` interface, `NoteColor` type, `NOTE_COLORS` array |
| Mock API | `src/api/notesApi.ts` | CRUD over localStorage with 300 ms delay |
| Seed data | `src/data/notes.json` | Initial notes loaded on first visit |
| Central state | `src/hooks/useNotes.ts` | All CRUD + optimistic updates + rollback |

**Optimistic update pattern** (required for all mutations):
1. Apply change to local state immediately.
2. Call the async API function.
3. On error, revert state to the previous snapshot.

Never call `notesApi` directly from a component — always go through `useNotes`.

---

## Interaction Hooks

| Hook | Location | Notes |
|---|---|---|
| `useDrag` | `src/hooks/useDrag.ts` | Attaches listeners to `window`, not the element |
| `useResize` | `src/hooks/useResize.ts` | Same `window`-level pattern |
| `useTrash` | `src/hooks/useTrash.ts` | Overlap via `getBoundingClientRect()` + `rectsOverlap()` |

**Rule:** Drag and resize listeners must be on `window` — element-level listeners lose the pointer when the cursor moves fast.

---

## Styling

- **Tailwind CSS 3** for layout and spacing. No external component libraries.
- **Inline `style`** for dynamic values: note background color (`backgroundColor`), position (`left`, `top`), and size (`width`, `height`).
- **Colors** are stored on the model as hex strings. Use only the four palette values:
  - `#D9D0F8` — purple
  - `#F5EABC` — yellow
  - `#FCD6D5` — pink
  - `#DFFFDE` — green
- Font: **Plus Jakarta Sans** loaded via Google Fonts in `index.html`.
- Do not introduce CSS modules, styled-components, or any CSS-in-JS library.

---

## z-index

`zIndex` is stored on the `Note` model and persisted to localStorage. It is incremented on every note focus and **never decremented**. When writing code that brings a note to the front, follow this pattern from `useNotes`:

```ts
const nextZ = Math.max(...notes.map(n => n.zIndex)) + 1;
```

---

## Utilities

| File | Purpose |
|---|---|
| `src/utils/uuid.ts` | `generateId()` — use for all new note IDs |
| `src/utils/overlap.ts` | `rectsOverlap(a, b)` — DOMRect overlap check |
| `src/utils/dateFormat.ts` | `formatDate(date)` — display-ready date strings |
| `src/utils/findFreePosition.ts` | Finds an unoccupied position for new notes |

Do not duplicate logic already in these utilities.

---

## Adding a New Component

1. Create `src/components/<Name>/model/index.ts` — define props type.
2. Create `src/components/<Name>/hooks/use<Name>.ts` — extract logic.
3. Create `src/components/<Name>/<Name>.tsx` — JSX only.
4. Create `src/components/<Name>/index.ts` — `export { Name } from './<Name>';`.
5. Import via `src/components/<Name>` (the index), never the `.tsx` file directly.

## Adding a New Hook

Place it in `src/hooks/`. Keep it focused on one concern. If it is only used by a single component, put it in that component's `hooks/` folder instead.

---

## What to Avoid

- Do not add external UI component libraries (no MUI, Chakra, shadcn, etc.).
- Do not add a routing library — this is intentionally a single-page, single-route app.
- Do not add a global state manager (Redux, Zustand, etc.) — `useNotes` covers all state.
- Do not break the optimistic-update pattern by awaiting API calls before updating UI.
- Do not attach drag/resize listeners to elements — always use `window`.
