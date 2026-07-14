import type { SentimentLabel } from "@/features/sentiment/types/sentiment";

type ProgressRingProps = {
  value: number;
  tone: SentimentLabel;
};

const strokeColor: Record<SentimentLabel, string> = {
  positive: "#059669",
  negative: "#e11d48",
  neutral: "#64748b",
};

export function ProgressRing({ value, tone }: ProgressRingProps) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
        <circle cx="56" cy="56" r={radius} stroke="#d8e0de" strokeWidth="10" fill="none" />
        <circle
          cx="56"
          cy="56"
          r={radius}
          stroke={strokeColor[tone]}
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-xl font-semibold">{value}%</div>
    </div>
  );
}
