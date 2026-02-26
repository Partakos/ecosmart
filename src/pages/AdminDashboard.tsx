import { Recycle, TreePine, Building2, MapPin, TrendingUp, BarChart3, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const stats = [
  { label: "Resíduos Coletados", value: "48.2 ton", icon: Recycle, change: "+12%" },
  { label: "Solicitações de Poda", value: "127", icon: TreePine, change: "+8" },
  { label: "Farmácias Cadastradas", value: "34", icon: Building2, change: "+5" },
  { label: "Ecopontos Ativos", value: "12", icon: MapPin, change: "0" },
];

const monthlyData = [
  { month: "Set", residuos: 32 },
  { month: "Out", residuos: 38 },
  { month: "Nov", residuos: 35 },
  { month: "Dez", residuos: 41 },
  { month: "Jan", residuos: 45 },
  { month: "Fev", residuos: 48 },
];

const podaData = [
  { name: "Preventiva", value: 45 },
  { name: "Obstrução", value: 25 },
  { name: "Risco", value: 18 },
  { name: "Raiz", value: 12 },
];

const PIE_COLORS = [
  "hsl(152, 55%, 28%)",
  "hsl(170, 50%, 35%)",
  "hsl(85, 55%, 50%)",
  "hsl(45, 90%, 55%)",
];

export default function AdminDashboard() {
  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">🏢 Painel Administrativo</h1>
        <p className="text-muted-foreground mt-1">Visão geral da plataforma EcoFort — Maceió.</p>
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
                <span className="text-xs font-medium text-primary">{s.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="eco-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><BarChart3 className="h-4 w-4 text-primary" /> Resíduos Coletados (ton/mês)</CardTitle>
          </CardHeader>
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
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><TreePine className="h-4 w-4 text-primary" /> Solicitações de Poda por Tipo</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={podaData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {podaData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bairro ranking summary */}
      <Card className="eco-card mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><TrendingUp className="h-4 w-4 text-primary" /> Bairro Mais Sustentável do Mês</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <span className="text-4xl">🥇</span>
            <div>
              <p className="font-display text-xl font-bold">Jatiúca</p>
              <p className="text-sm text-muted-foreground">12.540 pontos — líder por 3 meses consecutivos</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
