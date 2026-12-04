import type { LucideIcon } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <Card className="h-full rounded-[12px] border-border transition-colors hover:border-primary/40">
      <CardHeader className="flex flex-col gap-3">
        <div className="flex size-10 items-center justify-center rounded-[10px] bg-secondary text-primary">
          <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <CardTitle className="text-lg font-semibold leading-snug text-foreground">
          {title}
        </CardTitle>
        <CardDescription className="text-base leading-relaxed text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
