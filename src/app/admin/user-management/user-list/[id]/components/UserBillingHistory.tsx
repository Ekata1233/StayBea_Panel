
"use client";

import {
  ChevronLeft,
  ChevronRight,
  ReceiptText,
} from "lucide-react";

import type {
  PackageBillingItem,
  PackageBillingSummary,
  PackagePagination,
} from "../types/userPackage";

import {
  formatPackageCurrency,
  formatPackageDate,
  getPackageStatus,
} from "../utils/package.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  history: PackageBillingItem[];
  summary: PackageBillingSummary;
  pagination: PackagePagination;
  onPageChange: (page: number) => void;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserBillingHistory({
  history,
  summary,
  pagination,
  onPageChange,
}: Props) {
  return (
    <section className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* HEADER */}

      <div className="border-b border-[#E6E0D8] px-5 py-4">

        <h3 className="text-[14px] font-bold text-[#171717]">
          Billing history
        </h3>

      </div>

      {/* TABLE */}

      {history.length > 0 ? (
        <div className="overflow-x-auto">

          <table className="w-full min-w-[360px] border-collapse text-left">

            <thead className="border-b border-[#E6E0D8] bg-[#F4F1EB]">

              <tr>

                {[
                  "Date",
                  "Plan",
                  "Amount",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3 text-[10px] font-bold uppercase tracking-wide text-[#918B82]"
                  >
                    {heading}
                  </th>
                ))}

              </tr>

            </thead>

            <tbody>

              {history.map((item) => {
                const status =
                  getPackageStatus(item.status);

                return (
                  <tr
                    key={item.id}
                    className="border-b border-[#E6E0D8] last:border-b-0 hover:bg-[#FCFAF7]"
                  >

                    {/* DATE */}

                    <td className="whitespace-nowrap px-4 py-3.5 text-[12px] text-[#918B82]">

                      {formatPackageDate(
                        item.paidAt ??
                          item.createdAt,
                      )}

                    </td>

                    {/* PLAN */}

                    <td className="whitespace-nowrap px-4 py-3.5 text-[12px] font-bold text-[#171717]">

                      {item.displayName ||
                        item.packageName}

                    </td>

                    {/* AMOUNT */}

                    <td className="whitespace-nowrap px-4 py-3.5 text-[12px] font-bold text-[#171717]">

                      {formatPackageCurrency(
                        item.amount,
                        item.currency,
                      )}

                    </td>

                    {/* STATUS */}

                    <td className="px-4 py-3.5">

                      <span
                        className={`
                          inline-flex whitespace-nowrap
                          rounded-md px-2.5 py-1
                          text-[10px] font-bold
                          ${status.className}
                        `}
                      >

                        {item.statusLabel ||
                          status.label}

                      </span>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      ) : (
        <div className="flex min-h-[130px] flex-col items-center justify-center px-4 py-6 text-center">

          <ReceiptText
            size={25}
            className="text-[#918B82]"
          />

          <p className="mt-2 text-[13px] font-semibold text-[#292724]">
            No billing history
          </p>

          <p className="mt-1 text-[11px] text-[#918B82]">
            No payment records available.
          </p>

        </div>
      )}

      {/* TOTAL PAID */}

      <div className="mt-auto flex items-center justify-between border-t border-[#E6E0D8] px-5 py-3">

        <span className="text-[12px] text-[#918B82]">
          Total paid
        </span>

        <span className="text-[14px] font-bold text-[#171717]">

          {formatPackageCurrency(
            summary.totalSpent,
            summary.currency,
          )}

        </span>

      </div>

      {/* PAGINATION */}

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[#E6E0D8] px-4 py-3">

          <p className="text-[11px] text-[#918B82]">
            {pagination.totalItems} payments
          </p>

          <div className="flex items-center gap-2">

            <button
              type="button"
              aria-label="Previous page"
              disabled={
                !pagination.hasPreviousPage
              }
              onClick={() =>
                onPageChange(
                  pagination.page - 1,
                )
              }
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E0D8] hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={14} />
            </button>

            <span className="text-[11px] font-semibold text-[#292724]">

              {pagination.page} /{" "}
              {pagination.totalPages}

            </span>

            <button
              type="button"
              aria-label="Next page"
              disabled={!pagination.hasNextPage}
              onClick={() =>
                onPageChange(
                  pagination.page + 1,
                )
              }
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E0D8] hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={14} />
            </button>

          </div>

        </div>
      )}

    </section>
  );
}