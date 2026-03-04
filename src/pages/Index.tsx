import { MapPin, CalendarCheck, TreePine, Trophy, BookOpen, Pill, Trash2, HardHat, Waves, Droplets, ShieldAlert, Sofa, TrendingUp, Recycle, BarChart3, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { ActionCard } from "@/components/ui/action-card";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import heroBanner from "@/assets/hero-banner.png";
import logoPrefeitura from "@/assets/logo-prefeitura.png";

const actions = [
  { icon: MapPin, title: "Encontrar Ecoponto", description: "Localize o ponto de coleta mais próximo com mapa em tempo real.", to: "/ecopontos" },
  { icon: CalendarCheck, title: "Agendar Coleta", description: "Solicite a coleta de resíduos no seu endereço.", to: "/agendar-coleta" },
  { icon: HardHat, title: "Entulho (RCC)", description: "Solicite coleta de entulho e resíduos de construção civil.", to: "/entulho" },
  { icon: Sofa, title: "Coleta de Volumosos", description: "Solicite retirada de móveis e eletrodomésticos.", to: "/volumosos" },
  { icon: Waves, title: "EcoBoat", description: "Limpeza da Lagoa Mundaú e praias urbanas.", to: "/ecoboat" },
  { icon: Droplets, title: "Limpeza de Canais", description: "Solicite limpeza de canais e córregos.", to: "/canais" },
  { icon: ShieldAlert, title: "Cidade Limpa", description: "Denuncie descarte irregular e fiscalização.", to: "/cidade-limpa" },
  { icon: Pill, title: "Resíduos de Saúde", description: "Descarte de medicamentos e resíduos das UPAs.", to: "/farmacias" },
  { icon: Trash2, title: "Resíduo Comercial", description: "Gestão de resíduos orgânicos para frigoríficos e restaurantes.", to: "/residuos-comerciais" },
  { icon: TreePine, title: "Agendar Poda", description: "Solicite poda de árvore com envio de fotos e localização.", to: "/poda" },
  { icon: Trophy, title: "Ranking Sustentável", description: "Veja os bairros campeões em sustentabilidade.", to: "/ranking" },
  { icon: BookOpen, title: "Educação Ambiental", description: "Dicas e conteúdos para cuidar melhor do meio ambiente.", to: "/educacao" },
];

const transparenciaKPIs = [
  { label: "Resíduos Coletados", value: "248,6 ton", icon: Recycle, description: "Este mês" },
  { label: "Material Reciclado", value: "67,3 ton", icon: TrendingUp, description: "27% do total" },
  { label: "Descarte Irregular", value: "-34%", icon: ShieldAlert, description: "vs. mesmo período 2025" },
  { label: "Economia Gerada", value: "R$ 1,2M", icon: BarChart3, description: "Em custos operacionais" },
];

const Index = () => {
  return (
    <div className="flex flex-col">
      {/* Hero — Institutional */}
      <section className="relative overflow-hidden eco-gradient py-16 md:py-24">
        <img
          src={heroBanner}
          alt="Cidade sustentável de Maceió"
          className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="container relative z-10 flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm">
            <Leaf className="h-4 w-4" />
            Programa Maceió Sustentável 2026
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight text-balance">
            Cidade limpa,<br />futuro forte.
          </h1>
          <p className="max-w-2xl text-lg text-primary-foreground/85">
            Uma solução inovadora que coloca Maceió entre as cidades mais modernas do Nordeste na gestão ambiental, promovendo eficiência, transparência e cuidado com a população.
          </p>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            <Link to="/ecopontos" className="inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-6 py-3 font-display font-bold text-primary transition hover:opacity-90">
              <MapPin className="h-5 w-5" /> Encontrar Ecoponto
            </Link>
            <Link to="/agendar-coleta" className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-foreground/40 px-6 py-3 font-display font-bold text-primary-foreground transition hover:bg-primary-foreground/10">
              <CalendarCheck className="h-5 w-5" /> Agendar Coleta
            </Link>
          </div>
          <div className="flex flex-col items-center gap-3 mt-4">
            <img src={logoPrefeitura} alt="Logotipo Prefeitura de Maceió" className="h-32 md:h-44 object-contain drop-shadow-lg" />
            <p className="text-xs text-primary-foreground/70">
              Secretaria de Desenvolvimento Sustentável e Limpeza Urbana
            </p>
          </div>
        </div>
      </section>

      {/* Transparência Pública */}
      <section className="bg-secondary py-12">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold">📊 Painel de Transparência Pública</h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
              Acompanhe os indicadores ambientais de Maceió em tempo real. Gestão eficiente, cidade mais limpa.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {transparenciaKPIs.map((kpi) => (
              <Card key={kpi.label} className="eco-card">
                <CardContent className="flex flex-col items-center text-center pt-6 pb-4 gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <kpi.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-display text-2xl font-extrabold">{kpi.value}</p>
                  <p className="text-sm font-medium text-foreground">{kpi.label}</p>
                  <p className="text-xs text-muted-foreground">{kpi.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="rounded-xl border bg-card p-5 eco-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Meta mensal de reciclagem</span>
              <span className="text-sm font-bold text-primary">67%</span>
            </div>
            <Progress value={67} className="h-3" />
            <p className="text-xs text-muted-foreground mt-2">Meta: 100 toneladas recicladas/mês — Inovação que transforma a cidade.</p>
          </div>
        </div>
      </section>

      {/* Actions Grid */}
      <section className="container py-14 md:py-20">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
          🌎 Serviços Ambientais
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          Plataforma Integrada de Gestão Ambiental de Maceió — participação popular, transparência, indicadores ambientais e planejamento preventivo.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {actions.map((a, i) => (
            <ActionCard
              key={a.title}
              {...a}
              variant={i === 0 ? "highlight" : "default"}
            />
          ))}
        </div>
      </section>

      {/* Political Value */}
      <section className="eco-gradient py-12">
        <div className="container text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-6">
            🏛 Maceió Preparada para o Futuro
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { emoji: "✅", title: "Participação Popular", desc: "Cidadão no centro da gestão ambiental" },
              { emoji: "📊", title: "Transparência Total", desc: "Dados abertos e indicadores públicos" },
              { emoji: "🌱", title: "Sustentabilidade Real", desc: "Redução mensurável de impacto ambiental" },
              { emoji: "🧠", title: "Gestão Inteligente", desc: "Dados em tempo real e planejamento estratégico" },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-primary-foreground/10 backdrop-blur-sm p-5 border border-primary-foreground/20">
                <span className="text-3xl">{item.emoji}</span>
                <h3 className="font-display font-bold text-primary-foreground mt-3">{item.title}</h3>
                <p className="text-sm text-primary-foreground/75 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-primary-foreground/60 text-sm mt-8 italic">
            "Transparência e sustentabilidade caminhando juntas."
          </p>
        </div>
      </section>

      {/* Alerts */}
      <section className="bg-secondary py-10">
        <div className="container">
          <h2 className="font-display text-xl font-bold mb-5">📢 Avisos Recentes</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { text: "Ecoponto Pajuçara com capacidade média — funciona das 6h às 18h" },
              { text: "EcoBoat retirou 12,4 toneladas de resíduos este mês na Lagoa Mundaú" },
              { text: "Programa Maceió Sustentável 2026: novos módulos ativados!" },
            ].map((alert, i) => (
              <div key={i} className="rounded-lg border bg-card p-4 eco-card">
                <p className="text-sm text-card-foreground">{alert.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
