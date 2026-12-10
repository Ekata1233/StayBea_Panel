"use client";

import { Crown } from "lucide-react";

import type {
  ActivePackage,
} from "../types/userPackage";

import {
  getPackageIcon,
  getPackageStatus,
  formatPackageCurrency,
  formatPackageDate,
  formatPackageText,
  getPackagePaymentPlatform,
} from "../utils/package.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  activePackage: ActivePackage | null;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserActivePackage({
  activePackage,
}: Props) {
  const status = getPackageStatus(
    activePackage?.status,
  );

  const hasRenewal =
    activePackage?.autoRenew === true &&
    Boolean(activePackage.nextRenewalDate);

  return (
    <section className="h-full overflow-hidden rounded-[16px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* HEADER */}

      <div className="border-b border-[#E6E0D8] px-5 py-4">

        <h3 className="text-[14px] font-bold text-[#171717]">
          Active package
        </h3>

      </div>

      {!activePackage ? (
        <div className="flex min-h-[190px] flex-col items-center justify-center px-5 text-center">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F1EB]">
            <Crown
              size={22}
              className="text-[#918B82]"
            />
          </div>

          <h4 className="mt-3 text-[14px] font-bold text-[#292724]">
            No active package
          </h4>

          <p className="mt-1 text-[12px] text-[#918B82]">
            This user has no active paid
            subscription.
          </p>

        </div>
      ) : (
        <div className="px-5 py-5">

          {/* PACKAGE DETAILS */}

          <div className="flex items-center gap-4">

            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[15px] bg-[#FCE6EB] text-[26px]">

              {getPackageIcon(
                activePackage.name,
              ) || "♛"}

            </div>

            <div className="min-w-0 flex-1">

              <h2 className="text-[18px] font-bold leading-tight text-[#171717]">
                {activePackage.displayName}
              </h2>

              <p className="mt-1 text-[12px] text-[#918B82]">

                {formatPackageCurrency(
                  activePackage.purchasePrice,
                )}

                {" · "}

                {formatPackageText(
                  activePackage.billingCycle,
                )}

              </p>

            </div>

            <span
              className={`
                inline-flex shrink-0 items-center
                gap-1 rounded-md px-2.5 py-1
                text-[10px] font-bold
                ${status.className}
              `}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />

              {status.label}

            </span>

          </div>

          {/* PACKAGE INFORMATION */}

          <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">

            {/* START DATE */}

            <div>

              <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
                Started
              </p>

              <p className="mt-1 text-[13px] font-semibold text-[#171717]">
                {formatPackageDate(
                  activePackage.startDate,
                )}
              </p>

            </div>

            {/* RENEWAL OR EXPIRY */}

            <div>

              <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">

                {hasRenewal
                  ? "Next renewal"
                  : "Expires on"}

              </p>

              <p className="mt-1 text-[13px] font-semibold text-[#171717]">

                {formatPackageDate(
                  hasRenewal
                    ? activePackage.nextRenewalDate
                    : activePackage.endDate,
                )}

              </p>

            </div>

            {/* BILLING */}

            <div>

              <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
                Billing
              </p>

              <p className="mt-1 text-[13px] font-semibold text-[#171717]">

                {activePackage.autoRenew
                  ? "Auto-renew on"
                  : "Auto-renew off"}

              </p>

            </div>

            {/* PAYMENT */}

            <div>

              <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
                Payment
              </p>

              <p className="mt-1 text-[13px] font-semibold text-[#171717]">

                {getPackagePaymentPlatform(
                  activePackage.paymentPlatform,
                )}

              </p>

            </div>

          </div>

          {/* CANCELLATION INFORMATION */}

          {activePackage.autoRenewCancelReason && (
            <div className="mt-4 rounded-lg bg-[#F4F1EB] px-3 py-2.5">

              <p className="text-[11px] font-semibold text-[#918B82]">
                Auto-renew cancellation reason
              </p>

              <p className="mt-1 text-[12px] text-[#292724]">
                {activePackage.autoRenewCancelReason}
              </p>

            </div>
          )}

        </div>
      )}

    </section>
  );
}