import type { Product } from '../types/shop';
import { useAppDispatch } from '../store/hooks';
import { addItem } from '../store/slices/cartSlice';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  return (
    <article>
      <img
        src={product.image}
        alt={product.title}
        width={120}
        height={120}
        style={{ objectFit: 'contain' }}
      />
      <h3>{product.title}</h3>
      <p>${product.price.toFixed(2)}</p>
      <button type="button" onClick={() => dispatch(addItem(product))}>
        Add to cart
      </button>
    </article>
  );
}
