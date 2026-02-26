import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  to: string;
  variant?: "default" | "highlight";
}

export function ActionCard({ icon: Icon, title, description, to, variant = "default" }: ActionCardProps) {
  return (
    <Link
      to={to}
      className={cn(
        "group flex flex-col items-center gap-3 rounded-xl border p-6 text-center transition-all duration-300 hover:-translate-y-1",
        "eco-card hover:eco-card-elevated",
        variant === "default" && "bg-card border-border hover:border-primary/30",
        variant === "highlight" && "eco-gradient border-transparent text-primary-foreground"
      )}
    >
      <div
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
          variant === "default" && "bg-secondary text-secondary-foreground",
          variant === "highlight" && "bg-primary-foreground/20 text-primary-foreground"
        )}
      >
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <p className={cn(
        "text-sm leading-relaxed",
        variant === "default" && "text-muted-foreground",
        variant === "highlight" && "text-primary-foreground/80"
      )}>{description}</p>
    </Link>
  );
}
