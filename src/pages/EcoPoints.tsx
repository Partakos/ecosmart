import { MapPin, Navigation, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CapacityIndicator } from "@/components/ui/capacity-indicator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const HORARIO_FUNCIONAMENTO = "Domingo a Domingo, das 6h às 18h";

const ecopontos = [
  { id: 1, name: "Ecoponto Pajuçara", address: "Rua Campos Teixeira, nº 476 — Pajuçara", capacity: "medium" as const, types: ["Reciclável", "Eletrônico", "Óleo"] },
  { id: 2, name: "Ecoponto Tabuleiro", address: "Rua Botafogo, por trás do Posto de Saúde Dr. Ib Gatto Falcão — Tabuleiro", capacity: "low" as const, types: ["Reciclável", "Entulho", "Pneu"] },
  { id: 3, name: "Ecoponto Dique Estrada", address: "Av. Governador Teobaldo Barbosa — Vergel do Lago", capacity: "medium" as const, types: ["Reciclável", "Orgânico", "Óleo"] },
  { id: 4, name: "Ecoponto Santa Lúcia", address: "Avenida Oswaldo Ramos, 912 — Jardim Petrópolis", capacity: "low" as const, types: ["Reciclável", "Eletrônico"] },
  { id: 5, name: "Ecoponto Gruta de Lourdes", address: "Rua Antônio Menezes de Araújo Lemos, 143 — Gruta de Lourdes", capacity: "high" as const, types: ["Reciclável", "Entulho", "Eletrônico"] },
  { id: 6, name: "Ecoponto Santa Maria", address: "Av. Lourival Melo Mota, Conj. Santa Maria, s/n — Cidade Universitária", capacity: "low" as const, types: ["Reciclável", "Óleo", "Pneu"] },
  { id: 7, name: "PDR Feitosa", address: "Rua André Cardoso Borba, 366/394 — Feitosa", capacity: "medium" as const, types: ["Reciclável", "Orgânico"] },
  { id: 8, name: "Ecoponto Petrópolis", address: "Avenida Jorge de Lima — Petrópolis", capacity: "low" as const, types: ["Reciclável", "Eletrônico", "Entulho"] },
];

export default function EcoPoints() {
  return (
    <div className="container py-10">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold">📍 Mapa de Ecopontos</h1>
        <p className="text-muted-foreground mt-2">Encontre o ecoponto mais próximo e veja a lotação em tempo real.</p>
        <p className="text-sm text-primary font-medium mt-1">🕐 {HORARIO_FUNCIONAMENTO}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Select>
          <SelectTrigger className="w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Tipo de resíduo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="reciclavel">Reciclável</SelectItem>
            <SelectItem value="eletronico">Eletrônico</SelectItem>
            <SelectItem value="saude">Resíduos de Saúde</SelectItem>
            <SelectItem value="oleo">Óleo</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" className="gap-2">
          <MapPin className="h-4 w-4 text-primary" /> Usar minha localização
        </Button>
      </div>

      {/* Map placeholder */}
      <div className="relative mb-8 rounded-2xl overflow-hidden eco-card-elevated">
        <div className="bg-secondary aspect-[16/7] flex items-center justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-primary/15" />
          {/* Simulated map markers */}
          {ecopontos.map((ep, i) => (
            <div
              key={ep.id}
              className="absolute animate-pulse-green rounded-full"
              style={{ top: `${25 + i * 12}%`, left: `${15 + i * 16}%` }}
            >
              <div className={`h-5 w-5 rounded-full border-2 border-card ${
                ep.capacity === "low" ? "bg-capacity-low" : ep.capacity === "medium" ? "bg-capacity-medium" : "bg-capacity-high"
              }`} />
            </div>
          ))}
          <div className="relative z-10 text-center">
            <MapPin className="mx-auto h-12 w-12 text-primary/40 mb-2" />
            <p className="text-sm text-muted-foreground font-medium">Mapa interativo — integração com GPS</p>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {ecopontos.map((ep) => (
          <Card key={ep.id} className="eco-card">
            <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4">
              <div className="space-y-1.5">
                <h3 className="font-display font-bold">{ep.name}</h3>
                <p className="text-sm text-muted-foreground">{ep.address}</p>
                <div className="flex flex-wrap gap-1.5">
                  {ep.types.map((t) => (
                    <span key={t} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <CapacityIndicator level={ep.capacity} showBar />
                <Button size="sm" className="gap-1.5">
                  <Navigation className="h-4 w-4" /> Navegar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
