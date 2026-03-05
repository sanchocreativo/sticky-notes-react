# Sticky Notes React

A single-page application for creating, editing, dragging, resizing, and deleting sticky notes on a freeform canvas. Built with React 18, TypeScript, Vite, and Tailwind CSS — no external component libraries.

## Architecture

The app is organized into three layers. The **data layer** (`src/api/notesApi.ts`) simulates a REST API with a 300 ms artificial delay over `localStorage`, seeded from `src/data/notes.json`. The **domain layer** (`src/models/note.ts`) defines the `Note` interface and `NoteColor` type used throughout. The **state layer** lives in `src/hooks/useNotes.ts`, which owns all CRUD operations and applies optimistic updates — the UI reflects changes instantly while the async persist runs in the background; errors trigger an automatic rollback.

Interaction behaviours are isolated into focused hooks: `useDrag` and `useResize` both attach listeners to `window` (not the element) so pointer tracking stays reliable when the cursor drifts outside the note boundary. `useTrash` detects drop overlap by comparing `getBoundingClientRect()` rects via the shared `rectsOverlap()` utility. Each component follows a `ComponentName/{model,hooks,ComponentName.tsx,index.ts}` folder convention — props types live in `model/index.ts` and local logic in `hooks/use<ComponentName>.ts` — which keeps the JSX files thin and readable.

The canvas renders all notes as absolutely-positioned `NoteCard` elements inside `NoteBoard`. `z-index` is stored on each note model and grows monotonically on every focus, ensuring the last-touched note always sits on top. Colors are four fixed hex values (`#D9D0F8`, `#F5EABC`, `#FCD6D5`, `#DFFFDE`) selected through `ColorPicker` and stored directly on the model as a hex string applied via inline `style`. `TrashZone` is rendered with `pointer-events: none` so it never interferes with drag events on notes.

## Getting Started

```bash
npm install
npm run dev        # dev server at http://localhost:5173
```

## Deployment

**Static build (Vercel / Netlify / GitHub Pages)**

```bash
npm run build      # outputs to dist/
```

Upload the `dist/` folder to any static host. The app has no backend — all data is stored in the browser's `localStorage`.

- **Vercel:** `vercel --prod` from the project root, or connect the repo and set the build command to `npm run build` and output directory to `dist`.
- **Netlify:** drag-and-drop the `dist/` folder in the Netlify UI, or set build command `npm run build` and publish directory `dist`.
- **GitHub Pages:** use the `gh-pages` package or a GitHub Actions workflow to push `dist/` to the `gh-pages` branch.

**Other commands**

```bash
npm run typecheck  # TypeScript type-check without emitting
npm run preview    # preview the production build locally
```
