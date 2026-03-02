import { MapPin, CalendarCheck, TreePine, Trophy, BookOpen, Pill, AlertTriangle, Trash2, Beef, HardHat, Waves, Droplets, ShieldAlert, Sofa } from "lucide-react";
import { ActionCard } from "@/components/ui/action-card";
import heroBanner from "@/assets/hero-banner.png";

const actions = [
  { icon: MapPin, title: "Encontrar Ecoponto", description: "Localize o ponto de coleta mais próximo com mapa em tempo real.", to: "/ecopontos" },
  { icon: CalendarCheck, title: "Agendar Coleta", description: "Solicite a coleta de resíduos no seu endereço.", to: "/agendar-coleta" },
  { icon: HardHat, title: "Entulho (RCC)", description: "Solicite coleta de entulho e resíduos de construção civil.", to: "/entulho" },
  { icon: Sofa, title: "Coleta de Volumosos", description: "Solicite retirada de móveis e eletrodomésticos.", to: "/volumosos" },
  { icon: Waves, title: "EcoBoat", description: "Limpeza da Lagoa Mundaú e praias urbanas.", to: "/ecoboat" },
  { icon: Droplets, title: "Limpeza de Canais", description: "Solicite limpeza de canais e córregos.", to: "/canais" },
  { icon: ShieldAlert, title: "Cidade Limpa", description: "Denuncie descarte irregular e fiscalização.", to: "/cidade-limpa" },
  { icon: Pill, title: "Resíduos de Saúde", description: "Descarte de medicamentos e resíduos das UPAs.", to: "/farmacias" },
  { icon: Beef, title: "Resíduo Comercial", description: "Gestão de resíduos orgânicos para frigoríficos e restaurantes.", to: "/residuos-comerciais" },
  { icon: TreePine, title: "Agendar Poda", description: "Solicite poda de árvore com envio de fotos e localização.", to: "/poda" },
  { icon: Trophy, title: "Ranking Sustentável", description: "Veja os bairros campeões em sustentabilidade.", to: "/ranking" },
  { icon: BookOpen, title: "Educação Ambiental", description: "Dicas e conteúdos para cuidar melhor do meio ambiente.", to: "/educacao" },
];

const Index = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden eco-gradient py-16 md:py-24">
        <img
          src={heroBanner}
          alt="Cidade sustentável"
          className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="container relative z-10 flex flex-col items-center text-center gap-6">
          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight text-balance">
            Cidade limpa,<br />futuro forte.
          </h1>
          <p className="max-w-xl text-lg text-primary-foreground/85">
            Plataforma Integrada de Gestão Ambiental Urbana de Maceió — participação popular, transparência e sustentabilidade real.
          </p>
          <div className="flex gap-3 mt-2">
            <a href="/ecopontos" className="inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-6 py-3 font-display font-bold text-primary transition hover:opacity-90">
              <MapPin className="h-5 w-5" /> Encontrar Ecoponto
            </a>
          </div>
        </div>
      </section>

      {/* Actions Grid */}
      <section className="container py-14 md:py-20">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
          🌎 Serviços Ambientais
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          Plataforma completa com participação popular, transparência, indicadores ambientais e planejamento preventivo.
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

      {/* Alerts */}
      <section className="bg-secondary py-10">
        <div className="container">
          <h2 className="font-display text-xl font-bold mb-5">📢 Avisos Recentes</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { text: "Ecoponto Pajuçara com capacidade média — funciona das 6h às 18h", type: "alert" },
              { text: "EcoBoat retirou 12,4 toneladas de resíduos este mês na Lagoa Mundaú", type: "info" },
              { text: "Novos módulos: Entulho, EcoBoat, Canais, Cidade Limpa e Volumosos!", type: "success" },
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
