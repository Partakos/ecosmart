import { useState } from "react";
import {
  Droplets, Camera, MapPin, CheckCircle2, AlertTriangle, CalendarCheck, CloudRain,
  Shield, ClipboardList, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const canais = [
  { nome: "Canal do Reginaldo", bairro: "Farol / Poço", risco: "Alto", ultimaLimpeza: "15/02/2026", status: "Manutenção preventiva realizada" },
  { nome: "Canal da Levada", bairro: "Levada / Centro", risco: "Médio", ultimaLimpeza: "20/02/2026", status: "Monitoramento contínuo" },
  { nome: "Canal do Tabuleiro", bairro: "Tabuleiro", risco: "Alto", ultimaLimpeza: "10/02/2026", status: "Limpeza agendada" },
  { nome: "Canal do Benedito Bentes", bairro: "Benedito Bentes", risco: "Crítico", ultimaLimpeza: "28/01/2026", status: "Intervenção urgente programada" },
];

const areasSensiveis = [
  { area: "Vale do Reginaldo", nivel: 92 },
  { area: "Baixada do Benedito Bentes", nivel: 88 },
  { area: "Vergel do Lago", nivel: 75 },
  { area: "Tabuleiro dos Martins", nivel: 68 },
  { area: "Jacintinho", nivel: 60 },
];

export default function CanalCleanup() {
  const [solicitado, setSolicitado] = useState(false);

  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Droplets className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🌧️ Limpeza de Canais e Córregos</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Solicite limpeza, acompanhe manutenções preventivas e veja áreas sensíveis a alagamento.
        </p>
      </div>

      <Tabs defaultValue="solicitar" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="solicitar" className="text-sm sm:text-base">📍 Solicitar Limpeza</TabsTrigger>
          <TabsTrigger value="canais" className="text-sm sm:text-base">📋 Canais</TabsTrigger>
          <TabsTrigger value="mapa" className="text-sm sm:text-base">🌧️ Áreas Sensíveis</TabsTrigger>
        </TabsList>

        <TabsContent value="solicitar">
          {solicitado ? (
            <Card className="eco-card text-center">
              <CardContent className="py-12 space-y-4">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="font-display text-2xl font-bold">Solicitação Enviada!</h2>
                <p className="text-muted-foreground">Protocolo: <strong className="text-primary">CAN-2026-0321</strong></p>
                <Button variant="outline" className="mt-4" onClick={() => setSolicitado(false)}>Nova solicitação</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Droplets className="h-5 w-5 text-primary" /> Solicitar Limpeza de Canal</CardTitle>
                <CardDescription>Marque a localização, envie foto e classifique a obstrução.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSolicitado(true); toast.success("Solicitação de limpeza enviada!"); }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2"><Label>Localização / Canal</Label><Input placeholder="Nome do canal ou endereço próximo" required /></div>
                    <div className="space-y-2">
                      <Label>Gravidade da Obstrução</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Classifique" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="leve">Leve — acúmulo superficial</SelectItem>
                          <SelectItem value="grave">Grave — obstrução parcial</SelectItem>
                          <SelectItem value="critico">Crítico — bloqueio total</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Foto</Label>
                    <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-border p-6 justify-center cursor-pointer hover:bg-muted transition-colors">
                      <Camera className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Clique para enviar foto</span>
                    </div>
                  </div>
                  <div className="space-y-2"><Label>Observações</Label><Textarea placeholder="Detalhes adicionais..." /></div>
                  <Button type="submit" className="w-full gap-2 py-6 text-base">
                    <CalendarCheck className="h-5 w-5" /> Enviar Solicitação
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="canais" className="space-y-4">
          {canais.map((c) => (
            <Card key={c.nome} className="eco-card">
              <CardContent className="py-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold">{c.nome}</h3>
                    <p className="text-sm text-muted-foreground">{c.bairro} — Última limpeza: {c.ultimaLimpeza}</p>
                    <p className="text-xs text-muted-foreground">{c.status}</p>
                  </div>
                  <Badge variant="outline" className={c.risco === "Crítico" ? "bg-destructive/15 text-destructive border-destructive/30" : c.risco === "Alto" ? "bg-accent/20 text-accent-foreground border-accent/30" : "bg-primary/10 text-primary border-primary/30"}>
                    Risco {c.risco}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
          <Card className="eco-card">
            <CardContent className="py-4">
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <CloudRain className="h-4 w-4 text-primary" />
                🔔 Alerta: Período chuvoso se aproxima. Manutenções preventivas em andamento.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mapa" className="space-y-6">
          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CloudRain className="h-5 w-5 text-primary" /> Áreas Sensíveis a Alagamento</CardTitle>
              <CardDescription>Mapeamento integrado com dados climáticos para ação preventiva.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {areasSensiveis.map((a, i) => (
                <div key={a.area} className="flex items-center gap-4">
                  <AlertTriangle className={`h-4 w-4 shrink-0 ${a.nivel >= 80 ? "text-destructive" : a.nivel >= 65 ? "text-accent" : "text-primary"}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{a.area}</p>
                    <Progress value={a.nivel} className="h-2 mt-1" />
                  </div>
                  <span className={`text-sm font-bold ${a.nivel >= 80 ? "text-destructive" : a.nivel >= 65 ? "text-accent" : "text-primary"}`}>{a.nivel}%</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
