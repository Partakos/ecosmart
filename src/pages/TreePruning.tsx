import { useState } from "react";
import { MapPin, Upload, TreePine, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StarRating } from "@/components/ui/star-rating";
import { StatusBadge } from "@/components/ui/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const bairros = ["Jatiúca", "Ponta Verde", "Benedito Bentes", "Farol", "Pajuçara", "Vergel do Lago", "Tabuleiro", "Jacintinho", "Mangabeiras", "Cruz das Almas"];

const solicitacaoTipos = [
  "Poda preventiva",
  "Árvore obstruindo via",
  "Risco de queda",
  "Raiz danificando calçada",
];

const urgencias = ["Baixa", "Média", "Alta", "Urgente"];

export default function TreePruning() {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [photoName, setPhotoName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Solicitação de poda enviada com sucesso!");
  };

  if (submitted) {
    return (
      <div className="container max-w-2xl py-12">
        <Card className="eco-card">
          <CardHeader className="text-center">
            <CheckCircle className="mx-auto h-16 w-16 text-primary mb-4" />
            <CardTitle className="font-display text-2xl">Solicitação Enviada!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <StatusBadge status="aguardando" />
            </div>
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">Protocolo: <span className="font-bold text-foreground">#PD-2026-0042</span></p>
              <p className="text-sm text-muted-foreground">Acompanhe o status da sua solicitação. Você será notificado sobre atualizações.</p>
            </div>

            <div className="border-t pt-6 space-y-3">
              <h3 className="font-display font-bold text-center">Avalie o serviço após conclusão</h3>
              <div className="flex justify-center">
                <StarRating value={rating} onChange={setRating} />
              </div>
              <Textarea placeholder="Deixe seu feedback sobre o serviço..." className="mt-2" />
              <div className="flex gap-3 justify-center mt-3">
                <Button onClick={() => { setSubmitted(false); setRating(0); }}>
                  Relatar novo problema
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <TreePine className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">Agendamento de Poda</h1>
        <p className="text-muted-foreground mt-2">Solicite a poda de árvore com localização e fotos.</p>
      </div>

      <Card className="eco-card">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Location */}
            <div className="space-y-2">
              <Label>📍 Localização</Label>
              <Button type="button" variant="outline" className="w-full justify-start gap-2" onClick={() => toast.info("Localização capturada via GPS!")}>
                <MapPin className="h-4 w-4 text-primary" /> Capturar localização automática
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Bairro</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Selecione o bairro" /></SelectTrigger>
                <SelectContent>
                  {bairros.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Endereço completo</Label>
              <Input placeholder="Rua, número, referência..." />
            </div>

            <div className="space-y-2">
              <Label>Tipo de solicitação</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Selecione o tipo" /></SelectTrigger>
                <SelectContent>
                  {solicitacaoTipos.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Grau de urgência</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Selecione a urgência" /></SelectTrigger>
                <SelectContent>
                  {urgencias.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Photo upload */}
            <div className="space-y-2">
              <Label>📷 Foto da árvore</Label>
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border p-6 transition-colors hover:border-primary/40 hover:bg-secondary/50">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {photoName || "Clique para enviar uma foto"}
                </span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setPhotoName(e.target.files?.[0]?.name || "")} />
              </label>
            </div>

            <div className="space-y-2">
              <Label>Observações</Label>
              <Textarea placeholder="Descreva detalhes adicionais..." />
            </div>

            <Button type="submit" className="w-full gap-2 text-base py-6">
              <Send className="h-5 w-5" /> Enviar Solicitação
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
