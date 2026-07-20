"use client";

import { useState } from "react";
import { ApiError } from "@/services/api";
import { sentimentService } from "@/features/sentiment/services/sentiment.service";
import type { SentimentPrediction, SentimentPredictionInput } from "@/features/sentiment/types/sentiment";

type PredictionState = {
  data: SentimentPrediction | null;
  error: string | null;
  isLoading: boolean;
};

export function useSentimentPrediction() {
  const [state, setState] = useState<PredictionState>({
    data: null,
    error: null,
    isLoading: false,
  });

  async function predict(input: SentimentPredictionInput) {
    setState((current) => ({ ...current, error: null, isLoading: true }));

    try {
      const data = await sentimentService.predict(input);
      setState({ data, error: null, isLoading: false });
    } catch (error) {
      const message = error instanceof ApiError || error instanceof Error ? error.message : "Prediksi gagal diproses.";
      setState((current) => ({ ...current, error: message, isLoading: false }));
    }
  }

  function reset() {
    setState({ data: null, error: null, isLoading: false });
  }

  return {
    ...state,
    predict,
    reset,
  };
}
