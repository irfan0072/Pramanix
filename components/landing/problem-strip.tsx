import { useTranslations } from "next-intl";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionHeader } from "./section-header";

export function ProblemStrip() {
  const t = useTranslations("problem");
  const facts = t.raw("facts") as Array<{
    stat: string;
    label: string;
    detail: string;
  }>;

  return (
    <section id="why" className="bg-secondary/60 py-14 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {facts.map((fact) => (
            <Card
              key={fact.stat}
              className="flex h-full flex-col justify-between rounded-[12px] border-border"
            >
              <CardHeader className="flex flex-col gap-2">
                <CardTitle className="text-xl font-bold text-primary">
                  {fact.stat}
                </CardTitle>
                <CardDescription className="text-base font-medium leading-relaxed text-foreground">
                  {fact.label}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Separator className="mb-3" />
                <p className="text-sm text-muted-foreground">{fact.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-sm text-muted-foreground">{t("source")}</p>
      </div>
    </section>
  );
}
