"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PredictionDistributionItem } from "@/features/evaluation/types/evaluation";

type PredictionDistributionChartProps = {
  data: PredictionDistributionItem[];
};

export function PredictionDistributionChart({ data }: PredictionDistributionChartProps) {
  return (
    <Card className="bg-card/90 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Distribusi Prediksi</CardTitle>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip cursor={{ fill: "rgba(15, 118, 110, 0.08)" }} />
            <Bar dataKey="value" fill="#0f766e" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
