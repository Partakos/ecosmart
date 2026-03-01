import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import {
  Trash2, Recycle, Truck, CalendarCheck, MapPin, Clock,
  Home, Package, Sofa, Zap, TreePine, CheckCircle2, Info
} from "lucide-react";

/* ── Mock: Calendário por bairro ── */
const calendarioBairros = [
  { bairro: "Jatiúca", domiciliar: "Seg, Qua, Sex", seletiva: "Terça", status: "Em rota" },
  { bairro: "Ponta Verde", domiciliar: "Seg, Qua, Sex", seletiva: "Quinta", status: "Concluída" },
  { bairro: "Farol", domiciliar: "Ter, Qui, Sáb", seletiva: "Quarta", status: "Aguardando" },
  { bairro: "Pajuçara", domiciliar: "Seg, Qua, Sex", seletiva: "Sexta", status: "Em rota" },
  { bairro: "Mangabeiras", domiciliar: "Ter, Qui, Sáb", seletiva: "Segunda", status: "Concluída" },
  { bairro: "Benedito Bentes", domiciliar: "Seg, Qua, Sex", seletiva: "Terça", status: "Aguardando" },
];

const statusColor: Record<string, string> = {
  "Em rota": "bg-eco-sky/20 text-eco-sky",
  "Concluída": "bg-primary/15 text-primary",
  "Aguardando": "bg-accent/20 text-accent-foreground",
};

const tiposEspeciais = [
  { id: "entulho", label: "Entulho / Restos de obra", icon: Package },
  { id: "moveis", label: "Móveis usados", icon: Sofa },
  { id: "eletro", label: "Eletrodomésticos", icon: Zap },
  { id: "poda", label: "Resíduos de poda", icon: TreePine },
];

const agendamentosRecentes = [
  { protocolo: "COL-2026-0891", tipo: "Especial – Entulho", bairro: "Farol", data: "05/03/2026", status: "Programado" },
  { protocolo: "COL-2026-0887", tipo: "Domiciliar", bairro: "Jatiúca", data: "03/03/2026", status: "Concluído" },
  { protocolo: "COL-2026-0879", tipo: "Especial – Móveis", bairro: "Pajuçara", data: "01/03/2026", status: "Em rota" },
];

