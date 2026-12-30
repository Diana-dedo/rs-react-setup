import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  decrementQuantity,
  incrementQuantity,
  removeItem,
  selectCartItems,
  selectCartTotalCount,
  selectCartTotalPrice,
} from '../store/slices/cartSlice';

export function CartSummary() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalCount = useAppSelector(selectCartTotalCount);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  return (
    <aside aria-label="Cart summary">
      <h2>Cart ({totalCount})</h2>
      <p>Total: ${totalPrice.toFixed(2)}</p>
      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <span>
                {item.title} — ${item.price.toFixed(2)}
              </span>
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.title}`}
                onClick={() => dispatch(decrementQuantity(item.id))}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.title}`}
                onClick={() => dispatch(incrementQuantity(item.id))}
              >
                +
              </button>
              <button
                type="button"
                aria-label={`Remove ${item.title}`}
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
