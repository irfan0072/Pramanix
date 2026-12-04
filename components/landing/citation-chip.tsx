"use client";

import { Badge } from "@/components/ui/badge";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

interface CitationChipProps {
  label: string;
  sourceTitle: string;
  sourceDoc: string;
  sourceSnippet: string;
  onClick?: () => void;
}

export function CitationChip({
  label,
  sourceTitle,
  sourceDoc,
  sourceSnippet,
  onClick,
}: CitationChipProps) {
  return (
    <HoverCard openDelay={100} closeDelay={100}>
      <HoverCardTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          className="inline-flex items-center align-baseline focus-visible:outline-none"
        >
          <Badge
            variant="info"
            className="cursor-pointer font-mono text-xs hover:bg-info/20"
          >
            {label}
          </Badge>
        </button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80 rounded-[12px] p-4" align="start">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-info">
            {sourceTitle}
          </p>
          <p className="text-sm font-medium text-foreground">{sourceDoc}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {sourceSnippet}
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
