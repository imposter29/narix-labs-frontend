# Sprint Board

A lightweight Kanban board for planning a sprint. Tasks flow through three
columns — **To Do**, **In Progress**, and **Done** — with full CRUD, combinable
filters, debounced search, and offline persistence via `localStorage`.

Built with React + Vite in plain JavaScript, with **no UI library and no
external state library** — only React hooks.

---

## Features

- **Task CRUD** — add, edit, and delete tasks through an accessible modal form.
- **Move between columns** — a simple `Move to:` dropdown on each card (no
  drag-and-drop, per requirement).
- **Filter by priority and assignee** — the two filters **combine**.
- **Search by title** — case-insensitive and **debounced (350 ms)** so
  filtering doesn't run on every keystroke.
- **Live column counts** — derived from the data, always accurate.
- **Persistence** — the board is saved to `localStorage` and restored on reload.
- **Seed data** — on first load only, 12 todos are fetched and mapped to tasks.
- **Loading & error states** — the board stays usable even if the fetch fails.
- **Responsive** — three columns on desktop, two on tablet, stacked on mobile.
- **Accessible** — semantic HTML, labels, `aria` attributes, keyboard support.

### Handled edge cases

Empty board · empty columns · failed API request (board still works) · long
titles (wrap) · duplicate titles (allowed; ids are unique) · no search results ·
no filters selected · invalid submission (Add button disabled).

---

## Tech Stack

| Concern       | Choice                                  |
| ------------- | --------------------------------------- |
| Framework     | React 18 (function components + hooks)  |
| Build tool    | Vite 5                                   |
| Language      | JavaScript (no TypeScript)               |
| Styling       | CSS Modules + a small design-token layer |
| State         | `useReducer` + `useState` (no Redux/etc.) |
| Persistence   | `localStorage`                           |

---

## Folder Structure

```
src/
├── components/
│   ├── Header/        # top bar: brand + search + filters + add button
│   ├── SearchBar/     # controlled search input
│   ├── FilterBar/     # priority + assignee dropdowns
│   ├── TaskColumn/    # one column, with live count + empty state
│   ├── TaskCard/      # one task: badge, assignee, edit/delete, move
│   ├── TaskForm/      # add/edit form with validation
│   └── Modal/         # reusable accessible dialog
├── hooks/
│   ├── useDebounce.js # debounces the search value
│   └── useTasks.js    # source of truth: reducer + load/fetch + persistence
├── utils/
│   ├── constants.js   # statuses, columns, priorities, API url, keys
│   ├── storage.js     # localStorage read/write wrapper
│   └── taskMapper.js  # jsonplaceholder todo -> internal task
├── App.jsx            # composition + derived filtering
├── App.module.css
├── main.jsx
└── index.css          # design tokens + minimal reset
```

---

## Setup

Requires Node 18+.

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

---

## How localStorage works

1. On mount, `useTasks` calls `loadTasks()`.
2. **If** tasks exist in storage, they hydrate the board immediately — **no
   network request** is made.
3. **Otherwise** (first ever load), it fetches
   `https://jsonplaceholder.typicode.com/todos?_limit=12`, maps each todo into
   our task shape, and hydrates.
4. A `useEffect` watching `tasks` writes the list back to storage on **every**
   change, guarded by a `hydrated` ref so we never overwrite storage before the
   initial load finishes.

Mapping rules (deterministic — no `Math.random`):

```js
status   = todo.completed ? 'done' : 'todo'
priority = ['low','medium','high'][id % 3]
assignee = ['John','Alice','Bob','Emma'][id % 4]
```

To reset the board, clear the `sprint-board:tasks` key from
DevTools → Application → Local Storage (or `localStorage.clear()`).

---

## Design Decisions (and the "why", for interview prep)

**Why `useReducer` for tasks?**
The task list changes through a small, fixed set of transitions
(hydrate / add / edit / delete / move). A reducer keeps all of that update logic
in one pure function that's easy to read and test, instead of scattering
`setTasks(...)` calls with spread logic across many handlers. Filter/search
state stays in `useState` because it's independent, simple UI state.

**Why a `useTasks` custom hook?**
It encapsulates everything about the data lifecycle — the localStorage-or-fetch
decision, loading/error status, persistence, and the CRUD action creators —
behind a clean API. `App` just consumes `{ tasks, loading, error, add… }` and
never touches `fetch` or `localStorage` directly. That's good separation of
concerns and makes the data layer swappable.

**Why derive filtered tasks instead of storing them?**
There must be **one source of truth**. If I stored a separate `filteredTasks`
array, I'd have to keep it in sync with every add/edit/delete/move and every
filter change — a classic source of bugs. Instead, filtering is a `useMemo`
computed from `tasks` + the current filters, so it can never drift. The same
principle drives **column counts** and **assignee options** — all derived, never
stored.

**Why debounce search?**
Filtering re-runs on every render triggered by the search term. Debouncing the
*value* (350 ms) means the input stays instantly responsive (it's still fully
controlled) while the actual filtering only runs after the user pauses — fewer
wasted renders and no jank on large lists.

**Why a dropdown to move tasks instead of drag-and-drop?**
The spec asks for it, and it's the better call anyway: a `<select>` is
keyboard-accessible and works on touch with zero extra code or libraries.

**Why CSS Modules + design tokens?**
CSS Modules give locally-scoped class names (no global collisions) without a
runtime CSS-in-JS dependency. A small set of CSS variables in `index.css`
(`--color-*`, `--space-*`) keeps spacing and color consistent and easy to theme.

**Accessibility choices.**
Semantic elements (`header`, `main`, `section`, `article`, `button`, `label`),
associated labels for every control, `aria-label`s on icon-only actions and the
move dropdown, `role="dialog"` + `aria-modal` on the modal with Escape-to-close
and focus-on-open, and visible focus outlines.

---

## Future Improvements

- Drag-and-drop as an *enhancement* on top of the existing move dropdown.
- Undo for delete (snackbar), and a confirmation step.
- Per-user boards / real backend sync instead of `localStorage`.
- Sort within a column (by priority or assignee).
- Unit tests (Vitest + React Testing Library) for the reducer and filtering.
- Focus-trap inside the modal for stricter keyboard containment.

---

## Deployment

The app is a static SPA — any static host works.

**Vercel / Netlify:** import the repo; framework preset **Vite**; build command
`npm run build`; output directory `dist`.

**GitHub Pages / manual:**

```bash
npm run build      # outputs to dist/
# deploy the contents of dist/ to your static host
```

If hosting under a sub-path, set `base` in `vite.config.js` accordingly.
