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
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { useBookedDates } from "@/hooks/useBookedDates";
import AuthGate from "@/components/AuthGate";
import EntulhoCalculator from "@/components/EntulhoCalculator";
import { CalendarIcon } from "lucide-react";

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
  const { user } = useAuth();
  const { profile } = useProfile();
  const [solicitado, setSolicitado] = useState(false);
  const [cadastroConstrutora, setCadastroConstrutora] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [entulhoDate, setEntulhoDate] = useState<Date>();
  const [endereco, setEndereco] = useState("");
  const [volume, setVolume] = useState("");
  const [tipoMaterial, setTipoMaterial] = useState("");
  const [telefone, setTelefone] = useState("");
  const [obs, setObs] = useState("");
  const [toneladas, setToneladas] = useState("");
  const [valorTonelada, setValorTonelada] = useState("");

  const bookedEntulho = useBookedDates("entulho");

  // Auto-fill from profile
  useState(() => {
    if (profile?.telefone) setTelefone(profile.telefone);
  });

  const handleSolicitar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !entulhoDate) return;
    setSubmitting(true);

    const toneladasNum = parseFloat(toneladas) || 0;
    const valorToneladaNum = parseFloat(valorTonelada) || 0;
    const numViagens = Math.ceil(toneladasNum / 5);
    const taxaTotal = toneladasNum * valorToneladaNum;

    // Save to agendamentos
    const { error } = await supabase.from("agendamentos").insert({
      user_id: user.id,
      tipo: "entulho",
      data_agendada: format(entulhoDate, "yyyy-MM-dd"),
      endereco,
      telefone: telefone || profile?.telefone || null,
      nome_solicitante: profile?.nome || null,
      cpf_solicitante: profile?.cpf || null,
      empresa: profile?.empresa || null,
      observacoes: obs,
      detalhes: { volume, tipoMaterial, toneladas: toneladasNum, valorTonelada: valorToneladaNum, numViagens, taxaTotal },
    } as any);

    // Also save to calculos_entulho
    if (!error) {
      await supabase.from("calculos_entulho").insert({
        endereco,
        toneladas: toneladasNum,
        numero_viagens: numViagens,
        taxa_total: taxaTotal,
        solicitante_nome: profile?.nome || null,
        solicitante_telefone: telefone || profile?.telefone || null,
      });
    }

    setSubmitting(false);
    if (error) {
      if (error.code === "23505") {
        toast.error("Esta data já está reservada para coleta de entulho.");
      } else {
        toast.error(error.message);
      }
    } else {
      setSolicitado(true);
      toast.success("Solicitação de coleta de entulho enviada!");
    }
  };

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
        <TabsList className="grid w-full grid-cols-4 h-12">
          <TabsTrigger value="cidadao" className="text-xs sm:text-sm">📲 Solicitar Coleta</TabsTrigger>
          <TabsTrigger value="calculadora" className="text-xs sm:text-sm">🧮 Calculadora</TabsTrigger>
          <TabsTrigger value="construtora" className="text-xs sm:text-sm">🏗️ Construtoras</TabsTrigger>
          <TabsTrigger value="indicadores" className="text-xs sm:text-sm">📊 Indicadores</TabsTrigger>
        </TabsList>

        {/* Solicitar Coleta */}
        <TabsContent value="cidadao">
          <AuthGate message="Faça login para solicitar coleta de entulho.">
            {solicitado ? (
              <Card className="eco-card text-center">
                <CardContent className="py-12 space-y-4">
                  <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                  <h2 className="font-display text-2xl font-bold">Coleta Solicitada!</h2>
                  <p className="text-muted-foreground">Equipe entrará em contato para confirmação.</p>
                  <Button variant="outline" className="mt-4" onClick={() => setSolicitado(false)}>Nova solicitação</Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="eco-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" /> Solicitar Coleta de Entulho</CardTitle>
                  <CardDescription>Informe o volume, tipo e agende a retirada.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={handleSolicitar}>
                    <div className="space-y-2">
                      <Label>Data do agendamento</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !entulhoDate && "text-muted-foreground")}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {entulhoDate ? format(entulhoDate, "PPP", { locale: ptBR }) : "Selecione a data"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar mode="single" selected={entulhoDate} onSelect={setEntulhoDate} disabled={(d) => d < new Date() || bookedEntulho.some(b => b.toDateString() === d.toDateString())} className={cn("p-3 pointer-events-auto")} />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Endereço</Label>
                        <Input placeholder="Rua, número, bairro" required value={endereco} onChange={(e) => setEndereco(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label>Volume Estimado</Label>
                        <Select value={volume} onValueChange={setVolume}>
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
                        <Select value={tipoMaterial} onValueChange={setTipoMaterial}>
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
                        <Input placeholder="(82) 99999-0000" required value={telefone} onChange={(e) => setTelefone(e.target.value)} />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Toneladas estimadas</Label>
                        <Input type="number" step="0.1" min="0.1" placeholder="Ex: 2.5" value={toneladas} onChange={(e) => setToneladas(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label>Valor por tonelada (R$)</Label>
                        <Input type="number" step="1" min="1" placeholder="Ex: 150" value={valorTonelada} onChange={(e) => setValorTonelada(e.target.value)} />
                      </div>
                    </div>
                    {toneladas && valorTonelada && (
                      <div className="rounded-lg bg-primary/5 p-4 grid grid-cols-3 gap-3 text-center text-sm">
                        <div><p className="font-bold text-primary">{Math.ceil(parseFloat(toneladas) / 5)}</p><p className="text-xs text-muted-foreground">Viagens est.</p></div>
                        <div><p className="font-bold text-primary">R$ {parseFloat(valorTonelada).toFixed(0)}</p><p className="text-xs text-muted-foreground">por tonelada</p></div>
                        <div><p className="font-bold text-primary">R$ {(parseFloat(toneladas) * parseFloat(valorTonelada)).toFixed(2)}</p><p className="text-xs text-muted-foreground">Total est.</p></div>
                      </div>
                    )}
                    <div className="space-y-2">
                      <Label>Observações</Label>
                      <Textarea placeholder="Informações adicionais..." value={obs} onChange={(e) => setObs(e.target.value)} />
                    </div>
                    <Button type="submit" className="w-full gap-2 py-6 text-base" disabled={submitting || !entulhoDate}>
                      <CalendarCheck className="h-5 w-5" /> {submitting ? "Enviando..." : "Solicitar Coleta"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </AuthGate>
        </TabsContent>

        {/* Calculadora */}
        <TabsContent value="calculadora">
          <EntulhoCalculator />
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
                      <Select><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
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
                  <Button type="submit" className="w-full gap-2 py-6 text-base"><FileCheck className="h-5 w-5" /> Cadastrar Construtora</Button>
                </form>
              </CardContent>
            </Card>
          )}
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
                  <Badge variant="outline" className={p.status === "Crítico" ? "bg-destructive/15 text-destructive border-destructive/30" : p.status === "Moderado" ? "bg-accent/20 text-accent-foreground border-accent/30" : "bg-primary/10 text-primary border-primary/30"}>{p.status}</Badge>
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
            <CardHeader><CardTitle className="flex items-center gap-2"><Recycle className="h-5 w-5 text-primary" /> Central de Reciclagem de Entulho</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Entulho transformado em materiais reaproveitáveis para obras públicas.</p>
              <div className="grid grid-cols-3 gap-3">
                {["Base para pavimentação", "Brita reciclada", "Obras públicas"].map((d) => (
                  <div key={d} className="rounded-lg bg-secondary p-4 text-center"><p className="text-sm font-medium">{d}</p></div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
