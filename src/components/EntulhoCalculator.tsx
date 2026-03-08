import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calculator, Truck, Weight, Ruler } from "lucide-react";

const DENSIDADES: Record<string, { label: string; kg_m3: number }> = {
  concreto: { label: "Concreto", kg_m3: 2400 },
  pedras: { label: "Pedras", kg_m3: 2600 },
  tijolos: { label: "Tijolos", kg_m3: 1600 },
  misturado: { label: "Misturado (média)", kg_m3: 1500 },
};

const VEICULOS = [
  { id: "cacamba_est", nome: "Caçamba Estacionária", capacidade_m3: 5, preco_viagem: 280 },
  { id: "cacamba_roll", nome: "Caçamba Roll-on", capacidade_m3: 25, preco_viagem: 950 },
  { id: "caminhao", nome: "Caminhão Caçamba", capacidade_m3: 10, preco_viagem: 520 },
];

interface CalculoResult {
  peso_kg: number;
  volume_m3: number;
  veiculos: { nome: string; capacidade: number; viagens: number; preco_viagem: number; total: number }[];
}

export default function EntulhoCalculator() {
  const [tipoEntulho, setTipoEntulho] = useState("");
  const [largura, setLargura] = useState("");
  const [comprimento, setComprimento] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState<CalculoResult | null>(null);

  const calcular = () => {
    if (!tipoEntulho || !largura || !comprimento || !altura) return;

    const l = parseFloat(largura);
    const c = parseFloat(comprimento);
    const a = parseFloat(altura);
    if (isNaN(l) || isNaN(c) || isNaN(a) || l <= 0 || c <= 0 || a <= 0) return;

    const volume_m3 = l * c * a;
    const densidade = DENSIDADES[tipoEntulho].kg_m3;
    const peso_kg = volume_m3 * densidade;

    const veiculos = VEICULOS.map((v) => {
      const viagens = Math.ceil(volume_m3 / v.capacidade_m3);
      return {
        nome: v.nome,
        capacidade: v.capacidade_m3,
        viagens,
        preco_viagem: v.preco_viagem,
        total: viagens * v.preco_viagem,
      };
    });

    setResultado({ peso_kg, volume_m3, veiculos });
  };

  return (
    <Card className="eco-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" /> Calculadora de Entulho
        </CardTitle>
        <CardDescription>
          Calcule o peso aproximado e o custo de remoção baseado nas dimensões e tipo de entulho.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label>Tipo de Entulho</Label>
          <Select value={tipoEntulho} onValueChange={setTipoEntulho}>
            <SelectTrigger><SelectValue placeholder="Selecione o tipo" /></SelectTrigger>
            <SelectContent>
              {Object.entries(DENSIDADES).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v.label} (~{v.kg_m3} kg/m³)</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-2">
            <Label className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> Largura (m)</Label>
            <Input type="number" step="0.1" min="0.1" placeholder="Ex: 2" value={largura} onChange={(e) => setLargura(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> Comprimento (m)</Label>
            <Input type="number" step="0.1" min="0.1" placeholder="Ex: 3" value={comprimento} onChange={(e) => setComprimento(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> Altura (m)</Label>
            <Input type="number" step="0.01" min="0.01" placeholder="Ex: 0.5" value={altura} onChange={(e) => setAltura(e.target.value)} />
          </div>
        </div>

        <Button onClick={calcular} className="w-full" disabled={!tipoEntulho || !largura || !comprimento || !altura}>
          <Calculator className="h-4 w-4 mr-2" /> Calcular
        </Button>

        {resultado && (
          <div className="space-y-4 pt-4 border-t">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-secondary p-4 text-center">
                <Weight className="h-5 w-5 mx-auto text-primary mb-1" />
                <p className="font-display text-xl font-bold text-primary">{(resultado.peso_kg / 1000).toFixed(2)} ton</p>
                <p className="text-xs text-muted-foreground">Peso estimado</p>
              </div>
              <div className="rounded-lg bg-secondary p-4 text-center">
                <Ruler className="h-5 w-5 mx-auto text-primary mb-1" />
                <p className="font-display text-xl font-bold text-primary">{resultado.volume_m3.toFixed(2)} m³</p>
                <p className="text-xs text-muted-foreground">Volume total</p>
              </div>
            </div>

            <h4 className="font-semibold text-sm flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" /> Opções de Veículo
            </h4>
            <div className="space-y-3">
              {resultado.veiculos.map((v) => (
                <div key={v.nome} className="rounded-lg border p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">{v.nome}</p>
                    <Badge variant="outline" className="bg-primary/10 text-primary">{v.capacidade} m³</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded bg-muted p-2">
                      <p className="font-bold text-foreground">{v.viagens}</p>
                      <p className="text-muted-foreground">viagem(ns)</p>
                    </div>
                    <div className="rounded bg-muted p-2">
                      <p className="font-bold text-foreground">R$ {v.preco_viagem.toFixed(0)}</p>
                      <p className="text-muted-foreground">por viagem</p>
                    </div>
                    <div className="rounded bg-primary/10 p-2">
                      <p className="font-bold text-primary">R$ {v.total.toFixed(0)}</p>
                      <p className="text-muted-foreground">total</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
