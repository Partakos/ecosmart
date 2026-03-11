import { useState } from "react";
import {
  Recycle, MapPin, Truck, TreePine, AlertTriangle, Trophy, Activity,
  Ship, Scissors, TrendingUp, TrendingDown, Clock, Bell, Waves,
  BarChart3, Building2, Sofa, Brain, CalendarCheck, Shield, Leaf,
  Factory, Package, Navigation, ChevronDown, ChevronUp, Eye
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, LineChart, Line, Legend
} from "recharts";
import logoPrefeitura from "@/assets/logo-prefeitura.png";

/* ══════════════════════════════════════════
   MOCK DATA — Simulação de banco robusto
   ══════════════════════════════════════════ */

const ecopontosMock = [
  { id: 1, nome: "Ecoponto Benedito Bentes", bairro: "Benedito Bentes", nivel: 92, capacidade: 5000, status: "Quase Cheio", lat: -9.6318, lng: -35.7572, tipo: "Reciclável" },
  { id: 2, nome: "Ecoponto Tabuleiro", bairro: "Tabuleiro dos Martins", nivel: 78, capacidade: 5000, status: "Parcial", lat: -9.6125, lng: -35.7380, tipo: "Reciclável" },
  { id: 3, nome: "Ecoponto Vergel", bairro: "Vergel do Lago", nivel: 45, capacidade: 5000, status: "Normal", lat: -9.6642, lng: -35.7185, tipo: "Orgânico" },
  { id: 4, nome: "Ecoponto Pajuçara", bairro: "Pajuçara", nivel: 12, capacidade: 5000, status: "Vazio", lat: -9.6681, lng: -35.7131, tipo: "Reciclável" },
  { id: 5, nome: "Ecoponto Ponta Verde", bairro: "Ponta Verde", nivel: 67, capacidade: 5000, status: "Parcial", lat: -9.6528, lng: -35.7089, tipo: "Eletrônico" },
  { id: 6, nome: "Ecoponto Jacintinho", bairro: "Jacintinho", nivel: 88, capacidade: 5000, status: "Quase Cheio", lat: -9.6401, lng: -35.7291, tipo: "Reciclável" },
  { id: 7, nome: "Ecoponto Farol", bairro: "Farol", nivel: 34, capacidade: 5000, status: "Normal", lat: -9.6518, lng: -35.7351, tipo: "Orgânico" },
  { id: 8, nome: "Ecoponto Mangabeiras", bairro: "Mangabeiras", nivel: 55, capacidade: 5000, status: "Parcial", lat: -9.6345, lng: -35.7150, tipo: "Reciclável" },
  { id: 9, nome: "Ecoponto Cruz das Almas", bairro: "Cruz das Almas", nivel: 98, capacidade: 5000, status: "Cheio", lat: -9.6290, lng: -35.7440, tipo: "Entulho" },
  { id: 10, nome: "Ecoponto Clima Bom", bairro: "Clima Bom", nivel: 21, capacidade: 5000, status: "Vazio", lat: -9.5980, lng: -35.7650, tipo: "Reciclável" },
];

const veiculosMock = [
  { id: 1, placa: "MCZ-2A04", tipo: "Compactador", motorista: "Carlos Silva", status: "Em rota", destino: "Ecoponto Benedito Bentes", saida: "06:30", previsao: "07:45" },
  { id: 2, placa: "MCZ-3B18", tipo: "Caçamba Roll-on", motorista: "Roberto Almeida", status: "Coletando", destino: "Ecoponto Tabuleiro", saida: "07:00", previsao: "09:00" },
  { id: 3, placa: "MCZ-1C22", tipo: "Compactador", motorista: "Marcos Oliveira", status: "Retornando", destino: "Base Central", saida: "05:30", previsao: "08:30" },
  { id: 4, placa: "MCZ-5D09", tipo: "Caminhão Baú", motorista: "João Santos", status: "Em rota", destino: "Ecoponto Jacintinho", saida: "06:00", previsao: "07:30" },
  { id: 5, placa: "MCZ-4E15", tipo: "Caçamba Estacionária", motorista: "Paulo Mendes", status: "Disponível", destino: "—", saida: "—", previsao: "—" },
  { id: 6, placa: "MCZ-7F33", tipo: "Compactador", motorista: "Fernando Lima", status: "Em rota", destino: "Ecoponto Cruz das Almas", saida: "06:15", previsao: "07:00" },
  { id: 7, placa: "MCZ-8G41", tipo: "Caminhão Pipa", motorista: "André Costa", status: "Manutenção", destino: "Oficina", saida: "—", previsao: "—" },
  { id: 8, placa: "MCZ-6H27", tipo: "Caçamba Roll-on", motorista: "Lucas Pereira", status: "Coletando", destino: "Ecoponto Mangabeiras", saida: "07:15", previsao: "09:30" },
];

