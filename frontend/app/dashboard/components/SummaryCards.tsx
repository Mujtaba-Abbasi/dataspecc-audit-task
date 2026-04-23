"use client";

export interface AuditSummary {
  totalEvents: number;
  mostActiveUser: { userId: string; count: number } | null;
  busiestHour: { hour: number; count: number } | null;
  failureRate: number;
  byMethod: { POST: number; PUT: number; DELETE: number };
}

interface Props {
  summary: AuditSummary | null;
}

export default function SummaryCards({ summary }: Props) {
  const cards = [
    { label: "Total Events", value: summary?.totalEvents ?? 0 },
    {
      label: "Most Active User",
      value: summary?.mostActiveUser
        ? `${summary.mostActiveUser.userId} (${summary.mostActiveUser.count})`
        : "—",
    },
    {
      label: "Busiest Hour",
      value:
        summary?.busiestHour != null
          ? `${summary.busiestHour.hour}:00 (${summary.busiestHour.count} events)`
          : "—",
    },
    {
      label: "Failure Rate",
      value:
        summary?.failureRate != null
          ? `${summary.failureRate.toFixed(1)}%`
          : "0%",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <p className="text-xs text-gray-500 mb-1">{card.label}</p>
          <p className="text-lg font-semibold truncate">{String(card.value)}</p>
        </div>
      ))}
    </div>
  );
}
