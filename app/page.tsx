import { SentimentPlayground } from "@/features/sentiment/components/sentiment-playground";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Brain, ShieldCheck } from "lucide-react";

const featureCards = [
  {
    title: "Prediksi cepat",
    description: "Masukkan kalimat bahasa Indonesia dan lihat label sentimen beserta confidence score.",
    icon: Brain,
  },
  {
    title: "Integrasi FastAPI",
    description: "Seluruh komunikasi backend lewat service layer typed, bukan langsung dari komponen.",
    icon: ShieldCheck,
  },
  {
    title: "Evaluasi model",
    description: "Dashboard metrik membantu membaca performa Random Forest dan TF-IDF secara ringkas.",
    icon: BarChart3,
  },
];

export default function HomePage() {
  return (
    <PageShell>
      <section className="grid gap-10 py-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-14">
        <div className="space-y-7">
          <Badge variant="secondary" className="w-fit">
            Analisis Sentimen Teks Bahasa Indonesia
          </Badge>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground sm:text-5xl lg:text-6xl">
              Pahami nada kalimat dengan antarmuka yang bersih dan cepat.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Frontend ini menghubungkan pengguna ke backend FastAPI untuk memprediksi sentimen positif, negatif,
              atau netral dari teks bahasa Indonesia.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {featureCards.map((feature) => {
              const Icon = feature.icon;

              return (
                <Card key={feature.title} className="border-border/80 bg-card/85 shadow-sm">
                  <CardContent className="space-y-3 p-4">
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    <div className="space-y-1">
                      <h2 className="text-sm font-semibold">{feature.title}</h2>
                      <p className="text-xs leading-5 text-muted-foreground">{feature.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <SentimentPlayground />
      </section>
    </PageShell>
  );
}
