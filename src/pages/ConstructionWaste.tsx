import { useState } from "react";
import {
  HardHat, Camera, CalendarCheck, CheckCircle2, Building2, FileCheck, MapPin,
  Recycle, TrendingUp, BarChart3, Truck, ClipboardList, AlertTriangle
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

const pontoCriticos = [
  { local: "Av. Durval de Góes Monteiro — Tabuleiro", status: "Crítico", volume: "~12m³", recorrente: true },
  { local: "Rua da Paz — Vergel do Lago", status: "Moderado", volume: "~5m³", recorrente: false },
  { local: "Travessa São Jorge — Benedito Bentes", status: "Crítico", volume: "~20m³", recorrente: true },
  { local: "Av. Menino Marcelo — Cidade Universitária", status: "Leve", volume: "~3m³", recorrente: false },
];

const indicadores = {
  coletadoMes: "487 toneladas",
  recicladoMes: "142 toneladas",
  percentReciclado: 29,
  britaProduzida: "68 toneladas",
  obrasAtendidas: 23,
};

export default function ConstructionWaste() {
  const [solicitado, setSolicitado] = useState(false);
  const [cadastroConstrutora, setCadastroConstrutora] = useState(false);

  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <HardHat className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🏗️ Resíduos da Construção Civil</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Solicite coleta de entulho, cadastre construtoras e acompanhe a reciclagem de RCC em Maceió.
        </p>
      </div>

      <Tabs defaultValue="cidadao" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-12">
          <TabsTrigger value="cidadao" className="text-sm sm:text-base">📲 Solicitar Coleta</TabsTrigger>
          <TabsTrigger value="construtora" className="text-sm sm:text-base">🏗️ Construtoras</TabsTrigger>
          <TabsTrigger value="indicadores" className="text-sm sm:text-base">📊 Indicadores</TabsTrigger>
        </TabsList>

        {/* Cidadão */}
        <TabsContent value="cidadao">
          {solicitado ? (
            <Card className="eco-card text-center">
              <CardContent className="py-12 space-y-4">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="font-display text-2xl font-bold">Coleta Solicitada!</h2>
                <p className="text-muted-foreground">Protocolo: <strong className="text-primary">RCC-2026-0456</strong></p>
                <p className="text-sm text-muted-foreground">Equipe entrará em contato para agendamento.</p>
                <Button variant="outline" className="mt-4" onClick={() => setSolicitado(false)}>Nova solicitação</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" /> Solicitar Coleta de Entulho</CardTitle>
                <CardDescription>Informe o volume, envie foto e agende a retirada.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSolicitado(true); toast.success("Solicitação de coleta de entulho enviada!"); }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Endereço</Label>
                      <Input placeholder="Rua, número, bairro" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Volume Estimado</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Até 1m³ (pequeno)</SelectItem>
                          <SelectItem value="3">Até 3m³ (médio)</SelectItem>
                          <SelectItem value="5">Até 5m³ (grande)</SelectItem>
                          <SelectItem value="10">Acima de 5m³ (grande gerador)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Tipo de Material</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="concreto">Concreto / Alvenaria</SelectItem>
                          <SelectItem value="ceramica">Cerâmica / Azulejo</SelectItem>
                          <SelectItem value="madeira">Madeira</SelectItem>
                          <SelectItem value="misto">Misto</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Telefone</Label>
                      <Input placeholder="(82) 99999-0000" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Foto do entulho</Label>
                    <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-border p-6 justify-center cursor-pointer hover:bg-muted transition-colors">
                      <Camera className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Clique para enviar foto</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Observações</Label>
                    <Textarea placeholder="Informações adicionais (acesso, horário preferido...)" />
                  </div>
                  <Button type="submit" className="w-full gap-2 py-6 text-base">
                    <CalendarCheck className="h-5 w-5" /> Solicitar Coleta
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Construtoras */}
        <TabsContent value="construtora" className="space-y-6">
          {cadastroConstrutora ? (
            <Card className="eco-card text-center">
              <CardContent className="py-12 space-y-4">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="font-display text-2xl font-bold">Construtora Cadastrada!</h2>
                <p className="text-muted-foreground">Certificado de Destinação Correta será emitido após primeira coleta.</p>
                <Button variant="outline" className="mt-4" onClick={() => setCadastroConstrutora(false)}>Novo cadastro</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5 text-primary" /> Cadastro Obrigatório de Construtora</CardTitle>
                <CardDescription>Grandes geradores devem se cadastrar e declarar o volume de RCC gerado.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setCadastroConstrutora(true); toast.success("Construtora cadastrada com sucesso!"); }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2"><Label>Razão Social</Label><Input placeholder="Construtora XYZ Ltda" required /></div>
                    <div className="space-y-2"><Label>CNPJ</Label><Input placeholder="00.000.000/0001-00" required /></div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2"><Label>Endereço da Obra</Label><Input placeholder="Rua, número, bairro" required /></div>
                    <div className="space-y-2"><Label>Responsável Técnico</Label><Input placeholder="Nome do engenheiro" required /></div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Volume Mensal Estimado</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">Até 10m³/mês</SelectItem>
                          <SelectItem value="30">10–30m³/mês</SelectItem>
                          <SelectItem value="50">30–50m³/mês</SelectItem>
                          <SelectItem value="100">Acima de 50m³/mês</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2"><Label>Telefone</Label><Input placeholder="(82) 99999-0000" required /></div>
                  </div>
                  <Button type="submit" className="w-full gap-2 py-6 text-base">
                    <FileCheck className="h-5 w-5" /> Cadastrar Construtora
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Pontos críticos */}
          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-accent" /> Pontos Críticos de Entulho</CardTitle>
              <CardDescription>Locais identificados com acúmulo irregular de RCC.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {pontoCriticos.map((p, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="space-y-1">
                    <p className="font-medium text-sm flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" /> {p.local}</p>
                    <p className="text-xs text-muted-foreground">Volume: {p.volume} {p.recorrente && "• Reincidente"}</p>
                  </div>
                  <Badge variant="outline" className={p.status === "Crítico" ? "bg-destructive/15 text-destructive border-destructive/30" : p.status === "Moderado" ? "bg-accent/20 text-accent-foreground border-accent/30" : "bg-primary/10 text-primary border-primary/30"}>
                    {p.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Indicadores */}
        <TabsContent value="indicadores" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Coletado este mês", value: indicadores.coletadoMes, icon: Truck },
              { label: "Reciclado", value: indicadores.recicladoMes, icon: Recycle },
              { label: "Brita produzida", value: indicadores.britaProduzida, icon: HardHat },
              { label: "Obras atendidas", value: String(indicadores.obrasAtendidas), icon: Building2 },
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
            <CardContent className="py-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">♻️ Taxa de Reciclagem de RCC</span>
                <span className="text-sm font-bold text-primary">{indicadores.percentReciclado}%</span>
              </div>
              <Progress value={indicadores.percentReciclado} className="h-3" />
              <p className="text-xs text-muted-foreground mt-2">Meta: 50% até dezembro de 2026</p>
            </CardContent>
          </Card>
          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Recycle className="h-5 w-5 text-primary" /> Central de Reciclagem de Entulho</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Entulho transformado em materiais reaproveitáveis para obras públicas.</p>
              <div className="grid grid-cols-3 gap-3">
                {["Base para pavimentação", "Brita reciclada", "Obras públicas"].map((d) => (
                  <div key={d} className="rounded-lg bg-secondary p-4 text-center">
                    <p className="text-sm font-medium">{d}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
