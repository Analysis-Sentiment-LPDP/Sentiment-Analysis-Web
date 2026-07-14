"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressRing } from "@/features/sentiment/components/progress-ring";
import type { SentimentLabel, SentimentPrediction } from "@/features/sentiment/types/sentiment";

const sentimentCopy: Record<SentimentLabel, { label: string; description: string; tone: "positive" | "negative" | "neutral" }> = {
  positive: {
    label: "Positif",
    description: "Kalimat cenderung mengandung nada puas, optimis, atau mendukung.",
    tone: "positive",
  },
  negative: {
    label: "Negatif",
    description: "Kalimat cenderung mengandung nada kecewa, kritik, atau keluhan.",
    tone: "negative",
  },
  neutral: {
    label: "Netral",
    description: "Kalimat tidak menunjukkan kecenderungan emosi yang kuat.",
    tone: "neutral",
  },
};

type PredictionResultProps = {
  result: SentimentPrediction;
};

export function PredictionResult({ result }: PredictionResultProps) {
  const copy = sentimentCopy[result.label];
  const percentage = Math.round(result.confidence * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      <Card className="border-primary/20 bg-primary/5 shadow-sm">
        <CardContent className="grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:items-center">
          <ProgressRing value={percentage} tone={result.label} />
          <div className="space-y-3">
            <Badge variant={copy.tone}>{copy.label}</Badge>
            <div className="space-y-1">
              <h3 className="text-xl font-semibold">Confidence {percentage}%</h3>
              <p className="text-sm leading-6 text-muted-foreground">{copy.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
