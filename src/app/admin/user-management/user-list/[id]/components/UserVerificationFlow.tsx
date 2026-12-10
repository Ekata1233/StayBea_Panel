"use client";

import {
  Check,
  X,
  LockKeyhole,
} from "lucide-react";

import type {
  VerificationSummary,
  VerificationFlowItem,
} from "../types/userVerification";

import {
  VERIFICATION_CONFIG,
  getVerificationStatus,
  isVerified,
} from "../utils/verification.utils";

interface Props {
  summary: VerificationSummary;
  flow: VerificationFlowItem[];
}

export default function UserVerificationFlow({
  summary,
  flow,
}: Props) {
  return (
    <section className="overflow-hidden rounded-[18px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0D8] px-5 py-4">

        <h3 className="text-[15px] font-bold text-[#292724]">
          Verification flow
        </h3>

        <div className="flex flex-wrap items-center gap-4">

          <span className="rounded-lg bg-[#EEE8FF] px-2.5 py-1 text-[11px] font-bold text-[#8964FF]">
            {summary.isFullyVerified
              ? "Fully verified"
              : `${summary.completedCount} of ${summary.totalVerifications} verified`}
          </span>

          <span className="text-[12px] font-medium text-[#918B82]">
            Trust {summary.trustPercentage}%
          </span>

        </div>

      </div>

      {/* Verification Flow */}

      <div className="overflow-x-auto px-5 py-5">

        {flow.length === 0 ? (
          <p className="py-5 text-center text-[12px] text-[#918B82]">
            No verification steps available
          </p>
        ) : (
          <div
            className="grid min-w-[600px]"
            style={{
              gridTemplateColumns: `repeat(${flow.length}, minmax(0, 1fr))`,
            }}
          >

            {flow.map((item, index) => {
              const config =
                VERIFICATION_CONFIG[item.type];

              const status =
                getVerificationStatus(
                  item.status,
                );

              const verified =
                isVerified(item.status);

              const nextVerified =
                isVerified(
                  flow[index + 1]?.status,
                );

              const failed =
                item.status === "FAILED" ||
                item.status === "REJECTED";

              return (
                <div
                  key={item.type}
                  className="relative flex flex-col items-center px-2 text-center"
                >

                  {/* Connector */}

                  {index < flow.length - 1 && (
                    <div
                      className={`absolute left-1/2 top-[21px] h-[2px] w-full ${
                        verified &&
                        nextVerified
                          ? "bg-[#27AC68]"
                          : "bg-[#E6E0D8]"
                      }`}
                    />
                  )}

                  {/* Status Circle */}

                  <div
                    className={`relative z-10 flex h-[44px] w-[44px] items-center justify-center rounded-full text-[15px] font-bold ${status.circle}`}
                  >

                    {verified ? (
                      <Check
                        size={21}
                        strokeWidth={3}
                      />
                    ) : failed ? (
                      <X
                        size={20}
                        strokeWidth={3}
                      />
                    ) : item.status ===
                      "LOCKED" ? (
                      <LockKeyhole size={17} />
                    ) : (
                      index + 1
                    )}

                  </div>

                  {/* Verification Title */}

                  <p className="mt-2.5 text-[13px] font-bold text-[#292724]">
                    {config?.level ??
                      `L${index + 1}`}

                    {" · "}

                    {item.title}
                  </p>

                  {/* Description */}

                  <p className="mt-0.5 text-[11px] text-[#918B82]">
                    {item.description}
                  </p>

                  {/* Status */}

                  <span
                    className={`mt-1.5 rounded-lg px-2.5 py-0.5 text-[11px] font-bold ${status.badge}`}
                  >
                    {status.flowLabel}
                  </span>

                  {/* Trust Points */}

                  <p className="mt-1.5 text-[11px] text-[#918B82]">
                    Trust +{item.points}

                    {item.points !==
                      item.maxPoints &&
                      ` / ${item.maxPoints}`}
                  </p>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </section>
  );
}