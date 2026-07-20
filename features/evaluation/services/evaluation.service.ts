import { api, toApiError } from "@/services/api";
import type { EvaluationApiResponse, EvaluationSummary } from "@/features/evaluation/types/evaluation";

const EVALUATION_ENDPOINT = "/evaluation";

export const evaluationService = {
  async getSummary(): Promise<EvaluationSummary> {
    try {
      // TODO: Sesuaikan endpoint dan mapping respons jika kontrak FastAPI berbeda.
      const response = await api.get<EvaluationApiResponse>(EVALUATION_ENDPOINT);

      return normalizeEvaluationResponse(response.data);
    } catch (error) {
      throw toApiError(error);
    }
  },
};

function normalizeEvaluationResponse(response: EvaluationApiResponse): EvaluationSummary {
  const f1Score = response.f1Score ?? response.f1_score;

  if (
    typeof response.accuracy !== "number" ||
    typeof response.precision !== "number" ||
    typeof response.recall !== "number" ||
    typeof f1Score !== "number"
  ) {
    throw new Error("Format respons evaluasi tidak valid.");
  }

  return {
    metrics: {
      accuracy: normalizeMetric(response.accuracy),
      precision: normalizeMetric(response.precision),
      recall: normalizeMetric(response.recall),
      f1Score: normalizeMetric(f1Score),
    },
    confusionMatrix: response.confusionMatrix ?? response.confusion_matrix ?? [],
    classificationReport: response.classificationReport ?? response.classification_report ?? [],
    distribution: response.distribution ?? response.prediction_distribution ?? [],
  };
}

function normalizeMetric(value: number) {
  if (value > 1) {
    return Math.min(value / 100, 1);
  }

  return Math.max(Math.min(value, 1), 0);
}