const agendamentosMock = [
  { id: 1, tipo: "Domiciliar", nome: "Maria Fernanda", endereco: "Rua do Sol, 142 - Ponta Verde", data: "2026-03-12", status: "Agendado", telefone: "(82) 99812-3344", veiculo: "MCZ-2A04" },
  { id: 2, tipo: "Seletiva", nome: "Empresa ReciclaAL", endereco: "Av. Fernandes Lima, 890 - Farol", data: "2026-03-12", status: "Agendado", telefone: "(82) 3221-5566", veiculo: "MCZ-3B18" },
  { id: 3, tipo: "Entulho", nome: "Construtora Maceió", endereco: "Rua Barão de Penedo, 45 - Centro", data: "2026-03-13", status: "Agendado", telefone: "(82) 3313-7788", veiculo: "MCZ-5D09" },
  { id: 4, tipo: "Volumosos", nome: "José Carlos", endereco: "Rua Comendador Palmeira, 78 - Poço", data: "2026-03-13", status: "Agendado", telefone: "(82) 99945-1122", veiculo: "MCZ-4E15" },
  { id: 5, tipo: "Domiciliar", nome: "Ana Paula", endereco: "Travessa São José, 30 - Jatiúca", data: "2026-03-14", status: "Agendado", telefone: "(82) 99867-2233", veiculo: "—" },
  { id: 6, tipo: "Poda", nome: "Condomínio Parque Verde", endereco: "Av. Gustavo Paiva, 2100 - Mangabeiras", data: "2026-03-14", status: "Em andamento", telefone: "(82) 3344-5566", veiculo: "MCZ-1C22" },
  { id: 7, tipo: "Seletiva", nome: "Shopping Maceió", endereco: "Av. Comendador Gustavo Paiva - Mangabeiras", data: "2026-03-15", status: "Agendado", telefone: "(82) 3355-7700", veiculo: "MCZ-6H27" },
  { id: 8, tipo: "Entulho", nome: "Pedro Henrique", endereco: "Rua Dr. Passos, 200 - Bebedouro", data: "2026-03-15", status: "Concluído", telefone: "(82) 99900-3344", veiculo: "MCZ-7F33" },
  { id: 9, tipo: "Domiciliar", nome: "Farmácia Popular", endereco: "Rua Barão de Atalaia, 50 - Centro", data: "2026-03-16", status: "Agendado", telefone: "(82) 3221-8899", veiculo: "—" },
  { id: 10, tipo: "Volumosos", nome: "Lucia Helena", endereco: "Rua da Paz, 88 - Pinheiro", data: "2026-03-16", status: "Cancelado", telefone: "(82) 99877-4455", veiculo: "—" },
];

const coletasDiarias = [
  { dia: "Seg", coletado: 14200, reciclado: 3800, entulho: 4500 },
  { dia: "Ter", coletado: 13800, reciclado: 4100, entulho: 3200 },
  { dia: "Qua", coletado: 15100, reciclado: 4500, entulho: 5100 },
  { dia: "Qui", coletado: 12900, reciclado: 3600, entulho: 2800 },
  { dia: "Sex", coletado: 16200, reciclado: 5200, entulho: 6000 },
  { dia: "Sáb", coletado: 11500, reciclado: 2800, entulho: 3500 },
  { dia: "Dom", coletado: 8200, reciclado: 1500, entulho: 1200 },
];

const coletasMensais = [
  { mes: "Set", total: 320, reciclado: 85 },
  { mes: "Out", total: 345, reciclado: 98 },
  { mes: "Nov", total: 358, reciclado: 112 },
  { mes: "Dez", total: 380, reciclado: 125 },
  { mes: "Jan", total: 405, reciclado: 138 },
  { mes: "Fev", total: 420, reciclado: 155 },
  { mes: "Mar", total: 410, reciclado: 148 },
];

