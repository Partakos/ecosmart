import { cn } from "@/lib/utils";

type CapacityLevel = "low" | "medium" | "high";

const config: Record<CapacityLevel, { label: string; color: string; emoji: string }> = {
  low: { label: "Baixo", color: "bg-capacity-low", emoji: "🟢" },
  medium: { label: "Médio", color: "bg-capacity-medium", emoji: "🟡" },
  high: { label: "Alto", color: "bg-capacity-high", emoji: "🔴" },
};

export function CapacityIndicator({ level, showBar = false }: { level: CapacityLevel; showBar?: boolean }) {
  const c = config[level];
  const percent = level === "low" ? 30 : level === "medium" ? 60 : 90;
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm">{c.emoji}</span>
      <span className="text-xs font-medium text-muted-foreground">{c.label}</span>
      {showBar && (
        <div className="h-2 w-20 rounded-full bg-muted overflow-hidden">
          <div className={cn("h-full rounded-full transition-all", c.color)} style={{ width: `${percent}%` }} />
        </div>
      )}
    </div>
  );
}
