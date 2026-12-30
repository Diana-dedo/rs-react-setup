import { useTheme } from '../context/ThemeContext';

export type ShopView = 'catalog' | 'about';

interface HeaderProps {
  activeView: ShopView;
  onNavigate: (view: ShopView) => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header>
      <h1>Mini-shop</h1>
      <nav>
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          aria-current={activeView === 'catalog' ? 'page' : undefined}
        >
          Catalog
        </button>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-current={activeView === 'about' ? 'page' : undefined}
        >
          About
        </button>
        <button type="button" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </nav>
    </header>
  );
}
