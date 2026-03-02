import {
  Waves, Camera, MapPin, BarChart3, Trash2, Fish, Leaf, TrendingUp, AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useState } from "react";

const indicadores = {
  residuosRetirados: "12,4 toneladas",
  plasticos: "4,8 toneladas",
  co2Evitado: "2,1 toneladas",
  areasLimpas: 18,
};

const acoesRecentes = [
  { data: "01/03/2026", area: "Lagoa Mundaú — Trapiche", kg: "320kg", tipos: ["Plástico", "Tecido", "Orgânico"], status: "Concluída" },
  { data: "28/02/2026", area: "Praia de Pajuçara", kg: "180kg", tipos: ["Plástico", "Isopor", "Vidro"], status: "Concluída" },
  { data: "27/02/2026", area: "Lagoa Mundaú — Pontal da Barra", kg: "450kg", tipos: ["Plástico", "Metal", "Pneu"], status: "Concluída" },
  { data: "02/03/2026", area: "Praia de Jatiúca", kg: "—", tipos: [], status: "Em andamento" },
];

const rankingAreas = [
  { area: "Praia de Pajuçara", pontuacao: 92 },
  { area: "Praia da Avenida", pontuacao: 87 },
  { area: "Praia de Jatiúca", pontuacao: 78 },
  { area: "Pontal da Barra", pontuacao: 65 },
  { area: "Lagoa Mundaú — Trapiche", pontuacao: 54 },
];

export default function EcoBoat() {
  const [denunciaEnviada, setDenunciaEnviada] = useState(false);

  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Waves className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🌊 EcoBoat — Limpeza da Lagoa e Praias</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Acompanhe a limpeza da Lagoa Mundaú e praias urbanas de Maceió em tempo real.
        </p>
      </div>

      <Tabs defaultValue="acoes" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="acoes" className="text-sm sm:text-base">🌊 Ações do Dia</TabsTrigger>
          <TabsTrigger value="indicadores" className="text-sm sm:text-base">📊 Indicadores</TabsTrigger>
          <TabsTrigger value="denuncia" className="text-sm sm:text-base">📸 Denúncia</TabsTrigger>
        </TabsList>

        <TabsContent value="acoes" className="space-y-4">
          {acoesRecentes.map((a, i) => (
            <Card key={i} className="eco-card">
              <CardContent className="py-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" /> {a.area}
                    </h3>
                    <p className="text-sm text-muted-foreground">{a.data} — {a.kg} retirados</p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {a.tipos.map((t) => (
                        <span key={t} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">{t}</span>
                      ))}
                    </div>
                  </div>
                  <Badge variant="outline" className={a.status === "Concluída" ? "bg-primary/10 text-primary border-primary/30" : "bg-accent/20 text-accent-foreground border-accent/30"}>
                    {a.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="indicadores" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Resíduos retirados", value: indicadores.residuosRetirados, icon: Trash2 },
              { label: "Plásticos removidos", value: indicadores.plasticos, icon: Waves },
              { label: "CO₂ evitado", value: indicadores.co2Evitado, icon: Leaf },
              { label: "Áreas limpas", value: String(indicadores.areasLimpas), icon: Fish },
            ].map((item) => (
              <Card key={item.label} className="eco-card">
                <CardContent className="py-5 text-center">
                  <item.icon className="h-8 w-8 mx-auto text-primary mb-2" />
                  <p className="font-display font-bold text-xl text-primary">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" /> Ranking de Áreas Mais Limpas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {rankingAreas.map((a, i) => (
                <div key={a.area} className="flex items-center gap-4">
                  <span className="font-bold text-lg text-muted-foreground w-8">{i + 1}º</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{a.area}</p>
                    <Progress value={a.pontuacao} className="h-2 mt-1" />
                  </div>
                  <span className="text-sm font-bold text-primary">{a.pontuacao}%</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="denuncia">
          {denunciaEnviada ? (
            <Card className="eco-card text-center">
              <CardContent className="py-12 space-y-4">
                <Waves className="mx-auto h-16 w-16 text-primary" />
                <h2 className="font-display text-2xl font-bold">Denúncia Enviada!</h2>
                <p className="text-muted-foreground">Obrigado por ajudar a manter nossas águas limpas.</p>
                <Button variant="outline" className="mt-4" onClick={() => setDenunciaEnviada(false)}>Nova denúncia</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-accent" /> Alertar Lixo Flutuante</CardTitle>
                <CardDescription>Denuncie acúmulo de resíduos na lagoa ou praias com foto e localização.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setDenunciaEnviada(true); toast.success("Denúncia de lixo flutuante enviada!"); }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2"><Label>Local</Label><Input placeholder="Ex: Lagoa Mundaú, próximo ao Trapiche" required /></div>
                    <div className="space-y-2"><Label>Telefone (opcional)</Label><Input placeholder="(82) 99999-0000" /></div>
                  </div>
                  <div className="space-y-2">
                    <Label>Foto</Label>
                    <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-border p-6 justify-center cursor-pointer hover:bg-muted transition-colors">
                      <Camera className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Clique para enviar foto</span>
                    </div>
                  </div>
                  <div className="space-y-2"><Label>Descrição</Label><Textarea placeholder="Descreva o que encontrou..." required /></div>
                  <Button type="submit" className="w-full gap-2 py-6 text-base">
                    <AlertTriangle className="h-5 w-5" /> Enviar Denúncia
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
