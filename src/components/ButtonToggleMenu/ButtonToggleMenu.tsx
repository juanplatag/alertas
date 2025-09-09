// src/components/ButtonToggleMenu/ButtonToggleMenu.tsx
import { useTheme } from '../../context/ThemeContext';

export const ButtonToggleMenu = () => {
  const { toggleMenu } = useTheme();

  return (
    <button 
      id="button-toggle-menu" 
      className="nav-link p-2"
      onClick={toggleMenu}
      aria-label="Toggle menu"
    >
      <span className="sr-only">Menu Toggle Button</span>
      <span className="flex items-center justify-center">
        <i className="ri-menu-2-fill text-2xl" />
      </span>
    </button>
  );
};