const ScheduleCollection = () => {
  const [selectedEspecial, setSelectedEspecial] = useState<string[]>([]);

  const toggleEspecial = (id: string) => {
    setSelectedEspecial((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = (tipo: string) => {
    toast({
      title: "Solicitação enviada!",
      description: `Agendamento de coleta ${tipo} registrado com sucesso. Acompanhe pelo protocolo.`,
    });
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="eco-gradient py-12">
        <div className="container text-center">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary-foreground/20 mb-4">
            <CalendarCheck className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-primary-foreground">
            Agendar Coleta
          </h1>
          <p className="mt-2 text-primary-foreground/80 max-w-lg mx-auto">
            Solicite coleta domiciliar, seletiva ou especial com acompanhamento em tempo real.
          </p>
        </div>
      </section>

      <section className="container py-10">
        <Tabs defaultValue="domiciliar" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-12">
            <TabsTrigger value="domiciliar" className="gap-2 text-xs sm:text-sm">
              <Home className="h-4 w-4" /> Domiciliar
            </TabsTrigger>
            <TabsTrigger value="seletiva" className="gap-2 text-xs sm:text-sm">
              <Recycle className="h-4 w-4" /> Seletiva
            </TabsTrigger>
            <TabsTrigger value="especial" className="gap-2 text-xs sm:text-sm">
              <Truck className="h-4 w-4" /> Especial
            </TabsTrigger>
          </TabsList>

          {/* ═══ COLETA DOMICILIAR ═══ */}
          <TabsContent value="domiciliar" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Calendário por bairro */}
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Clock className="h-5 w-5 text-primary" /> Calendário por Bairro
                  </CardTitle>
                  <CardDescription>Dias e status das rotas de coleta domiciliar comum.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {calendarioBairros.map((b) => (
                    <div key={b.bairro} className="flex items-center justify-between rounded-lg border bg-card p-3">
                      <div>
                        <p className="font-semibold text-sm text-foreground">{b.bairro}</p>
                        <p className="text-xs text-muted-foreground">Coleta: {b.domiciliar}</p>
                      </div>
                      <Badge variant="outline" className={statusColor[b.status]}>
                        {b.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Solicitar coleta extra */}
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Trash2 className="h-5 w-5 text-primary" /> Solicitar Coleta Extra
                  </CardTitle>
                  <CardDescription>Para quando a coleta regular não é suficiente.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Endereço completo</Label>
                    <Input placeholder="Rua, número, bairro" />
                  </div>
                  <div className="space-y-2">
                    <Label>Bairro</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Selecione o bairro" /></SelectTrigger>
                      <SelectContent>
                        {calendarioBairros.map((b) => (
                          <SelectItem key={b.bairro} value={b.bairro}>{b.bairro}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Motivo</Label>
                    <RadioGroup defaultValue="excesso">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="excesso" id="excesso" />
                        <Label htmlFor="excesso" className="font-normal">Excesso de lixo</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="nao-coletado" id="nao-coletado" />
                        <Label htmlFor="nao-coletado" className="font-normal">Não foi coletado no dia</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="outro" id="outro-dom" />
                        <Label htmlFor="outro-dom" className="font-normal">Outro</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className="space-y-2">
                    <Label>Observações</Label>
                    <Textarea placeholder="Descreva a situação..." rows={3} />
                  </div>
                  <Button className="w-full" onClick={() => handleSubmit("domiciliar")}>
                    <CalendarCheck className="h-4 w-4 mr-2" /> Solicitar Coleta
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ═══ COLETA SELETIVA ═══ */}
          <TabsContent value="seletiva" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Info seletiva */}
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Recycle className="h-5 w-5 text-primary" /> Coleta Seletiva
                  </CardTitle>
                  <CardDescription>Recicláveis separados por tipo — cada bairro tem seu dia.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { cor: "bg-blue-500", tipo: "Papel / Papelão" },
                      { cor: "bg-red-500", tipo: "Plástico" },
                      { cor: "bg-yellow-500", tipo: "Metal" },
                      { cor: "bg-green-500", tipo: "Vidro" },
                    ].map((r) => (
                      <div key={r.tipo} className="flex items-center gap-2 rounded-lg border p-3">
                        <div className={`h-4 w-4 rounded-full ${r.cor}`} />
                        <span className="text-sm font-medium text-foreground">{r.tipo}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border bg-secondary/50 p-4">
                    <h4 className="font-semibold text-sm mb-2 text-foreground">Dias da Coleta Seletiva</h4>
                    {calendarioBairros.map((b) => (
                      <div key={b.bairro} className="flex justify-between py-1.5 border-b last:border-0">
                        <span className="text-sm text-foreground">{b.bairro}</span>
                        <span className="text-sm font-medium text-primary">{b.seletiva}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border bg-primary/5 p-4 flex gap-3">
                    <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      Separe os recicláveis limpos e secos. Coloque na calçada até às 7h no dia da coleta do seu bairro.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Agendar retirada de recicláveis */}
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MapPin className="h-5 w-5 text-primary" /> Agendar Retirada
                  </CardTitle>
                  <CardDescription>Tem um volume grande de recicláveis? Agende uma retirada especial.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Endereço</Label>
                    <Input placeholder="Rua, número, bairro" />
                  </div>
                  <div className="space-y-2">
                    <Label>Tipos de material</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Papel/Papelão", "Plástico", "Metal", "Vidro", "Eletrônicos", "Óleo de cozinha"].map((t) => (
                        <div key={t} className="flex items-center gap-2">
                          <Checkbox id={`sel-${t}`} />
                          <Label htmlFor={`sel-${t}`} className="text-sm font-normal">{t}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Volume estimado</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pequeno">Pequeno (até 50 kg)</SelectItem>
                        <SelectItem value="medio">Médio (50–200 kg)</SelectItem>
                        <SelectItem value="grande">Grande (acima de 200 kg)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Observações</Label>
                    <Textarea placeholder="Descreva o material..." rows={3} />
                  </div>
                  <Button className="w-full" onClick={() => handleSubmit("seletiva")}>
                    <Recycle className="h-4 w-4 mr-2" /> Agendar Retirada
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ═══ COLETA ESPECIAL ═══ */}
          <TabsContent value="especial" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Tipos */}
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Truck className="h-5 w-5 text-primary" /> Tipos de Coleta Especial
                  </CardTitle>
                  <CardDescription>Selecione o que precisa descartar. Entulho, móveis, eletrodomésticos ou poda.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {tiposEspeciais.map((t) => {
                    const Icon = t.icon;
                    const selected = selectedEspecial.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        onClick={() => toggleEspecial(t.id)}
                        className={`w-full flex items-center gap-3 rounded-lg border p-4 text-left transition-colors ${
                          selected
                            ? "border-primary bg-primary/10"
                            : "border-border hover:bg-muted"
                        }`}
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          selected ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-medium text-sm text-foreground">{t.label}</span>
                        {selected && <CheckCircle2 className="h-5 w-5 text-primary ml-auto" />}
                      </button>
                    );
                  })}

                  <div className="rounded-lg bg-secondary/50 p-4 mt-4">
                    <h4 className="text-sm font-semibold mb-2 text-foreground">Regras Importantes</h4>
                    <ul className="text-xs text-muted-foreground space-y-1.5">
                      <li>• Entulho: máximo 2m³ por solicitação</li>
                      <li>• Móveis: máximo 5 unidades por agendamento</li>
                      <li>• Eletrodomésticos: devem estar desconectados</li>
                      <li>• Poda: galhos devem estar amarrados em feixes</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Formulário especial */}
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <CalendarCheck className="h-5 w-5 text-primary" /> Agendar Coleta Especial
                  </CardTitle>
                  <CardDescription>Preencha os dados para solicitar a retirada.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Nome completo</Label>
                    <Input placeholder="Seu nome" />
                  </div>
                  <div className="space-y-2">
                    <Label>Telefone</Label>
                    <Input placeholder="(82) 99999-0000" />
                  </div>
                  <div className="space-y-2">
                    <Label>Endereço completo</Label>
                    <Input placeholder="Rua, número, bairro" />
                  </div>
                  <div className="space-y-2">
                    <Label>Itens selecionados</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedEspecial.length === 0 ? (
                        <p className="text-sm text-muted-foreground">Selecione ao lado →</p>
                      ) : (
                        selectedEspecial.map((id) => {
                          const t = tiposEspeciais.find((x) => x.id === id);
                          return (
                            <Badge key={id} variant="secondary" className="bg-primary/10 text-primary">
                              {t?.label}
                            </Badge>
                          );
                        })
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Volume / Quantidade</Label>
                    <Input placeholder="Ex: 1m³ de entulho, 2 sofás..." />
                  </div>
                  <div className="space-y-2">
                    <Label>Observações</Label>
                    <Textarea placeholder="Detalhes adicionais..." rows={3} />
                  </div>
                  <Button
                    className="w-full"
                    disabled={selectedEspecial.length === 0}
                    onClick={() => handleSubmit("especial")}
                  >
                    <Truck className="h-4 w-4 mr-2" /> Solicitar Coleta Especial
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Agendamentos recentes */}
        <Card className="eco-card mt-10">
          <CardHeader>
            <CardTitle className="text-lg">Meus Agendamentos</CardTitle>
            <CardDescription>Acompanhe o status das suas solicitações.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {agendamentosRecentes.map((a) => (
                <div key={a.protocolo} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border p-4 gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{a.protocolo}</p>
                    <p className="text-xs text-muted-foreground">{a.tipo} — {a.bairro}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{a.data}</span>
                    <Badge variant="outline" className={statusColor[a.status] || "bg-muted text-muted-foreground"}>
                      {a.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default ScheduleCollection;
