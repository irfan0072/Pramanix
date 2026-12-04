"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, FileCheck2, Stethoscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CitationChip } from "./citation-chip";
import { RedDot } from "./section-header";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="animate-hero-enter flex flex-col items-start gap-6 lg:col-span-7">
          <Badge variant="secondary" className="gap-2 px-3 py-1 text-xs">
            <RedDot className="size-2" />
            <span>{t("badge")}</span>
          </Badge>

          <h1
            data-testid="hero-headline"
            className="font-bold tracking-tight text-foreground"
          >
            {t("headline")}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            {t("subtext")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg" className="rounded-[10px]">
              <Link href="/app/ask">
                <span>{t("primaryCta")}</span>
                <ArrowRight data-icon="inline-end" strokeWidth={1.5} />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-[10px]"
            >
              <a href="#how-it-works">{t("secondaryCta")}</a>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="mx-auto w-full max-w-sm rounded-[12px] border-border shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between gap-2 border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-[10px] bg-secondary text-primary">
                  <Stethoscope className="size-4" strokeWidth={1.5} />
                </span>
                <CardTitle className="text-sm font-semibold text-foreground">
                  {t("mock.headerTitle")}
                </CardTitle>
              </div>
              <Badge variant="outline" className="text-xs">
                {t("mock.sampleTag")}
              </Badge>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 pt-4">
              <div className="self-end rounded-[12px] rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                {t("mock.userPrompt")}
              </div>

              <div className="flex flex-col gap-2 rounded-[12px] rounded-tl-sm border border-border bg-secondary/50 p-4 text-sm leading-relaxed text-foreground">
                <p>
                  {t("mock.assistantLead")}{" "}
                  <CitationChip
                    label={t("mock.citationChip")}
                    sourceTitle={t("mock.sourceTitle")}
                    sourceDoc={t("mock.sourceDoc")}
                    sourceSnippet={t("mock.sourceSnippet")}
                  />
                </p>
                <Separator />
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <FileCheck2
                    className="size-4 shrink-0 text-info"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{t("mock.assistantNote")}</span>
                </div>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                {t("mock.sourceHint")}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
