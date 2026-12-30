import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { store } from './store';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).

function renderApp() {
  return render(
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>,
  );
}

function BrokenThemeConsumer() {
  useTheme();
  return null;
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.dataset.theme = 'light';
});

describe('App Cart', () => {
  it('renders the starting heading', async () => {
    renderApp();
    expect(await screen.findByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
  });

  it('catalog and add to cart', async () => {
    const user = userEvent.setup();
    renderApp();
    const addButtons = await screen.findAllByRole('button', {
      name: /add to cart/iu,
    });
    await user.click(addButtons[0]);
    expect(screen.getByRole('heading', { name: 'Cart (1)' })).toBeInTheDocument();
  });

  it('change quantity and delete', async () => {
    const user = userEvent.setup();
    renderApp();

    const increaseButton = screen.getByRole('button', {
      name: /increase quantity/iu,
    });
    await user.click(increaseButton);
    expect(screen.getByRole('heading', { name: 'Cart (2)' })).toBeInTheDocument();

    const decreaseButton = screen.getByRole('button', {
      name: /decrease quantity/iu,
    });
    await user.click(decreaseButton);
    expect(screen.getByRole('heading', { name: 'Cart (1)' })).toBeInTheDocument();

    const removeButton = screen.getByRole('button', {
      name: /remove/iu,
    });
    await user.click(removeButton);
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });
});

describe('App Navigation and Theme', () => {
  it('switches views and keeps cart summary visible', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: 'About' }));
    expect(screen.getByRole('heading', { name: 'About Mini-shop' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cart (0)' })).toBeInTheDocument();
  });

  it('toggles light and dark theme and throws outside provider', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /dark mode/iu }));
    expect(document.documentElement.dataset.theme).toBe('dark');

    await user.click(screen.getByRole('button', { name: /light mode/iu }));
    expect(document.documentElement.dataset.theme).toBe('light');

    expect(() => render(<BrokenThemeConsumer />)).toThrow(
      'useTheme must be used within a ThemeProvider',
    );
  });
});
