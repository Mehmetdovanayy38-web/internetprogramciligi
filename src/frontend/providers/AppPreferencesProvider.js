"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries } from "@/frontend/i18n/dictionaries";

const STORAGE_KEY = "cargolink:preferences";
const AppPreferencesContext = createContext(null);

function getByPath(source, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), source);
}

export function AppPreferencesProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("tr");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.theme === "dark" || parsed.theme === "light") setTheme(parsed.theme);
        if (parsed.language === "tr" || parsed.language === "en") setLanguage(parsed.language);
      }
    } catch {
      // keep defaults on malformed localStorage data
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;

    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, language }));
  }, [language, ready, theme]);

  const value = useMemo(() => {
    const dictionary = dictionaries[language] || dictionaries.tr;

    return {
      theme,
      language,
      setTheme,
      setLanguage,
      ready,
      t(path, fallback = path) {
        return getByPath(dictionary, path) || fallback;
      },
    };
  }, [language, ready, theme]);

  return <AppPreferencesContext.Provider value={value}>{children}</AppPreferencesContext.Provider>;
}

export function useAppPreferences() {
  const context = useContext(AppPreferencesContext);
  if (!context) {
    throw new Error("useAppPreferences must be used inside AppPreferencesProvider");
  }
  return context;
}
