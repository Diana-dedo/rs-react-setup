import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import cartReducer, { type CartState } from './slices/cartSlice';

const CART_STORAGE_KEY = 'mini-shop-cart';

function loadCartFromStorage(): CartState | undefined {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return undefined;

    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'items' in parsed &&
      Array.isArray(parsed.items)
    ) {
      return parsed as CartState;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

const preloadedCart = loadCartFromStorage();

export const store = configureStore({
  reducer: { cart: cartReducer, products: productsReducer },
  preloadedState: preloadedCart ? { cart: preloadedCart } : undefined,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

store.subscribe(() => {
  try {
    const cartState = store.getState().cart;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
  } catch {}
});
