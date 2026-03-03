import { Leaf, Building2, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card py-10">
      <div className="container flex flex-col items-center gap-4 text-center">
        {/* Institutional Identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl eco-gradient">
            <Leaf className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="text-left">
            <span className="font-display font-extrabold text-foreground text-lg">
              Maceió <span className="text-primary">Digital Verde</span>
            </span>
            <p className="text-[11px] text-muted-foreground leading-tight">Gestão Inteligente de Resíduos</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Building2 className="h-4 w-4 text-primary" />
            Prefeitura de Maceió
          </div>
          <p className="text-xs text-muted-foreground">
            Secretaria de Desenvolvimento Sustentável e Limpeza Urbana
          </p>
        </div>

        <p className="text-sm font-display font-semibold text-primary italic">
          "Maceió Mais Sustentável, Mais Humana, Mais Inteligente"
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground/60">
          <span>© 2026 Maceió Digital Verde — Todos os direitos reservados</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:flex items-center gap-1">
            <Globe className="h-3 w-3" /> Tecnologia a serviço da população
          </span>
        </div>
      </div>
    </footer>
  );
}
