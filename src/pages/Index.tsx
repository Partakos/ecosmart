import { MapPin, CalendarCheck, TreePine, Trophy, BookOpen, Pill, AlertTriangle, Trash2, Beef } from "lucide-react";
import { ActionCard } from "@/components/ui/action-card";
import heroBanner from "@/assets/hero-banner.png";

const actions = [
  { icon: MapPin, title: "Encontrar Ecoponto", description: "Localize o ponto de coleta mais próximo com mapa em tempo real.", to: "/ecopontos" },
  { icon: CalendarCheck, title: "Agendar Coleta", description: "Solicite a coleta de resíduos no seu endereço.", to: "/agendar-coleta" },
  { icon: TreePine, title: "Agendar Poda", description: "Solicite poda de árvore com envio de fotos e localização.", to: "/poda", },
  { icon: Pill, title: "Descarte Farmácias", description: "Canal para farmácias realizarem descarte correto de resíduos.", to: "/farmacias" },
  { icon: Trophy, title: "Ranking Sustentável", description: "Veja os bairros campeões em sustentabilidade.", to: "/ranking" },
  { icon: BookOpen, title: "Educação Ambiental", description: "Dicas e conteúdos para cuidar melhor do meio ambiente.", to: "/educacao" },
  { icon: AlertTriangle, title: "Denúncia Irregular", description: "Denuncie descarte irregular com geolocalização.", to: "/denuncia" },
  { icon: Trash2, title: "Limpeza de Terrenos", description: "Solicite limpeza de terrenos baldios.", to: "/terrenos" },
  { icon: Beef, title: "Resíduo Comercial", description: "Gestão de resíduos orgânicos para frigoríficos e restaurantes.", to: "/residuos-comerciais" },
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
            Plataforma digital oficial para modernização e gestão inteligente dos Ecopontos de Maceió.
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
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10">
          O que você precisa?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {actions.map((a, i) => (
            <ActionCard
              key={a.title}
              {...a}
              variant={i === 2 ? "highlight" : "default"}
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
              { text: "Ecoponto Jatiúca com capacidade alta — use alternativa Ponta Verde", type: "alert" },
              { text: "Campanha de coleta de eletrônicos no sábado, 01/03", type: "info" },
              { text: "Nova funcionalidade: agendamento de poda disponível!", type: "success" },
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
