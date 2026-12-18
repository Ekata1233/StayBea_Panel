import type {
  CommitmentIntentData,
} from "../types/commitment.types";

import {
  CommitmentEmpty,
} from "./CommitmentUI";

interface Props {
  data: CommitmentIntentData;
}

const COLORS = [
  "#BF365E",
  "#8058EF",
  "#4B9B83",
  "#D4A54B",
  "#5D83C7",
];

export default function CommitmentIntent({
  data,
}: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E8E5DD] bg-white shadow-[0_3px_12px_rgba(45,40,30,0.035)]">
      {/* HEADER */}

      <div className="flex items-center justify-between border-b border-[#ECEAE3] px-4 py-3.5">
        <h2 className="text-[14px] font-bold text-[#20201C]">
          Commitment intent
        </h2>

        <span className="text-[10px] text-[#939086]">
          Self-set · private
        </span>
      </div>

      {/* BODY */}

      <div className="space-y-4 px-4 py-5">
        {data.items.length === 0 ? (
          <CommitmentEmpty
            message="No commitment intent data available"
          />
        ) : (
          data.items.map((item, index) => {
            const color =
              COLORS[index % COLORS.length];

            const percentage = Math.min(
              100,
              Math.max(0, item.percentage),
            );

            return (
              <div
                key={item.label}
                className="space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
                      style={{
                        backgroundColor: color,
                      }}
                    />

                    <span className="text-[12px] font-medium text-[#252521]">
                      {item.label}
                    </span>
                  </div>

                  <span className="text-[12px] font-bold text-[#252521]">
                    {percentage}%
                  </span>
                </div>

                <div
                  className="h-[7px] overflow-hidden rounded-full bg-[#EAE8DF]"
                  role="progressbar"
                  aria-label={item.label}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: color,
                    }}
                  />
                </div>
              </div>
            );
          })
        )}

        <p className="pt-1 text-[11px] leading-[18px] text-[#918D83]">
          Commitment preferences are privately
          set by members. Only aggregate
          statistics are displayed here.
        </p>
      </div>
    </section>
  );
}