"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { RedDot } from "./section-header";
import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";

const NAV_ITEMS = [
  { key: "why", href: "#why" },
  { key: "howItWorks", href: "#how-it-works" },
  { key: "features", href: "#features" },
  { key: "safety", href: "#safety" },
  { key: "roles", href: "#roles" },
  { key: "faq", href: "#faq" },
] as const;

export function Header() {
  const t = useTranslations("header");
  const brand = useTranslations("brand");
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-semibold tracking-tight text-foreground"
        >
          <RedDot />
          <span className="text-lg font-bold text-primary">
            {brand("name")}
          </span>
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {NAV_ITEMS.map((item) => (
              <NavigationMenuItem key={item.key}>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <a
                    href={item.href}
                    className="bg-transparent text-sm font-medium text-foreground/85 hover:text-primary"
                  >
                    {t(`nav.${item.key}`)}
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <LanguageToggle className="hidden sm:inline-flex" />
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            className="hidden rounded-[10px] sm:inline-flex"
          >
            <Link href="/app/ask">
              <span>{t("tryPrototype")}</span>
              <ArrowRight data-icon="inline-end" strokeWidth={1.5} />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-9 rounded-[10px] lg:hidden"
                aria-label={t("openMenu")}
              >
                <Menu strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-6">
              <SheetHeader className="text-left">
                <SheetTitle className="flex items-center gap-2">
                  <RedDot />
                  <span className="text-primary">{brand("name")}</span>
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label={t("menuTitle")}
                className="mt-6 flex flex-col gap-2"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-[10px] px-3 py-2 text-base font-medium text-foreground hover:bg-secondary"
                  >
                    {t(`nav.${item.key}`)}
                  </a>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {t("langLabel")}
                  </span>
                  <LanguageToggle />
                </div>
                <Button asChild className="w-full rounded-[10px]">
                  <Link href="/app/ask" onClick={() => setOpen(false)}>
                    <span>{t("tryPrototype")}</span>
                    <ArrowRight data-icon="inline-end" strokeWidth={1.5} />
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
