import {
  Recycle, MapPin, Factory, Truck, TreePine, AlertTriangle,
  Trophy, Camera, Activity, Droplets, Ship, Scissors, Phone, TrendingUp,
  TrendingDown, Clock, Bell, ChevronRight, Waves, Pill, BarChart3,
  Building2, Sofa, Brain, CalendarCheck, Shield, Leaf, ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  BarChart, Bar
} from "recharts";
import logoPrefeitura from "@/assets/logo-prefeitura.png";

/* ── Mock Data ── */

const kpis = [
  { label: "Resíduos Coletados Hoje", value: "12.540 kg", icon: Recycle, trend: "+12%", up: true, color: "hsl(152,55%,28%)" },
  { label: "Ecopontos Ativos", value: "48 unidades", icon: MapPin, trend: "100%", up: true, color: "hsl(200,70%,50%)" },
  { label: "Coletas Agendadas Hoje", value: "32 solicitações", icon: CalendarCheck, trend: "+8", up: true, color: "hsl(170,50%,35%)" },
  { label: "Operações Cidade Limpa", value: "7 em andamento", icon: Shield, trend: "+3", up: true, color: "hsl(85,55%,50%)" },
  { label: "Nível do Aterro Sanitário", value: "73%", icon: Factory, trend: "+2%", up: false, color: "hsl(45,90%,55%)" },
  { label: "Bairro Mais Sustentável", value: "Ponta Verde", icon: Trophy, trend: "1º lugar", up: true, color: "hsl(45,90%,55%)" },
  { label: "Farmácias Participantes", value: "64 unidades", icon: Pill, trend: "+9", up: true, color: "hsl(200,70%,50%)" },
];

const operations = [
  { label: "Coleta de Volumosos", status: "14 atendimentos", count: 14, icon: Sofa, color: "hsl(152,55%,28%)" },
  { label: "Limpeza de Canais", status: "3 equipes ativas", count: 3, icon: Waves, color: "hsl(200,70%,50%)" },
  { label: "Ecoboats", status: "2 em operação na Lagoa Mundaú", count: 2, icon: Ship, color: "hsl(170,50%,35%)" },
  { label: "Coleta Hospitalar", status: "4 rotas em andamento", count: 4, icon: Building2, color: "hsl(0,72%,51%)" },
  { label: "Poda de Árvores", status: "6 solicitações hoje", count: 6, icon: Scissors, color: "hsl(85,55%,50%)" },
];

const wasteByType = [
  { name: "Reciclável", value: 32, fill: "hsl(200,70%,50%)" },
  { name: "Entulho", value: 24, fill: "hsl(45,90%,55%)" },
  { name: "Orgânico", value: 28, fill: "hsl(152,55%,28%)" },
  { name: "Eletrônico", value: 6, fill: "hsl(280,60%,55%)" },
  { name: "Medicamentos", value: 10, fill: "hsl(0,72%,51%)" },
];

const monthlyEvolution = [
  { month: "Set", coletado: 98, reciclado: 22 },
  { month: "Out", coletado: 105, reciclado: 28 },
  { month: "Nov", coletado: 112, reciclado: 31 },
  { month: "Dez", coletado: 118, reciclado: 35 },
  { month: "Jan", coletado: 122, reciclado: 38 },
  { month: "Fev", coletado: 130, reciclado: 45 },
  { month: "Mar", coletado: 126, reciclado: 42 },
];

const bairroDescarte = [
  { bairro: "Ponta Verde", valor: 1850 },
  { bairro: "Jatiúca", valor: 1720 },
  { bairro: "Mangabeiras", valor: 1580 },
  { bairro: "Pajuçara", valor: 1430 },
  { bairro: "Farol", valor: 1290 },
];

const alerts = [
  { text: "Ecoponto Benedito Bentes com 95% de lotação", severity: "high" as const, time: "há 5 min" },
  { text: "Descarte irregular detectado na Lagoa Mundaú", severity: "high" as const, time: "há 18 min" },
  { text: "Farmácia PharmaVida com descarte hospitalar pendente", severity: "high" as const, time: "há 32 min" },
  { text: "Ecoponto Tabuleiro em 82% da capacidade", severity: "medium" as const, time: "há 1h" },
  { text: "Caminhão MCZ-204 fora da rota programada", severity: "medium" as const, time: "há 1h30" },
  { text: "Nível do aterro sanitário acima de 70%", severity: "low" as const, time: "há 3h" },
];

