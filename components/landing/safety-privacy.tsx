"use client";

import { useTranslations } from "next-intl";
import { ShieldCheck, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SectionHeader } from "./section-header";

export function SafetyPrivacy() {
  const t = useTranslations("safety");
  const points = t.raw("points") as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section id="safety" className="bg-secondary/60 py-14 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Alert className="rounded-[12px] border-primary/30 bg-card p-5">
              <ShieldCheck
                className="text-primary"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <AlertTitle className="text-base font-semibold text-foreground">
                {t("alertTitle")}
              </AlertTitle>
              <AlertDescription className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t("alertDesc")}
              </AlertDescription>
            </Alert>

            <div className="flex items-center gap-2 rounded-[12px] border border-border bg-card p-4 text-sm text-foreground">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 font-medium text-info underline decoration-dotted underline-offset-4"
                  >
                    <Info className="size-4" strokeWidth={1.5} />
                    <span>{t("deidentifiedTerm")}</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs text-xs leading-relaxed">
                  {t("deidentifiedTooltip")}
                </TooltipContent>
              </Tooltip>
              <span className="text-muted-foreground">—</span>
              <span className="text-xs text-muted-foreground">
                {t("deidentifiedTooltip")}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="rounded-[12px] border border-border bg-card px-5"
            >
              {points.map((point, idx) => (
                <AccordionItem key={point.title} value={`item-${idx}`}>
                  <AccordionTrigger className="text-left text-base font-medium text-foreground">
                    {point.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {point.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
