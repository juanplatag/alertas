// src/context/ThemeContext.tsx
import { createContext, useContext, useState } from "react";
import { ThemeConfig } from "../types/theme";

type ThemeContextType = {
  config: ThemeConfig;
  toggleMenu: () => void;
  toggleMenuMan: () => void;
  toggleThemeMode: () => void;
  // Otras funciones que necesites exponer
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [config, setConfig] = useState<ThemeConfig>(() => {
    const savedConfig = localStorage.getItem("__ATTEX_CONFIG__");
    return savedConfig ? JSON.parse(savedConfig) : defaultConfig;
  });

  // Función para alternar el menú
  const toggleMenu = () => {
    const currentView = config.sidenav.view;
    let newView: ThemeConfig["sidenav"]["view"];
    //console.log("newView  " + newView);

    if (window.innerWidth <= 1140) {
      //console.log("Comportamiento móvil activado");
      // Comportamiento móvil
      document.documentElement.classList.toggle("sidenav-enable");
      if (document.documentElement.classList.contains("sidenav-enable")) {
        showBackdrop();
      } else {
        hideBackdrop();
      }
    } else {

      const divElement = document.getElementById("menuval");
      if (currentView === "hidden" || currentView === "sm") {
        newView = "default";
        if (divElement.style.display === "none") {
          divElement.style.display = "block";
        } else {
          divElement.style.display = "none";
        }
      } else {
        newView = config.sidenav.view === "default" ? "sm" : "default";
        if (divElement.style.display === "none") {
          divElement.style.display = "block";
        } else {
          divElement.style.display = "none";
        }
      }
      setConfig((prev) => ({
        ...prev,
        sidenav: { ...prev.sidenav, view: newView },
      }));
    }
  };

  const toggleMenuMan = () => {
    if (window.innerWidth <= 1140) {
      document.documentElement.classList.toggle("sidenav-enable");
      if (document.documentElement.classList.contains("sidenav-enable")) {
        showBackdrop();
      } else {
        hideBackdrop();
      }
    }
  };

  const showBackdrop = () => {
    const backdrop = document.createElement("div");
    backdrop.id = "backdrop";
    backdrop.className =
      "transition-all fixed inset-0 z-40 bg-gray-900 bg-opacity-50 dark:bg-opacity-80";
    backdrop.onclick = () => {
      document.documentElement.classList.remove("sidenav-enable");
      hideBackdrop();
    };
    document.body.appendChild(backdrop);
    document.body.style.overflow = "hidden";
  };

  // Funciones para el backdrop (pueden moverse a un hook separado)

  const hideBackdrop = () => {
    const backdrop = document.getElementById("backdrop");
    if (backdrop) {
      document.body.removeChild(backdrop);
      document.body.style.overflow = "";
    }
  };

  return (
    <ThemeContext.Provider value={{ config, toggleMenu, toggleMenuMan }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