const entulhoSolicitacoes = [
  { id: 1, solicitante: "Construtora Maceió", endereco: "Centro", toneladas: 12.5, viagens: 3, veiculo: "Caçamba Roll-on", total: "R$ 4.500,00", status: "Aprovado" },
  { id: 2, solicitante: "Pedro Henrique", endereco: "Bebedouro", toneladas: 3.2, viagens: 1, veiculo: "Caçamba Estacionária", total: "R$ 850,00", status: "Concluído" },
  { id: 3, solicitante: "Reforma Express", endereco: "Jatiúca", toneladas: 8.0, viagens: 2, veiculo: "Caminhão Caçamba", total: "R$ 2.800,00", status: "Pendente" },
  { id: 4, solicitante: "João da Silva", endereco: "Farol", toneladas: 1.5, viagens: 1, veiculo: "Caçamba Estacionária", total: "R$ 450,00", status: "Aprovado" },
];

const volumososSolicitacoes = [
  { id: 1, solicitante: "José Carlos", endereco: "Poço", itens: "Sofá, Geladeira", data: "2026-03-13", status: "Agendado" },
  { id: 2, solicitante: "Maria Helena", endereco: "Cruz das Almas", itens: "Colchão, Mesa", data: "2026-03-14", status: "Concluído" },
  { id: 3, solicitante: "Lucia Helena", endereco: "Pinheiro", itens: "Armário", data: "2026-03-16", status: "Cancelado" },
];

const wasteByType = [
  { name: "Reciclável", value: 32, fill: "hsl(200,70%,50%)" },
  { name: "Entulho", value: 24, fill: "hsl(45,90%,55%)" },
  { name: "Orgânico", value: 28, fill: "hsl(152,55%,28%)" },
  { name: "Eletrônico", value: 6, fill: "hsl(280,60%,55%)" },
  { name: "Medicamentos", value: 10, fill: "hsl(0,72%,51%)" },
];

const statusColors: Record<string, string> = {
  "Agendado": "bg-sky-100 text-sky-700",
  "Concluído": "bg-emerald-100 text-emerald-700",
  "Cancelado": "bg-red-100 text-red-700",
  "Em andamento": "bg-amber-100 text-amber-700",
  "Em rota": "bg-blue-100 text-blue-700",
  "Coletando": "bg-amber-100 text-amber-700",
  "Retornando": "bg-indigo-100 text-indigo-700",
  "Disponível": "bg-emerald-100 text-emerald-700",
  "Manutenção": "bg-red-100 text-red-700",
  "Cheio": "bg-red-100 text-red-700",
  "Quase Cheio": "bg-amber-100 text-amber-700",
  "Parcial": "bg-sky-100 text-sky-700",
  "Normal": "bg-emerald-100 text-emerald-700",
  "Vazio": "bg-slate-100 text-slate-600",
  "Aprovado": "bg-emerald-100 text-emerald-700",
  "Pendente": "bg-amber-100 text-amber-700",
};

/* ══════════════════════════════════════════ */

