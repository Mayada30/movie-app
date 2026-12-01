import { create } from "zustand";
import { persist } from "zustand/middleware";
import { applyTheme } from "../utils/applyTheme";
import { getInitialTheme } from "../utils/getInitialTheme";

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: getInitialTheme(),

      toggleTheme: () => {
        const newTheme = get().theme === "light" ? "dark" : "light";
        applyTheme(newTheme);
        set({ theme: newTheme });
      },

      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
    }),
    {
      name: "theme-storage",
      // runs after the saved theme is loaded -> put the "dark" class on <html>
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme);
        }
      },
    },
  ),
);
