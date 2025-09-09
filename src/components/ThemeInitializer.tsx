// src/components/ThemeInitializer.tsx
import { useEffect } from 'react';

export const ThemeInitializer = () => {
  useEffect(() => {
    // Carga dinámica del script
    const script = document.createElement('script');
    script.src = '/assets/js/app.js'; // Asume que está en public/
    script.async = true;
    
    script.onload = () => {
      if (window.App && window.ThemeCustomizer) {
        new window.App().init();
        new window.ThemeCustomizer().init();
      }
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
};