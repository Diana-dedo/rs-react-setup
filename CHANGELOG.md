# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router library & mode selection

- **Did:** Chose React Router in Declarative mode for the Character Catalog SPA.
- **Options considered:**
  1. React Router vs TanStack Router (`docs/router.md`), weighed by ecosystem familiarity, learning curve, and alignment with future state/query stacks.
  2. Declarative mode (`<BrowserRouter>`, `<Routes>`, `<Route>`, `<Outlet>`) vs Data mode (`createBrowserRouter` + loaders), weighed by reinforcing JSX route composition and `useEffect` data fetching before introducing route loaders.
- **Decision & justification:** Chose React Router because it is widely adopted, easier to grasp right now, and pairs well with upcoming state tools; chose Declarative mode to solidify JSX-based routing and standard React hooks before moving to advanced patterns.
- **Concepts explained:** How `git fetch --all` updates remote branch references, what Playwright does for E2E testing, and how React Router v7/v8 unifies imports under the `react-router` package.
- **TODO:** Install `react-router`, decide on the URL schema for pagination and master-detail routes, build the shared layout with `Outlet`, and implement the pages.

## 2026-12-17 — URL schema for pagination, search, and master-detail

- **Did:** Decided on the URL schema for the character catalog, search filter, pagination, and detail panel.
- **Options considered:** Option A (path param `/characters/:characterId` + query params `?page=1&search=...`) vs Option B (nested path segments `/page/:page/character/:id`), weighed by independence of pagination from selected item state and route simplicity.
- **Decision & justification:** Chose Option A because it is simpler to manage and avoids tight coupling between page transitions and the open character detail route.
- **Concepts explained:** How path params (`useParams`) and query search params (`useSearchParams`) separate resource identity from collection filters, and how `Outlet` renders nested master-detail views.
- **TODO:** Build the shared layout (`Layout.tsx`) with navigation and `Outlet`, configure routes in `App.tsx`, and implement the Rick & Morty API service.

## 2026-12-21 — Shared Layout, About page, 404 page & base routing

- **Did:** Implemented `Layout` with `NavLink` navigation and `Outlet`, created `AboutPage` and `NotFoundPage`, and wired root routes inside `BrowserRouter` (`src/main.tsx`, `src/App.tsx`).
- **Options considered:** n/a (implementation of logged router and URL schema decisions).
- **Decision & justification:** Followed Declarative mode and Option A URL schema (`/characters?page=1`, `/about`, `*` fallback).
- **Concepts explained:** Difference between `BrowserRouter` (browser History API bridge), `Routes` (route matcher), and `Route` (individual path-to-element rule), plus `.tsx` vs `.ts` files.
- **TODO:** Implement Rick & Morty API client, `CatalogPage` with URL-synced pagination and search, `CharacterDetails` via nested `Outlet`, unit tests, and Playwright E2E tests.

## 2026-12-22 — Update AboutPage link and define Character API types

- **Did:** Updated `AboutPage` to link directly to the RS School React course (`https://rs.school`) and created TypeScript interfaces (`Character`, `ApiInfo`, `CharactersResponse`) in `src/types/character.ts`.
- **Options considered:** n/a (addressing reviewer feedback on `AboutPage` and modeling Rick & Morty API response shapes).
- **Decision & justification:** Modeled nested `origin` and `location` fields as `{ name: string }` to match the JSON structure returned by Rick & Morty API.
- **Concepts explained:** How nested JSON objects in REST API responses map to nested TypeScript interface properties (`origin: { name: string }`).
- **TODO:** Implement `src/api/rickAndMortyApi.ts`, build `CatalogPage` with pagination/search and `CharacterDetails` via nested `Outlet`, and write unit + E2E tests.

## 2026-12-22 — Implement Rick & Morty API client

- **Did:** Created `src/api/rickAndMortyApi.ts` with `fetchCharacters` (supporting page, search query, 404 empty fallback, and `AbortSignal`) and `fetchCharacterById`.
- **Options considered:** n/a (implementing data layer for the chosen URL schema).
- **Decision & justification:** Handled 404 responses on character search by returning an empty `results` array instead of throwing an error, so empty search results render gracefully.
- **Concepts explained:** `async`/`await` execution flow, `URLSearchParams` query building, and template literals with `AbortSignal`.
- **TODO:** Implement `CatalogPage` with URL-synced pagination/search and `CharacterDetails` via nested `Outlet`, then add unit and E2E tests.
