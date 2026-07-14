export type EvaluationMetrics = {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
};

export type ConfusionMatrixCell = {
  actual: string;
  predicted: string;
  value: number;
};

export type ClassificationReportRow = {
  label: string;
  precision: number;
  recall: number;
  f1Score: number;
  support: number;
};

export type PredictionDistributionItem = {
  label: string;
  value: number;
};

export type EvaluationSummary = {
  metrics: EvaluationMetrics;
  confusionMatrix: ConfusionMatrixCell[];
  classificationReport: ClassificationReportRow[];
  distribution: PredictionDistributionItem[];
};

export type EvaluationApiResponse = {
  accuracy?: number;
  precision?: number;
  recall?: number;
  f1_score?: number;
  f1Score?: number;
  confusion_matrix?: ConfusionMatrixCell[];
  confusionMatrix?: ConfusionMatrixCell[];
  classification_report?: ClassificationReportRow[];
  classificationReport?: ClassificationReportRow[];
  prediction_distribution?: PredictionDistributionItem[];
  distribution?: PredictionDistributionItem[];
};
