import { useCallback, useEffect, useState } from "react";
import { readTheme, writeTheme, type ThemeName } from "../lib/storage.ts";

export function useTheme() {
  const [theme, setTheme] = useState<ThemeName>(() => readTheme());

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    writeTheme(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggle };
}
