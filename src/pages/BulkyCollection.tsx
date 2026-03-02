import { useState } from "react";
import {
  Sofa, Camera, CalendarCheck, CheckCircle2, Heart, Recycle, Package,
  Truck, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const tiposItems = [
  { icon: "🛋️", label: "Sofá", value: "sofa" },
  { icon: "🧊", label: "Geladeira", value: "geladeira" },
  { icon: "🚿", label: "Máquina de Lavar", value: "maquina" },
  { icon: "🪑", label: "Guarda-roupa", value: "guarda-roupa" },
  { icon: "🛏️", label: "Colchão", value: "colchao" },
  { icon: "📺", label: "TV / Monitor", value: "tv" },
];

const solicitacoesExemplo = [
  { protocolo: "VOL-2026-0234", item: "Sofá", data: "28/02/2026", status: "Agendado", dataColeta: "05/03/2026" },
  { protocolo: "VOL-2026-0235", item: "Geladeira", data: "01/03/2026", status: "Em rota", dataColeta: "02/03/2026" },
  { protocolo: "VOL-2026-0233", item: "Colchão", data: "25/02/2026", status: "Finalizado", dataColeta: "27/02/2026" },
];

const statusColors: Record<string, string> = {
  "Solicitado": "bg-accent/20 text-accent-foreground",
  "Agendado": "bg-primary/10 text-primary",
  "Em rota": "bg-eco-sky/20 text-foreground",
  "Finalizado": "bg-primary/15 text-primary",
};

export default function BulkyCollection() {
  const [solicitado, setSolicitado] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Sofa className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🛋️ Coleta de Volumosos</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Solicite a coleta de móveis e eletrodomésticos. Antes de descartar, considere doar!
        </p>
      </div>

      <Tabs defaultValue="solicitar" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="solicitar" className="text-sm sm:text-base">📲 Solicitar</TabsTrigger>
          <TabsTrigger value="acompanhar" className="text-sm sm:text-base">📋 Acompanhar</TabsTrigger>
          <TabsTrigger value="doacao" className="text-sm sm:text-base">💚 Doação</TabsTrigger>
        </TabsList>

        <TabsContent value="solicitar">
          {solicitado ? (
            <Card className="eco-card text-center">
              <CardContent className="py-12 space-y-4">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="font-display text-2xl font-bold">Coleta Solicitada!</h2>
                <p className="text-muted-foreground">Protocolo: <strong className="text-primary">VOL-2026-0236</strong></p>
                <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                  <span>Solicitado → </span><span className="text-primary font-bold">Agendado</span><span> → Em rota → Finalizado</span>
                </div>
                <Button variant="outline" className="mt-4" onClick={() => { setSolicitado(false); setSelectedItem(null); }}>Nova solicitação</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Package className="h-5 w-5 text-primary" /> Solicitar Coleta de Volumoso</CardTitle>
                <CardDescription>Selecione o tipo de item, informe a quantidade e escolha uma data.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSolicitado(true); toast.success("Coleta de volumoso solicitada!"); }}>
                  <div className="space-y-2">
                    <Label>Tipo de Item</Label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {tiposItems.map((item) => (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setSelectedItem(item.value)}
                          className={`rounded-lg border-2 p-3 text-center transition-all hover:bg-muted ${selectedItem === item.value ? "border-primary bg-primary/5" : "border-border"}`}
                        >
                          <span className="text-2xl block">{item.icon}</span>
                          <span className="text-xs font-medium mt-1 block">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2"><Label>Quantidade</Label><Input type="number" placeholder="1" min={1} max={5} required /></div>
                    <div className="space-y-2">
                      <Label>Data Preferida</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="03/03">03/03/2026 (Terça)</SelectItem>
                          <SelectItem value="05/03">05/03/2026 (Quinta)</SelectItem>
                          <SelectItem value="07/03">07/03/2026 (Sábado)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2"><Label>Endereço</Label><Input placeholder="Rua, número, bairro" required /></div>
                    <div className="space-y-2"><Label>Telefone</Label><Input placeholder="(82) 99999-0000" required /></div>
                  </div>
                  <div className="space-y-2">
                    <Label>Foto do item</Label>
                    <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-border p-6 justify-center cursor-pointer hover:bg-muted transition-colors">
                      <Camera className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Clique para enviar foto</span>
                    </div>
                  </div>
                  <Button type="submit" className="w-full gap-2 py-6 text-base">
                    <CalendarCheck className="h-5 w-5" /> Solicitar Coleta
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="acompanhar" className="space-y-4">
          {solicitacoesExemplo.map((s) => (
            <Card key={s.protocolo} className="eco-card">
              <CardContent className="py-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-sm font-bold">{s.protocolo}</p>
                    <p className="text-sm text-muted-foreground">{s.item} — Solicitado em {s.data}</p>
                    <p className="text-xs text-muted-foreground">Coleta: {s.dataColeta}</p>
                  </div>
                  <Badge variant="outline" className={statusColors[s.status] || "bg-muted text-muted-foreground"}>
                    {s.status}
                  </Badge>
                </div>
                {/* Status flow */}
                <div className="flex items-center gap-2 mt-4 text-xs">
                  {["Solicitado", "Agendado", "Em rota", "Finalizado"].map((step, i) => (
                    <span key={step} className={`px-2 py-1 rounded ${["Solicitado", "Agendado", "Em rota", "Finalizado"].indexOf(s.status) >= i ? "bg-primary/10 text-primary font-bold" : "text-muted-foreground"}`}>
                      {step}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="doacao" className="space-y-6">
          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Heart className="h-5 w-5 text-destructive" /> Antes de Descartar, Doe!</CardTitle>
              <CardDescription>Seu móvel pode ser útil para outra família. Conectamos doadores e cooperativas.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { title: "Doação Direta", desc: "Conecte-se com famílias que precisam", icon: Heart },
                  { title: "Cooperativas", desc: "Encaminhe para reaproveitamento", icon: Recycle },
                  { title: "Ponto de Coleta", desc: "Deixe em um ecoponto parceiro", icon: Package },
                ].map((opt) => (
                  <div key={opt.title} className="rounded-lg border border-border p-4 text-center hover:bg-muted transition-colors cursor-pointer">
                    <opt.icon className="h-8 w-8 mx-auto text-primary mb-2" />
                    <h4 className="font-semibold text-sm">{opt.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{opt.desc}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full gap-2">
                <Heart className="h-4 w-4" /> Quero Doar Meu Item
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
