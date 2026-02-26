import { Trophy, Medal, TrendingUp, Building2, Target, Star, Shield, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const bairros = [
  { pos: 1, name: "Jatiúca", pts: 12540, medal: "🥇", trend: "+820" },
  { pos: 2, name: "Ponta Verde", pts: 11980, medal: "🥈", trend: "+650" },
  { pos: 3, name: "Benedito Bentes", pts: 9870, medal: "🥉", trend: "+1200" },
  { pos: 4, name: "Farol", pts: 8450, medal: "", trend: "+430" },
  { pos: 5, name: "Pajuçara", pts: 7900, medal: "", trend: "+310" },
  { pos: 6, name: "Mangabeiras", pts: 6820, medal: "", trend: "+280" },
  { pos: 7, name: "Tabuleiro", pts: 5990, medal: "", trend: "+190" },
];

const empresas = [
  { pos: 1, name: "Farmácia Pague Menos — Jatiúca", pts: 3200, medal: "🥇" },
  { pos: 2, name: "Drogasil — Ponta Verde", pts: 2850, medal: "🥈" },
  { pos: 3, name: "Farmácia São João — Farol", pts: 2100, medal: "🥉" },
];

const desafiosMensais = [
  { bairro: "Jatiúca", desafio: "Coletar 500kg de recicláveis", progresso: 78, prazo: "31/03" },
  { bairro: "Ponta Verde", desafio: "50 agendamentos de poda", progresso: 62, prazo: "31/03" },
  { bairro: "Benedito Bentes", desafio: "Zerar denúncias de descarte irregular", progresso: 45, prazo: "31/03" },
  { bairro: "Farol", desafio: "30 novos cadastros de farmácias", progresso: 90, prazo: "31/03" },
];

const metaColetiva = { title: "100 toneladas recicladas em 2026", atual: 67.4, total: 100, unit: "ton" };

const conquistas = [
  { icon: "♻️", name: "Reciclador Mestre", desc: "Recicle 100kg em um mês", desbloqueado: true },
  { icon: "🌳", name: "Guardião das Árvores", desc: "Solicite 5 podas preventivas", desbloqueado: true },
  { icon: "📸", name: "Fiscal Cidadão", desc: "Faça 10 denúncias confirmadas", desbloqueado: false },
  { icon: "🏫", name: "Educador Ambiental", desc: "Participe de evento escolar", desbloqueado: false },
  { icon: "💊", name: "Saúde Sustentável", desc: "Descarte medicamentos 3 vezes", desbloqueado: true },
  { icon: "🔥", name: "Streak 30 dias", desc: "Use o EcoFort por 30 dias seguidos", desbloqueado: false },
];

const niveis = [
  { nivel: "Bronze", min: 0, max: 500, cor: "bg-amber-700/20 text-amber-700", icon: Shield },
  { nivel: "Prata", min: 500, max: 2000, cor: "bg-muted text-muted-foreground", icon: Shield },
  { nivel: "Ouro", min: 2000, max: 5000, cor: "bg-accent/20 text-accent-foreground", icon: Star },
  { nivel: "Guardião Verde", min: 5000, max: 99999, cor: "bg-primary/15 text-primary", icon: Zap },
];

function RankingRow({ pos, name, pts, medal, trend, top }: { pos: number; name: string; pts: number; medal: string; trend?: string; top?: boolean }) {
  return (
    <div className={cn(
      "flex items-center gap-4 rounded-xl px-4 py-3 transition-colors",
      top ? "bg-primary/5 border border-primary/20" : "hover:bg-muted"
    )}>
      <span className="text-2xl w-8 text-center">{medal || <span className="text-base font-bold text-muted-foreground">{pos}</span>}</span>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold truncate">{name}</p>
      </div>
      {trend && (
        <span className="flex items-center gap-1 text-xs font-medium text-primary">
          <TrendingUp className="h-3 w-3" /> {trend}
        </span>
      )}
      <span className="font-display font-extrabold text-lg">{pts.toLocaleString()}</span>
      <span className="text-xs text-muted-foreground">pts</span>
    </div>
  );
}

export default function Ranking() {
  const userPts = 1350;
  const userNivel = niveis.find((n) => userPts >= n.min && userPts < n.max) || niveis[0];
  const nextNivel = niveis[niveis.indexOf(userNivel) + 1];

  return (
    <div className="container max-w-4xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <Trophy className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">🏆 Ranking Sustentável</h1>
        <p className="text-muted-foreground mt-2">Veja quem mais contribui para uma Maceió sustentável.</p>
      </div>

      {/* Nível do Usuário */}
      <Card className="eco-card mb-8">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4 mb-4">
            <div className={cn("flex h-14 w-14 items-center justify-center rounded-xl", userNivel.cor)}>
              <userNivel.icon className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-display font-bold text-lg">Nível: {userNivel.nivel}</h3>
                <Badge variant="secondary">{userPts.toLocaleString()} pts</Badge>
              </div>
              {nextNivel && (
                <p className="text-xs text-muted-foreground">
                  Faltam {(nextNivel.min - userPts).toLocaleString()} pts para {nextNivel.nivel}
                </p>
              )}
            </div>
          </div>
          {nextNivel && (
            <Progress value={(userPts - userNivel.min) / (nextNivel.min - userNivel.min) * 100} className="h-3" />
          )}
          <div className="flex justify-between mt-2">
            {niveis.map((n) => (
              <span key={n.nivel} className={cn("text-[10px] font-medium", userPts >= n.min ? "text-primary" : "text-muted-foreground")}>
                {n.nivel}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Meta Coletiva */}
      <Card className="eco-card mb-8 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 mb-3">
            <Target className="h-5 w-5 text-primary" />
            <h3 className="font-display font-bold">🎯 Meta Coletiva</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{metaColetiva.title}</p>
          <Progress value={(metaColetiva.atual / metaColetiva.total) * 100} className="h-4 mb-2" />
          <div className="flex justify-between text-xs">
            <span className="font-bold text-primary">{metaColetiva.atual} {metaColetiva.unit}</span>
            <span className="text-muted-foreground">{metaColetiva.total} {metaColetiva.unit}</span>
          </div>
        </CardContent>
      </Card>

      {/* Top 3 */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {bairros.slice(0, 3).map((b, i) => (
          <Card key={b.name} className={cn("eco-card text-center", i === 0 && "eco-card-elevated ring-2 ring-accent")}>
            <CardContent className="pt-6 pb-4 space-y-2">
              <span className="text-4xl">{b.medal}</span>
              <p className="font-display font-bold text-sm">{b.name}</p>
              <p className="font-display text-xl font-extrabold text-primary">{b.pts.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">pontos</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="bairros" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 h-11">
          <TabsTrigger value="bairros" className="gap-2"><Medal className="h-4 w-4" /> Bairros</TabsTrigger>
          <TabsTrigger value="empresas" className="gap-2"><Building2 className="h-4 w-4" /> Empresas</TabsTrigger>
          <TabsTrigger value="desafios" className="gap-2"><Target className="h-4 w-4" /> Desafios</TabsTrigger>
        </TabsList>

        <TabsContent value="bairros">
          <Card className="eco-card">
            <CardContent className="py-2 divide-y divide-border">
              {bairros.map((b) => <RankingRow key={b.name} {...b} top={b.pos <= 3} />)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="empresas">
          <Card className="eco-card">
            <CardContent className="py-2 divide-y divide-border">
              {empresas.map((e) => <RankingRow key={e.name} {...e} top={e.pos <= 3} />)}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="desafios">
          <div className="space-y-3">
            {desafiosMensais.map((d) => (
              <Card key={d.bairro} className="eco-card">
                <CardContent className="pt-5 pb-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-sm">{d.bairro}</h4>
                    <Badge variant="outline" className="text-[10px]">até {d.prazo}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{d.desafio}</p>
                  <Progress value={d.progresso} className="h-2" />
                  <p className="text-xs text-right font-medium text-primary">{d.progresso}%</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Conquistas */}
      <div className="mt-8">
        <h2 className="font-display text-xl font-bold mb-4">🏅 Conquistas</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {conquistas.map((c) => (
            <div key={c.name} className={cn(
              "flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all",
              c.desbloqueado ? "bg-card eco-card" : "bg-muted/50 opacity-60"
            )}>
              <span className="text-3xl">{c.icon}</span>
              <p className="font-display font-bold text-xs">{c.name}</p>
              <p className="text-[10px] text-muted-foreground">{c.desc}</p>
              {c.desbloqueado && <Badge className="text-[9px]">Desbloqueado</Badge>}
            </div>
          ))}
        </div>
      </div>

      {/* Medalhas */}
      <div className="mt-8">
        <h2 className="font-display text-xl font-bold mb-4">🎖️ Medalhas Digitais</h2>
        <div className="flex flex-wrap gap-3">
          {["Reciclador Mestre", "Ecocidadão", "Verde 100 dias", "Educador Ambiental"].map((badge) => (
            <div key={badge} className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 eco-card">
              <span className="text-lg">🌿</span>
              <span className="text-sm font-medium text-secondary-foreground">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
