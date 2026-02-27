import { useState } from "react";
import {
  Pill, Building2, Award, FileCheck, CalendarCheck, ArrowRight, CheckCircle2,
  MapPin, Clock, Star, Shield, Biohazard, FlaskConical, Syringe, FileText,
  Users, TrendingUp, AlertTriangle, Truck, ClipboardList
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CapacityIndicator } from "@/components/ui/capacity-indicator";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

/* ── Farmácias Ponto Verde ── */
const farmaciasPontoVerde = [
  { name: "Farmácia São Lucas", address: "Av. Fernandes Lima, 1200 — Farol", horario: "08h–20h", capacity: "low" as const, devolutions: 342, ranking: 1, cnpj: "12.345.678/0001-01" },
  { name: "Drogaria Saúde Total", address: "Rua do Sol, 890 — Centro", horario: "07h–22h", capacity: "medium" as const, devolutions: 287, ranking: 2, cnpj: "23.456.789/0001-02" },
  { name: "Farmácia Popular Jatiúca", address: "Av. Álvaro Otacílio, 450 — Jatiúca", horario: "08h–21h", capacity: "low" as const, devolutions: 198, ranking: 3, cnpj: "34.567.890/0001-03" },
  { name: "Drogaria Benedito Bentes", address: "Av. Rotation, 1100 — Benedito Bentes", horario: "06h–18h", capacity: "high" as const, devolutions: 156, ranking: 4, cnpj: "45.678.901/0001-04" },
  { name: "Farmácia Ponta Verde", address: "Rua Jangadeiros, 320 — Ponta Verde", horario: "09h–20h", capacity: "low" as const, devolutions: 134, ranking: 5, cnpj: "56.789.012/0001-05" },
];

/* ── UPAs ── */
const upas = [
  { name: "UPA do Trapiche", bairro: "Trapiche da Barra", responsavel: "Dr. Ana Costa", ultimaColeta: "25/02/2026", proximaColeta: "04/03/2026", volumeMensal: "320kg" },
  { name: "UPA Benedito Bentes", bairro: "Benedito Bentes", responsavel: "Enf. Carlos Lima", ultimaColeta: "24/02/2026", proximaColeta: "03/03/2026", volumeMensal: "480kg" },
  { name: "UPA Poço", bairro: "Poço", responsavel: "Dr. Maria Silva", ultimaColeta: "26/02/2026", proximaColeta: "05/03/2026", volumeMensal: "275kg" },
];

const registrosUPA = [
  { id: "UPA-2026-0891", upa: "UPA do Trapiche", grupo: "Grupo A – Infectante", origem: "Sala de Medicação", volume: "15kg", data: "25/02/2026", responsavel: "Enf. Juliana", coletora: "Sterlix Ambiental", destino: "Incineração — CTR Maceió" },
  { id: "UPA-2026-0892", upa: "UPA Benedito Bentes", grupo: "Grupo E – Perfurocortante", origem: "Enfermaria", volume: "8kg", data: "24/02/2026", responsavel: "Enf. Roberto", coletora: "Sterlix Ambiental", destino: "Autoclave — CTR Maceió" },
  { id: "UPA-2026-0893", upa: "UPA Poço", grupo: "Grupo B – Químico", origem: "Farmácia Interna", volume: "5kg", data: "26/02/2026", responsavel: "Farm. Lúcia", coletora: "EcoMed Nordeste", destino: "Tratamento Químico" },
  { id: "UPA-2026-0894", upa: "UPA do Trapiche", grupo: "Medicamentos Controlados", origem: "Farmácia Interna", volume: "3kg", data: "25/02/2026", responsavel: "Farm. Paulo", coletora: "EcoMed Nordeste", destino: "Incineração Especial" },
];

const grupoColors: Record<string, string> = {
  "Grupo A – Infectante": "bg-destructive/15 text-destructive",
  "Grupo B – Químico": "bg-accent/20 text-accent-foreground",
  "Grupo E – Perfurocortante": "bg-capacity-high/20 text-foreground",
  "Medicamentos Controlados": "bg-primary/15 text-primary",
  "Medicamentos Vencidos": "bg-muted text-muted-foreground",
};