const bairroRanking = [
  { pos: 1, bairro: "Ponta Verde", pontos: 14820, medal: "🥇" },
  { pos: 2, bairro: "Jatiúca", pontos: 13540, medal: "🥈" },
  { pos: 3, bairro: "Mangabeiras", pontos: 12190, medal: "🥉" },
  { pos: 4, bairro: "Pajuçara", pontos: 11050, medal: "" },
  { pos: 5, bairro: "Farol", pontos: 10320, medal: "" },
  { pos: 6, bairro: "Cruz das Almas", pontos: 9870, medal: "" },
];

const denuncias = [
  { id: 1, local: "Rua do Sol, Benedito Bentes", tipo: "Descarte irregular de sofá", tempo: "há 15 min", status: "Aberta", foto: true },
  { id: 2, local: "Av. Durval de Góes, Tabuleiro", tipo: "Entulho na calçada", tempo: "há 45 min", status: "Em análise", foto: true },
  { id: 3, local: "Rua Comendador Palmeira, Centro", tipo: "Lixo em terreno baldio", tempo: "há 2h", status: "Equipe enviada", foto: true },
  { id: 4, local: "Av. Gustavo Paiva, Mangabeiras", tipo: "Descarte irregular de pneus", tempo: "há 3h", status: "Aberta", foto: false },
  { id: 5, local: "Rua Barão de Penedo, Poço", tipo: "Esgoto a céu aberto", tempo: "há 4h", status: "Em análise", foto: true },
];

const mapLegend = [
  { color: "hsl(152,55%,28%)", icon: "📍", label: "Ecopontos" },
  { color: "hsl(200,70%,50%)", icon: "🚛", label: "Caminhões" },
  { color: "hsl(170,50%,35%)", icon: "🌊", label: "Ecoboats" },
  { color: "hsl(45,90%,55%)", icon: "🟡", label: "Descarte irregular" },
  { color: "hsl(85,55%,50%)", icon: "💊", label: "Farmácias" },
];

/* ── Helpers ── */

function SeverityDot({ severity }: { severity: "high" | "medium" | "low" }) {
  const cls =
    severity === "high"
      ? "bg-destructive animate-pulse"
      : severity === "medium"
        ? "bg-accent"
        : "bg-primary";
  return <span className={`inline-block h-2.5 w-2.5 rounded-full ${cls} shrink-0 mt-1`} />;
}

function StatusColor(status: string) {
  if (status === "Equipe enviada") return "default" as const;
  if (status === "Em análise") return "secondary" as const;
  return "outline" as const;
}

/* ── Component ── */

