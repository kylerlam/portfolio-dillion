"use client";

import {
  isLocale,
  type Locale,
  localeStorageKey,
  resolveLocale,
} from "./locales";
import { messages } from "./messages";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

const listeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function subscribeLocale(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === localeStorageKey) {
      memoryLocale = null;
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getClientLocaleSnapshot(): Locale {
  if (memoryLocale) return memoryLocale;
  try {
    const saved = localStorage.getItem(localeStorageKey);
    if (isLocale(saved)) return saved;
  } catch {
    // Fall back to browser language detection when storage is unavailable.
  }
  return resolveLocale(navigator.languages);
}

function getServerLocaleSnapshot(): Locale {
  // Match the static English HTML during SSR and initial hydration.
  return "en";
}

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    memoryLocale = nextLocale;
    try {
      localStorage.setItem(localeStorageKey, nextLocale);
    } catch {
      // Keep the selection in memory for this visit if storage is blocked.
    }
    listeners.forEach((listener) => listener());
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return { ...context, t: messages[context.locale] };
}
