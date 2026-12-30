import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchProducts,
  selectProducts,
  selectProductsError,
  selectProductsStatus,
} from '../store/slices/productsSlice';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchProducts());
    }
  }, [status, dispatch]);
  if (status === 'loading') {
    return <p>Loading products...</p>;
  }
  if (status === 'failed') {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => void dispatch(fetchProducts())}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <section aria-label="Products">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
