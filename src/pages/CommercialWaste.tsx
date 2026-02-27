import { useState } from "react";
import { Building2, Beef, Droplets, Flame, FlaskConical, Recycle, Calendar, ClipboardCheck, MapPin, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/ui/status-badge";
import { toast } from "sonner";

const wasteTypes = [
  { id: "organicos", label: "Restos Orgânicos", icon: Recycle, description: "Restos de alimentos, cascas, vegetais" },
  { id: "ossos", label: "Ossos", icon: Beef, description: "Ossos bovinos, suínos, aves" },
  { id: "gordura", label: "Gordura", icon: Droplets, description: "Gordura animal e vegetal residual" },
  { id: "sangue", label: "Sangue Residual", icon: FlaskConical, description: "Sangue de abate e processamento" },
  { id: "oleo", label: "Óleo de Cozinha", icon: Flame, description: "Óleo usado de frituras" },
];

const registeredEstablishments = [
  {
    id: 1, name: "Frigorífico Boi Verde", type: "Frigorífico", cnpj: "12.345.678/0001-00",
    wastes: ["Ossos", "Gordura", "Sangue Residual"], volumeWeekly: "2.500 kg",
    frequency: "3x por semana", lastCollection: "25/02/2026", destination: "Usina de Compostagem Norte",
    status: "active" as const
  },
  {
    id: 2, name: "Restaurante Sabor da Terra", type: "Restaurante", cnpj: "98.765.432/0001-00",
    wastes: ["Restos Orgânicos", "Óleo de Cozinha", "Gordura"], volumeWeekly: "800 kg",
    frequency: "2x por semana", lastCollection: "26/02/2026", destination: "Cooperativa ReciclÓleo",
    status: "active" as const
  },
  {
    id: 3, name: "Churrascaria Fogo & Brasa", type: "Restaurante", cnpj: "45.678.901/0001-00",
    wastes: ["Ossos", "Restos Orgânicos", "Gordura"], volumeWeekly: "1.200 kg",
    frequency: "3x por semana", lastCollection: "24/02/2026", destination: "Aterro Sanitário Classe II",
    status: "pending" as const
  },
  {
    id: 4, name: "Frigorífico Maceió Carnes", type: "Frigorífico", cnpj: "11.222.333/0001-00",
    wastes: ["Ossos", "Sangue Residual", "Gordura"], volumeWeekly: "4.000 kg",
    frequency: "Diária", lastCollection: "27/02/2026", destination: "Usina de Compostagem Norte",
    status: "active" as const
  },
];

const collectionHistory = [
  { date: "27/02/2026", establishment: "Frigorífico Maceió Carnes", volume: "620 kg", types: "Ossos, Sangue", destination: "Usina Compostagem", responsible: "Equipe 03" },
  { date: "26/02/2026", establishment: "Restaurante Sabor da Terra", volume: "380 kg", types: "Orgânicos, Óleo", destination: "Cooperativa ReciclÓleo", responsible: "Equipe 01" },
  { date: "25/02/2026", establishment: "Frigorífico Boi Verde", volume: "850 kg", types: "Ossos, Gordura", destination: "Usina Compostagem", responsible: "Equipe 02" },
  { date: "24/02/2026", establishment: "Churrascaria Fogo & Brasa", volume: "410 kg", types: "Ossos, Orgânicos", destination: "Aterro Classe II", responsible: "Equipe 01" },
];

export default function CommercialWaste() {
  const [selectedWastes, setSelectedWastes] = useState<string[]>([]);

  const toggleWaste = (id: string) => {
    setSelectedWastes((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Cadastro enviado com sucesso!", {
      description: "Sua solicitação será analisada em até 48 horas.",
    });
  };

  return (
    <div className="container py-10">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold">🥩 Resíduo Orgânico Comercial</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Gestão inteligente de resíduos orgânicos para frigoríficos, restaurantes e estabelecimentos comerciais de Maceió.
        </p>
      </div>

      <Tabs defaultValue="register" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto">
          <TabsTrigger value="register">Cadastro</TabsTrigger>
          <TabsTrigger value="establishments">Estabelecimentos</TabsTrigger>
          <TabsTrigger value="history">Registros de Coleta</TabsTrigger>
        </TabsList>

        {/* Cadastro */}
        <TabsContent value="register">
          <div className="grid gap-6 lg:grid-cols-5">
            <Card className="eco-card lg:col-span-3">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Building2 className="h-5 w-5 text-primary" /> Cadastrar Estabelecimento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Nome do Estabelecimento</Label>
                      <Input placeholder="Ex: Frigorífico Boi Verde" />
                    </div>
                    <div className="space-y-2">
                      <Label>CNPJ</Label>
                      <Input placeholder="00.000.000/0001-00" />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Tipo de Estabelecimento</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="frigorifico">Frigorífico</SelectItem>
                          <SelectItem value="restaurante">Restaurante</SelectItem>
                          <SelectItem value="lanchonete">Lanchonete</SelectItem>
                          <SelectItem value="padaria">Padaria</SelectItem>
                          <SelectItem value="hotel">Hotel / Resort</SelectItem>
                          <SelectItem value="outro">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Endereço Completo</Label>
                      <Input placeholder="Rua, número, bairro" />
                    </div>
                  </div>

                  {/* Waste types selection */}
                  <div className="space-y-3">
                    <Label>Tipos de Resíduo Gerado</Label>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {wasteTypes.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => toggleWaste(w.id)}
                          className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                            selectedWastes.includes(w.id)
                              ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                              : "border-border hover:border-primary/40 hover:bg-muted"
                          }`}
                        >
                          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            selectedWastes.includes(w.id) ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                          }`}>
                            <w.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{w.label}</p>
                            <p className="text-xs text-muted-foreground">{w.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Volume Semanal Estimado</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="100">Até 100 kg</SelectItem>
                          <SelectItem value="500">100 – 500 kg</SelectItem>
                          <SelectItem value="1000">500 – 1.000 kg</SelectItem>
                          <SelectItem value="2500">1.000 – 2.500 kg</SelectItem>
                          <SelectItem value="5000">2.500 – 5.000 kg</SelectItem>
                          <SelectItem value="more">Acima de 5.000 kg</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Frequência de Coleta Desejada</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Diária</SelectItem>
                          <SelectItem value="3x">3x por semana</SelectItem>
                          <SelectItem value="2x">2x por semana</SelectItem>
                          <SelectItem value="1x">1x por semana</SelectItem>
                          <SelectItem value="quinzenal">Quinzenal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Destino Final Preferencial</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Selecione o destino" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compostagem">Usina de Compostagem</SelectItem>
                        <SelectItem value="reciclagem">Cooperativa de Reciclagem</SelectItem>
                        <SelectItem value="aterro">Aterro Sanitário Classe II</SelectItem>
                        <SelectItem value="biodigestor">Biodigestor</SelectItem>
                        <SelectItem value="indiferente">Indiferente (EcoFort define)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Observações</Label>
                    <Textarea placeholder="Informações adicionais sobre o tipo de resíduo ou necessidades especiais..." />
                  </div>

                  <Button type="submit" size="lg" className="w-full gap-2">
                    <Plus className="h-5 w-5" /> Cadastrar Estabelecimento
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="eco-card border-primary/20 bg-primary/5">
                <CardContent className="pt-5 space-y-3">
                  <h3 className="font-display font-bold text-primary flex items-center gap-2">
                    <ClipboardCheck className="h-5 w-5" /> Benefícios do Cadastro
                  </h3>
                  <ul className="space-y-2 text-sm text-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      Coleta programada e rastreável
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      Certificado de destinação correta
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      Selo "Comércio Sustentável EcoFort"
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      Relatórios mensais de volume e destino
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      Pontuação no Ranking Empresarial
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      Conformidade com legislação ambiental
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="eco-card">
                <CardContent className="pt-5 space-y-3">
                  <h3 className="font-display font-bold flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" /> Destinos Disponíveis
                  </h3>
                  <div className="space-y-2 text-sm">
                    {[
                      { name: "Usina de Compostagem Norte", types: "Orgânicos, Ossos" },
                      { name: "Cooperativa ReciclÓleo", types: "Óleo de Cozinha, Gordura" },
                      { name: "Biodigestor Maceió Verde", types: "Orgânicos, Sangue" },
                      { name: "Aterro Sanitário Classe II", types: "Resíduos Gerais" },
                    ].map((d) => (
                      <div key={d.name} className="rounded-lg bg-secondary p-2.5">
                        <p className="font-semibold text-foreground">{d.name}</p>
                        <p className="text-xs text-muted-foreground">{d.types}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Estabelecimentos Cadastrados */}
        <TabsContent value="establishments">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Estabelecimentos Cadastrados</h2>
              <span className="text-sm text-muted-foreground">{registeredEstablishments.length} registros</span>
            </div>
            {registeredEstablishments.map((est) => (
              <Card key={est.id} className="eco-card">
                <CardContent className="py-5">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold">{est.name}</h3>
                          <p className="text-xs text-muted-foreground">{est.type} • CNPJ: {est.cnpj}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {est.wastes.map((w) => (
                          <span key={w} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">{w}</span>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm lg:text-right">
                      <div>
                        <p className="text-xs text-muted-foreground">Volume Semanal</p>
                        <p className="font-semibold">{est.volumeWeekly}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Frequência</p>
                        <p className="font-semibold">{est.frequency}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Última Coleta</p>
                        <p className="font-semibold">{est.lastCollection}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Destino</p>
                        <p className="font-semibold text-primary">{est.destination}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Histórico de Coletas */}
        <TabsContent value="history">
          <Card className="eco-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-primary" /> Registro Digital de Retiradas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-3 px-2 text-left font-semibold text-muted-foreground">Data</th>
                      <th className="py-3 px-2 text-left font-semibold text-muted-foreground">Estabelecimento</th>
                      <th className="py-3 px-2 text-left font-semibold text-muted-foreground">Volume</th>
                      <th className="py-3 px-2 text-left font-semibold text-muted-foreground">Tipos</th>
                      <th className="py-3 px-2 text-left font-semibold text-muted-foreground">Destino Final</th>
                      <th className="py-3 px-2 text-left font-semibold text-muted-foreground">Responsável</th>
                    </tr>
                  </thead>
                  <tbody>
                    {collectionHistory.map((c, i) => (
                      <tr key={i} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-2 font-medium">{c.date}</td>
                        <td className="py-3 px-2">{c.establishment}</td>
                        <td className="py-3 px-2 font-semibold text-primary">{c.volume}</td>
                        <td className="py-3 px-2">{c.types}</td>
                        <td className="py-3 px-2">{c.destination}</td>
                        <td className="py-3 px-2 text-muted-foreground">{c.responsible}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
