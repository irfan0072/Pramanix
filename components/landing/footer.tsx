"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ExternalLink, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RedDot } from "./section-header";
import { LanguageToggle } from "./language-toggle";

export function Footer() {
  const t = useTranslations("footer");
  const brand = useTranslations("brand");

  return (
    <footer className="mt-auto border-t border-border bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-bold text-primary"
            >
              <RedDot />
              <span>{brand("name")}</span>
            </Link>
            <p className="text-sm text-muted-foreground">{t("note")}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-[10px]"
            >
              <a
                href="https://github.com/irfan0072/Pramanix"
                target="_blank"
                rel="noreferrer"
              >
                <span>{t("github")}</span>
                <ExternalLink data-icon="inline-end" strokeWidth={1.5} />
              </a>
            </Button>

            <Dialog>
              <DialogTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="rounded-[10px]"
                >
                  <Info data-icon="inline-start" strokeWidth={1.5} />
                  <span>{t("disclaimerBtn")}</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-[12px]">
                <DialogHeader>
                  <DialogTitle>{t("disclaimerDialogTitle")}</DialogTitle>
                  <DialogDescription className="pt-2 text-sm leading-relaxed">
                    {t("disclaimerDialogBody")}
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            <LanguageToggle />
          </div>
        </div>

        <Separator />

        <p className="text-sm text-muted-foreground">{t("disclaimer")}</p>
      </div>
    </footer>
  );
}
