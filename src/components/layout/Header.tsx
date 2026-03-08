import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Leaf, Building2, LogIn, LogOut, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const publicLinks = [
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
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, hasRole, signOut } = useAuth();

  const links = [
    ...publicLinks,
    ...(user && (hasRole("Gerente") || hasRole("ADM"))
      ? [{ to: "/admin", label: "Painel" }]
      : []),
    ...(user && (hasRole("Diretor") || hasRole("ADM"))
      ? [{ to: "/monitoramento", label: "Monitoramento" }]
      : []),
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-lg">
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

        <div className="flex items-center gap-2">
          {user ? (
            <div className="hidden lg:flex items-center gap-2">
              <Link to="/perfil" className="text-xs text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors">
                <User className="h-3 w-3" />
                {user.email?.split("@")[0]}
              </Link>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-1" /> Sair
              </Button>
            </div>
          ) : (
            <Button variant="default" size="sm" className="hidden lg:flex" onClick={() => navigate("/login")}>
              <LogIn className="h-4 w-4 mr-1" /> Entrar
            </Button>
          )}
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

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
            {user ? (
              <>
                <Link to="/perfil" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted flex items-center gap-2">
                  <User className="h-4 w-4" /> Meu Perfil
                </Link>
                <Button variant="ghost" className="justify-start mt-2" onClick={handleSignOut}>
                  <LogOut className="h-4 w-4 mr-2" /> Sair ({user.email?.split("@")[0]})
                </Button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-base font-medium text-primary">
                Entrar
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
