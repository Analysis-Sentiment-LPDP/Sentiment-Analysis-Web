import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ClassificationReportRow } from "@/features/evaluation/types/evaluation";

type ClassificationReportProps = {
  data: ClassificationReportRow[];
};

export function ClassificationReport({ data }: ClassificationReportProps) {
  return (
    <Card className="bg-card/90 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Classification Report</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="py-3 font-medium">Label</th>
                <th className="py-3 font-medium">Precision</th>
                <th className="py-3 font-medium">Recall</th>
                <th className="py-3 font-medium">F1 Score</th>
                <th className="py-3 font-medium">Support</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.label} className="border-b last:border-0">
                  <td className="py-3 font-medium">{row.label}</td>
                  <td className="py-3">{formatMetric(row.precision)}</td>
                  <td className="py-3">{formatMetric(row.recall)}</td>
                  <td className="py-3">{formatMetric(row.f1Score)}</td>
                  <td className="py-3">{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function formatMetric(value: number) {
  const normalized = value > 1 ? value / 100 : value;
  return `${Math.round(normalized * 100)}%`;
}
