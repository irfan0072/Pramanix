import { CheckCircle2, AlertTriangle, ShieldAlert } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

export type SafetyState = "ok" | "check" | "block";

interface SafetyResultProps {
  state: SafetyState;
  stateLabel: string;
  title: string;
  description: string;
}

export function SafetyResult({
  state,
  stateLabel,
  title,
  description,
}: SafetyResultProps) {
  const variantMap = {
    ok: "success",
    check: "warning",
    block: "destructive",
  } as const;

  const Icon =
    state === "ok"
      ? CheckCircle2
      : state === "check"
        ? AlertTriangle
        : ShieldAlert;

  return (
    <Alert variant={variantMap[state]} className="rounded-[12px] p-4">
      <Icon strokeWidth={1.5} aria-hidden="true" />
      <AlertTitle className="flex flex-wrap items-center gap-2 text-base font-semibold">
        <Badge variant={variantMap[state]}>{stateLabel}</Badge>
        <span>{title}</span>
      </AlertTitle>
      <AlertDescription className="mt-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </AlertDescription>
    </Alert>
  );
}
