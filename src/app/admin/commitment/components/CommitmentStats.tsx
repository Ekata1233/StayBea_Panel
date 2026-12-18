import {
  HeartHandshake,
  Hourglass,
  CalendarDays,
  Undo2,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import type {
  CommitmentStatsData,
} from "../types/commitment.types";

import {
  numberText,
} from "./CommitmentUI";

interface Props {
  stats: CommitmentStatsData;
}

export default function CommitmentStats({
  stats,
}: Props) {
  const change =
    stats.endedChangePercentage;

  const cards = [
    {
      title: "Active exclusive pairs",

      value: numberText(
        stats.activeExclusivePairs,
      ),

      icon: HeartHandshake,

      iconClass:
        "bg-[#FCE8EF] text-[#D64776]",

      indicator:
        `+${stats.startedThisWeek} this week`,

      indicatorClass:
        "bg-[#E4F5EC] text-[#299664]",

      trend: "up",
    },

    {
      title: "Pending requests",

      value: numberText(
        stats.pendingRequests,
      ),

      icon: Hourglass,

      iconClass:
        "bg-[#E7EFFC] text-[#557DBD]",

      indicator: "Awaiting partner",

      indicatorClass:
        "bg-[#E4F5EC] text-[#299664]",

      trend: null,
    },

    {
      title: "Avg exclusivity length",

      value:
        `${numberText(stats.averageExclusivityDays)} days`,

      icon: CalendarDays,

      iconClass:
        "bg-[#FAF0D7] text-[#B28B36]",

      indicator: "Active pairs",

      indicatorClass:
        "bg-[#F1EFE8] text-[#817D70]",

      trend: null,
    },

    {
      title: "Ended this week",

      value: numberText(
        stats.endedThisWeek,
      ),

      icon: Undo2,

      iconClass:
        "bg-[#ECEAE2] text-[#44443E]",

      indicator:
        change === null
          ? "Last 7 days"
          : `${change > 0 ? "+" : ""}${change}% vs last week`,

      indicatorClass:
        change === null || change === 0
          ? "bg-[#F1EFE8] text-[#817D70]"
          : change > 0
            ? "bg-[#FCE8E8] text-[#C85B61]"
            : "bg-[#E4F5EC] text-[#299664]",

      trend:
        change === null || change === 0
          ? null
          : change > 0
            ? "up"
            : "down",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="min-w-0 rounded-2xl border border-[#E8E5DD] bg-white p-4 shadow-[0_3px_12px_rgba(45,40,30,0.035)]"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.iconClass}`}
              >
                <Icon size={18} />
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-semibold ${card.indicatorClass}`}
              >
                {card.trend === "up" && (
                  <TrendingUp size={11} />
                )}

                {card.trend === "down" && (
                  <TrendingDown size={11} />
                )}

                {card.indicator}
              </span>
            </div>

            <div className="text-[26px] font-bold leading-tight tracking-[-0.8px] text-[#191916]">
              {card.value}
            </div>

            <p className="mt-1 text-[11px] font-medium text-[#858278]">
              {card.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}