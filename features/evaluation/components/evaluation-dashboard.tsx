"use client";

import { Gauge, RefreshCw, ShieldCheck, Target, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorAlert } from "@/components/feedback/error-alert";
import { useEvaluation } from "@/features/evaluation/hooks/use-evaluation";
import { ClassificationReport } from "@/features/evaluation/components/classification-report";
import { ConfusionMatrix } from "@/features/evaluation/components/confusion-matrix";
import { EvaluationSkeleton } from "@/features/evaluation/components/evaluation-skeleton";
import { MetricCard } from "@/features/evaluation/components/metric-card";
import { PredictionDistributionChart } from "@/features/evaluation/components/prediction-distribution-chart";

export function EvaluationDashboard() {
  const { data, error, isLoading, reload } = useEvaluation();

  if (isLoading) {
    return <EvaluationSkeleton />;
  }

  if (error) {
    return (
      <div className="space-y-4">
        <ErrorAlert message={error} />
        <Button type="button" variant="outline" onClick={() => void reload()}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Muat ulang
        </Button>
      </div>
    );
  }

  if (!data) {
    return <EmptyState title="Data evaluasi kosong" description="Backend belum mengirimkan ringkasan evaluasi model." />;
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Accuracy" value={data.metrics.accuracy} icon={Target} />
        <MetricCard title="Precision" value={data.metrics.precision} icon={ShieldCheck} />
        <MetricCard title="Recall" value={data.metrics.recall} icon={Waves} />
        <MetricCard title="F1 Score" value={data.metrics.f1Score} icon={Gauge} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {data.distribution.length > 0 ? (
          <PredictionDistributionChart data={data.distribution} />
        ) : (
          <EmptyState title="Distribusi belum tersedia" description="Tambahkan data distribusi prediksi pada respons evaluasi." />
        )}
        {data.confusionMatrix.length > 0 ? (
          <ConfusionMatrix data={data.confusionMatrix} />
        ) : (
          <EmptyState title="Confusion matrix belum tersedia" description="Tambahkan confusion matrix pada respons evaluasi." />
        )}
      </div>

      {data.classificationReport.length > 0 ? (
        <ClassificationReport data={data.classificationReport} />
      ) : (
        <EmptyState title="Classification report belum tersedia" description="Tambahkan classification report pada respons evaluasi." />
      )}
    </div>
  );
}
