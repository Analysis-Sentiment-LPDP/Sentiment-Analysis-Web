export type SentimentLabel = "positive" | "negative" | "neutral";

export type SentimentPredictionInput = {
  text: string;
};

export type SentimentPrediction = {
  label: SentimentLabel;
  confidence: number;
  rawLabel: string;
};

export type SentimentPredictionApiResponse = {
  label?: string;
  sentiment?: string;
  prediction?: string;
  confidence?: number;
  confidence_score?: number;
  score?: number;
};