export default function SimulationDashboard() {
  const [expandedEcoponto, setExpandedEcoponto] = useState<number | null>(null);

  const totalColetadoSemana = coletasDiarias.reduce((s, d) => s + d.coletado, 0);
  const totalRecicladoSemana = coletasDiarias.reduce((s, d) => s + d.reciclado, 0);
  const caminhoesSaindo = veiculosMock.filter(v => v.status === "Em rota").length;
  const caminhoesColetando = veiculosMock.filter(v => v.status === "Coletando").length;
  const caminhoesRetornando = veiculosMock.filter(v => v.status === "Retornando").length;
  const ecopontosCheios = ecopontosMock.filter(e => e.nivel >= 90).length;
  const agendamentosHoje = agendamentosMock.filter(a => a.data === "2026-03-12").length;

  const StatusBadge = ({ status }: { status: string }) => (
    <Badge variant="outline" className={`text-[10px] font-semibold ${statusColors[status] || "bg-muted text-muted-foreground"}`}>
      {status}
    </Badge>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
        <div className="container flex flex-col items-center gap-3 py-5 md:flex-row md:justify-between">
          <div className="flex items-center gap-4">
            <img src={logoPrefeitura} alt="Prefeitura" className="h-14 md:h-16 object-contain drop-shadow-lg" />
            <div>
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-white/80" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                  MODO SIMULAÇÃO
                </p>
              </div>
              <h1 className="font-display text-lg md:text-2xl font-extrabold text-white leading-tight">
                Visão Completa — Dados Simulados
              </h1>
              <p className="text-xs text-white/70">
                Demonstração de sistema com banco de dados robusto
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            Dados fictícios em tempo real
          </div>
        </div>
      </div>

      <div className="container py-6 space-y-6">

        {/* ── KPIs ── */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {[
            { label: "Coletado (Semana)", value: `${(totalColetadoSemana / 1000).toFixed(1)} ton`, icon: Recycle, up: true, trend: "+14%", color: "hsl(152,55%,28%)" },
            { label: "Reciclado (Semana)", value: `${(totalRecicladoSemana / 1000).toFixed(1)} ton`, icon: TrendingUp, up: true, trend: "+22%", color: "hsl(200,70%,50%)" },
            { label: "Ecopontos Cheios", value: String(ecopontosCheios), icon: AlertTriangle, up: false, trend: `${ecopontosCheios} críticos`, color: "hsl(0,72%,51%)" },
            { label: "Caminhões em Rota", value: String(caminhoesSaindo), icon: Truck, up: true, trend: "saindo", color: "hsl(200,70%,50%)" },
            { label: "Caminhões Coletando", value: String(caminhoesColetando), icon: Package, up: true, trend: "ativos", color: "hsl(170,50%,35%)" },
            { label: "Retornando à Base", value: String(caminhoesRetornando), icon: Navigation, up: true, trend: "voltando", color: "hsl(85,55%,50%)" },
            { label: "Agendamentos Hoje", value: String(agendamentosHoje), icon: CalendarCheck, up: true, trend: "2 tipos", color: "hsl(45,90%,55%)" },
          ].map((k) => (
            <Card key={k.label} className="eco-card relative overflow-hidden group hover:shadow-lg transition-shadow">
              <CardContent className="flex flex-col gap-1.5 pt-4 pb-3 px-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${k.color}15` }}>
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
              <div className="absolute bottom-0 left-0 h-1 w-full opacity-80" style={{ background: k.color }} />
            </Card>
          ))}
        </section>

        {/* ── Tabs principais ── */}
        <Tabs defaultValue="ecopontos" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5 h-auto">
            <TabsTrigger value="ecopontos" className="text-xs py-2">🗺️ Ecopontos & Mapa</TabsTrigger>
            <TabsTrigger value="veiculos" className="text-xs py-2">🚛 Veículos</TabsTrigger>
            <TabsTrigger value="agendamentos" className="text-xs py-2">📅 Agendamentos</TabsTrigger>
            <TabsTrigger value="coletas" className="text-xs py-2">📊 Coletas & Gráficos</TabsTrigger>
            <TabsTrigger value="entulho" className="text-xs py-2">🧱 Entulho & Volumosos</TabsTrigger>
          </TabsList>

          {/* ── TAB: Ecopontos & Mapa ── */}
          <TabsContent value="ecopontos" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-5">
              {/* Mapa */}
              <Card className="eco-card lg:col-span-3">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MapPin className="h-4 w-4 text-primary" /> Mapa de Ecopontos em Tempo Real
                  </CardTitle>
                  <CardDescription className="text-xs">Nível de ocupação e veículos em deslocamento</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative w-full overflow-hidden rounded-b-lg" style={{ height: 400 }}>
                    <iframe
                      title="Mapa Maceió"
                      src="https://www.openstreetmap.org/export/embed.html?bbox=-35.82%2C-9.72%2C-35.68%2C-9.58&layer=mapnik"
                      className="h-full w-full border-0"
                      loading="lazy"
                    />
                    {/* Simulated markers overlay */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1 rounded-xl bg-card/95 backdrop-blur-sm p-3 shadow-lg border border-border">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Legenda</p>
                      {[
                        { emoji: "🔴", label: `Cheio / Crítico (${ecopontosCheios})` },
                        { emoji: "🟡", label: `Quase Cheio (${ecopontosMock.filter(e => e.nivel >= 75 && e.nivel < 90).length})` },
                        { emoji: "🟢", label: `Normal (${ecopontosMock.filter(e => e.nivel < 75).length})` },
                        { emoji: "🚛", label: `Caminhões em rota (${caminhoesSaindo})` },
                        { emoji: "📦", label: `Coletando (${caminhoesColetando})` },
                      ].map((l) => (
                        <span key={l.label} className="flex items-center gap-1.5 text-[10px]">
                          <span>{l.emoji}</span> {l.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Lista de ecopontos */}
              <Card className="eco-card lg:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Recycle className="h-4 w-4 text-primary" /> Status dos Ecopontos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 max-h-[400px] overflow-y-auto">
                  {ecopontosMock.sort((a, b) => b.nivel - a.nivel).map((ep) => (
                    <div
                      key={ep.id}
                      className={`rounded-lg border p-3 cursor-pointer transition-all ${expandedEcoponto === ep.id ? "bg-muted/50 border-primary/30" : "hover:bg-muted/30"}`}
                      onClick={() => setExpandedEcoponto(expandedEcoponto === ep.id ? null : ep.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate">{ep.nome}</p>
                          <p className="text-[10px] text-muted-foreground">{ep.bairro} • {ep.tipo}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <StatusBadge status={ep.status} />
                          {expandedEcoponto === ep.id ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                        </div>
                      </div>
                      <Progress
                        value={ep.nivel}
                        className={`mt-2 h-2 ${ep.nivel >= 90 ? "[&>div]:bg-destructive" : ep.nivel >= 75 ? "[&>div]:bg-amber-500" : "[&>div]:bg-primary"}`}
                      />
                      <p className="text-[10px] text-muted-foreground mt-1">{ep.nivel}% — {Math.round(ep.capacidade * ep.nivel / 100)} / {ep.capacidade} kg</p>
                      {expandedEcoponto === ep.id && (
                        <div className="mt-2 pt-2 border-t border-border text-xs space-y-1">
                          <p>📍 Lat: {ep.lat}, Lng: {ep.lng}</p>
                          <p>🚛 Próximo caminhão: {veiculosMock.find(v => v.destino.includes(ep.bairro))?.placa || "Nenhum designado"}</p>
                          <p>⏰ Previsão de esvaziamento: {ep.nivel >= 90 ? "Urgente — 2h" : ep.nivel >= 75 ? "~6h" : "Não necessário"}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ── TAB: Veículos ── */}
          <TabsContent value="veiculos" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-4">
              {[
                { label: "Em Rota", value: caminhoesSaindo, icon: Navigation, color: "hsl(200,70%,50%)" },
                { label: "Coletando", value: caminhoesColetando, icon: Package, color: "hsl(45,90%,55%)" },
                { label: "Retornando", value: caminhoesRetornando, icon: Truck, color: "hsl(152,55%,28%)" },
                { label: "Disponíveis", value: veiculosMock.filter(v => v.status === "Disponível").length, icon: Shield, color: "hsl(85,55%,50%)" },
              ].map((s) => (
                <Card key={s.label} className="eco-card">
                  <CardContent className="flex items-center gap-3 pt-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: `${s.color}15` }}>
                      <s.icon className="h-6 w-6" style={{ color: s.color }} />
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold font-display">{s.value}</p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="eco-card">
              <CardHeader><CardTitle className="text-base flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Frota Completa</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {veiculosMock.map((v) => (
                    <div key={v.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border p-3 gap-2 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <Truck className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{v.placa}</p>
                          <p className="text-[10px] text-muted-foreground">{v.tipo} • {v.motorista}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <div className="text-right">
                          <p className="font-medium">{v.destino}</p>
                          <p className="text-muted-foreground">Saída: {v.saida} → Previsão: {v.previsao}</p>
                        </div>
                        <StatusBadge status={v.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── TAB: Agendamentos ── */}
          <TabsContent value="agendamentos" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3 mb-4">
              {[
                { label: "Total Agendamentos", value: agendamentosMock.length },
                { label: "Agendados", value: agendamentosMock.filter(a => a.status === "Agendado").length },
                { label: "Concluídos", value: agendamentosMock.filter(a => a.status === "Concluído").length },
              ].map((s) => (
                <Card key={s.label} className="eco-card">
                  <CardContent className="pt-5 text-center">
                    <p className="text-3xl font-extrabold font-display">{s.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><CalendarCheck className="h-4 w-4 text-primary" /> Todos os Agendamentos</CardTitle>
                <CardDescription className="text-xs">Visão de gestor — todos os usuários</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  {agendamentosMock.map((a) => (
                    <div key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border p-4 gap-2 hover:bg-muted/30 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-[10px]">{a.tipo}</Badge>
                          <p className="text-sm font-semibold">{a.nome}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{a.endereco}</p>
                        <p className="text-[10px] text-muted-foreground">📞 {a.telefone}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right text-xs">
                          <p className="font-medium">{new Date(a.data + "T12:00:00").toLocaleDateString("pt-BR")}</p>
                          <p className="text-muted-foreground">Veículo: {a.veiculo}</p>
                        </div>
                        <StatusBadge status={a.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── TAB: Coletas & Gráficos ── */}
          <TabsContent value="coletas" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-3">
              {/* Coletas diárias */}
              <Card className="eco-card lg:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2"><BarChart3 className="h-4 w-4 text-primary" /> Coletas da Semana (kg)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={coletasDiarias}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                      <XAxis dataKey="dia" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey="coletado" fill="hsl(152,55%,28%)" name="Total Coletado" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="reciclado" fill="hsl(200,70%,50%)" name="Reciclado" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="entulho" fill="hsl(45,90%,55%)" name="Entulho" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Resíduos por tipo */}
              <Card className="eco-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2"><Recycle className="h-4 w-4 text-primary" /> Por Tipo</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie data={wasteByType} cx="50%" cy="50%" innerRadius={45} outerRadius={85} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {wasteByType.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Evolução mensal */}
            <Card className="eco-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary" /> Evolução Mensal (toneladas)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={coletasMensais}>
                    <defs>
                      <linearGradient id="simGradT" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(152,55%,28%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(152,55%,28%)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="simGradR" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(200,70%,50%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(200,70%,50%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                    <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="total" stroke="hsl(152,55%,28%)" fill="url(#simGradT)" strokeWidth={2} name="Total" />
                    <Area type="monotone" dataKey="reciclado" stroke="hsl(200,70%,50%)" fill="url(#simGradR)" strokeWidth={2} name="Reciclado" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── TAB: Entulho & Volumosos ── */}
          <TabsContent value="entulho" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">🧱 Solicitações de Entulho</CardTitle>
                  <CardDescription className="text-xs">Cálculos e orçamentos de remoção</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {entulhoSolicitacoes.map((e) => (
                      <div key={e.id} className="rounded-lg border p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold">{e.solicitante}</p>
                          <StatusBadge status={e.status} />
                        </div>
                        <p className="text-xs text-muted-foreground">{e.endereco}</p>
                        <div className="flex flex-wrap gap-3 text-xs mt-1">
                          <span>⚖️ {e.toneladas} ton</span>
                          <span>🚛 {e.veiculo}</span>
                          <span>🔄 {e.viagens} viagem(ns)</span>
                          <span className="font-bold text-primary">{e.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2"><Sofa className="h-4 w-4 text-primary" /> Coleta de Volumosos</CardTitle>
                  <CardDescription className="text-xs">Sofás, geladeiras, colchões e outros</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {volumososSolicitacoes.map((v) => (
                      <div key={v.id} className="rounded-lg border p-3">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold">{v.solicitante}</p>
                          <StatusBadge status={v.status} />
                        </div>
                        <p className="text-xs text-muted-foreground">{v.endereco}</p>
                        <div className="flex items-center gap-3 text-xs mt-1">
                          <span>🛋️ {v.itens}</span>
                          <span>📅 {new Date(v.data + "T12:00:00").toLocaleDateString("pt-BR")}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="flex flex-col items-center gap-2 py-4 text-center">
          <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-300">
            <Eye className="h-3 w-3 mr-1" /> Modo Simulação — Dados Fictícios
          </Badge>
          <p className="text-[10px] text-muted-foreground">Esta visualização demonstra como o sistema funciona com um banco de dados robusto.</p>
        </div>
      </div>
    </div>
  );
}
