# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Architecture plan & state tool for saved locations

- **Did:** Defined the component decomposition (`SearchBar`, `WeatherCard`, `SavedLocations`, `ErrorBoundary`) and chose the state management tool for the saved-locations collection.
- **Options considered:** `useState` vs `useReducer` for managing the `SavedLocation` list and its per-item fetch lifecycle (`idle -> loading -> success/error`), weighed by consistency of updates, readability, and unit-testability (`docs/hooks.md`).
- **Decision & justification:** Chose `useReducer` because all update logic is cleanly gathered in a single place rather than spread across multiple component handlers, making state transitions and unit testing easier and faster.
- **Concepts explained:** TypeScript `interface` as a strict contract for object shapes; how `useReducer` centralizes state transitions via pure functions and actions.
- **TODO:** Create types and `locationsReducer`, implement `useLocalStorage` custom hook, build UI components and data fetching with `useEffect`, add `ErrorBoundary`, and write Vitest + RTL unit tests.

## 2026-12-15 — Custom hook boundary: useLocalStorage

- **Did:** Decided to extract `localStorage` persistence into a standalone reusable custom hook `useLocalStorage` instead of keeping it inline in `App`.
- **Options considered:** Inline `localStorage` read/write inside `App` vs extracting a custom `useLocalStorage` hook, weighed by separation of concerns, reusability, and isolated unit testing (`docs/hooks.md` → _Custom Hooks_).
- **Decision & justification:** Chose to extract a custom hook `useLocalStorage` to separate browser storage logic from UI components so changes or fixes in storage handling do not affect components, while also enabling reuse and isolated testing.
- **Concepts explained:** What a custom hook is in React (`use*` naming convention, encapsulating built-in hooks like `useState`/`useEffect`, and returning a clean `[value, setValue]` API).
- **TODO:** Implement `src/hooks/useLocalStorage.ts` and connect it with `locationsReducer` in `App.tsx`.
