# Decision log — Mini-shop (Task 3)

## Decision 1: State Management Library — Redux Toolkit

- **Date:** 2026-12-27
- **Decision:** Use **Redux Toolkit** (`@reduxjs/toolkit` and `react-redux`) for global state management.
- **Rationale:** Redux Toolkit provides a strict, predictable architecture that scales safely as the project grows. From a learning perspective, working with slices, actions, and typed hooks gives deeper hands-on understanding of structured state management flows (and pairs naturally with RTK Query in Task 4).

## Decision 2: Store Shape and Derived Cart Totals

- **Date:** 2026-12-27
- **Decision:** Split the Redux store into two slices (`products` and `cart`), store essential product snapshots (`id`, `title`, `price`, `image`, `quantity`) inside `cart.items`, and compute `totalCount` and `totalPrice` via selectors rather than storing them in state.
- **Rationale:** Keeping product details inside cart items makes the cart self-contained and immediately renderable from `localStorage` without waiting for catalog fetches. Computing totals dynamically via selectors prevents state desynchronization bugs.

## Decision 3: Context vs Store (Theme in Context, Cart in Store)

- **Date:** 2026-12-27
- **Decision:** Keep the light/dark theme in React Context (`ThemeContext`) and keep products and cart state in the Redux store.
- **Rationale:** React Context triggers re-renders in all consuming components whenever its value changes. This makes it ideal for infrequent global UI changes like theme toggling (where most of the app needs to update), but inefficient for frequently changing state like cart quantities, where Redux selectors ensure only subscribed components re-render.

## Decision 4: E2E Test Scope and File Structure

- **Date:** 2026-12-27
- **Decision:** Cover the four core user journeys (add to cart, update item quantity, cart persistence across reloads/navigation, and theme switching) split into two separate spec files: `e2e/cart.spec.ts` and `e2e/theme.spec.ts`.
- **Rationale:** Separating cart flows from theme switching keeps test suites focused, readable, and easier to maintain.

## Decision 5: Cart Persistence via preloadedState and store.subscribe

- **Date:** 2026-12-29
- **Decision:** Hydrate initial cart state using `configureStore`'s `preloadedState` with `try/catch` validation, and persist updates to `localStorage` via `store.subscribe()`.
- **Rationale:** Keeps storage synchronization decoupled from React components while safely guarding against corrupted JSON in `localStorage`.

## Decision 6: Theme Management via Context API

- **Date:** 2026-12-29
- **Decision:** Implement light/dark theme switching via `ThemeContext` and `ThemeProvider`, persisting the choice in `localStorage` and toggling `data-theme` on `document.documentElement` inside `useEffect`.
- **Rationale:** Satisfies the requirement for app-wide theme toggling without direct DOM manipulation outside `useEffect`, while providing a custom `useTheme` hook that fails fast if used outside the provider.

## Decision 7: View Navigation and Sticky Cart Summary Layout

- **Date:** 2026-12-29
- **Decision:** Implement lightweight tab/view navigation (`catalog` and `about` views) managed in `App.tsx` while keeping `Header` (with theme toggle) and `CartSummary` mounted outside the view switch.
- **Rationale:** Avoids extra router dependencies and sub-path issues on GitHub Pages while guaranteeing instant view switching and persistent cart summary visibility across navigation.

## Decision 8: Switch Product Data Source to Local products.json

- **Date:** 2026-12-30
- **Decision:** Replace the external `fakestoreapi.com` network request with a local `src/data/products.json` catalog while keeping the `fetchProducts` async thunk interface intact.
- **Rationale:** `fakestoreapi.com` returned CORS/network failures from localhost, whereas a local JSON file (explicitly permitted by the task spec) guarantees fast, deterministic rendering and reliable E2E tests.

## Session Summary — Unit and E2E Tests Complete

- **Date:** 2026-12-30
- **Completed:**
  - Added integration and unit tests in `src/App.test.tsx` covering product rendering, cart operations, view navigation, and `ThemeContext` (achieving **86.32%** statement coverage, above the 80% threshold).
  - Replaced starter smoke spec with `e2e/cart.spec.ts` and `e2e/theme.spec.ts` covering add to cart, quantity updates, navigation/reload persistence, and theme switching against `pnpm build && pnpm preview`.
  - Verified `pnpm lint`, `pnpm format`, `pnpm coverage`, and `pnpm e2e` all pass cleanly.
