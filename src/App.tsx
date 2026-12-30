/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { useState } from 'react';
import { Header } from './components/Header';
import type { ShopView } from './components/Header';
import { ProductList } from './components/ProductList';
import { CartSummary } from './components/CartSummary';

export function App() {
  const [activeView, setActiveView] = useState<ShopView>('catalog');

  return (
    <div>
      <Header activeView={activeView} onNavigate={setActiveView} />
      <div
        style={{
          display: 'flex',
          gap: '2rem',
          padding: '1rem',
          alignItems: 'flex-start',
        }}
      >
        <main style={{ flex: 1 }}>
          {activeView === 'catalog' ? (
            <ProductList />
          ) : (
            <section>
              <h2>About Mini-shop</h2>
              <p>Built with Redux Toolkit and React Context.</p>
            </section>
          )}
        </main>
        <CartSummary />
      </div>
    </div>
  );
}
