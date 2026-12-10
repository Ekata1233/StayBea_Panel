"use client";

import type {
  MatchesSubType,
  UserMatchesCounts,
} from "../types/userMatches";

import {
  MATCHES_TABS,
} from "../utils/matches.utils";

interface Props {
  activeTab: MatchesSubType;

  counts?: UserMatchesCounts | null;

  onChange: (tab: MatchesSubType) => void;
}

export default function UserMatchesTabs({
  activeTab,
  counts,
  onChange,
}: Props) {
  return (
    <div className="w-full overflow-x-auto pb-1">

      <div
        role="group"
        aria-label="Match categories"
        className="flex w-max min-w-full items-center gap-2"
      >

        {MATCHES_TABS.map((tab) => {
          const isActive =
            activeTab === tab.value;

          const count =
            counts?.[tab.countKey];

          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                onChange(tab.value)
              }
              className={`
                inline-flex h-[39px]
                shrink-0 items-center
                justify-center gap-2
                whitespace-nowrap
                rounded-[11px] border
                px-3.5 text-[13px]
                font-bold transition-all

                ${
                  isActive
                    ? "border-[#201F1B] bg-[#201F1B] text-white"
                    : "border-[#E6E0D8] bg-white text-[#292724] hover:border-[#C8BFB3]"
                }
              `}
            >

              {tab.label}

              <span
                className={`
                  inline-flex min-w-[23px]
                  items-center justify-center
                  rounded-full px-1.5
                  py-0.5 text-[11px]
                  font-bold

                  ${
                    isActive
                      ? "bg-[#50504D] text-white"
                      : tab.value === "matches"
                        ? "bg-[#FCE5EC] text-[#D93260]"
                        : "bg-[#F2EFE8] text-[#57524D]"
                  }
                `}
              >
                {count != null
                  ? count.toLocaleString("en-IN")
                  : "—"}
              </span>

            </button>
          );
        })}

      </div>

    </div>
  );
}