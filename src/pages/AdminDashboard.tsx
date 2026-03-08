import { useEffect, useState } from "react";
import { Recycle, TreePine, Building2, MapPin, TrendingUp, BarChart3, Users, CalendarCheck, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const monthlyData = [
  { month: "Set", residuos: 32 }, { month: "Out", residuos: 38 },
  { month: "Nov", residuos: 35 }, { month: "Dez", residuos: 41 },
  { month: "Jan", residuos: 45 }, { month: "Fev", residuos: 48 },
];

const podaData = [
  { name: "Preventiva", value: 45 }, { name: "Obstrução", value: 25 },
  { name: "Risco", value: 18 }, { name: "Raiz", value: 12 },
];

const PIE_COLORS = ["hsl(152, 55%, 28%)", "hsl(170, 50%, 35%)", "hsl(85, 55%, 50%)", "hsl(45, 90%, 55%)"];

const statusColor: Record<string, string> = {
  "Agendado": "bg-eco-sky/20 text-eco-sky",
  "Concluído": "bg-primary/15 text-primary",
  "Cancelado": "bg-destructive/15 text-destructive",
  "Em andamento": "bg-accent/20 text-accent-foreground",
};

export default function AdminDashboard() {
  const { user, hasRole, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [agendamentos, setAgendamentos] = useState<any[]>([]);
  const [ecopontos, setEcopontos] = useState(0);
  const [ecopontosCheios, setEcopontosCheios] = useState(0);
  const [coletasRealizadas, setColetasRealizadas] = useState(0);
  const [alertasPendentes, setAlertasPendentes] = useState(0);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedRole, setSelectedRole] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!authLoading && user && (hasRole("ADM") || hasRole("Gerente"))) {
      loadData();
    }
  }, [user, authLoading]);

  const loadData = async () => {
    // KPIs
    const [ep, ec, col, al] = await Promise.all([
      supabase.from("ecopontos").select("id", { count: "exact", head: true }),
      supabase.from("ecopontos").select("id", { count: "exact", head: true }).eq("status", "Cheio"),
      supabase.from("coletas").select("id", { count: "exact", head: true }).eq("status_coleta", "Concluída"),
      supabase.from("alertas").select("id", { count: "exact", head: true }).eq("status_atendimento", "Pendente"),
    ]);
    setEcopontos(ep.count || 0);
    setEcopontosCheios(ec.count || 0);
    setColetasRealizadas(col.count || 0);
    setAlertasPendentes(al.count || 0);

    // Agendamentos from all users
    const { data: agData } = await supabase
      .from("agendamentos")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    if (agData) setAgendamentos(agData);

    // Users list for role management (ADM only)
    if (hasRole("ADM")) {
      const { data: profiles } = await supabase.from("profiles").select("*");
      const { data: roles } = await supabase.from("user_roles").select("*");
      if (profiles) {
        const usersWithRoles = profiles.map((p: any) => ({
          ...p,
          roles: roles?.filter((r: any) => r.user_id === p.user_id).map((r: any) => r.role) || [],
        }));
        setUsers(usersWithRoles);
      }
    }
  };

  const assignRole = async (userId: string, role: string) => {
    if (!role) return;
    const { error } = await supabase.from("user_roles").insert({ user_id: userId, role } as any);
    if (error) {
      if (error.code === "23505") {
        toast({ title: "Função já atribuída", description: "Este usuário já possui esta função.", variant: "destructive" });
      } else {
        toast({ title: "Erro", description: error.message, variant: "destructive" });
      }
    } else {
      toast({ title: "Função atribuída!", description: `Papel ${role} adicionado com sucesso.` });
      loadData();
    }
  };

  if (authLoading) return <div className="container py-20 text-center text-muted-foreground">Carregando...</div>;
  if (!hasRole("ADM") && !hasRole("Gerente")) {
    return <div className="container py-20 text-center"><p className="text-muted-foreground">Acesso restrito a administradores e gerentes.</p><Button onClick={() => navigate("/")} className="mt-4">Voltar</Button></div>;
  }

  const stats = [
    { label: "Ecopontos Monitorados", value: String(ecopontos), icon: MapPin, change: "" },
    { label: "Ecopontos Cheios", value: String(ecopontosCheios), icon: Recycle, change: "" },
    { label: "Coletas Realizadas", value: String(coletasRealizadas), icon: CalendarCheck, change: "" },
    { label: "Alertas Pendentes", value: String(alertasPendentes), icon: Building2, change: "" },
  ];

  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">🏢 Painel Administrativo</h1>
        <p className="text-muted-foreground mt-1">Visão geral da plataforma — dados em tempo real.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <Card key={s.label} className="eco-card">
            <CardContent className="flex items-start gap-3 pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="font-display text-xl font-extrabold">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Agendamentos de usuários */}
      <Card className="eco-card mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><CalendarCheck className="h-4 w-4 text-primary" /> Agendamentos de Usuários</CardTitle>
        </CardHeader>
        <CardContent>
          {agendamentos.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">Nenhum agendamento encontrado.</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {agendamentos.map((a: any) => (
                <div key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border p-4 gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground capitalize">{a.tipo}</p>
                    <p className="text-xs text-muted-foreground">{a.nome_solicitante || "—"} • {a.endereco}</p>
                    {a.telefone && <p className="text-xs text-muted-foreground">📞 {a.telefone}</p>}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{new Date(a.data_agendada).toLocaleDateString("pt-BR")}</span>
                    <Badge variant="outline" className={statusColor[a.status] || "bg-muted text-muted-foreground"}>{a.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2 mb-6">
        <Card className="eco-card">
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><BarChart3 className="h-4 w-4 text-primary" /> Resíduos Coletados (ton/mês)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="residuos" fill="hsl(152, 55%, 28%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="eco-card">
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><TreePine className="h-4 w-4 text-primary" /> Solicitações de Poda por Tipo</CardTitle></CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={podaData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {podaData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Role Management (ADM only) */}
      {hasRole("ADM") && (
        <Card className="eco-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><Shield className="h-4 w-4 text-primary" /> Gerenciar Funções de Usuários</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {users.map((u: any) => (
                <div key={u.user_id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border p-4 gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{u.nome}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                    <div className="flex gap-1 mt-1">
                      {u.roles.length === 0 && <Badge variant="outline" className="text-xs">Usuário comum</Badge>}
                      {u.roles.map((r: string) => (
                        <Badge key={r} variant="secondary" className="text-xs bg-primary/10 text-primary">{r}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select value={selectedRole[u.user_id] || ""} onValueChange={(v) => setSelectedRole(prev => ({ ...prev, [u.user_id]: v }))}>
                      <SelectTrigger className="w-32"><SelectValue placeholder="Função" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Gerente">Gerente</SelectItem>
                        <SelectItem value="Diretor">Diretor</SelectItem>
                        <SelectItem value="ADM">ADM</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="sm" onClick={() => assignRole(u.user_id, selectedRole[u.user_id])} disabled={!selectedRole[u.user_id]}>Atribuir</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