export default function Pharmacies() {
  const [cadastroFarmacia, setCadastroFarmacia] = useState(false);
  const [novoRegistroUPA, setNovoRegistroUPA] = useState(false);

  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Pill className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">Gestão de Resíduos de Saúde</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Sistema integrado de controle sanitário, rastreabilidade e descarte correto de medicamentos e resíduos hospitalares.
        </p>
      </div>

      <Tabs defaultValue="ponto-verde" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 h-12">
          <TabsTrigger value="ponto-verde" className="text-base">💊 Farmácias Ponto Verde</TabsTrigger>
          <TabsTrigger value="upa" className="text-base">🏥 UPA — Saúde Pública</TabsTrigger>
        </TabsList>

        {/* ════════ ABA 1: FARMÁCIAS PONTO VERDE ════════ */}
        <TabsContent value="ponto-verde" className="space-y-6">
          {/* Sub-tabs */}
          <Tabs defaultValue="mapa">
            <TabsList className="grid w-full grid-cols-3 h-10">
              <TabsTrigger value="mapa">📍 Mapa</TabsTrigger>
              <TabsTrigger value="ranking-farm">🏆 Ranking</TabsTrigger>
              <TabsTrigger value="cadastro-farm">🏢 Cadastro</TabsTrigger>
            </TabsList>

            {/* Mapa das Farmácias */}
            <TabsContent value="mapa" className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                Farmácias certificadas que recebem medicamentos vencidos da população com coletor inteligente identificado.
              </p>
              {farmaciasPontoVerde.map((f) => (
                <Card key={f.cnpj} className="eco-card">
                  <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-5">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-bold">{f.name}</h3>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs">
                          <Shield className="h-3 w-3 mr-1" /> Certificada
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" /> {f.address}
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {f.horario}</span>
                        <span className="flex items-center gap-1"><Pill className="h-3.5 w-3.5" /> {f.devolutions} devoluções</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <CapacityIndicator level={f.capacity} showBar />
                      <span className="text-xs text-muted-foreground">Capacidade do coletor</span>
                      <Button variant="outline" size="sm" className="gap-1">
                        Navegar <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Ranking das Farmácias */}
            <TabsContent value="ranking-farm" className="space-y-4 mt-4">
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" /> Ranking Farmácias Ponto Verde</CardTitle>
                  <CardDescription>Farmácias que mais receberam devoluções de medicamentos da população.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {farmaciasPontoVerde.map((f, i) => (
                    <div key={f.cnpj} className="flex items-center gap-4 rounded-lg border border-border p-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-lg ${i === 0 ? "bg-yellow-400/20 text-yellow-600" : i === 1 ? "bg-muted text-muted-foreground" : i === 2 ? "bg-orange-400/20 text-orange-600" : "bg-secondary text-secondary-foreground"}`}>
                        {f.ranking}º
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{f.name}</h4>
                        <p className="text-xs text-muted-foreground">{f.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-lg text-primary">{f.devolutions}</p>
                        <p className="text-xs text-muted-foreground">devoluções</p>
                      </div>
                      {i < 3 && (
                        <div className="text-2xl">{i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}</div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card className="eco-card">
                <CardContent className="py-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Meta mensal da cidade: 2.000 devoluções</span>
                    <span className="text-sm font-bold text-primary">1.117 / 2.000</span>
                  </div>
                  <Progress value={55.8} className="h-3" />
                  <p className="text-xs text-muted-foreground mt-2">55,8% da meta atingida — continue descartando corretamente!</p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Cadastro de Nova Farmácia */}
            <TabsContent value="cadastro-farm" className="mt-4">
              {cadastroFarmacia ? (
                <Card className="eco-card text-center">
                  <CardContent className="py-12 space-y-4">
                    <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                    <h2 className="font-display text-2xl font-bold">Farmácia Cadastrada!</h2>
                    <p className="text-muted-foreground">Sua farmácia agora é uma Ponto Verde oficial.</p>
                    <div className="flex flex-wrap justify-center gap-4 mt-6">
                      <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2">
                        <FileCheck className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium">Certificado Digital</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2">
                        <Award className="h-5 w-5 text-accent" />
                        <span className="text-sm font-medium">Selo Farmácia Ponto Verde</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2">
                        <Shield className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium">Coletor Inteligente</span>
                      </div>
                    </div>
                    <Button variant="outline" className="mt-4" onClick={() => setCadastroFarmacia(false)}>Novo cadastro</Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5 text-primary" /> Cadastro Farmácia Ponto Verde</CardTitle>
                    <CardDescription>Torne sua farmácia uma parceira ambiental da cidade. Receba coletor inteligente e certificação.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setCadastroFarmacia(true); toast.success("Farmácia cadastrada como Ponto Verde!"); }}>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Nome da Farmácia</Label>
                          <Input placeholder="Farmácia Saúde Total" required />
                        </div>
                        <div className="space-y-2">
                          <Label>CNPJ</Label>
                          <Input placeholder="00.000.000/0001-00" required />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Endereço completo</Label>
                          <Input placeholder="Av. Fernandes Lima, 1200 — Farol" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Horário de recebimento</Label>
                          <Input placeholder="08h às 20h" required />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Responsável técnico</Label>
                          <Input placeholder="Nome do farmacêutico" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Telefone</Label>
                          <Input placeholder="(82) 99999-0000" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Tipos de medicamentos aceitos</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {["Comprimidos vencidos", "Líquidos / xaropes", "Pomadas e cremes", "Antibióticos"].map((t) => (
                            <label key={t} className="flex items-center gap-2 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted transition-colors">
                              <input type="checkbox" className="rounded border-primary text-primary" />
                              <span className="text-sm">{t}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <Button type="submit" className="w-full gap-2 py-6 text-base">
                        <CalendarCheck className="h-5 w-5" /> Cadastrar Farmácia Ponto Verde
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* ════════ ABA 2: UPA — SAÚDE PÚBLICA ════════ */}
        <TabsContent value="upa" className="space-y-6">
          <Tabs defaultValue="unidades">
            <TabsList className="grid w-full grid-cols-3 h-10">
              <TabsTrigger value="unidades">🏥 Unidades</TabsTrigger>
              <TabsTrigger value="rastreio">📋 Rastreabilidade</TabsTrigger>
              <TabsTrigger value="novo-registro">➕ Novo Registro</TabsTrigger>
            </TabsList>

            {/* Unidades UPA */}
            <TabsContent value="unidades" className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                Descarte de medicamentos e resíduos das Unidades de Pronto Atendimento com rastreabilidade total.
              </p>
              {upas.map((u) => (
                <Card key={u.name} className="eco-card">
                  <CardContent className="py-5">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="font-display font-bold flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-accent" /> {u.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{u.bairro} — Resp: {u.responsavel}</p>
                      </div>
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                        {u.volumeMensal}/mês
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                      <div className="rounded-lg bg-secondary p-3 text-center">
                        <Biohazard className="h-5 w-5 mx-auto text-destructive mb-1" />
                        <span className="text-xs text-muted-foreground">Infectante</span>
                      </div>
                      <div className="rounded-lg bg-secondary p-3 text-center">
                        <FlaskConical className="h-5 w-5 mx-auto text-accent mb-1" />
                        <span className="text-xs text-muted-foreground">Químico</span>
                      </div>
                      <div className="rounded-lg bg-secondary p-3 text-center">
                        <Syringe className="h-5 w-5 mx-auto text-primary mb-1" />
                        <span className="text-xs text-muted-foreground">Perfurocortante</span>
                      </div>
                      <div className="rounded-lg bg-secondary p-3 text-center">
                        <Pill className="h-5 w-5 mx-auto text-muted-foreground mb-1" />
                        <span className="text-xs text-muted-foreground">Medicamentos</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 mt-4 text-xs text-muted-foreground">
                      <span>Última coleta: <strong className="text-foreground">{u.ultimaColeta}</strong></span>
                      <span>Próxima: <strong className="text-primary">{u.proximaColeta}</strong></span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Rastreabilidade */}
            <TabsContent value="rastreio" className="space-y-4 mt-4">
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><ClipboardList className="h-5 w-5 text-primary" /> Registros de Resíduos Hospitalares</CardTitle>
                  <CardDescription>Rastreabilidade completa: origem → coleta → destino final.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {registrosUPA.map((r) => (
                    <div key={r.id} className="rounded-lg border border-border p-4 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-primary" />
                          <span className="font-mono text-sm font-bold">{r.id}</span>
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${grupoColors[r.grupo] || "bg-muted text-muted-foreground"}`}>
                            {r.grupo}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">{r.data}</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                        <div>
                          <span className="text-xs text-muted-foreground">UPA</span>
                          <p className="font-medium">{r.upa}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Origem</span>
                          <p className="font-medium">{r.origem}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Volume</span>
                          <p className="font-medium">{r.volume}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Responsável</span>
                          <p className="font-medium">{r.responsavel}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Coletora</span>
                          <p className="font-medium flex items-center gap-1"><Truck className="h-3.5 w-3.5" /> {r.coletora}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Destino Final</span>
                          <p className="font-medium text-primary">{r.destino}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Novo Registro */}
            <TabsContent value="novo-registro" className="mt-4">
              {novoRegistroUPA ? (
                <Card className="eco-card text-center">
                  <CardContent className="py-12 space-y-4">
                    <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                    <h2 className="font-display text-2xl font-bold">Registro Criado!</h2>
                    <p className="text-muted-foreground">O resíduo foi registrado com rastreabilidade completa.</p>
                    <div className="flex items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">Segurança jurídica e sanitária garantida</span>
                    </div>
                    <Button variant="outline" className="mt-4" onClick={() => setNovoRegistroUPA(false)}>Novo registro</Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Biohazard className="h-5 w-5 text-destructive" /> Registrar Resíduo Hospitalar</CardTitle>
                    <CardDescription>Classificação ANVISA com rastreabilidade total de origem ao destino final.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setNovoRegistroUPA(true); toast.success("Registro criado com sucesso!"); }}>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Unidade (UPA)</Label>
                          <Select>
                            <SelectTrigger><SelectValue placeholder="Selecione a UPA" /></SelectTrigger>
                            <SelectContent>
                              {upas.map((u) => (
                                <SelectItem key={u.name} value={u.name}>{u.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Classificação do Resíduo</Label>
                          <Select>
                            <SelectTrigger><SelectValue placeholder="Grupo ANVISA" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="grupo-a">Grupo A – Infectante</SelectItem>
                              <SelectItem value="grupo-b">Grupo B – Químico</SelectItem>
                              <SelectItem value="grupo-e">Grupo E – Perfurocortante</SelectItem>
                              <SelectItem value="med-vencido">Medicamentos Vencidos</SelectItem>
                              <SelectItem value="med-controlado">Medicamentos Controlados</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Setor de Origem</Label>
                          <Select>
                            <SelectTrigger><SelectValue placeholder="Origem" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="medicacao">Sala de Medicação</SelectItem>
                              <SelectItem value="enfermaria">Enfermaria</SelectItem>
                              <SelectItem value="farmacia">Farmácia Interna</SelectItem>
                              <SelectItem value="urgencia">Sala de Urgência</SelectItem>
                              <SelectItem value="laboratorio">Laboratório</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Volume (kg)</Label>
                          <Input type="number" placeholder="ex: 15" required />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Responsável</Label>
                          <Input placeholder="Nome do profissional" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Empresa Coletora</Label>
                          <Select>
                            <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="sterlix">Sterlix Ambiental</SelectItem>
                              <SelectItem value="ecomed">EcoMed Nordeste</SelectItem>
                              <SelectItem value="limpamedic">LimpaMedic AL</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Destino Final</Label>
                        <Select>
                          <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="incineracao">Incineração — CTR Maceió</SelectItem>
                            <SelectItem value="autoclave">Autoclave — CTR Maceió</SelectItem>
                            <SelectItem value="quimico">Tratamento Químico</SelectItem>
                            <SelectItem value="especial">Incineração Especial</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Observações</Label>
                        <Input placeholder="Informações adicionais sobre o resíduo" />
                      </div>
                      <Button type="submit" className="w-full gap-2 py-6 text-base">
                        <FileCheck className="h-5 w-5" /> Registrar com Rastreabilidade
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  );
}
