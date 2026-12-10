"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type {
  MatchesPagination,
} from "../types/userMatches";

interface Props {
  pagination: MatchesPagination;

  onPageChange: (page: number) => void;

  onLimitChange: (limit: number) => void;

  loading?: boolean;
}

export default function UserMatchesPagination({
  pagination,
  onPageChange,
  onLimitChange,
  loading = false,
}: Props) {
  const {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage,
    hasPreviousPage,
  } = pagination;

  const start =
    totalItems === 0
      ? 0
      : (page - 1) * limit + 1;

  const end = Math.min(
    page * limit,
    totalItems,
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E0D8] bg-white px-4 py-3">

      {/* Total Records */}

      <p className="text-[12px] font-medium text-[#918B82]">

        Showing{" "}

        <span className="font-bold text-[#292724]">
          {start}–{end}
        </span>

        {" "}of{" "}

        <span className="font-bold text-[#292724]">
          {totalItems}
        </span>

        {" "}members

      </p>

      <div className="flex flex-wrap items-center gap-3">

        {/* Page Limit */}

        <div className="flex items-center gap-2">

          <span className="text-[11px] text-[#918B82]">
            Rows
          </span>

          <select
            aria-label="Rows per page"
            value={limit}
            disabled={loading}
            onChange={(event) =>
              onLimitChange(
                Number(event.target.value),
              )
            }
            className="h-8 rounded-lg border border-[#E6E0D8] bg-white px-2 text-[12px] font-semibold text-[#292724] outline-none"
          >

            <option value={10}>10</option>

            <option value={20}>20</option>

            <option value={50}>50</option>

          </select>

        </div>

        {/* Previous */}

        <button
          type="button"
          aria-label="Previous page"
          disabled={
            loading || !hasPreviousPage
          }
          onClick={() =>
            onPageChange(page - 1)
          }
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D8] text-[#292724] hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Current Page */}

        <span className="text-[12px] font-bold text-[#292724]">
          {page} / {Math.max(totalPages, 1)}
        </span>

        {/* Next */}

        <button
          type="button"
          aria-label="Next page"
          disabled={loading || !hasNextPage}
          onClick={() =>
            onPageChange(page + 1)
          }
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D8] text-[#292724] hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </button>

      </div>

    </div>
  );
}