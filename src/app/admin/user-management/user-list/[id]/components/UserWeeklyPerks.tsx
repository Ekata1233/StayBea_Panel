"use client";

import {
  Bell,
  RefreshCw,
  Gift,
} from "lucide-react";

import type {
  PackageWeeklyPerk,
  PackageCreditSummary,
  PackageRecentCredit,
} from "../types/userPackage";

import {
  PERK_CONFIG,
  formatPackageDate,
  formatPackageNumber,
  getWeeklyPerkStatus,
  groupPackageCredits,
} from "../utils/package.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  perks: PackageWeeklyPerk[];
  creditSummary: PackageCreditSummary;
  recentCredits: PackageRecentCredit[];
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserWeeklyPerks({
  perks,
  creditSummary,
  recentCredits,
}: Props) {
  // ========================================
  // SORT PERKS
  // ========================================

  const sortedPerks = [...perks].sort(
    (a, b) =>
      (PERK_CONFIG[a.code]?.order ?? 99) -
      (PERK_CONFIG[b.code]?.order ?? 99),
  );

  // ========================================
  // GROUP RECENT CREDITS
  // ========================================

  const groupedCredits = groupPackageCredits(
    recentCredits,
  );

  const hasEligiblePerks =
    creditSummary.totalWeeklyPerks > 0;

  const isCredited =
    hasEligiblePerks &&
    creditSummary.creditedThisPeriod;

  return (
    <section className="overflow-hidden rounded-[16px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* ===================================
          HEADER
      =================================== */}

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E0D8] px-5 py-4">

        <h3 className="text-[14px] font-bold text-[#171717]">
          Weekly plan perks · auto-credited
        </h3>

        {hasEligiblePerks ? (
          <span
            className={`
              rounded-md px-2.5 py-1
              text-[10px] font-bold
              ${
                isCredited
                  ? "bg-[#E2F5EA] text-[#18AA68]"
                  : "bg-[#FBF0D8] text-[#B77900]"
              }
            `}
          >

            {isCredited
              ? "✓ Credited this week"
              : "Credit pending"}

          </span>
        ) : (
          <span className="rounded-md bg-[#F4F1EB] px-2.5 py-1 text-[10px] font-bold text-[#918B82]">
            No weekly credits required
          </span>
        )}

      </div>

      <div className="px-5 py-4">

        {/* =================================
            AUTO CREDIT INFORMATION
        ================================= */}

        <div className="flex items-start gap-2 rounded-[12px] border border-[#B9E5CB] bg-[#E4F5EC] px-3.5 py-3">

          <RefreshCw
            size={15}
            className="mt-0.5 shrink-0 text-[#248352]"
          />

          <div className="text-[12px] leading-relaxed text-[#216C49]">

            <span className="font-bold">
              Weekly wallet credits.
            </span>

            {" "}Eligible finite perks are credited
            according to the member&apos;s current
            membership plan. Unlimited perks do
            not require top-ups.

            {hasEligiblePerks && (
              <span className="font-bold">

                {" "}
                {creditSummary.creditedPerksCount}
                {" of "}
                {creditSummary.totalWeeklyPerks}
                {" eligible perks credited."}

              </span>
            )}

          </div>

        </div>

        {/* =================================
            WEEKLY PERKS LIST
        ================================= */}

        <div className="mt-3">

          {sortedPerks.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8 text-center">

              <Gift
                size={24}
                className="text-[#918B82]"
              />

              <p className="mt-2 text-[12px] text-[#918B82]">
                No weekly perks available.
              </p>

            </div>
          )}

          {sortedPerks.map((perk) => {
            const config =
              PERK_CONFIG[perk.code];

            const status =
              getWeeklyPerkStatus(perk);

            return (
              <div
                key={perk.id}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0D8] py-3"
              >

                {/* PERK ICON AND NAME */}

                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] bg-[#F4F1EB] text-[18px]">

                    {config?.icon || "🎁"}

                  </div>

                  <div className="min-w-0">

                    <h4 className="text-[13px] font-bold text-[#171717]">

                      {config?.title ||
                        perk.title}

                    </h4>

                    <p className="mt-0.5 text-[11px] text-[#918B82]">

                      Wallet:{" "}

                      <span className="font-semibold">
                        {config?.wallet ||
                          perk.title}
                      </span>

                      {" · Balance: "}

                      <span className="font-semibold">

                        {formatPackageNumber(
                          perk.currentBalance,
                        )}

                      </span>

                    </p>

                  </div>

                </div>

                {/* PERK STATUS */}

                <span
                  className={`
                    whitespace-nowrap rounded-md
                    px-2.5 py-1 text-[10px]
                    font-bold
                    ${status.className}
                  `}
                >

                  {status.label}

                </span>

              </div>
            );
          })}

        </div>

        {/* =================================
            CREDIT INFORMATION
        ================================= */}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4">

          <p className="text-[11px] text-[#918B82]">

            Last credited:{" "}

            <span className="font-semibold text-[#595650]">

              {formatPackageDate(
                creditSummary.lastCreditAt,
              )}

            </span>

          </p>

          <p className="text-[11px] text-[#918B82]">

            Next reset:{" "}

            <span className="font-semibold text-[#595650]">

              {formatPackageDate(
                creditSummary.nextResetAt,
              )}

            </span>

          </p>

        </div>

        {/* =================================
            RECENT AUTO CREDITS HEADER
        ================================= */}

        <div className="flex items-center gap-2 border-b border-[#E6E0D8] pb-2.5">

          <Bell
            size={14}
            className="text-[#E43D67]"
          />

          <h4 className="text-[11px] font-bold uppercase tracking-wide text-[#E43D67]">
            Recent auto-credits
          </h4>

        </div>

        {/* =================================
            RECENT AUTO CREDITS LIST
        ================================= */}

        <div className="mt-3 space-y-2">

          {groupedCredits.length === 0 ? (
            <div className="rounded-[10px] border border-[#E6E0D8] px-4 py-6 text-center">

              <p className="text-[12px] text-[#918B82]">
                No recent package credits found.
              </p>

            </div>
          ) : (
            groupedCredits.map((group) => (
              <div
                key={group.date}
                className="flex flex-wrap items-center gap-2 rounded-[10px] border border-[#E6E0D8] px-3 py-2.5"
              >

                {/* CREDIT DATE */}

                <span className="whitespace-nowrap rounded-md bg-[#E2F5EA] px-2.5 py-1 text-[10px] font-bold text-[#18AA68]">

                  Auto · {group.date}

                </span>

                {/* CREDIT ITEMS */}

                {group.credits.map((credit) => {
                  const config =
                    PERK_CONFIG[
                      credit.featureCode
                    ];

                  return (
                    <span
                      key={credit.transactionId}
                      title={`Balance after: ${credit.balanceAfter}`}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#F4F1EB] px-2.5 py-1 text-[11px] font-semibold text-[#292724]"
                    >

                      <span>
                        {config?.icon || "🎁"}
                      </span>

                      <span>
                        +{credit.quantity}
                      </span>

                      <span>

                        {config?.title ||
                          credit.title}

                      </span>

                    </span>
                  );
                })}

              </div>
            ))
          )}

        </div>

      </div>

    </section>
  );
}