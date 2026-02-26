import { useState } from "react";
import { AlertTriangle, MapPin, Camera, Send, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const tiposDenuncia = [
  "Descarte de entulho em via pública",
  "Lixo em terreno baldio",
  "Descarte de móveis/eletrodomésticos",
  "Descarte de resíduos perigosos",
  "Queima irregular de lixo",
  "Esgoto a céu aberto",
];

export default function IrregularDisposal() {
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
          toast.success("Localização capturada com sucesso!");
        },
        () => {
          setLocating(false);
          toast.error("Não foi possível obter a localização.");
        }
      );
    } else {
      setLocating(false);
      toast.error("Geolocalização não suportada.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Denúncia registrada com sucesso!");
  };

  if (submitted) {
    return (
      <div className="container max-w-lg py-20 text-center space-y-4">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-display text-2xl font-bold">Denúncia Registrada!</h1>
        <p className="text-muted-foreground">Sua denúncia foi recebida e será analisada pela equipe técnica.</p>
        <p className="text-sm text-muted-foreground">Protocolo: #DEN-{Date.now().toString().slice(-6)}</p>
        <Button onClick={() => setSubmitted(false)} className="mt-4 eco-gradient text-primary-foreground">
          Registrar nova denúncia
        </Button>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
          <AlertTriangle className="h-8 w-8 text-destructive" />
        </div>
        <h1 className="font-display text-3xl font-bold">🚨 Denúncia de Descarte Irregular</h1>
        <p className="text-muted-foreground mt-2">Ajude a manter Maceió limpa denunciando descartes incorretos.</p>
      </div>

      <Card className="eco-card">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Tipo da denúncia</Label>
              <Select required>
                <SelectTrigger><SelectValue placeholder="Selecione o tipo" /></SelectTrigger>
                <SelectContent>
                  {tiposDenuncia.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Bairro</Label>
              <Select required>
                <SelectTrigger><SelectValue placeholder="Selecione o bairro" /></SelectTrigger>
                <SelectContent>
                  {bairros.map((b) => (
                    <SelectItem key={b} value={b}>{b}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Endereço / Referência</Label>
              <Input placeholder="Ex: Rua da Paz, próximo ao posto Shell" required />
            </div>

            <div className="space-y-2">
              <Label>📍 Geolocalização</Label>
              <div className="flex gap-2 items-center">
                <Button type="button" variant="outline" onClick={handleLocation} disabled={locating} className="gap-2">
                  <MapPin className="h-4 w-4" />
                  {locating ? "Obtendo..." : coords ? "Atualizar localização" : "Capturar localização"}
                </Button>
                {coords && (
                  <span className="text-xs text-muted-foreground">
                    {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>📷 Foto do local</Label>
              <Input type="file" accept="image/*" capture="environment" />
              <p className="text-xs text-muted-foreground">Tire uma foto ou envie da galeria</p>
            </div>

            <div className="space-y-2">
              <Label>Descrição adicional</Label>
              <Textarea placeholder="Descreva a situação com mais detalhes..." rows={3} />
            </div>

            <Button type="submit" className="w-full gap-2 eco-gradient text-primary-foreground text-lg py-6">
              <Send className="h-5 w-5" /> Enviar Denúncia
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
