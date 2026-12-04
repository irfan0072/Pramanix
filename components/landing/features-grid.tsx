import { useTranslations } from "next-intl";
import {
  FileCheck2,
  ShieldCheck,
  KeyRound,
  Languages,
  BookOpenCheck,
  Users,
} from "lucide-react";
import { FeatureCard } from "./feature-card";
import { SectionHeader } from "./section-header";

const FEATURE_ICONS = [
  FileCheck2,
  ShieldCheck,
  KeyRound,
  Languages,
  BookOpenCheck,
  Users,
] as const;

export function FeaturesGrid() {
  const t = useTranslations("features");
  const items = t.raw("items") as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section id="features" className="bg-secondary/60 py-14 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <FeatureCard
              key={item.title}
              icon={FEATURE_ICONS[idx % FEATURE_ICONS.length]}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
