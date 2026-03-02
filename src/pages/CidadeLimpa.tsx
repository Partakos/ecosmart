import { useState } from "react";
import {
  ShieldAlert, Camera, MapPin, CheckCircle2, AlertTriangle, Eye, FileText,
  TrendingUp, Award, BarChart3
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

const pontosCronicos = [
  { local: "Terreno na Av. Gustavo Paiva — Mangabeiras", denuncias: 14, acoes: 8, multas: 3, status: "Em fiscalização" },
  { local: "Marginal do Reginaldo — Farol", denuncias: 22, acoes: 15, multas: 7, status: "Área recuperada" },
  { local: "Rua Desembargador Valente — Poço", denuncias: 9, acoes: 4, multas: 1, status: "Monitoramento" },
  { local: "Travessa do Sossego — Jacintinho", denuncias: 18, acoes: 10, multas: 5, status: "Em fiscalização" },
];

const transparencia = {
  autosInfracao: 156,
  areasRecuperadas: 42,
  reducaoDescarte: "32%",
};

const rankingBairros = [
  { bairro: "Pajuçara", pontuacao: 95 },
  { bairro: "Ponta Verde", pontuacao: 91 },
  { bairro: "Jatiúca", pontuacao: 87 },
  { bairro: "Farol", pontuacao: 82 },
  { bairro: "Stella Maris", pontuacao: 78 },
];

export default function CidadeLimpa() {
  const [denunciaEnviada, setDenunciaEnviada] = useState(false);

  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <ShieldAlert className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🚨 Operação Cidade Limpa</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Denuncie descarte irregular, acompanhe fiscalizações e veja o ranking dos bairros mais limpos.
        </p>
      </div>

      <Tabs defaultValue="denuncia" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="denuncia" className="text-sm sm:text-base">📸 Denúncia</TabsTrigger>
          <TabsTrigger value="mapa" className="text-sm sm:text-base">🗺️ Pontos Crônicos</TabsTrigger>
          <TabsTrigger value="ranking" className="text-sm sm:text-base">🏅 Bairro Limpo</TabsTrigger>
        </TabsList>

        <TabsContent value="denuncia">
          {denunciaEnviada ? (
            <Card className="eco-card text-center">
              <CardContent className="py-12 space-y-4">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="font-display text-2xl font-bold">Denúncia Enviada!</h2>
                <p className="text-muted-foreground">Protocolo: <strong className="text-primary">CL-2026-0789</strong></p>
                <p className="text-sm text-muted-foreground">Denúncia anônima registrada. Fiscalização será enviada.</p>
                <Button variant="outline" className="mt-4" onClick={() => setDenunciaEnviada(false)}>Nova denúncia</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Camera className="h-5 w-5 text-primary" /> Canal de Denúncia</CardTitle>
                <CardDescription>Envie foto, localização automática e denúncia anônima.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setDenunciaEnviada(true); toast.success("Denúncia registrada com sucesso!"); }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2"><Label>Localização</Label><Input placeholder="Rua, número, bairro (ou use GPS)" required /></div>
                    <div className="space-y-2"><Label>Tipo de Descarte</Label><Input placeholder="Ex: entulho, lixo doméstico, pneus..." required /></div>
                  </div>
                  <div className="space-y-2">
                    <Label>Foto</Label>
                    <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-border p-6 justify-center cursor-pointer hover:bg-muted transition-colors">
                      <Camera className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Clique para enviar foto</span>
                    </div>
                  </div>
                  <div className="space-y-2"><Label>Descrição (opcional)</Label><Textarea placeholder="Detalhes adicionais..." /></div>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" defaultChecked className="rounded border-primary text-primary" />
                    Denúncia anônima
                  </label>
                  <Button type="submit" className="w-full gap-2 py-6 text-base">
                    <ShieldAlert className="h-5 w-5" /> Enviar Denúncia
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="mapa" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="eco-card"><CardContent className="py-5 text-center">
              <FileText className="h-8 w-8 mx-auto text-primary mb-2" />
              <p className="font-display font-bold text-xl text-primary">{transparencia.autosInfracao}</p>
              <p className="text-xs text-muted-foreground">Autos de infração</p>
            </CardContent></Card>
            <Card className="eco-card"><CardContent className="py-5 text-center">
              <CheckCircle2 className="h-8 w-8 mx-auto text-primary mb-2" />
              <p className="font-display font-bold text-xl text-primary">{transparencia.areasRecuperadas}</p>
              <p className="text-xs text-muted-foreground">Áreas recuperadas</p>
            </CardContent></Card>
            <Card className="eco-card"><CardContent className="py-5 text-center">
              <TrendingUp className="h-8 w-8 mx-auto text-primary mb-2" />
              <p className="font-display font-bold text-xl text-primary">{transparencia.reducaoDescarte}</p>
              <p className="text-xs text-muted-foreground">Redução de descarte irregular</p>
            </CardContent></Card>
          </div>

          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-accent" /> Pontos Crônicos Reincidentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pontosCronicos.map((p, i) => (
                <div key={i} className="rounded-lg border border-border p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" /> {p.local}</p>
                    <Badge variant="outline" className={p.status === "Área recuperada" ? "bg-primary/10 text-primary border-primary/30" : "bg-accent/20 text-accent-foreground border-accent/30"}>
                      {p.status}
                    </Badge>
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>{p.denuncias} denúncias</span>
                    <span>{p.acoes} ações realizadas</span>
                    <span>{p.multas} multas aplicadas</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ranking" className="space-y-6">
          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5 text-primary" /> 🏅 Ranking Bairro Limpo</CardTitle>
              <CardDescription>Os bairros mais organizados e limpos de Maceió.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {rankingBairros.map((b, i) => (
                <div key={b.bairro} className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-lg ${i === 0 ? "bg-yellow-400/20 text-yellow-600" : i === 1 ? "bg-muted text-muted-foreground" : i === 2 ? "bg-orange-400/20 text-orange-600" : "bg-secondary text-secondary-foreground"}`}>
                    {i + 1}º
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{b.bairro}</p>
                    <Progress value={b.pontuacao} className="h-2 mt-1" />
                  </div>
                  <span className="text-sm font-bold text-primary">{b.pontuacao}%</span>
                  {i < 3 && <div className="text-2xl">{i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}</div>}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
