import { MapPin, Navigation, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CapacityIndicator } from "@/components/ui/capacity-indicator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const MAPA_EXEMPLO_SRC = "https://www.openstreetmap.org/export/embed.html?bbox=-35.84%2C-9.71%2C-35.64%2C-9.54&layer=mapnik&marker=-9.6358%2C-35.74";

const HORARIO_FUNCIONAMENTO = "Domingo a Domingo, das 6h às 18h";

const ecopontos = [
  { id: 1, name: "Ecoponto Pajuçara", address: "Rua Campos Teixeira, nº 476 — Pajuçara", capacity: "medium" as const, types: ["Reciclável", "Eletrônico", "Óleo"], lat: -9.6658, lng: -35.7350 },
  { id: 2, name: "Ecoponto Tabuleiro", address: "Rua Botafogo, por trás do Posto de Saúde Dr. Ib Gatto Falcão — Tabuleiro", capacity: "low" as const, types: ["Reciclável", "Entulho", "Pneu"], lat: -9.6290, lng: -35.7530 },
  { id: 3, name: "Ecoponto Dique Estrada", address: "Av. Governador Teobaldo Barbosa — Vergel do Lago", capacity: "medium" as const, types: ["Reciclável", "Orgânico", "Óleo"], lat: -9.6430, lng: -35.7490 },
  { id: 4, name: "Ecoponto Santa Lúcia", address: "Avenida Oswaldo Ramos, 912 — Jardim Petrópolis", capacity: "low" as const, types: ["Reciclável", "Eletrônico"], lat: -9.6150, lng: -35.7350 },
  { id: 5, name: "Ecoponto Gruta de Lourdes", address: "Rua Antônio Menezes de Araújo Lemos, 143 — Gruta de Lourdes", capacity: "high" as const, types: ["Reciclável", "Entulho", "Eletrônico"], lat: -9.6490, lng: -35.7240 },
  { id: 6, name: "Ecoponto Santa Maria", address: "Av. Lourival Melo Mota, Conj. Santa Maria, s/n — Cidade Universitária", capacity: "low" as const, types: ["Reciclável", "Óleo", "Pneu"], lat: -9.5560, lng: -35.7730 },
  { id: 7, name: "PDR Feitosa", address: "Rua André Cardoso Borba, 366/394 — Feitosa", capacity: "medium" as const, types: ["Reciclável", "Orgânico"], lat: -9.6380, lng: -35.7380 },
  { id: 8, name: "Ecoponto Petrópolis", address: "Avenida Jorge de Lima — Petrópolis", capacity: "low" as const, types: ["Reciclável", "Eletrônico", "Entulho"], lat: -9.6120, lng: -35.7290 },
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

      {/* Example Map */}
      <div className="relative mb-8 overflow-hidden rounded-2xl border bg-card eco-card-elevated">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-secondary/40 px-4 py-3">
          <p className="text-sm font-medium text-foreground">Mapa de exemplo para encontrar Ecopontos em Maceió</p>
          <Button size="sm" variant="outline" asChild>
            <a href="https://www.openstreetmap.org/?mlat=-9.6358&mlon=-35.74#map=13/-9.6358/-35.74" target="_blank" rel="noopener noreferrer">
              Abrir mapa completo
            </a>
          </Button>
        </div>
        <iframe
          title="Mapa de exemplo dos Ecopontos de Maceió"
          src={MAPA_EXEMPLO_SRC}
          className="h-[420px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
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
                <Button size="sm" className="gap-1.5" asChild>
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${ep.lat},${ep.lng}`} target="_blank" rel="noopener noreferrer">
                    <Navigation className="h-4 w-4" /> Navegar
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
