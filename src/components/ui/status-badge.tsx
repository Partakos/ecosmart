import { cn } from "@/lib/utils";

type StatusType = "aguardando" | "vistoria" | "programado" | "finalizado";

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  aguardando: { label: "Aguardando análise", className: "bg-accent/20 text-accent-foreground" },
  vistoria: { label: "Em vistoria", className: "bg-eco-sky/20 text-eco-sky" },
  programado: { label: "Programado", className: "bg-eco-lime/20 text-foreground" },
  finalizado: { label: "Finalizado", className: "bg-primary/15 text-primary" },
};

export function StatusBadge({ status }: { status: StatusType }) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", config.className)}>
      {config.label}
    </span>
  );
}
