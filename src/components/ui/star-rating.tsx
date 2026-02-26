import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
}

export function StarRating({ value, onChange, readonly = false }: StarRatingProps) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          className={cn(
            "transition-transform",
            !readonly && "hover:scale-125 cursor-pointer",
            readonly && "cursor-default"
          )}
        >
          <Star
            className={cn(
              "h-6 w-6 transition-colors",
              star <= value ? "fill-accent text-accent" : "text-muted-foreground/30"
            )}
          />
        </button>
      ))}
    </div>
  );
}
