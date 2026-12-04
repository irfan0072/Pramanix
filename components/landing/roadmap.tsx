import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionHeader } from "./section-header";

export function Roadmap() {
  const t = useTranslations("roadmap");
  const stages = t.raw("stages") as Array<{
    step: string;
    status: string;
    title: string;
    description: string;
  }>;

  return (
    <section id="roadmap" className="bg-secondary/60 py-14 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="flex flex-col gap-4">
          <Progress value={20} className="h-2" aria-label={t("title")} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {stages.map((stage, idx) => (
              <Card
                key={stage.step}
                className="h-full rounded-[12px] border-border"
              >
                <CardHeader className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {stage.step}
                    </span>
                    <Badge variant={idx === 0 ? "default" : "secondary"}>
                      {stage.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-base font-semibold leading-snug text-foreground">
                    {stage.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {stage.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
