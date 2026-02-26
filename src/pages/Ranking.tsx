import { Trophy, Medal, TrendingUp, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const bairros = [
  { pos: 1, name: "Jatiúca", pts: 12540, medal: "🥇", trend: "+820" },
  { pos: 2, name: "Ponta Verde", pts: 11980, medal: "🥈", trend: "+650" },
  { pos: 3, name: "Benedito Bentes", pts: 9870, medal: "🥉", trend: "+1200" },
  { pos: 4, name: "Farol", pts: 8450, medal: "", trend: "+430" },
  { pos: 5, name: "Pajuçara", pts: 7900, medal: "", trend: "+310" },
  { pos: 6, name: "Mangabeiras", pts: 6820, medal: "", trend: "+280" },
  { pos: 7, name: "Tabuleiro", pts: 5990, medal: "", trend: "+190" },
];

const empresas = [
  { pos: 1, name: "Farmácia Pague Menos — Jatiúca", pts: 3200, medal: "🥇" },
  { pos: 2, name: "Drogasil — Ponta Verde", pts: 2850, medal: "🥈" },
  { pos: 3, name: "Farmácia São João — Farol", pts: 2100, medal: "🥉" },
];

function RankingRow({ pos, name, pts, medal, trend, top }: { pos: number; name: string; pts: number; medal: string; trend?: string; top?: boolean }) {
  return (
    <div className={cn(
      "flex items-center gap-4 rounded-xl px-4 py-3 transition-colors",
      top ? "bg-primary/5 border border-primary/20" : "hover:bg-muted"
    )}>
      <span className="text-2xl w-8 text-center">{medal || <span className="text-base font-bold text-muted-foreground">{pos}</span>}</span>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold truncate">{name}</p>
      </div>
      {trend && (
        <span className="flex items-center gap-1 text-xs font-medium text-primary">
          <TrendingUp className="h-3 w-3" /> {trend}
        </span>
      )}
      <span className="font-display font-extrabold text-lg">{pts.toLocaleString()}</span>
      <span className="text-xs text-muted-foreground">pts</span>
    </div>
  );
}

export default function Ranking() {
  return (
    <div className="container max-w-3xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Trophy className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🏆 Ranking Sustentável</h1>
        <p className="text-muted-foreground mt-2">Veja quem mais contribui para uma Maceió sustentável.</p>
      </div>

      {/* Top 3 highlight */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {bairros.slice(0, 3).map((b, i) => (
          <Card key={b.name} className={cn("eco-card text-center", i === 0 && "eco-card-elevated ring-2 ring-accent")}>
            <CardContent className="pt-6 pb-4 space-y-2">
              <span className="text-4xl">{b.medal}</span>
              <p className="font-display font-bold text-sm">{b.name}</p>
              <p className="font-display text-xl font-extrabold text-primary">{b.pts.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">pontos</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="bairros" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 h-11">
          <TabsTrigger value="bairros" className="gap-2"><Medal className="h-4 w-4" /> Bairros</TabsTrigger>
          <TabsTrigger value="empresas" className="gap-2"><Building2 className="h-4 w-4" /> Empresas</TabsTrigger>
        </TabsList>

        <TabsContent value="bairros">
          <Card className="eco-card">
            <CardContent className="py-2 divide-y divide-border">
              {bairros.map((b) => (
                <RankingRow key={b.name} {...b} top={b.pos <= 3} />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="empresas">
          <Card className="eco-card">
            <CardContent className="py-2 divide-y divide-border">
              {empresas.map((e) => (
                <RankingRow key={e.name} {...e} top={e.pos <= 3} />
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Badges */}
      <div className="mt-8">
        <h2 className="font-display text-xl font-bold mb-4">🎖️ Medalhas Digitais</h2>
        <div className="flex flex-wrap gap-3">
          {["Reciclador Mestre", "Ecocidadão", "Verde 100 dias", "Educador Ambiental"].map((badge) => (
            <div key={badge} className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 eco-card">
              <span className="text-lg">🌿</span>
              <span className="text-sm font-medium text-secondary-foreground">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
