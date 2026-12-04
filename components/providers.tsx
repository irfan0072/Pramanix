"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from "next-intl";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

export type Locale = "bn" | "en";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
}

const LocaleContext = React.createContext<LocaleContextValue>({
  locale: "bn",
  setLocale: () => {},
});

export function useAppLocale() {
  return React.useContext(LocaleContext);
}

const MESSAGES = {
  bn: bnMessages,
  en: enMessages,
} as const;

const LOCALE_EVENT = "pramanix-locale-change";

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getClientLocale(): Locale {
  const saved = window.localStorage.getItem("pramanix-locale");
  return saved === "en" ? "en" : "bn";
}

function getServerLocale(): Locale {
  return "bn";
}

export function Providers({ children }: { children: React.ReactNode }) {
  const locale = React.useSyncExternalStore(
    subscribeLocale,
    getClientLocale,
    getServerLocale
  );

  React.useEffect(() => {
    document.documentElement.lang = locale;
    document.title = MESSAGES[locale].meta.title;
  }, [locale]);

  const setLocale = React.useCallback((next: Locale) => {
    window.localStorage.setItem("pramanix-locale", next);
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; SameSite=Lax`;
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <LocaleContext.Provider value={{ locale, setLocale }}>
        <NextIntlClientProvider
          locale={locale}
          messages={MESSAGES[locale]}
          timeZone="Asia/Dhaka"
        >
          <TooltipProvider delayDuration={150}>
            {children}
            <Toaster position="bottom-right" />
          </TooltipProvider>
        </NextIntlClientProvider>
      </LocaleContext.Provider>
    </ThemeProvider>
  );
}
