"use client";

import Link from "next/link";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type {
  CommitmentDashboardData,
} from "../types/commitment.types";

import {
  PairAvatars,
  PairName,
  StatusBadge,
  VerificationBadge,
  CommitmentEmpty,
  dateText,
  numberText,
} from "./CommitmentUI";

interface Props {
  data: CommitmentDashboardData;
  onPageChange: (page: number) => void;
  loading?: boolean;
}

const HEADERS = [
  "Pair",
  "City",
  "Since",
  "Duration",
  "Verification",
  "Status",
  "",
];

export default function ExclusivePairsTable({
  data,
  onPageChange,
  loading = false,
}: Props) {
  const {
    items,
    summary,
    pagination,
  } = data;

  const {
    page,
    limit,
    total,
    totalPages,
    hasNextPage,
    hasPreviousPage,
  } = pagination;

  const start =
    total === 0
      ? 0
      : (page - 1) * limit + 1;

  const end = Math.min(
    page * limit,
    total,
  );

  const firstPage = Math.max(
    1,
    Math.min(page - 2, totalPages - 4),
  );

  const pages = Array.from(
    {
      length: Math.min(5, totalPages),
    },
    (_, index) => firstPage + index,
  );

  return (
    <section
      aria-busy={loading}
      className="overflow-hidden rounded-2xl border border-[#E8E5DD] bg-white shadow-[0_3px_12px_rgba(45,40,30,0.035)]"
    >
      {/* HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEAE3] px-4 py-4">
        <h2 className="text-[14px] font-bold text-[#20201C]">
          Exclusive pairs
        </h2>

        <span className="text-[11px] text-[#918D83]">
          {numberText(summary.activePairs)} active

          {" · "}

          {numberText(
            summary.recentlyEndedPairs,
          )}{" "}
          recently ended
        </span>
      </div>

      {/* TABLE */}

      <div
        className={`overflow-x-auto transition-opacity ${
          loading ? "opacity-50" : "opacity-100"
        }`}
      >
        <table className="w-full min-w-[1000px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E8E5DC] bg-[#F4F1E9]">
              {HEADERS.map((header, index) => (
                <th
                  key={index}
                  className="whitespace-nowrap px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.6px] text-[#898579]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <CommitmentEmpty
                    message="No exclusive pairs found"
                  />
                </td>
              </tr>
            ) : (
              items.map((pair) => (
                <tr
                  key={pair.id}
                  className="border-b border-[#EFEEE8] transition-colors last:border-b-0 hover:bg-[#FCFBF8]"
                >
                  {/* PAIR */}

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <PairAvatars
                        user1={pair.user1}
                        user2={pair.user2}
                      />

                      <PairName
                        user1={pair.user1}
                        user2={pair.user2}
                      />
                    </div>
                  </td>

                  {/* CITY */}

                  <td className="whitespace-nowrap px-4 py-3 text-[12px] text-[#888479]">
                    {pair.city || "—"}
                  </td>

                  {/* SINCE */}

                  <td className="whitespace-nowrap px-4 py-3 text-[12px] text-[#888479]">
                    {dateText(pair.startedAt)}
                  </td>

                  {/* DURATION */}

                  <td className="whitespace-nowrap px-4 py-3 text-[12px] text-[#252521]">
                    {pair.durationDays !== null ? (
                      <>
                        <span className="font-bold">
                          {pair.durationDays}
                        </span>

                        {" days"}
                      </>
                    ) : (
                      "—"
                    )}
                  </td>

                  {/* VERIFICATION */}

                  <td className="px-4 py-3">
                    <VerificationBadge
                      status={
                        pair.verificationStatus
                      }
                    />
                  </td>

                  {/* STATUS */}

                  <td className="px-4 py-3">
                    <StatusBadge
                      status={pair.status}
                    />
                  </td>

                  {/* ACTION */}

                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/commitment/${pair.id}`}
                      className="inline-flex rounded-lg border border-[#E3E0D8] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#252521] transition hover:bg-[#F4F1E9]"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEAE3] px-4 py-3">
        <p className="text-[11px] text-[#918D83]">
          Showing {start}–{end} of{" "}
          {numberText(total)} pairs
        </p>

        <div className="flex items-center gap-1">
          <button
            aria-label="Previous page"
            disabled={
              !hasPreviousPage || loading
            }
            onClick={() =>
              onPageChange(page - 1)
            }
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E5E2D9] text-[#777368] hover:bg-[#F4F1E9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={14} />
          </button>

          {pages.map((pageNumber) => (
            <button
              key={pageNumber}
              disabled={loading}
              aria-current={
                pageNumber === page
                  ? "page"
                  : undefined
              }
              onClick={() =>
                onPageChange(pageNumber)
              }
              className={`flex h-7 min-w-7 items-center justify-center rounded-md px-2 text-[11px] font-medium ${
                pageNumber === page
                  ? "bg-[#252521] text-white"
                  : "border border-[#E5E2D9] text-[#777368] hover:bg-[#F4F1E9]"
              }`}
            >
              {pageNumber}
            </button>
          ))}

          <button
            aria-label="Next page"
            disabled={
              !hasNextPage || loading
            }
            onClick={() =>
              onPageChange(page + 1)
            }
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E5E2D9] text-[#777368] hover:bg-[#F4F1E9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}