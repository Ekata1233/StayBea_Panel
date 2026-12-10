"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type {
  WalletPagination,
} from "../types/userWallet";

// ==========================================
// PROPS
// ==========================================

interface Props {
  pagination: WalletPagination;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserWalletPagination({
  pagination,
  onPageChange,
  onLimitChange,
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
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E0D8] px-5 py-3.5">

      {/* RECORD COUNT */}

      <p className="text-[12px] text-[#918B82]">
        Showing{" "}
        <span className="font-bold text-[#292724]">
          {start}–{end}
        </span>{" "}
        of{" "}
        <span className="font-bold text-[#292724]">
          {totalItems}
        </span>{" "}
        transactions
      </p>

      <div className="flex items-center gap-3">

        {/* PAGE LIMIT */}

        <div className="flex items-center gap-2">

          <span className="text-[12px] text-[#918B82]">
            Rows
          </span>

          <select
            aria-label="Rows per page"
            value={limit}
            onChange={(event) =>
              onLimitChange(
                Number(event.target.value),
              )
            }
            className="h-8 rounded-lg border border-[#E6E0D8] bg-white px-2 text-[12px] text-[#292724] outline-none"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>

        </div>

        {/* PREVIOUS PAGE */}

        <button
          type="button"
          aria-label="Previous page"
          disabled={!hasPreviousPage}
          onClick={() => onPageChange(page - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D8] bg-white text-[#292724] hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={16} />
        </button>

        <span className="whitespace-nowrap text-[12px] font-medium text-[#292724]">
          {page} / {Math.max(totalPages, 1)}
        </span>

        {/* NEXT PAGE */}

        <button
          type="button"
          aria-label="Next page"
          disabled={!hasNextPage}
          onClick={() => onPageChange(page + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D8] bg-white text-[#292724] hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={16} />
        </button>

      </div>

    </div>
  );
}