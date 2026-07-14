"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError } from "@/services/api";
import { evaluationService } from "@/features/evaluation/services/evaluation.service";
import type { EvaluationSummary } from "@/features/evaluation/types/evaluation";

type EvaluationState = {
  data: EvaluationSummary | null;
  error: string | null;
  isLoading: boolean;
};

export function useEvaluation() {
  const [state, setState] = useState<EvaluationState>({
    data: null,
    error: null,
    isLoading: true,
  });

  const load = useCallback(async () => {
    setState((current) => ({ ...current, error: null, isLoading: true }));

    try {
      const data = await evaluationService.getSummary();
      setState({ data, error: null, isLoading: false });
    } catch (error) {
      const message = error instanceof ApiError || error instanceof Error ? error.message : "Data evaluasi gagal dimuat.";
      setState((current) => ({ ...current, error: message, isLoading: false }));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    ...state,
    reload: load,
  };
}
