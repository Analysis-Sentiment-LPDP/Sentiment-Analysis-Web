import { PageShell } from "@/components/layout/page-shell";
import { SectionHeader } from "@/components/layout/section-header";
import { EvaluationDashboard } from "@/features/evaluation/components/evaluation-dashboard";

export default function EvaluationPage() {
  return (
    <PageShell>
      <div className="space-y-8 py-8 lg:py-12">
        <SectionHeader
          eyebrow="Evaluasi Model"
          title="Performa Random Forest"
          description="Pantau accuracy, precision, recall, F1 score, confusion matrix, classification report, dan distribusi prediksi dari backend FastAPI."
        />
        <EvaluationDashboard />
      </div>
    </PageShell>
  );
}
