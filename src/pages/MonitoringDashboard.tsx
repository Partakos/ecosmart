import {
  Recycle, MapPin, Factory, Truck, TreePine, Building2, AlertTriangle,
  Trophy, Camera, Activity, Droplets, Ship, Scissors, Phone, TrendingUp,
  TrendingDown, Clock, Bell, ChevronRight, Waves, Pill, BarChart3
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Area, AreaChart
} from "recharts";

/* ── Mock Data ── */

const kpis = [
  { label: "Resíduos Coletados Hoje", value: "126,4 ton", icon: Recycle, trend: "+8%", up: true, color: "hsl(152,55%,28%)" },
  { label: "Ecopontos Ativos", value: "8 / 8", icon: MapPin, trend: "100%", up: true, color: "hsl(200,70%,50%)" },
  { label: "Nível do Aterro", value: "67%", icon: Factory, trend: "+2%", up: false, color: "hsl(45,90%,55%)" },
  { label: "Coletas Realizadas", value: "342", icon: Truck, trend: "+15", up: true, color: "hsl(152,55%,28%)" },
  { label: "Farmácias Participantes", value: "34", icon: Pill, trend: "+5", up: true, color: "hsl(200,70%,50%)" },
];

const operations = [
  { label: "Coleta de Volumosos", status: "Em andamento", count: 12, icon: Truck, color: "hsl(152,55%,28%)" },
  { label: "Limpeza de Canais", status: "3 equipes ativas", count: 3, icon: Waves, color: "hsl(200,70%,50%)" },
  { label: "Coleta Hospitalar", status: "Rota 70% concluída", count: 8, icon: Building2, color: "hsl(0,72%,51%)" },
  { label: "Poda de Árvores", status: "14 solicitações hoje", count: 14, icon: Scissors, color: "hsl(85,55%,50%)" },
];

const wasteByType = [
  { name: "Orgânico", value: 38, fill: "hsl(152,55%,28%)" },
  { name: "Reciclável", value: 27, fill: "hsl(200,70%,50%)" },
  { name: "Entulho", value: 18, fill: "hsl(45,90%,55%)" },
  { name: "Hospitalar", value: 9, fill: "hsl(0,72%,51%)" },
  { name: "Outros", value: 8, fill: "hsl(150,10%,60%)" },
];

const monthlyEvolution = [
  { month: "Set", coletado: 98, reciclado: 22 },
  { month: "Out", coletado: 105, reciclado: 28 },
  { month: "Nov", coletado: 112, reciclado: 31 },
  { month: "Dez", coletado: 118, reciclado: 35 },
  { month: "Jan", coletado: 122, reciclado: 38 },
  { month: "Fev", coletado: 126, reciclado: 42 },
];

const alerts = [
  { text: "Ecoponto Pajuçara atingiu 92% da capacidade", severity: "high" as const, time: "há 12 min" },
  { text: "Descarte irregular detectado na Av. Fernandes Lima", severity: "high" as const, time: "há 25 min" },
  { text: "Ecoponto Tabuleiro em 78% da capacidade", severity: "medium" as const, time: "há 1h" },
  { text: "Caminhão MCZ-204 fora da rota programada", severity: "medium" as const, time: "há 1h30" },
  { text: "Nível do aterro sanitário acima de 65%", severity: "low" as const, time: "há 3h" },
];

const bairroRanking = [
  { pos: 1, bairro: "Jatiúca", pontos: 12540, medal: "🥇" },
  { pos: 2, bairro: "Ponta Verde", pontos: 11230, medal: "🥈" },
  { pos: 3, bairro: "Pajuçara", pontos: 10890, medal: "🥉" },
  { pos: 4, bairro: "Farol", pontos: 9750, medal: "" },
  { pos: 5, bairro: "Mangabeiras", pontos: 8920, medal: "" },
];

const denuncias = [
  { id: 1, local: "Rua do Sol, Pajuçara", tipo: "Descarte irregular", tempo: "há 30 min", status: "Aberta" },
  { id: 2, local: "Av. Durval de Góes, Tabuleiro", tipo: "Entulho na calçada", tempo: "há 1h", status: "Em análise" },
  { id: 3, local: "Rua Comendador Palmeira, Centro", tipo: "Lixo em terreno baldio", tempo: "há 2h", status: "Equipe enviada" },
  { id: 4, local: "Av. Gustavo Paiva, Mangabeiras", tipo: "Descarte irregular", tempo: "há 3h", status: "Aberta" },
];

/* ── Helpers ── */

function SeverityDot({ severity }: { severity: "high" | "medium" | "low" }) {
  const cls =
    severity === "high"
      ? "bg-destructive"
      : severity === "medium"
        ? "bg-[hsl(45,90%,55%)]"
        : "bg-primary";
  return <span className={`inline-block h-2.5 w-2.5 rounded-full ${cls} shrink-0`} />;
}

/* ── Component ── */

