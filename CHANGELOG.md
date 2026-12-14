# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Architecture plan & state tool for saved locations

- **Did:** Defined the component decomposition (`SearchBar`, `WeatherCard`, `SavedLocations`, `ErrorBoundary`) and chose the state management tool for the saved-locations collection.
- **Options considered:** `useState` vs `useReducer` for managing the `SavedLocation` list and its per-item fetch lifecycle (`idle -> loading -> success/error`), weighed by consistency of updates, readability, and unit-testability (`docs/hooks.md`).
- **Decision & justification:** Chose `useReducer` because all update logic is cleanly gathered in a single place rather than spread across multiple component handlers, making state transitions and unit testing easier and faster.
- **Concepts explained:** TypeScript `interface` as a strict contract for object shapes; how `useReducer` centralizes state transitions via pure functions and actions.
- **TODO:** Create types and `locationsReducer`, implement `useLocalStorage` custom hook, build UI components and data fetching with `useEffect`, add `ErrorBoundary`, and write Vitest + RTL unit tests.
