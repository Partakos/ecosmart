import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Leaf, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Início" },
  { to: "/ecopontos", label: "Ecopontos" },
  { to: "/agendar-coleta", label: "Coleta" },
  { to: "/entulho", label: "Entulho" },
  { to: "/volumosos", label: "Volumosos" },
  { to: "/ecoboat", label: "EcoBoat" },
  { to: "/canais", label: "Canais" },
  { to: "/cidade-limpa", label: "Cidade Limpa" },
  { to: "/farmacias", label: "Saúde" },
  { to: "/residuos-comerciais", label: "Comercial" },
  { to: "/poda", label: "Poda" },
  { to: "/ranking", label: "Ranking" },
  { to: "/educacao", label: "Educação" },
  { to: "/admin", label: "Painel" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-lg">
      {/* Institutional bar */}
      <div className="bg-primary/5 border-b border-primary/10">
        <div className="container flex items-center justify-center gap-2 py-1.5 text-[11px] text-muted-foreground">
          <Building2 className="h-3 w-3 text-primary" />
          <span>Prefeitura de Maceió — Secretaria de Desenvolvimento Sustentável e Limpeza Urbana</span>
        </div>
      </div>

      <div className="container flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg eco-gradient">
            <Leaf className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-extrabold text-foreground leading-tight">
            Maceió<br /><span className="text-primary">Digital Verde</span>
          </span>
        </Link>

        {/* Desktop */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "px-2.5 py-2 rounded-lg text-xs font-medium transition-colors",
                location.pathname === l.to
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="lg:hidden border-t bg-card animate-fade-in">
          <div className="container flex flex-col py-3 gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                  location.pathname === l.to
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
