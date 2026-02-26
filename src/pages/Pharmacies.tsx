import { useState } from "react";
import { Pill, Building2, Award, FileCheck, CalendarCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CapacityIndicator } from "@/components/ui/capacity-indicator";
import { toast } from "sonner";

const ecopontosSaude = [
  { name: "Ecoponto Saúde — Jatiúca", address: "Av. Álvaro Otacílio, 1200", capacity: "low" as const, accepts: ["Medicamentos", "Seringas", "Blisters"] },
  { name: "Ecoponto Saúde — Farol", address: "Rua do Sol, 450", capacity: "medium" as const, accepts: ["Medicamentos", "Embalagens"] },
  { name: "Ecoponto Saúde — Benedito Bentes", address: "Av. Rotation, 890", capacity: "high" as const, accepts: ["Perfurocortantes", "Medicamentos"] },
];

export default function Pharmacies() {
  const [registered, setRegistered] = useState(false);

  return (
    <div className="container max-w-4xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Pill className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">Descarte de Farmácias</h1>
        <p className="text-muted-foreground mt-2">Canal institucional para descarte correto de resíduos de saúde.</p>
      </div>

      <Tabs defaultValue="cadastro" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 h-12">
          <TabsTrigger value="cadastro" className="text-base">🏢 Cadastro Empresarial</TabsTrigger>
          <TabsTrigger value="ecopontos" className="text-base">📍 Ecopontos Saúde</TabsTrigger>
        </TabsList>

        <TabsContent value="cadastro">
          {registered ? (
            <Card className="eco-card text-center">
              <CardContent className="py-12 space-y-4">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="font-display text-2xl font-bold">Cadastro Realizado!</h2>
                <p className="text-muted-foreground">Sua farmácia agora faz parte do EcoFort Saúde.</p>
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2">
                    <FileCheck className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Certificado Digital</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2">
                    <Award className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">Selo Farmácia Sustentável</span>
                  </div>
                </div>
                <Button variant="outline" className="mt-4" onClick={() => setRegistered(false)}>Novo cadastro</Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="eco-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5 text-primary" /> Cadastro EcoFort Saúde</CardTitle>
                <CardDescription>Registre seu estabelecimento para coleta especial de resíduos de saúde.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setRegistered(true); toast.success("Cadastro realizado!"); }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Nome da Farmácia</Label>
                      <Input placeholder="Farmácia Saúde Total" />
                    </div>
                    <div className="space-y-2">
                      <Label>CNPJ</Label>
                      <Input placeholder="00.000.000/0001-00" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Tipo de Resíduos</Label>
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="medicamentos">Medicamentos vencidos</SelectItem>
                        <SelectItem value="perfurocortantes">Perfurocortantes</SelectItem>
                        <SelectItem value="embalagens">Embalagens contaminadas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Volume estimado</Label>
                      <Input placeholder="ex: 50kg/mês" />
                    </div>
                    <div className="space-y-2">
                      <Label>Frequência</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="semanal">Semanal</SelectItem>
                          <SelectItem value="quinzenal">Quinzenal</SelectItem>
                          <SelectItem value="mensal">Mensal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button type="submit" className="w-full gap-2 py-6 text-base">
                    <CalendarCheck className="h-5 w-5" /> Cadastrar e Agendar Coleta
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="ecopontos">
          <div className="space-y-4">
            {ecopontosSaude.map((ep) => (
              <Card key={ep.name} className="eco-card">
                <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-5">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold">{ep.name}</h3>
                    <p className="text-sm text-muted-foreground">{ep.address}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {ep.accepts.map((a) => (
                        <span key={a} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <CapacityIndicator level={ep.capacity} showBar />
                    <Button variant="outline" size="sm" className="gap-1">
                      Navegar <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
