import { useState } from "react";
import { Trash2, MapPin, Camera, Send, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const bairros = [
  "Jatiúca", "Ponta Verde", "Benedito Bentes", "Farol", "Pajuçara",
  "Mangabeiras", "Tabuleiro", "Jacintinho", "Vergel do Lago", "Levada",
];

export default function VacantLotCleanup() {
  const [submitted, setSubmitted] = useState(false);
  const [locating, setLocating] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const handleLocation = () => {
    setLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocating(false);
          toast.success("Localização capturada!");
        },
        () => { setLocating(false); toast.error("Erro ao obter localização."); }
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Solicitação registrada com sucesso!");
  };

  if (submitted) {
    return (
      <div className="container max-w-lg py-20 text-center space-y-4">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-display text-2xl font-bold">Solicitação Registrada!</h1>
        <p className="text-muted-foreground">A equipe de limpeza urbana analisará seu pedido.</p>
        <p className="text-sm text-muted-foreground">Protocolo: #LMP-{Date.now().toString().slice(-6)}</p>
        <Button onClick={() => setSubmitted(false)} className="mt-4 eco-gradient text-primary-foreground">
          Nova solicitação
        </Button>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Trash2 className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🏗️ Limpeza de Terrenos Baldios</h1>
        <p className="text-muted-foreground mt-2">Solicite a limpeza de terrenos abandonados no seu bairro.</p>
      </div>

      <Card className="eco-card">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Bairro</Label>
              <Select required>
                <SelectTrigger><SelectValue placeholder="Selecione o bairro" /></SelectTrigger>
                <SelectContent>
                  {bairros.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Endereço / Referência</Label>
              <Input placeholder="Ex: Av. Fernandes Lima, ao lado do nº 450" required />
            </div>

            <div className="space-y-2">
              <Label>Situação do terreno</Label>
              <Select required>
                <SelectTrigger><SelectValue placeholder="Descreva a situação" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="mato">Mato alto / vegetação</SelectItem>
                  <SelectItem value="entulho">Acúmulo de entulho</SelectItem>
                  <SelectItem value="lixo">Descarte de lixo</SelectItem>
                  <SelectItem value="dengue">Possível foco de dengue</SelectItem>
                  <SelectItem value="animais">Presença de animais peçonhentos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>📍 Geolocalização</Label>
              <div className="flex gap-2 items-center">
                <Button type="button" variant="outline" onClick={handleLocation} disabled={locating} className="gap-2">
                  <MapPin className="h-4 w-4" />
                  {locating ? "Obtendo..." : coords ? "Atualizar" : "Capturar localização"}
                </Button>
                {coords && <span className="text-xs text-muted-foreground">{coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}</span>}
              </div>
            </div>

            <div className="space-y-2">
              <Label>📷 Fotos do terreno</Label>
              <Input type="file" accept="image/*" multiple capture="environment" />
            </div>

            <div className="space-y-2">
              <Label>Observações</Label>
              <Textarea placeholder="Informações adicionais sobre o terreno..." rows={3} />
            </div>

            <Button type="submit" className="w-full gap-2 eco-gradient text-primary-foreground text-lg py-6">
              <Send className="h-5 w-5" /> Enviar Solicitação
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
