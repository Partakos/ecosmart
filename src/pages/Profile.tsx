import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Save, Building2, Phone, CreditCard, Eye } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function Profile() {
  const { user, loading: authLoading, hasRole } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [empresa, setEmpresa] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
      return;
    }
    if (user) {
      loadProfile();
    }
  }, [user, authLoading]);

  const loadProfile = async () => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user!.id)
      .single();
    if (data) {
      setNome(data.nome || "");
      setEmail(data.email || "");
      setCpf((data as any).cpf || "");
      setTelefone((data as any).telefone || "");
      setEmpresa((data as any).empresa || "");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase
      .from("profiles")
      .update({ nome, cpf, telefone, empresa } as any)
      .eq("user_id", user!.id);
    setLoading(false);
    if (error) {
      toast({ title: "Erro ao salvar", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Perfil atualizado!", description: "Seus dados foram salvos com sucesso." });
    }
  };

  if (authLoading) return <div className="container py-20 text-center text-muted-foreground">Carregando...</div>;

  return (
    <div className="container max-w-lg py-10">
      <Card className="eco-card">
        <CardHeader className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl eco-gradient">
            <User className="h-7 w-7 text-primary-foreground" />
          </div>
          <CardTitle className="font-display text-2xl">Meu Perfil</CardTitle>
          <CardDescription>Complete seu cadastro para agilizar seus agendamentos.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label>Nome completo</Label>
              <Input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" required />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={email} disabled className="bg-muted" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" /> Telefone <span className="text-xs text-muted-foreground">(opcional)</span>
              </Label>
              <Input value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(82) 99999-0000" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" /> CPF <span className="text-xs text-muted-foreground">(opcional)</span>
              </Label>
              <Input value={cpf} onChange={(e) => setCpf(e.target.value)} placeholder="000.000.000-00" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" /> Empresa <span className="text-xs text-muted-foreground">(opcional)</span>
              </Label>
              <Input value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Nome da empresa (se vinculado)" />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? "Salvando..." : "Salvar Perfil"}
            </Button>
          </form>

          {/* Simulation button for ADM/Gerente */}
          {(hasRole("ADM") || hasRole("Gerente")) && (
            <div className="mt-6 pt-4 border-t border-border">
              <Button
                variant="outline"
                className="w-full border-amber-300 text-amber-700 hover:bg-amber-50"
                onClick={() => navigate("/simulacao")}
              >
                <Eye className="h-4 w-4 mr-2" />
                🎮 Modo Simulação — Ver Dashboard Completo
              </Button>
              <p className="text-[10px] text-muted-foreground text-center mt-2">
                Visualize como o sistema funciona com dados robustos simulados
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
