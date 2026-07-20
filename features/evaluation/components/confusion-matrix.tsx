import { Fragment } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ConfusionMatrixCell } from "@/features/evaluation/types/evaluation";

type ConfusionMatrixProps = {
  data: ConfusionMatrixCell[];
};

export function ConfusionMatrix({ data }: ConfusionMatrixProps) {
  const actualLabels = Array.from(new Set(data.map((item) => item.actual)));
  const predictedLabels = Array.from(new Set(data.map((item) => item.predicted)));
  const maxValue = Math.max(...data.map((item) => item.value), 1);

  function getValue(actual: string, predicted: string) {
    return data.find((item) => item.actual === actual && item.predicted === predicted)?.value ?? 0;
  }

  return (
    <Card className="bg-card/90 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Confusion Matrix</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-[420px]">
            <div className="grid gap-2" style={{ gridTemplateColumns: `120px repeat(${predictedLabels.length}, minmax(86px, 1fr))` }}>
              <div />
              {predictedLabels.map((label) => (
                <div key={label} className="rounded-lg bg-secondary px-3 py-2 text-center text-xs font-medium">
                  Pred: {label}
                </div>
              ))}
              {actualLabels.map((actual) => (
                <Fragment key={actual}>
                  <div key={`${actual}-label`} className="rounded-lg bg-secondary px-3 py-2 text-xs font-medium">
                    Aktual: {actual}
                  </div>
                  {predictedLabels.map((predicted) => {
                    const value = getValue(actual, predicted);
                    const opacity = 0.15 + (value / maxValue) * 0.75;

                    return (
                      <div
                        key={`${actual}-${predicted}`}
                        className="rounded-lg px-3 py-4 text-center text-sm font-semibold text-primary"
                        style={{ backgroundColor: `rgba(15, 118, 110, ${opacity})` }}
                      >
                        {value}
                      </div>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
