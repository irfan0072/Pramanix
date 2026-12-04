"use client";

import { useTranslations } from "next-intl";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useAppLocale, type Locale } from "@/components/providers";

export function LanguageToggle({ className }: { className?: string }) {
  const t = useTranslations("header");
  const { locale, setLocale } = useAppLocale();

  return (
    <ToggleGroup
      type="single"
      value={locale}
      onValueChange={(value) => {
        if (value === "bn" || value === "en") {
          setLocale(value as Locale);
        }
      }}
      variant="outline"
      size="sm"
      aria-label={t("langLabel")}
      className={className}
    >
      <ToggleGroupItem
        value="bn"
        aria-label="বাংলা"
        data-testid="lang-bn"
        className="px-2.5 text-xs font-medium"
      >
        বাং
      </ToggleGroupItem>
      <ToggleGroupItem
        value="en"
        aria-label="English"
        data-testid="lang-en"
        className="px-2.5 text-xs font-medium"
      >
        EN
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
