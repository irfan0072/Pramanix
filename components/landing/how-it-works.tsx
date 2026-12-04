"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { RedDot, SectionHeader } from "./section-header";

export function HowItWorks() {
  const t = useTranslations("howItWorks");
  const steps = t.raw("steps") as Array<{
    number: string;
    title: string;
    description: string;
  }>;
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section id="how-it-works" className="py-14 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <Card
                key={step.number}
                role="button"
                tabIndex={0}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                aria-pressed={isActive}
                className={cn(
                  "h-full cursor-pointer rounded-[12px] transition-colors",
                  isActive
                    ? "border-primary bg-secondary/40"
                    : "border-border hover:border-primary/40"
                )}
              >
                <CardHeader className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <Badge variant={isActive ? "default" : "secondary"}>
                      {step.number}
                    </Badge>
                    {isActive ? <RedDot /> : null}
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {step.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {step.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
