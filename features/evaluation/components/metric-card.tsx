import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type MetricCardProps = {
  title: string;
  value: number;
  icon: LucideIcon;
};

export function MetricCard({ title, value, icon: Icon }: MetricCardProps) {
  return (
    <Card className="bg-card/90 shadow-sm">
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-semibold">{Math.round(value * 100)}%</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  );
}
