import { MapPin, Navigation, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CapacityIndicator } from "@/components/ui/capacity-indicator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ecopontos = [
  { id: 1, name: "Ecoponto Jatiúca", address: "Av. Álvaro Otacílio, 3200", capacity: "high" as const, types: ["Reciclável", "Eletrônico", "Óleo"], lat: -9.65, lng: -35.71 },
  { id: 2, name: "Ecoponto Ponta Verde", address: "Rua Jangadeiros, 800", capacity: "low" as const, types: ["Reciclável", "Orgânico"], lat: -9.66, lng: -35.72 },
  { id: 3, name: "Ecoponto Farol", address: "Rua do Sol, 1500", capacity: "medium" as const, types: ["Reciclável", "Resíduos de Saúde"], lat: -9.67, lng: -35.73 },
  { id: 4, name: "Ecoponto Benedito Bentes", address: "Conj. José Tenório, s/n", capacity: "low" as const, types: ["Reciclável", "Entulho", "Pneu"], lat: -9.60, lng: -35.77 },
  { id: 5, name: "Ecoponto Tabuleiro", address: "Av. Menino Marcelo, 2200", capacity: "medium" as const, types: ["Reciclável", "Óleo", "Eletrônico"], lat: -9.62, lng: -35.75 },
];

export default function EcoPoints() {
  return (
    <div className="container py-10">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold">📍 Mapa de Ecopontos</h1>
        <p className="text-muted-foreground mt-2">Encontre o ecoponto mais próximo e veja a lotação em tempo real.</p>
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
