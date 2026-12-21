import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App routing', () => {
  it('renders navigation and redirects to characters page by default', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
    expect(screen.getByText(/characters list coming soon/iu)).toBeInTheDocument();
  });

  it('renders 404 page on unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-route']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /404/iu })).toBeInTheDocument();
  });

  it('renders about page when navigating to /about', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
  });
});
