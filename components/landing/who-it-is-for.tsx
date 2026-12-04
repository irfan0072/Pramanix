"use client";

import { useTranslations } from "next-intl";
import { Stethoscope, GraduationCap, Microscope, Building2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { SectionHeader } from "./section-header";

const ROLE_KEYS = [
  { key: "doctors", icon: Stethoscope },
  { key: "students", icon: GraduationCap },
  { key: "researchers", icon: Microscope },
  { key: "clinics", icon: Building2 },
] as const;

export function WhoItIsFor() {
  const t = useTranslations("roles");

  return (
    <section id="roles" className="py-14 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <Tabs defaultValue="doctors" className="w-full">
          <TabsList className="grid h-auto w-full grid-cols-2 gap-1 p-1 sm:grid-cols-4">
            {ROLE_KEYS.map(({ key }) => (
              <TabsTrigger key={key} value={key} className="py-2 text-sm">
                {t(`items.${key}.tab`)}
              </TabsTrigger>
            ))}
          </TabsList>

          {ROLE_KEYS.map(({ key, icon: Icon }) => (
            <TabsContent key={key} value={key} className="mt-6">
              <Card className="rounded-[12px] border-border">
                <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-primary">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-xl font-semibold text-foreground">
                      {t(`items.${key}.title`)}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed text-muted-foreground">
                      {t(`items.${key}.line`)}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
