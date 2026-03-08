import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { useBookedDates } from "@/hooks/useBookedDates";
import AuthGate from "@/components/AuthGate";
import {
  Trash2, Recycle, Truck, CalendarCheck, MapPin, Clock,
  Home, Package, Sofa, Zap, TreePine, CheckCircle2, Info, CalendarIcon
} from "lucide-react";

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
  "Agendado": "bg-eco-sky/20 text-eco-sky",
  "Concluído": "bg-primary/15 text-primary",
  "Cancelado": "bg-destructive/15 text-destructive",
};

const tiposEspeciais = [
  { id: "entulho", label: "Entulho / Restos de obra", icon: Package },
  { id: "moveis", label: "Móveis usados", icon: Sofa },
  { id: "eletro", label: "Eletrodomésticos", icon: Zap },
  { id: "poda", label: "Resíduos de poda", icon: TreePine },
];

function DatePicker({ date, onSelect, bookedDates, label }: { date?: Date; onSelect: (d: Date | undefined) => void; bookedDates: Date[]; label: string }) {
  const isBooked = (d: Date) => bookedDates.some(b => b.toDateString() === d.toDateString());
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP", { locale: ptBR }) : "Selecione a data"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={onSelect}
            disabled={(d) => d < new Date() || isBooked(d)}
            className={cn("p-3 pointer-events-auto")}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

const ScheduleCollection = () => {
  const { user } = useAuth();
  const { profile } = useProfile();
  const [selectedEspecial, setSelectedEspecial] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [myAgendamentos, setMyAgendamentos] = useState<any[]>([]);

  // Form states
  const [domEndereco, setDomEndereco] = useState("");
  const [domBairro, setDomBairro] = useState("");
  const [domMotivo, setDomMotivo] = useState("excesso");
  const [domObs, setDomObs] = useState("");
  const [domDate, setDomDate] = useState<Date>();

  const [selEndereco, setSelEndereco] = useState("");
  const [selMateriais, setSelMateriais] = useState<string[]>([]);
  const [selVolume, setSelVolume] = useState("");
  const [selObs, setSelObs] = useState("");
  const [selDate, setSelDate] = useState<Date>();

  const [espNome, setEspNome] = useState("");
  const [espTelefone, setEspTelefone] = useState("");
  const [espEndereco, setEspEndereco] = useState("");
  const [espVolume, setEspVolume] = useState("");
  const [espObs, setEspObs] = useState("");
  const [espDate, setEspDate] = useState<Date>();

  const bookedDom = useBookedDates("domiciliar");
  const bookedSel = useBookedDates("seletiva");
  const bookedEsp = useBookedDates("especial");

  // Auto-fill from profile
  useEffect(() => {
    if (profile) {
      setEspNome(profile.nome || "");
      setEspTelefone(profile.telefone || "");
    }
  }, [profile]);

  // Load user's agendamentos
  useEffect(() => {
    if (!user) return;
    supabase
      .from("agendamentos")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => { if (data) setMyAgendamentos(data); });
  }, [user]);

  const toggleEspecial = (id: string) => {
    setSelectedEspecial((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const toggleMaterial = (m: string) => {
    setSelMateriais((prev) => prev.includes(m) ? prev.filter((i) => i !== m) : [...prev, m]);
  };

  const submitAgendamento = async (tipo: string, data_agendada: Date | undefined, endereco: string, detalhes: any) => {
    if (!data_agendada || !endereco || !user) return;

    setSubmitting(true);
    const { error } = await supabase.from("agendamentos").insert({
      user_id: user.id,
      tipo,
      data_agendada: format(data_agendada, "yyyy-MM-dd"),
      endereco,
      bairro: detalhes.bairro || null,
      telefone: profile?.telefone || detalhes.telefone || null,
      nome_solicitante: profile?.nome || detalhes.nome || null,
      cpf_solicitante: profile?.cpf || null,
      empresa: profile?.empresa || null,
      observacoes: detalhes.observacoes || null,
      detalhes: detalhes,
    } as any);
    setSubmitting(false);

    if (error) {
      if (error.code === "23505") {
        toast({ title: "Data indisponível", description: "Esta data já está reservada para este tipo de coleta.", variant: "destructive" });
      } else {
        toast({ title: "Erro ao agendar", description: error.message, variant: "destructive" });
      }
    } else {
      toast({ title: "Agendamento realizado!", description: `Coleta ${tipo} agendada para ${format(data_agendada, "dd/MM/yyyy")}.` });
      // Refresh
      const { data } = await supabase.from("agendamentos").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      if (data) setMyAgendamentos(data);
    }
  };

  return (
    <div className="flex flex-col">
      <section className="eco-gradient py-12">
        <div className="container text-center">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary-foreground/20 mb-4">
            <CalendarCheck className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-primary-foreground">Agendar Coleta</h1>
          <p className="mt-2 text-primary-foreground/80 max-w-lg mx-auto">Solicite coleta domiciliar, seletiva ou especial com acompanhamento em tempo real.</p>
        </div>
      </section>

      <section className="container py-10">
        <AuthGate message="Faça login para agendar uma coleta.">
          <Tabs defaultValue="domiciliar" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 h-12">
              <TabsTrigger value="domiciliar" className="gap-2 text-xs sm:text-sm"><Home className="h-4 w-4" /> Domiciliar</TabsTrigger>
              <TabsTrigger value="seletiva" className="gap-2 text-xs sm:text-sm"><Recycle className="h-4 w-4" /> Seletiva</TabsTrigger>
              <TabsTrigger value="especial" className="gap-2 text-xs sm:text-sm"><Truck className="h-4 w-4" /> Especial</TabsTrigger>
            </TabsList>

            {/* DOMICILIAR */}
            <TabsContent value="domiciliar" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Clock className="h-5 w-5 text-primary" /> Calendário por Bairro</CardTitle>
                    <CardDescription>Dias e status das rotas de coleta domiciliar comum.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {calendarioBairros.map((b) => (
                      <div key={b.bairro} className="flex items-center justify-between rounded-lg border bg-card p-3">
                        <div>
                          <p className="font-semibold text-sm text-foreground">{b.bairro}</p>
                          <p className="text-xs text-muted-foreground">Coleta: {b.domiciliar}</p>
                        </div>
                        <Badge variant="outline" className={statusColor[b.status]}>{b.status}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Trash2 className="h-5 w-5 text-primary" /> Solicitar Coleta Extra</CardTitle>
                    <CardDescription>Para quando a coleta regular não é suficiente.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <DatePicker date={domDate} onSelect={setDomDate} bookedDates={bookedDom} label="Data do agendamento" />
                    <div className="space-y-2">
                      <Label>Endereço completo</Label>
                      <Input placeholder="Rua, número, bairro" value={domEndereco} onChange={(e) => setDomEndereco(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Bairro</Label>
                      <Select value={domBairro} onValueChange={setDomBairro}>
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
                      <RadioGroup value={domMotivo} onValueChange={setDomMotivo}>
                        <div className="flex items-center gap-2"><RadioGroupItem value="excesso" id="excesso" /><Label htmlFor="excesso" className="font-normal">Excesso de lixo</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="nao-coletado" id="nao-coletado" /><Label htmlFor="nao-coletado" className="font-normal">Não foi coletado no dia</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="outro" id="outro-dom" /><Label htmlFor="outro-dom" className="font-normal">Outro</Label></div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-2">
                      <Label>Observações</Label>
                      <Textarea placeholder="Descreva a situação..." rows={3} value={domObs} onChange={(e) => setDomObs(e.target.value)} />
                    </div>
                    <Button className="w-full" disabled={!domDate || !domEndereco || submitting} onClick={() => submitAgendamento("domiciliar", domDate, domEndereco, { bairro: domBairro, motivo: domMotivo, observacoes: domObs })}>
                      <CalendarCheck className="h-4 w-4 mr-2" /> {submitting ? "Enviando..." : "Solicitar Coleta"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* SELETIVA */}
            <TabsContent value="seletiva" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Recycle className="h-5 w-5 text-primary" /> Coleta Seletiva</CardTitle>
                    <CardDescription>Recicláveis separados por tipo — cada bairro tem seu dia.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {[{ cor: "bg-blue-500", tipo: "Papel / Papelão" }, { cor: "bg-red-500", tipo: "Plástico" }, { cor: "bg-yellow-500", tipo: "Metal" }, { cor: "bg-green-500", tipo: "Vidro" }].map((r) => (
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
                      <p className="text-sm text-muted-foreground">Separe os recicláveis limpos e secos. Coloque na calçada até às 7h no dia da coleta do seu bairro.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><MapPin className="h-5 w-5 text-primary" /> Agendar Retirada</CardTitle>
                    <CardDescription>Tem um volume grande de recicláveis? Agende uma retirada especial.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <DatePicker date={selDate} onSelect={setSelDate} bookedDates={bookedSel} label="Data do agendamento" />
                    <div className="space-y-2">
                      <Label>Endereço</Label>
                      <Input placeholder="Rua, número, bairro" value={selEndereco} onChange={(e) => setSelEndereco(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Tipos de material</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {["Papel/Papelão", "Plástico", "Metal", "Vidro", "Eletrônicos", "Óleo de cozinha"].map((t) => (
                          <div key={t} className="flex items-center gap-2">
                            <Checkbox id={`sel-${t}`} checked={selMateriais.includes(t)} onCheckedChange={() => toggleMaterial(t)} />
                            <Label htmlFor={`sel-${t}`} className="text-sm font-normal">{t}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Volume estimado</Label>
                      <Select value={selVolume} onValueChange={setSelVolume}>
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
                      <Textarea placeholder="Descreva o material..." rows={3} value={selObs} onChange={(e) => setSelObs(e.target.value)} />
                    </div>
                    <Button className="w-full" disabled={!selDate || !selEndereco || submitting} onClick={() => submitAgendamento("seletiva", selDate, selEndereco, { materiais: selMateriais, volume: selVolume, observacoes: selObs })}>
                      <Recycle className="h-4 w-4 mr-2" /> {submitting ? "Enviando..." : "Agendar Retirada"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* ESPECIAL */}
            <TabsContent value="especial" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><Truck className="h-5 w-5 text-primary" /> Tipos de Coleta Especial</CardTitle>
                    <CardDescription>Selecione o que precisa descartar.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {tiposEspeciais.map((t) => {
                      const Icon = t.icon;
                      const selected = selectedEspecial.includes(t.id);
                      return (
                        <button key={t.id} onClick={() => toggleEspecial(t.id)} className={`w-full flex items-center gap-3 rounded-lg border p-4 text-left transition-colors ${selected ? "border-primary bg-primary/10" : "border-border hover:bg-muted"}`}>
                          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${selected ? "bg-primary text-primary-foreground" : "bg-muted"}`}><Icon className="h-5 w-5" /></div>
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

                <Card className="eco-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg"><CalendarCheck className="h-5 w-5 text-primary" /> Agendar Coleta Especial</CardTitle>
                    <CardDescription>Preencha os dados para solicitar a retirada.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <DatePicker date={espDate} onSelect={setEspDate} bookedDates={bookedEsp} label="Data do agendamento" />
                    <div className="space-y-2">
                      <Label>Nome completo</Label>
                      <Input placeholder="Seu nome" value={espNome} onChange={(e) => setEspNome(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Telefone</Label>
                      <Input placeholder="(82) 99999-0000" value={espTelefone} onChange={(e) => setEspTelefone(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Endereço completo</Label>
                      <Input placeholder="Rua, número, bairro" value={espEndereco} onChange={(e) => setEspEndereco(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Itens selecionados</Label>
                      <div className="flex flex-wrap gap-2">
                        {selectedEspecial.length === 0 ? (
                          <p className="text-sm text-muted-foreground">Selecione ao lado →</p>
                        ) : selectedEspecial.map((id) => {
                          const t = tiposEspeciais.find((x) => x.id === id);
                          return <Badge key={id} variant="secondary" className="bg-primary/10 text-primary">{t?.label}</Badge>;
                        })}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Volume / Quantidade</Label>
                      <Input placeholder="Ex: 1m³ de entulho, 2 sofás..." value={espVolume} onChange={(e) => setEspVolume(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Observações</Label>
                      <Textarea placeholder="Detalhes adicionais..." rows={3} value={espObs} onChange={(e) => setEspObs(e.target.value)} />
                    </div>
                    <Button className="w-full" disabled={selectedEspecial.length === 0 || !espDate || !espEndereco || submitting} onClick={() => submitAgendamento("especial", espDate, espEndereco, { nome: espNome, telefone: espTelefone, itens: selectedEspecial, volume: espVolume, observacoes: espObs })}>
                      <Truck className="h-4 w-4 mr-2" /> {submitting ? "Enviando..." : "Solicitar Coleta Especial"}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Meus Agendamentos */}
          <Card className="eco-card mt-10">
            <CardHeader>
              <CardTitle className="text-lg">Meus Agendamentos</CardTitle>
              <CardDescription>Acompanhe o status das suas solicitações.</CardDescription>
            </CardHeader>
            <CardContent>
              {myAgendamentos.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">Nenhum agendamento encontrado.</p>
              ) : (
                <div className="space-y-3">
                  {myAgendamentos.map((a: any) => (
                    <div key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border p-4 gap-2">
                      <div>
                        <p className="text-sm font-semibold text-foreground capitalize">{a.tipo}</p>
                        <p className="text-xs text-muted-foreground">{a.endereco} {a.bairro ? `— ${a.bairro}` : ""}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground">{new Date(a.data_agendada).toLocaleDateString("pt-BR")}</span>
                        <Badge variant="outline" className={statusColor[a.status] || "bg-muted text-muted-foreground"}>{a.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </AuthGate>
      </section>
    </div>
  );
};

export default ScheduleCollection;