export default function MonitoringDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── 9. Header Institucional ── */}
      <div className="eco-gradient">
        <div className="container flex flex-col items-center gap-3 py-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-4">
            <img src={logoPrefeitura} alt="Prefeitura de Maceió" className="h-16 md:h-20 object-contain drop-shadow-lg" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
                Prefeitura de Maceió
              </p>
              <h1 className="font-display text-lg md:text-2xl font-extrabold text-primary-foreground leading-tight">
                Painel Estratégico da Secretaria
              </h1>
              <p className="text-xs text-primary-foreground/70">
                Secretaria Municipal de Desenvolvimento Sustentável e Limpeza Urbana
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-1">
            <div className="flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur-sm">
              <Activity className="h-3.5 w-3.5 animate-pulse" />
              Dados em tempo real
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-primary-foreground/60">
              <Clock className="h-3 w-3" />
              {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" })}
              {" — "}
              {new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
            </div>
            <p className="text-[10px] text-primary-foreground/50 italic mt-1">
              "Maceió Mais Limpa, Mais Sustentável."
            </p>
          </div>
        </div>
      </div>

      <div className="container py-6 space-y-6">

        {/* ── 1. KPI Cards ── */}
        <section>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {kpis.map((k) => (
              <Card key={k.label} className="eco-card relative overflow-hidden group hover:eco-card-elevated transition-shadow">
                <CardContent className="flex flex-col gap-1.5 pt-4 pb-3 px-4">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${k.color}15` }}
                    >
                      <k.icon className="h-5 w-5" style={{ color: k.color }} />
                    </div>
                    <span className={`flex items-center gap-0.5 text-[10px] font-bold ${k.up ? "text-primary" : "text-destructive"}`}>
                      {k.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {k.trend}
                    </span>
                  </div>
                  <p className="font-display text-lg font-extrabold tracking-tight leading-tight mt-1">{k.value}</p>
                  <p className="text-[10px] text-muted-foreground leading-tight">{k.label}</p>
                </CardContent>
                <div className="absolute bottom-0 left-0 h-1 w-full opacity-80 group-hover:opacity-100 transition-opacity" style={{ background: k.color }} />
              </Card>
            ))}
          </div>
        </section>

        {/* ── 2. Mapa Inteligente + 3. Operações ── */}
        <section className="grid gap-6 lg:grid-cols-3">
          <Card className="eco-card lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-4 w-4 text-primary" />
                Mapa Inteligente da Cidade
              </CardTitle>
              <CardDescription className="text-xs">
                Visualização em tempo real de todos os ativos urbanos
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative w-full overflow-hidden rounded-b-lg" style={{ height: 420 }}>
                <iframe
                  title="Mapa Maceió"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-35.82%2C-9.72%2C-35.68%2C-9.58&layer=mapnik"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
                {/* Color status legend */}
                <div className="absolute top-3 right-3 flex flex-col gap-1 rounded-xl bg-card/95 backdrop-blur-sm p-2.5 shadow-lg border border-border">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Status</p>
                  {[
                    { color: "hsl(0,72%,51%)", label: "Problema crítico" },
                    { color: "hsl(45,90%,55%)", label: "Atenção" },
                    { color: "hsl(152,55%,28%)", label: "Normal" },
                  ].map((s) => (
                    <span key={s.label} className="flex items-center gap-1.5 text-[10px]">
                      <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                      {s.label}
                    </span>
                  ))}
                </div>
                {/* Asset legend */}
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                  {mapLegend.map((l) => (
                    <span
                      key={l.label}
                      className="flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[10px] font-semibold backdrop-blur-sm shadow border border-border"
                    >
                      <span>{l.icon}</span>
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
                Monitoramento das Operações
              </CardTitle>
              <CardDescription className="text-xs">Atividades em tempo real</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {operations.map((op) => (
                <div key={op.label} className="flex items-start gap-3 rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors">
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
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                Atualizado agora
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ── 4. Gráficos Inteligentes ── */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Waste by type – Pie */}
          <Card className="eco-card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Recycle className="h-4 w-4 text-primary" />
                Resíduos por Tipo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={wasteByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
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
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={monthlyEvolution}>
                  <defs>
                    <linearGradient id="gradC" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(152,55%,28%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(152,55%,28%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradR" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(200,70%,50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(200,70%,50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="coletado" stroke="hsl(152,55%,28%)" fill="url(#gradC)" strokeWidth={2} name="Coletado" />
                  <Area type="monotone" dataKey="reciclado" stroke="hsl(200,70%,50%)" fill="url(#gradR)" strokeWidth={2} name="Reciclado" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Bairros que mais descartam – Bar */}
          <Card className="eco-card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-primary" />
                Bairros com Mais Descarte Correto
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={bairroDescarte} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="bairro" type="category" tick={{ fontSize: 11 }} width={85} />
                  <Tooltip />
                  <Bar dataKey="valor" fill="hsl(152,55%,28%)" radius={[0, 6, 6, 0]} name="kg descartados" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </section>

        {/* ── 5. Alertas + 6. Ranking + 8. Inteligência ── */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Alerts */}
          <Card className="eco-card border-destructive/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Bell className="h-4 w-4 text-destructive" />
                Alertas Automáticos
              </CardTitle>
              <CardDescription className="text-xs">Notificações em tempo real do sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 max-h-80 overflow-y-auto">
              {alerts.map((a, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-lg border border-border p-2.5">
                  <SeverityDot severity={a.severity} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-snug">{a.text}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                  </div>
                  <Badge
                    variant={a.severity === "high" ? "destructive" : "secondary"}
                    className="shrink-0 text-[9px]"
                  >
                    {a.severity === "high" ? "Crítico" : a.severity === "medium" ? "Atenção" : "Info"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Ranking */}
          <Card className="eco-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="h-4 w-4 text-accent" />
                Ranking Ambiental da Cidade
              </CardTitle>
              <CardDescription className="text-xs">Top bairros sustentáveis do mês</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {bairroRanking.map((b) => (
                <div key={b.pos} className="flex items-center gap-3">
                  <span className="w-8 text-center text-lg font-bold">{b.medal || `${b.pos}º`}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{b.bairro}</p>
                    <Progress value={(b.pontos / 16000) * 100} className="mt-1 h-2" />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground tabular-nums">
                    {b.pontos.toLocaleString("pt-BR")} pts
                  </span>
                </div>
              ))}
              <Separator />
              <p className="text-[10px] text-center text-muted-foreground italic">
                Engajamento popular comprovado em dados
              </p>
            </CardContent>
          </Card>

          {/* AI Intelligence */}
          <Card className="eco-card border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Brain className="h-4 w-4 text-primary" />
                Inteligência do Sistema
              </CardTitle>
              <CardDescription className="text-xs">Previsões e insights baseados em dados</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  titulo: "Previsão de Aumento",
                  texto: "Aumento estimado de 18% na geração de resíduos neste fim de semana devido ao feriado prolongado.",
                  tipo: "warning",
                },
                {
                  titulo: "Ecoponto em Risco",
                  texto: "Ecoponto Benedito Bentes deve atingir capacidade máxima em ~6 horas no ritmo atual.",
                  tipo: "critical",
                },
                {
                  titulo: "Tendência Positiva",
                  texto: "Reciclagem cresceu 22% nos últimos 3 meses. Ponta Verde lidera o engajamento.",
                  tipo: "success",
                },
                {
                  titulo: "Otimização de Rota",
                  texto: "Rota MCZ-07 pode economizar 12% de combustível com alteração sugerida pelo sistema.",
                  tipo: "info",
                },
              ].map((insight, i) => (
                <div
                  key={i}
                  className={`rounded-lg border p-3 ${
                    insight.tipo === "critical"
                      ? "border-destructive/30 bg-destructive/5"
                      : insight.tipo === "warning"
                        ? "border-accent/30 bg-accent/5"
                        : insight.tipo === "success"
                          ? "border-primary/30 bg-primary/5"
                          : "border-border bg-muted/30"
                  }`}
                >
                  <p className="text-xs font-bold">{insight.titulo}</p>
                  <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{insight.texto}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* ── 7. Denúncias da População ── */}
        <section>
          <Card className="eco-card">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Camera className="h-4 w-4 text-primary" />
                Painel de Denúncias da População
              </CardTitle>
              <CardDescription className="text-xs">
                Denúncias recebidas com fotos, localização e data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {denuncias.map((d) => (
                  <div key={d.id} className="rounded-xl border border-border p-3 space-y-2 hover:shadow-md transition-shadow">
                    {/* Placeholder foto */}
                    <div className="flex h-28 items-center justify-center rounded-lg bg-muted">
                      {d.foto ? (
                        <div className="flex flex-col items-center gap-1 text-muted-foreground">
                          <Camera className="h-6 w-6" />
                          <span className="text-[9px]">Foto enviada</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-muted-foreground">Sem foto</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant={StatusColor(d.status)} className="text-[9px]">
                        {d.status}
                      </Badge>
                      <span className="text-[9px] text-muted-foreground">{d.tempo}</span>
                    </div>
                    <p className="text-xs font-semibold leading-tight">{d.tipo}</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3 shrink-0" /> {d.local}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ── Footer ── */}
        <div className="flex flex-col items-center gap-2 py-4 text-center">
          <Leaf className="h-5 w-5 text-primary" />
          <p className="text-xs text-muted-foreground">
            Central de Monitoramento Ambiental de Maceió — Painel Estratégico da Secretaria
          </p>
          <p className="text-[10px] text-muted-foreground/60 italic">
            "Cuidando da cidade hoje para o futuro."
          </p>
        </div>
      </div>
    </div>
  );
}
