import { cn } from "@/lib/utils";

export function RedDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-2.5 shrink-0 rounded-full bg-destructive",
        className
      )}
    />
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-primary uppercase">
          <RedDot className="size-2" />
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="font-semibold tracking-tight text-foreground">{title}</h2>
      {subtitle ? (
        <p className="text-muted-foreground leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}
