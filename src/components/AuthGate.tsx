import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LogIn, UserPlus } from "lucide-react";

interface AuthGateProps {
  children: React.ReactNode;
  message?: string;
}

export default function AuthGate({ children, message = "Faça login para acessar esta funcionalidade." }: AuthGateProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="py-12 text-center text-muted-foreground">Carregando...</div>;
  }

  if (!user) {
    return (
      <Card className="eco-card max-w-md mx-auto">
        <CardContent className="py-10 text-center space-y-4">
          <LogIn className="h-12 w-12 mx-auto text-primary" />
          <h3 className="font-display text-xl font-bold">Acesso Necessário</h3>
          <p className="text-sm text-muted-foreground">{message}</p>
          <div className="flex gap-3 justify-center">
            <Button asChild>
              <Link to="/login"><LogIn className="h-4 w-4 mr-2" /> Entrar</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/login"><UserPlus className="h-4 w-4 mr-2" /> Cadastrar</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return <>{children}</>;
}
