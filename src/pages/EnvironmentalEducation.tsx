import { BookOpen, School, Lightbulb, Video, Leaf, Users, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tips = [
  { title: "Separação correta de resíduos", desc: "Aprenda a separar orgânicos, recicláveis e rejeitos de forma prática.", icon: "♻️", tag: "Reciclagem" },
  { title: "Compostagem doméstica", desc: "Transforme restos de alimentos em adubo natural para suas plantas.", icon: "🌱", tag: "Orgânico" },
  { title: "Descarte de eletrônicos", desc: "Saiba onde e como descartar celulares, baterias e equipamentos.", icon: "📱", tag: "Eletrônicos" },
  { title: "Economia de água", desc: "Dicas simples para reduzir o consumo de água no dia a dia.", icon: "💧", tag: "Recursos" },
  { title: "Redução de plástico", desc: "Alternativas sustentáveis ao plástico descartável.", icon: "🛍️", tag: "Conscientização" },
  { title: "Óleo de cozinha usado", desc: "Nunca descarte na pia — saiba os pontos de coleta.", icon: "🫗", tag: "Reciclagem" },
];

const videos = [
  { title: "Como funciona um Ecoponto", duration: "4:32", thumbnail: "🎥" },
  { title: "Reciclagem na prática", duration: "6:15", thumbnail: "🎥" },
  { title: "Poda de árvore: quando solicitar?", duration: "3:48", thumbnail: "🎥" },
  { title: "Descarte correto de medicamentos", duration: "5:20", thumbnail: "🎥" },
];

const schoolPrograms = [
  {
    title: "EcoFort nas Escolas",
    desc: "Programa de visitas guiadas a Ecopontos para turmas do ensino fundamental e médio.",
    icon: School,
    status: "Inscrições abertas",
  },
  {
    title: "Gincana Sustentável",
    desc: "Competição entre escolas com desafios de reciclagem, coleta e educação ambiental.",
    icon: Users,
    status: "Março 2026",
  },
  {
    title: "Semana do Meio Ambiente",
    desc: "Atividades especiais com oficinas, palestras e plantio de mudas nas escolas.",
    icon: Leaf,
    status: "Junho 2026",
  },
  {
    title: "Kit Educador Ambiental",
    desc: "Material didático gratuito para professores sobre gestão de resíduos sólidos.",
    icon: BookOpen,
    status: "Disponível",
  },
];

export default function EnvironmentalEducation() {
  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl eco-gradient">
          <BookOpen className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-bold">📚 Educação Ambiental</h1>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
          Conteúdos, dicas e programas para transformar Maceió em uma cidade mais sustentável.
        </p>
      </div>

      <Tabs defaultValue="dicas" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 h-11">
          <TabsTrigger value="dicas" className="gap-2"><Lightbulb className="h-4 w-4" /> Dicas</TabsTrigger>
          <TabsTrigger value="videos" className="gap-2"><Video className="h-4 w-4" /> Vídeos</TabsTrigger>
          <TabsTrigger value="escolas" className="gap-2"><School className="h-4 w-4" /> Escolas</TabsTrigger>
        </TabsList>

        {/* Dicas */}
        <TabsContent value="dicas">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip) => (
              <Card key={tip.title} className="eco-card hover:eco-card-elevated transition-shadow">
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="text-3xl">{tip.icon}</span>
                    <Badge variant="secondary">{tip.tag}</Badge>
                  </div>
                  <h3 className="font-display font-bold">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Vídeos */}
        <TabsContent value="videos">
          <div className="grid gap-4 sm:grid-cols-2">
            {videos.map((v) => (
              <Card key={v.title} className="eco-card hover:eco-card-elevated transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-24 items-center justify-center rounded-lg bg-secondary text-3xl">
                      {v.thumbnail}
                    </div>
                    <div className="flex-1 space-y-1">
                      <h3 className="font-display font-bold text-sm">{v.title}</h3>
                      <p className="text-xs text-muted-foreground">{v.duration}</p>
                      <Button size="sm" variant="outline" className="mt-1 gap-1 text-xs h-7">
                        <ExternalLink className="h-3 w-3" /> Assistir
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Escolas */}
        <TabsContent value="escolas">
          <div className="space-y-4">
            <div className="rounded-xl bg-secondary p-5 mb-6">
              <h3 className="font-display font-bold text-lg mb-2">🏫 Integração com Escolas</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                O EcoFort promove a educação ambiental nas escolas de Maceió com programas, gincanas e
                materiais didáticos gratuitos. Cadastre sua escola e participe!
              </p>
              <Button className="mt-4 gap-2 eco-gradient text-primary-foreground">
                <School className="h-4 w-4" /> Cadastrar Escola
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {schoolPrograms.map((p) => (
                <Card key={p.title} className="eco-card">
                  <CardContent className="pt-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <p.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-display font-bold text-sm">{p.title}</h3>
                          <Badge variant="outline" className="text-[10px]">{p.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
