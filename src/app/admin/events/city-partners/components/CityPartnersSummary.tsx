"use client";

import {
  useCityPartners,
} from "@/context/CityPartnersContext";

import {
  formatRevenue,
} from "../utils/cityPartners.utils";

export default function CityPartnersSummary() {
  const {
    stats,
    loading,
    summary,
  } = useCityPartners();

  const cards = [
    {
      label: "Active partners",
      value: stats.activePartners,
      color: "text-[#201f1d]",
    },
    {
      label: "Onboarding",
      value: stats.onboardingPartners,
      color: "text-[#e9a137]",
    },
    {
      label: "Total events",
      value: stats.totalEvents,
      color: "text-[#201f1d]",
    },
    {
      label: "Partner revenue",
      value: formatRevenue(stats.totalRevenue),
      color: "text-[#201f1d]",
    },
  ];

  return (
    <section className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#e7e1d7] bg-white shadow-sm lg:grid-cols-4">

      {cards.map((card, index) => (
        <div
          key={card.label}
          className={`
            min-w-0 px-5 py-4
            ${index % 2 === 0
              ? "border-r border-[#e7e1d7]"
              : ""}
            ${index < 2
              ? "border-b border-[#e7e1d7] lg:border-b-0"
              : ""}
            ${index === 1
              ? "lg:border-r lg:border-[#e7e1d7]"
              : ""}
          `}
        >
          {loading && !summary ? (
            <div className="h-7 w-16 animate-pulse rounded bg-[#f0ede7]" />
          ) : (
            <p
              className={`text-2xl font-bold tracking-tight ${card.color}`}
            >
              {summary ? card.value : "—"}
            </p>
          )}

          <p className="mt-1 text-sm font-medium text-[#91897e]">
            {card.label}
          </p>
        </div>
      ))}

    </section>
  );
}