export default function MonitoringDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header bar */}
      <div className="border-b border-border bg-card">
        <div className="container flex flex-col gap-1 py-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Prefeitura de Maceió</p>
            <h1 className="font-display text-2xl font-extrabold md:text-3xl">
              Central de Monitoramento Ambiental
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground italic">
              "Maceió Mais Sustentável, Mais Humana, Mais Inteligente."
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="h-4 w-4 text-primary animate-pulse" />
            <span>Dados em tempo real</span>
            <span className="text-muted-foreground/50">•</span>
            <Clock className="h-3.5 w-3.5" />
            <span>{new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</span>
          </div>
        </div>
      </div>

      <div className="container py-6 space-y-6">
        {/* ── KPI Cards ── */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {kpis.map((k) => (
            <Card key={k.label} className="eco-card relative overflow-hidden">
              <CardContent className="flex flex-col gap-2 pt-5">
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${k.color}15` }}
                  >
                    <k.icon className="h-5 w-5" style={{ color: k.color }} />
                  </div>
                  <span className={`flex items-center gap-0.5 text-xs font-bold ${k.up ? "text-primary" : "text-destructive"}`}>
                    {k.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {k.trend}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-tight">{k.label}</p>
                <p className="font-display text-2xl font-extrabold tracking-tight">{k.value}</p>
              </CardContent>
              {/* accent bar */}
              <div className="absolute bottom-0 left-0 h-1 w-full" style={{ background: k.color }} />
            </Card>
          ))}
        </div>

        {/* ── Map + Operations ── */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Map */}
          <Card className="eco-card lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-4 w-4 text-primary" />
                Mapa de Operações — Maceió
              </CardTitle>
              <CardDescription className="text-xs">
                Ecopontos • Caminhões • Ecoboats • Descarte irregular
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative w-full overflow-hidden rounded-b-lg" style={{ height: 380 }}>
                <iframe
                  title="Mapa Maceió"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-35.82%2C-9.72%2C-35.68%2C-9.58&layer=mapnik"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
                {/* Legend overlay */}
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                  {[
                    { color: "hsl(152,55%,28%)", label: "Ecopontos" },
                    { color: "hsl(200,70%,50%)", label: "Caminhões" },
                    { color: "hsl(170,50%,35%)", label: "Ecoboats" },
                    { color: "hsl(0,72%,51%)", label: "Descarte irregular" },
                  ].map((l) => (
                    <span
                      key={l.label}
                      className="flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[10px] font-semibold backdrop-blur-sm shadow"
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
                      {l.label}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Operations panel */}
          <Card className="eco-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-primary" />
                Operações em Tempo Real
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {operations.map((op) => (
                <div key={op.label} className="flex items-start gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${op.color}15` }}
                  >
                    <op.icon className="h-5 w-5" style={{ color: op.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight">{op.label}</p>
                    <p className="text-xs text-muted-foreground">{op.status}</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0 text-xs font-bold">
                    {op.count}
                  </Badge>
                </div>
              ))}
              <Separator />
              <div className="text-center">
                <span className="text-xs text-muted-foreground">Última atualização: agora</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ── Charts Row ── */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Waste by type – Pie */}
          <Card className="eco-card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Recycle className="h-4 w-4 text-primary" />
                Resíduos por Tipo (ton)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={wasteByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {wasteByType.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Monthly evolution – Area */}
          <Card className="eco-card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="h-4 w-4 text-primary" />
                Evolução Mensal (ton)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={monthlyEvolution}>
                  <defs>
                    <linearGradient id="gradColetado" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(152,55%,28%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(152,55%,28%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradReciclado" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(200,70%,50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(200,70%,50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="coletado" stroke="hsl(152,55%,28%)" fill="url(#gradColetado)" strokeWidth={2} name="Coletado" />
                  <Area type="monotone" dataKey="reciclado" stroke="hsl(200,70%,50%)" fill="url(#gradReciclado)" strokeWidth={2} name="Reciclado" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* ── Alerts + Ranking + Denúncias ── */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Alerts */}
          <Card className="eco-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Bell className="h-4 w-4 text-destructive" />
                Alertas Automáticos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-72 overflow-y-auto">
              {alerts.map((a, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <SeverityDot severity={a.severity} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-snug">{a.text}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Ranking */}
          <Card className="eco-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="h-4 w-4 text-[hsl(45,90%,55%)]" />
                Bairros Mais Sustentáveis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {bairroRanking.map((b) => (
                <div key={b.pos} className="flex items-center gap-3">
                  <span className="w-7 text-center text-lg">{b.medal || `${b.pos}º`}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{b.bairro}</p>
                    <Progress value={(b.pontos / 13000) * 100} className="mt-1 h-2" />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground tabular-nums">
                    {b.pontos.toLocaleString("pt-BR")} pts
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Denúncias */}
          <Card className="eco-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Camera className="h-4 w-4 text-primary" />
                Denúncias da População
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-72 overflow-y-auto">
              {denuncias.map((d) => (
                <div key={d.id} className="rounded-lg border border-border p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={d.status === "Equipe enviada" ? "default" : "secondary"}
                      className="text-[10px]"
                    >
                      {d.status}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">{d.tempo}</span>
                  </div>
                  <p className="text-sm font-medium">{d.tipo}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {d.local}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
