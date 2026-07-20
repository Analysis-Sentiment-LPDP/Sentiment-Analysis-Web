import { PageShell } from "@/components/layout/page-shell";
import { SectionHeader } from "@/components/layout/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Database, GitBranch, Layers3, Workflow } from "lucide-react";

const topics = [
  {
    title: "Dataset",
    description:
      "Data teks bahasa Indonesia digunakan sebagai dasar pembelajaran pola sentimen. Detail sumber dan distribusi kelas dapat disesuaikan saat dokumentasi dataset tersedia.",
    icon: Database,
  },
  {
    title: "TF-IDF",
    description:
      "Teks diubah menjadi representasi numerik berdasarkan bobot istilah sehingga model dapat membaca sinyal penting pada kalimat.",
    icon: Layers3,
  },
  {
    title: "Random Forest",
    description:
      "Model ensemble mengambil keputusan dari banyak pohon klasifikasi untuk menghasilkan label sentimen yang lebih stabil.",
    icon: GitBranch,
  },
  {
    title: "Alur Sistem",
    description:
      "Frontend mengirim teks ke FastAPI, backend menjalankan pipeline machine learning, lalu respons JSON ditampilkan kembali ke pengguna.",
    icon: Workflow,
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="space-y-8 py-8 lg:py-12">
        <SectionHeader
          eyebrow="Tentang Aplikasi"
          title="Frontend untuk pipeline machine learning yang sudah tersedia"
          description="Halaman ini merangkum cara kerja sistem tanpa membuat ulang backend, preprocessing, atau model."
        />

        <section className="grid gap-4 md:grid-cols-2">
          {topics.map((topic) => {
            const Icon = topic.icon;

            return (
              <Card key={topic.title} className="bg-card/90 shadow-sm">
                <CardHeader className="flex-row items-center gap-3 space-y-0">
                  <div className="rounded-xl bg-secondary p-2 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-lg">{topic.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{topic.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </section>

        <Card className="overflow-hidden bg-card/90 shadow-sm">
          <CardContent className="p-0">
            <div className="grid gap-0 md:grid-cols-4">
              {["User", "Next.js Frontend", "FastAPI Backend", "JSON Response"].map((item, index, flow) => (
                <div key={item} className="flex items-center justify-between gap-4 border-b p-5 md:border-b-0 md:border-r">
                  <div className="space-y-2">
                    <Badge variant="outline">{String(index + 1).padStart(2, "0")}</Badge>
                    <p className="text-sm font-semibold">{item}</p>
                  </div>
                  {index < flow.length - 1 ? <ArrowRight className="h-4 w-4 shrink-0 text-primary" /> : null}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
