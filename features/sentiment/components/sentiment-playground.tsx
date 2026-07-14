"use client";

import { Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorAlert } from "@/components/feedback/error-alert";
import { EmptyState } from "@/components/feedback/empty-state";
import { PredictionForm, type PredictionFormValues } from "@/features/sentiment/components/prediction-form";
import { PredictionResult } from "@/features/sentiment/components/prediction-result";
import { useSentimentPrediction } from "@/features/sentiment/hooks/use-sentiment-prediction";

export function SentimentPlayground() {
  const { data, error, isLoading, predict } = useSentimentPrediction();

  async function handleSubmit(values: PredictionFormValues) {
    await predict(values);
  }

  return (
    <Card className="bg-card/95 shadow-lg shadow-slate-200/70">
      <CardHeader>
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <CardTitle>Analisis kalimat</CardTitle>
        <CardDescription>Masukkan teks, lalu sistem akan menampilkan label sentimen dan confidence score.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <PredictionForm isLoading={isLoading} onSubmit={handleSubmit} />

        {error ? <ErrorAlert message={error} /> : null}

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-5 w-3/5" />
          </div>
        ) : null}

        {!isLoading && data ? <PredictionResult result={data} /> : null}

        {!isLoading && !data && !error ? (
          <EmptyState
            title="Belum ada hasil"
            description="Hasil prediksi akan muncul di sini setelah teks berhasil dianalisis."
          />
        ) : null}
      </CardContent>
    </Card>
  );
}
