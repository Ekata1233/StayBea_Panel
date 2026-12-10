"use client";

import { Check } from "lucide-react";

import type {
  MembershipTier,
} from "../types/userPackage";

import {
  MEMBERSHIP_ORDER,
  getPackageIcon,
  formatPackageCurrency,
} from "../utils/package.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  tiers: MembershipTier[];
  currentTier: string;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserMembershipTier({
  tiers,
  currentTier,
}: Props) {
  const sortedTiers = [...tiers].sort(
    (a, b) =>
      (MEMBERSHIP_ORDER[a.name] ?? 99) -
      (MEMBERSHIP_ORDER[b.name] ?? 99),
  );

  return (
    <section className="overflow-hidden rounded-[16px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E0D8] px-5 py-4">

        <h3 className="text-[14px] font-bold text-[#171717]">
          Membership tier
        </h3>

        <p className="text-[11px] text-[#918B82]">
          Current membership information
        </p>

      </div>

      {/* MEMBERSHIP TIERS */}

      <div className="px-5 py-4">

        <div className="flex flex-wrap items-center gap-2">

          {sortedTiers.map((tier) => {
            const isCurrent =
              tier.isCurrent ||
              tier.name === currentTier;

            const monthlyPrice =
              tier.prices.find(
                (price) =>
                  price.billingCycle ===
                  "MONTHLY",
              );

            const icon = getPackageIcon(
              tier.name,
            );

            return (
              <div
                key={tier.id ?? tier.name}
                className={`
                  inline-flex min-h-[38px]
                  items-center gap-1.5
                  rounded-[11px] border
                  px-3.5 py-2
                  ${
                    isCurrent
                      ? "border-[#292724] bg-[#F4F1EB] ring-1 ring-inset ring-[#292724]"
                      : "border-[#E6E0D8] bg-white"
                  }
                `}
              >

                {icon && (
                  <span className="text-[14px]">
                    {icon}
                  </span>
                )}

                <span className="text-[13px] font-bold text-[#171717]">
                  {tier.displayName}
                </span>

                {isCurrent && (
                  <Check
                    size={13}
                    strokeWidth={3}
                    className="text-[#171717]"
                  />
                )}

                {monthlyPrice && (
                  <span className="ml-1 text-[10px] font-semibold text-[#595650]">
                    {formatPackageCurrency(
                      monthlyPrice.price,
                    )}
                    /mo
                  </span>
                )}

              </div>
            );
          })}

        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-[#918B82]">
          Tier, badge, price and quotas come from
          the plan defined in{" "}
          <span className="font-bold">
            Subscriptions → Membership plans.
          </span>
        </p>

      </div>

    </section>
  );
}