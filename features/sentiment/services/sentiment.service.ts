import { api, toApiError } from "@/services/api";
import type {
  SentimentLabel,
  SentimentPrediction,
  SentimentPredictionApiResponse,
  SentimentPredictionInput,
} from "@/features/sentiment/types/sentiment";

const PREDICTION_ENDPOINT = "/predict";

export const sentimentService = {
  async predict(input: SentimentPredictionInput): Promise<SentimentPrediction> {
    try {
      // TODO: Sesuaikan endpoint dan mapping respons jika kontrak FastAPI berbeda.
      const response = await api.post<SentimentPredictionApiResponse>(PREDICTION_ENDPOINT, {
        text: input.text.trim(),
      });

      return normalizePredictionResponse(response.data);
    } catch (error) {
      throw toApiError(error);
    }
  },
};

function normalizePredictionResponse(response: SentimentPredictionApiResponse): SentimentPrediction {
  const rawLabel = response.label ?? response.sentiment ?? response.prediction;
  const confidence = response.confidence ?? response.confidence_score ?? response.score;

  if (!rawLabel || typeof confidence !== "number") {
    throw new Error("Format respons prediksi tidak valid.");
  }

  return {
    label: normalizeSentimentLabel(rawLabel),
    confidence: normalizeConfidence(confidence),
    rawLabel,
  };
}

function normalizeSentimentLabel(label: string): SentimentLabel {
  const normalized = label.trim().toLowerCase();

  if (["positive", "positif", "pos"].includes(normalized)) {
    return "positive";
  }

  if (["negative", "negatif", "neg"].includes(normalized)) {
    return "negative";
  }

  return "neutral";
}

function normalizeConfidence(confidence: number) {
  if (confidence > 1) {
    return Math.min(confidence / 100, 1);
  }

  return Math.max(Math.min(confidence, 1), 0);
}
