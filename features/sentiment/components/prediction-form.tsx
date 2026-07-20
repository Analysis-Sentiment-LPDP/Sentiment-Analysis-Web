"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { SendHorizonal } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const predictionSchema = z.object({
  text: z
    .string()
    .transform((value) => value.trim())
    .pipe(z.string().min(1, "Kalimat tidak boleh kosong.").max(500, "Maksimum 500 karakter.")),
});

export type PredictionFormValues = z.infer<typeof predictionSchema>;

type PredictionFormProps = {
  isLoading: boolean;
  onSubmit: (values: PredictionFormValues) => Promise<void> | void;
};

export function PredictionForm({ isLoading, onSubmit }: PredictionFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<PredictionFormValues>({
    resolver: zodResolver(predictionSchema),
    defaultValues: {
      text: "",
    },
  });

  const textLength = watch("text").length;

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="text" className="text-sm font-medium">
            Kalimat
          </label>
          <span className="text-xs text-muted-foreground">{textLength}/500</span>
        </div>
        <Textarea
          id="text"
          placeholder="Contoh: Produk ini sangat membantu dan mudah digunakan."
          aria-invalid={Boolean(errors.text)}
          disabled={isLoading}
          {...register("text")}
        />
        {errors.text ? <p className="text-sm text-destructive">{errors.text.message}</p> : null}
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        <SendHorizonal className="h-4 w-4" aria-hidden="true" />
        {isLoading ? "Menganalisis..." : "Analisis Sentimen"}
      </Button>
    </form>
  );
}
