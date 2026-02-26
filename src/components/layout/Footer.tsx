import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card py-8">
      <div className="container flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-2">
          <Leaf className="h-4 w-4 text-primary" />
          <span className="font-display font-bold text-foreground">EcoFort</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Transformando descarte em consciência. Prefeitura de Maceió.
        </p>
        <p className="text-xs text-muted-foreground/60">© 2026 EcoFort — Todos os direitos reservados</p>
      </div>
    </footer>
  );
}
